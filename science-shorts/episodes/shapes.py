"""Long video (16:9): "Aakar: gol, chaukor, tikona" - eight shapes, their names in Hindi and English, for toddlers and
LKG kids (2-6) and their parents. Made for kids. Realistic look: real Wikimedia Commons photos of everyday things
(roti, ludo board, samosa, door, egg, grapes, paan leaf, kite...) with gentle camera moves; the ONLY drawn
things are the shapes themselves: a thick marker outline traced over the real object by a glowing pen tip, a light
see-through fill, a name chip. The page is a soft lavender-to-sky "light table" with thin translucent outline shapes
drifting slowly (its own palette: tomato, cobalt, saffron, emerald, violet, orange, rose, cyan; deep indigo ink).
No cartoons, no faces, no googly eyes.

FORMAT = "long" (1920x1080, 30 fps); every scene is drawn by hand in episodes/shapes.js. Devanagari text uses
Baloo 2 ExtraBold (SIL OFL 1.1), loaded by the .js from assets/hindi_swar/fonts/.

Flow:
  Hook: four real things (roti, samosa, ludo board, kite), their outlines popping on, the quiz promise.
  Title: "Aakar", the eight shapes dancing round.
  Round 1 (gol, chaukor, tikona, aayat) and round 2 (andaakaar, taara, dil, heera). Each shape:
    curiosity: only its outline, drawn slowly ("trace": a pen; "dots": the corners appear, then join), "ye kaun sa
    aakar hai?", a 3-2-1 countdown; reveal (four styles, never the same twice in a row: fill, spin, stamp, split),
    the name "गोल · Gol · Circle" and one simple true line (corners, sides, "ande jaisa"...); then "Dhoondo!": three real
    photos one by one, the outline traced over the real thing, each collected into a strip of three.
  After each round: "Dhoondo aur bolo!": one real photo with three shapes hidden in it, each asked for, a 2-second
  pause, then found and outlined.
  Pehchano quiz: five real things, "is cheez ka aakar kya hai?", four shape choices, 3-2-1, the answer traced.
  Yaad rakho: the eight shapes in a grid, each beside a real thing, lit as it is said. End card (LIKE tap,
  SUBSCRIBE -> SUBSCRIBED; no bell: made for kids).
Music: an original numpy bed made here (music_for below): F major marimba and plucked bass, no known tune.

Facts used (kept very simple, all plain geometry): a circle has no corners; a square has four corners and four equal
sides; a triangle has three corners and three sides; a rectangle ("lamba chaukor") has two long and two short sides;
an oval is egg-like, a stretched circle; this star has five points; a heart is round at the top, pointed at the bottom;
the diamond (rhombus) looks like a kite and has four corners.
"""
import hashlib
import os

import numpy as np

import longform as _LF          # the episode replaces the engine's music bed with its own (see music_for below)

TITLE = "Aakar: gol, chaukor, tikona - shapes in Hindi and English"
OUT_NAME = "aakar_gol_chaukor_tikona_shapes_name_hindi_english.mp4"
SLUG = "shapes"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # no bell anywhere, no "comment karo"

_HERE = os.path.dirname(os.path.abspath(__file__))
_ROOT = os.path.dirname(_HERE)

# ---------------------------------------------------------------- the eight shapes
# key, kind (the drawn shape in shapes.js), name (Devanagari, Roman, English), English as spoken (Devanagari), colour,
# curiosity drawing ("trace" | "dots"), reveal style (fill | spin | stamp | split; never the same twice in a row),
# q: curiosity line (caption, voice), rev: the name, fact: one true line, fx: the fact animation in shapes.js,
# chip: the short Devanagari words of the fact (on screen), objs: the three "Dhoondo!" photos
# (photo key, Devanagari, Roman, (caption, voice)).
SHAPES = [
    {"key": "gol", "kind": "circle", "name": ("गोल", "Gol", "Circle"), "col": "#FF5A4E", "draw": "trace", "style": "fill",
     "q": ("Dekho dekho! Ye kaun sa aakar hai? Socho!", "देखो देखो! ये कौन सा आकार है? सोचो!"),
     "rev": ("Shabaash, ye hai gol! Gol ko English mein kehte hain, circle!",
             "शाबाश, ये है गोल! गोल को इंग्लिश में कहते हैं, सर्कल!"),
     "fact": ("Gol mein koi kona nahi hota! Ye gol gol ghoomta hai!", "गोल में कोई कोना नहीं होता! ये गोल गोल घूमता है!"),
     "chip": "कोई कोना नहीं",
     "objs": [("g_roti", "रोटी", "Roti", ("Dhoondo dhoondo! Ye roti gol hai!", "ढूंढो ढूंढो! ये रोटी गोल है!")),
              ("g_clock", "घड़ी", "Ghadi", ("Ye ghadi bhi gol hai!", "ये घड़ी भी गोल है!")),
              ("g_ladoo", "लड्डू", "Laddoo", ("Aur ye laddoo, gol gol!", "और ये लड्डू, गोल गोल!"))]},
    {"key": "chaukor", "kind": "square", "name": ("चौकोर", "Chaukor", "Square"), "col": "#2F6BFF", "draw": "dots",
     "style": "spin",
     "q": ("Ab ye kaun sa aakar hai? Batao!", "अब ये कौन सा आकार है? बताओ!"),
     "rev": ("Bilkul sahi, ye hai chaukor! Chaukor ko English mein kehte hain, square!",
             "बिल्कुल सही, ये है चौकोर! चौकोर को इंग्लिश में कहते हैं, स्क्वेयर!"),
     "fact": ("Chaukor ke chaar kone, aur chaaron kinaare barabar!", "चौकोर के चार कोने, और चारों किनारे बराबर!"),
     "chip": "4 कोने · 4 बराबर किनारे",
     "objs": [("c_ludo", "लूडो", "Ludo board", ("Dhoondo! Ye ludo board chaukor hai!", "ढूंढो! ये लूडो बोर्ड चौकोर है!")),
              ("c_chess", "चेस बोर्ड", "Chess board", ("Ye chess board bhi chaukor hai!", "ये चेस बोर्ड भी चौकोर है!")),
              ("c_window", "खिड़की", "Khidki", ("Aur ye khidki bhi, chaukor!", "और ये खिड़की भी, चौकोर!"))]},
    {"key": "tikona", "kind": "triangle", "name": ("तिकोना", "Tikona", "Triangle"), "col": "#FFB800", "draw": "trace",
     "style": "stamp",
     "q": ("Is aakar ko pehchaano! Ye kya hai?", "इस आकार को पहचानो! ये क्या है?"),
     "rev": ("Ekdam sahi, ye hai tikona! Tikone ko English mein kehte hain, triangle!",
             "एकदम सही, ये है तिकोना! तिकोने को इंग्लिश में कहते हैं, ट्रायंगल!"),
     "fact": ("Tikone ke teen kone, aur teen kinaare hote hain!", "तिकोने के तीन कोने, और तीन किनारे होते हैं!"),
     "chip": "3 कोने · 3 किनारे",
     "objs": [("t_samosa", "समोसा", "Samosa", ("Dhoondo! Ye samosa tikona hai!", "ढूंढो! ये समोसा तिकोना है!")),
              ("t_baaja", "बाजा", "Baaja", ("Ye baaja bhi tikona hai!", "ये बाजा भी तिकोना है!")),
              ("t_sign", "निशान", "Nishaan", ("Aur sadak ka ye nishaan, tikona!", "और सड़क का ये निशान, तिकोना!"))]},
    {"key": "aayat", "kind": "rect", "name": ("आयत", "Aayat", "Rectangle"), "col": "#18B26B", "draw": "dots",
     "style": "split",
     "q": ("Socho socho! Ye kaun sa aakar hai?", "सोचो सोचो! ये कौन सा आकार है?"),
     "rev": ("Sahi pehchaana, ye hai aayat! Aayat ko English mein kehte hain, rectangle!",
             "सही पहचाना, ये है आयत! आयत को इंग्लिश में कहते हैं, रेक्टेंगल!"),
     "fact": ("Aayat ko lamba chaukor bhi kehte hain! Do kinaare lambe, do chhote!",
              "आयत को लंबा चौकोर भी कहते हैं! दो किनारे लंबे, दो छोटे!"),
     "chip": "लंबा चौकोर",
     "objs": [("a_door", "दरवाजा", "Darwaaza", ("Dhoondo! Ye darwaaza aayat hai!", "ढूंढो! ये दरवाजा आयत है!")),
              ("a_book", "किताब", "Kitaab", ("Kitaab bhi aayat hai!", "किताब भी आयत है!")),
              ("a_phone", "फोन", "Phone", ("Aur ye phone bhi aayat hai!", "और ये फोन भी आयत है!"))]},
    {"key": "andaakaar", "kind": "oval", "name": ("अंडाकार", "Andaakaar", "Oval"), "col": "#9B5CFF", "draw": "trace",
     "style": "spin",
     "q": ("Naya aakar! Ye kaun sa hai? Batao!", "नया आकार! ये कौन सा है? बताओ!"),
     "rev": ("Shabaash, ye hai andaakaar! Andaakaar ko English mein kehte hain, oval!",
             "शाबाश, ये है अंडाकार! अंडाकार को इंग्लिश में कहते हैं, ओवल!"),
     "fact": ("Andaakaar matlab, ande jaisa! Lamba sa gol!", "अंडाकार मतलब, अंडे जैसा! लंबा सा गोल!"),
     "chip": "अंडे जैसा",
     "objs": [("o_egg", "अंडा", "Anda", ("Dhoondo! Ye anda, andaakaar hai!", "ढूंढो! ये अंडा, अंडाकार है!")),
              ("o_mirror", "शीशा", "Sheesha", ("Ye sheesha bhi andaakaar hai!", "ये शीशा भी अंडाकार है!")),
              ("o_grape", "अंगूर", "Angoor", ("Aur ye angoor bhi, andaakaar!", "और ये अंगूर भी, अंडाकार!"))]},
    {"key": "taara", "kind": "star", "name": ("तारा", "Taara", "Star"), "col": "#FF8A00", "draw": "dots", "style": "fill",
     "q": ("Chamakta hua aakar! Ye kya hai?", "चमकता हुआ आकार! ये क्या है?"),
     "rev": ("Bahut badhiya, ye hai taara! Taare ko English mein kehte hain, star!",
             "बहुत बढ़िया, ये है तारा! तारे को इंग्लिश में कहते हैं, स्टार!"),
     "fact": ("Is taare ke paanch kone hain! Gino, ek, do, teen, chaar, paanch!",
              "इस तारे के पांच कोने हैं! गिनो, एक, दो, तीन, चार, पांच!"),
     "chip": "5 कोने",
     "objs": [("s_fruit", "कमरख", "Kamrakh", ("Dhoondo! Kamrakh ka tukda, taare jaisa!", "ढूंढो! कमरख का टुकड़ा, तारे जैसा!")),
              ("s_lantern", "कंदील", "Kandeel", ("Ye kandeel bhi taara hai!", "ये कंदील भी तारा है!")),
              ("s_starfish", "स्टारफिश", "Starfish", ("Aur samundar ki starfish, taare jaisi!", "और समुंदर की स्टारफिश, तारे जैसी!"))]},
    {"key": "dil", "kind": "heart", "name": ("दिल", "Dil", "Heart"), "col": "#FF4D8D", "draw": "trace", "style": "split",
     "q": ("Ye pyaara sa aakar, kaun sa hai?", "ये प्यारा सा आकार, कौन सा है?"),
     "rev": ("Sahi jawaab, ye hai dil! Dil ko English mein kehte hain, heart!",
             "सही जवाब, ये है दिल! दिल को इंग्लिश में कहते हैं, हार्ट!"),
     "fact": ("Dil upar se gol gol, aur neeche se nukeela!", "दिल ऊपर से गोल गोल, और नीचे से नुकीला!"),
     "chip": "ऊपर गोल · नीचे नुकीला",
     "objs": [("h_balloon", "गुब्बारे", "Gubbaare", ("Dhoondo! Ye gubbaaron se bana dil!", "ढूंढो! ये गुब्बारों से बना दिल!")),
              ("h_peepal", "पीपल का पत्ता", "Peepal ka patta", ("Peepal ka patta bhi, dil jaisa!", "पीपल का पत्ता भी, दिल जैसा!")),
              ("h_betel", "पान का पत्ता", "Paan ka patta", ("Aur paan ka patta, dil jaisa!", "और पान का पत्ता, दिल जैसा!"))]},
    {"key": "heera", "kind": "diamond", "name": ("हीरा", "Heera", "Diamond"), "col": "#00B5C8", "draw": "dots",
     "style": "stamp",
     "q": ("Aakhri aakar! Ye kaun sa hai? Socho!", "आखिरी आकार! ये कौन सा है? सोचो!"),
     "rev": ("Ekdam sahi, ye hai heera! Heere ko English mein kehte hain, diamond!",
             "एकदम सही, ये है हीरा! हीरे को इंग्लिश में कहते हैं, डायमंड!"),
     "fact": ("Heera patang jaisa dikhta hai! Iske chaar kone hote hain!", "हीरा पतंग जैसा दिखता है! इसके चार कोने होते हैं!"),
     "chip": "पतंग जैसा · 4 कोने",
     "objs": [("d_kite", "पतंग", "Patang", ("Dhoondo! Ye patang, heere jaisi!", "ढूंढो! ये पतंग, हीरे जैसी!")),
              ("d_katli", "काजू कतली", "Kaju katli", ("Kaju katli bhi, heere jaisi!", "काजू कतली भी, हीरे जैसी!")),
              ("d_sign", "निशान", "Nishaan", ("Aur ye peela nishaan, heera hai!", "और ये पीला निशान, हीरा है!"))]},
]
SK = [c["key"] for c in SHAPES]
ST = {c["key"]: c for c in SHAPES}
ROUND1, ROUND2 = SK[:4], SK[4:]

# "Dhoondo aur bolo!" games: scene, photo, intro (caption, voice), three (shape key, ask, answer, label Devanagari)
GAMES = [
    ("game1", "game1", ("Ab khel! Dhoondo aur bolo! Is photo mein, teen aakar chhupe hain!",
                        "अब खेल! ढूंढो और बोलो! इस फोटो में, तीन आकार छुपे हैं!"),
     [("gol", ("Ek gol dhoondo!", "एक गोल ढूंढो!"), ("Ye raha, gol chhalla!", "ये रहा, गोल छल्ला!"), "छल्ला"),
      ("chaukor", ("Ab ek chaukor dhoondo!", "अब एक चौकोर ढूंढो!"), ("Ye raha, chaukor block!", "ये रहा, चौकोर ब्लॉक!"), "ब्लॉक"),
      ("aayat", ("Aur ek aayat dhoondo!", "और एक आयत ढूंढो!"), ("Neeche ki lambi line, aayat hai!", "नीचे की लंबी लाइन, आयत है!"),
       "लाइन")]),
    ("game2", "game2", ("Phir se khel! Dhoondo aur bolo! Is photo mein bhi, teen aakar chhupe hain!",
                        "फिर से खेल! ढूंढो और बोलो! इस फोटो में भी, तीन आकार छुपे हैं!"),
     [("taara", ("Ek taara dhoondo!", "एक तारा ढूंढो!"), ("Ye raha, taara biscuit!", "ये रहा, तारा बिस्कुट!"), "बिस्कुट"),
      ("andaakaar", ("Ab ek andaakaar dhoondo!", "अब एक अंडाकार ढूंढो!"), ("Ye raha, andaakaar biscuit!", "ये रहा, अंडाकार बिस्कुट!"),
       "बिस्कुट"),
      ("gol", ("Aur ek gol dhoondo!", "और एक गोल ढूंढो!"), ("Ye raha, gol safed laddoo!", "ये रहा, गोल सफेद लड्डू!"), "लड्डू")]),
]

# Pehchano quiz: scene, shape key, photo, question (caption, voice), answer (caption, voice), choices (4 shape keys)
QUIZ = [
    ("q1", "gol", "q_wheel", ("Sawaal number ek! Is cheez ka aakar kya hai?", "सवाल नंबर एक! इस चीज का आकार क्या है?"),
     ("Sahi jawaab, gol! Ye pahiya gol hai!", "सही जवाब, गोल! ये पहिया गोल है!"), ["chaukor", "gol", "tikona", "taara"]),
    ("q2", "chaukor", "q_dice", ("Sawaal number do! Is cheez ka aakar kya hai?", "सवाल नंबर दो! इस चीज का आकार क्या है?"),
     ("Bilkul sahi, chaukor! Ye paasa chaukor hai!", "बिल्कुल सही, चौकोर! ये पासा चौकोर है!"), ["dil", "andaakaar", "chaukor", "tikona"]),
    ("q3", "tikona", "q_tri", ("Sawaal number teen! Is cheez ka aakar kya hai?", "सवाल नंबर तीन! इस चीज का आकार क्या है?"),
     ("Ekdam sahi, tikona! Ye jhanda tikona hai!", "एकदम सही, तिकोना! ये झंडा तिकोना है!"), ["tikona", "gol", "heera", "aayat"]),
    ("q4", "aayat", "q_brick", ("Sawaal number chaar! Is cheez ka aakar kya hai?", "सवाल नंबर चार! इस चीज का आकार क्या है?"),
     ("Sahi pehchaana, aayat! Ye eent aayat hai!", "सही पहचाना, आयत! ये ईंट आयत है!"), ["taara", "aayat", "dil", "gol"]),
    ("q5", "dil", "q_heart", ("Aakhri sawaal! Is cheez ka aakar kya hai?", "आखिरी सवाल! इस चीज का आकार क्या है?"),
     ("Bahut badhiya, dil! Santron ka pyaara dil!", "बहुत बढ़िया, दिल! संतरों का प्यारा दिल!"), ["heera", "taara", "andaakaar", "dil"]),
]

# ---------------------------------------------------------------- the lines (scene, caption, voice)
LINES = [
    ("hook", "Dekho, ye roti gol hai, aur ye samosa tikona!", "देखो, ये रोटी गोल है, और ये समोसा तिकोना!"),
    ("hook", "End mein mazedaar quiz hai, dekhte hain tum kitne aakar pehchaan paate ho!",
     "एंड में मजेदार क्विज है, देखते हैं तुम कितने आकार पहचान पाते हो!"),
    ("title", "Chalo seekhte hain, aakar, Hindi aur English mein!", "चलो सीखते हैं, आकार, हिंदी और इंग्लिश में!"),
]


def _shape_lines(keys):
    out = []
    for k in keys:
        c = ST[k]
        out += [(f"{k}_q", *c["q"]), (f"{k}_r", *c["rev"]), (f"{k}_r", *c["fact"])]
        out += [(f"{k}_d", *o[3]) for o in c["objs"]]
    return out


def _game_lines(g):
    s, _ph, intro, finds = g
    out = [(s, *intro)]
    for _k, ask, ans, _lab in finds:
        out += [(s, *ask), (s, *ans)]
    return out


LINES += _shape_lines(ROUND1)
LINES += _game_lines(GAMES[0])
LINES += [("r2", "Shabaash! Ab chaar naye aakar dekhte hain!", "शाबाश! अब चार नए आकार देखते हैं!")]
LINES += _shape_lines(ROUND2)
LINES += _game_lines(GAMES[1])
LINES += [("quiz", "Quiz time! Har cheez ko dekho, aur uska aakar batao!", "क्विज टाइम! हर चीज को देखो, और उसका आकार बताओ!")]
for _q, _k, _ph, (_qc, _qv), (_ac, _av), _ch in QUIZ:
    LINES += [(_q, _qc, _qv), (_q, _ac, _av)]
YAAD = [   # the eight names, in three short lists
    ("Pehle bolo gol, phir chaukor, phir tikona!", "पहले बोलो गोल, फिर चौकोर, फिर तिकोना!"),
    ("Phir bolo aayat, aur andaakaar!", "फिर बोलो आयत, और अंडाकार!"),
    ("Aakhir mein, taara, dil, aur heera!", "आखिर में, तारा, दिल, और हीरा!"),
]
LINES += [("yaad", "Shabaash! Ab saare aakar yaad karo!", "शाबाश! अब सारे आकार याद करो!")]
LINES += [("yaad", c, v) for c, v in YAAD]
LINES += [
    ("end", "Bahut badhiya! Tumne aath aakar seekh liye!", "बहुत बढ़िया! तुमने आठ आकार सीख लिए!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar padhai ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार पढ़ाई के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = ({c["name"][1].lower() for c in SHAPES} | {c["name"][2].lower() for c in SHAPES} |
             {"tikone", "taare", "heere", "aakar", "dhoondo", "quiz", "shabaash", "like", "subscribe"})

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"
_IDX = {s: i for i, (s, _, _) in reversed(list(enumerate(LINES)))}      # first line of each scene
END_LINE = len(LINES) - 1                    # the checked take copied from build/body_parts (same text, same hash)
F5_SEEDS = {}
F5_SPEEDS = {i: 0.9 for i in range(len(LINES))}
for _j in range(1, 4):
    F5_SPEEDS[_IDX["yaad"] + _j] = 0.8       # the eight names, in three short lists
F5_SPEEDS.pop(END_LINE)
# takes picked from candidate runs (whisper-checked): line -> (seed, speed)
# F5-PICK-BEGIN
F5_PICK = {3: (7, 0.9), 16: (11, 0.9), 21: (7, 0.9), 26: (3, 0.8), 32: (3, 0.9), 38: (3, 0.85), 42: (11, 0.9), 43: (3, 0.85), 44: (3, 0.85), 54: (11, 0.9), 56: (3, 0.85), 60: (11, 0.9), 62: (11, 0.9), 63: (11, 0.9), 65: (11, 0.9), 77: (3, 0.9)}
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
PAUSE = {_IDX[q]: 3.3 for q, *_ in QUIZ}                       # quiz: thinking time (3-2-1)
PAUSE.update({_IDX[f"{k}_q"]: 3.3 for k in SK})                # curiosity: 3-2-1 before the reveal
for _g in GAMES:                                               # games: a 2-second pause after each ask
    for _n in range(3):
        PAUSE[_IDX[_g[0]] + 1 + 2 * _n] = 2.3
for _k in SK:                                                  # let each photo and the new name sink in
    PAUSE[_IDX[f"{_k}_r"]] = 0.5
    PAUSE[_IDX[f"{_k}_d"]] = PAUSE[_IDX[f"{_k}_d"] + 1] = 1.2
GAP, SCENE_GAP, CUT_BEFORE = 0.28, 0.42, 0.55
HOLD = {"hook": 0.3, "title": 0.6, "r2": 0.5, "quiz": 0.4, "yaad": 1.8, "end": 0.0,
        **{f"{k}_q": 0.0 for k in SK}, **{f"{k}_r": 0.7 for k in SK}, **{f"{k}_d": 1.4 for k in SK},
        **{q: 1.2 for q, *_ in QUIZ}, **{g[0]: 1.4 for g in GAMES}}
TAIL = 3.4

# ---------------------------------------------------------------- photos: outlines and camera moves
# keys in assets/shapes/. For each photo: "o" the outline over the real object in the photo's own pixels:
#   {"t": "ell", "c": [x, y], "r": [rx, ry], "a": radians}   circle / oval (an ellipse; "a" its tilt)
#   {"t": "poly", "p": [[x, y], ...]}                          square, rectangle, triangle, diamond, star (in order)
#   {"t": "star", "c": [x, y], "R": r_out, "k": r_in / r_out, "a": radians, "n": 5}
#   {"t": "heart", "c": [x, y], "w": width, "h": height, "a": radians}
#   {"t": "curve", "p": [[x, y], ...]}                         a smooth closed curve along a real edge (leaves)
# "cam": [[cx, cy, zoom] start, end] in the photo's 0..1 coordinates (zoom 1 fills the frame; below 1 shows the whole
# photo on a soft blurred copy of itself), "lab": [x, y] where the name chip sits (photo pixels; default: above).
# OUTLINES-BEGIN
OUTLINES = {
    "g_roti": {"o": {"t": "ell", "c": [535, 462], "r": [492, 450]}},
    "t_samosa": {"o": {"t": "poly", "p": [[765, 95], [985, 437], [600, 410]]}},
    "s_lantern": {"o": {"t": "poly", "p": [[355, 190], [640, 290], [893, 198], [852, 410], [1055, 575], [770, 605],
                                          [655, 915], [548, 600], [222, 607], [455, 405]]}},
    "game1": {"cam": [[0.5, 0.5, 0.61], [0.5, 0.5, 0.64]]},       # the whole 4:3 photo, soft blurred sides
    "game1_0": {"o": {"t": "ell", "c": [770, 1155], "r": [138, 140]}, "lab": [770, 872]},
    "game1_1": {"o": {"t": "poly", "p": [[1345, 145], [1742, 145], [1742, 535], [1345, 535]]}},
    "game1_2": {"o": {"t": "poly", "p": [[178, 940], [1758, 940], [1758, 1348], [178, 1348]]}, "lab": [1420, 890]},
    "d_katli": {"o": {"t": "poly", "p": [[112, 470], [612, 210], [1180, 495], [650, 775]]}},
    "o_grape": {"o": {"t": "ell", "c": [701, 487], "r": [224, 157], "a": -1.0}},
    "q_heart": {"o": {"t": "curve", "p": [[632, 968], [508, 826], [368, 688], [232, 566], [138, 408], [178, 228], [368, 140],
                                          [540, 236], [632, 392], [738, 214], [880, 128], [1090, 178], [1108, 372],
                                          [1040, 566], [900, 668], [786, 828]]}},
    "d_kite": {"o": {"t": "poly", "p": [[422, 810], [557, 952], [426, 1102], [270, 962]]}},
    "s_fruit": {"o": {"t": "poly", "p": [[806, 385], [868, 447], [948, 456], [908, 515], [957, 563], [880, 565], [840, 600], [805, 548], [733, 520], [795, 470]]}},
    "g_clock": {"o": {"t": "ell", "c": [970, 423], "r": [214, 208]}},
    "g_ladoo": {"o": {"t": "ell", "c": [718, 725], "r": [107, 106]}},
    "a_book": {"o": {"t": "poly", "p": [[855, 421], [1138, 419], [1142, 626], [856, 630]]}},
    "q_dice": {"o": {"t": "poly", "p": [[314, 350], [550, 346], [553, 562], [318, 568]]}},
    "q_brick": {"o": {"t": "poly", "p": [[683, 402], [856, 399], [858, 476], [684, 478]]}},
    "game2": {"cam": [[0.5, 0.49, 0.70], [0.5, 0.49, 0.73]]},
    "game2_0": {"o": {"t": "star", "c": [836, 690], "R": 104, "k": 0.5, "a": 1.5708, "n": 6}, "lab": [836, 860]},
    "game2_1": {"o": {"t": "ell", "c": [702, 404], "r": [82, 99]}},
    "game2_2": {"o": {"t": "ell", "c": [1395, 383], "r": [66, 68]}},
    "d_sign": {"o": {"t": "poly", "p": [[444, 732], [598, 890], [442, 1034], [294, 876]]}},
    "c_chess": {"o": {"t": "poly", "p": [[102, 140], [1178, 130], [1180, 1190], [112, 1196]]}},
    "c_ludo": {"o": {"t": "poly", "p": [[39, 39], [931, 39], [931, 926], [39, 926]]}},
    "a_door": {"o": {"t": "poly", "p": [[316, 718], [966, 718], [966, 1960], [316, 1960]]}},
    "t_sign": {"o": {"t": "poly", "p": [[900, 70], [998, 240], [804, 240]]}},
    "q_tri": {"o": {"t": "poly", "p": [[637, 412], [792, 428], [690, 668]]}},
    "a_phone": {"o": {"t": "poly", "p": [[521, 180], [756, 180], [756, 664], [521, 664]]}},
    "o_egg": {"o": {"t": "ell", "c": [661, 470], "r": [561, 404]}},
    "o_mirror": {"o": {"t": "ell", "c": [693, 652], "r": [403, 620]}},
    "s_starfish": {"o": {"t": "poly", "p": [[667, 170], [722, 338], [962, 345], [768, 445], [868, 615], [662, 512],
                                           [455, 628], [548, 440], [352, 318], [600, 338]]}},
    "h_peepal": {"o": {"t": "curve", "p": [[365, 640], [290, 622], [232, 562], [206, 478], [216, 410], [262, 360],
                                            [335, 316], [432, 272], [525, 248], [625, 236], [730, 230], [842, 200],
                                            [800, 288], [822, 352], [828, 422], [814, 486], [790, 562], [758, 640],
                                            [716, 702], [656, 760], [578, 800], [498, 810], [428, 790], [372, 742],
                                            [352, 690]]}},
    "h_betel": {"o": {"t": "curve", "p": [[655, 410], [648, 352], [690, 296], [760, 272], [830, 288], [895, 330],
                                           [940, 395], [960, 480], [972, 580], [990, 690], [1020, 785], [900, 770],
                                           [780, 735], [670, 690], [580, 630], [525, 560], [522, 480], [560, 425],
                                           [612, 402]]}},
    "h_balloon": {"o": {"t": "heart", "c": [633, 508], "w": 600, "h": 500, "a": 0.08}},
    "q_wheel": {"o": {"t": "ell", "c": [556, 368], "r": [350, 372]}},
    "c_window": {"o": {"t": "poly", "p": [[383, 246], [943, 214], [946, 768], [382, 745]]}},
    "t_baaja": {"o": {"t": "poly", "p": [[415, 290], [985, 995], [72, 995]]}},
}
# OUTLINES-END


def _ol(k):
    return dict(OUTLINES.get(k, {}))     # no "cam": the JS frames the outline itself


CHAPTERS = {"hook": "Intro", "gol_q": "Gol aur chaukor", "tikona_q": "Tikona aur aayat", "game1": "Dhoondo aur bolo 1",
            "r2": "Andaakaar aur taara", "dil_q": "Dil aur heera", "game2": "Dhoondo aur bolo 2",
            "quiz": "Pehchano quiz", "yaad": "Yaad rakho", "end": "End card"}


def _sinfo(k):
    c = ST[k]
    return [k, c["kind"], *c["name"], c["col"]]


def _build_scenes():
    shapes = [_sinfo(k) for k in SK]
    pick = {"gol": "g_roti", "chaukor": "c_ludo", "tikona": "t_samosa", "aayat": "a_book", "andaakaar": "o_egg",
            "taara": "s_starfish", "dil": "h_balloon", "heera": "d_kite"}
    sc = {"hook": {"tiles": [[p, ST[k]["kind"], ST[k]["col"], _ol(p)] for k, p in
                             (("gol", "g_roti"), ("tikona", "t_samosa"), ("chaukor", "c_ludo"), ("heera", "d_kite"))]},
          "title": {"shapes": shapes},
          "r2": {"shapes": [_sinfo(k) for k in ROUND2]},
          "quiz": {"shapes": [_sinfo(q[1]) for q in QUIZ]},
          "yaad": {"cells": [[*_sinfo(k), pick[k], _ol(pick[k])] for k in SK]},
          "end": {"shapes": shapes}}
    prev = None
    for n, c in enumerate(SHAPES):
        k = c["key"]
        assert c["style"] != prev, f"two {c['style']} reveals in a row at {k}"
        prev = c["style"]
        base = {"n": n, "key": k, "kind": c["kind"], "name": list(c["name"]), "col": c["col"], "round": 1 if n < 4 else 2}
        sc[f"{k}_q"] = dict(base, draw=c["draw"])
        sc[f"{k}_r"] = dict(base, style=c["style"], chip=c["chip"], cut="hard")
        sc[f"{k}_d"] = dict(base, objs=[[p, dev, rom, _ol(p)] for p, dev, rom, _l in c["objs"]])
    for s, ph, _intro, finds in GAMES:
        sc[s] = {"photo": ph, "ol": _ol(ph), "finds": [[*_sinfo(k), lab, _ol(f"{ph}_{j}")] for j, (k, _a, _b, lab) in
                                                       enumerate(finds)]}
    for qn, (q, k, ph, _q, _a, ch) in enumerate(QUIZ, 1):
        assert k in ch
        sc[q] = {"qn": qn, "photo": ph, "ol": _ol(ph), "shape": _sinfo(k), "choices": [_sinfo(x) for x in ch]}
    for s, v in sc.items():
        v["brand"] = False
        if s in CHAPTERS:
            v["chapter"] = CHAPTERS[s]
    return sc


SCENES = _build_scenes()

# photos (Wikimedia Commons; licences checked with the Commons API): the files live in assets/shapes/ (not in git).
# Only public domain, CC0 and CC BY. Credits: episodes/shapes_credits.txt.
# ASSETS-BEGIN
ASSETS = {
    'a_book': ('File:A pile of books (29767858348).jpg', 'CC0', 'freestocks.org'),
    'a_door': ('File:WLA haa Carved Wooden Doors South India ca 18th century.jpg', 'CC0', 'Hiart'),
    'a_phone': ('File:Smartphone in Hand (Unsplash).jpg', 'CC0', 'NeONBRAND'),
    'c_chess': ('File:Chess and backgammon board MET LC-48 174 41-001.jpg', 'CC0', 'The Metropolitan Museum of Art'),
    'c_ludo': ('File:Bodleian Libraries, Ludo & royal ludo.jpg', 'Public domain', 'Bodleian Libraries, University of Oxford'),
    'c_window': ('File:Window in fishing hut in Rixö boat club.jpg', 'CC0', 'W.carter'),
    'd_katli': ('File:Kaju katli, photographed in West Bengal, India, February 10, 2024.jpg', 'CC0', 'Billjones94'),
    'd_kite': ('File:Cometa Azul (64609493).jpeg', 'CC BY 3.0', 'Ernesto Zelaya'),
    'd_sign': ('File:Sign-1170270, Killarney, Co. Kerry, Ireland.jpg', 'CC BY 4.0', 'Mucklagh'),
    'g_clock': ('File:It is Time for Music (42417490285).jpg', 'CC BY 2.0', 'Dejan Krsmanovic'),
    'g_ladoo': ('File:Ladoo Mithai Indian Sweets October 2013.jpg', 'CC BY 2.0', 'SharonaGott'),
    'g_roti': ('File:Chapati2.JPG', 'Public domain', 'Randhirreddy'),
    'game1': ('File:Toy Blocks (50995087111).jpg', 'CC BY 2.0', 'ajay_suresh'),
    'game2': ('File:Vanocni cukrovi 3.JPG', 'Public domain', 'Rémi Diligent'),
    'h_balloon': ('File:All That Jazz (53529016863).jpg', 'CC0', 'Pete from Liverpool'),
    'h_betel': ('File:Betel 20020400 3.jpg', 'CC BY 3.0', 'Biswarup Ganguly'),
    'h_peepal': ('File:Ficus religiosa Leaf - Kolkata 2011-10-20 5913.JPG', 'CC BY 3.0', 'Biswarup Ganguly'),
    'o_egg': ('File:Egg on white background.jpg', 'Public domain', 'Paolo Neo'),
    'o_grape': ('File:Green grape fruit.jpg', 'Public domain', 'Paolo Neo'),
    'o_mirror': ("File:Arnaud's restaurant, New Orleans, interior November 2013 - Mirror.jpg", 'CC BY 2.0', 'rulenumberone2'),
    'q_brick': ('File:Brick-wall-260030.jpg', 'CC0', 'PublicDomainPictures'),
    'q_dice': ('File:Dés 421.jpg', 'CC0', 'PtanK94'),
    'q_heart': ('File:Mandarinas corazón (24660243050).jpg', 'CC BY 2.0', 'Mumumío'),
    'q_tri': ('File:Bunting flags (Unsplash).jpg', 'CC0', 'Chris Lawton'),
    'q_wheel': ('File:Chariot Wheel Konark Sun Temple.JPG', 'CC BY 3.0', 'Alokprasad84'),
    's_fruit': ('File:Carambolas765pt.jpg', 'CC0', 'K-MUS'),
    's_lantern': ('File:CHRISTMAS STAR OF BETHLEHEM IN MUMBAI..jpg', 'Public domain', 'Rudolph.A.furtado'),
    's_starfish': ('File:Starfish in hand (Unsplash).jpg', 'CC0', 'Hoang Minh'),
    't_baaja': ('File:Triangle hg.jpg', 'CC BY 3.0', 'Hannes Grobe'),
    't_samosa': ('File:Samosa fried.JPG', 'Public domain', 'Miansari66'),
    't_sign': ('File:Beware of the squirrel no flash.jpg', 'CC0', 'Arp'),
}
# ASSETS-END
CLIP_CREDITS = []
SOUND_CREDITS = []


# ---------------------------------------------------------------- music: an original bed (not the engine's)
SR_M = 44100
_CACHE = {}


def _hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def _marimba(f, dur=0.9):
    """a wooden bar: a warm fundamental, the bar's 4th partial (x3.93) dying fast, a soft mallet knock"""
    key = ("m", round(f, 2))
    if key not in _CACHE:
        t = np.arange(int(dur * SR_M)) / SR_M
        x = (np.sin(2 * np.pi * f * t) * np.exp(-t / 0.32) + 0.35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t / 0.05)
             + 0.12 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t / 0.012))
        _CACHE[key] = x * np.minimum(1, t / 0.002)
    return _CACHE[key]


def _bell(f, dur=1.4):
    """a small soft bell (for sparkles and names): two near-harmonic partials, a slow decay"""
    key = ("b", round(f, 2))
    if key not in _CACHE:
        t = np.arange(int(dur * SR_M)) / SR_M
        x = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.6) + 0.3 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t / 0.25)
        _CACHE[key] = x * np.minimum(1, t / 0.003)
    return _CACHE[key]


def _bass(f, dur=0.42):
    """a round plucked bass: a sine with a quick pitch settle and a soft second harmonic"""
    key = ("ba", round(f, 2))
    if key not in _CACHE:
        t = np.arange(int(dur * SR_M)) / SR_M
        ff = f * (1 + 0.04 * np.exp(-t / 0.02))
        ph = 2 * np.pi * np.cumsum(ff) / SR_M
        x = (np.sin(ph) + 0.25 * np.sin(2 * ph)) * np.exp(-t / 0.18)
        _CACHE[key] = x * np.minimum(1, t / 0.004)
    return _CACHE[key]


def _keys(f, dur=0.7):
    """a soft electric-piano chord tone (sine with a gentle bell and tremolo)"""
    key = ("k", round(f, 2))
    if key not in _CACHE:
        t = np.arange(int(dur * SR_M)) / SR_M
        x = (np.sin(2 * np.pi * f * t) + 0.2 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t / 0.1)) * np.exp(-t / 0.4)
        x *= 1 + 0.15 * np.sin(2 * np.pi * 5.5 * t)
        _CACHE[key] = x * np.minimum(1, t / 0.01)
    return _CACHE[key]


def _perc(kind):
    """'k' a soft kick, 'sh' a shaker grain, 'cl' a light clap"""
    if ("p", kind) in _CACHE:
        return _CACHE[("p", kind)]
    import music as M
    if kind == "k":
        t = np.arange(int(0.3 * SR_M)) / SR_M
        f = 60 + 90 * np.exp(-t / 0.03)
        x = np.sin(2 * np.pi * np.cumsum(f) / SR_M) * np.exp(-t / 0.12)
    elif kind == "sh":
        nz = M.band_noise(0.08, 5000, 11000, 31)
        t = np.arange(len(nz)) / SR_M
        x = nz * np.exp(-t / 0.02) * np.minimum(1, t / 0.006)
    else:
        nz = M.band_noise(0.2, 900, 5000, 47)
        t = np.arange(len(nz)) / SR_M
        env = np.exp(-t / 0.05) * (1 + 0.6 * np.exp(-((t - 0.012) / 0.003) ** 2) + 0.4 * np.exp(-((t - 0.024) / 0.003) ** 2))
        x = nz * env
    _CACHE[("p", kind)] = x * np.minimum(1, np.arange(len(x)) / SR_M / 0.002)
    return _CACHE[("p", kind)]


def music_for(total, tl, hits=()):
    """Cheerful original bed in F major at 108 bpm: a plucked bass on 1 and 3 (with a pickup), soft keys chords on the
    beats, a shaker on the eighths, a soft kick and a light clap on 2 and 4, and a marimba tune built from two-bar
    call-and-answer phrases made with a seeded random walk on the F major pentatonic (so it is no known melody, and not
    any shapes song). Chords F C Dm Bb, in the games and quiz Dm Bb F C. Each chapter gets its own tune (a new seed)
    and starts with a little bell sparkle."""
    if tl.get("slug") not in (None, SLUG):
        return _ENGINE_MUSIC(total, tl, hits)
    import music as M
    SR, beat = SR_M, 60 / 108
    bar = 4 * beat
    n = int((total + 3) * SR)
    out = np.zeros((n, 2))
    PROG = [[(41, [65, 69, 72]), (36, [64, 67, 72]), (38, [62, 65, 69]), (34, [62, 65, 70])],     # F C Dm Bb
            [(38, [62, 65, 69]), (34, [62, 65, 70]), (41, [65, 69, 72]), (36, [64, 67, 72])]]     # Dm Bb F C
    penta = [72, 74, 77, 79, 81, 84, 86, 89]          # C D F G A (F major pentatonic), C5..F6
    chs = tl.get("chapters", [{"t0": 0.0, "title": "Intro"}])
    starts = [c["t0"] for c in chs]
    game = {k for k, c in enumerate(chs) if "dhoondo" in c["title"].lower() or "quiz" in c["title"].lower()}
    tune = {}
    for b in range(int(total / bar) + 2):
        t0 = b * bar
        if t0 > total:
            break
        sec = max([k for k, s in enumerate(starts) if s <= t0 + 0.01] or [0])
        root, notes = PROG[1 if sec in game else 0][b % 4]
        fin = min(1.0, (b + 1) / 2)
        for k, iv in ((0, 0), (2, 7), (3.5, 12)):          # bass: root, fifth, a pickup octave
            M.put(out, _bass(_hz(root + iv)) * 0.16 * fin, t0 + k * beat, pan=-0.05)
        for k in (0, 2):
            M.put(out, _perc("k") * 0.12 * fin, t0 + k * beat)
        for k in (1, 3):
            M.put(out, _perc("cl") * 0.045 * fin, t0 + k * beat, pan=0.25)
        for e in range(8):
            M.put(out, _perc("sh") * (0.05 if e % 2 else 0.03) * fin, t0 + e * beat / 2, pan=0.45)
        if b >= 1:                                         # keys chord on every beat, a little lighter on 2 and 4
            for e in range(4):
                for j, m in enumerate(notes):
                    M.put(out, _keys(_hz(m)) * (0.024 if e % 2 == 0 else 0.016) * fin, t0 + e * beat + j * 0.004,
                          pan=-0.3 + 0.12 * j)
        if b >= 2:                                         # the marimba tune: a two-bar call, a two-bar answer
            ph = (sec, (b // 4) % 2)
            if ph not in tune:
                R = np.random.default_rng(5521 + 53 * sec + 7 * ph[1])
                i, call = int(R.integers(1, 5)), []
                for s in range(16):
                    if R.random() < (0.62 if s % 2 == 0 else 0.3):
                        i = int(np.clip(i + R.choice([-2, -1, 1, 1, 2, 0]), 0, len(penta) - 1))
                        call.append((s, penta[i]))
                ans = [(s, penta[int(np.clip(penta.index(m) + (-1 if s < 10 else 1), 0, len(penta) - 1))]) for s, m in call]
                if ans:
                    ans[-1] = (ans[-1][0], penta[2] if (b // 2) % 2 else penta[5])     # answers land on F
                tune[ph] = (call, ans)
            call, ans = tune[ph]
            seq = call if (b // 2) % 2 == 0 else ans
            off = 8 * (b % 2)
            for s, m in seq:
                if off <= s < off + 8:
                    e = s - off
                    M.put(out, _marimba(_hz(m)) * 0.06, t0 + e * beat / 2, pan=0.3 - 0.6 * ((s % 4) / 3))
    for s in starts[1:]:                                   # a sparkle into each chapter
        for j, m in enumerate([84, 89, 93, 96]):
            M.put(out, _bell(_hz(m)) * 0.035, s - 0.35 + j * 0.07, pan=-0.5 + 0.3 * j)
    tt = np.arange(n) / SR
    out *= (np.clip(tt / 1.0, 0, 1) * np.clip((total + 0.3 - tt) / 2.5, 0, 1))[:, None]
    return out[: int(total * SR)]


_ENGINE_MUSIC = _LF.music
_LF.music = music_for       # build.py imports longform after this episode: it gets this bed


# ---------------------------------------------------------------- sound effects
def _bloop(g=0.1, up=True):
    """a soft rising (or falling) bloop"""
    t = np.arange(int(0.18 * SR_M)) / SR_M
    f = 300 + 800 * (t / 0.18) ** 0.8 if up else 1000 - 650 * (t / 0.18) ** 0.8
    return np.sin(2 * np.pi * np.cumsum(f) / SR_M) * np.exp(-t / 0.07) * np.minimum(1, t / 0.004) * g


def _marker(dur=0.8, g=0.05, seed=5):
    """a felt marker drawing: soft band noise with a slow wobble"""
    import music as M
    nz = M.band_noise(dur, 1500, 5000, seed)
    t = np.arange(len(nz)) / SR_M
    return nz * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.6 * (0.7 + 0.3 * np.sin(2 * np.pi * 9 * t)) * g


def _thump(g=0.2):
    t = np.arange(int(0.25 * SR_M)) / SR_M
    f = 70 + 120 * np.exp(-t / 0.02)
    return np.sin(2 * np.pi * np.cumsum(f) / SR_M) * np.exp(-t / 0.08) * g


def _note(i):
    """the i-th note going up the F major pentatonic from F5"""
    pen = [77, 79, 81, 84, 86]
    return pen[i % 5] + 12 * (i // 5)


def sfx(put, tl, kw, M):
    sc, L = tl["scenes"], tl["lines"]
    bell = lambda m, g=0.07, t=0.0, pan=0.0: put(_bell(_hz(m)) * g, t, pan=pan)

    def ls(scene, n):                                       # start of a scene's n-th line (1-based)
        return L[sc[scene]["line"] + n - 1]["s"]
    h0 = sc["hook"]["t0"]
    put(M.pop(0.14), h0 + 0.35)
    for j, w in enumerate(("roti", "samosa")):
        put(_marker(0.6, 0.05, 3 + j), kw(tl, "hook", w) - 0.1, pan=-0.3 + 0.6 * j)
        put(_bloop(0.09), kw(tl, "hook", w) + 0.5, pan=-0.3 + 0.6 * j)
    put(_marker(0.6, 0.05, 7), ls("hook", 2) + 0.1, pan=-0.3)
    put(_marker(0.6, 0.05, 8), ls("hook", 2) + 0.9, pan=0.3)
    put(_bloop(0.1), kw(tl, "hook", "quiz") - 0.15, pan=0.1)
    t1 = sc["title"]["t0"]
    put(M.pop(0.14), t1 + 0.15)
    for i in range(8):
        bell(_note(i), 0.04, t1 + 0.6 + i * 0.07, pan=-0.6 + 0.17 * i)
    r2 = sc["r2"]["t0"]
    put(M.whoosh(0.1), r2 + 0.05)
    for i in range(4):
        put(M.pop(0.1), r2 + 0.6 + i * 0.15, pan=-0.45 + 0.3 * i)
    for n, c in enumerate(SHAPES):
        k = c["key"]
        q0, r0, d0 = sc[f"{k}_q"]["t0"], sc[f"{k}_r"]["t0"], sc[f"{k}_d"]["t0"]
        if c["draw"] == "dots":                            # curiosity: the corners pop, then the pen joins them
            for i in range({"square": 4, "rect": 4, "diamond": 4, "star": 10}.get(c["kind"], 3)):
                put(M.pop(0.07), q0 + 0.5 + i * 0.12, pan=-0.4 + 0.08 * i)
            put(_marker(1.2, 0.045, 11 + n), q0 + 1.2)
        else:
            put(_marker(1.6, 0.05, 11 + n), q0 + 0.5)
        rv = r0                                            # 3-2-1, then the reveal
        for i in range(3):
            put(M.click(0.26 if i % 2 == 0 else 0.2), rv - 3 + i, pan=0.3 * (-1) ** i)
        st = c["style"]
        if st == "stamp":
            put(_thump(0.24), r0 + 0.28)
        elif st == "spin":
            put(M.whoosh(0.13), r0 + 0.0)
        elif st == "fill":
            put(_bloop(0.1), r0 + 0.05)
            put(_bloop(0.08), r0 + 0.25)
        else:
            for i in range(4):
                put(M.click(0.14), r0 + 0.06 + i * 0.09, pan=-0.45 + 0.3 * i)
        for j, m in enumerate([84, 89, 93]):
            bell(m, 0.05, r0 + 0.45 + j * 0.06, pan=0.2 * j - 0.2)
        put(_bloop(0.09), kw(tl, f"{k}_r", c["name"][1].lower()) - 0.2, pan=0.4)       # the name lands
        put(M.pop(0.1), kw(tl, f"{k}_r", c["name"][2].lower()) - 0.15, pan=0.5)
        l2 = ls(f"{k}_r", 2)
        put(M.ding(0.06), l2 - 0.1, pan=-0.3)
        if c["kind"] == "star":                            # counting the five points
            for i, w in enumerate(("ek", "do", "teen", "chaar", "paanch")):
                bell(_note(i + 2), 0.06, kw(tl, f"{k}_r", w, 1 if w == "paanch" else 0) - 0.05, pan=-0.4 + 0.2 * i)
        put(M.whoosh(0.08), d0 + 0.05)
        for j in range(3):                                 # each photo: the marker trace, a pop as it is collected
            a = ls(f"{k}_d", j + 1)
            put(_marker(1.0, 0.05, 31 + 3 * n + j), a + 0.1, pan=-0.2)
            put(_bloop(0.08), a + 1.2, pan=0.4)
            bell(_note(j + 3), 0.05, a + 1.25, pan=0.5)
    for s, _ph, _i, _f in GAMES:                           # games: a pop for each ask, a tick-tock, then the find
        put(M.pop(0.14), sc[s]["t0"] + 0.15)
        for j in range(3):
            ask, ans = ls(s, 2 + 2 * j), ls(s, 3 + 2 * j)
            put(M.pop(0.1), ask - 0.1, pan=0.3)
            for i in range(2):
                put(M.click(0.22 if i % 2 == 0 else 0.17), ans - 2 + i, pan=0.3 * (-1) ** i)
            put(M.ding(0.13), ans - 0.05)
            put(_marker(0.9, 0.05, 61 + j), ans + 0.0)
    for i in range(5):
        put(M.pop(0.1), sc["quiz"]["t0"] + 0.6 + i * 0.13, pan=-0.4 + 0.2 * i)
    for q, *_ in QUIZ:                                     # quiz: tick-tock 3-2-1, then a ding and the trace
        rv = ls(q, 2) - 0.05
        put(M.pop(0.12), sc[q]["t0"] + 0.35)
        for i in range(3):
            put(M.click(0.28 if i % 2 == 0 else 0.21), rv - 3 + i, pan=0.3 * (-1) ** i)
        put(M.ding(0.15), rv)
        put(_marker(0.9, 0.05, 71), rv + 0.1)
        put(_bloop(0.1), rv + 1.0, pan=0.5)
    for i, c in enumerate(SHAPES):                         # yaad rakho: a rising note as each shape lights
        bell(_note(i), 0.08, kw(tl, "yaad", c["name"][1].lower()) - 0.1, pan=-0.6 + 0.17 * i)
    lk, sb = kw(tl, "end", "like") - 0.2, kw(tl, "end", "subscribe") - 0.25
    put(M.pop(0.15), lk)
    put(M.click(0.4), lk + 0.75)
    put(M.pop(0.15), sb)
    put(M.click(0.4), sb + 0.7)
