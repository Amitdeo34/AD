"""Long video (16:9): "Rangon ke naam" — colour names in Hindi and English for toddlers and LKG kids (2-6) and their
parents. Made for kids. Realistic look: real Wikimedia Commons photos (and short real clips) with gentle camera moves;
the colour names are clean bold words in bright colours with a paint-chip swatch on a soft light background.
No cartoons, no drawn faces, no identifiable people.

FORMAT = "long" (1920x1080, 30 fps), built like episodes/hindi_rhymes_lkg.py; every scene is drawn by hand in
episodes/colours.js. Devanagari text uses Baloo 2 ExtraBold (SIL OFL 1.1), loaded by the .js from assets/hindi_swar/fonts/.

Flow:
  Hook: a burst of real colourful things (gulal powder, a fruit stall, kites, bangles) and the quiz promise.
  Title: "Rangon ke naam", the ten swatches.
  Ten colours (laal, peela, hara, neela, naarangi, gulaabi, baingani, bhoora, kaala, safed), each:
    a curiosity beat (a tight, blurred or covered close-up of a real thing, "iska rang kya hai?"; five reveal styles,
    never the same twice in a row), the reveal (the colour name big in Devanagari, Roman and English with a swatch),
    two more real things in that colour (Hindi name and English word), and on four colours a short "dhoondho" moment.
  Indradhanush ke saat rang: a real rainbow photo, the seven bands named.
  Pehchano quiz: five new real photos, "ye kis rang ka hai?", a 3-2-1 countdown, the answer.
  Yaad rakho: the grid of all ten colours, each lit as it is said.
  End card: LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell: made for kids).
Music: an original numpy bed made here (music_for below), not any known tune.
"""
import hashlib
import os

import numpy as np

import longform as _LF          # the episode replaces the engine's music bed with its own (see music_for below)

TITLE = "Rangon ke naam: colours in Hindi and English"
OUT_NAME = "rangon_ke_naam_colours_hindi_english.mp4"
SLUG = "colours"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # no bell anywhere, no "comment karo"

_HERE = os.path.dirname(os.path.abspath(__file__))
_ROOT = os.path.dirname(_HERE)

# ---------------------------------------------------------------- the ten colours
# key, (Devanagari, Roman, English), swatch colour, ink for words on the swatch, reveal style,
# curiosity line (caption, voice), reveal line (caption, voice), things line (caption, voice),
# things [(photo key, Devanagari, Roman, English, caption word cue)], dhoondho (caption, voice, after caption, after voice)
COLOURS = [
    {"key": "laal", "name": ("लाल", "Laal", "Red"), "col": "#E8232F", "style": "blur",
     "q": ("Dhyaan se dekho! Ye kaun si cheez hai? Iska rang kya hai?", "ध्यान से देखो! ये कौन सी चीज है? इसका रंग क्या है?"),
     "rev": ("Tamatar! Tamatar ka rang hai, laal! Laal, matlab red!", "टमाटर! टमाटर का रंग है, लाल! लाल, मतलब रेड!"),
     "hero": ("टमाटर", "Tamatar", "Tomato"),
     "th": ("Dekho, laal seb, apple! Aur laal mirchi, chilli!", "देखो, लाल सेब, एप्पल! और लाल मिर्ची, चिली!"),
     "things": [("laal_seb", "सेब", "Seb", "Apple", "seb"), ("laal_mirchi", "मिर्ची", "Mirchi", "Chilli", "mirchi")],
     "find": ("Chalo, apne ghar mein kuch laal dhoondho!", "चलो, अपने घर में कुछ लाल ढूंढो!",
              "Mil gaya kya? Shabaash!", "मिल गया क्या? शाबाश!")},
    {"key": "peela", "name": ("पीला", "Peela", "Yellow"), "col": "#FFC400", "style": "tiles",
     "q": ("Agli cheez! Ye lamba lamba kya hai? Iska rang batao!", "अगली चीज! ये लंबा लंबा क्या है? इसका रंग बताओ!"),
     "rev": ("Kela! Kele ka rang hai, peela! Peela, matlab yellow!", "केला! केले का रंग है, पीला! पीला, मतलब येलो!"),
     "hero": ("केला", "Kela", "Banana"),
     "th": ("Dekho, peela soorajmukhi, sunflower! Aur peela aam, mango!", "देखो, पीला सूरजमुखी, सनफ्लावर! और पीला आम, मैंगो!"),
     "things": [("peela_sooraj", "सूरजमुखी", "Soorajmukhi", "Sunflower", "soorajmukhi"), ("peela_aam", "आम", "Aam", "Mango", "aam")],
     "find": None},
    {"key": "hara", "name": ("हरा", "Hara", "Green"), "col": "#22A845", "style": "keyhole",
     "q": ("Dekho dekho! Ped par kaun baitha hai? Iska rang kya hai?", "देखो देखो! पेड़ पर कौन बैठा है? इसका रंग क्या है?"),
     "rev": ("Tota! Tote ka rang hai, hara! Hara, matlab green!", "तोता! तोते का रंग है, हरा! हरा, मतलब ग्रीन!"),
     "hero": ("तोता", "Tota", "Parrot"),
     "th": ("Dekho, hara patta, leaf! Aur hari matar, peas!", "देखो, हरा पत्ता, लीफ! और हरी मटर, पीज!"),
     "things": [("hara_patta", "पत्ता", "Patta", "Leaf", "patta"), ("hara_matar", "मटर", "Matar", "Peas", "matar")],
     "find": ("Chalo, ghar mein koi hari cheez dhoondho!", "चलो, घर में कोई हरी चीज ढूंढो!",
              "Hari cheez mili? Bahut badhiya!", "हरी चीज मिली? बहुत बढ़िया!")},
    {"key": "neela", "name": ("नीला", "Neela", "Blue"), "col": "#1E6FE8", "style": "flip",
     "q": ("Upar dekho! Ye kya hai? Iska rang kya hai?", "ऊपर देखो! ये क्या है? इसका रंग क्या है?"),
     "rev": ("Aasmaan! Aasmaan ka rang hai, neela! Neela, matlab blue!", "आसमान! आसमान का रंग है, नीला! नीला, मतलब ब्लू!"),
     "hero": ("आसमान", "Aasmaan", "Sky"),
     "th": ("Dekho, neela samundar, sea! Aur neela gubbaara, balloon!", "देखो, नीला समुंदर, सी! और नीला गुब्बारा, बलून!"),
     "things": [("neela_samundar", "समुंदर", "Samundar", "Sea", "samundar"), ("neela_gubbaara", "गुब्बारा", "Gubbaara", "Balloon", "gubbaara")],
     "find": ("Chalo, ghar mein kuch neela dhoondho!", "चलो, घर में कुछ नीला ढूंढो!",
              "Neeli cheez mili? Shabaash!", "नीली चीज मिली? शाबाश!")},
    {"key": "naarangi", "name": ("नारंगी", "Naarangi", "Orange"), "col": "#FF7A00", "style": "splash",
     "q": ("Gol gol phal! Ye kaun sa phal hai? Iska rang batao!", "गोल गोल फल! ये कौन सा फल है? इसका रंग बताओ!"),
     "rev": ("Santra! Santre ka rang hai, naarangi! Naarangi, matlab orange!", "संतरा! संतरे का रंग है, नारंगी! नारंगी, मतलब ऑरेंज!"),
     "hero": ("संतरा", "Santra", "Orange"),
     "th": ("Dekho, naarangi gaajar, carrot! Aur naarangi genda, marigold!", "देखो, नारंगी गाजर, कैरट! और नारंगी गेंदा, मैरीगोल्ड!"),
     "things": [("naarangi_gaajar", "गाजर", "Gaajar", "Carrot", "gaajar"), ("naarangi_genda", "गेंदा", "Genda", "Marigold", "genda")],
     "find": None},
    {"key": "gulaabi", "name": ("गुलाबी", "Gulaabi", "Pink"), "col": "#FF3FA4", "style": "blur",
     "q": ("Khushboo wala phool! Ye kaun sa phool hai? Iska rang kya hai?", "खुशबू वाला फूल! ये कौन सा फूल है? इसका रंग क्या है?"),
     "rev": ("Gulaab! Gulaab ka rang hai, gulaabi! Gulaabi, matlab pink!", "गुलाब! गुलाब का रंग है, गुलाबी! गुलाबी, मतलब पिंक!"),
     "hero": ("गुलाब", "Gulaab", "Rose"),
     "th": ("Dekho, gulaabi kamal, lotus! Aur gulaabi cotton candy!", "देखो, गुलाबी कमल, लोटस! और गुलाबी कॉटन कैंडी!"),
     "things": [("gulaabi_kamal", "कमल", "Kamal", "Lotus", "kamal"), ("gulaabi_candy", "कॉटन कैंडी", "Cotton candy", "Candy floss", "cotton")],
     "find": None},
    {"key": "baingani", "name": ("बैंगनी", "Baingani", "Purple"), "col": "#8A2BE2", "style": "tiles",
     "q": ("Sabzi wali paheli! Ye kaun si sabzi hai? Iska rang batao!", "सब्जी वाली पहेली! ये कौन सी सब्जी है? इसका रंग बताओ!"),
     "rev": ("Baingan! Baingan ka rang hai, baingani! Baingani, matlab purple!", "बैंगन! बैंगन का रंग है, बैंगनी! बैंगनी, मतलब पर्पल!"),
     "hero": ("बैंगन", "Baingan", "Brinjal"),
     "th": ("Dekho, baingani angoor, grapes! Aur baingani jamun, java plum!", "देखो, बैंगनी अंगूर, ग्रेप्स! और बैंगनी जामुन, जावा प्लम!"),
     "things": [("baingani_angoor", "अंगूर", "Angoor", "Grapes", "angoor"), ("baingani_jamun", "जामुन", "Jamun", "Java plum", "jamun")],
     "find": None},
    {"key": "bhoora", "name": ("भूरा", "Bhoora", "Brown"), "col": "#8B5A2B", "style": "keyhole",
     "q": ("Baahar se sakht, andar paani! Ye kya hai? Iska rang batao!", "बाहर से सख्त, अंदर पानी! ये क्या है? इसका रंग बताओ!"),
     "rev": ("Nariyal! Nariyal ka rang hai, bhoora! Bhoora, matlab brown!", "नारियल! नारियल का रंग है, भूरा! भूरा, मतलब ब्राउन!"),
     "hero": ("नारियल", "Nariyal", "Coconut"),
     "th": ("Dekho, bhoori mitti, soil! Aur bhoore aloo, potato!", "देखो, भूरी मिट्टी, सॉइल! और भूरे आलू, पोटैटो!"),
     "things": [("bhoora_mitti", "मिट्टी", "Mitti", "Soil", "mitti"), ("bhoora_aloo", "आलू", "Aloo", "Potato", "aloo")],
     "find": None},
    {"key": "kaala", "name": ("काला", "Kaala", "Black"), "col": "#1A1A1A", "style": "flip",
     "q": ("Kaanv kaanv kaun bolta hai? Iska rang kya hai?", "काँव काँव कौन बोलता है? इसका रंग क्या है?"),
     "rev": ("Kauva! Kauve ka rang hai, kaala! Kaala, matlab black!", "कौवा! कौवे का रंग है, काला! काला, मतलब ब्लैक!"),
     "hero": ("कौवा", "Kauva", "Crow"),
     "th": ("Dekho, kaali bhains, buffalo! Aur kaala koyla, coal!", "देखो, काली भैंस, बफैलो! और काला कोयला, कोल!"),
     "things": [("kaala_bhains", "भैंस", "Bhains", "Buffalo", "bhains"), ("kaala_koyla", "कोयला", "Koyla", "Coal", "koyla")],
     "find": None},
    {"key": "safed", "name": ("सफेद", "Safed", "White"), "col": "#FFFFFF", "style": "splash",
     "q": ("Lambi taangon wala pakshi! Ye kaun hai? Iska rang kya hai?", "लंबी टांगों वाला पक्षी! ये कौन है? इसका रंग क्या है?"),
     "rev": ("Bagula! Bagule ka rang hai, safed! Safed, matlab white!", "बगुला! बगुले का रंग है, सफेद! सफेद, मतलब व्हाइट!"),
     "hero": ("बगुला", "Bagula", "Egret"),
     "th": ("Dekho, safed doodh, milk! Aur safed barf, snow!", "देखो, सफेद दूध, मिल्क! और सफेद बर्फ, स्नो!"),
     "things": [("safed_doodh", "दूध", "Doodh", "Milk", "doodh"), ("safed_barf", "बर्फ", "Barf", "Snow", "barf")],
     "find": ("Chalo, ghar mein koi safed cheez dhoondho!", "चलो, घर में कोई सफेद चीज ढूंढो!",
              "Safed cheez mili? Bahut badhiya!", "सफेद चीज मिली? बहुत बढ़िया!")},
]
CK = [c["key"] for c in COLOURS]
CO = {c["key"]: c for c in COLOURS}

# the rainbow, outside band first (the usual Hindi order: lal, naarangi, peela, hara, neela, jamuni, baingani)
RAINBOW = [("लाल", "Laal", "Red", "#E8232F"), ("नारंगी", "Naarangi", "Orange", "#FF7A00"), ("पीला", "Peela", "Yellow", "#FFD000"),
           ("हरा", "Hara", "Green", "#22A845"), ("नीला", "Neela", "Blue", "#1E6FE8"), ("जामुनी", "Jamuni", "Indigo", "#3F2B96"),
           ("बैंगनी", "Baingani", "Violet", "#8A2BE2")]

# Pehchano quiz: scene, colour key, photo, question (caption, voice), answer (caption, voice), thing (Dev, Roman, English)
QUIZ = [
    ("q1", "peela", "q_chooza", ("Sawaal number ek! Ye kis rang ka hai?", "सवाल नंबर एक! ये किस रंग का है?"),
     ("Sahi jawaab, peela! Ye peela chooza hai!", "सही जवाब, पीला! ये पीला चूजा है!"), ("चूजा", "Chooza", "Chick")),
    ("q2", "laal", "q_strawberry", ("Sawaal number do! Ye kis rang ka hai?", "सवाल नंबर दो! ये किस रंग का है?"),
     ("Bilkul sahi, laal! Ye laal strawberry hai!", "बिल्कुल सही, लाल! ये लाल स्ट्रॉबेरी है!"), ("स्ट्रॉबेरी", "Strawberry", "Strawberry")),
    ("q3", "hara", "q_mendhak", ("Sawaal number teen! Ye kis rang ka hai?", "सवाल नंबर तीन! ये किस रंग का है?"),
     ("Ekdam sahi, hara! Ye hara mendhak hai!", "एकदम सही, हरा! ये हरा मेंढक है!"), ("मेंढक", "Mendhak", "Frog")),
    ("q4", "naarangi", "q_kaddu", ("Sawaal number chaar! Ye kis rang ka hai?", "सवाल नंबर चार! ये किस रंग का है?"),
     ("Sahi pehchaana, naarangi! Ye naarangi kaddu hai!", "सही पहचाना, नारंगी! ये नारंगी कद्दू है!"), ("कद्दू", "Kaddu", "Pumpkin")),
    ("q5", "safed", "q_khargosh", ("Aakhri sawaal! Ye kis rang ka hai?", "आखिरी सवाल! ये किस रंग का है?"),
     ("Bahut badhiya, safed! Ye safed khargosh hai!", "बहुत बढ़िया, सफेद! ये सफेद खरगोश है!"), ("खरगोश", "Khargosh", "Rabbit")),
]

LINES = [
    ("hook", "Rang hi rang! End mein mazedaar quiz hai, dekhte hain tum kitne rang pehchaan paate ho!",
     "रंग ही रंग! एंड में मजेदार क्विज है, देखते हैं तुम कितने रंग पहचान पाते हो!"),
    ("title", "Chalo seekhte hain, rangon ke naam, Hindi aur English mein!", "चलो सीखते हैं, रंगों के नाम, हिंदी और इंग्लिश में!"),
]
for _c in COLOURS:
    _k = _c["key"]
    LINES += [(f"{_k}_q", _c["q"][0], _c["q"][1]),
              (_k, _c["rev"][0], _c["rev"][1]),
              (_k, _c["th"][0], _c["th"][1])]
    if _c["find"]:
        LINES += [(_k, _c["find"][0], _c["find"][1]), (_k, _c["find"][2], _c["find"][3])]
LINES += [
    ("indra", "Baarish ke baad, aasmaan mein dikhta hai, indradhanush!", "बारिश के बाद, आसमान में दिखता है, इंद्रधनुष!"),
    ("indra", "Indradhanush ke saat rang, laal, naarangi, peela, hara, neela, jamuni, aur baingani!",
     "इंद्रधनुष के सात रंग, लाल, नारंगी, पीला, हरा, नीला, जामुनी, और बैंगनी!"),
    ("indra", "Kitna sundar! Saat rang, ek saath!", "कितना सुंदर! सात रंग, एक साथ!"),
    ("quiz", "Quiz time! Tasveer dekho, aur rang ka naam bolo!", "क्विज टाइम! तस्वीर देखो, और रंग का नाम बोलो!"),
]
for _q, _ck, _ph, (_qc, _qv), (_ac, _av), _th in QUIZ:
    LINES += [(_q, _qc, _qv), (_q, _ac, _av)]
LINES += [
    ("yaad", "Shabaash! Ab yaad karo, saare das rang!", "शाबाश! अब याद करो, सारे दस रंग!"),
    ("yaad", "Chalo bolo! Laal, peela, hara, neela, naarangi!", "चलो बोलो! लाल, पीला, हरा, नीला, नारंगी!"),
    ("yaad", "Gulaabi, baingani, bhoora, kaala, aur safed!", "गुलाबी, बैंगनी, भूरा, काला, और सफेद!"),
    ("end", "Bahut badhiya! Tumne das rang seekh liye!", "बहुत बढ़िया! तुमने दस रंग सीख लिए!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar padhai ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार पढ़ाई के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = set(CK) | {"hari", "neeli", "bhoori", "bhoore", "kaali", "red", "yellow", "green", "blue", "orange", "pink",
                       "purple", "brown", "black", "white", "jamuni", "indradhanush", "quiz", "shabaash", "like", "subscribe"}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"
_IDX = {s: i for i, (s, _, _) in reversed(list(enumerate(LINES)))}      # first line of each scene
END_LINE = len(LINES) - 1                    # the checked take copied from build/hindi_swar (same text, same file name)
F5_SEEDS = {}
F5_SPEEDS = {i: 0.9 for i in range(len(LINES))}
F5_SPEEDS[_IDX["indra"] + 1] = 0.8           # the seven rainbow names
F5_SPEEDS[_IDX["yaad"] + 1] = 0.8            # the ten names, in two lists
F5_SPEEDS[_IDX["yaad"] + 2] = 0.8
F5_SPEEDS.pop(END_LINE)
# takes picked from candidate runs (whisper-checked): line -> (seed, speed)
# F5-PICK-BEGIN
F5_PICK = {0: (23, 0.9), 3: (7, 0.75), 4: (7, 0.8), 8: (11, 0.8), 9: (11, 0.8), 11: (11, 0.8), 12: (11, 0.8), 16: (7, 0.8), 17: (7, 0.8), 19: (7, 0.85), 22: (7, 0.8), 25: (7, 0.8), 27: (7, 0.8), 28: (11, 0.8), 30: (7, 0.8), 31: (7, 0.8), 33: (23, 0.8), 34: (11, 0.8), 36: (7, 0.8), 37: (23, 0.8), 38: (7, 0.8), 39: (7, 0.8), 41: (7, 0.75), 47: (11, 0.85), 49: (11, 0.85), 54: (7, 0.85), 55: (7, 0.75)}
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
PAUSE = {_IDX[q]: 3.3 for q, *_ in QUIZ}          # quiz: thinking time (3-2-1)
for _c in COLOURS:
    if _c["find"]:
        PAUSE[_IDX[_c["key"]] + 2] = 2.2             # "ghar mein ... dhoondho!": time to look around
GAP, SCENE_GAP, CUT_BEFORE = 0.28, 0.42, 0.55
HOLD = {"hook": 0.2, "title": 0.5, "indra": 0.8, "quiz": 0.4, "yaad": 1.8, "end": 0.0,
        **{f"{k}_q": 0.6 for k in CK}, **{k: 0.7 for k in CK}, **{q: 1.2 for q, *_ in QUIZ}}
TAIL = 3.4

# ---------------------------------------------------------------- photos: camera moves [[cx, cy, zoom] start, end]
# camq = the tight curiosity close-up, camf = the full view after the reveal; things and quiz photos: one move each
CAMQ = {"laal_hero": [[0.5, 0.45, 2.4], [0.5, 0.46, 2.7]], "peela_hero": [[0.42, 0.55, 3.0], [0.43, 0.56, 3.3]],
        "hara_hero": [[0.66, 0.32, 3.4], [0.66, 0.33, 3.7]], "neela_hero": [[0.25, 0.18, 2.4], [0.27, 0.19, 2.7]],
        "naarangi_hero": [[0.58, 0.5, 3.0], [0.58, 0.51, 3.3]], "gulaabi_hero": [[0.55, 0.36, 3.0], [0.55, 0.37, 3.3]],
        "baingani_hero": [[0.5, 0.55, 2.6], [0.5, 0.56, 2.9]], "bhoora_hero": [[0.25, 0.45, 2.8], [0.26, 0.46, 3.1]],
        "kaala_hero": [[0.45, 0.45, 2.8], [0.46, 0.46, 3.1]], "safed_hero": [[0.66, 0.38, 3.0], [0.66, 0.39, 3.3]]}
CAMF = {"hara_hero": [[0.6, 0.36, 1.2], [0.62, 0.36, 1.32]], "kaala_hero": [[0.45, 0.45, 1.0], [0.42, 0.42, 1.12]],
        "laal_hero": [[0.5, 0.44, 1.0], [0.5, 0.44, 1.08]], "peela_hero": [[0.5, 0.45, 1.0], [0.5, 0.42, 1.08]],
        "gulaabi_hero": [[0.6, 0.3, 1.35], [0.6, 0.28, 1.45]], "safed_hero": [[0.6, 0.4, 1.1], [0.61, 0.38, 1.2]],
        "naarangi_hero": [[0.5, 0.45, 1.0], [0.5, 0.45, 1.08]]}
CAM = {"laal_mirchi": [[0.5, 0.3, 1.9], [0.5, 0.3, 2.05]], "bhoora_aloo": [[0.42, 0.62, 1.5], [0.42, 0.62, 1.62]],
       "gulaabi_candy": [[0.36, 0.42, 1.7], [0.36, 0.42, 1.85]], "baingani_angoor": [[0.5, 0.42, 1.45], [0.5, 0.42, 1.6]], "baingani_jamun": [[0.6, 0.4, 1.4], [0.6, 0.4, 1.52]],
       "peela_aam": [[0.5, 0.5, 1.2], [0.5, 0.5, 1.32]], "indra": [[0.5, 0.55, 1.0], [0.5, 0.55, 1.12]],
       "naarangi_gaajar": [[0.5, 0.5, 1.15], [0.5, 0.5, 1.3]], "naarangi_genda": [[0.52, 0.35, 1.3], [0.52, 0.35, 1.45]],
       "kaala_bhains": [[0.55, 0.45, 1.1], [0.55, 0.45, 1.22]], "safed_doodh": [[0.55, 0.6, 1.0], [0.55, 0.6, 1.1]],
       "safed_barf": [[0.5, 0.72, 1.0], [0.5, 0.72, 1.1]], "neela_gubbaara": [[0.4, 0.35, 2.6], [0.4, 0.36, 2.8]],
       "laal_seb": [[0.62, 0.6, 1.3], [0.62, 0.6, 1.42]], "gulaabi_kamal": [[0.5, 0.45, 1.1], [0.5, 0.45, 1.22]],
       "q_chooza": [[0.5, 0.55, 1.5], [0.5, 0.55, 1.62]], "q_strawberry": [[0.5, 0.5, 1.05], [0.5, 0.5, 1.15]],
       "q_mendhak": [[0.55, 0.42, 1.4], [0.55, 0.42, 1.52]], "q_kaddu": [[0.8, 0.45, 2.1], [0.8, 0.45, 2.25]],
       "q_khargosh": [[0.4, 0.55, 1.1], [0.4, 0.55, 1.2]],
       "hook_1": [[0.45, 0.5, 1.0], [0.45, 0.5, 1.12]], "hook_2": [[0.4, 0.5, 1.0], [0.4, 0.5, 1.12]],
       "hook_3": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.12]], "hook_4": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.12]],
       "hook_5": [[0.45, 0.5, 1.0], [0.45, 0.5, 1.12]]}
_D1 = [[0.5, 0.5, 1.0], [0.5, 0.5, 1.1]]


def _camf(k):
    return CAMF.get(k, _D1)


def _cam(k):
    return CAM.get(k, [[0.5, 0.5, 1.0], [0.5, 0.5, 1.12]])


def _ink(col):
    return "#22223B" if col in ("#FFC400", "#FFFFFF") else "#FFFFFF"


HOOK_TILES = ["hook_1", "hook_2", "hook_3", "hook_4", "hook_5"]
GROUPS = {"laal_q": "Laal, Peela, Hara", "neela_q": "Neela, Naarangi, Gulaabi", "baingani_q": "Baingani, Bhoora",
          "kaala_q": "Kaala, Safed"}

SCENES = {"hook": {"chapter": "Intro", "brand": False, "tiles": [[k, _cam(k)] for k in HOOK_TILES]},
          "title": {"brand": False, "all": [[c["key"], *c["name"], c["col"], _ink(c["col"]), f"{c['key']}_hero",
                                             _camf(f"{c['key']}_hero")[0]] for c in COLOURS]},
          "indra": {"brand": False, "chapter": "Indradhanush ke saat rang", "photo": "indra", "cam": _cam("indra"),
                    "bands": [list(b) for b in RAINBOW]},
          "quiz": {"brand": False, "chapter": "Pehchano quiz"},
          "yaad": {"brand": False, "chapter": "Yaad rakho"},
          "end": {"brand": False, "chapter": "Shabaash! Bye bye"}}
for _n, _c in enumerate(COLOURS):
    _k, _h = _c["key"], f"{_c['key']}_hero"
    _base = {"brand": False, "n": _n, "key": _k, "style": _c["style"], "col": _c["col"], "ink": _ink(_c["col"]),
             "name": list(_c["name"]), "eng": _c["name"][2], "hero": [_h, *_c["hero"]],
             "camq": CAMQ.get(_h, [[0.5, 0.5, 2.6], [0.5, 0.5, 2.9]]), "camf": _camf(_h)}
    SCENES[f"{_k}_q"] = dict(_base, **({"chapter": GROUPS[f"{_k}_q"]} if f"{_k}_q" in GROUPS else {}))
    SCENES[_k] = dict(_base, cut="hard", find=bool(_c["find"]),
                      things=[[p, d, r, e, w, _cam(p)] for p, d, r, e, w in _c["things"]])
for _qn, (_q, _ck, _ph, _qq, _aa, _th) in enumerate(QUIZ, 1):
    _c = CO[_ck]
    SCENES[_q] = {"brand": False, "qn": _qn, "photo": _ph, "cam": _cam(_ph), "col": _c["col"], "ink": _ink(_c["col"]),
                  "name": list(_c["name"]), "thing": list(_th)}

# photos (Wikimedia Commons; licences checked with the Commons API): the files live in assets/colours/ (not in git).
# Only public domain, CC0 and CC BY. Credits: episodes/colours_credits.txt.
# ASSETS-BEGIN
ASSETS = {
    "laal_seb": ("File:Apple-2924531 1920.jpg", "CC0", "Pixel2013"),
    "laal_mirchi": ("File:Kashmiri chilli Red.jpg", "CC0", "Pradip paswan"),
    "peela_sooraj": ("File:Sunflower on a Beautiful Blue Sky.jpg", "CC0", "Cbuske46"),
    "peela_aam": ("File:Mango Daseri.JPG", "CC0", "Miansari66"),
    "hara_hero": ("File:A Parakeet Portrait - Flickr - VinothChandar.jpg", "CC BY 2.0", "Vinoth Chandar"),
    "hara_patta": ("File:Cherry leaf (27410599201).jpg", "CC0", "Fermion"),
    "neela_hero": ("File:Blue Sky with Clouds.jpg", "CC0", "Jeffrey Betts"),
    "neela_samundar": ("File:Sea sky and clouds, Ibiza, Spain.jpg", "CC0", "Joselodos"),
    "naarangi_hero": ("File:Ambersweet oranges.jpg", "Public domain", "USDA ARS"),
    "naarangi_gaajar": ("File:Aromared-Carrot---2023-11-28 003.jpg", "CC BY 4.0", "RuinDig/Yuki Uchida"),
    "naarangi_genda": ("File:African Marigold (Tagetes erecta).jpg", "CC0", "Usmonov Gayrat"),
    "gulaabi_kamal": ("File:Big flower 2018 (32159840308).jpg", "CC BY 2.0", "Andrew Turner"),
    "gulaabi_candy": ("File:Pink and blue cotton candy sold on a shop.jpg", "CC0", "Philsacor"),
    "bhoora_hero": ("File:Cocco-nut hg.jpg", "CC BY 3.0", "Hannes Grobe"),
    "kaala_hero": ("File:Large-billed Crow (14570591431).jpg", "CC BY 2.0", "Mike Prince from Bangalore, India"),
    "indra": ("File:DoubleRainbowOtagoNZ.JPG", "Public domain", "ComaVN (Wikimedia Commons user)"),
    "q_khargosh": ("File:Rabbit resting.jpg", "CC0", "Wilfredo Rodríguez"),
    "hook_3": ("File:Multicolored kite.jpg", "CC BY 4.0", "Hindustanilanguage"),
    "hook_5": ("File:African marigold tagetes erecta.jpg", "Public domain", "Luke"),
    "peela_hero": ("File:Banana.png", "Public domain", "Mschel"),
    "baingani_hero": ("File:AUBERGINE.jpg", "CC0", "Ranjithkumar Murugesan"),
    "q_strawberry": ("File:Box of Strawberries (Unsplash).jpg", "CC0", "Eduardo Sánchez eduardoequis"),
    "hook_1": ("File:Indian pigments.jpg", "CC BY 2.0", "Dan Brady"),
    "hook_2": ("File:Colourful bangles (5174392003).jpg", "CC BY 2.0", "Balaji Photography - 3,000,000 Views and Growing from Chennai, India"),
    "safed_doodh": ("File:Milk 2.jpg", "CC0", "Daria-Yakovleva"),
    "q_kaddu": ("File:Cucurbita 2011 G1 Large.jpg", "CC0", "George Chernilevsky"),
    "baingani_angoor": ("File:Blue raw grapes in vineyard closeup.jpg", "CC BY 2.0", "Shixart1985"),
    "kaala_koyla": ("File:Coal (9333525319).jpg", "CC BY 2.0", "oatsy40"),
    "gulaabi_hero": ("File:Pink roses.jpg", "CC BY 2.0", "Janine from Mililani, Hawaii, United States"),
    "q_chooza": ("File:Fuzzy yellow chicks in a brooder.jpg", "CC0", "ELTORO.VET"),
    "hook_4": ("File:Balloons (18823065845).jpg", "CC BY 2.0", "Dean Hochman"),
    "bhoora_mitti": ("File:Dirt and Mud 002 - Loose Dirt with Plants.jpg", "CC0", "0x0077BE"),
    "hara_matar": ("File:Emerald Harvest By Raju C Reddy.jpg", "CC0", "rajucreddy"),
    "safed_hero": ("File:Egret (6217274725).jpg", "CC BY 2.0", "Malcolm Macgregor"),
    "kaala_bhains": ("File:Buffalo with Impressive Horns (34762269913).jpg", "CC BY 2.0", "Mike Prince from Bangalore, India"),
    "safed_barf": ("File:Beautiful Kashmir .jpg", "CC0", "Apurv013"),
    "q_mendhak": ("File:European Treefrog (Hyla arborea).JPG", "Public domain", "Raddy7"),
    "neela_gubbaara": ("File:Balloons on a string (Unsplash).jpg", "CC0", "Andreas Weiland aweiland"),
    "laal_hero": ("File:Red tomato.jpg", "CC0", "Nat1620"),
    "bhoora_aloo": ("File:Potato.JPG", "Public domain", "Bhaskaranaidu"),
    "baingani_jamun": ("File:Ripe jamun fruits.jpg", "CC BY 2.5", "Rajesh dangi at English Wikipedia"),
}
# ASSETS-END
CLIP_CREDITS = []
SOUND_CREDITS = []


# ---------------------------------------------------------------- music: an original bed (not the engine's)
SR_M = 44100
_CACHE = {}


def _pluck(f, dur=1.1):
    """a soft nylon-string pluck: harmonics that fade faster the higher they are"""
    key = ("p", round(f, 2))
    if key not in _CACHE:
        t = np.arange(int(dur * SR_M)) / SR_M
        x = sum(a * np.sin(2 * np.pi * f * h * t + h) * np.exp(-t / d)
                for h, a, d in ((1, 1.0, 0.45), (2, 0.5, 0.22), (3, 0.28, 0.12), (4, 0.14, 0.07), (5, 0.08, 0.05)))
        _CACHE[key] = x * np.minimum(1, t / 0.003)
    return _CACHE[key]


def _kal(f, dur=0.9):
    """a kalimba-like tine: a clean tone with a short bright click partial"""
    key = ("k", round(f, 2))
    if key not in _CACHE:
        t = np.arange(int(dur * SR_M)) / SR_M
        x = (np.sin(2 * np.pi * f * t) + 0.32 * np.sin(2 * np.pi * f * 5.43 * t) * np.exp(-t / 0.025)
             + 0.12 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t / 0.15)) * np.exp(-t / 0.32)
        _CACHE[key] = x * np.minimum(1, t / 0.002)
    return _CACHE[key]


def _hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def music_for(total, tl, hits=()):
    """Cheerful original bed in G major at 100 bpm: plucked strums on the off-beats, a kalimba tune made from the
    pentatonic scale with a seeded random walk (so it is no known melody), a round bass, soft kick and shaker.
    Each chapter gets its own tune (a new seed) and starts with a little kalimba run."""
    if tl.get("slug") not in (None, SLUG):
        return _ENGINE_MUSIC(total, tl, hits)
    import music as M
    SR, beat = SR_M, 60 / 100
    bar = 4 * beat
    n = int((total + 3) * SR)
    out = np.zeros((n, 2))
    chords = [(43, [67, 71, 74, 79]), (40, [67, 71, 76, 79]), (36, [67, 72, 76, 79]), (38, [66, 69, 74, 78])]  # G Em C D
    penta = [74, 76, 79, 81, 83, 86, 88, 91]                                                            # D E G A B (G major penta)
    starts = [c["t0"] for c in tl.get("chapters", [{"t0": 0.0}])]
    nbars = int(total / bar) + 2
    tune = {}
    for b in range(nbars):
        t0 = b * bar
        sec = max([k for k, s in enumerate(starts) if s <= t0 + 0.01] or [0])
        root, notes = chords[b % 4]
        fin = min(1.0, (b + 1) / 2)
        # bass on 1 and 3 (root, then the fifth), kick on 1 and 3, a tap on 2 and 4, shaker eighths
        for k in range(4):
            tb = t0 + k * beat
            if tb > total:
                break
            if k in (0, 2):
                tt = np.arange(int(0.5 * SR)) / SR
                f = _hz(root if k == 0 else root + 7)
                bs = (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt / 0.28) * np.minimum(1, tt / 0.01)
                M.put(out, bs * 0.16 * fin, tb)
                M.put(out, M.kick() * 0.11 * fin, tb)
            else:
                nz = M.band_noise(0.09, 2000, 9000, 70 + k)
                M.put(out, nz * np.exp(-np.arange(len(nz)) / SR / 0.03) * 0.05 * fin, tb, pan=0.25)
            for e in range(2):
                M.put(out, M.hat(b * 8 + k * 2 + e) * (0.022 if e else 0.014) * fin, tb + e * beat / 2, pan=-0.3 if e else 0.3)
            # strum on the "and" of every beat: the chord tones, 12 ms apart
            if b >= 1:
                for j, m in enumerate(notes):
                    M.put(out, _pluck(_hz(m)) * 0.028 * fin, tb + beat / 2 + j * 0.012, pan=0.35 - 0.1 * j)
        # the kalimba tune: two-bar phrases, the second answers the first
        if b >= 2:
            ph = (sec, (b // 2) % 4)
            if ph not in tune:
                R = np.random.default_rng(1000 + 37 * sec + ph[1])
                i, seq = int(R.integers(2, 5)), []
                for s in range(16):
                    if R.random() < (0.55 if s % 2 == 0 else 0.25):
                        i = int(np.clip(i + R.choice([-2, -1, 1, 2, 0]), 0, len(penta) - 1))
                        seq.append((s, penta[i]))
                tune[ph] = seq
            off = 8 * (b % 2)
            for s, m in tune[ph]:
                if off <= s < off + 8:
                    M.put(out, _kal(_hz(m)) * 0.05, t0 + (s - off) * beat / 2, pan=-0.3 + 0.6 * ((s % 4) / 3))
    for s in starts[1:]:                                   # a little run up into each chapter
        for j, m in enumerate([74, 76, 79, 81, 83, 86]):
            M.put(out, _kal(_hz(m)) * 0.045, s - 0.42 + j * 0.06, pan=-0.5 + 0.2 * j)
    tt = np.arange(n) / SR
    out *= (np.clip(tt / 1.0, 0, 1) * np.clip((total + 0.3 - tt) / 2.5, 0, 1))[:, None]
    return out[: int(total * SR)]


_ENGINE_MUSIC = _LF.music
_LF.music = music_for       # build.py imports longform after this episode: it gets this bed


# ---------------------------------------------------------------- sound effects
def sfx(put, tl, kw, M):
    sc, L = tl["scenes"], tl["lines"]
    note = lambda m, g=0.08, t=0.0, pan=0.0: put(_kal(_hz(m)) * g, t, pan=pan)
    t0 = sc["hook"]["t0"]
    for i in range(5):                                     # the hook: a pop for each photo
        put(M.pop(0.13), t0 + i * 0.13, pan=-0.4 + 0.2 * i)
    put(M.ding(0.1), t0 + 0.55)
    put(M.pop(0.14), kw(tl, "hook", "quiz") - 0.15, pan=0.1)
    put(M.pop(0.1), kw(tl, "hook", "pehchaan") - 0.15, pan=-0.1)
    for i in range(10):                                    # title: the ten chips
        note([74, 76, 79, 81, 83, 86, 88, 91, 93, 95][i], 0.06, sc["title"]["t0"] + 0.8 + i * 0.09, pan=-0.6 + 0.13 * i)
    for c in COLOURS:
        k = c["key"]
        q0, r0 = sc[f"{k}_q"]["t0"], sc[k]["t0"]
        put(M.pop(0.1), q0 + 0.35, pan=-0.4)
        put(M.pop(0.1), q0 + 0.5, pan=0.4)
        for j, m in enumerate([79, 83, 86]):              # the reveal: a sparkle
            note(m, 0.07, r0 + 0.08 + j * 0.07, pan=0.2 * j - 0.2)
        fa = kw(tl, k, k) - 0.12
        put(M.pop(0.16), fa, pan=0.4)                      # the colour pours into the chip
        put(M.ding(0.08), fa + 0.3, pan=0.4)
        put(M.pop(0.1), kw(tl, k, c["name"][2].lower()) - 0.12, pan=0.4)
        for _p, _d, _r, _e, w in c["things"]:
            put(M.pop(0.14), kw(tl, k, w) - 0.15, pan=-0.3)
        if c["find"]:
            lf, ls = L[sc[k]["line"] + 2], L[sc[k]["line"] + 3]
            for i in range(3):
                put(M.click(0.18), lf["e"] + 0.1 + i * 0.6, pan=0.3 * (i - 1))
            put(M.ding(0.12), ls["s"] + 0.05)                # with the SHABAASH sticker
            for j, m in enumerate([83, 86, 91]):
                note(m, 0.06, ls["s"] + 0.2 + j * 0.08)
    for i, w in enumerate(["laal", "naarangi", "peela", "hara", "neela", "jamuni", "baingani"]):
        note([74, 76, 79, 81, 83, 86, 88][i], 0.08, kw(tl, "indra", w) - 0.12, pan=0.5)
    put(M.ding(0.1), L[sc["indra"]["line"] + 2]["s"] - 0.1)
    for i in range(5):
        put(M.pop(0.11), sc["quiz"]["t0"] + 0.6 + i * 0.13, pan=-0.4 + 0.2 * i)
    for q, *_ in QUIZ:                                     # quiz: tick-tock 3-2-1, then a ding
        rv = L[sc[q]["line"] + 1]["s"] - 0.05
        put(M.pop(0.12), sc[q]["t0"] + 0.3)
        for i in range(3):
            put(M.click(0.3 if i % 2 == 0 else 0.22), rv - 3 + i, pan=0.3 * (-1) ** i)
        put(M.ding(0.15), rv)
        put(M.pop(0.14), rv + 0.05, pan=0.4)
    for i, c in enumerate(COLOURS):                        # yaad rakho: a rising note as each chip lights
        note([74, 76, 79, 81, 83, 86, 88, 91, 93, 95][i], 0.08, kw(tl, "yaad", c["key"]) - 0.1, pan=-0.6 + 0.13 * i)
    lk, sb = kw(tl, "end", "like") - 0.2, kw(tl, "end", "subscribe") - 0.25
    put(M.pop(0.15), lk)
    put(M.click(0.4), lk + 0.75)
    put(M.pop(0.15), sb)
    put(M.click(0.4), sb + 0.7)
