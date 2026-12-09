# Kids learning video: counting 1 to 10

An animated counting video for young children (ages 2–5), made entirely by code.

- **Hindi (default):** `Ginti-1-se-10-Hindi-Kids-1080p.mp4`. The voice is a child-like
  Hindi voice, and the on-screen words are in Devanagari (एक, दो, तीन …).
- **English:** `--lang en` gives the same video with English narration and text.

Output: MP4, 1920×1080, 30 fps, H.264 + AAC stereo, about 2 min 40 s.

## What is in the video

1. An intro with Ollie the Owl, the host.
2. One scene for each number from 1 to 10. Each scene shows a big number card with the
   Hindi word, and the objects pop in one at a time while they are counted aloud. The
   objects are 1 apple, 2 fish, 3 ducks, 4 frogs, 5 stars, 6 flowers, 7 ladybugs,
   8 balloons, 9 cupcakes and 10 butterflies, each scene in its own setting. A number track
   at the top shows progress, and a caption appears for each scene (e.g. "3 पीली बत्तखें").
3. A recap: "मेरे साथ गिनो!", counting 1 to 10 together.
4. An ending screen ("बहुत बढ़िया!") with confetti.

## How it is made

- **Art and animation:** every frame is drawn with Cairo as vector cartoon art. No stock
  images are used.
- **Voice:** a [Piper](https://github.com/rhasspy/piper) neural TTS voice, `hi_IN-priyamvada-medium`.
  Its pitch and formants are raised ×1.22 (about 230 Hz → 277 Hz) so it sounds like a child.
- **Text:** Devanagari is shaped by Pillow + libraqm, so matras, conjuncts and the
  chandrabindu sit correctly.
- **Music and sound effects:** synthesised with NumPy (marimba melody, ukulele-style strums,
  pops, a "ding" and whooshes). The music ducks under the voice.
- **Font:** Baloo 2 (SIL Open Font License, Google Fonts).

## Re-render

```bash
pip install pycairo numpy pillow piper-tts      # ffmpeg with libx264 must be installed
# font: Baloo2[wght].ttf from github.com/google/fonts (ofl/baloo2) into ~/.fonts/
# voice: hi_IN-priyamvada-medium.onnx (+ .onnx.json) from huggingface.co/rhasspy/piper-voices

python3 make_video.py --voice hi_IN-priyamvada-medium.onnx                 # Hindi
python3 make_video.py --lang en --voice en_US-amy-medium.onnx --pitch 1.2  # English, kid voice
python3 make_video.py --voice ... --stills 4,20,60                         # preview frames only
```

Options: `--pitch` sets how child-like the voice is (1.0 = original, 1.22 = default for
Hindi), and `--length-scale` sets the speaking speed (higher = slower). To change any spoken
or on-screen line, edit the `LANGS` table at the top of `make_video.py`.
