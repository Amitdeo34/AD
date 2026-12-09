# Ghoonghat Ki Galti: original animated short

An 82-second 2D animated video (1920×1080, 30 fps) with a Rajasthani folk theme:
a moonlit rooftop, a bride in a long ghoonghat, two whispering sakhis, a sleeping
"Rana ji" who turns out to be Jija ji, an angry-then-laughing Rana ji, and a
ghoomar dance with fireworks.

All the picture and all the sound are made from code in this folder. There are no
samples and no stock clips, and no melody or lyrics are taken from any existing
song, so the video does not trigger YouTube copyright (Content ID) claims.

| File | What it does |
|------|--------------|
| `music.py` | Synthesises the score with numpy/scipy: tanpura drone, dholak, nagara, manjira, khartal, claps, harmonium, shehnai, algoza-style flute, plus sound effects timed to the story. Writes `music.wav`. |
| `animation.html` | Draws every frame on a canvas (`render(t)`). Open it in a browser to preview; it plays `music.wav` alongside if that file sits next to it. |
| `render.cjs` | Drives headless Chromium frame by frame, encodes with ffmpeg and muxes the music into `ghoonghat-ki-galti.mp4`. |

## Rebuild

```bash
pip install numpy scipy
python3 music.py music.wav
node render.cjs stills 11,40,66   # quick check frames in stills/
node render.cjs video 4           # full video, 4 parallel workers
```

Needs Node with Playwright (Chromium) and ffmpeg.

## Story timeline

| Time | Scene |
|------|-------|
| 0–8 s | Desert sunset turns to night, camel caravan, fort lights up, title |
| 8–20 s | Rooftop: two sakhis whisper "gup chup" |
| 20–36 s | The bride, in a long ghoonghat, dances ghoomar with a glass of milk towards the sleeping "Rana ji" |
| 36–46 s | She tugs the chaadar: it's Jija ji! The milk spills, everyone gasps |
| 46–58 s | Rana ji stomps in angry; she lifts her ghoonghat and apologises; he bursts out laughing |
| 58–78 s | Everyone dances, with fireworks and marigold petals |
| 78–82 s | End card |
