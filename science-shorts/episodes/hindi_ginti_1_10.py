"""Long video (16:9): "Ek do teen: ginti 1 se 10" — counting 1 to 10 in Hindi for toddlers and LKG kids (2-6) and their
parents. Made for kids. Realistic look: real Wikimedia Commons / NASA photos and a real NASA launch clip with gentle
camera moves; numbers and badges are clean bold graphics in bright colours. No cartoons, no drawn faces.

FORMAT = "long" (1920x1080, 30 fps), built like episodes/hindi_swar.py; every scene is drawn by hand in
episodes/hindi_ginti_1_10.js. Devanagari text uses Baloo 2 ExtraBold (SIL OFL 1.1), loaded by the .js from
assets/hindi_swar/fonts/.

Rounds:
  Hook: "Aaj hum 1 se 10 tak ginenge, aur end mein rocket udega! 10, 9, 8..." and the quiz promise.
  1. Gino (count): each number with a real photo of exactly that many things. The photo hides behind a reveal
     (varied styles), then the voice counts the things one by one while a number badge pops onto each one; then the
     number big in three forms (३ · 3 · तीन · Teen · Three) and "Bolo, teen!" with a moment for the child to say it.
  2. Gaao (chant): 1-10 again as an original rhythmic chant on a 104 BPM beat (two rounds): two numbers on two beats,
     then an action ("taali bajao!") on the next two. The chant voice is ONE line assembled from separate F5 takes
     placed on the beat grid (see CHANT below).
  3. Kitne hain? (quiz): four photos, "Gino, kitne hain?", a 3-2-1 countdown, then the number.
  4. Ulti ginti: 10 to 1 over a real NASA launch (Artemis II, public domain): the engines light on "teen, do, ek",
     the rocket lifts off on "zero, lift off!", then climbs toward the Moon.
  Then "Yaad rakho" (a row of १-१० lit one by one) and the end card (LIKE tap, SUBSCRIBE -> SUBSCRIBED, no bell).

The lines made of single number words (the count lines, the hook countdown, the chant, the rocket countdown and the
yaad run) are assembled from checked single-word takes by a scratch script and saved under the file names build.py
expects (build/hindi_ginti_1_10/voice/), so build.py reuses them.
"""
import numpy as np

import longform as _LF          # the episode adds its own chant beat to the engine's music (see music_for below)

TITLE = "एक दो तीन: गिनती 1 से 10"
OUT_NAME = "ek_do_teen_ginti_1_se_10.mp4"
SLUG = "hindi_ginti_1_10"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # no bell anywhere, no "comment karo"

# n, Devanagari numeral, word (Devanagari), word (Roman), English, colour
NUMS = [
    (1, "१", "एक", "Ek", "One", "#F4364C"),
    (2, "२", "दो", "Do", "Two", "#FF8A00"),
    (3, "३", "तीन", "Teen", "Three", "#F2A900"),
    (4, "४", "चार", "Chaar", "Four", "#2EAD4B"),
    (5, "५", "पाँच", "Paanch", "Five", "#00A9E0"),
    (6, "६", "छह", "Chhah", "Six", "#1E5BFF"),
    (7, "७", "सात", "Saat", "Seven", "#7B4DFF"),
    (8, "८", "आठ", "Aath", "Eight", "#E91E8C"),
    (9, "९", "नौ", "Nau", "Nine", "#00A0B4"),
    (10, "१०", "दस", "Das", "Ten", "#FF6D00"),
]
NUM = {n: r for n, *r in NUMS}          # n -> (numeral, word, roman, english, colour)
ZERO = ("०", "जीरो", "Zero")

# the counting round: n -> photo key, thing (Devanagari, Roman, English), reveal word, reveal style,
# line 1 (caption, voice), the things' word in line 3 (caption, voice)
OBJ = {
    1: ("chaand", ("चाँद", "Chaand", "Moon"), "chaand", "zoom",
        ("Raat ko aasmaan mein, ye kya chamakta hai? Chaand!", "रात को आसमान में, ये क्या चमकता है? चाँद!"),
        ("chaand", "चाँद")),
    2: ("titli", ("तितलियाँ", "Titliyan", "Butterflies"), "titliyan", "qcard",
        ("Phoolon par, rang birangi titliyan! Chalo, gino!", "फूलों पर, रंग बिरंगी तितलियाँ! चलो, गिनो!"),
        ("titliyan", "तितलियाँ")),
    3: ("aam", ("आम", "Aam", "Mangoes"), "aam", "keyhole",
        ("Raseele, meethe meethe aam! Chalo, gino!", "रसीले, मीठे मीठे आम! चलो, गिनो!"),
        ("aam", "आम")),
    4: ("billi", ("बिल्लियाँ", "Billiyan", "Kittens"), "billiyan", "blur",
        ("Dekho, chhoti chhoti billiyan! Gino mere saath!", "देखो, छोटी छोटी बिल्लियाँ! गिनो मेरे साथ!"),
        ("billiyan", "बिल्लियाँ")),
    5: ("seb", ("सेब", "Seb", "Apples"), "seb", "tiles",
        ("Laal peele, gol gol seb! Chalo, gino!", "लाल पीले, गोल गोल सेब! चलो, गिनो!"),
        ("seb", "सेब")),
    6: ("mombatti", ("मोमबत्तियाँ", "Mombattiyan", "Candles"), "mombattiyan", "curtain",
        ("Janamdin ka cake, aur jalti mombattiyan! Chalo, gino!", "जन्मदिन का केक, और जलती मोमबत्तियाँ! चलो, गिनो!"),
        ("mombattiyan", "मोमबत्तियाँ")),
    7: ("ladybug", ("धब्बे", "Dhabbe", "Spots"), "ladybug", "zoom",
        ("Laal ladybug ki peeth par, kaale kaale dhabbe! Gino!", "लाल लेडीबग की पीठ पर, काले काले धब्बे! गिनो!"),
        ("dhabbe", "धब्बे")),
    8: ("octopus", ("बाँहें", "Baahein", "Arms"), "baahein", "keyhole",
        ("Octopus ki lambi lambi baahein! Chalo, gino!", "ऑक्टोपस की लंबी लंबी बाँहें! चलो, गिनो!"),
        ("baahein", "बाँहें")),
    9: ("chidiya", ("चिड़ियाँ", "Chidiyaan", "Birds"), "chidiyaan", "qcard",
        ("Bijli ke taar par, chhoti chhoti chidiyaan! Chalo, gino!", "बिजली के तार पर, छोटी छोटी चिड़ियाँ! चलो, गिनो!"),
        ("chidiyaan", "चिड़ियाँ")),
    10: ("ande", ("अंडे", "Ande", "Eggs"), "ande", "tiles",
         ("Dibbe mein rakhe, murgi ke ande! Chalo, gino!", "डिब्बे में रखे, मुर्गी के अंडे! चलो, गिनो!"),
         ("ande", "अंडे")),
}
NKEYS = [f"n{n}" for n in range(1, 11)]

COUNT_STEP, COUNT_LEAD = 0.72, 0.04     # count lines: one single-word take every COUNT_STEP s (40 ms lead, as build.py trims)
HOOK_STEP = 0.62                         # hook: "das, nau, aath..."
CD_STEP = 1.0                            # the rocket countdown: das ... ek, zero, then "lift off!"
CD_LIFT = 0.95                           # "lift off!" starts this long after "zero"
YAAD_STEP, YAAD_LEAD = 0.8, 0.04         # yaad rakho: ek ... das, one every 0.8 s


def _count_cap(n, desc=False):
    seq = range(n, 0, -1) if desc else range(1, n + 1)
    out = ", ".join(f"{NUM[k][2].lower()} {NUM[k][0]}" for k in seq)
    return out[0].upper() + out[1:]


def _count_dev(n, desc=False):
    seq = range(n, 0, -1) if desc else range(1, n + 1)
    return ", ".join(NUM[k][1] for k in seq)


LINES = [
    ("hook", "Aaj hum १ se १० tak ginenge, aur end mein, rocket udega!",
     "आज हम एक से दस तक गिनेंगे, और एंड में, रॉकेट उड़ेगा!"),
    ("hook", "Das १०, nau ९, aath ८...", "दस, नौ, आठ..."),                       # audio: three single-word takes
    ("hook", "Quiz bhi hai! Taiyaar?", "क्विज भी है! तैयार?"),
    ("title", "Chalo, ginti shuru karein!", "चलो, गिनती शुरू करें!"),
]
for _n in range(1, 11):
    _ph, _th, _rw, _st, (_c1, _v1), (_tc, _tv) = OBJ[_n]
    _nu, _w, _r, _en, _col = NUM[_n]
    LINES += [
        (f"n{_n}", _c1, _v1),
        (f"n{_n}", _count_cap(_n) + "!", _count_dev(_n) + "!"),                # audio: the single-word takes, COUNT_STEP apart
        (f"n{_n}", f"{_r} {_nu} {_tc}! Bolo, {_r.lower()} {_nu}!", f"{_w} {_tv}! बोलो, {_w}!"),
    ]

# ---------------------------------------------------------------- the chant (original lyrics, original beat)
CHANT_BPM = 104
CHANT_BEAT = 60.0 / CHANT_BPM
CHANT_LEAD = 0.04            # build.py trims silence but keeps 40 ms before the first sound
# per bar: two numbers on beats 1 and 2, then an action on beats 3-4
CHANT_ACT = [("Taali bajao!", "ताली बजाओ!", "TAALI BAJAO!", "clap"),
             ("Kadam badhao!", "कदम बढ़ाओ!", "KADAM BADHAO!", "step"),
             ("Haath hilao!", "हाथ हिलाओ!", "HAATH HILAO!", "wave"),
             ("Kood lagao!", "कूद लगाओ!", "KOOD LAGAO!", "jump"),
             ("Sab mil gaao!", "सब मिल गाओ!", "SAB MIL GAAO!", "sing")]
CHANT_MID = ("Phir se, zor se!", "फिर से, जोर से!")
CHANT_END = ("Shabaash!", "शाबाश!")
ROUND_BEATS = 4 * len(CHANT_ACT)         # 20
MID_BEAT = ROUND_BEATS                    # "Phir se, zor se!" on beat 20 (4 beats)
R2_BEAT = ROUND_BEATS + 4                 # round 2 from beat 24
END_BEAT = R2_BEAT + ROUND_BEATS          # "Shabaash!" on beat 44
CHANT_BEATS = END_BEAT + 4                # 48


def chant_grid():
    """(beat index from the chant line start, kind, what) for every sung item."""
    g = []
    for r, b0 in enumerate((0, R2_BEAT)):
        for i in range(len(CHANT_ACT)):
            g.append((b0 + 4 * i, "num", 2 * i + 1))
            g.append((b0 + 4 * i + 1, "num", 2 * i + 2))
            g.append((b0 + 4 * i + 2, "act", i))
        if r == 0:
            g.append((MID_BEAT, "mid", 0))
    g.append((END_BEAT, "end", 0))
    return g


def _chant_round(cap):
    out = []
    for i, a in enumerate(CHANT_ACT):
        n1, n2 = 2 * i + 1, 2 * i + 2
        if cap:
            out.append(f"{NUM[n1][2]} {NUM[n1][0]}, {NUM[n2][2].lower()} {NUM[n2][0]}, {a[0].lower()}")
        else:
            out.append(f"{NUM[n1][1]}, {NUM[n2][1]}, {a[1]}")
    return " ".join(out)


LINES += [
    ("gaao", "Chalo, gaao mere saath! Taali bajao!", "चलो, गाओ मेरे साथ! ताली बजाओ!"),   # the checked take from hindi_swar
    ("chant", f"{_chant_round(True)} {CHANT_MID[0]} {_chant_round(True)} {CHANT_END[0]}",
     f"{_chant_round(False)} {CHANT_MID[1]} {_chant_round(False)} {CHANT_END[1]}"),
    ("quiz", "Quiz time! Photo dekho, aur gino, kitne hain?", "क्विज टाइम! फोटो देखो, और गिनो, कितने हैं?"),
]

# quiz: key, photo, answer n, question (caption, voice), answer (caption, voice)
QUIZ = [
    ("q1", "pille", 3, ("Pyaare pyaare pille! Gino, kitne pille hain?", "प्यारे प्यारे पिल्ले! गिनो, कितने पिल्ले हैं?"),
     ("Teen ३ pille! Shabaash!", "तीन पिल्ले! शाबाश!")),
    ("q2", "bandar", 2, ("Ped par bandar! Gino, kitne bandar hain?", "पेड़ पर बंदर! गिनो, कितने बंदर हैं?"),
     ("Do २ bandar! Bahut badhiya!", "दो बंदर! बहुत बढ़िया!")),
    ("q3", "tote", 5, ("Rang birange tote! Kitne tote hain?", "रंग बिरंगे तोते! कितने तोते हैं?"),
     ("Paanch ५ tote! Ekdum sahi!", "पाँच तोते! एकदम सही!")),
    ("q4", "aam4", 4, ("Aakhri sawaal! Kitne aam hain?", "आखिरी सवाल! कितने आम हैं?"),
     ("Chaar ४ aam! Tum toh champion ho!", "चार आम! तुम तो चैंपियन हो!")),
]
for _q, _ph, _n, (_qc, _qv), (_ac, _av) in QUIZ:
    LINES += [(_q, _qc, _qv), (_q, _ac, _av)]

_cd_cap = _count_cap(10, desc=True) + f", {ZERO[2].lower()} {ZERO[0]}! Lift off!"
_cd_dev = _count_dev(10, desc=True) + f", {ZERO[1]}! लिफ्ट ऑफ!"
LINES += [
    ("rocket", "Sabse mazedaar! Rocket udne ko taiyaar hai!", "सबसे मजेदार! रॉकेट उड़ने को तैयार है!"),
    ("rocket", "Mere saath, ulti ginti bolo!", "मेरे साथ, उल्टी गिनती बोलो!"),
    ("ulti", _cd_cap, _cd_dev),                                                # audio: single-word takes + "lift off!"
    ("ulti", "Upar, upar, aur upar! Chaand ki taraf!", "ऊपर, ऊपर, और ऊपर! चाँद की तरफ!"),
    ("yaad", "Chalo, yaad karte hain, १ se १० tak!", "चलो, याद करते हैं, एक से दस तक!"),
    ("yaad", _count_cap(10) + "!", _count_dev(10) + "!"),                     # audio: the ten single-word takes
    ("end", "Shabaash! Tumne १ se १० tak, ginti seekh li!", "शाबाश! तुमने एक से दस तक, गिनती सीख ली!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar padhai ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार पढ़ाई के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = ({r[2].lower() for r in NUM.values()} | {o[1][1].lower() for o in OBJ.values()} |
             {"quiz", "shabaash", "like", "subscribe", "rocket", "zero", "lift", "off", "gino", "bolo"})

# photos (Wikimedia Commons / NASA; licences checked with the Commons API) — the files live in assets/hindi_ginti_1_10/
# (not in git). Only public domain, CC0 and CC BY. See episodes/hindi_ginti_1_10_credits.txt.
ASSETS = {
    "chaand": ("File:Moon nearside LRO.jpg", "Public domain", "NASA/GSFC/Arizona State University"),
    "titli": ("File:Two butterflies - Butterfly Place in Westford, Massachusetts.jpg", "CC BY 2.0", "liz west"),
    "aam": ("File:Mango (4278820854).jpg", "CC BY 2.0", "THOR"),
    "billi": ("File:4 Kittens.jpg", "CC BY 2.0", "Pieter Lanser"),
    "seb": ("File:Apples1.jpg", "Public domain", "Andrey Nikolaev"),
    "mombatti": ("File:Candles on a cake.jpg", "CC BY 2.0", "Aih."),
    "ladybug": ("File:Coccinella-septempunctata-11-fws.jpg", "CC0", "Francisco Welter-Schultes"),
    "octopus": ("File:Octopus at Kelly Tarlton's.jpg", "Public domain", "Pseudopanax"),
    "chidiya": ("File:Minsk-Mazowiecki 2011 IMG 7298 (33722154438).jpg", "CC0", "Jim van de Burgt"),
    "ande": ("File:Eierdoosmet10eierengevuld2010.jpg", "Public domain", "Ischa1"),
    "pille": ("File:Americanbulldogpuppies.JPG", "Public domain", "Bigbulldogs"),
    "bandar": ("File:Two Monkeys in a tree near Jim Corbett Park, Uttarakhand, India.jpg", "CC BY 2.0", "Ross Huggett"),
    "tote": ("File:Melopsittacus undulatus -a family of five pet Budgerigars-8a.jpg", "CC BY 2.0", "mary bernadette de vera"),
    "aam4": ("File:Perhentian Islands, Yellow mangoes, Malaysia.jpg", "CC BY 4.0", "Vyacheslav Argenberg"),
    "rk": ("File:Artemis II Launch - Kennedy Space Center (1001512).webm", "Public domain",
           "U.S. Space Force photo by Robert Mason"),
    "rk_ign": ("File:Artemis II Launch 2026.webm", "Public domain", "NASA"),
}
EXTRA_CREDITS = []

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"
_IDX = {s: i for i, (s, _, _) in reversed(list(enumerate(LINES)))}      # first line of each scene
ASSEMBLED = ([_IDX["hook"] + 1] + [_IDX[k] + 1 for k in NKEYS] +
             [_IDX["chant"], _IDX["ulti"], _IDX["yaad"] + 1])
REUSED = [_IDX["gaao"], len(LINES) - 1]   # copied checked takes (the gaao line and the end line, from build/hindi_swar)
F5_SEEDS = {10: 23, 48: 7}   # re-takes: line 10 keeps "रसीले"; line 48 (its first "ऊपर" is repeated in the saved take: F5 drops the second)


def _sp(text, secs, lo=0.5, hi=0.95):
    return round(min(hi, max(lo, 0.0277 * len(text.encode()) / secs)), 2)


F5_SPEEDS = {i: 0.88 for i in range(len(LINES))}
F5_SPEEDS.update({_IDX["hook"]: 0.95, _IDX["hook"] + 2: 0.9,
                  **{_IDX[k] + 2: 0.8 for k in NKEYS},                    # "Teen aam! Bolo, teen!" calm and clear
                  **{_IDX[q] + 1: 0.85 for q, *_ in QUIZ}})
F5_SPEEDS[_IDX["gaao"]] = 0.8              # as in hindi_swar, so the copied take keeps its file name
for _i in ASSEMBLED + [len(LINES) - 1]:
    F5_SPEEDS.pop(_i, None)
F5_SPEEDS.update({6: 0.6, 9: 0.6, 12: 0.6, 18: 0.6, 21: 0.6, 24: 0.6, 27: 0.6, 30: 0.6, 33: 0.6, 42: 0.65})   # slower re-takes (clearer)
F5_SPEEDS.update({10: 0.8, 48: 0.75})

PAUSE = {**{_IDX[k] + 2: 1.1 for k in NKEYS},                       # after "Bolo, teen!": the child says it
         **{_IDX[q]: 3.3 for q, *_ in QUIZ}}                       # quiz: thinking time (3-2-1)
GAP, SCENE_GAP, CUT_BEFORE = 0.3, 0.45, 0.7
HOLD = {**{k: 0.5 for k in NKEYS}, "hook": 0.6, "title": 1.2, "gaao": 0.3, "chant": 1.4, "quiz": 0.8,
        **{q: 1.4 for q, *_ in QUIZ}, "rocket": 0.2, "ulti": 1.6, "yaad": 2.0}
TAIL = 3.4

# ---------------------------------------------------------------- per-photo data for the .js
# badge positions on the things to count, as fractions of the ORIGINAL photo (x, y), in counting order
# (checked on a 0.1 grid over each photo; see the build notes)
BADGES = {
    "chaand": [[0.5, 0.5]],
    "titli": [[0.47, 0.6], [0.66, 0.22]],
    "aam": [[0.215, 0.47], [0.5, 0.47], [0.785, 0.48]],
    "billi": [[0.23, 0.5], [0.42, 0.47], [0.56, 0.47], [0.78, 0.6]],
    "seb": [[0.16, 0.32], [0.38, 0.11], [0.71, 0.12], [0.85, 0.4], [0.5, 0.42]],
    "mombatti": [[0.285, 0.45], [0.33, 0.36], [0.435, 0.47], [0.505, 0.32], [0.645, 0.37], [0.695, 0.47]],
    "ladybug": [[0.273, 0.233], [0.441, 0.298], [0.5, 0.168], [0.621, 0.444], [0.5, 0.742], [0.4375, 0.585],
                [0.27, 0.672]],
    "octopus": [[0.17, 0.1], [0.09, 0.31], [0.065, 0.8], [0.26, 0.67], [0.33, 0.81], [0.68, 0.79], [0.86, 0.64],
                [0.6, 0.235]],
    "chidiya": [[0.175, 0.65], [0.19, 0.765], [0.43, 0.735], [0.44, 0.48], [0.555, 0.6], [0.598, 0.355], [0.633, 0.46],
                [0.73, 0.58], [0.785, 0.435]],
    "ande": [[0.22, 0.52], [0.36, 0.52], [0.5, 0.52], [0.66, 0.52], [0.81, 0.52], [0.18, 0.69], [0.34, 0.69],
             [0.49, 0.69], [0.67, 0.69], [0.84, 0.69]],
    "pille": [[0.24, 0.5], [0.45, 0.52], [0.62, 0.48]],
    "bandar": [[0.45, 0.33], [0.66, 0.42]],
    "tote": [[0.13, 0.32], [0.32, 0.36], [0.47, 0.33], [0.66, 0.42], [0.86, 0.4]],
    "aam4": [[0.37, 0.3], [0.65, 0.27], [0.36, 0.6], [0.63, 0.6]],
}
BADGE_SHIFT = {"chidiya": [0.0, -0.065]}      # small birds: the badge sits just above each bird, not on it
# a crop of the photo used as its whole frame [x0, y0, x1, y1] (fractions): keeps a watermark out.
# tools/prep_assets.py makes the asset with the same crop.
CROP = {"chidiya": [0.06, 0.18, 0.94, 0.86]}


def _badges(ph):
    out = []
    dx, dy = BADGE_SHIFT.get(ph, [0, 0])
    x0, y0, x1, y1 = CROP.get(ph, [0, 0, 1, 1])
    for x, y in BADGES.get(ph, []):
        out.append([round((x + dx - x0) / (x1 - x0), 4), round((y + dy - y0) / (y1 - y0), 4)])
    return out


# camera per photo: [[cx, cy, zoom] at the reveal, [cx, cy, zoom] at the end of the scene] (all badges stay in view)
CAM = {
    "chaand": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.06]],
    "titli": [[0.55, 0.45, 1.0], [0.55, 0.42, 1.06]],
    "aam": [[0.5, 0.48, 1.0], [0.5, 0.48, 1.05]],
    "billi": [[0.5, 0.45, 1.0], [0.5, 0.42, 1.06]],
    "seb": [[0.5, 0.5, 1.0], [0.5, 0.48, 1.04]],
    "mombatti": [[0.49, 0.36, 1.22], [0.49, 0.34, 1.3]],
    "ladybug": [[0.5, 0.48, 1.0], [0.48, 0.46, 1.06]],
    "octopus": [[0.5, 0.5, 1.0], [0.5, 0.48, 1.04]],
    "chidiya": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.05]],
    "ande": [[0.5, 0.55, 1.1], [0.5, 0.57, 1.18]],
    "pille": [[0.45, 0.45, 1.08], [0.45, 0.45, 1.15]],
    "bandar": [[0.55, 0.4, 1.08], [0.55, 0.38, 1.16]],
    "tote": [[0.5, 0.45, 1.0], [0.5, 0.45, 1.05]],
    "aam4": [[0.5, 0.45, 1.05], [0.5, 0.45, 1.12]],
}
# zoom-style reveals: the tight detail [cx, cy, zoom] shown before the pull-out
TEASE = {"chaand": [0.42, 0.38, 3.2], "ladybug": [0.44, 0.42, 3.0]}


def _num_spec(n):
    ph, th, rw, st, _l1, _l3 = OBJ[n]
    nu, w, r, en, col = NUM[n]
    return {"brand": False, "n": n, "numeral": nu, "word": w, "roman": r, "en": en, "col": col, "photo": ph,
            "thing": list(th), "style": st, "at": rw + "-0.05", "badges": _badges(ph),
            "cam": CAM.get(ph), "tease": TEASE.get(ph), "step": COUNT_STEP, "lead": COUNT_LEAD}


SCENES = {"hook": {"chapter": "Intro", "brand": False, "step": HOOK_STEP, "lead": COUNT_LEAD},
          "title": {"brand": False},
          **{f"n{n}": _num_spec(n) for n in range(1, 11)},
          "gaao": {"brand": False, "chapter": "Gaao mere saath"},
          "chant": {"brand": False, "bpm": CHANT_BPM, "lead": CHANT_LEAD,
                    "grid": [[b, kind, what] for b, kind, what in chant_grid()],
                    "acts": [[a[2], a[3]] for a in CHANT_ACT]},
          "quiz": {"brand": False, "chapter": "Kitne hain? quiz"},
          "rocket": {"brand": False, "chapter": "Ulti ginti rocket"},
          "ulti": {"brand": False, "step": CD_STEP, "lead": COUNT_LEAD, "lift": CD_LIFT},
          "yaad": {"brand": False, "chapter": "Yaad rakho", "step": YAAD_STEP, "lead": YAAD_LEAD},
          "end": {"brand": False, "chapter": "Shabaash! Bye bye"}}
SCENES["n1"]["chapter"] = "Ginti 1-5"
SCENES["n6"]["chapter"] = "Ginti 6-10"
for _q, _ph, _n, _qq, _aa in QUIZ:
    SCENES[_q] = {"brand": False, "photo": _ph, "n": _n, "numeral": NUM[_n][0], "word": NUM[_n][1], "roman": NUM[_n][2],
                  "en": NUM[_n][3], "col": NUM[_n][4], "badges": _badges(_ph), "cam": CAM[_ph]}

# the rocket clip: frames of the NASA / U.S. Space Force launch video stored as assets rk_000.jpg ... (see CLIP)
# segs: name -> [first frame, number of frames] (made by the scratch frame script):
#   pad   = one still of the rocket on the pad (U.S. Space Force video, 0.95 s)
#   ign   = the engines lighting, close-up (NASA video 2.4-5.6 s, cropped: no logo)
#   lift  = lift-off past the towers (U.S. Space Force video 1.0-5.9 s)
#   climb = the climb into the blue sky (U.S. Space Force video 11.7-17.1 s)
CLIP = {"key": "rk", "fps": 15, "segs": {"pad": [0, 1], "ign": [1, 48], "lift": [49, 74], "climb": [123, 81]}}
SCENES["ulti"]["clip"] = CLIP
SCENES["rocket"]["clip"] = CLIP
SCENES["hook"]["clip"] = CLIP


def hook_t0(tl):
    return tl["lines"][_IDX["hook"] + 1]["s"] + COUNT_LEAD


# ---------------------------------------------------------------- the chant: beat grid and music
def chant_t0(tl):
    """Absolute time of beat 0 of the chant (the first number's onset)."""
    return tl["lines"][_IDX["chant"]]["s"] + CHANT_LEAD


def chant_span(tl):
    t0 = chant_t0(tl)
    return t0 - 8 * CHANT_BEAT, t0 + CHANT_BEATS * CHANT_BEAT      # two bars of beat before the voice (under "Taali bajao!")


def _chant_music(M, n, t_start, t_end, SR):
    """Original 104 BPM nursery-chant groove: kick on 1 and 3, hand claps on 2 and 4, shaker eighths, a bouncy bass
    and a simple marimba motif (an original pattern, not any known rhyme's tune)."""
    out = np.zeros((n, 2))
    beat = CHANT_BEAT
    nb = int(round((t_end - t_start) / beat)) + 2

    def clap():                                            # three quick noise bursts, band-passed
        x = np.zeros(int(0.2 * SR))
        for j, d in enumerate((0.0, 0.011, 0.023)):
            nz = M.band_noise(0.17, 900, 6000, 40 + j)
            seg = nz * np.exp(-np.arange(len(nz)) / SR / (0.03 if j < 2 else 0.06))
            i = int(d * SR)
            x[i:i + len(seg)] += seg[: len(x) - i] * 0.5
        return x
    clap_s = clap()

    def marimba(f, dur=0.5):
        tt = np.arange(int(dur * SR)) / SR
        return (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(2 * np.pi * f * 4 * tt) * np.exp(-tt / 0.03)) * \
            np.exp(-tt / 0.16) * np.minimum(1, tt / 0.003)
    bass_bar = [36, 43, 41, 43]                          # C G F G, one note per bar
    motif = [[67, None, 72, 69], [67, None, 64, 67], [65, None, 69, 72], [71, None, 67, None]]
    for b in range(nb):
        t = t_start + b * beat
        if t > t_end + 0.05:
            break
        k, bar = b % 4, b // 4
        fin = min(1.0, (b + 1) / 4)                        # a soft start over the first bar
        if k in (0, 2):
            M.put(out, M.kick() * 0.32 * fin, t)
        if k in (1, 3):
            M.put(out, clap_s * 0.16 * fin, t, pan=0.15)
        for e in range(2):
            M.put(out, M.hat(b * 2 + e) * (0.03 if e else 0.02) * fin, t + e * beat / 2, pan=-0.35 if e else 0.35)
        bn = bass_bar[bar % 4]
        tt = np.arange(int(0.42 * SR)) / SR
        f = M.hz(bn if k != 2 else bn + 12)
        bs = (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt / 0.22) * np.minimum(1, tt / 0.008)
        M.put(out, bs * 0.15 * fin, t)
        m = motif[bar % 4][k]
        if m is not None and b >= 8:
            M.put(out, marimba(M.hz(m)) * 0.05, t + beat / 2, pan=0.35 * (-1) ** b)
    tt = np.arange(n) / SR
    env = np.clip((tt - t_start + 0.3) / 0.3, 0, 1) * np.clip((t_end + 1.2 - tt) / 1.2, 0, 1)
    return out * env[:, None]


_ENGINE_MUSIC = _LF.music


def music_for(total, tl, hits=()):
    """The engine's long-video bed, quiet during the chant (its groove is added in sfx, so it is not ducked under the
    chant voice) and under the rocket launch (the launch has its own rumble)."""
    m = _ENGINE_MUSIC(total, tl, hits)
    if tl.get("slug") != SLUG:
        return m
    SR = len(m) / max(total, 1e-6)
    tt = np.arange(len(m)) / SR
    a, b = chant_span(tl)
    gate = 1 - np.clip((tt - (a - 1.0)) / 1.0, 0, 1) * np.clip((b + 1.5 - tt) / 1.0, 0, 1)
    z = cd_zero(tl)
    gate *= 1 - 0.75 * np.clip((tt - (z - 4.0)) / 1.5, 0, 1) * np.clip((z + 9.0 - tt) / 2.0, 0, 1)
    return m * gate[:, None]


_LF.music = music_for       # build.py imports longform after this episode: it gets the gated bed


def cd_zero(tl):
    """Absolute time of "zero" in the rocket countdown."""
    return tl["lines"][_IDX["ulti"]]["s"] + COUNT_LEAD + 10 * CD_STEP


def sfx(put, tl, kw, M):
    sc = tl["scenes"]
    n = int((tl["total"] + 3) * M.SR)
    a, b = chant_span(tl)
    groove = _chant_music(M, n, a, b, M.SR)
    put(groove[:, 0] / 1.41, 0.0, pan=-1.0)                # put() takes mono: one channel at a time
    put(groove[:, 1] / 1.41, 0.0, pan=1.0)
    t0 = chant_t0(tl)
    for beat_i, kind, what in chant_grid():               # a soft pop as each number lands on the beat
        put(M.pop(0.09 if kind == "num" else 0.12), t0 + beat_i * CHANT_BEAT - 0.02, pan=0.2)
    h0 = hook_t0(tl)
    for i in range(3):
        put(M.click(0.3), h0 + i * HOOK_STEP - 0.02, pan=0.2 * (-1) ** i)
    for k in NKEYS:                                        # count: a reveal ding, then a pop for every badge
        s0, sp = sc[k]["t0"], tl["spec"][k]
        at = s0 + sp["at"]
        put(M.whoosh(0.18), at - 0.25, pan=0.3)
        put(M.ding(0.1), at, pan=0.3)
        c0 = tl["lines"][sc[k]["line"] + 1]["s"] + COUNT_LEAD
        for i in range(sp["n"]):
            put(M.pop(0.12 + 0.004 * i), c0 + i * COUNT_STEP - 0.03, pan=-0.3 + 0.06 * i)
        l3 = tl["lines"][sc[k]["line"] + 2]["s"]
        put(M.ding(0.12), l3 - 0.03, pan=-0.2)
    for q, ph, nq, *_ in QUIZ:                             # quiz: tick-tock 3-2-1, then a ding and the badges
        rv = tl["lines"][sc[q]["line"] + 1]["s"] - 0.05
        put(M.pop(0.13), sc[q]["t0"] + 0.3)
        for i in range(3):
            put(M.click(0.3 if i % 2 == 0 else 0.22), rv - 3 + i, pan=0.3 * (-1) ** i)
        put(M.ding(0.15), rv)
        for i in range(nq):
            put(M.pop(0.1), rv + 0.25 + i * 0.22, pan=0.2)
    c0 = tl["lines"][_IDX["ulti"]]["s"] + COUNT_LEAD          # rocket: a tick per number, then the launch rumble
    for i in range(10):
        put(M.click(0.25 + 0.02 * i), c0 + i * CD_STEP - 0.02, pan=0.25 * (-1) ** i)
    z = cd_zero(tl)
    rum = M.band_noise(11.0, 25, 420, 77)
    tt = np.arange(len(rum)) / M.SR
    env = np.clip((tt - 0.0) / 3.2, 0, 1) ** 1.6 * np.clip((11.0 - tt) / 4.0, 0, 1)
    put(rum * env * 0.5, z - 3.0, pan=-0.1)                # engines light ~3 s before zero, swell through lift-off
    crk = M.band_noise(7.0, 300, 3200, 78)
    tt2 = np.arange(len(crk)) / M.SR
    put(crk * np.clip(tt2 / 0.8, 0, 1) * np.clip((7.0 - tt2) / 3.0, 0, 1) * 0.06, z + 0.2, pan=0.1)
    put(M.boom(0.9) * 0.6, z + 0.05)
    y0 = tl["lines"][sc["yaad"]["line"] + 1]["s"] + YAAD_LEAD  # yaad rakho: a pop on every number
    for i in range(10):
        put(M.pop(0.1), y0 + i * YAAD_STEP - 0.03, pan=0.2)
    lk, sb = kw(tl, "end", "like") - 0.2, kw(tl, "end", "subscribe") - 0.25
    put(M.pop(0.15), lk)
    put(M.click(0.4), lk + 0.75)
    put(M.pop(0.15), sb)
    put(M.click(0.4), sb + 0.7)
