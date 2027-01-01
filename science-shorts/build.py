"""Builds one realistic science Short (1080x1920, 60 fps, Hindi voice, Hinglish captions).

Look: real public-domain / CC photos (fetch_assets.py) with camera moves, colour grade, film
grain, HUD graphics and big word-by-word captions, drawn by engine/ + episodes/<slug>.js and
rendered frame by frame in headless Chromium. Music and effects are synthesised (music.py).

Voice: --voice azure  (Azure Speech, key injected by the network proxy)
       --voice f5     (F5-Hindi, IIT Madras, CC BY 4.0; natural, offline, ~1 min per line on CPU)
       --voice piper  (free offline Hindi voice "rohan"; robotic, previews only)
       default: azure if it answers, else f5.  Models download to voices/ (not in git).

Run:  python3 build.py mosquito                    full video -> out/mosquito/
      python3 build.py mosquito --preview 1,5,9    stills -> build/mosquito/preview/
      REBUILD=1 python3 build.py mosquito          re-render the frames even if cached

Long videos: an episode with FORMAT = "long" is a 16:9 1920x1080, 30 fps explainer built from data-driven
scene templates (longform.py, engine/long.js); everything else here works the same way.
"""
import hashlib
import importlib
import json
import math
import os
import subprocess
import sys
import urllib.request
import wave

import numpy as np

import music as M

ARGS = sys.argv[1:]
SLUG = next((a for a in ARGS if not a.startswith("-") and not a[0].isdigit()), "mosquito")
EP = importlib.import_module(f"episodes.{SLUG}")
LONG = getattr(EP, "FORMAT", "short") == "long"      # 16:9 long video: see longform.py
if LONG:
    import longform as LF
HERE = os.path.dirname(os.path.abspath(__file__))
BUILD = os.path.join(HERE, "build", SLUG)
OUT = os.path.join(HERE, "out", SLUG)
ASSETS = os.path.join(HERE, "assets", SLUG)
SR = M.SR
FPS = getattr(EP, "FPS", LF.FPS) if LONG else 60
WORKERS = 4

LEAD = 0.15         # the hook starts almost at once
GAP = 0.14          # between lines of one scene
SCENE_GAP = 0.22    # before the first line of a new scene
CUT_BEFORE = 0.12   # the picture cuts this long before the new scene's first line
TAIL = 1.9          # end card after the last line
if LONG:            # long videos breathe a little more (an episode may override each of these)
    LEAD, GAP, SCENE_GAP, CUT_BEFORE, TAIL = (getattr(EP, k, LF.TIMING[k])
                                              for k in ("LEAD", "GAP", "SCENE_GAP", "CUT_BEFORE", "TAIL"))

AZURE_HOST = "centralindia.tts.speech.microsoft.com"
AZURE_VOICE = getattr(EP, "AZURE_VOICE", "hi-IN-MadhurNeural")
PIPER_VOICE = "hi_IN-rohan-medium"
PIPER_URL = "https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/rohan/medium/"


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        sys.stderr.write(r.stderr[-3000:])
        raise SystemExit(f"failed: {' '.join(cmd[:6])} ...")
    return r.stdout


def decode(path, ch=1):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", str(ch),
                          "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32)
    return a.reshape(-1, ch) if ch > 1 else a


# ---------------------------------------------------------------- voice
def azure_tts(text, dst):
    ssml = (f"<speak version='1.0' xml:lang='hi-IN'><voice name='{AZURE_VOICE}'>"
            f"<prosody rate='+6%'>{text}</prosody></voice></speak>").encode("utf-8")
    req = urllib.request.Request(f"https://{AZURE_HOST}/cognitiveservices/v1", data=ssml, headers={
        "Ocp-Apim-Subscription-Key": "proxy-injected",      # the network proxy puts the real key in
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "riff-24khz-16bit-mono-pcm",
        "User-Agent": "science-shorts"})
    with urllib.request.urlopen(req, timeout=60) as r:
        data = r.read()
    with open(dst, "wb") as f:
        f.write(data)


def azure_ok():
    try:
        req = urllib.request.Request(f"https://{AZURE_HOST}/cognitiveservices/voices/list",
                                     headers={"Ocp-Apim-Subscription-Key": "proxy-injected"})
        urllib.request.urlopen(req, timeout=20).read()
        return True
    except Exception:
        return False


def piper_tts(text, dst):
    vdir = os.path.join(HERE, "voices")
    model = os.path.join(vdir, PIPER_VOICE + ".onnx")
    if not os.path.exists(model):
        os.makedirs(vdir, exist_ok=True)
        for ext in (".onnx", ".onnx.json"):
            urllib.request.urlretrieve(PIPER_URL + PIPER_VOICE + ext, os.path.join(vdir, PIPER_VOICE + ext))
    tmp = dst + ".txt"
    with open(tmp, "w", encoding="utf-8") as f:
        f.write(text.replace("\n", " "))
    run([sys.executable, "-m", "piper", "-m", model, "-i", tmp, "-f", dst, "--length-scale", "0.9",
         "--sentence-silence", "0.12"])
    os.remove(tmp)


F5_VOICE = os.environ.get("F5_VOICE", getattr(EP, "F5_VOICE", "m1"))
F5_SPEED = float(os.environ.get("F5_SPEED", getattr(EP, "F5_SPEED", 1.05)))


def make_voices(engine):
    vdir = os.path.join(BUILD, "voice")
    os.makedirs(vdir, exist_ok=True)
    paths, todo = [], []
    who = {"azure": AZURE_VOICE, "f5": f"{F5_VOICE}{F5_SPEED}", "piper": PIPER_VOICE}[engine]
    seeds = getattr(EP, "F5_SEEDS", {})       # per-line seed for F5 (some seeds slur or drop a word)
    speeds = getattr(EP, "F5_SPEEDS", {})     # per-line F5 speed: a line with many pauses needs more time
    for i, (_, _, hindi) in enumerate(EP.LINES):
        extra = f"seed{seeds[i]}" if engine == "f5" and i in seeds else ""
        if engine == "f5" and i in speeds:
            extra += f"speed{speeds[i]}"
        h = hashlib.md5((engine + who + hindi + extra).encode()).hexdigest()[:8]
        p = os.path.join(vdir, f"{engine}_{i:02d}_{h}.wav")
        if not os.path.exists(p):
            if engine == "f5":
                todo.append({"text": hindi, "out": p, "seed": seeds.get(i, 7), **({"speed": speeds[i]} if i in speeds else {})})
            else:
                (azure_tts if engine == "azure" else piper_tts)(hindi, p)
        paths.append(p)
    if todo:      # F5 loads a large model: one process for all lines
        jobs = os.path.join(vdir, "f5_jobs.json")
        with open(jobs, "w", encoding="utf-8") as f:
            json.dump({"voice": F5_VOICE, "speed": F5_SPEED, "jobs": todo}, f, ensure_ascii=False)
        r = subprocess.run([sys.executable, os.path.join(HERE, "tts_f5.py"), jobs])
        if r.returncode:
            raise SystemExit("F5 voice failed")
    return paths


def trim(a, thr=0.012):
    """Cut leading/trailing silence, keep 40 ms."""
    idx = np.where(np.abs(a) > thr)[0]
    if not len(idx):
        return a
    pad = int(0.04 * SR)
    return a[max(0, idx[0] - pad): idx[-1] + pad]


def word_times(a, words, t0):
    """Spread the line's words over the voiced part of the audio (pauses get no words)."""
    hop = SR // 100
    k = len(a) // hop
    rms = np.sqrt((a[: k * hop].reshape(k, hop) ** 2).mean(1))
    voiced = rms > max(0.008, np.percentile(rms, 60) * 0.18)
    cum = np.concatenate([[0], np.cumsum(voiced)]) / max(1, voiced.sum())
    weights = np.array([len(w.strip(".,?!:;")) + 1.6 for w in words], float)
    edges = np.concatenate([[0], np.cumsum(weights)]) / weights.sum()

    def at(frac):
        return t0 + np.interp(frac, cum, np.arange(len(cum))) * hop / SR

    return [{"w": w, "s": round(at(edges[i]), 3), "e": round(at(edges[i + 1]), 3)} for i, w in enumerate(words)]


# ---------------------------------------------------------------- timeline
def timeline(voices):
    lines, scenes, order = [], {}, []
    t, prev = LEAD, None
    pauses = getattr(EP, "PAUSE", {}) if LONG else {}     # long videos: extra silence after a line
    for i, (scene, cap, _) in enumerate(EP.LINES):
        a = voices[i]
        if i and scene != prev:
            t += SCENE_GAP
        elif i:
            t += GAP
        if scene != prev:
            order.append(scene)
            scenes[scene] = {"t0": 0.0 if not i else round(t - CUT_BEFORE, 3), "line": i}
        d = len(a) / SR
        lines.append({"s": round(t, 3), "e": round(t + d, 3), "cap": cap, "scene": scene,
                      "words": word_times(a, cap.split(), t)})
        t += d
        if i in pauses:
            t += pauses[i]
        last_of_scene = i + 1 == len(EP.LINES) or EP.LINES[i + 1][0] != scene
        if last_of_scene:
            t += getattr(EP, "HOLD", {}).get(scene, 0.0)     # let a scene's graphic stay a moment longer
        prev = scene
    total = t + TAIL
    for k, s in enumerate(order):
        scenes[s]["t1"] = scenes[order[k + 1]]["t0"] if k + 1 < len(order) else round(total, 3)
    assets = {os.path.splitext(f)[0]: os.path.relpath(os.path.join(ASSETS, f), BUILD)
              for f in sorted(os.listdir(ASSETS)) if f.endswith(".jpg")}
    tl = {"slug": SLUG, "fps": FPS, "total": round(total, 3), "frames": int(round(total * FPS)),
          "channel": EP.CHANNEL, "highlight": sorted(EP.HIGHLIGHT), "assets": assets,
          "lines": lines, "scenes": scenes, "order": order}
    if LONG:
        LF.extend(tl, EP)     # size, scene specs with cues in seconds, chapters
    path = os.path.join(BUILD, "timeline.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(tl, f, ensure_ascii=False)
    return path, tl


def kw(tl, scene, word, which=0):
    """Absolute time of a caption word in a scene's line (same rule as engine.js kw)."""
    l = tl["lines"][tl["scenes"][scene]["line"]]
    n = 0
    for w in l["words"]:
        if "".join(c for c in w["w"].lower() if c.isalnum()).startswith(word):
            if n == which:
                return w["s"]
            n += 1
    return l["s"]


# ---------------------------------------------------------------- video
def render_video(tl_path, frames):
    raw = os.path.join(BUILD, "video_raw.mp4")
    if os.path.exists(raw) and os.environ.get("REBUILD") != "1":
        return raw
    chunk = math.ceil(frames / WORKERS)
    parts, procs = [], []
    for w in range(WORKERS):
        a, b = w * chunk, min(frames, (w + 1) * chunk)
        p = os.path.join(BUILD, f"part_{w}.mp4")
        parts.append(p)
        procs.append(subprocess.Popen(["node", os.path.join(HERE, "render.cjs"), tl_path, p, str(a), str(b)]))
    if any(pr.wait() for pr in procs):
        raise SystemExit("render failed")
    with open(os.path.join(BUILD, "concat.txt"), "w") as f:
        f.writelines(f"file '{p}'\n" for p in parts)
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i",
         os.path.join(BUILD, "concat.txt"), "-c", "copy", raw])
    return raw


# ---------------------------------------------------------------- audio
def build_audio(voices, tl):
    total = tl["total"]
    n = int(total * SR) + SR
    voice = np.zeros((n, 2))
    for a, l in zip(voices, tl["lines"]):
        i = int(l["s"] * SR)
        m = min(len(a), n - i)
        voice[i:i + m] += a[:m, None]

    KW = LF.kw if LONG else kw
    hits = getattr(EP, "music_hits", lambda tl, kw: [])(tl, KW)
    mus = np.zeros((n, 2))
    m = LF.music(total, tl, hits) if LONG else M.music(total, hits)
    mus[: len(m)] = m

    hop = SR // 100
    frames = n // hop
    rms = np.sqrt((voice[: frames * hop, 0].reshape(frames, hop) ** 2).mean(1))
    active = np.clip(np.convolve((rms > 0.01).astype(float), np.ones(30) / 30, "same") * 3, 0, 1)
    gain = np.interp(np.arange(n), np.arange(frames) * hop, 1.0 - 0.55 * active)[:, None]

    fx = np.zeros((n, 2))
    for s in tl["order"][1:]:
        M.put(fx, M.whoosh(), tl["scenes"][s]["t0"] - 0.35, pan=0.2, gain=LF.CUT_WHOOSH if LONG else 1.0)
    if LONG:
        LF.sfx(lambda sig, t, pan=0.0, gain=1.0: M.put(fx, sig, t, pan, gain), tl)
    if hasattr(EP, "sfx"):
        EP.sfx(lambda sig, t, pan=0.0, gain=1.0: M.put(fx, sig, t, pan, gain), tl, KW, M)

    mix = voice * 1.0 + mus * gain * 0.55 + fx
    mix /= max(1.0, np.abs(mix).max() / 0.95)
    path = os.path.join(BUILD, "mix.wav")
    with wave.open(path, "wb") as f:
        f.setnchannels(2)
        f.setsampwidth(2)
        f.setframerate(SR)
        f.writeframes((mix[: int(total * SR)] * 32767).astype(np.int16).tobytes())
    return path


def srt_time(t):
    ms = int(round(t * 1000))
    h, r = divmod(ms, 3600000)
    m, r = divmod(r, 60000)
    s, ms = divmod(r, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def write_srt(tl):
    with open(os.path.join(OUT, "captions_hinglish.srt"), "w", encoding="utf-8") as f:
        for i, l in enumerate(tl["lines"]):
            f.write(f"{i + 1}\n{srt_time(l['s'])} --> {srt_time(l['e'] + 0.3)}\n{l['cap']}\n\n")


# ---------------------------------------------------------------- main
def main():
    os.makedirs(BUILD, exist_ok=True)
    os.makedirs(OUT, exist_ok=True)
    engine = ARGS[ARGS.index("--voice") + 1] if "--voice" in ARGS else ("azure" if azure_ok() else "f5")
    print("voice:", engine, {"azure": AZURE_VOICE, "f5": F5_VOICE, "piper": PIPER_VOICE}[engine])
    voices = [trim(decode(p)) for p in make_voices(engine)]
    tl_path, tl = timeline(voices)
    print(f"total {tl['total']:.2f}s, {tl['frames']} frames")
    for s in tl["order"]:
        print(f"  {s:<8} {tl['scenes'][s]['t0']:7.2f} -> {tl['scenes'][s]['t1']:7.2f}")
    if "--preview" in ARGS:
        run(["node", os.path.join(HERE, "render.cjs"), tl_path, os.path.join(BUILD, "preview"),
             "--times", ARGS[ARGS.index("--preview") + 1]])
        return
    write_srt(tl)
    if LONG:
        print("chapters ->", LF.write_chapters(tl, OUT))
    raw = render_video(tl_path, tl["frames"])
    mix = build_audio(voices, tl)
    final = os.path.join(OUT, EP.OUT_NAME)
    run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-i", mix,
         "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000",
         "-c:v", "libx264", *(LF.ENCODE if LONG else ["-preset", "slow", "-crf", "22"]), "-pix_fmt", "yuv420p",   # grain makes crf 17 huge
         "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
         "-t", f"{tl['total']:.3f}", final])
    print("done", final)


if __name__ == "__main__":
    main()
