"""Builds "Space ke 8 hairaan kar dene wale facts" (Hinglish, ~3.7 min, 1080p).

Inputs (not in git):
  src/<youtube_id>.mp4   CC BY clips from the ESA/Hubble-Webb and ESA YouTube channels
  voice/line_NN.mp3      one AI voice file per narration line (script_lines.py)
Outputs:
  out/space_facts_hinglish.mp4, out/captions_hinglish.srt, build/ (intermediates)

Run: python3 build_video.py
"""
import json
import os
import subprocess
import sys
import wave

import numpy as np

from script_lines import LINES

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "src")
VOICE = os.path.join(HERE, "voice")
BUILD = os.path.join(HERE, "build")
OUT = os.path.join(HERE, "out")
SR = 44100
FPS = 25

LEAD = 0.8          # silence before the first line
GAP = 0.30          # between lines of one section
SECTION_GAP = 1.25  # before a new fact (fact card shows here)
SUB_GAP = 0.6       # before a sub-section (aurora)
TAIL = 5.5          # end card after the last line
CUT_AFTER = 0.35    # video cut this long after the previous line ends

FACTS = {  # narration section -> (fact number, card title)
    "andromeda": (1, "ANDROMEDA GALAXY"),
    "crab": (2, "CRAB NEBULA"),
    "pillars": (3, "PILLARS OF CREATION"),
    "jupiter": (4, "JUPITER KA TOOFAN"),
    "saturn": (5, "SATURN"),
    "enceladus": (6, "ENCELADUS"),
    "phobos": (7, "MARS AUR PHOBOS"),
    "blackhole": (8, "BLACK HOLE"),
}

# Video groups: narration sections that share one stretch of footage, and the
# source segments (youtube id, in, out, prep) played across it at one speed.
VIDEO = [
    (["intro", "andromeda"], [("TijClV4uHIk", 0, 56.2, None)]),
    (["crab"], [("oJ9qJFQ0EE8", 22, 50.0, None)]),
    (["pillars"], [("0mUeguo5d4Q", 0, 19.9, None), ("cn4_2OLFCHQ", 19.5, 30.0, None)]),
    (["jupiter"], [("uEBZXc1KkBM", 0, 28.1, "square")]),
    (["aurora"], [("hPC9pLZ51S8", 0, 10.7, None)]),
    (["saturn"], [("EF6mID4Z2HM", 1, 9, "centre"), ("Sq-LSi5Y6H4", 2.5, 18.0, None)]),
    (["enceladus"], [("Lr0v-I9qf-w", 0, 21.7, None)]),
    (["phobos"], [("mUlTOZjLZAo", 0, 10.1, "pushin")]),
    (["blackhole"], [("JUTsnBsq4Yo", 0, 20.0, None)]),
    (["outro"], [("LKMH5rvmrLE", 38, 60.0, None), ("J2NwqfJZ1qc", 66, 90.0, None)]),
]

LABELS = {  # narration section -> honesty label shown top-right
    "pillars": "3D visualization (Hubble/Webb data)",
    "enceladus": "Illustration / model",
    "blackhole": "Artist's impression (animation)",
}

SOURCES = {  # youtube id -> title on YouTube (for the credits list)
    "TijClV4uHIk": "Zooming in on the Andromeda Galaxy",
    "oJ9qJFQ0EE8": "Zooming in on the Crab Nebula",
    "0mUeguo5d4Q": "3D exploration of Pillars of Creation",
    "cn4_2OLFCHQ": "Hubble and Webb Showcase the Pillars of Creation",
    "uEBZXc1KkBM": "Time-lapse of Jupiter (December 2023 to March 2024)",
    "hPC9pLZ51S8": "Timelapse of Jupiter's auroras (2)",
    "EF6mID4Z2HM": "Saturn (2024 Hubble and Webb images, clean)",
    "Sq-LSi5Y6H4": "Pan Over Saturn",
    "Lr0v-I9qf-w": "Enceladus Plume and Torus",
    "mUlTOZjLZAo": "Time-lapse video of Phobos in orbit around Mars",
    "JUTsnBsq4Yo": "Artist's Impression of a Black Hole (Animation)",
    "LKMH5rvmrLE": "Zoom: A Spiral Amongst Thousands",
    "J2NwqfJZ1qc": "Zoom video: Sombrero Galaxy",
}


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
def timeline():
    starts, ends, bounds = [], [], {}
    t = LEAD
    prev_sec = None
    for i, (sec, _, _) in enumerate(LINES):
        d = duration(os.path.join(VOICE, f"line_{i:02d}.mp3"))
        if i:
            if sec != prev_sec:
                bounds[sec] = ends[-1] + CUT_AFTER
                t = ends[-1] + (SUB_GAP if sec == "aurora" else SECTION_GAP)
            else:
                t = ends[-1] + GAP
        else:
            bounds[sec] = 0.0
        starts.append(t)
        ends.append(t + d)
        prev_sec = sec
    total = ends[-1] + TAIL
    return starts, ends, bounds, total


# ---------------------------------------------------------------- video
def render_group(idx, segs, t0, t1, total):
    dur = t1 - t0
    src_len = sum(b - a for _, a, b, _ in segs)
    speed = src_len / dur
    out = os.path.join(BUILD, f"sec_{idx:02d}.mp4")
    inputs, chains, labels = [], [], []
    for k, (vid, a, b, prep) in enumerate(segs):
        inputs += ["-i", os.path.join(SRC, f"{vid}.mp4")]
        seg_out = (b - a) / speed
        c = f"[{k}:v]trim=start={a}:end={b},setpts=(PTS-STARTPTS)/{speed:.5f},fps={FPS}"
        if prep == "square":
            c += (f",crop=794:794:563:111,split[fg{k}][bg{k}];"
                  f"[bg{k}]scale=1920:1920,crop=1920:1080,boxblur=40:2,eq=brightness=-0.12[bgb{k}];"
                  f"[fg{k}]scale=1000:1000[fgs{k}];[bgb{k}][fgs{k}]overlay=(W-w)/2:(H-h)/2")
        elif prep == "centre":  # zoom past the burned-in caption at bottom-left
            c += ",crop=1280:720:320:180"
        elif prep == "pushin":
            frames = int(seg_out * FPS) + 2
            c += (f",scale=3840:2160,zoompan=z='1+0.14*on/{frames}':d=1:"
                  "x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=25")
        c += f",scale=1920:1080,setsar=1[v{k}]"
        chains.append(c)
        labels.append(f"[v{k}]")
    fade_in = 0.8 if idx == 0 else 0.25
    fade_out_d = 1.2 if t1 >= total - 1e-6 else 0.25
    fc = ";".join(chains) + ";" + "".join(labels) + f"concat=n={len(segs)}:v=1:a=0," \
        f"tpad=stop_mode=clone:stop_duration=2,trim=duration={dur:.3f},setpts=PTS-STARTPTS," \
        f"fade=t=in:st=0:d={fade_in},fade=t=out:st={dur - fade_out_d:.3f}:d={fade_out_d}[v]"
    if os.path.exists(out) and os.environ.get("REBUILD") != "1":
        return out, speed
    run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", fc, "-map", "[v]",
         "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-pix_fmt", "yuv420p",
         "-r", str(FPS), out])
    return out, speed


# ---------------------------------------------------------------- subtitles
def ass_time(t):
    t = max(0, t)
    h, r = divmod(t, 3600)
    m, s = divmod(r, 60)
    return f"{int(h)}:{int(m):02d}:{s:05.2f}"


def srt_time(t):
    ms = int(round(t * 1000))
    h, r = divmod(ms, 3600000)
    m, r = divmod(r, 60000)
    s, ms = divmod(r, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def write_subs(starts, ends, bounds, total):
    head = """[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Inter,58,&H00FFFFFF,&H000000FF,&H00000000,&H96000000,1,0,0,0,100,100,0,0,1,3.6,1.6,2,170,170,64,1
Style: FactNum,Inter Display Black,104,&H0000D7FF,&H000000FF,&H00000000,&H78000000,0,0,0,0,100,100,3,0,1,4.5,3,7,92,90,70,1
Style: FactName,Inter Display ExtraBold,54,&H00FFFFFF,&H000000FF,&H00000000,&H78000000,0,0,0,0,100,100,2,0,1,3.4,2,7,98,90,186,1
Style: Title,Inter Display Black,124,&H00FFFFFF,&H000000FF,&H00000000,&H78000000,0,0,0,0,100,100,2,0,1,5,3,5,80,80,0,1
Style: TitleY,Inter Display Black,72,&H0000D7FF,&H000000FF,&H00000000,&H78000000,0,0,0,0,100,100,2,0,1,4,3,5,80,80,0,1
Style: TitleS,Inter Display SemiBold,42,&H00FFFFFF,&H000000FF,&H00000000,&H78000000,0,0,0,0,100,100,1,0,1,2.6,2,5,80,80,0,1
Style: Credit,Inter Medium,25,&H50FFFFFF,&H000000FF,&H90000000,&H00000000,0,0,0,0,100,100,0,0,1,1.4,0,9,40,44,30,1
Style: Label,Inter Medium,30,&H00FFFFFF,&H000000FF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,3,0,0,9,40,44,74,1
Style: Shade,Inter,10,&H64000000,&H000000FF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1
Style: End,Inter Display SemiBold,44,&H00FFFFFF,&H000000FF,&H00000000,&H78000000,0,0,0,0,100,100,0,0,1,2.4,1.5,5,80,80,0,1
Style: EndBig,Inter Display Black,96,&H0000D7FF,&H000000FF,&H00000000,&H78000000,0,0,0,0,100,100,4,0,1,4,3,5,80,80,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev = []

    def add(t0, t1, style, text, layer=0):
        ev.append(f"Dialogue: {layer},{ass_time(t0)},{ass_time(t1)},{style},,0,0,0,,{text}")

    srt = []
    for i, (_, cap, _) in enumerate(LINES):
        t1 = ends[i] + 0.5
        if i + 1 < len(LINES):
            t1 = min(t1, starts[i + 1] - 0.02)
        add(starts[i], t1, "Cap", cap.replace("—", "-"))
        srt.append(f"{i + 1}\n{srt_time(starts[i])} --> {srt_time(t1)}\n{cap}\n")

    # opening title
    add(0.3, 5.9, "Title", r"{\fad(500,500)\pos(960,430)}SPACE KE 8", 2)
    add(0.5, 5.9, "TitleY", r"{\fad(500,500)\pos(960,545)}HAIRAAN KAR DENE WALE FACTS", 2)
    add(0.9, 5.9, "TitleS", r"{\fad(500,500)\pos(960,628)}Hubble aur James Webb ki asli footage", 2)

    # fact cards
    for sec, (n, name) in FACTS.items():
        t0 = bounds[sec]
        add(t0, t0 + 3.6, "FactNum", r"{\fad(250,450)\move(52,70,92,70,0,300)}" + f"FACT #{n}", 3)
        add(t0 + 0.12, t0 + 3.6, "FactName", r"{\fad(250,450)\move(58,186,98,186,0,300)}" + name, 3)

    # honesty labels for illustrations
    order = [s for s, _, _ in LINES]
    secs = list(dict.fromkeys(order))
    for sec, text in LABELS.items():
        nxt = secs[secs.index(sec) + 1]
        t1 = bounds[nxt]
        if sec == "pillars":  # only over the 3D part (first segment)
            t1 = bounds[sec] + 19.9 / (30.4 / (bounds["jupiter"] - bounds["pillars"]))
        add(bounds[sec] + 0.3, t1 - 0.2, "Label", r"{\fad(300,300)}" + text, 1)

    # CC BY credit, always on until the end card
    end0 = total - TAIL + 0.2
    add(0, end0, "Credit", "Footage: ESA/Hubble & ESA/Webb · CC BY 4.0", 1)

    # end card
    add(end0, total, "Shade", r"{\fad(600,0)\p1}m 0 0 l 1920 0 1920 1080 0 1080{\p0}", 4)
    add(end0 + 0.3, total, "EndBig", r"{\fad(500,0)\pos(960,380)}LIKE • SHARE • SUBSCRIBE", 5)
    add(end0 + 0.6, total, "End", r"{\fad(500,0)\pos(960,560)}Footage: ESA/Hubble, ESA/Webb, NASA, CSA", 5)
    add(end0 + 0.6, total, "End", r"{\fad(500,0)\pos(960,625)}Creative Commons Attribution (CC BY 4.0) · links description mein", 5)
    add(end0 + 0.6, total, "End", r"{\fad(500,0)\pos(960,690)}Voice: AI (Hindi) · Music: Original", 5)

    with open(os.path.join(BUILD, "subs.ass"), "w", encoding="utf-8") as f:
        f.write(head + "\n".join(ev) + "\n")
    with open(os.path.join(OUT, "captions_hinglish.srt"), "w", encoding="utf-8") as f:
        f.write("\n".join(srt))


# ---------------------------------------------------------------- audio
def whoosh(seconds=1.1, amp=0.10):
    rng = np.random.default_rng(3)
    n = int(seconds * SR)
    noise = rng.standard_normal((n, 2))
    spec = np.fft.rfft(noise, axis=0)
    f = np.fft.rfftfreq(n, 1 / SR)
    shape = np.exp(-((np.log(f + 1) - np.log(900)) ** 2) / 1.2)
    noise = np.fft.irfft(spec * shape[:, None], n, axis=0)
    t = np.arange(n) / SR
    env = np.where(t < 0.55, (t / 0.55) ** 2, np.exp(-(t - 0.55) * 7))
    out = noise * env[:, None]
    return amp * out / np.abs(out).max()


def build_audio(starts, bounds, total):
    n = int(total * SR) + SR
    voice = np.zeros((n, 2), np.float32)
    for i in range(len(LINES)):
        a = decode(os.path.join(VOICE, f"line_{i:02d}.mp3"))
        s = int(starts[i] * SR)
        voice[s:s + len(a)] += a[: n - s]

    music_path = os.path.join(BUILD, "music.wav")
    run([sys.executable, os.path.join(HERE, "make_music.py"), music_path, f"{total + 0.5:.2f}"])
    music = decode(music_path)[:n]
    music = np.pad(music, ((0, n - len(music)), (0, 0)))

    # duck the music under the voice
    hop = SR // 100
    frames = n // hop
    rms = np.sqrt((voice[: frames * hop, 0].reshape(frames, hop) ** 2).mean(1))
    active = (rms > 0.01).astype(float)
    k = np.ones(25) / 25  # 0.25 s hold/smooth
    active = np.clip(np.convolve(active, k, "same") * 3, 0, 1)
    gain_f = 0.85 - 0.62 * active
    gain = np.interp(np.arange(n), np.arange(frames) * hop, gain_f)[:, None]

    fx = np.zeros_like(voice)
    w = whoosh()
    for sec in FACTS:
        s = int(max(0, bounds[sec] - 0.45) * SR)
        fx[s:s + len(w)] += w[: n - s]

    mix = voice * 1.0 + music * gain * 0.42 + fx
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
    starts, ends, bounds, total = timeline()
    print(f"total {total:.2f}s  voice ends {ends[-1]:.2f}s")

    edges = [bounds[g[0]] for g, _ in VIDEO] + [total]
    parts = []
    for idx, (groups, segs) in enumerate(VIDEO):
        p, speed = render_group(idx, segs, edges[idx], edges[idx + 1], total)
        print(f"  video {idx:02d} {'+'.join(groups):<16} {edges[idx]:7.2f}-{edges[idx + 1]:7.2f}  speed {speed:.2f}x")
        parts.append(p)
    with open(os.path.join(BUILD, "concat.txt"), "w") as f:
        f.writelines(f"file '{p}'\n" for p in parts)
    raw = os.path.join(BUILD, "video_raw.mp4")
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i",
         os.path.join(BUILD, "concat.txt"), "-c", "copy", raw])

    write_subs(starts, ends, bounds, total)
    mix = build_audio(starts, bounds, total)

    final = os.path.join(OUT, "space_facts_hinglish.mp4")
    run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-i", mix,
         "-vf", f"ass={os.path.join(BUILD, 'subs.ass')}",
         "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000",
         "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
         "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-t", f"{total:.3f}", final])

    meta = {"total_seconds": round(total, 2),
            "fact_times": {s: round(bounds[s], 2) for s in FACTS},
            "sources": SOURCES}
    with open(os.path.join(BUILD, "timeline.json"), "w") as f:
        json.dump(meta, f, indent=2)
    print("done", final, f"{duration(final):.2f}s")


if __name__ == "__main__":
    main()
