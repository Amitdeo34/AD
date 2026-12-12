# Science Shorts (realistic style)

Vertical 1080x1920, 60 fps science Shorts in Hindi/Hinglish: real public-domain and CC photos
with camera moves, colour grade, film grain, HUD graphics, big word-by-word captions,
synthesised cinematic music and sound effects.

```
python3 fetch_assets.py mosquito              # photos from Wikimedia Commons -> assets/mosquito/
python3 build.py mosquito --preview 1,9,20    # stills -> build/mosquito/preview/
python3 build.py mosquito                     # video  -> out/mosquito/
```

- `episodes/<slug>.py`: narration lines (scene, Hinglish caption, Devanagari voice text),
  photo list with licences, sound cues. `episodes/<slug>.js`: the scenes.
- `engine/`: shared drawing code and OFL fonts (Anton, Poppins).
- Voice: Azure Speech (`--voice azure`, key added by the network proxy), or the free offline
  F5-Hindi model from IIT Madras (`--voice f5`, CC BY 4.0: credit it in the description;
  `F5_VOICE=m1|m2|f1`), or Piper (`--voice piper`, robotic, previews only).
  Models download to `voices/`.
- `assets/`, `build/`, `out/`, `voices/` are not in git.
