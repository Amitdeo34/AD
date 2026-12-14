"""Long-video mode for build.py: 16:9 (1920x1080, 30 fps) explainers of 3-5 minutes.

An episode opts in with FORMAT = "long" in episodes/<slug>.py and describes most scenes as data:

    SCENES = {
        "hook": {"tpl": "title", "photo": "saturn", "title": ["EK GRAH", "PAANI MEIN TAIRTA HAI?"]},
        "sun":  {"tpl": "photo", "photo": "sun", "label": {"text": "SURAJ", "sub": "EK TARA", "at": "suraj"}},
        "ch1":  {"tpl": "chapter", "num": 1, "title": "SURAJ", "chapter": "Suraj: hamara tara"},
    }

Templates (drawn by engine/long.js, parameters listed there): title, photo, spotlight, bignum, compare,
list, quiz, chapter, end. A scene can also be drawn by hand in episodes/<slug>.js as S[scene]; that wins.

Cues: a value under one of CUE_KEYS may be a caption word ("suraj": its first word starting so), the n-th
time it is said ("tak#2"), the start of the scene's n-th line ("line2"), "start" or "end" (of the scene's
last line), each with an optional offset ("suraj+0.4", "line2-0.2"); or a number of seconds from the
scene start. They become seconds from the scene start here, so engine/long.js only sees numbers.

Chapters: a scene with "chapter": "Name" (a chapter template uses its title if it has none) starts a
YouTube chapter. build.py writes out/<slug>/chapters.txt; the first chapter is always at 0:00.
Extra silence after a line (e.g. a quiz countdown): PAUSE = {line_index: seconds} in the episode.
"""
import os
import re

import numpy as np

import music as M

SIZE = (1920, 1080)
FPS = 30
TIMING = {"LEAD": 0.5, "GAP": 0.22, "SCENE_GAP": 0.4, "CUT_BEFORE": 0.3, "TAIL": 3.2}
ENCODE = ["-preset", "medium", "-crf", "21"]
CUT_WHOOSH = 0.45                       # the whoosh on every scene change, quieter than in Shorts
CUE_KEYS = {"at", "until", "ask", "reveal", "sub_at", "win_at", "axis_at"}
TEMPLATES = {"title", "photo", "spotlight", "bignum", "compare", "list", "quiz", "chapter", "end"}


def _norm(w):
    return "".join(c for c in w.lower() if c.isalnum())


def scene_lines(tl, scene):
    i = tl["scenes"][scene]["line"]
    out = []
    while i < len(tl["lines"]) and tl["lines"][i]["scene"] == scene:
        out.append(i)
        i += 1
    return out


def kw(tl, scene, word, which=0):
    """Absolute time of a caption word in any line of a scene (build.py kw() reads only the first line)."""
    n = 0
    for i in scene_lines(tl, scene):
        for w in tl["lines"][i]["words"]:
            if _norm(w["w"]).startswith(word):
                if n == which:
                    return w["s"]
                n += 1
    return tl["lines"][tl["scenes"][scene]["line"]]["s"]


def cue_time(tl, scene, v):
    """Absolute time of a cue (see the module notes)."""
    sc = tl["scenes"][scene]
    if isinstance(v, (int, float)):
        return sc["t0"] + v
    m = re.fullmatch(r"([a-z0-9]+)(?:#(\d+))?([+-]\d+(?:\.\d+)?)?", str(v).strip().lower())
    if not m:
        raise SystemExit(f"bad cue {v!r} in scene {scene!r}")
    base, nth, off = m.group(1), int(m.group(2) or 1), float(m.group(3) or 0)
    idx = scene_lines(tl, scene)
    if base == "start":
        t = sc["t0"]
    elif base == "end":
        t = tl["lines"][idx[-1]]["e"]
    elif re.fullmatch(r"line\d+", base):
        k = int(base[4:]) - 1
        if not 0 <= k < len(idx):
            raise SystemExit(f"cue {v!r}: scene {scene!r} has only {len(idx)} lines")
        t = tl["lines"][idx[k]]["s"]
    else:
        hits = [w["s"] for i in idx for w in tl["lines"][i]["words"] if _norm(w["w"]).startswith(base)]
        if len(hits) < nth:
            raise SystemExit(f"cue {v!r}: no caption word starting {base!r} (x{nth}) in scene {scene!r}")
        t = hits[nth - 1]
    return t + off


def _resolve(obj, fn):
    if isinstance(obj, dict):
        return {k: (fn(v) if k in CUE_KEYS and isinstance(v, str) else _resolve(v, fn)) for k, v in obj.items()}
    if isinstance(obj, list):
        return [_resolve(x, fn) for x in obj]
    return obj


def chapters(tl, spec):
    out = []
    for s in tl["order"]:
        sp = spec.get(s, {})
        is_ch = sp.get("tpl") == "chapter"
        name = sp.get("chapter") or (sp.get("title") if is_ch else None)
        if name:
            out.append({"t0": tl["scenes"][s]["t0"], "title": name, "num": sp.get("num"),
                        "short": sp.get("short") or (sp.get("title") if is_ch else None), "col": sp.get("col")})
    if not out or out[0]["t0"] > 0.01:
        out.insert(0, {"t0": 0.0, "title": "Intro", "num": None})
    out[0]["t0"] = 0.0
    return out


def extend(tl, ep):
    """Adds the long-video fields to the timeline: size, resolved scene specs, chapters."""
    tl["fmt"] = "long"
    tl["width"], tl["height"] = SIZE
    raw = getattr(ep, "SCENES", {})
    for s, sp in raw.items():
        if s not in tl["scenes"]:
            raise SystemExit(f"SCENES has {s!r}, but no line uses that scene")
        if sp.get("tpl") and sp["tpl"] not in TEMPLATES:
            raise SystemExit(f"scene {s!r}: unknown template {sp['tpl']!r}")
    tl["spec"] = {s: _resolve(sp, lambda v, s=s: round(cue_time(tl, s, v) - tl["scenes"][s]["t0"], 3))
                  for s, sp in raw.items()}
    tl["chapters"] = chapters(tl, tl["spec"])
    for a, b in zip(tl["chapters"], tl["chapters"][1:] + [{"t0": tl["total"], "title": "end"}]):
        if b["t0"] - a["t0"] < 10:
            print(f"warning: chapter {a['title']!r} is shorter than 10 s (YouTube ignores chapter lists then)")


def stamp(t):
    t = int(t)
    return f"{t // 60}:{t % 60:02d}"


def write_chapters(tl, out_dir):
    path = os.path.join(out_dir, "chapters.txt")
    with open(path, "w", encoding="utf-8") as f:
        f.writelines(f"{stamp(c['t0'])} {c['title']}\n" for c in tl["chapters"])
    return path


# ---------------------------------------------------------------- sound effects from the templates
def sfx(put, tl):
    """Sound effects that follow each template's own animation (a scene's spec can say "sfx": false)."""
    for name in tl["order"]:
        sp = tl.get("spec", {}).get(name, {})
        tpl, t0 = sp.get("tpl"), tl["scenes"][name]["t0"]
        if not tpl or sp.get("sfx") is False:
            continue

        def A(v, d=0.0):
            return t0 + (v if isinstance(v, (int, float)) else d)
        if tpl == "title":
            put(M.boom(0.28), A(sp.get("at"), 0.15))
        elif tpl == "chapter":
            put(M.whoosh(0.22), t0 + 0.02, pan=-0.4)
            put(M.boom(0.22), t0 + 0.45)
        elif tpl == "photo":
            labels = sp.get("label") or []
            for lb in (labels if isinstance(labels, list) else [labels]):     # one label or a list of them
                put(M.click(0.22), A(lb.get("at"), 0.4))
            if sp.get("headline"):
                put(M.pop(0.16), A(sp["headline"].get("at"), 0.3))
            for tg in sp.get("tags", []):
                put(M.pop(0.14), A(tg.get("at"), 0.5) + 0.2)
        elif tpl == "spotlight":
            put(M.whoosh(0.16), t0 + 0.02, pan=0.3)
            for i, f in enumerate(sp.get("facts", [])):
                put(M.pop(0.13), A(f.get("at"), 0.9 + i * 0.6))
        elif tpl == "bignum":
            a, cnt = A(sp.get("at"), 0.6), sp.get("count", 1.2)
            for k in range(int(cnt / 0.08)):                   # the counter rolling
                put(M.click(0.07 * (1 - k * 0.08 / cnt) + 0.02), a + k * 0.08, pan=0.2 * (-1) ** k)
            put(M.ding(0.12), a + cnt)
        elif tpl == "compare":
            put(M.pop(0.15), A(sp.get("left", {}).get("at"), 0.3))
            ra = A(sp.get("right", {}).get("at"), 1.0)
            put(M.pop(0.15), ra)
            if sp.get("badge"):
                put(M.ding(0.1), A(sp["badge"].get("at"), ra - t0 + 0.8))
            if sp.get("winner") and isinstance(sp.get("win_at"), (int, float)):
                put(M.ding(0.1), A(sp["win_at"]))
        elif tpl == "list":
            for i, it in enumerate(sp.get("items", [])):
                put(M.pop(0.14), A(it.get("at"), 0.8 + i * 0.7))
        elif tpl == "quiz":
            ask, rv, cnt = A(sp.get("ask"), 0.6), A(sp.get("reveal")), sp.get("count", 3)
            for i in range(len(sp.get("options", []))):
                put(M.pop(0.13), ask + i * 0.3)
            for k in range(int(cnt)):                          # tick-tock
                put(M.click(0.3 if k % 2 == 0 else 0.22), rv - cnt + k, pan=0.3 * (-1) ** k)
            put(M.ding(0.16), rv)
            put(M.pop(0.14), rv + 0.15)
        elif tpl == "end":
            a = A(sp.get("at"), 1.2)
            put(M.pop(0.15), a - 0.2)
            put(M.click(0.4), a + 0.6)


# ---------------------------------------------------------------- music
PROGS = [   # (bass, three chord notes) as MIDI: C G Am F, then F G Em Am
    [(36, 60, 64, 67), (43, 59, 62, 67), (45, 60, 64, 69), (41, 60, 65, 69)],
    [(41, 60, 65, 69), (43, 59, 62, 67), (40, 59, 64, 67), (45, 60, 64, 69)],
]


def _bell(f, seconds=0.9):
    t = np.arange(int(seconds * M.SR)) / M.SR
    return (np.sin(2 * np.pi * f * t) * np.exp(-t / 0.45)
            + 0.28 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.12)
            + 0.12 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t / 0.05)) * np.minimum(1, t / 0.004)


def music(total, tl, hits=()):
    """Bright, gentle 'space wonder' bed for a long video: soft pad, bass, bell arpeggios and light drums.
    The chords and the energy change with each chapter; a riser and a soft boom mark chapter starts."""
    SR, bpm = M.SR, 88
    beat = 60 / bpm
    bar = 4 * beat
    n = int((total + 3) * SR)
    out = np.zeros((n, 2))
    starts = [c["t0"] for c in tl.get("chapters", [{"t0": 0.0}])]
    nbars = int(total / bar) + 2
    pads, bells = {}, {}
    rnd = np.random.default_rng(5)
    for b in range(nbars):
        t0 = b * bar
        sec = max([k for k, s in enumerate(starts) if s <= t0 + 0.01] or [0])
        energy = 2 if sec % 2 == 0 or sec == len(starts) - 1 else 1
        ch = PROGS[sec % 2][b % 4]
        if ch not in pads:
            seg = np.zeros(int((bar + 0.8) * SR))
            for m in ch[1:]:
                seg += M.tone(M.hz(m), bar + 0.8, harmonics=4, tilt=1.9, detune=(-0.0018, 0.0, 0.0019)) * 0.3
            seg += M.tone(M.hz(ch[0] + 12), bar + 0.8, harmonics=3, tilt=2.2) * 0.35
            tt = np.arange(len(seg)) / SR
            pads[ch] = seg * np.clip(tt / 0.6, 0, 1) * np.clip((bar + 0.8 - tt) / 0.8, 0, 1)
        M.put(out, pads[ch] * 0.085, t0)
        notes = [ch[1] + 12, ch[2] + 12, ch[3] + 12, ch[2] + 24, ch[3] + 12, ch[2] + 12, ch[1] + 12, ch[3]]
        for e in range(8):
            te = t0 + e * beat / 2
            if te > total:
                break
            tt = np.arange(int(0.35 * SR)) / SR
            if e % 2 == 0:
                M.put(out, np.sin(2 * np.pi * M.hz(ch[0]) * tt) * np.exp(-tt / 0.2) * np.minimum(1, tt / 0.01) * 0.13, te)
            m = notes[e] if energy == 2 or e % 2 == 0 else None
            if m is not None and b >= 1:
                if m not in bells:
                    bells[m] = _bell(M.hz(m))
                M.put(out, bells[m] * (0.032 if energy == 2 else 0.026), te, pan=-0.45 + 0.9 * (e % 4) / 3)
            if energy == 2 and b >= 2:
                if e in (0, 4):
                    M.put(out, M.kick() * 0.17, te)
                M.put(out, M.hat(b * 8 + e) * (0.03 if e % 2 else 0.018), te, pan=0.3 if e % 2 else -0.3)
        if b % 2 == 1 and b >= 2:                              # a high sparkle now and then
            m = [84, 88, 91, 93][int(rnd.integers(4))]
            if m not in bells:
                bells[m] = _bell(M.hz(m), 1.2)
            M.put(out, bells[m] * 0.016, t0 + beat * (1.5 + 2 * rnd.random()), pan=float(rnd.uniform(-0.8, 0.8)))
    for s in starts[1:]:
        M.put(out, M.riser(1.3, 0.5) * 0.16, s - 1.3)
        M.put(out, M.boom(0.6) * 0.22, s + 0.4)
    for h in hits:
        M.put(out, M.riser() * 0.14, h - 1.4)
        M.put(out, M.boom() * 0.3, h)
    tt = np.arange(n) / SR
    out *= (np.clip(tt / 1.5, 0, 1) * np.clip((total + 0.3 - tt) / 2.5, 0, 1))[:, None]
    return out[: int(total * SR)]
