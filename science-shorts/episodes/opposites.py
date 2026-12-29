"""Long video (16:9): "Ulte shabd" - ten opposite word pairs in Hindi and English, for toddlers and LKG kids (2-6) and
their parents. Made for kids. Realistic look: real Wikimedia Commons photos with gentle camera moves on a two-tone
"opposites" page (a warm sunny half and a cool sky half meeting along a soft wavy seam); the only drawn things are the
split screens, the "<->" badge, arrows, word cards and the quiz rings. No cartoons, no drawn faces, no googly eyes.
Never people's bodies for big/small, heavy/light or fast/slow: animals and things only.

FORMAT = "long" (1920x1080, 30 fps); every scene is drawn by hand in episodes/opposites.js. Devanagari text uses
Baloo 2 ExtraBold (SIL OFL 1.1), loaded by the .js from assets/hindi_swar/fonts/.

Flow:
  Hook: a real split-screen flip (a sunny day wiped into night, then an open door flipping to a closed one), the words
  popping on, and the quiz promise.
  Title: "Ulte shabd", OPPOSITES.
  Round 1 (bada-chhota, garam-thanda, upar-neeche, khula-band, bhara-khaali) and round 2 (din-raat, andar-baahar,
  geela-sookha, halka-bhaari, tez-dheema). Each pair:
    curiosity: ONE real photo (a tight zoom that pulls out), its word in Devanagari, Roman and English, the question
    "Iska ulta kya hai?" on a "?" card with a 3-2-1 ring;
    reveal: the matching real photo comes in beside it (slide, flip, wipe or drop; never the same twice in a row),
    both words with a "<->" badge between them, one short line that says both, then the two English words, then a
    "Mere saath bolo, X aur Y!" say-along with a pause for the kids to repeat.
  After each round: "Ulta bolo!": a photo and its word on a big card, 3 seconds to say the opposite, the card flips.
  Pehchano quiz: five new real photo pairs ("Kaun sa bada hai?"), 3-2-1, a ring round the answer.
  Yaad rakho: all ten pairs in a grid, each lit as it is said. End card (LIKE tap, SUBSCRIBE -> SUBSCRIBED; no bell).
Music: an original numpy bed made here (music_for below): a bouncy G major ukulele-like pluck, glockenspiel answers
and a light shaker, no known tune.
"""
import hashlib
import os

import numpy as np

import longform as _LF          # the episode replaces the engine's music bed with its own (see music_for below)

TITLE = "Ulte shabd: opposites for kids in Hindi and English"
OUT_NAME = "ulte_shabd_opposites_for_kids_hindi_english.mp4"
SLUG = "opposites"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # no bell anywhere, no "comment karo"

_HERE = os.path.dirname(os.path.abspath(__file__))
_ROOT = os.path.dirname(_HERE)

# ---------------------------------------------------------------- the ten pairs
# key, a/b: the two words (Devanagari, Roman, English), pa/pb: photo keys (assets/opposites/), la/lb: what the photo
# shows (Devanagari, for the small label), col: accent colour, style: reveal (slide | flip | wipe | drop; never the same
# twice in a row), q: curiosity line (caption, voice), r: the line that says both, en: the English words.
PAIRS = [
    {"key": "bada", "a": ("बड़ा", "Bada", "Big"), "b": ("छोटा", "Chhota", "Small"), "pa": "p_elephant", "pb": "p_mouse",
     "la": "हाथी", "lb": "चूहा", "col": "#FF7A1A", "style": "slide",
     "q": ("Dekho, ye haathi kitna bada hai! Iska ulta kya hai?", "देखो, ये हाथी कितना बड़ा है! इसका उल्टा क्या है?"),
     "r": ("Chhota! Haathi bada hai, chooha chhota hai!", "छोटा! हाथी बड़ा है, चूहा छोटा है!"),
     "en": ("English mein kehte hain, big aur small!", "इंग्लिश में कहते हैं, बिग और स्मॉल!")},
    {"key": "garam", "a": ("गरम", "Garam", "Hot"), "b": ("ठंडा", "Thanda", "Cold"), "pa": "p_chai", "pb": "p_ice",
     "la": "चाय", "lb": "बर्फ", "col": "#F2453D", "style": "flip",
     "q": ("Ye chai garam garam hai! Iska ulta kya hai?", "ये चाय गरम गरम है! इसका उल्टा क्या है?"),
     "r": ("Thanda! Chai garam hai, baraf thandi hai!", "ठंडा! चाय गरम है, बर्फ ठंडी है!"),
     "en": ("English mein kehte hain, hot aur cold!", "इंग्लिश में कहते हैं, हॉट और कोल्ड!")},
    {"key": "upar", "a": ("ऊपर", "Upar", "Up"), "b": ("नीचे", "Neeche", "Down"), "pa": "p_bird", "pb": "p_cat",
     "la": "चिड़िया", "lb": "बिल्ली", "col": "#2D8CFF", "style": "drop",
     "q": ("Chidiya upar aasmaan mein hai! Iska ulta kya hai?", "चिड़िया ऊपर आसमान में है! इसका उल्टा क्या है?"),
     "r": ("Neeche! Chidiya upar hai, billi neeche hai!", "नीचे! चिड़िया ऊपर है, बिल्ली नीचे है!"),
     "en": ("English mein kehte hain, up aur down!", "इंग्लिश में कहते हैं, अप और डाउन!")},
    {"key": "khula", "a": ("खुला", "Khula", "Open"), "b": ("बंद", "Band", "Closed"), "pa": "p_door_open", "pb": "p_door_shut",
     "la": "दरवाजा", "lb": "दरवाजा", "col": "#16A34A", "style": "wipe",
     "q": ("Ye darwaaza khula hai! Iska ulta kya hai?", "ये दरवाजा खुला है! इसका उल्टा क्या है?"),
     "r": ("Band! Ye darwaaza khula hai, aur ye band hai!", "बंद! ये दरवाजा खुला है, और ये बंद है!"),
     "en": ("English mein kehte hain, open aur closed!", "इंग्लिश में कहते हैं, ओपन और क्लोज्ड!")},
    {"key": "bhara", "a": ("भरा", "Bhara", "Full"), "b": ("खाली", "Khaali", "Empty"), "pa": "p_glass_full", "pb": "p_glass_empty",
     "la": "गिलास", "lb": "गिलास", "col": "#0EA5C6", "style": "slide",
     "q": ("Ye gilaas paani se bhara hai! Iska ulta kya hai?", "ये गिलास पानी से भरा है! इसका उल्टा क्या है?"),
     "r": ("Khaali! Ye gilaas bhara hai, ye gilaas khaali hai!", "खाली! ये गिलास भरा है, ये गिलास खाली है!"),
     "en": ("English mein kehte hain, full aur empty!", "इंग्लिश में कहते हैं, फुल और एम्प्टी!")},
    {"key": "din", "a": ("दिन", "Din", "Day"), "b": ("रात", "Raat", "Night"), "pa": "p_day", "pb": "p_night",
     "la": "सूरज", "lb": "चांद", "col": "#F5A300", "style": "wipe",
     "q": ("Din mein suraj chamakta hai! Iska ulta kya hai?", "दिन में सूरज चमकता है! इसका उल्टा क्या है?"),
     "r": ("Raat! Din mein suraj, raat mein chaand!", "रात! दिन में सूरज, रात में चांद!"),
     "en": ("English mein kehte hain, day aur night!", "इंग्लिश में कहते हैं, डे और नाइट!")},
    {"key": "andar", "a": ("अंदर", "Andar", "In"), "b": ("बाहर", "Baahar", "Out"), "pa": "p_cat_in", "pb": "p_cat_out",
     "la": "बिल्ली", "lb": "कुत्ता", "col": "#8B5CF6", "style": "flip",
     "q": ("Dekho, billi ghar ke andar hai! Iska ulta kya hai?", "देखो, बिल्ली घर के अंदर है! इसका उल्टा क्या है?"),
     "r": ("Baahar! Billi andar hai, kutta baahar baitha hai!", "बाहर! बिल्ली अंदर है, कुत्ता बाहर बैठा है!"),
     "en": ("English mein kehte hain, in aur out!", "इंग्लिश में कहते हैं, इन और आउट!")},
    {"key": "geela", "a": ("गीला", "Geela", "Wet"), "b": ("सूखा", "Sookha", "Dry"), "pa": "p_dog_wet", "pb": "p_dog_dry",
     "la": "कुत्ता", "lb": "कुत्ता", "col": "#0891B2", "style": "drop",
     "q": ("Ye kutta nahaa kar geela ho gaya! Iska ulta kya hai?", "ये कुत्ता नहा कर गीला हो गया! इसका उल्टा क्या है?"),
     "r": ("Sookha! Ye kutta geela hai, ye kutta sookha hai!", "सूखा! ये कुत्ता गीला है, ये कुत्ता सूखा है!"),
     "en": ("English mein kehte hain, wet aur dry!", "इंग्लिश में कहते हैं, वेट और ड्राई!")},
    {"key": "halka", "a": ("हल्का", "Halka", "Light"), "b": ("भारी", "Bhaari", "Heavy"), "pa": "p_feather", "pb": "p_stone",
     "la": "पंख", "lb": "पत्थर", "col": "#E0559A", "style": "slide",
     "q": ("Ye pankh bahut halka hai! Iska ulta kya hai?", "ये पंख बहुत हल्का है! इसका उल्टा क्या है?"),
     "r": ("Bhaari! Pankh halka hai, patthar bhaari hai!", "भारी! पंख हल्का है, पत्थर भारी है!"),
     "en": ("English mein kehte hain, light aur heavy!", "इंग्लिश में कहते हैं, लाइट और हैवी!")},
    {"key": "tez", "a": ("तेज", "Tez", "Fast"), "b": ("धीमा", "Dheema", "Slow"), "pa": "p_cheetah", "pb": "p_tortoise",
     "la": "चीता", "lb": "कछुआ", "col": "#EA580C", "style": "wipe",
     "q": ("Cheetah bahut tez bhaagta hai! Iska ulta kya hai?", "चीता बहुत तेज भागता है! इसका उल्टा क्या है?"),
     "r": ("Dheema! Cheetah tez hai, kachhua dheema hai!", "धीमा! चीता तेज है, कछुआ धीमा है!"),
     "en": ("English mein kehte hain, fast aur slow!", "इंग्लिश में कहते हैं, फास्ट और स्लो!")},
]
PK = [p["key"] for p in PAIRS]
PP = {p["key"]: p for p in PAIRS}
ROUND1, ROUND2 = PK[:5], PK[5:]

# "Ulta bolo!" games: scene, intro (caption, voice), three items: (pair key, side shown first "b"|"a",
# ask (caption, voice), answer (caption, voice))
GAMES = [
    ("ulta1", ("Ab khel! Ulta bolo! Main ek shabd bolunga, tum uska ulta bolo!",
               "अब खेल! उल्टा बोलो! मैं एक शब्द बोलूंगा, तुम उसका उल्टा बोलो!"),
     [("bada", "b", ("Ye chooha chhota hai! Iska ulta bolo!", "ये चूहा छोटा है! इसका उल्टा बोलो!"),
       ("Bada! Shabaash, haathi bada hai!", "बड़ा! शाबाश, हाथी बड़ा है!")),
      ("garam", "b", ("Ye baraf thandi hai! Iska ulta bolo!", "ये बर्फ ठंडी है! इसका उल्टा बोलो!"),
       ("Garam! Bilkul sahi, chai garam hai!", "गरम! बिल्कुल सही, चाय गरम है!")),
      ("khula", "b", ("Ye darwaaza band hai! Iska ulta bolo!", "ये दरवाजा बंद है! इसका उल्टा बोलो!"),
       ("Khula! Ekdam sahi, darwaaza khula hai!", "खुला! एकदम सही, दरवाजा खुला है!"))]),
    ("ulta2", ("Phir se khel! Ulta bolo! Jaldi jaldi socho!", "फिर से खेल! उल्टा बोलो! जल्दी जल्दी सोचो!"),
     [("din", "b", ("Ab raat hai, chaand nikla hai! Iska ulta bolo!", "अब रात है, चांद निकला है! इसका उल्टा बोलो!"),
       ("Din! Shabaash, din mein suraj chamakta hai!", "दिन! शाबाश, दिन में सूरज चमकता है!")),
      ("andar", "b", ("Kutta ghar ke baahar hai! Iska ulta bolo!", "कुत्ता घर के बाहर है! इसका उल्टा बोलो!"),
       ("Andar! Bilkul sahi, billi ghar ke andar hai!", "अंदर! बिल्कुल सही, बिल्ली घर के अंदर है!")),
      ("halka", "b", ("Ye patthar bhaari hai! Iska ulta bolo!", "ये पत्थर भारी है! इसका उल्टा बोलो!"),
       ("Halka! Ekdam sahi, pankh halka hai!", "हल्का! एकदम सही, पंख हल्का है!"))]),
]

# Pehchano quiz: scene, the asked word (pair key, side), left photo, right photo, which is right ("l"|"r"),
# labels (Devanagari) under the photos, question (caption, voice), answer (caption, voice)
QUIZ = [
    ("q1", ("bada", "a"), "q_ship", "q_paperboat", "l", ("जहाज", "कागज की नाव"),
     ("Sawaal number ek! Kaun sa bada hai?", "सवाल नंबर एक! कौन सा बड़ा है?"),
     ("Jahaaz bada hai! Kaagaz ki naav chhoti hai!", "जहाज बड़ा है! कागज की नाव छोटी है!")),
    ("q2", ("bhara", "b"), "q_plate_full", "q_plate_empty", "r", ("प्लेट", "प्लेट"),
     ("Sawaal number do! Kaun si plate khaali hai?", "सवाल नंबर दो! कौन सी प्लेट खाली है?"),
     ("Ye plate khaali hai! Doosri plate bhari hai!", "ये प्लेट खाली है! दूसरी प्लेट भरी है!")),
    ("q3", ("garam", "b"), "q_icecream", "q_soup", "l", ("आइसक्रीम", "सूप"),
     ("Sawaal number teen! Kaun sa thanda hai?", "सवाल नंबर तीन! कौन सा ठंडा है?"),
     ("Ice cream thandi hai! Soup garam hai!", "आइसक्रीम ठंडी है! सूप गरम है!")),
    ("q4", ("geela", "a"), "q_leaf_dry", "q_leaf_wet", "r", ("पत्ता", "पत्ता"),
     ("Sawaal number chaar! Kaun sa patta geela hai?", "सवाल नंबर चार! कौन सा पत्ता गीला है?"),
     ("Ye patta geela hai, is par paani ki boondein hain!", "ये पत्ता गीला है, इस पर पानी की बूंदें हैं!")),
    ("q5", ("tez", "a"), "q_horse", "q_snail", "l", ("घोड़ा", "घोंघा"),
     ("Aakhri sawaal! Kaun tez bhaagta hai?", "आखिरी सवाल! कौन तेज भागता है?"),
     ("Ghoda tez bhaagta hai! Ghongha dheema chalta hai!", "घोड़ा तेज भागता है! घोंघा धीमा चलता है!")),
]

# ---------------------------------------------------------------- the lines (scene, caption, voice)
LINES = [
    ("hook", "Din aur raat! Khula aur band!", "दिन और रात! खुला और बंद!"),
    ("hook", "End mein mazedaar quiz hai, dekhte hain tum kitne ulte shabd bata paate ho!",
     "एंड में मजेदार क्विज है, देखते हैं तुम कितने उल्टे शब्द बता पाते हो!"),
    ("title", "Chalo seekhte hain, ulte shabd, Hindi aur English mein!", "चलो सीखते हैं, उल्टे शब्द, हिंदी और इंग्लिश में!"),
]


def _bolo(p):
    """the say-along line: "Mere saath bolo, bada, chhota!" (kids repeat in the pause after it)"""
    return (f"Mere saath bolo, {p['a'][1].lower()} aur {p['b'][1].lower()}!", f"मेरे साथ बोलो, {p['a'][0]} और {p['b'][0]}!")


def _pair_lines(keys):
    out = []
    for k in keys:
        p = PP[k]
        out += [(f"{k}_q", *p["q"]), (f"{k}_r", *p["r"]), (f"{k}_r", *p["en"]), (f"{k}_r", *_bolo(p))]
    return out


def _game_lines(g):
    s, intro, items = g
    out = [(s, *intro)]
    for _k, _side, ask, ans in items:
        out += [(s, *ask), (s, *ans)]
    return out


LINES += _pair_lines(ROUND1)
LINES += _game_lines(GAMES[0])
LINES += [("r2", "Shabaash! Ab paanch aur ulte shabd dekhte hain!", "शाबाश! अब पांच और उल्टे शब्द देखते हैं!")]
LINES += _pair_lines(ROUND2)
LINES += _game_lines(GAMES[1])
LINES += [("quiz", "Quiz time! Do photo dekho, aur sahi wala chuno!", "क्विज टाइम! दो फोटो देखो, और सही वाला चुनो!")]
for _q, _w, _l, _r, _ok, _labs, (_qc, _qv), (_ac, _av) in QUIZ:
    LINES += [(_q, _qc, _qv), (_q, _ac, _av)]
YAAD = [   # the ten pairs, two per line, joined with "aur" (F5 drops isolated words in "X, Y!" lists)
    ("Bada aur chhota, garam aur thanda!", "बड़ा और छोटा, गरम और ठंडा!"),
    ("Upar aur neeche, khula aur band!", "ऊपर और नीचे, खुला और बंद!"),
    ("Bhara aur khaali, din aur raat!", "भरा और खाली, दिन और रात!"),
    ("Andar aur baahar, geela aur sookha!", "अंदर और बाहर, गीला और सूखा!"),
    ("Halka aur bhaari, tez aur dheema!", "हल्का और भारी, तेज और धीमा!"),
]
LINES += [("yaad", "Shabaash! Ab saare ulte shabd yaad karo!", "शाबाश! अब सारे उल्टे शब्द याद करो!")]
LINES += [("yaad", c, v) for c, v in YAAD]
LINES += [
    ("end", "Bahut badhiya! Tumne das ulte shabd seekh liye!", "बहुत बढ़िया! तुमने दस उल्टे शब्द सीख लिए!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar padhai ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार पढ़ाई के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = ({p["a"][1].lower() for p in PAIRS} | {p["b"][1].lower() for p in PAIRS} |
             {p["a"][2].lower() for p in PAIRS} | {p["b"][2].lower() for p in PAIRS} |
             {"ulta", "ulte", "thandi", "bhari", "chhoti", "quiz", "shabaash", "like", "subscribe"})

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"
_IDX = {s: i for i, (s, _, _) in reversed(list(enumerate(LINES)))}      # first line of each scene
END_LINE = len(LINES) - 1                    # the checked take copied from build/hindi_swar (same text, same hash)
F5_SEEDS = {}
F5_SPEEDS = {i: 0.9 for i in range(len(LINES))}
for _j in range(1, len(YAAD) + 1):
    F5_SPEEDS[_IDX["yaad"] + _j] = 0.85      # the ten pairs, two per line
for _k in PK:
    F5_SPEEDS[_IDX[f"{_k}_r"] + 2] = 0.8     # the say-along: "X aur Y" at the end, slow
F5_SPEEDS.pop(END_LINE)
# takes picked from candidate runs (whisper-checked): line -> (seed, speed)
# F5-PICK-BEGIN
F5_PICK = {8: (7, 0.8), 14: (13, 0.8), 29: (7, 0.8), 30: (7, 0.9), 48: (7, 0.8), 53: (7, 0.8), 70: (7, 0.85), 71: (13, 0.85), 72: (13, 0.85), 73: (7, 0.85), 74: (7, 0.85)}
# F5-PICK-END
for _i, (_s, _v) in F5_PICK.items():
    F5_SEEDS[_i] = _s
    F5_SPEEDS[_i] = _v


def _vname(i):
    """the voice file name build.py uses for line i"""
    hindi = LINES[i][2]
    extra = (f"seed{F5_SEEDS[i]}" if i in F5_SEEDS else "") + (f"speed{F5_SPEEDS[i]}" if i in F5_SPEEDS else "")
    h = hashlib.md5(("f5" + f"{F5_VOICE}{1.05}" + hindi + extra).encode()).hexdigest()[:8]
    return os.path.join(_ROOT, "build", SLUG, "voice", f"f5_{i:02d}_{h}.wav")


# ---------------------------------------------------------------- timing
PAUSE = {_IDX[f"{k}_q"]: 3.3 for k in PK}                      # curiosity: 3-2-1 before the reveal
PAUSE.update({_IDX[q]: 3.3 for q, *_ in QUIZ})                 # quiz: thinking time (3-2-1)
for _g in GAMES:                                               # ulta bolo: 3 seconds to say the opposite
    for _n in range(3):
        PAUSE[_IDX[_g[0]] + 1 + 2 * _n] = 3.3
        PAUSE[_IDX[_g[0]] + 2 + 2 * _n] = 0.9                  # the answer card stays a moment
for _k in PK:
    PAUSE[_IDX[f"{_k}_r"]] = 0.6                               # both photos sink in before the English words
    PAUSE[_IDX[f"{_k}_r"] + 2] = 1.5                           # kids say the two words after the voice
GAP, SCENE_GAP, CUT_BEFORE = 0.28, 0.42, 0.55
HOLD = {"hook": 0.3, "title": 0.6, "r2": 0.5, "quiz": 0.4, "yaad": 1.6, "end": 0.0,
        **{f"{k}_q": 0.0 for k in PK}, **{f"{k}_r": 0.3 for k in PK},
        **{q: 1.2 for q, *_ in QUIZ}, **{g[0]: 0.6 for g in GAMES}}
TAIL = 3.4

# ---------------------------------------------------------------- photos: camera moves
# keys in assets/opposites/. "cam": [[cx, cy, zoom] start, end] in the photo's 0..1 coordinates (zoom 1 fills the box)
# CAMS-BEGIN
CAMS = {
    'p_elephant': [[0.5, 0.6, 1.0], [0.5, 0.6, 1.08]],
    'p_mouse': [[0.55, 0.55, 1.0], [0.55, 0.55, 1.1]],
    'p_chai': [[0.5, 0.42, 1.0], [0.5, 0.42, 1.08]],
    'p_ice': [[0.58, 0.55, 1.15], [0.58, 0.55, 1.25]],
    'p_bird': [[0.45, 0.42, 1.0], [0.45, 0.42, 1.1]],
    'p_cat': [[0.5, 0.55, 1.0], [0.5, 0.55, 1.08]],
    'p_door_open': [[0.45, 0.5, 1.0], [0.45, 0.5, 1.06]],
    'p_door_shut': [[0.52, 0.45, 1.0], [0.52, 0.45, 1.06]],
    'p_glass_full': [[0.78, 0.45, 1.6], [0.78, 0.45, 1.7]],
    'p_glass_empty': [[0.5, 0.45, 1.0], [0.5, 0.45, 1.06]],
    'p_day': [[0.5, 0.35, 1.0], [0.5, 0.35, 1.08]],
    'p_night': [[0.5, 0.5, 1.0], [0.5, 0.5, 1.08]],
    'p_cat_in': [[0.62, 0.55, 1.0], [0.62, 0.55, 1.1]],
    'p_cat_out': [[0.5, 0.62, 1.0], [0.5, 0.62, 1.0]],
    'p_dog_wet': [[0.47, 0.5, 1.05], [0.47, 0.5, 1.12]],
    'p_dog_dry': [[0.45, 0.4, 1.0], [0.45, 0.4, 1.08]],
    'p_feather': [[0.55, 0.55, 1.0], [0.55, 0.55, 1.08]],
    'p_stone': [[0.6, 0.6, 1.0], [0.6, 0.6, 1.06]],
    'p_cheetah': [[0.5, 0.45, 1.0], [0.5, 0.45, 1.08]],
    'p_tortoise': [[0.5, 0.45, 1.0], [0.5, 0.45, 1.08]],
    'q_ship': [[0.5, 0.5, 1.15], [0.5, 0.5, 1.2]],
    'q_paperboat': [[0.5, 0.55, 1.0], [0.5, 0.55, 1.05]],
    'q_plate_full': [[0.5, 0.5, 1.0], [0.5, 0.5, 1.05]],
    'q_plate_empty': [[0.5, 0.52, 1.0], [0.5, 0.52, 1.05]],
    'q_icecream': [[0.5, 0.45, 1.0], [0.5, 0.45, 1.05]],
    'q_soup': [[0.5, 0.5, 1.0], [0.5, 0.5, 1.05]],
    'q_leaf_dry': [[0.5, 0.5, 1.0], [0.5, 0.5, 1.05]],
    'q_leaf_wet': [[0.35, 0.65, 1.1], [0.35, 0.65, 1.15]],
    'q_horse': [[0.55, 0.5, 1.0], [0.55, 0.5, 1.05]],
    'q_snail': [[0.55, 0.55, 1.1], [0.55, 0.55, 1.15]],
}
# CAMS-END
_DEF_CAM = [[0.5, 0.5, 1.0], [0.5, 0.5, 1.07]]

CHAPTERS = {"hook": "Intro", "bada_q": "Bada-chhota aur garam-thanda", "upar_q": "Upar-neeche, khula-band, bhara-khaali",
            "ulta1": "Ulta bolo 1", "r2": "Din-raat aur andar-baahar", "geela_q": "Geela-sookha, halka-bhaari, tez-dheema",
            "ulta2": "Ulta bolo 2", "quiz": "Pehchano quiz", "yaad": "Yaad rakho", "end": "End card"}


def _yaad_cue(roman):
    """(yaad line number in the scene, which use) of a word in the four yaad lists"""
    r = roman.lower()
    for n, (cap, _v) in enumerate(YAAD, start=2):
        ws = ["".join(ch for ch in w.lower() if ch.isalnum()) for w in cap.split()]
        if r in ws:
            return n, 0
    return 0, 0


def _build_scenes():
    cams = {k: v for k, v in CAMS.items()}
    sc = {"hook": {"photos": ["p_day", "p_night", "p_door_open", "p_door_shut"], "cams": cams},
          "title": {"pairs": [[PP[k]["pa"], PP[k]["pb"], PP[k]["col"]] for k in ("bada", "garam", "khula", "tez")]},
          "r2": {}, "quiz": {},
          "yaad": {"cells": [[p["pa"], p["pb"], list(p["a"]), list(p["b"]), p["col"], *_yaad_cue(p["a"][1])] for p in PAIRS]},
          "end": {"tiles": ["p_elephant", "p_chai", "p_door_open", "p_glass_full", "p_mouse", "p_ice", "p_cheetah", "p_tortoise"]}}
    prev = None
    for n, p in enumerate(PAIRS):
        k = p["key"]
        assert p["style"] != prev, f"two {p['style']} reveals in a row at {k}"
        prev = p["style"]
        base = {"n": n, "key": k, "a": list(p["a"]), "b": list(p["b"]), "pa": p["pa"], "pb": p["pb"], "la": p["la"],
                "lb": p["lb"], "col": p["col"]}
        sc[f"{k}_q"] = dict(base)
        sc[f"{k}_r"] = dict(base, style=p["style"], cut="hard")
    for s, _intro, items in GAMES:
        its = []
        for k, side, _ask, _ans in items:
            p = PP[k]
            first, second = (("pb", "b"), ("pa", "a")) if side == "b" else (("pa", "a"), ("pb", "b"))
            its.append({"show": {"photo": p[first[0]], "w": list(p[first[1]])}, "other": {"photo": p[second[0]], "w": list(p[second[1]])},
                        "col": p["col"]})
        sc[s] = {"items": its}
    for qn, (q, (wk, wside), left, right, ok, labs, (_qc, qv), _a) in enumerate(QUIZ, 1):
        ask = qv.split("!", 1)[1].strip()
        sc[q] = {"qn": qn, "left": left, "right": right, "ok": ok, "labs": list(labs), "qtext": ask,
                 "word": list(PP[wk][wside]), "col": PP[wk]["col"]}
    for s, v in sc.items():
        v["brand"] = False
        if s in CHAPTERS:
            v["chapter"] = CHAPTERS[s]
    return sc


SCENES = _build_scenes()

# photos (Wikimedia Commons; licences checked with the Commons API / file pages): the files live in assets/opposites/
# (not in git). Only public domain, CC0 and CC BY. Credits: episodes/opposites_credits.txt.
# ASSETS-BEGIN
ASSETS = {
    'p_bird': ('File:Magnificent frigatebird Fregata magnificens adult female Colon Panama 9284.jpg', 'CC BY 4.0', 'ImagePerson'),
    'p_cat': ('File:20180124-OSEC-PJK-1238 TONED (39891695581).jpg', 'Public domain', 'Preston Keres (U.S. Department of Agriculture)'),
    'p_cat_in': ('File:Changing the places.JPG', 'CC0', 'Artur Andrzej'),
    'p_cat_out': ('File:Changing the places.JPG', 'CC0', 'Artur Andrzej'),
    'p_chai': ('File:Masala Chai.JPG', 'Public domain', 'Miansari66'),
    'p_cheetah': ('File:Namibia Otjiwarongo Cheetah Conservation Fund Cheetah Jumping at Toy Lure.jpg', 'CC BY 4.0', 'Alexander Klink'),
    'p_day': ('File:AUS Perth, Stirling, Scarborough Beach 015.jpg', 'CC BY 4.0', '-wuppertaler'),
    'p_dog_dry': ('File:Pixella15652 (24030962120).jpg', 'CC0', 'www.Pixel.la Free Stock Photos'),
    'p_dog_wet': ('File:- panoramio (3077).jpg', 'CC BY 3.0', 'dementevalexei'),
    'p_door_open': ('File:Groeningemuseum en Arentshuis - Brugge - Pcs34560 IMG6325.jpg', 'Public domain', 'pcs34560'),
    'p_door_shut': ('File:2018-04-21-11-08-59-IMG 7189 (32002918277).jpg', 'CC BY 2.0', 'Eric Fischer'),
    'p_elephant': ('File:Elephants at Zoorasia.jpg', 'CC0', 'Syced'),
    'p_feather': ('File:Feder (3) (34986890396).jpg', 'CC BY 2.0', 'Kathy Büscher from Rinteln, Deutschland'),
    'p_glass_empty': ('File:Drinkware.jpg', 'CC0', 'rawpixel.com'),
    'p_glass_full': ('File:Clean water (30313108598).jpg', 'Public domain', 'Alachua County'),
    'p_ice': ('File:I is for Icecube (50869079828).jpg', 'CC BY 2.0', 'Forbes Johnston from Winchester, UK'),
    'p_mouse': ('File:Wood Mouse 2025 09 28.jpg', 'CC BY 4.0', 'Alexis Lours'),
    'p_night': ('File:2019-01-20 21-58MEZ Vollmond LRGB.jpg', 'CC BY 3.0', 'Rolf-Hempel'),
    'p_stone': ('File:Kunes Camp Trail (12) (10127023473).jpg', 'CC BY 2.0', 'Nicholas A. Tonelli from Northeast Pennsylvania, USA'),
    'p_tortoise': ('File:Giant Tortoise (7006237504) (2).jpg', 'CC BY 2.0', 'John5199'),
    'q_horse': ("File:Mishimala forma d'un sentit.jpg", 'CC BY 2.0', 'Lali Masriera'),
    'q_icecream': ('File:Ben White 2016-08-22 (Unsplash 5PDsRCyiKgw).jpg', 'CC0', 'Ben White'),
    'q_leaf_dry': ('File:Maple leaf in summer (27896551460).jpg', 'CC BY 2.0', 'Uroš Novina from Semič, Slovenia'),
    'q_leaf_wet': ('File:Lotus Drop.jpg', 'CC BY 4.0', 'Daichungus'),
    'q_paperboat': ('File:Wir haben Platz Seebrücke demonstration Berlin 2020-02-08 83.jpg', 'CC0', 'Leonhard Lenz'),
    'q_plate_empty': ('File:Plate Poland 02.jpg', 'CC BY 4.0', 'Abraham'),
    'q_plate_full': ('File:Paneer Curry Rice Raita Thali.jpg', 'CC BY 2.0', 'Divya Kudua'),
    'q_ship': ('File:Container ship in Tripoli 20100716.jpg', 'CC BY 2.0', 'Tarek Siala'),
    'q_snail': ('File:Escargot de Bourgonne (Helix pomatia) La Dôle CH 09.06.25.jpg', 'CC0', 'C.Farquet'),
    'q_soup': ('File:Cream of Tomato Soup.JPG', 'CC0', 'Miansari66'),
}
# ASSETS-END
CLIP_CREDITS = []
SOUND_CREDITS = []


# ---------------------------------------------------------------- music: an original bed (not the engine's)
SR_M = 44100
_CACHE = {}


def _hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def _pluck(f, dur=0.8, bright=0.5):
    """a nylon-string pluck (Karplus-Strong): a short noise burst through a damped delay line"""
    key = ("p", round(f, 2), bright)
    if key not in _CACHE:
        n = int(dur * SR_M)
        per = max(2, int(SR_M / f))
        R = np.random.default_rng(int(f * 10))
        buf = R.uniform(-1, 1, per)
        buf = np.convolve(buf, np.ones(3) / 3, "same")
        out = np.zeros(n)
        b = buf.copy()
        damp = 0.996 - 0.002 * (1 - bright)
        for i in range(0, n, per):
            m = min(per, n - i)
            out[i:i + m] = b[:m]
            b = damp * 0.5 * (b + np.roll(b, -1))
        t = np.arange(n) / SR_M
        _CACHE[key] = out * np.minimum(1, t / 0.002) * np.exp(-t / 0.9)
    return _CACHE[key]


def _glock(f, dur=1.2):
    """a small glockenspiel bar: a bright fundamental and an inharmonic partial"""
    key = ("g", round(f, 2))
    if key not in _CACHE:
        t = np.arange(int(dur * SR_M)) / SR_M
        x = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.5) + 0.25 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.15)
        _CACHE[key] = x * np.minimum(1, t / 0.002)
    return _CACHE[key]


def _sub(f, dur=0.45):
    """a soft round bass note"""
    key = ("s", round(f, 2))
    if key not in _CACHE:
        t = np.arange(int(dur * SR_M)) / SR_M
        x = (np.sin(2 * np.pi * f * t) + 0.18 * np.sin(4 * np.pi * f * t)) * np.exp(-t / 0.2)
        _CACHE[key] = x * np.minimum(1, t / 0.006)
    return _CACHE[key]


def _perc(kind):
    """'k' a soft kick, 'sh' a shaker grain, 'sn' a finger snap"""
    if ("pc", kind) in _CACHE:
        return _CACHE[("pc", kind)]
    import music as M
    if kind == "k":
        t = np.arange(int(0.28 * SR_M)) / SR_M
        f = 55 + 85 * np.exp(-t / 0.03)
        x = np.sin(2 * np.pi * np.cumsum(f) / SR_M) * np.exp(-t / 0.11)
    elif kind == "sh":
        nz = M.band_noise(0.07, 6000, 12000, 37)
        t = np.arange(len(nz)) / SR_M
        x = nz * np.exp(-t / 0.018) * np.minimum(1, t / 0.005)
    else:
        nz = M.band_noise(0.12, 1500, 6000, 53)
        t = np.arange(len(nz)) / SR_M
        x = nz * np.exp(-t / 0.025)
    _CACHE[("pc", kind)] = x * np.minimum(1, np.arange(len(x)) / SR_M / 0.002)
    return _CACHE[("pc", kind)]


def music_for(total, tl, hits=()):
    """Cheerful original bed in G major at 112 bpm: a soft bass on 1 and 3, strummed nylon-string plucks on the
    off-beats (a ukulele feel), a shaker, a soft kick and a finger snap on 2 and 4, and a glockenspiel tune of
    question-and-answer phrases made with a seeded random walk on the G major pentatonic (so it is no known melody).
    Chords G Em C D; in the games and the quiz C D G Em. Each chapter gets its own tune (a new seed)."""
    if tl.get("slug") not in (None, SLUG):
        return _ENGINE_MUSIC(total, tl, hits)
    import music as M
    SR, beat = SR_M, 60 / 112
    bar = 4 * beat
    n = int((total + 3) * SR)
    out = np.zeros((n, 2))
    PROG = [[(43, [67, 71, 74]), (40, [67, 71, 76]), (36, [67, 72, 76]), (38, [66, 69, 74])],     # G Em C D
            [(36, [67, 72, 76]), (38, [66, 69, 74]), (43, [67, 71, 74]), (40, [67, 71, 76])]]     # C D G Em
    penta = [74, 76, 79, 81, 83, 86, 88, 91]          # D E G A B (G major pentatonic), D5..G6
    chs = tl.get("chapters", [{"t0": 0.0, "title": "Intro"}])
    starts = [c["t0"] for c in chs]
    game = {k for k, c in enumerate(chs) if "ulta bolo" in c["title"].lower() or "quiz" in c["title"].lower()}
    tune = {}
    for b in range(int(total / bar) + 2):
        t0 = b * bar
        if t0 > total:
            break
        sec = max([k for k, s in enumerate(starts) if s <= t0 + 0.01] or [0])
        root, notes = PROG[1 if sec in game else 0][b % 4]
        fin = min(1.0, (b + 1) / 2)
        for k in (0, 2):
            M.put(out, _sub(_hz(root)) * 0.2 * fin, t0 + k * beat, pan=0.0)
            M.put(out, _perc("k") * 0.11 * fin, t0 + k * beat)
        M.put(out, _sub(_hz(root + 7)) * 0.12 * fin, t0 + 3.5 * beat)
        for k in (1, 3):
            M.put(out, _perc("sn") * 0.05 * fin, t0 + k * beat, pan=-0.2)
        for e in range(8):
            M.put(out, _perc("sh") * (0.045 if e % 2 else 0.025) * fin, t0 + e * beat / 2, pan=0.4)
        if b >= 1:                                         # strums on the off-beats
            for e in (1, 3, 5, 7):
                for j, m in enumerate(notes):
                    M.put(out, _pluck(_hz(m - 12), 0.7, 0.6) * (0.05 if e in (3, 7) else 0.04) * fin,
                          t0 + e * beat / 2 + j * 0.012, pan=-0.35 + 0.1 * j)
        if b >= 2:                                         # the glockenspiel tune: a two-bar question, a two-bar answer
            ph = (sec, (b // 4) % 2)
            if ph not in tune:
                R = np.random.default_rng(9137 + 61 * sec + 11 * ph[1])
                i, call = int(R.integers(1, 5)), []
                for s in range(16):
                    if R.random() < (0.55 if s % 2 == 0 else 0.25):
                        i = int(np.clip(i + R.choice([-2, -1, 1, 1, 2, 0]), 0, len(penta) - 1))
                        call.append((s, penta[i]))
                ans = [(s, penta[int(np.clip(penta.index(m) + (1 if s < 8 else -1), 0, len(penta) - 1))]) for s, m in call]
                if ans:
                    ans[-1] = (ans[-1][0], penta[2] if (b // 2) % 2 else penta[7])     # answers land on G
                tune[ph] = (call, ans)
            call, ans = tune[ph]
            seq = call if (b // 2) % 2 == 0 else ans
            off = 8 * (b % 2)
            for s, m in seq:
                if off <= s < off + 8:
                    M.put(out, _glock(_hz(m)) * 0.04, t0 + (s - off) * beat / 2, pan=0.35 - 0.7 * ((s % 4) / 3))
    for s in starts[1:]:                                   # a little run into each chapter
        for j, m in enumerate([79, 83, 86, 91]):
            M.put(out, _glock(_hz(m)) * 0.035, s - 0.32 + j * 0.07, pan=-0.5 + 0.3 * j)
    tt = np.arange(n) / SR
    out *= (np.clip(tt / 1.0, 0, 1) * np.clip((total + 0.3 - tt) / 2.5, 0, 1))[:, None]
    return out[: int(total * SR)]


_ENGINE_MUSIC = _LF.music
_LF.music = music_for       # build.py imports longform after this episode: it gets this bed


# ---------------------------------------------------------------- sound effects
def _bloop(g=0.1, up=True):
    t = np.arange(int(0.18 * SR_M)) / SR_M
    f = 300 + 800 * (t / 0.18) ** 0.8 if up else 1000 - 650 * (t / 0.18) ** 0.8
    return np.sin(2 * np.pi * np.cumsum(f) / SR_M) * np.exp(-t / 0.07) * np.minimum(1, t / 0.004) * g


def _thump(g=0.2):
    t = np.arange(int(0.25 * SR_M)) / SR_M
    f = 70 + 120 * np.exp(-t / 0.02)
    return np.sin(2 * np.pi * np.cumsum(f) / SR_M) * np.exp(-t / 0.08) * g


def _flip(g=0.12):
    """a card flipping: two quick soft paper slaps"""
    import music as M
    nz = M.band_noise(0.16, 800, 4500, 19)
    t = np.arange(len(nz)) / SR_M
    env = np.exp(-((t - 0.02) / 0.012) ** 2) + 0.7 * np.exp(-((t - 0.09) / 0.015) ** 2)
    return nz * env * g


def _note(i):
    """the i-th note going up the G major pentatonic from G5"""
    pen = [79, 81, 83, 86, 88]
    return pen[i % 5] + 12 * (i // 5)


def sfx(put, tl, kw, M):
    sc, L = tl["scenes"], tl["lines"]
    glock = lambda m, g=0.07, t=0.0, pan=0.0: put(_glock(_hz(m)) * g, t, pan=pan)

    def ls(scene, n):                                       # start of a scene's n-th line (1-based)
        return L[sc[scene]["line"] + n - 1]["s"]

    def le(scene, n):
        return L[sc[scene]["line"] + n - 1]["e"]
    h0 = sc["hook"]["t0"]
    put(M.whoosh(0.1), h0 + 0.2)
    put(_flip(0.12), kw(tl, "hook", "raat") - 0.15, pan=0.4)
    put(_bloop(0.09), kw(tl, "hook", "din") - 0.05, pan=-0.4)
    put(_flip(0.12), kw(tl, "hook", "khula") - 0.2, pan=-0.3)
    put(_flip(0.1), kw(tl, "hook", "khula") - 0.05, pan=0.3)
    put(_bloop(0.1), kw(tl, "hook", "quiz") - 0.15, pan=0.1)
    t1 = sc["title"]["t0"]
    put(M.pop(0.14), t1 + 0.15)
    for i in range(4):
        put(M.pop(0.1), t1 + 0.3 + i * 0.12, pan=-0.6 + 0.4 * i)
    r2 = sc["r2"]["t0"]
    put(M.whoosh(0.1), r2 + 0.05)
    for i in range(5):
        put(M.pop(0.1), r2 + 0.6 + i * 0.14, pan=-0.5 + 0.25 * i)
    for n, p in enumerate(PAIRS):
        k = p["key"]
        q0, r0 = sc[f"{k}_q"]["t0"], sc[f"{k}_r"]["t0"]
        put(M.whoosh(0.09), q0 + 0.15, pan=-0.3)              # the pull-out
        put(M.pop(0.12), q0 + 1.0, pan=0.4)                    # the "?" card
        for i in range(3):                                     # 3-2-1, then the reveal
            put(M.click(0.26 if i % 2 == 0 else 0.2), r0 - 3 + i, pan=0.3 * (-1) ** i)
        st = p["style"]
        if st == "drop":
            put(_thump(0.22), r0 + 0.55)
        elif st == "flip":
            put(_flip(0.14), r0 + 0.05)
            put(_flip(0.1), r0 + 0.3)
        elif st == "wipe":
            put(M.whoosh(0.12), r0 + 0.0, pan=0.4)
        else:
            put(M.whoosh(0.11), r0 + 0.0, pan=0.6)
            put(_bloop(0.08), r0 + 0.45, pan=0.5)
        for j, m in enumerate([86, 91, 95]):
            glock(m, 0.05, r0 + 0.45 + j * 0.06, pan=0.2 * j - 0.2)
        put(_bloop(0.08), ls(f"{k}_r", 2) - 0.1, pan=-0.3)
    for s, _intro, items in GAMES:                             # ulta bolo: tick-tock, then the card flips
        put(M.pop(0.14), sc[s]["t0"] + 0.15)
        for i in range(3):
            put(_flip(0.08), sc[s]["t0"] + 0.5 + i * 0.15, pan=-0.4 + 0.4 * i)
        for j in range(3):
            ask, ans = ls(s, 2 + 2 * j), ls(s, 3 + 2 * j)
            put(M.whoosh(0.08), ask - 0.35, pan=0.5)
            for i in range(3):
                put(M.click(0.24 if i % 2 == 0 else 0.18), ans - 3 + i, pan=0.3 * (-1) ** i)
            put(_flip(0.14), ans - 0.05)
            put(M.ding(0.12), ans + 0.25)
    for i in range(5):
        put(M.pop(0.1), sc["quiz"]["t0"] + 0.6 + i * 0.13, pan=-0.4 + 0.2 * i)
    for q, *_ in QUIZ:                                         # quiz: tick-tock 3-2-1, then a ding and the ring
        rv = ls(q, 2) - 0.05
        put(M.pop(0.12), sc[q]["t0"] + 0.3, pan=-0.3)
        put(M.pop(0.12), sc[q]["t0"] + 0.45, pan=0.3)
        for i in range(3):
            put(M.click(0.28 if i % 2 == 0 else 0.21), rv - 3 + i, pan=0.3 * (-1) ** i)
        put(M.ding(0.15), rv)
        put(_bloop(0.1), rv + 0.9, pan=0.5)
    for i, p in enumerate(PAIRS):                              # yaad rakho: a rising note as each pair lights
        n, _w = _yaad_cue(p["a"][1])
        if n:
            idx = sc["yaad"]["line"] + n - 1
            for w in L[idx]["words"]:
                if "".join(ch for ch in w["w"].lower() if ch.isalnum()) == p["a"][1].lower():
                    glock(_note(i), 0.07, w["s"] - 0.1, pan=-0.6 + 0.13 * i)
                    break
    lk, sb = kw(tl, "end", "like") - 0.2, kw(tl, "end", "subscribe") - 0.25
    put(M.pop(0.15), lk)
    put(M.click(0.4), lk + 0.75)
    put(M.pop(0.15), sb)
    put(M.click(0.4), sb + 0.7)
