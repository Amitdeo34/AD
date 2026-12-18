"""Builds one episode of Chiku's kids science series (Hinglish, ~3 min, 1080p).

Everything on screen is original animation (anim/core.js + anim/<ep>.js, drawn
on a canvas and rendered frame by frame with headless Chromium); the music is
synthesised in make_music.py. The only outside input is the AI voice.

Episodes live in episodes/<ep>.py (narration, questions, sound effects).
Inputs (not in git):
  voice/<ep>/line_NN.mp3   one AI voice file per narration line
Outputs:
  out/<ep>/<OUT_NAME>, out/<ep>/captions_hinglish.srt, build/<ep>/ (intermediates)

Run:  python3 build_video.py --ep ep2                (REBUILD=1 to re-render the animation)
      python3 build_video.py --ep ep2 --preview 3,20,45   (stills in build/<ep>/preview/)
      python3 build_video.py --ep ep3 --estimate --preview 3,20   (before the voice exists)
"""
import json
import math
import os
import subprocess
import sys
import wave

import numpy as np

import importlib

ARGS = sys.argv[1:]
EP_NAME = ARGS[ARGS.index("--ep") + 1] if "--ep" in ARGS else "ep1"
EPM = importlib.import_module(f"episodes.{EP_NAME}")
LINES, QUESTIONS = EPM.LINES, EPM.QUESTIONS

HERE = os.path.dirname(os.path.abspath(__file__))
VOICE = os.path.join(HERE, "voice", EP_NAME)
BUILD = os.path.join(HERE, "build", EP_NAME)
OUT = os.path.join(HERE, "out", EP_NAME)
SR = 44100
FPS = 60
WORKERS = 3

LEAD = 1.3          # silence before the first line (title pops in)
GAP = 0.32          # between lines of one section
SECTION_GAP = 1.4   # before a new question (scene change + banner)
TAIL = 4.5          # end card after the last line
CUT_AFTER = 0.35    # scene change this long after the previous line ends


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        sys.stderr.write(r.stderr[-3000:])
        raise SystemExit(f"failed: {' '.join(cmd[:6])} ...")
    return r.stdout


def duration(path):
    return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                      "-of", "csv=p=0", path]).strip())


def decode(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "2",
                          "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2)


# ---------------------------------------------------------------- timeline
ESTIMATE = "--estimate" in ARGS     # no voice yet: guess each line's length (preview only)
RATE = 12.3                          # Devanagari characters per second, measured on episode 2


def line_seconds(i):
    path = os.path.join(VOICE, f"line_{i:02d}.mp3")
    if ESTIMATE and not os.path.exists(path):
        txt = LINES[i][2].split("]", 1)[-1] if LINES[i][2].startswith("[") else LINES[i][2]
        return len(txt.strip()) / RATE + 0.3
    return duration(path)


def fake_envelope(starts, ends, total):
    """Mouth movement for --estimate previews: syllable-like bumps while a line plays."""
    t = np.arange(int(math.ceil(total * FPS)) + 2) / FPS
    env = np.zeros_like(t)
    for s, e in zip(starts, ends):
        k = (t >= s) & (t <= e)
        env[k] = 0.35 + 0.65 * np.abs(np.sin((t[k] - s) * 9.5)) * (0.7 + 0.3 * np.sin((t[k] - s) * 2.3))
    return env


def timeline():
    starts, ends, bounds, order = [], [], {}, []
    prev = None
    for i, (sec, _, _) in enumerate(LINES):
        d = line_seconds(i)
        if i == 0:
            bounds[sec] = 0.0
            order.append(sec)
            t = LEAD
        elif sec != prev:
            bounds[sec] = ends[-1] + CUT_AFTER
            order.append(sec)
            t = ends[-1] + SECTION_GAP
        else:
            t = ends[-1] + GAP
        starts.append(t)
        ends.append(t + d)
        prev = sec
    return starts, ends, bounds, order, ends[-1] + TAIL


def mouth_envelope(voices, starts, total):
    nf = int(math.ceil(total * FPS)) + 2
    env = np.zeros(nf)
    hop = SR // FPS
    for a, s in zip(voices, starts):
        mono = a.mean(1)
        k = len(mono) // hop
        r = np.sqrt((mono[: k * hop].reshape(k, hop) ** 2).mean(1))
        f0 = int(round(s * FPS))
        m = min(k, nf - f0)
        env[f0:f0 + m] = np.maximum(env[f0:f0 + m], r[:m])
    ref = np.percentile(env[env > 0.005], 90)
    e = np.clip(env / ref, 0, 1) ** 0.7
    e[e < 0.12] = 0
    return e


def write_timeline(starts, ends, bounds, order, total, env):
    lines = []
    for i, (sec, cap, _) in enumerate(LINES):
        ce = ends[i] + 0.45
        if i + 1 < len(LINES):
            ce = min(ce, starts[i + 1] - 0.03)
        lines.append({"s": round(starts[i], 3), "e": round(ends[i], 3), "ce": round(ce, 3),
                      "cap": cap, "sec": sec})
    secs = {}
    for k, sec in enumerate(order):
        t0 = bounds[sec]
        t1 = bounds[order[k + 1]] if k + 1 < len(order) else total
        idx = [i for i, l in enumerate(LINES) if l[0] == sec]
        secs[sec] = {"t0": round(t0, 3), "t1": round(t1, 3),
                     "L": [round(starts[i] - t0, 3) for i in idx],
                     "E": [round(ends[i] - t0, 3) for i in idx]}
    tl = {"ep": EP_NAME, "fps": FPS, "total": round(total, 3), "frames": int(round(total * FPS)),
          "lines": lines, "secs": secs, "order": order,
          "cuts": [bounds[s] for s in order[1:]],
          "questions": {k: list(v) for k, v in QUESTIONS.items()},
          "env": [round(float(x), 3) for x in env]}
    path = os.path.join(BUILD, "timeline.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(tl, f, ensure_ascii=False)
    return path, tl


def srt_time(t):
    ms = int(round(t * 1000))
    h, r = divmod(ms, 3600000)
    m, r = divmod(r, 60000)
    s, ms = divmod(r, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def write_srt(tl):
    with open(os.path.join(OUT, "captions_hinglish.srt"), "w", encoding="utf-8") as f:
        for i, l in enumerate(tl["lines"]):
            f.write(f"{i + 1}\n{srt_time(l['s'])} --> {srt_time(l['ce'])}\n{l['cap']}\n\n")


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
def noise(seconds, lo, hi, seed):
    n = int(seconds * SR)
    x = np.random.default_rng(seed).standard_normal(n)
    spec = np.fft.rfft(x)
    fr = np.fft.rfftfreq(n, 1 / SR)
    spec[(fr < lo) | (fr > hi)] = 0
    x = np.fft.irfft(spec, n)
    return x / (np.abs(x).max() + 1e-9)


def whoosh(amp=0.09):
    x = noise(0.8, 500, 3000, 3)
    t = np.arange(len(x)) / SR
    e = np.where(t < 0.4, (t / 0.4) ** 2, np.exp(-(t - 0.4) * 9))
    return amp * x * e


def chime(amp=0.12):
    out = np.zeros(int(1.2 * SR))
    for k, f in enumerate((1318.5, 1760.0)):
        n = int(1.0 * SR)
        t = np.arange(n) / SR
        s = (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t / 0.2)) * np.exp(-t / 0.45)
        o = int(k * 0.12 * SR)
        out[o:o + n] += amp * s
    return out


def rumble(amp=0.3, seconds=2.4):
    x = noise(seconds, 25, 220, 9)
    t = np.arange(len(x)) / SR
    e = np.clip(t / 0.08, 0, 1) * np.exp(-t / 0.7) * (1 + 0.4 * np.sin(2 * np.pi * 3 * t))
    return amp * x * e


def bloop(amp=0.22):
    t = np.arange(int(0.22 * SR)) / SR
    f = 900 * np.exp(-t / 0.07) + 220
    return amp * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.08)


def build_audio(voices, starts, tl, total):
    n = int(total * SR) + SR
    voice = np.zeros((n, 2), np.float32)
    for a, s in zip(voices, starts):
        i = int(s * SR)
        voice[i:i + len(a)] += a[: n - i]

    music_path = os.path.join(BUILD, "music.wav")
    run([sys.executable, os.path.join(HERE, "make_music.py"), music_path, f"{total + 0.5:.2f}",
         str(getattr(EPM, "MUSIC_STYLE", 1))])
    music = decode(music_path)[:n]
    music = np.pad(music, ((0, n - len(music)), (0, 0)))

    hop = SR // 100
    frames = n // hop
    rms = np.sqrt((voice[: frames * hop, 0].reshape(frames, hop) ** 2).mean(1))
    active = np.clip(np.convolve((rms > 0.01).astype(float), np.ones(25) / 25, "same") * 3, 0, 1)
    gain = np.interp(np.arange(n), np.arange(frames) * hop, 0.9 - 0.66 * active)[:, None]

    fx = np.zeros_like(voice)

    def put(sig, t):
        i = int(max(0, t) * SR)
        m = min(len(sig), n - i)
        fx[i:i + m] += sig[:m, None] if sig.ndim == 1 else sig[:m]

    w, c = whoosh(), chime()
    for b in tl["cuts"]:
        put(w, b - 0.4)
    for sec in QUESTIONS:
        put(c, tl["secs"][sec]["t0"] + 0.2)
    if hasattr(EPM, "sfx"):
        EPM.sfx(put, tl, sys.modules[__name__])

    mix = voice + music * gain * 0.5 + fx
    mix /= max(1.0, np.abs(mix).max() / 0.95)
    path = os.path.join(BUILD, "mix.wav")
    with wave.open(path, "wb") as f:
        f.setnchannels(2)
        f.setsampwidth(2)
        f.setframerate(SR)
        f.writeframes((mix[: int(total * SR)] * 32767).astype(np.int16).tobytes())
    return path


# ---------------------------------------------------------------- main
def main():
    os.makedirs(BUILD, exist_ok=True)
    os.makedirs(OUT, exist_ok=True)
    starts, ends, bounds, order, total = timeline()
    if ESTIMATE:
        if "--preview" not in ARGS:
            raise SystemExit("--estimate works only with --preview (no voice files yet)")
        voices, env = None, fake_envelope(starts, ends, total)
    else:
        voices = [decode(os.path.join(VOICE, f"line_{i:02d}.mp3")) for i in range(len(LINES))]
        env = mouth_envelope(voices, starts, total)
    tl_path, tl = write_timeline(starts, ends, bounds, order, total, env)
    print(f"total {total:.2f}s, {tl['frames']} frames")
    for s in order:
        print(f"  {s:<8} {bounds[s]:7.2f}")

    if "--preview" in ARGS:
        run(["node", os.path.join(HERE, "render.cjs"), tl_path, os.path.join(BUILD, "preview"),
             "--times", ARGS[ARGS.index("--preview") + 1]])
        return

    write_srt(tl)
    raw = render_video(tl_path, tl["frames"])
    mix = build_audio(voices, starts, tl, total)
    final = os.path.join(OUT, EPM.OUT_NAME)
    run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-i", mix,
         "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000",
         "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
         "-t", f"{total:.3f}", final])
    print("done", final, f"{duration(final):.2f}s")


if __name__ == "__main__":
    main()
