"""Cuts an episode into vertical Shorts (1080x1920), one per question.

Reuses the episode's voice lines (no new voice), its animation (drawn again in
the vertical layout of anim/short.js), a fresh music bed and the episode's
sound effects. Run the episode build first (it writes build/<ep>/timeline.json
inputs and the voice files must be in voice/<ep>/).

Run:  python3 build_shorts.py --ep ep2                  (all questions)
      python3 build_shorts.py --ep ep2 --only hiccup    (one question)
      python3 build_shorts.py --ep ep2 --preview        (stills in build/<ep>/shorts/preview/)
Output: out/<ep>/shorts/<N>_<section>.mp4
"""
import json
import os
import re
import subprocess
import sys
import wave

import numpy as np

import build_video as bv     # reads --ep from the command line

CHANNEL = "Masti Lab"
LEAD = 0.5          # voice starts this long into the Short
HOLD = 0.6          # scene stays this long after the last line, then the end card
CARD = 3.4          # end card: rest of the episode, channel, subscribe button
WORKERS = 3
# which part of the 1920-wide scene the vertical window shows (left edge, in scene pixels);
# the window is about 1450 px wide; [left, width] shows a wider scene in a shorter window
CROP = {"default": 150, "bruise": 270, "sweat": 70, "rainbow": [20, 1760], "rain": [30, 1760]}

EPM, LINES, QUESTIONS = bv.EPM, bv.LINES, bv.QUESTIONS
SHORTS = os.path.join(bv.BUILD, "shorts")
OUT = os.path.join(bv.OUT, "shorts")


def chunks(cap, max_len=46):
    """Split a caption into pieces short enough for two big lines."""
    words, out, cur = cap.split(), [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if len(trial) > max_len and cur:
            out.append(cur)
            cur = w
        else:
            cur = trial
            if len(cur) >= 22 and re.search(r"[.?!:,]$", cur):
                out.append(cur)
                cur = ""
    if cur:
        if out and len(cur) < 12 and len(out[-1]) + len(cur) < max_len + 8:
            out[-1] += " " + cur
        else:
            out.append(cur)
    return out


def short_timeline(sec, starts, ends, voices):
    s_all = [i for i, l in enumerate(LINES) if l[0] == sec]
    t0 = bv_bounds[sec]
    L = [starts[i] - t0 for i in s_all]
    E = [ends[i] - t0 for i in s_all]
    off = L[0] - LEAD
    end = E[-1] - off + HOLD
    total = end + CARD
    lines = []
    for k, i in enumerate(s_all):
        s, e = L[k] - off, E[k] - off
        nxt = L[k + 1] - off if k + 1 < len(s_all) else end
        parts = chunks(LINES[i][1])
        n = sum(len(p) for p in parts)
        t = s
        for j, p in enumerate(parts):
            d = (e - s) * len(p) / n
            ce = t + d if j + 1 < len(parts) else min(e + 0.4, nxt - 0.03)
            lines.append({"s": round(t, 3), "e": round(t + d, 3), "ce": round(ce, 3), "cap": p})
            t += d
    vstarts = [L[k] - off for k in range(len(s_all))]
    sv = [voices[i] for i in s_all]
    env = bv.mouth_envelope(sv, vstarts, total)
    num, q = QUESTIONS[sec]
    tl = {"ep": bv.EP_NAME, "fps": bv.FPS, "total": round(total, 3), "frames": int(round(total * bv.FPS)),
          "lines": lines, "order": [sec], "cuts": [],
          "secs": {sec: {"t0": round(-off, 3), "t1": round(total, 3), "L": [round(x, 3) for x in L], "E": [round(x, 3) for x in E]}},
          "questions": {k: list(v) for k, v in QUESTIONS.items()},
          "env": [round(float(x), 3) for x in env],
          "short": {"sec": sec, "off": round(off, 3), "num": num, "count": len(QUESTIONS), "q": q,
                    "series": EPM.TITLE, "channel": CHANNEL, "end": round(end, 3),
                    "crop": CROP.get(sec, CROP["default"])}}
    return tl, sv, vstarts


def short_audio(tl, sv, vstarts, path):
    SR, total = bv.SR, tl["total"]
    n = int(total * SR) + SR
    voice = np.zeros((n, 2), np.float32)
    for a, s in zip(sv, vstarts):
        i = int(s * SR)
        voice[i:i + len(a)] += a[: n - i]
    music_path = os.path.join(SHORTS, "music.wav")
    if not os.path.exists(music_path):
        bv.run([sys.executable, os.path.join(bv.HERE, "make_music.py"), music_path, "40", str(getattr(EPM, "MUSIC_STYLE", 1))])
    music = bv.decode(music_path)[:n]
    music = np.pad(music, ((0, n - len(music)), (0, 0)))
    hop = SR // 100
    frames = n // hop
    rms = np.sqrt((voice[: frames * hop, 0].reshape(frames, hop) ** 2).mean(1))
    active = np.clip(np.convolve((rms > 0.01).astype(float), np.ones(25) / 25, "same") * 3, 0, 1)
    gain = np.interp(np.arange(n), np.arange(frames) * hop, 0.9 - 0.66 * active)[:, None]
    fade = np.clip((total - np.arange(n) / SR) / 0.8, 0, 1)[:, None]      # music fades out at the end

    fx = np.zeros_like(voice)

    def put(sig, t):
        if t < 0 or t >= total:
            return
        i = int(t * SR)
        m = min(len(sig), n - i)
        fx[i:i + m] += sig[:m, None] if sig.ndim == 1 else sig[:m]

    put(bv.chime(), 0.05)
    end = tl["short"]["end"]
    put(bv.whoosh(), end - 0.3)
    put(bv.chime(0.1), end + 0.4)
    put(bv.bloop(0.18), end + 0.9 + 0.95)            # subscribe button tap
    if hasattr(EPM, "sfx"):
        sec = tl["short"]["sec"]
        fake = {"secs": {k: {"t0": -1e6, "L": [0, 0, 0, 0], "E": [0, 0, 0, 0]} for k in bv_order}}
        fake["secs"][sec] = tl["secs"][sec]
        EPM.sfx(put, fake, bv)

    mix = voice + music * gain * fade * 0.5 + fx
    mix /= max(1.0, np.abs(mix).max() / 0.95)
    with wave.open(path, "wb") as f:
        f.setnchannels(2)
        f.setsampwidth(2)
        f.setframerate(SR)
        f.writeframes((mix[: int(total * SR)] * 32767).astype(np.int16).tobytes())


def main():
    global bv_bounds, bv_order
    os.makedirs(SHORTS, exist_ok=True)
    os.makedirs(OUT, exist_ok=True)
    starts, ends, bv_bounds, bv_order, _ = bv.timeline()
    voices = [bv.decode(os.path.join(bv.VOICE, f"line_{i:02d}.mp3")) for i in range(len(LINES))]
    secs = sorted(QUESTIONS, key=lambda k: QUESTIONS[k][0])
    if "--only" in sys.argv:
        secs = [sys.argv[sys.argv.index("--only") + 1]]

    jobs = []
    for sec in secs:
        tl, sv, vstarts = short_timeline(sec, starts, ends, voices)
        tl_path = os.path.join(SHORTS, f"{sec}.json")
        with open(tl_path, "w", encoding="utf-8") as f:
            json.dump(tl, f, ensure_ascii=False)
        name = f"{QUESTIONS[sec][0]}_{sec}"
        print(f"{name}: {tl['total']:.2f}s")
        jobs.append((sec, name, tl, sv, vstarts, tl_path))

    if "--preview" in sys.argv:
        for sec, name, tl, *_ , tl_path in jobs:
            sh = tl["short"]
            times = [0.0, round(tl["lines"][len(tl["lines"]) // 2]["s"] + 0.5, 2), round(sh["end"] + 2.6, 2)]
            bv.run(["node", os.path.join(bv.HERE, "render.cjs"), tl_path,
                    os.path.join(SHORTS, "preview", name), "--times", ",".join(map(str, times))])
        return

    # render the animation, WORKERS Shorts at a time
    for k in range(0, len(jobs), WORKERS):
        batch = jobs[k:k + WORKERS]
        procs = [subprocess.Popen(["node", os.path.join(bv.HERE, "render.cjs"), j[5],
                                   os.path.join(SHORTS, f"{j[1]}_raw.mp4"), "0", str(j[2]["frames"])]) for j in batch]
        if any(p.wait() for p in procs):
            raise SystemExit("render failed")
    for sec, name, tl, sv, vstarts, tl_path in jobs:
        mix = os.path.join(SHORTS, f"{name}.wav")
        short_audio(tl, sv, vstarts, mix)
        final = os.path.join(OUT, f"{name}.mp4")
        bv.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(SHORTS, f"{name}_raw.mp4"), "-i", mix,
                "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000",
                "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
                "-t", f"{tl['total']:.3f}", final])
        print("done", final, f"{bv.duration(final):.2f}s")


if __name__ == "__main__":
    main()
