"""Long video (16:9): "अ से अनार, आ से आम" — the 13 Hindi swar (vowels) for toddlers and LKG kids (2-6) and their
parents. Made for kids. Realistic look: real Wikimedia Commons photos with gentle camera moves, clean bold
Devanagari letters in bright colours on a soft light background. No cartoons, no drawn faces.

FORMAT = "long" (1920x1080, 30 fps), built like episodes/abcd.py; every scene is drawn by hand in
episodes/hindi_swar.js. Devanagari text uses Baloo 2 ExtraBold (SIL OFL 1.1, licence file next to it), loaded by
the .js from assets/hindi_swar/fonts/ (the @fontsource/baloo-2 devanagari and latin 800 woff2 files).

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
        # the comma gives a short pause before the word (whisper heard the words far better), and splits the
        # caption so the word is not shown before the photo is revealed
        LINES.append((_k, f"{_L} se, {_wr}!", f"{_L} से, {_w}!"))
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
# photos (Wikimedia Commons; licences checked with the Commons API). The files live in assets/hindi_swar/ (not in git):
# fetch them with fetch_assets.py, or copy ullu/ullu2 from assets/owl (barn, hook) and eekh from assets/photosynthesis (cane).
ASSETS = {
    "anaar": ("File:Pomegranate 12.jpg", "CC BY 4.0", "Pradip paswan"),
    "aam": ("File:Ripe mangoes^anantapur^AP - panoramio.jpg", "CC BY 3.0", "rajaraman sundaram"),
    "aam2": ("File:A ripe yellow mango 2025.jpg", "CC0", "Saidismailanik"),
    "imli": ("File:Sweet Tamarind.JPG", "Public domain", "Miansari66"),
    "eekh": ("File:Sugarcane in 2021.01.jpg", "CC0", "CAPTAIN RAJU"),
    "ullu": ("File:American Barn Owl, Bear River, Utah (9637780911).jpg", "Public domain", "Brian Ferguson, USFWS Mountain-Prairie"),
    "ullu2": ("File:Great horned owl along lower Columbia River (51902502767).jpg", "Public domain", "Jake Bonello, USFWS Pacific"),
    "oon": ("File:Rotes Wollknäuel (15817140894).jpg", "CC BY 2.0", "Tim Reckmann from Hamm, Deutschland"),
    "rishi": ("File:Sage Narada at the hermitage of Sage Valmiki requesting him to write the Story of Rama.jpg", "Public domain",
              "anonymous (Pahari painting)"),
    "edi": ("File:Newborn-Baby-Feet.jpg", "Public domain", "Evan-Amos"),
    "ainak": ("File:A pair of black-framed glasses.jpg", "CC BY 2.0", "Shixart1985"),     # rotated 90 degrees, the frame's brand print painted out
    "ainak2": ("File:A wide range of eyeglasses in different shapes.jpg", "CC BY 2.0", "Shixart1985"),
    "okhli": ("File:Indian Kundi Sota traditional manual mortar and pestle.jpg", "CC BY 4.0", "Harvinder Chandigarh"),
    "auzaar": ("File:Hand-tool set with bits and accessories arranged on a white surface..jpg", "CC0", "Wilfredo Rodríguez (Wilfredor)"),
    "angoor": ("File:Green grape cluster on a white background.jpg", "CC0", "Endotoo"),
    "angoor2": ("File:Ripe grapes.jpg", "Public domain", "USDA photo by Scott Bauer"),
    "paani": ("File:Bubbles in glass of water.jpg", "Public domain", "Paolo Neo"),
}
EXTRA_CREDITS = []

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"
_IDX = {s: i for i, (s, _, _) in reversed(list(enumerate(LINES)))}      # first line of each scene
# per-line seeds and speeds, chosen by faster-whisper checks (others: seed 7, speed 1.05)
# F5 sets a take's length from its text: about 0.0277 s per UTF-8 byte / speed. At 1.05 the short "अ से अनार!" came
# out rushed (0.4 s of voice), so every line gets a speed for a calm pace small kids can follow: the "X से Y!" lines
# about 1.35 s, the rest about 0.75-0.9. Much slower (under ~0.45) makes F5 leak the end of its reference clip.
F5_SEEDS = {_IDX["pehchano"]: 11}       # seed 7 put a stray "a" before "pehchano" (faster-whisper small + medium)


def _sp(text, secs, lo=0.45, hi=0.9):
    return round(min(hi, max(lo, 0.0277 * len(text.encode()) / secs)), 2)


F5_SPEEDS = {i: 0.8 for i in range(len(LINES))}
F5_SPEEDS.update({_IDX["hook"]: 0.95, _IDX["hook"] + 1: 0.9, _IDX["title"]: 0.85, _IDX["end"]: 0.85,
                  **{_IDX[k] + 1: _sp(LINES[_IDX[k] + 1][2], 1.35) for k in KEYS if k != "ah"},
                  **{_IDX[k] + 2: 0.75 for k in KEYS},                       # the fun lines
                  **{_IDX[q] + 1: _sp(LINES[_IDX[q] + 1][2], 2.1, hi=0.8) for q, *_ in QUIZ}})
for _i in (_IDX[k] for k in KEYS):            # assembled lines ("अ... अ!", the chant, the yaad run, the end line)
    F5_SPEEDS.pop(_i)
for _i in (_IDX["chant"], _IDX["yaad"] + 1, len(LINES) - 1):
    F5_SPEEDS.pop(_i)
PAUSE = {**{_IDX[k]: 0.6 for k in KEYS},                          # after "अ... अ!": the "?" tease before the reveal
         **{_IDX[k] + 1: 0.6 for k in KEYS},                      # after "अ से अनार!": a moment with the photo
         **{_IDX[q]: 3.3 for q, *_ in QUIZ}}                      # quiz: thinking time (3-2-1)
# CUT_BEFORE 1.0: every scene starts a second before its first line, so the big letter is already being written
# when the voice says it. The part of HOLD a scene shows after its last line is HOLD + SCENE_GAP - CUT_BEFORE.
GAP, SCENE_GAP, CUT_BEFORE = 0.28, 0.45, 1.0
HOLD = {**{k: 2.0 for k in KEYS}, "hook": 1.0, "title": 1.3, "khaas": 1.0, "gaao": 1.0, "chant": 1.6, "pehchano": 1.0,
        "yaad": 2.2, **{q: 1.5 for q, *_ in QUIZ}}
TAIL = 3.4


# ---------------------------------------------------------------- writing order of the 13 big letters
# Centre lines of every stroke of the Baloo 2 ExtraBold glyph, in writing order (main body, then the vertical bar,
# the headline (shirorekha), and the matras / dots on top last). Units: em, x from the glyph centre (text-align
# centre), y UP from the baseline. "w" is the width of the reveal brush (em); {"dot": [x, y, r]} grows a dot.
def _sh(path, dx):
    return [[round(x + dx, 3), y] for x, y in path]


_A3 = [[-0.29, 0.53], [-0.22, 0.575], [-0.13, 0.58], [-0.05, 0.55], [-0.025, 0.48], [-0.045, 0.41], [-0.1, 0.36],
       [-0.18, 0.325], [-0.245, 0.32], [-0.1, 0.315], [-0.04, 0.28], [-0.025, 0.2], [-0.045, 0.12], [-0.12, 0.075],
       [-0.21, 0.07], [-0.29, 0.1], [-0.33, 0.14]]
_ACON = [[-0.02, 0.30], [0.08, 0.30], [0.17, 0.30]]
_ABAR = [[0.245, 0.55], [0.245, 0.03]]


def _a_base(dx):
    return [{"p": _sh(_A3, dx), "w": 0.2}, {"p": _sh(_ACON, dx), "w": 0.17}, {"p": _sh(_ABAR, dx), "w": 0.2}]


def _head(x0, x1):
    return {"p": [[x0, 0.56], [x1, 0.56]], "w": 0.15}


_I_BODY = [[0.13, 0.47], [0.13, 0.41], [0.02, 0.40], [-0.08, 0.39], [-0.15, 0.35], [-0.17, 0.29], [-0.13, 0.235],
           [-0.04, 0.235], [0.07, 0.235], [0.16, 0.21], [0.2, 0.15], [0.19, 0.08], [0.12, 0.03], [0.0, 0.02], [-0.1, 0.04],
           [-0.17, 0.09], [-0.19, 0.13]]
_I_TAIL = [[-0.11, 0.0], [-0.07, -0.07], [-0.03, -0.13], [0.03, -0.15], [0.09, -0.13], [0.12, -0.09]]
_U_BODY = [[0.07, 0.52], [0.11, 0.46], [0.11, 0.40], [0.07, 0.345], [0.0, 0.315], [-0.12, 0.31], [0.0, 0.31], [0.1, 0.28],
           [0.125, 0.2], [0.125, 0.12], [0.07, 0.06], [-0.03, 0.045], [-0.12, 0.06], [-0.18, 0.1], [-0.19, 0.13]]
_UU_TAIL = [[0.0, 0.26], [0.07, 0.30], [0.17, 0.30], [0.25, 0.26], [0.285, 0.17], [0.27, 0.08], [0.21, 0.03], [0.15, 0.05],
            [0.14, 0.09]]
_E_LEFT = [[-0.14, 0.53], [-0.14, 0.24], [-0.13, 0.17], [0.0, 0.08], [0.12, 0.02], [0.18, -0.025]]
_E_HOOK = [[0.16, 0.52], [0.165, 0.38], [0.15, 0.27], [0.1, 0.235]]
_AI_MATRA = [[-0.14, 0.82], [-0.06, 0.83], [0.04, 0.76], [0.1, 0.68], [0.15, 0.62]]
_O_MATRA = [[0.11, 0.80], [0.19, 0.83], [0.27, 0.77], [0.33, 0.70], [0.4, 0.62]]
_AU_M1 = [[0.09, 0.74], [0.15, 0.76], [0.23, 0.72], [0.34, 0.63]]
_AU_M2 = [[0.26, 0.87], [0.32, 0.88], [0.39, 0.82], [0.42, 0.72], [0.42, 0.64]]
_II_CURL = [[0.08, 0.63], [0.03, 0.70], [0.04, 0.79], [0.1, 0.845], [0.18, 0.85], [0.23, 0.82], [0.24, 0.78]]
_RI_LEFT = [[-0.35, 0.39], [-0.33, 0.35], [-0.22, 0.33], [-0.1, 0.29], [-0.2, 0.21], [-0.29, 0.15], [-0.35, 0.12]]
_RI_RIGHT = [[0.08, 0.34], [0.15, 0.37], [0.21, 0.41], [0.28, 0.415], [0.32, 0.36], [0.29, 0.28], [0.2, 0.235], [0.1, 0.225],
             [0.2, 0.235], [0.3, 0.22], [0.33, 0.15], [0.3, 0.07], [0.23, 0.035], [0.17, 0.07], [0.17, 0.12]]
_S = -0.149                       # where अ sits inside आ, ओ, औ
_BAR2 = {"p": [[0.39, 0.55], [0.39, 0.03]], "w": 0.2}
STROKES = {
    "a": _a_base(0) + [_head(0.09, 0.41)],
    "aa": _a_base(_S) + [_BAR2, _head(-0.06, 0.54)],
    "i": [{"p": _I_BODY, "w": 0.2}, {"p": _I_TAIL, "w": 0.15}, _head(-0.3, 0.31)],
    "ii": [{"p": _I_BODY, "w": 0.2}, {"p": _I_TAIL, "w": 0.15}, _head(-0.3, 0.31), {"p": _II_CURL, "w": 0.16}],
    "u": [{"p": _U_BODY, "w": 0.2}, _head(-0.27, 0.28)],
    "uu": [{"p": _sh(_U_BODY, -0.14), "w": 0.2}, {"p": _UU_TAIL, "w": 0.17}, _head(-0.41, 0.41)],
    "ri": [{"p": _RI_LEFT, "w": 0.16}, {"p": [[0.0, 0.55], [0.0, 0.04]], "w": 0.2}, {"p": _RI_RIGHT, "w": 0.16},
           _head(-0.44, 0.44)],
    "e": [{"p": _E_LEFT, "w": 0.2}, {"p": _E_HOOK, "w": 0.2}, _head(-0.32, 0.32)],
    "ai": [{"p": _E_LEFT, "w": 0.2}, {"p": _E_HOOK, "w": 0.2}, _head(-0.32, 0.32), {"p": _AI_MATRA, "w": 0.15}],
    "o": _a_base(_S) + [_BAR2, _head(-0.06, 0.54), {"p": _O_MATRA, "w": 0.15}],
    "au": _a_base(_S) + [_BAR2, _head(-0.06, 0.54), {"p": _AU_M1, "w": 0.13}, {"p": _AU_M2, "w": 0.15}],
    "am": _a_base(0) + [_head(0.09, 0.41), {"dot": [0.243, 0.777, 0.1]}],
    "ah": _a_base(-0.115) + [_head(-0.03, 0.53), {"dot": [0.393, 0.364, 0.1]}, {"dot": [0.393, 0.124, 0.1]}],
}
DRAW_AT, DRAW_MAX, DRAW_GAP, DRAW_SPEED = 0.2, 2.0, 0.07, 2.0     # seconds from the scene start; em per second


def stroke_times(k):
    """[start, end] of every stroke of letter k, in seconds from the scene start (same numbers in the .js)."""
    st = STROKES[k]
    lens = [0.25 if "dot" in s else sum(np.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(s["p"], s["p"][1:])) for s in st]
    gaps = DRAW_GAP * (len(st) - 1)
    speed = max(DRAW_SPEED, sum(lens) / (DRAW_MAX - gaps))
    out, t = [], DRAW_AT
    for L in lens:
        d = max(0.14, L / speed)
        out.append([round(t, 3), round(t + d, 3)])
        t += d + DRAW_GAP
    return out

# per-letter visuals: reveal style (varied, never the same twice in a row), photo key and camera move
# styles: zoom (tight detail, then pull out), qcard ("?" card flips), blur (blurred, then sharp), keyhole (a circle
# opens), tiles (tiles turn over), curtain (two halves slide open), water (अः: a glass of water)
REVEAL = {"a": "zoom", "aa": "qcard", "i": "blur", "ii": "zoom", "u": "keyhole", "uu": "tiles", "ri": "curtain",
          "e": "blur", "ai": "zoom", "o": "qcard", "au": "tiles", "am": "keyhole", "ah": "water"}
PHOTO = {"a": "anaar", "aa": "aam", "i": "imli", "ii": "eekh", "u": "ullu", "uu": "oon", "ri": "rishi", "e": "edi",
         "ai": "ainak", "o": "okhli", "au": "auzaar", "am": "angoor", "ah": "paani"}
CAM = {             # per-letter [[cx, cy, zoom], [cx, cy, zoom]] for the photo after the reveal
    "a": [[0.45, 0.5, 1.0], [0.78, 0.5, 1.45]],           # the whole fruit, then into the seeds (laal daane)
    "aa": [[0.5, 0.5, 1.0], [0.5, 0.45, 1.2]],
    "ii": [[0.5, 0.55, 1.0], [0.5, 0.62, 1.18]],
    "u": [[0.42, 0.42, 1.05], [0.42, 0.36, 1.3]],         # barn owl: onto the face
    "ai": [[0.44, 0.36, 1.05], [0.45, 0.34, 1.3]],
    "au": [[0.5, 0.5, 1.0], [0.42, 0.5, 1.2]],            # hammer, pliers, spanner
    "ri": [[0.55, 0.55, 1.05], [0.63, 0.64, 1.9]],        # the painting, then onto the sages at the hut
    "i": [[0.5, 0.5, 1.0], [0.45, 0.45, 1.2]],
    "uu": [[0.6, 0.5, 1.0], [0.66, 0.52, 1.25]],
    "e": [[0.45, 0.52, 1.0], [0.4, 0.55, 1.12]],          # baby feet: the heel gets a ring (MARK)
    "o": [[0.5, 0.62, 1.0], [0.5, 0.68, 1.15]],
    "am": [[0.5, 0.5, 1.0], [0.5, 0.45, 1.2]],
    "ah": [[0.5, 0.5, 1.0], [0.5, 0.55, 1.2]],
}
TEASE = {           # per-letter [cx, cy, zoom] of the tight detail shown before the reveal (zoom style)
    "a": [0.83, 0.45, 3.2], "ii": [0.5, 0.78, 3.2], "ai": [0.47, 0.3, 3.2],
}
WORD_AT = {k: (SW[k][3].lower() if SW[k][3] else "paani") for k in KEYS}   # the caption word of the reveal
# fun line: the photo bumps on these words; MARK: a ring on a spot of the photo [x, y (0..1), label]
ACTW = {"a": ["laal"], "aa": ["meetha"], "i": ["khatti"], "ii": ["meetha"], "u": ["hoo"], "uu": ["garam"],
        "e": ["uthao", "panjon"], "ai": ["saaf"], "o": ["dham"], "au": ["thak"], "am": ["gol"], "ah": ["ahh"]}
MARK = {"e": [0.33, 0.645, "एड़ी", 0.62]}


def _letter_spec(k):
    s = SW[k]
    sp = {"brand": False, "letter": s[1], "word": s[2], "roman": s[3], "en": s[4], "col": s[5], "chip": s[8],
          "photo": PHOTO[k], "style": REVEAL[k], "at": WORD_AT[k] + "-0.05", "sub_at": "line3", "idx": KEYS.index(k) + 1,
          "strokes": STROKES[k], "st": stroke_times(k), "actw": ACTW.get(k, [])}
    if k in MARK:
        sp["mark"] = MARK[k]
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
QCAM = {"q1": [[0.48, 0.4, 1.0], [0.48, 0.32, 1.25]], "q2": [[0.5, 0.45, 1.0], [0.52, 0.45, 1.25]],
        "q3": [[0.5, 0.5, 1.05], [0.55, 0.5, 1.25]], "q4": [[0.5, 0.5, 1.0], [0.5, 0.45, 1.2]]}
for _q, _k, _ph, _qq, _aa in QUIZ:
    SCENES[_q] = {"brand": False, "photo": _ph, "key": _k, "letter": SW[_k][1], "word": SW[_k][2], "roman": SW[_k][3],
                  "en": SW[_k][4], "col": SW[_k][5], "cam": QCAM[_q]}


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
        for j, (a0, a1) in enumerate(sp["st"]):            # a soft pencil scratch while each stroke is written
            nz = M.band_noise(max(0.12, a1 - a0), 2500, 7000, 300 + j)
            i = np.arange(len(nz))
            env = np.minimum(1, i / (0.03 * M.SR)) * np.minimum(1, (len(nz) - i) / (0.04 * M.SR)) * np.linspace(1, 0.6, len(nz))
            put(nz * env * 0.022, s0 + a0, pan=-0.45)
        at = s0 + sp["at"]
        put(M.whoosh(0.18), at - 0.25, pan=0.3)
        put(M.ding(0.1), at, pan=0.3)
        put(M.pop(0.13), s0 + sp["sub_at"] + 0.1, pan=0.25)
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
