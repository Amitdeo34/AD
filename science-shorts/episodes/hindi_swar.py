"""Long video (16:9): "अ से अनार, आ से आम" — the 13 Hindi swar (vowels) for toddlers and LKG kids (2-6) and their
parents. Made for kids. Realistic look: real Wikimedia Commons photos with gentle camera moves, clean bold
Devanagari letters in bright colours on a soft light background. No cartoons, no drawn faces.

FORMAT = "long" (1920x1080, 30 fps), built like episodes/abcd.py; every scene is drawn by hand in
episodes/hindi_swar.js. Devanagari text uses Baloo 2 ExtraBold (SIL OFL 1.1), loaded by the .js from
assets/hindi_swar/fonts/ (not in git: copy the @fontsource/baloo-2 devanagari/latin 800 woff2 files there).

Three rounds, so toddlers repeat and parents keep it playing:
  1. Seekho (learn): each swar one by one. The big letter is drawn stroke by stroke in writing order while the
     voice says it twice; a "?" tease, then "अ से अनार!" and the real photo with its word in Devanagari, Roman and
     English; then one tiny fun line.
  2. Gaao (chant): all 13 again as a rhythmic chant on an original 104 BPM beat (two rounds), each half-line on the
     beat. The chant voice is ONE line whose audio is assembled from separate F5 phrase takes placed on the beat
     grid (see CHANT below; the take is put into build/hindi_swar/voice/ under the name build.py expects).
  3. Pehchano (quiz): four photos, "Ye kis akshar se shuru hota hai?", a 3-2-1 countdown, then the letter.
  Then "Yaad rakho": a grid of all 13 swar lit one by one (one assembled line of the 13 single-letter takes),
  and the end card (LIKE tap, SUBSCRIBE -> SUBSCRIBED, no bell: made for kids).

Words: the usual school chart. ऋ uses ऋषि, shown with a public-domain painting (no photo of a living person);
औ uses औजार (tools), not औरत (no photos of people); अः has no common word, so it is shown as the "aah" sound you
make after a sip of cold water.
"""
import os

import numpy as np

import longform as _LF          # the episode adds its own chant beat to the engine's music (see music_for below)

TITLE = "अ से अनार आ से आम"
OUT_NAME = "a_se_anaar_hindi_swar.mp4"
SLUG = "hindi_swar"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # no bell anywhere, no "comment karo"

# key, letter, word (Devanagari), word (Roman), English, colour, fun line (caption), fun line (voice), fun chip
SWAR = [
    ("a", "अ", "अनार", "Anaar", "Pomegranate", "#F4364C",
     "Anaar ke andar, laal laal daane!", "अनार के अंदर, लाल लाल दाने!", "LAAL LAAL DAANE!"),
    ("aa", "आ", "आम", "Aam", "Mango", "#FF8A00",
     "Aam hai phalon ka raja, meetha meetha!", "आम है फलों का राजा, मीठा मीठा!", "PHALON KA RAJA!"),
    ("i", "इ", "इमली", "Imli", "Tamarind", "#8D5524",
     "Imli khatti khatti, munh mein aaya paani!", "इमली खट्टी खट्टी, मुँह में आया पानी!", "KHATTI KHATTI!"),
    ("ii", "ई", "ईख", "Eekh", "Sugarcane", "#2EAD4B",
     "Eekh chooso, meetha meetha ras!", "ईख चूसो, मीठा मीठा रस!", "MEETHA RAS!"),
    ("u", "उ", "उल्लू", "Ullu", "Owl", "#7B4DFF",
     "Ullu raat ko jaagta hai, hoo hoo!", "उल्लू रात को जागता है, हू हू!", "HOO HOO!"),
    ("uu", "ऊ", "ऊन", "Oon", "Wool", "#E91E8C",
     "Oon se bante hain, garam garam sweater!", "ऊन से बनते हैं, गरम गरम स्वेटर!", "GARAM SWEATER!"),
    ("ri", "ऋ", "ऋषि", "Rishi", "Sage", "#FF6D00",
     "Rishi jungle mein, dhyaan lagaate the!", "ऋषि जंगल में, ध्यान लगाते थे!", "DHYAAN!"),
    ("e", "ए", "एड़ी", "Edi", "Heel", "#00A9E0",
     "Edi uthao, panjon par chalo!", "एड़ी उठाओ, पंजों पर चलो!", "PANJON PAR!"),
    ("ai", "ऐ", "ऐनक", "Ainak", "Spectacles", "#1E5BFF",
     "Ainak lagao, sab saaf saaf dikhe!", "ऐनक लगाओ, सब साफ साफ दिखे!", "SAAF SAAF!"),
    ("o", "ओ", "ओखली", "Okhli", "Mortar", "#6D4C41",
     "Okhli mein kooto, dham dham dham!", "ओखली में कूटो, धम धम धम!", "DHAM DHAM!"),
    ("au", "औ", "औजार", "Auzaar", "Tools", "#546E7A",
     "Auzaar se theek karo, thak thak thak!", "औजार से ठीक करो, ठक ठक ठक!", "THAK THAK!"),
    ("am", "अं", "अंगूर", "Angoor", "Grapes", "#43A047",
     "Angoor ke guchhe, gol gol, raseele!", "अंगूर के गुच्छे, गोल गोल, रसीले!", "GOL GOL!"),
    ("ah", "अः", "", "", "", "#00ACC1",
     "Munh kholo, saans chhodo, ahh!", "मुँह खोलो, साँस छोड़ो, अः!", "AAAH!"),
]
KEYS = [s[0] for s in SWAR]
SW = {s[0]: s for s in SWAR}

LINES = [
    ("hook", "Aaj seekhenge Hindi ke saare swar, aur end mein mazedaar quiz hai!",
     "आज सीखेंगे हिंदी के सारे स्वर, और एंड में मजेदार क्विज है!"),
    ("hook", "Dekhte hain, tum kitne jawab de paate ho!",
     "देखते हैं, तुम कितने जवाब दे पाते हो!"),
    ("title", "Chalo, seekhte hain Hindi varnamala ke swar!",
     "चलो, सीखते हैं, हिंदी वर्णमाला के स्वर!"),
]
for _k, _L, _w, _wr, _en, _col, _fc, _fv, _chip in SWAR:
    if _k == "am":
        LINES.append(("khaas", "Ab aate hain, do khaas swar!", "अब आते हैं, दो खास स्वर!"))
    LINES.append((_k, f"{_L}... {_L}!", f"{_L}, {_L}!"))       # audio: two single-letter takes with a short gap
    if _k == "ah":
        LINES.append((_k, "Thanda paani piyo, aur bolo, अः!", "ठंडा पानी पियो, और बोलो, अः!"))
    else:
        LINES.append((_k, f"{_L} se {_wr}!", f"{_L} से {_w}!"))
    LINES.append((_k, _fc, _fv))

# the chant: two rounds of "अ से अनार, आ से आम, ...", each half-line on two beats of a 104 BPM grid
CHANT_BPM = 104
CHANT_PH = [(k, f"{L} se {wr}" if wr else f"{L}, {L}", f"{L} से {w}" if w else f"{L}, {L}") for k, L, w, wr, *_ in SWAR]
CHANT_MID = ("Phir se, zor se!", "फिर से, जोर से!")
CHANT_END = ("Shabaash!", "शाबाश!")
CHANT_BEAT = 60.0 / CHANT_BPM
CHANT_LEAD = 0.04            # build.py trims silence but keeps 40 ms before the first sound
YAAD_STEP, YAAD_LEAD = 0.8, 0.04     # yaad rakho: the 13 single-letter takes, one every 0.8 s


def chant_grid():
    """(beat index from the chant line start, kind, key or text) for every sung item."""
    g = []
    for r in range(2):
        b0 = r * 32
        for n, (k, cap, dev) in enumerate(CHANT_PH):
            g.append((b0 + 2 * n, "ph", k))
        if r == 0:
            g.append((28, "mid", CHANT_MID[0]))
    g.append((60, "end", CHANT_END[0]))
    return g


_chant_cap = ", ".join(c for _, c, _ in CHANT_PH)
_chant_dev = ", ".join(v for _, _, v in CHANT_PH)
LINES += [
    ("gaao", "Chalo, gaao mere saath! Taali bajao!", "चलो, गाओ मेरे साथ! ताली बजाओ!"),
    ("chant", f"{_chant_cap}! {CHANT_MID[0]} {_chant_cap}! {CHANT_END[0]}",
     f"{_chant_dev}! {CHANT_MID[1]} {_chant_dev}! {CHANT_END[1]}"),
    ("pehchano", "Pehchano toh jaanein! Photo dekho, aur akshar batao!",
     "पहचानो तो जानें! फोटो देखो, और अक्षर बताओ!"),
]
# quiz: key, photo, question (caption, voice), answer (caption, voice)
QUIZ = [
    ("q1", "u", "ullu2", ("Ye kya hai? Ye kis akshar se shuru hota hai?", "ये क्या है? ये किस अक्षर से शुरू होता है?"),
     ("उ se Ullu! Shabaash!", "उ से उल्लू! शाबाश!")),
    ("q2", "aa", "aam2", ("Ye phal dekho! Ye kis akshar se shuru hota hai?", "ये फल देखो! ये किस अक्षर से शुरू होता है?"),
     ("आ se Aam! Bahut badhiya!", "आ से आम! बहुत बढ़िया!")),
    ("q3", "ai", "ainak2", ("Ye kya hai? Socho, ye kis akshar se shuru hota hai?", "ये क्या है? सोचो, ये किस अक्षर से शुरू होता है?"),
     ("ऐ se Ainak! Ekdum sahi!", "ऐ से ऐनक! एकदम सही!")),
    ("q4", "am", "angoor2", ("Aakhri sawaal! Ye kis akshar se shuru hota hai?", "आखिरी सवाल! ये किस अक्षर से शुरू होता है?"),
     ("अं se Angoor! Tum toh champion ho!", "अं से अंगूर! तुम तो चैंपियन हो!")),
]
for _q, _k, _ph, (_qc, _qv), (_ac, _av) in QUIZ:
    LINES += [(_q, _qc, _qv), (_q, _ac, _av)]
LINES += [
    ("yaad", "Hindi ke terah swar, yaad rakho!", "हिंदी के तेरह स्वर, याद रखो!"),
    ("yaad", " ".join(s[1] for s in SWAR) + "!", ", ".join(s[1] for s in SWAR) + "!"),   # audio: the 13 single-letter takes
    ("end", "Shabaash! Tumne saare swar seekh liye!", "शाबाश! तुमने सारे स्वर सीख लिए!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar padhai ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार पढ़ाई के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {s[3].lower() for s in SWAR if s[3]} | {"swar", "quiz", "shabaash", "like", "subscribe", "ahh", "akshar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
ASSETS = {}
EXTRA_CREDITS = []

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"
_IDX = {s: i for i, (s, _, _) in reversed(list(enumerate(LINES)))}      # first line of each scene
# per-line seeds and speeds, chosen by faster-whisper checks (others: seed 7, speed 1.05)
F5_SEEDS = {}
F5_SPEEDS = {_IDX["hook"]: 0.95, _IDX["khaas"]: 0.9,
             **{_IDX[k] + 1: 0.9 for k in KEYS}}                  # "अ से अनार!": a little slower for small kids
PAUSE = {**{_IDX[k]: 0.45 for k in KEYS},                         # after "अ... अ!": the "?" tease before the reveal
         **{_IDX[q]: 3.3 for q, *_ in QUIZ}}                      # quiz: thinking time (3-2-1)
GAP, SCENE_GAP = 0.28, 0.45
HOLD = {**{k: 0.8 for k in KEYS}, "title": 0.9, "khaas": 0.5, "gaao": 0.0, "chant": 0.6, "yaad": 1.6,
        **{q: 0.9 for q, *_ in QUIZ}}
TAIL = 3.4

# per-letter visuals: reveal style (varied, never the same twice in a row), photo key and camera move
# styles: zoom (tight detail, then pull out), qcard ("?" card flips), blur (blurred, then sharp), keyhole (a circle
# opens), tiles (tiles turn over), curtain (two halves slide open), water (अः: a glass of water)
REVEAL = {"a": "zoom", "aa": "qcard", "i": "blur", "ii": "zoom", "u": "keyhole", "uu": "tiles", "ri": "curtain",
          "e": "blur", "ai": "zoom", "o": "qcard", "au": "tiles", "am": "keyhole", "ah": "water"}
PHOTO = {"a": "anaar", "aa": "aam", "i": "imli", "ii": "eekh", "u": "ullu", "uu": "oon", "ri": "rishi", "e": "edi",
         "ai": "ainak", "o": "okhli", "au": "auzaar", "am": "angoor", "ah": "paani"}
CAM = {}            # per-letter [[cx, cy, zoom], [cx, cy, zoom]] for the photo after the reveal
TEASE = {}          # per-letter [cx, cy, zoom] of the tight detail shown before the reveal (zoom style)
WORD_AT = {k: (SW[k][3].lower() if SW[k][3] else "paani") for k in KEYS}   # the caption word of the reveal


def _letter_spec(k):
    s = SW[k]
    sp = {"brand": False, "letter": s[1], "word": s[2], "roman": s[3], "en": s[4], "col": s[5], "chip": s[8],
          "photo": PHOTO[k], "reveal": REVEAL[k], "at": WORD_AT[k] + "-0.05", "fun_at": "line3", "num": KEYS.index(k) + 1}
    if k in CAM:
        sp["cam"] = CAM[k]
    if k in TEASE:
        sp["tease"] = TEASE[k]
    return sp


SCENES = {"hook": {"chapter": "Intro", "brand": False}, "title": {"brand": False},
          **{k: _letter_spec(k) for k in KEYS},
          "khaas": {"brand": False, "chapter": "अं aur अः"},
          "gaao": {"brand": False, "chapter": "Gaao mere saath"},
          "chant": {"brand": False, "bpm": CHANT_BPM, "lead": CHANT_LEAD,
                    "grid": [[b, kind, what] for b, kind, what in chant_grid()]},
          "pehchano": {"brand": False, "chapter": "Pehchano"},
          "yaad": {"brand": False, "chapter": "Yaad rakho", "step": YAAD_STEP, "lead": YAAD_LEAD},
          "end": {"brand": False, "chapter": "Shabaash! Bye bye"}}
SCENES["a"]["chapter"] = "Swar seekho (अ se औ)"
for _q, _k, _ph, _qq, _aa in QUIZ:
    SCENES[_q] = {"brand": False, "photo": _ph, "key": _k, "letter": SW[_k][1], "word": SW[_k][2], "roman": SW[_k][3],
                  "en": SW[_k][4], "col": SW[_k][5]}


# ---------------------------------------------------------------- the chant: beat grid and music
# The chant line's audio starts with the first phrase exactly on beat 1 (CHANT_LEAD seconds of the take are the
# phrase's soft onset). Grid (in beats from the line start): round 1 = 13 half-lines x 2 beats + 2 rest = 28,
# "Phir se, zor se!" = 4, round 2 = 28, "Shabaash!" = 4  -> 64 beats.
def chant_t0(tl):
    """Absolute time of beat 0 of the chant (the first phrase onset)."""
    return tl["lines"][_IDX["chant"]]["s"] + CHANT_LEAD


def chant_span(tl):
    t0 = chant_t0(tl)
    return t0 - 8 * CHANT_BEAT, t0 + 64 * CHANT_BEAT      # two bars of beat before the voice (under "Taali bajao!")


def _chant_music(M, n, t_start, t_end, SR):
    """Original 104 BPM nursery-chant groove: kick on 1 and 3, hand claps on 2 and 4, shaker eighths, a bouncy
    bass and a simple bell motif (an original pattern, not any known rhyme's tune)."""
    out = np.zeros((n, 2))
    beat = CHANT_BEAT
    nb = int(round((t_end - t_start) / beat)) + 2
    rnd = np.random.default_rng(104)

    def clap():                                            # three quick noise bursts, band-passed
        x = np.zeros(int(0.2 * SR))
        for j, d in enumerate((0.0, 0.011, 0.023)):
            nz = M.band_noise(0.17, 900, 6000, 40 + j)
            seg = nz * np.exp(-np.arange(len(nz)) / SR / (0.03 if j < 2 else 0.06))
            i = int(d * SR)
            x[i:i + len(seg)] += seg[: len(x) - i] * 0.5
        return x
    clap_s = clap()
    # bass notes per bar (C F G C), bell motif (scale degrees of C major pentatonic), all original
    bass_bar = [36, 41, 43, 36]
    motif = [72, 76, 79, 76, 74, 76, 72, None]
    for b in range(nb):
        t = t_start + b * beat
        if t > t_end + 0.05:
            break
        k = b % 4
        bar = b // 4
        fin = min(1.0, (b + 1) / 4)                        # a soft start over the first bar
        if k in (0, 2):
            M.put(out, M.kick() * 0.32 * fin, t)
        if k in (1, 3):
            M.put(out, clap_s * 0.16 * fin, t, pan=0.15)
        for e in range(2):
            M.put(out, M.hat(b * 2 + e) * (0.03 if e else 0.02) * fin, t + e * beat / 2, pan=-0.35 if e else 0.35)
        bn = bass_bar[bar % 4]
        tt = np.arange(int(0.42 * SR)) / SR
        f = M.hz(bn if k != 3 else bn + 7)
        bs = (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt / 0.22) * np.minimum(1, tt / 0.008)
        M.put(out, bs * 0.16 * fin, t)
        m = motif[(b * 2) % 8] if bar % 2 == 0 else motif[(b * 2 + 4) % 8]
        if m is not None and b >= 4:
            M.put(out, _LF._bell(M.hz(m + (5 if bar % 4 == 1 else 0)), 0.6) * 0.035, t + beat / 2, pan=0.4 * (-1) ** b)
    tt = np.arange(n) / SR
    env = np.clip((tt - t_start + 0.3) / 0.3, 0, 1) * np.clip((t_end + 1.2 - tt) / 1.2, 0, 1)
    return out * env[:, None]


_ENGINE_MUSIC = _LF.music


def music_for(total, tl, hits=()):
    """The engine's long-video bed, quiet during the chant (the chant groove is added as an effect in sfx, so it
    is not ducked under the chant voice)."""
    m = _ENGINE_MUSIC(total, tl, hits)
    if tl.get("slug") != SLUG:
        return m
    a, b = chant_span(tl)
    SR = len(m) / max(total, 1e-6)
    tt = np.arange(len(m)) / SR
    gate = 1 - np.clip((tt - (a - 1.0)) / 1.0, 0, 1) * np.clip((b + 1.5 - tt) / 1.0, 0, 1)
    return m * gate[:, None]


_LF.music = music_for       # build.py imports longform after this episode: it gets the gated bed


def sfx(put, tl, kw, M):
    sc = tl["scenes"]
    n = int((tl["total"] + 3) * M.SR)
    a, b = chant_span(tl)
    groove = _chant_music(M, n, a, b, M.SR)
    put(groove[:, 0] / 1.41, 0.0, pan=-1.0)                # put() takes mono: one channel at a time
    put(groove[:, 1] / 1.41, 0.0, pan=1.0)
    t0 = chant_t0(tl)
    for beat_i, kind, what in chant_grid():               # a soft pop as each letter lands on the beat
        put(M.pop(0.09 if kind == "ph" else 0.14), t0 + beat_i * CHANT_BEAT - 0.02, pan=0.2)
    for k in KEYS:                                         # learn: the pen squeak while the letter is drawn, the reveal
        s0, sp = sc[k]["t0"], tl["spec"][k]
        for j in range(6):
            put(M.click(0.05), s0 + 0.35 + j * 0.28, pan=-0.4)
        at = s0 + sp["at"]
        put(M.whoosh(0.18), at - 0.25, pan=0.3)
        put(M.ding(0.1), at, pan=0.3)
        put(M.pop(0.13), s0 + sp["fun_at"] + 0.1, pan=0.25)
    for q, *_ in QUIZ:                                     # quiz: tick-tock 3-2-1, then a ding
        rv = tl["lines"][sc[q]["line"] + 1]["s"] - 0.05
        put(M.pop(0.13), sc[q]["t0"] + 0.3)
        for i in range(3):
            put(M.click(0.3 if i % 2 == 0 else 0.22), rv - 3 + i, pan=0.3 * (-1) ** i)
        put(M.ding(0.15), rv)
    y0 = tl["lines"][sc["yaad"]["line"] + 1]["s"] + YAAD_LEAD  # yaad rakho: a pop on every letter
    for i in range(len(SWAR)):
        put(M.pop(0.1), y0 + i * YAAD_STEP - 0.03, pan=0.2)
    lk, sb = kw(tl, "end", "like") - 0.2, kw(tl, "end", "subscribe") - 0.25
    put(M.pop(0.15), lk)
    put(M.click(0.4), lk + 0.75)
    put(M.pop(0.15), sb)
    put(M.click(0.4), sb + 0.7)
