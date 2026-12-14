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
  Models download to `voices/`. Per line, an episode can set `F5_SEEDS = {line: seed}` (another
  take when a word is slurred or dropped) and `F5_SPEEDS = {line: speed}` (below the default 1.05
  for a line with many pauses: F5 gives a line time by its text length, so a list of names can
  lose its first words). Check every F5 line with speech recognition (faster-whisper).
- `assets/`, `build/`, `out/`, `voices/` are not in git.

## Long videos (16:9)

An episode becomes a 1920x1080, 30 fps long video (3-5 min) with `FORMAT = "long"` in
`episodes/<slug>.py`. Same commands; Shorts are not affected. Example: `episodes/solar.py`.

```
python3 build.py solar --voice piper --preview 2,30,60   # quick layout check (robot voice)
python3 build.py solar --voice f5                         # final video -> out/solar/ (+ chapters.txt)
REBUILD=1 python3 build.py solar --voice f5               # after changing a .js file
```

- `longform.py`: the long-mode settings (size, fps, timing, encode), cue resolution, YouTube
  chapters, automatic sound effects per template and a brighter music bed.
- `engine/long.js`: landscape layout (captions, brand tag, chapter tag, grain, dissolves) and
  reusable scene templates, each listing its parameters: `title`, `photo` (slow camera move,
  HUD label, tags, an orbiting spacecraft), `spotlight` (cut-out object + fact list), `bignum`,
  `compare` (two photos, two objects to scale, or two bars/mountains), `list`, `quiz`
  (question, countdown, answer), `chapter`, `end` (Masti Lab badge, SUBSCRIBE -> SUBSCRIBED,
  no bell: the videos are made for kids).
- The episode file adds `SCENES = {scene: {"tpl": ..., params}}`. Times in params are cues:
  a caption word (`"suraj"`), its n-th use (`"tak#2"`), a line (`"line2"`), `"start"`/`"end"`,
  with an offset (`"suraj+0.4"`), or seconds from the scene start. A scene with
  `"chapter": "Name"` (and every `chapter` template) starts a YouTube chapter. `PAUSE =
  {line: seconds}` adds silence after a line (quiz countdown).
- A scene that no template fits is drawn by hand in `episodes/<slug>.js` as `S[scene]`
  (see `S.map` and `S.float` in `episodes/solar.js`); `LK` has the helpers (`LK.cue`,
  `LK.cutDraw`, `LK.space`, ...).
- Photos on black (planets, objects) can be cut out: `fit: "space"` or the `spotlight`,
  `compare` size and `bignum` templates remove the black background. A round object keeps its
  whole disc, and anything printed outside it (a caption in the photo's corner) is cleared. For
  an object that is not round but has a dark side (Saturn), set `LK.SOLID[key] = [cx, cy, rx, ry]`
  (fractions of the photo) in the episode's .js to keep that ellipse opaque.
- Placing things: `photo` with `fit: "space"` takes `obj_x`, `obj_y`, `size`; `label` may be a
  list of labels, each with its own `at`/`until`; a `compare` badge takes `x`, `y`. Check every
  scene with `--preview` stills before the final build.
