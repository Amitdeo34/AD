"""Long video (16:9): "Phal aur sabziyon ke naam" — fruit and vegetable names in Hindi and English for toddlers and
LKG kids (2-6) and their parents. Made for kids. Realistic look: real Wikimedia Commons photos with gentle camera
moves; the names are clean bold words on a soft mint-and-cream "market paper" background with its own palette
(leaf green, mango, tomato red). No cartoons, no drawn faces, no identifiable people.

FORMAT = "long" (1920x1080, 30 fps), built like episodes/colours.py; every scene is drawn by hand in
episodes/fruits_veg.js. Devanagari text uses Baloo 2 ExtraBold (SIL OFL 1.1), loaded by the .js from
assets/hindi_swar/fonts/.

Flow:
  Hook: a real Indian fruit and vegetable market display and the quiz promise.
  Title: "Phal aur sabziyon ke naam", a crate of the sixteen photos.
  Round 1, Phal (8 fruits), round 2, Sabziyan (8 vegetables). Each item:
    a curiosity beat, never the same as the colours video: either the real thing CUT OPEN ("andar se aisa dikhta
    hai") or its dark SILHOUETTE ("parchhai") cut from the real photo; then the reveal (four reveal styles, never the
    same twice in a row): the whole real photo and the name big in Devanagari, Roman and English; then one short true
    fun fact.
  Between the rounds: "Phal ya sabzi?" mini-game, 3 real photos, a 3-2-1 countdown, the answer basket.
  Pehchano quiz: five new real close-ups, "ye kya hai?", a 3-2-1 countdown, the answer.
  Yaad rakho: the grid of all sixteen, each lit as it is said.
  Haath dho lo: the healthy habit, then the end card (LIKE tap, SUBSCRIBE -> SUBSCRIBED; no bell: made for kids).
Music: an original numpy bed made here (music_for below), not any known tune.
"""
import hashlib
import os

import numpy as np

import longform as _LF          # the episode replaces the engine's music bed with its own (see music_for below)

TITLE = "Phal aur sabziyon ke naam: fruits and vegetables in Hindi and English"
OUT_NAME = "phal_aur_sabziyon_ke_naam_fruits_vegetables_hindi_english.mp4"
SLUG = "fruits_veg"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # no bell anywhere, no "comment karo"

_HERE = os.path.dirname(os.path.abspath(__file__))
_ROOT = os.path.dirname(_HERE)

# ---------------------------------------------------------------- the sixteen items
# key, (Devanagari, Roman, English), kind: "andar" (the thing cut open) or "parchhai" (its silhouette),
# reveal style (flip | pour | split | spot; never the same twice in a row), accent colour,
# q: curiosity line (caption, voice), rev: reveal line, fact: fun-fact line
ITEMS = [
    # ------------------------------------------------ phal (fruits)
    {"key": "aam", "name": ("आम", "Aam", "Mango"), "kind": "andar", "style": "flip", "col": "#FFA51F",
     "q": ("Andar se aisa dikhta hai! Batao, kaun sa phal hai?", "अंदर से ऐसा दिखता है! बताओ, कौन सा फल है?"),
     "rev": ("Bilkul sahi, ye hai aam! Aam ko English mein kehte hain, mango!",
             "बिल्कुल सही, ये है आम! आम को इंग्लिश में कहते हैं, मैंगो!"),
     "fact": ("Pata hai? Aam ko phalon ka raja kehte hain!", "पता है? आम को फलों का राजा कहते हैं!")},
    {"key": "kela", "name": ("केला", "Kela", "Banana"), "kind": "parchhai", "style": "pour", "col": "#F2C200",
     "q": ("Parchhai dekho! Lamba sa, muda hua. Kaun sa phal hai?", "परछाई देखो! लंबा सा, मुड़ा हुआ! कौन सा फल है?"),
     "rev": ("Shabaash, ye hai kela! Kele ko English mein kehte hain, banana!",
             "शाबाश, ये है केला! केले को इंग्लिश में कहते हैं, बनाना!"),
     "fact": ("Chhilka utaaro, aur meetha meetha kela khao!", "छिलका उतारो, और मीठा मीठा केला खाओ!")},
    {"key": "seb", "name": ("सेब", "Seb", "Apple"), "kind": "andar", "style": "split", "col": "#E23B3B",
     "q": ("Kata hua phal dekho! Batao, ye kaun sa phal hai?", "कटा हुआ फल देखो! बताओ, ये कौन सा फल है?"),
     "rev": ("Sahi pehchaana, ye hai seb! Seb ko English mein kehte hain, apple!",
             "सही पहचाना, ये है सेब! सेब को इंग्लिश में कहते हैं, एप्पल!"),
     "fact": ("Mazedaar baat, seb laal bhi hota hai, aur hara bhi!", "मजेदार बात, सेब लाल भी होता है, और हरा भी!")},
    {"key": "angoor", "name": ("अंगूर", "Angoor", "Grapes"), "kind": "parchhai", "style": "spot", "col": "#7BB33A",
     "q": ("Parchhai pehchano! Gol gol daane, kaun sa phal hai?", "परछाई पहचानो! गोल गोल दाने, कौन सा फल है?"),
     "rev": ("Ekdam sahi, ye hain angoor! Angoor ko English mein kehte hain, grapes!",
             "एकदम सही, ये हैं अंगूर! अंगूर को इंग्लिश में कहते हैं, ग्रेप्स!"),
     "fact": ("Dekho dekho, angoor guchchhe mein lagte hain!", "देखो देखो, अंगूर गुच्छे में लगते हैं!")},
    {"key": "santra", "name": ("संतरा", "Santra", "Orange"), "kind": "andar", "style": "flip", "col": "#FF8A00",
     "q": ("Andar se kitna rasila! Batao, kaun sa phal hai?", "अंदर से कितना रसीला! बताओ, कौन सा फल है?"),
     "rev": ("Bahut badhiya, ye hai santra! Santre ko English mein kehte hain, orange!",
             "बहुत बढ़िया, ये है संतरा! संतरे को इंग्लिश में कहते हैं, ऑरेंज!"),
     "fact": ("Chheel kar dekho, santre ke andar rasile tukde hain!", "छील कर देखो, संतरे के अंदर रसीले टुकड़े हैं!")},
    {"key": "tarbooz", "name": ("तरबूज", "Tarbooz", "Watermelon"), "kind": "andar", "style": "split", "col": "#E8384F",
     "q": ("Andar se laal laal, kaale beej! Kaun sa phal hai?", "अंदर से लाल लाल, काले बीज! कौन सा फल है?"),
     "rev": ("Bilkul sahi, ye hai tarbooz! Tarbooz ko English mein kehte hain, watermelon!",
             "बिल्कुल सही, ये है तरबूज! तरबूज को इंग्लिश में कहते हैं, वॉटरमेलन!"),
     "fact": ("Garmi mein khao, tarbooz mein bahut saara paani hota hai!", "गर्मी में खाओ, तरबूज में बहुत सारा पानी होता है!")},
    {"key": "papita", "name": ("पपीता", "Papita", "Papaya"), "kind": "andar", "style": "flip", "col": "#FF7A3D",
     "q": ("Kata hua phal, andar se naarangi! Kaun sa hai?", "कटा हुआ फल, अंदर से नारंगी! कौन सा है?"),
     "rev": ("Shabaash, ye hai papita! Papite ko English mein kehte hain, papaya!",
             "शाबाश, ये है पपीता! पपीते को इंग्लिश में कहते हैं, पपाया!"),
     "fact": ("Kaat kar dekho, papite ke andar chhote kaale beej!", "काट कर देखो, पपीते के अंदर छोटे काले बीज!")},
    {"key": "anaar", "name": ("अनार", "Anaar", "Pomegranate"), "kind": "andar", "style": "split", "col": "#C8102E",
     "q": ("Andar dekho, kitna sundar! Batao, kaun sa phal hai?", "अंदर देखो, कितना सुंदर! बताओ, कौन सा फल है?"),
     "rev": ("Sahi pehchaana, ye hai anaar! Anaar ko English mein kehte hain, pomegranate!",
             "सही पहचाना, ये है अनार! अनार को इंग्लिश में कहते हैं, पॉमग्रेनेट!"),
     "fact": ("Kholo toh, anaar ke andar chhote laal daane!", "खोलो तो, अनार के अंदर छोटे लाल दाने!")},
    # ------------------------------------------------ sabziyan (vegetables)
    {"key": "aaloo", "name": ("आलू", "Aaloo", "Potato"), "kind": "parchhai", "style": "pour", "col": "#B07A3B",
     "q": ("Parchhai dekho! Gol matol si. Kaun si sabzi hai?", "परछाई देखो! गोल मटोल सी! कौन सी सब्जी है?"),
     "rev": ("Ekdam sahi, ye hai aaloo! Aaloo ko English mein kehte hain, potato!",
             "एकदम सही, ये है आलू! आलू को इंग्लिश में कहते हैं, पोटैटो!"),
     "fact": ("Pata hai? Aaloo zameen ke neeche ugta hai!", "पता है? आलू जमीन के नीचे उगता है!")},
    {"key": "tamatar", "name": ("टमाटर", "Tamatar", "Tomato"), "kind": "andar", "style": "flip", "col": "#E5322D",
     "q": ("Andar se aisa dikhta hai! Batao, kaun si sabzi hai?", "अंदर से ऐसा दिखता है! बताओ, कौन सी सब्जी है?"),
     "rev": ("Bilkul sahi, ye hai tamatar! Tamatar ko English mein kehte hain, tomato!",
             "बिल्कुल सही, ये है टमाटर! टमाटर को इंग्लिश में कहते हैं, टोमैटो!"),
     "fact": ("Dekho, tamatar laal laal aur rasila hota hai!", "देखो, टमाटर लाल लाल और रसीला होता है!")},
    {"key": "pyaaz", "name": ("प्याज", "Pyaaz", "Onion"), "kind": "andar", "style": "split", "col": "#A23B72",
     "q": ("Kaatne par gol gol chhalle! Kaun si sabzi hai?", "काटने पर गोल गोल छल्ले! कौन सी सब्जी है?"),
     "rev": ("Bahut badhiya, ye hai pyaaz! Pyaaz ko English mein kehte hain, onion!",
             "बहुत बढ़िया, ये है प्याज! प्याज को इंग्लिश में कहते हैं, अनियन!"),
     "fact": ("Mazedaar baat, pyaaz kaatne par aansoo aa jaate hain!", "मजेदार बात, प्याज काटने पर आंसू आ जाते हैं!")},
    {"key": "gaajar", "name": ("गाजर", "Gaajar", "Carrot"), "kind": "parchhai", "style": "spot", "col": "#F26A10",
     "q": ("Lambi si, patli si parchhai! Kaun si sabzi hai?", "लंबी सी, पतली सी परछाई! कौन सी सब्जी है?"),
     "rev": ("Shabaash, ye hai gaajar! Gaajar ko English mein kehte hain, carrot!",
             "शाबाश, ये है गाजर! गाजर को इंग्लिश में कहते हैं, कैरट!"),
     "fact": ("Kurkuri gaajar, kachchi bhi kha sakte hain!", "कुरकुरी गाजर, कच्ची भी खा सकते हैं!")},
    {"key": "bhindi", "name": ("भिंडी", "Bhindi", "Lady finger"), "kind": "andar", "style": "flip", "col": "#3E9B3A",
     "q": ("Kati hui sabzi dekho! Batao, kaun si hai?", "कटी हुई सब्जी देखो! बताओ, कौन सी है?"),
     "rev": ("Sahi pehchaana, ye hai bhindi! Bhindi ko English mein kehte hain, lady finger!",
             "सही पहचाना, ये है भिंडी! भिंडी को इंग्लिश में कहते हैं, लेडी फिंगर!"),
     "fact": ("Lambi lambi bhindi, hari hari aur patli!", "लंबी लंबी भिंडी, हरी हरी और पतली!")},
    {"key": "baingan", "name": ("बैंगन", "Baingan", "Brinjal"), "kind": "parchhai", "style": "pour", "col": "#6B2C91",
     "q": ("Mota sa, upar topi wala! Kaun si sabzi hai?", "मोटा सा, ऊपर टोपी वाला! कौन सी सब्जी है?"),
     "rev": ("Ekdam sahi, ye hai baingan! Baingan ko English mein kehte hain, brinjal!",
             "एकदम सही, ये है बैंगन! बैंगन को इंग्लिश में कहते हैं, ब्रिंजल!"),
     "fact": ("Pata hai? Baingan ka rang hota hai, baingani!", "पता है? बैंगन का रंग होता है, बैंगनी!")},
    {"key": "matar", "name": ("मटर", "Matar", "Peas"), "kind": "andar", "style": "split", "col": "#5DAA2E",
     "q": ("Phali ke andar dekho! Batao, kaun si sabzi hai?", "फली के अंदर देखो! बताओ, कौन सी सब्जी है?"),
     "rev": ("Bahut badhiya, ye hai matar! Matar ko English mein kehte hain, peas!",
             "बहुत बढ़िया, ये है मटर! मटर को इंग्लिश में कहते हैं, पीज!"),
     "fact": ("Phali kholo, andar gol gol hare matar!", "फली खोलो, अंदर गोल गोल हरे मटर!")},
    {"key": "gobhi", "name": ("गोभी", "Gobhi", "Cauliflower"), "kind": "parchhai", "style": "spot", "col": "#8FB339",
     "q": ("Badi si, gol si parchhai! Kaun si sabzi hai?", "बड़ी सी, गोल सी परछाई! कौन सी सब्जी है?"),
     "rev": ("Bilkul sahi, ye hai gobhi! Gobhi ko English mein kehte hain, cauliflower!",
             "बिल्कुल सही, ये है गोभी! गोभी को इंग्लिश में कहते हैं, कॉलीफ्लावर!"),
     "fact": ("Safed gobhi ko, phool gobhi bhi kehte hain!", "सफेद गोभी को, फूल गोभी भी कहते हैं!")},
]
IK = [c["key"] for c in ITEMS]
IT = {c["key"]: c for c in ITEMS}
FRUITS, VEG = IK[:8], IK[8:]

# "Phal ya sabzi?" mini-game: scene, photo, answer ("phal" | "sabzi"), (Devanagari, Roman, English), question, answer
GAME = [
    ("g1", "g_ananas", "phal", ("अनानास", "Ananas", "Pineapple"),
     ("Ananas! Ye phal hai, ya sabzi?", "अनानास! ये फल है, या सब्जी?"),
     ("Sahi jawaab, phal! Ananas ek phal hai, pineapple!", "सही जवाब, फल! अनानास एक फल है, पाइनएप्पल!")),
    ("g2", "g_palak", "sabzi", ("पालक", "Palak", "Spinach"),
     ("Palak! Ye phal hai, ya sabzi?", "पालक! ये फल है, या सब्जी?"),
     ("Bilkul sahi, sabzi! Palak ek hari sabzi hai, spinach!", "बिल्कुल सही, सब्जी! पालक एक हरी सब्जी है, स्पिनच!")),
    ("g3", "g_strawberry", "phal", ("स्ट्रॉबेरी", "Strawberry", "Strawberry"),
     ("Dekho, strawberry! Ye phal hai, ya sabzi?", "देखो, स्ट्रॉबेरी! ये फल है, या सब्जी?"),
     ("Ekdam sahi, phal! Strawberry ek meetha phal hai!", "एकदम सही, फल! स्ट्रॉबेरी एक मीठा फल है!")),
]

# Pehchano quiz: scene, item key, photo (a new close-up), question (caption, voice), answer (caption, voice)
QUIZ = [
    ("q1", "anaar", "q_anaar", ("Sawaal number ek! Ye kya hai?", "सवाल नंबर एक! ये क्या है?"),
     ("Sahi jawaab, anaar! Ye anaar ke laal daane hain!", "सही जवाब, अनार! ये अनार के लाल दाने हैं!")),
    ("q2", "gaajar", "q_gaajar", ("Sawaal number do! Ye kya hai?", "सवाल नंबर दो! ये क्या है?"),
     ("Bilkul sahi, gaajar! Ye gaajar ke gol tukde hain!", "बिल्कुल सही, गाजर! ये गाजर के गोल टुकड़े हैं!")),
    ("q3", "kela", "q_kela", ("Sawaal number teen! Ye kya hai?", "सवाल नंबर तीन! ये क्या है?"),
     ("Ekdam sahi, kela! Ye peele peele kele hain!", "एकदम सही, केला! ये पीले पीले केले हैं!")),
    ("q4", "bhindi", "q_bhindi", ("Sawaal number chaar! Ye kya hai?", "सवाल नंबर चार! ये क्या है?"),
     ("Sahi pehchaana, bhindi! Ye kati hui bhindi hai!", "सही पहचाना, भिंडी! ये कटी हुई भिंडी है!")),
    ("q5", "angoor", "q_angoor", ("Aakhri sawaal! Ye kya hai?", "आखिरी सवाल! ये क्या है?"),
     ("Bahut badhiya, angoor! Ye angoor ka guchchha hai!", "बहुत बढ़िया, अंगूर! ये अंगूर का गुच्छा है!")),
]

LINES = [
    ("hook", "Itne saare phal aur sabziyan! End mein mazedaar quiz hai, dekhte hain tum kitne naam bata paate ho!",
     "इतने सारे फल और सब्जियां! एंड में मजेदार क्विज है, देखते हैं तुम कितने नाम बता पाते हो!"),
    ("title", "Chalo seekhte hain, phal aur sabziyon ke naam, Hindi aur English mein!",
     "चलो सीखते हैं, फल और सब्जियों के नाम, हिंदी और इंग्लिश में!"),
    ("phal", "Sabse pehle, phal! Phal matlab, fruits!", "सबसे पहले, फल! फल मतलब, फ्रूट्स!"),
]


def _item_lines(keys):
    out = []
    for k in keys:
        c = IT[k]
        out += [(f"{k}_q", c["q"][0], c["q"][1]), (k, c["rev"][0], c["rev"][1]), (k, c["fact"][0], c["fact"][1])]
    return out


LINES += _item_lines(FRUITS)
LINES += [("khel", "Chalo, khel khelte hain! Phal ya sabzi? Tasveer dekho, aur batao!",
           "चलो, खेल खेलते हैं! फल या सब्जी? तस्वीर देखो, और बताओ!")]
for _g, _ph, _ans, _nm, (_qc, _qv), (_ac, _av) in GAME:
    LINES += [(_g, _qc, _qv), (_g, _ac, _av)]
LINES += [("sabzi", "Shabaash! Ab sabziyon ki baari! Sabzi matlab, vegetables!",
           "शाबाश! अब सब्जियों की बारी! सब्जी मतलब, वेजिटेबल्स!")]
LINES += _item_lines(VEG)
LINES += [("quiz", "Quiz time! Dhyaan se dekho, aur jaldi se naam batao!", "क्विज टाइम! ध्यान से देखो, और जल्दी से नाम बताओ!")]
for _q, _k, _ph, (_qc, _qv), (_ac, _av) in QUIZ:
    LINES += [(_q, _qc, _qv), (_q, _ac, _av)]
LINES += [
    ("yaad", "Shabaash! Ab yaad karo, saare solah naam!", "शाबाश! अब याद करो, सारे सोलह नाम!"),
    ("yaad", "Chalo bolo, aam, kela, seb, angoor!", "चलो बोलो, आम, केला, सेब, अंगूर!"),
    ("yaad", "Aage bolo, santra, tarbooz, papita, anaar!", "आगे बोलो, संतरा, तरबूज, पपीता, अनार!"),
    ("yaad", "Sabziyan bolo, aaloo, tamatar, pyaaz, gaajar!", "सब्जियां बोलो, आलू, टमाटर, प्याज, गाजर!"),
    ("yaad", "Phir bolo, bhindi, baingan, matar, gobhi!", "फिर बोलो, भिंडी, बैंगन, मटर, गोभी!"),
    ("dho", "Suno bachcho, khaana khaane se pehle haath dho lo, aur phal dho kar khao!",
     "सुनो बच्चो, खाना खाने से पहले हाथ धो लो, और फल धो कर खाओ!"),
    ("end", "Bahut badhiya! Tumne solah naam seekh liye!", "बहुत बढ़िया! तुमने सोलह नाम सीख लिए!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar padhai ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार पढ़ाई के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {c["name"][1].lower() for c in ITEMS} | {"kele", "santre", "papite", "mango", "banana", "apple", "grapes",
             "orange", "watermelon", "papaya", "pomegranate", "potato", "tomato", "onion", "carrot", "lady", "finger",
             "brinjal", "peas", "cauliflower", "phal", "sabzi", "ananas", "palak", "strawberry", "pineapple", "spinach",
             "quiz", "shabaash", "like", "subscribe", "parchhai"}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"
_IDX = {s: i for i, (s, _, _) in reversed(list(enumerate(LINES)))}      # first line of each scene
END_LINE = len(LINES) - 1                    # the checked take copied from build/colours (same text, same hash)
F5_SEEDS = {}
F5_SPEEDS = {i: 0.9 for i in range(len(LINES))}
for _j in range(1, 5):
    F5_SPEEDS[_IDX["yaad"] + _j] = 0.8       # the sixteen names, in four short lists
F5_SPEEDS.pop(END_LINE)
# takes picked from candidate runs (whisper-checked): line -> (seed, speed)
# F5-PICK-BEGIN
F5_PICK = {45: (11, 0.9), 70: (7, 0.75), 72: (7, 0.7), 73: (7, 0.7)}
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
PAUSE.update({_IDX[g]: 3.3 for g, *_ in GAME})    # phal ya sabzi: thinking time (3-2-1)
GAP, SCENE_GAP, CUT_BEFORE = 0.28, 0.42, 0.55
HOLD = {"hook": 0.2, "title": 0.5, "phal": 0.4, "khel": 0.4, "sabzi": 0.4, "quiz": 0.4, "yaad": 1.8, "dho": 0.6,
        "end": 0.0, **{f"{k}_q": 1.0 for k in IK}, **{k: 0.8 for k in IK}, **{q: 1.2 for q, *_ in QUIZ},
        **{g: 1.0 for g, *_ in GAME}}
TAIL = 3.4

# ---------------------------------------------------------------- photos and camera moves
# keys in assets/fruits_veg/: <k>_in = the item cut open (andar), <k> = the whole item (for parchhai items a single one
# on a plain background, with <k>_m its mask: white object on black), <k>_f = the fact photo; q_*, g_*, hook, ...
# a camera move is [[cx, cy, zoom] start, end] in the photo's own 0..1 coordinates
CAM = {   # [[cx, cy, zoom] at the start, [...] at the end]; a 4th entry 'fit' shows a studio photo whole on white
    "hook": [[0.5, 0.5, 1.02], [0.5, 0.47, 1.14]],
    "phal_card": [[0.5, 0.5, 1.0], [0.5, 0.48, 1.1]], "sabzi_card": [[0.45, 0.5, 1.0], [0.48, 0.5, 1.1]],
    # the curiosity close-ups ("andar se")
    "aam_in": [[0.5, 0.6, 1.2], [0.5, 0.62, 1.35]], "seb_in": [[0.3, 0.5, 1.3], [0.3, 0.5, 1.45]],
    "santra_in": [[0.5, 0.45, 1.05], [0.5, 0.42, 1.2]], "tarbooz_in": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.12]],
    "papita_in": [[0.5, 0.5, 1.0], [0.5, 0.48, 1.12]], "anaar_in": [[0.72, 0.5, 1.08], [0.76, 0.5, 1.2]],
    "tamatar_in": [[0.5, 0.5, 1.0], [0.55, 0.45, 1.15]], "pyaaz_in": [[0.55, 0.6, 1.0], [0.55, 0.62, 1.12]],
    "bhindi_in": [[0.5, 0.5, 1.0], [0.5, 0.55, 1.15]], "matar_in": [[0.45, 0.55, 1.1], [0.45, 0.55, 1.25]],
    # the whole fruit / vegetable after the reveal
    "aam": [[0.5, 0.5, 1.15], [0.5, 0.5, 1.25]], "seb": [[0.5, 0.5, 0.92, "fit"], [0.5, 0.5, 0.98, "fit"]],
    "santra": [[0.5, 0.45, 1.0], [0.5, 0.42, 1.1]], "tarbooz": [[0.45, 0.33, 1.0], [0.45, 0.35, 1.1]],
    "papita": [[0.45, 0.42, 1.25], [0.45, 0.4, 1.4]], "anaar": [[0.4, 0.55, 1.0], [0.35, 0.6, 1.15]],
    "tamatar": [[0.5, 0.5, 1.05], [0.5, 0.45, 1.15]], "pyaaz": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.1]],
    "bhindi": [[0.5, 0.5, 1.05], [0.5, 0.5, 1.15]], "matar": [[0.5, 0.5, 1.05], [0.5, 0.5, 1.15]],
    # games and quiz
    "g_ananas": [[0.5, 0.45, 1.0], [0.5, 0.42, 1.12]], "g_palak": [[0.5, 0.45, 1.0], [0.5, 0.45, 1.12]],
    "g_strawberry": [[0.5, 0.5, 1.05], [0.5, 0.5, 1.18]],
    "q_anaar": [[0.2, 0.38, 1.75], [0.2, 0.38, 1.9]], "q_gaajar": [[0.42, 0.35, 1.45], [0.42, 0.33, 1.6]],
    "q_kela": [[0.62, 0.35, 1.75], [0.62, 0.36, 1.9]], "q_bhindi": [[0.45, 0.45, 1.15], [0.45, 0.45, 1.3]],
    "q_angoor": [[0.5, 0.5, 1.0], [0.5, 0.45, 1.12]],
    "dho_haath": [[0.5, 0.42, 1.0], [0.5, 0.4, 1.1]], "dho_phal": [[0.6, 0.6, 1.1], [0.62, 0.6, 1.22]],
}
_D = [[0.5, 0.5, 1.0], [0.5, 0.5, 1.1]]


def _cam(k, d=None):
    return CAM.get(k, d or _D)


def _disc(k):                 # where the small round crops of an item look
    return DISC.get(k, [0.5, 0.5, 1.15])


DISC = {  # [cx, cy, zoom] of the round crops (title, yaad, end card, fun-fact insets, game baskets)
    "aam": [0.47, 0.5, 1.5], "kela": [0.5, 0.48, 1.0], "seb": [0.5, 0.5, 1.0], "angoor": [0.5, 0.5, 1.0],
    "santra": [0.5, 0.42, 1.3], "tarbooz": [0.45, 0.33, 1.4], "papita": [0.45, 0.42, 2.0], "anaar": [0.3, 0.62, 1.8],
    "aaloo": [0.5, 0.5, 1.1], "tamatar": [0.45, 0.55, 1.2], "pyaaz": [0.5, 0.5, 1.0], "gaajar": [0.5, 0.5, 1.3],
    "bhindi": [0.5, 0.5, 1.4], "baingan": [0.5, 0.5, 1.0], "matar": [0.5, 0.5, 1.4], "gobhi": [0.4, 0.5, 1.0],
    "kela_f": [0.5, 0.35, 1.4], "seb_f": [0.48, 0.45, 1.3], "angoor_f": [0.45, 0.47, 2.0], "santra_f": [0.5, 0.5, 1.3],
    "papita_f": [0.5, 0.4, 1.0], "anaar_f": [0.5, 0.5, 1.3], "tamatar_f": [0.5, 0.45, 1.9], "gaajar_f": [0.3, 0.55, 1.5],
    "bhindi_f": [0.5, 0.5, 1.5], "matar_f": [0.4, 0.55, 1.6], "gobhi_f": [0.45, 0.5, 1.6],
    "phal_card": [0.5, 0.55, 1.05], "sabzi_card": [0.45, 0.5, 1.05],
}
# the fun fact of each item: an inset photo (<k>_f) or a drawn icon, and a short label; stamp = the corner stamp
FACT = {
    "aam": {"icon": "crown", "label": "फलों का राजा!", "stamp": "पता है?"},
    "kela": {"inset": "kela_f", "label": "छिलका उतारो!", "stamp": "देखो!"},
    "seb": {"inset": "seb_f", "label": "लाल भी, हरा भी!", "stamp": "मजेदार!"},
    "angoor": {"inset": "angoor_f", "label": "गुच्छे में अंगूर!", "stamp": "देखो!"},
    "santra": {"inset": "santra_f", "label": "रसीले टुकड़े!", "stamp": "देखो!"},
    "tarbooz": {"icon": "drops", "label": "बहुत सारा पानी!", "stamp": "पता है?"},
    "papita": {"inset": "papita_f", "label": "छोटे काले बीज!", "stamp": "देखो!"},
    "anaar": {"inset": "anaar_f", "label": "छोटे लाल दाने!", "stamp": "देखो!"},
    "aaloo": {"icon": "soil", "label": "जमीन के नीचे!", "stamp": "पता है?"},
    "tamatar": {"inset": "tamatar_f", "label": "लाल और रसीला!", "stamp": "देखो!"},
    "pyaaz": {"icon": "tears", "label": "आंसू आ जाते हैं!", "stamp": "मजेदार!"},
    "gaajar": {"inset": "gaajar_f", "label": "कच्ची भी खाओ!", "stamp": "देखो!"},
    "bhindi": {"inset": "bhindi_f", "label": "लंबी और हरी!", "stamp": "देखो!"},
    "baingan": {"icon": "swatch", "label": "बैंगन का रंग!", "stamp": "पता है?"},
    "matar": {"inset": "matar_f", "label": "गोल गोल मटर!", "stamp": "देखो!"},
    "gobhi": {"inset": "gobhi_f", "label": "फूल गोभी!", "stamp": "पता है?"},
}
CHAPTERS = {"hook": "Intro", "phal": "Phal: Aam, Kela, Seb, Angoor", "santra_q": "Phal: Santra, Tarbooz, Papita, Anaar",
            "khel": "Phal ya sabzi?", "sabzi": "Sabziyan: Aaloo, Tamatar, Pyaaz, Gaajar",
            "bhindi_q": "Sabziyan: Bhindi, Baingan, Matar, Gobhi", "quiz": "Pehchano quiz", "yaad": "Yaad rakho",
            "dho": "Haath dho lo! Bye bye"}


def _build_scenes():
    sc = {"hook": {"photo": "hook", "cam": _cam("hook")},
          "title": {"items": [[c["key"], *c["name"], c["col"], _disc(c["key"])] for c in ITEMS]},
          "phal": {"photo": "phal_card", "cam": _cam("phal_card")},
          "sabzi": {"photo": "sabzi_card", "cam": _cam("sabzi_card")},
          "khel": {"phal": "phal_card", "sabzi": "sabzi_card", "phal_cam": _disc("phal_card"),
                   "sabzi_cam": _disc("sabzi_card")},
          "quiz": {}, "yaad": {},
          "dho": {"p1": "dho_haath", "cam1": _cam("dho_haath"), "p2": "dho_phal", "cam2": _cam("dho_phal")},
          "end": {}}
    for n, c in enumerate(ITEMS):
        k = c["key"]
        base = {"n": n, "key": k, "veg": n >= 8, "kind": c["kind"], "style": c["style"], "col": c["col"],
                "name": list(c["name"]), "eng0": c["name"][2].split()[0].lower(), "whole": k, "pin": f"{k}_in",
                "camq": _cam(f"{k}_in", [[0.5, 0.5, 1.15], [0.5, 0.5, 1.3]]), "camw": _cam(k)}
        sc[f"{k}_q"] = dict(base)
        f = dict(FACT[k])
        if "inset" in f:
            f["cam"] = _disc(f["inset"])
        sc[k] = dict(base, cut="hard", fact=f)
    for gn, (g, ph, ans, nm, _q, _a) in enumerate(GAME, 1):
        sc[g] = {"gn": gn, "photo": ph, "cam": _cam(ph), "ans": ans, "name": list(nm)}
    for qn, (q, k, ph, _q, _a) in enumerate(QUIZ, 1):
        sc[q] = {"qn": qn, "photo": ph, "cam": _cam(ph), "col": IT[k]["col"], "name": list(IT[k]["name"])}
    for s, v in sc.items():
        v["brand"] = False
        if s in CHAPTERS:
            v["chapter"] = CHAPTERS[s]
    return sc


SCENES = _build_scenes()

# photos (Wikimedia Commons; licences checked with the Commons API): the files live in assets/fruits_veg/ (not in
# git). Only public domain, CC0 and CC BY. Credits: episodes/fruits_veg_credits.txt.
# ASSETS-BEGIN
ASSETS = {   # every photo: Wikimedia Commons file, licence, author (licences checked with the Commons API)
    "hook": ("File:Vegetables at vegetable market, Havelock Island, Andamans.jpg", "CC BY 4.0", "Vyacheslav Argenberg"),
    "phal_card": ("File:A few fruits in the basket.jpg", "CC BY 3.0", "Fitrah 9131"),
    "sabzi_card": ("File:Hrushikesh kulkarni vegetables.JPG", "Public domain", "Hrushi3030"),
    "aam_in": ("File:Hedgehog mangoes.JPG", "Public domain", "Macaddct1984 at English Wikipedia"),
    "aam": ("File:Mango Daseri.JPG", "CC0", "Miansari66"),
    "kela": ("File:Banana (white background).jpg", "CC BY 2.0", "Justus Blümer from Deutschland"),
    "kela_f": ("File:Banane-A-01.jpg", "Public domain", "Priwo"),
    "seb_in": ("File:Starr-160127-0401-Malus pumila-Opal fruit cut in half-Hawea Pl Olinda-Maui (26673674670).jpg", "CC BY 3.0 US", "Forest and Kim Starr"),
    "seb": ("File:Honeycrisp-Apple.jpg", "CC0", "Evan-Amos"),
    "seb_f": ("File:Granny Smith Apple 02.JPG", "Public domain", "Jorcoga"),
    "angoor": ("File:Green grape fruit.jpg", "Public domain", "Paolo Neo"),
    "angoor_f": ("File:Blue raw grapes in vineyard closeup.jpg", "CC BY 2.0", "Shixart1985"),
    "santra_in": ("File:Orange fruit sliced.jpg", "Public domain", "Paolo Neo"),
    "santra": ("File:Ambersweet oranges.jpg", "Public domain", "USDA ARS"),
    "santra_f": ("File:Orange citrus fruit pulp juicy 453452.jpg", "CC0", "Anja (cocoparisienne)"),
    "tarbooz_in": ("File:Watermelon.jpg", "Public domain", "USDA photo by Scott Bauer"),
    "tarbooz": ("File:Starr-070730-7807-Citrullus lanatus-fruit-Foodland Pukalani-Maui (24797014711).jpg", "CC BY 3.0 US", "Forest and Kim Starr"),
    "papita_in": ("File:Fresh Cut Papaya With Zillions of Seeds (33812163615).jpg", "CC BY 2.0", "Chic Bee"),
    "papita": ("File:Papaya fruit.JPG", "Public domain", "Miansari66"),
    "papita_f": ("File:Papaya seeds - Close-up of the inside of a cut papaya fruit.jpg", "CC BY 2.0", "The World Through Athene's Eyes from Penang, Malaysia"),
    "anaar_in": ("File:Pomegranate 12.jpg", "CC BY 4.0", "Pradip paswan"),
    "anaar": ("File:Soft seed pomegranate.jpg", "CC0", "Fumikas Sagisavas"),
    "anaar_f": ("File:Pomegranate Seeds Fresh.JPG", "Public domain", "Miansari66"),
    "q_anaar": ("File:Pomegranate pearls.jpg", "CC0", "Fumikas Sagisavas"),
    "tamatar_in": ("File:Close-up of sliced tomatoes.jpg", "CC0", "WiseMan42"),
    "tamatar": ("File:Alisa Craig Tomatoes.jpg", "CC BY 2.0", "Conall"),
    "tamatar_f": ("File:Red tomato.jpg", "CC0", "Nat1620"),
    "pyaaz_in": ("File:Red onions (cross-sections).jpg", "CC BY 2.0", "darwin Bell from San Francisco, USA"),
    "pyaaz": ("File:Onions - 4 of them.JPG", "CC0", "Pdpics.com"),
    "gaajar": ("File:Gajar.JPG", "Public domain", "Miansari66"),
    "gaajar_f": ("File:Vegetable-Carrot-Bundle-wStalks.jpg", "Public domain", "Evan-Amos"),
    "q_gaajar": ("File:Slices of carrot.jpg", "CC BY 2.0", "Sunny Bunny from Singapore, Singapore"),
    "bhindi_in": ("File:BhindiCutUp.jpg", "Public domain", "Wajihsyed at English Wikipedia"),
    "bhindi": ("File:Lady finger.JPG", "Public domain", "Miansari66"),
    "bhindi_f": ("File:Freshly harvested okra.jpg", "CC0", "Attahokah"),
    "q_bhindi": ("File:Okra fruit slice.jpg", "CC BY 2.0", "Jun Seita from Palo Alto, CA, U.S."),
    "baingan": ("File:Purple eggplant.jpg", "CC0", "Vodeck"),
    "matar_in": ("File:Pisum sativum Early Onward (garden pea), harvested pods (SaatPilot).jpg", "CC BY 4.0", "Steffen Bauer SaatPilot"),
    "matar": ("File:Emerald Harvest By Raju C Reddy.jpg", "CC0", "rajucreddy"),
    "matar_f": ("File:Pisum sativum Kelvedon Wonder (garden pea), harvested pods (SaatPilot).jpg", "CC BY 4.0", "Steffen Bauer SaatPilot"),
    "gobhi": ("File:Phool Gobhi.JPG", "Public domain", "Miansari66"),
    "gobhi_f": ("File:India - Koyambedu Market - Cauliflower 01 (3986199101).jpg", "CC BY 2.0", "McKay Savage from London, UK"),
    "g_ananas": ("File:Ananas 01.JPG", "CC0", "Dinkum"),
    "g_strawberry": ("File:Box of Strawberries (Unsplash).jpg", "CC0", "Eduardo Sánchez eduardoequis"),
    "q_kela": ("File:Bananas (white background).jpg", "CC BY 2.0", "Justus Blümer from Deutschland"),
    "q_angoor": ("File:Green grape cluster on a white background.jpg", "CC0", "Endotoo"),
    "dho_haath": ("File:Child washing hands closeup.jpg", "CC BY 2.0", "Shixart1985"),
    "dho_phal": ("File:Washing apples with water in a sink (15042552883).jpg", "CC BY 2.0", "Personal Creations"),
    "aaloo": ("File:Potato (3780830486).jpg", "CC BY 2.0", "ben dalton from leeds, uk"),
    "g_palak": ("File:Spinach 2.jpg", "CC0", "Adbh266"),
}
# ASSETS-END
CLIP_CREDITS = []
SOUND_CREDITS = []


# ---------------------------------------------------------------- music: an original bed (not the engine's)
SR_M = 44100
_CACHE = {}


def _hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def _marimba(f, dur=0.7):
    """a wooden bar: the fundamental, the bar's 4th-ish overtone dying fast, a soft mallet knock"""
    key = ("m", round(f, 2))
    if key not in _CACHE:
        t = np.arange(int(dur * SR_M)) / SR_M
        x = (np.sin(2 * np.pi * f * t) * np.exp(-t / 0.28) + 0.35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t / 0.035)
             + 0.1 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t / 0.008))
        _CACHE[key] = x * np.minimum(1, t / 0.0015)
    return _CACHE[key]


def _uke(f, dur=0.6):
    """a small bright four-string strum note: Karplus-Strong string"""
    key = ("u", round(f, 2))
    if key not in _CACHE:
        n, p = int(dur * SR_M), max(2, int(SR_M / f))
        R = np.random.default_rng(int(f * 10))
        buf = R.uniform(-1, 1, p)
        out = np.zeros(n)
        for i in range(n):
            out[i] = buf[i % p]
            buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.994
        out -= np.convolve(out, np.ones(8) / 8, mode="same") * 0.5          # a little brighter
        _CACHE[key] = out * np.exp(-np.arange(n) / SR_M / 0.35)
    return _CACHE[key]


def _clap(seed):
    import music as M
    key = ("c", seed % 4)
    if key not in _CACHE:
        nz = M.band_noise(0.16, 900, 5000, 300 + seed % 4)
        t = np.arange(len(nz)) / SR_M
        env = np.exp(-t / 0.045) + 0.6 * np.exp(-np.maximum(0, t - 0.011) / 0.01) * (t > 0.011)
        _CACHE[key] = nz * env
    return _CACHE[key]


def music_for(total, tl, hits=()):
    """Cheerful original bed in F major at 108 bpm, a skipping (swung) feel: a ukulele island strum, a marimba tune
    made from the F major pentatonic with a seeded random walk (so it is no known melody), a round bass, soft kick,
    hand claps on 2 and 4 and a shaker. Chords F Bb Gm C. Each chapter gets its own tune (a new seed) and starts with
    a little marimba run."""
    if tl.get("slug") not in (None, SLUG):
        return _ENGINE_MUSIC(total, tl, hits)
    import music as M
    SR, beat = SR_M, 60 / 108
    bar, sw = 4 * beat, 0.62                         # swung eighths: the off-beat falls at 62 % of the beat
    n = int((total + 3) * SR)
    out = np.zeros((n, 2))
    chords = [(41, [60, 65, 69, 72]), (46, [62, 65, 70, 74]), (43, [62, 67, 70, 74]), (48, [60, 64, 67, 72])]  # F Bb Gm C
    penta = [72, 74, 77, 79, 81, 84, 86, 89]         # C D F G A (F major pentatonic)
    starts = [c["t0"] for c in tl.get("chapters", [{"t0": 0.0}])]
    strum = [(0, 1), (1, 1), (1 + sw, -1), (2 + sw, -1), (3, 1), (3 + sw, -1)]   # beat position, down (1) / up (-1)
    tune = {}
    for b in range(int(total / bar) + 2):
        t0 = b * bar
        if t0 > total:
            break
        sec = max([k for k, s in enumerate(starts) if s <= t0 + 0.01] or [0])
        root, notes = chords[b % 4]
        fin = min(1.0, (b + 1) / 2)
        for k in range(4):
            tb = t0 + k * beat
            tt = np.arange(int(0.42 * SR)) / SR
            if k in (0, 2):                          # bass and kick on 1 and 3 (root, then the fifth)
                f = _hz(root if k == 0 else root + 7)
                bs = (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt + 0.5)) * np.exp(-tt / 0.22) * np.minimum(1, tt / 0.008)
                M.put(out, bs * 0.15 * fin, tb)
                M.put(out, M.kick() * 0.1 * fin, tb)
            else:                                    # claps on 2 and 4
                M.put(out, _clap(b * 4 + k) * 0.06 * fin, tb, pan=0.15)
            M.put(out, M.hat(b * 8 + k * 2) * 0.012 * fin, tb, pan=-0.35)                       # shaker, swung
            M.put(out, M.hat(b * 8 + k * 2 + 1) * 0.02 * fin, tb + sw * beat, pan=0.35)
        if b >= 1:                                   # the ukulele: D - DU - UDU
            for pos, d in strum:
                order = notes if d > 0 else notes[::-1]
                for j, m in enumerate(order):
                    M.put(out, _uke(_hz(m)) * (0.03 if d > 0 else 0.022) * fin, t0 + pos * beat + j * 0.009, pan=0.3 - 0.06 * j)
        if b >= 2:                                   # the marimba tune: two-bar phrases, swung eighths
            ph = (sec, (b // 2) % 4)
            if ph not in tune:
                R = np.random.default_rng(5150 + 41 * sec + ph[1])
                i, seq = int(R.integers(2, 6)), []
                for s in range(16):
                    if R.random() < (0.6 if s % 2 == 0 else 0.3):
                        i = int(np.clip(i + R.choice([-2, -1, 1, 1, 2, 0]), 0, len(penta) - 1))
                        seq.append((s, penta[i]))
                tune[ph] = seq
            off = 8 * (b % 2)
            for s, m in tune[ph]:
                if off <= s < off + 8:
                    e = s - off
                    tpos = t0 + (e // 2) * beat + (sw * beat if e % 2 else 0)
                    M.put(out, _marimba(_hz(m)) * 0.06, tpos, pan=-0.25 + 0.5 * ((s % 4) / 3))
    for s in starts[1:]:                             # a little run up into each chapter
        for j, m in enumerate([72, 74, 77, 79, 81, 84]):
            M.put(out, _marimba(_hz(m)) * 0.05, s - 0.4 + j * 0.055, pan=-0.5 + 0.2 * j)
    tt = np.arange(n) / SR
    out *= (np.clip(tt / 1.0, 0, 1) * np.clip((total + 0.3 - tt) / 2.5, 0, 1))[:, None]
    return out[: int(total * SR)]


_ENGINE_MUSIC = _LF.music
_LF.music = music_for       # build.py imports longform after this episode: it gets this bed


# ---------------------------------------------------------------- sound effects
def _plip(g=0.1):
    """a water drop: a quick rising sine blip"""
    t = np.arange(int(0.07 * SR_M)) / SR_M
    f = 900 + 2600 * (t / 0.07) ** 0.6
    return np.sin(2 * np.pi * np.cumsum(f) / SR_M) * np.exp(-t / 0.02) * g


def _swish(g=0.1, seed=3):
    import music as M
    nz = M.band_noise(0.3, 1500, 7000, seed)
    t = np.arange(len(nz)) / SR_M
    return nz * np.sin(np.pi * np.clip(t / 0.3, 0, 1)) ** 2 * g


def sfx(put, tl, kw, M):
    sc, L = tl["scenes"], tl["lines"]
    note = lambda m, g=0.08, t=0.0, pan=0.0: put(_marimba(_hz(m)) * g, t, pan=pan)
    t0 = sc["hook"]["t0"]
    put(_swish(0.08), t0 + 0.2)
    put(M.pop(0.15), t0 + 0.4)
    put(M.pop(0.14), kw(tl, "hook", "quiz") - 0.2, pan=0.1)
    put(M.pop(0.1), kw(tl, "hook", "naam") - 0.2, pan=-0.1)
    tt = sc["title"]["t0"]
    put(M.pop(0.14), tt + 0.15)
    for i in range(16):                                    # the sixteen round photos
        note(penta_note(i), 0.05, tt + 0.7 + i * 0.06, pan=-0.6 + 0.08 * i)
    for s in ("phal", "sabzi"):
        put(_swish(0.08, 5), sc[s]["t0"] + 0.05)
        put(M.pop(0.15), sc[s]["t0"] + 0.3)
    for n, c in enumerate(ITEMS):
        k = c["key"]
        q0, r0 = sc[f"{k}_q"]["t0"], sc[k]["t0"]
        put(M.pop(0.12), q0 + 0.4, pan=-0.4)               # the stamp and the "?" seal
        put(M.pop(0.1), q0 + 0.55, pan=0.4)
        put(_swish(0.09, 11 + n), r0 + 0.02)               # the reveal
        for j, m in enumerate([77, 81, 84, 89]):
            note(m, 0.07, r0 + 0.12 + j * 0.06, pan=0.2 * j - 0.3)
        na = kw(tl, k, c["name"][1].lower()) - 0.25
        put(M.click(0.25), na + 0.05, pan=0.5)             # the price tag swings in
        note(84, 0.06, na + 0.1, pan=0.5)
        put(M.pop(0.1), kw(tl, k, c["name"][2].split()[0].lower()) - 0.15, pan=0.5)
        l2 = L[sc[k]["line"] + 1]["s"]
        put(M.pop(0.13), l2 - 0.25, pan=-0.3)              # the fun fact
        put(M.ding(0.07), l2 - 0.05, pan=0.4)
        if k == "tarbooz":
            for i in range(3):
                put(_plip(0.08), l2 + 0.05 + i * 0.25, pan=0.5)
    kt = sc["khel"]["t0"]
    put(M.pop(0.14), kt + 0.15)
    put(M.pop(0.12), kt + 0.5, pan=-0.5)
    put(M.pop(0.12), kt + 0.7, pan=0.5)
    for g, ph, ans, *_ in GAME:                            # phal ya sabzi: tick-tock 3-2-1, ding, into the basket
        rv = L[sc[g]["line"] + 1]["s"] - 0.05
        put(M.pop(0.12), sc[g]["t0"] + 0.1)
        for i in range(3):
            put(M.click(0.3 if i % 2 == 0 else 0.22), rv - 3 + i, pan=0.3 * (-1) ** i)
        put(M.ding(0.15), rv)
        put(_swish(0.07, 21), rv + 0.05, pan=-0.5 if ans == "phal" else 0.5)
        put(M.pop(0.15), rv + 0.55, pan=-0.5 if ans == "phal" else 0.5)
    for i in range(5):
        put(M.pop(0.11), sc["quiz"]["t0"] + 0.6 + i * 0.13, pan=-0.4 + 0.2 * i)
    for q, *_ in QUIZ:                                     # quiz: tick-tock 3-2-1, then a ding and the tag
        rv = L[sc[q]["line"] + 1]["s"] - 0.05
        put(M.pop(0.12), sc[q]["t0"] + 0.35)
        for i in range(3):
            put(M.click(0.3 if i % 2 == 0 else 0.22), rv - 3 + i, pan=0.3 * (-1) ** i)
        put(M.ding(0.15), rv)
        put(M.click(0.22), rv + 0.1, pan=0.5)
    for i, c in enumerate(ITEMS):                          # yaad rakho: a rising note as each photo lights
        note(penta_note(i), 0.08, kw(tl, "yaad", c["name"][1].lower()) - 0.1, pan=-0.6 + 0.08 * i)
    d0 = sc["dho"]["t0"]
    for i in range(6):
        put(_plip(0.06), d0 + 0.45 + i * 0.37, pan=-0.4 if i % 2 == 0 else 0.4)
    put(M.pop(0.13), kw(tl, "dho", "haath") - 0.3, pan=-0.4)
    put(M.pop(0.13), kw(tl, "dho", "phal") - 0.3, pan=0.4)
    lk, sb = kw(tl, "end", "like") - 0.2, kw(tl, "end", "subscribe") - 0.25
    put(M.pop(0.15), lk)
    put(M.click(0.4), lk + 0.75)
    put(M.pop(0.15), sb)
    put(M.click(0.4), sb + 0.7)


def penta_note(i):
    """the i-th note going up the F major pentatonic from C4 (sixteen notes up to C7)"""
    pen = [60, 62, 65, 67, 69]
    return pen[i % 5] + 12 * (i // 5)
