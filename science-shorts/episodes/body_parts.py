"""Long video (16:9): "Hamare sharir ke hisse" — body part names in Hindi and English for toddlers and LKG kids (2-6)
and their parents. Made for kids. Realistic look: real Wikimedia Commons photos (close-ups of the part itself, never a
whole or identifiable face) with gentle camera moves; the names are die-cut "stickers" (thick white rim, coloured
shadow) on a soft peach "sticker book" page with a dotted grid and floating soft circles, its own palette (coral,
teal, sunflower, violet, sky). No cartoons, no drawn faces, no anatomy diagrams.

FORMAT = "long" (1920x1080, 30 fps), built like episodes/fruits_veg.py; every scene is drawn by hand in
episodes/body_parts.js. Devanagari text uses Baloo 2 ExtraBold (SIL OFL 1.1), loaded by the .js from
assets/hindi_swar/fonts/.

Flow:
  Hook: a small child's hand on a grown-up's hand, the quiz promise.
  Title: "Hamare sharir ke hisse", the fourteen round photos.
  Round 1, Chehra (7 parts), round 2, Haath aur pair (7 parts). Each part:
    the curiosity beat, asked through what the part DOES ("hum kis se dekhte hain?"), over a very tight close-up
    seen through a round lens ("lens") or a blurred crop ("blur"); then the reveal (four styles, never the same twice
    in a row: lens grows into the photo, blur pulls out sharp, tiles flip, a sticker sheet peels off): the clear real
    photo and the name sticker in Devanagari, Roman and English; then one short true line about what it does.
  After each round: "Chhuo!" game, four parts: "apni naak chhuo!", a 3-2-1 countdown, the photo and name light up.
  Pehchano quiz: five very tight close-ups (eyelashes, the top of an ear, thumb lines, a bent knee, teeth in a smile),
  "ye kya hai?", a 3-2-1 countdown, the answer.
  Yaad rakho: the grid of all fourteen, each lit as it is said.
  Achhi aadat: brush your teeth morning and night, wash your hands before eating; then the end card (LIKE tap,
  SUBSCRIBE -> SUBSCRIBED; no bell: made for kids).
Music: an original numpy bed made here (music_for below), not any known tune (and not the tune of any body-parts song).

Facts used (checked Dec 2026, kept very simple):
  - children have twenty primary (milk) teeth: "At birth people usually have 20 baby (primary) teeth" (American Dental
    Association, MouthHealthy, "Eruption Charts").
  - eyes see, ears hear, the nose smells and breathes, the tongue tastes, teeth chew, the mouth eats, speaks and smiles,
    a hand and a foot each have five digits, the shoulder lets the arm swing round, the thumb helps us grip, the elbow
    bends to bring food to the mouth, the knee bends so we can sit and jump, scalp hair shades the head from the sun.
"""
import hashlib
import os

import numpy as np

import longform as _LF          # the episode replaces the engine's music bed with its own (see music_for below)

TITLE = "Hamare sharir ke hisse: body parts in Hindi and English"
OUT_NAME = "hamare_sharir_ke_hisse_body_parts_name_hindi_english.mp4"
SLUG = "body_parts"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # no bell anywhere, no "comment karo"

_HERE = os.path.dirname(os.path.abspath(__file__))
_ROOT = os.path.dirname(_HERE)

# ---------------------------------------------------------------- the fourteen parts
# key, (Devanagari, Roman, English), curiosity kind ("lens" | "blur"), reveal style (grow | focus | tiles | peel; never
# the same twice in a row), accent colour, q: curiosity line (caption, voice), rev: reveal line, fact: what it does,
# kaam: the short Devanagari words on the fact sticker, count: a number counted up on the sticker (or None)
PARTS = [
    # ------------------------------------------------ chehra (face)
    {"key": "baal", "name": ("बाल", "Baal", "Hair"), "kind": "blur", "style": "focus", "col": "#7B61FF",
     "q": ("Kanghi kis mein karte hain? Batao!", "कंघी किस में करते हैं? बताओ!"),
     "rev": ("Shabaash, ye hain baal! Baal ko English mein kehte hain, hair!",
             "शाबाश, ये हैं बाल! बाल को इंग्लिश में कहते हैं, हेयर!"),
     "fact": ("Pata hai? Baal sir ko dhoop se bachaate hain!", "पता है? बाल सिर को धूप से बचाते हैं!"),
     "kaam": "धूप से बचाते हैं", "icon": "sun"},
    {"key": "aankh", "name": ("आँख", "Aankh", "Eye"), "kind": "lens", "style": "grow", "col": "#2D9CDB",
     "q": ("Batao batao, hum kis se dekhte hain?", "बताओ बताओ, हम किस से देखते हैं?"),
     "rev": ("Bilkul sahi, ye hai aankh! Aankh ko English mein kehte hain, eye!",
             "बिल्कुल सही, ये है आंख! आंख को इंग्लिश में कहते हैं, आई!"),
     "fact": ("Aankh se hum dekhte hain! Hamari do aankhen hain!", "आंख से हम देखते हैं! हमारी दो आंखें हैं!"),
     "kaam": "देखते हैं", "count": 2},
    {"key": "kaan", "name": ("कान", "Kaan", "Ear"), "kind": "blur", "style": "tiles", "col": "#FF6B57",
     "q": ("Suno suno! Awaaz hum kis se sunte hain?", "सुनो सुनो! आवाज हम किस से सुनते हैं?"),
     "rev": ("Ekdam sahi, ye hai kaan! Kaan ko English mein kehte hain, ear!",
             "एकदम सही, ये है कान! कान को इंग्लिश में कहते हैं, ईयर!"),
     "fact": ("Kaan se hum sunte hain! Do kaan, ek idhar, ek udhar!", "कान से हम सुनते हैं! दो कान, एक इधर, एक उधर!"),
     "kaam": "सुनते हैं", "count": 2},
    {"key": "naak", "name": ("नाक", "Naak", "Nose"), "kind": "lens", "style": "peel", "col": "#12A39A",
     "q": ("Phoolon ki khushboo, kis se soonghte hain?", "फूलों की खुशबू, किस से सूंघते हैं?"),
     "rev": ("Sahi pehchaana, ye hai naak! Naak ko English mein kehte hain, nose!",
             "सही पहचाना, ये है नाक! नाक को इंग्लिश में कहते हैं, नोज!"),
     "fact": ("Naak se hum soonghte hain, aur saans bhi lete hain!", "नाक से हम सूंघते हैं, और सांस भी लेते हैं!"),
     "kaam": "सूंघते हैं", "icon": "flower"},
    {"key": "munh", "name": ("मुँह", "Munh", "Mouth"), "kind": "blur", "style": "focus", "col": "#FF4F8B",
     "q": ("Batao, hum khaana kis se khaate hain?", "बताओ, हम खाना किस से खाते हैं?"),
     "rev": ("Bahut badhiya, ye hai munh! Munh ko English mein kehte hain, mouth!",
             "बहुत बढ़िया, ये है मुँह! मुँह को इंग्लिश में कहते हैं, माउथ!"),
     "fact": ("Munh se hum khaate hain, bolte hain, aur hanste bhi hain!", "मुंह से हम खाते हैं, बोलते हैं, और हंसते भी हैं!"),
     "kaam": "खाते · बोलते · हंसते"},
    {"key": "daant", "name": ("दाँत", "Daant", "Teeth"), "kind": "lens", "style": "tiles", "col": "#2D9CDB",
     "q": ("Chabao chabao! Khaana kis se chabaate hain?", "चबाओ चबाओ! खाना किस से चबाते हैं?"),
     "rev": ("Shabaash, ye hain daant! Daant ko English mein kehte hain, teeth!",
             "शाबाश, ये हैं दांत! दांत को इंग्लिश में कहते हैं, टीथ!"),
     "fact": ("Pata hai? Chhote bachchon ke bees doodh ke daant hote hain!",
              "पता है? छोटे बच्चों के बीस दूध के दांत होते हैं!"),
     "kaam": "दूध के दाँत", "count": 20},
    {"key": "jeebh", "name": ("जीभ", "Jeebh", "Tongue"), "kind": "blur", "style": "grow", "col": "#FF6B57",
     "q": ("Meetha ya khatta, kis se pata chalta hai?", "मीठा या खट्टा, किस से पता चलता है?"),
     "rev": ("Ekdam sahi, ye hai jeebh! Jeebh ko English mein kehte hain, tongue!",
             "एकदम सही, ये है जीभ! जीभ को इंग्लिश में कहते हैं, टंग!"),
     "fact": ("Jeebh se khaane ka swaad pata chalta hai!", "जीभ से खाने का स्वाद पता चलता है!"),
     "kaam": "स्वाद · मीठा · खट्टा"},
    # ------------------------------------------------ haath aur pair (arms and legs)
    {"key": "kandha", "name": ("कंधा", "Kandha", "Shoulder"), "kind": "lens", "style": "peel", "col": "#F2A100",
     "q": ("School ka bag, hum kahan taangte hain?", "स्कूल का बैग, हम कहां टांगते हैं?"),
     "rev": ("Sahi jawaab, ye hai kandha! Kandhe ko English mein kehte hain, shoulder!",
             "सही जवाब, ये है कंधा! कंधे को इंग्लिश में कहते हैं, शोल्डर!"),
     "fact": ("Kandhe se haath ghoomta hai, upar, neeche, gol gol!", "कंधे से हाथ घूमता है, ऊपर, नीचे, गोल गोल!"),
     "kaam": "गोल गोल घूमता", "icon": "spin"},
    {"key": "haath", "name": ("हाथ", "Haath", "Hand"), "kind": "blur", "style": "focus", "col": "#12A39A",
     "q": ("Taali bajao! Taali kis se bajaate hain?", "ताली बजाओ! ताली किस से बजाते हैं?"),
     "rev": ("Bilkul sahi, ye hai haath! Haath ko English mein kehte hain, hand!",
             "बिल्कुल सही, ये है हाथ! हाथ को इंग्लिश में कहते हैं, हैंड!"),
     "fact": ("Gino toh, ek haath mein, paanch ungliyan!", "गिनो तो, एक हाथ में, पांच उंगलियां!"),
     "kaam": "पाँच उंगलियाँ", "count": 5},
    {"key": "ungli", "name": ("उंगली", "Ungli", "Finger"), "kind": "lens", "style": "tiles", "col": "#7B61FF",
     "q": ("Ginti kis par ginte hain? Ek, do, teen!", "गिनती किस पर गिनते हैं? एक, दो, तीन!"),
     "rev": ("Shabaash, ye hai ungli! Ungli ko English mein kehte hain, finger!",
             "शाबाश, ये है उंगली! उंगली को इंग्लिश में कहते हैं, फिंगर!"),
     "fact": ("Ungliyon se hum pakadte hain, aur likhte bhi hain!", "उंगलियों से हम पकड़ते हैं, और लिखते भी हैं!"),
     "kaam": "पकड़ते · लिखते", "icon": "pencil"},
    {"key": "angootha", "name": ("अंगूठा", "Angootha", "Thumb"), "kind": "blur", "style": "grow", "col": "#FF4F8B",
     "q": ("Shabaashi deni ho, toh kya upar karte hain?", "शाबाशी देनी हो, तो क्या ऊपर करते हैं?"),
     "rev": ("Ekdam sahi, ye hai angootha! Angoothe ko English mein kehte hain, thumb!",
             "एकदम सही, ये है अंगूठा! अंगूठे को इंग्लिश में कहते हैं, थंब!"),
     "fact": ("Angoothe ki madad se, hum cheezein pakad paate hain!", "अंगूठे की मदद से, हम चीजें पकड़ पाते हैं!"),
     "kaam": "पकड़ने में मदद"},
    {"key": "kohni", "name": ("कोहनी", "Kohni", "Elbow"), "kind": "lens", "style": "focus", "col": "#2D9CDB",
     "q": ("Haath beech mein kahan se mudta hai?", "हाथ बीच में कहां से मुड़ता है?"),
     "rev": ("Sahi pehchaana, ye hai kohni! Kohni ko English mein kehte hain, elbow!",
             "सही पहचाना, ये है कोहनी! कोहनी को इंग्लिश में कहते हैं, एल्बो!"),
     "fact": ("Kohni mudti hai, tabhi hum khaana munh tak la paate hain!",
              "कोहनी मुड़ती है, तभी हम खाना मुंह तक ला पाते हैं!"),
     "kaam": "मुड़ती है", "icon": "bend"},
    {"key": "ghutna", "name": ("घुटना", "Ghutna", "Knee"), "kind": "blur", "style": "peel", "col": "#F2A100",
     "q": ("Baithne ke liye, pair kahan se mudta hai?", "बैठने के लिए, पैर कहां से मुड़ता है?"),
     "rev": ("Bahut badhiya, ye hai ghutna! Ghutne ko English mein kehte hain, knee!",
             "बहुत बढ़िया, ये है घुटना! घुटने को इंग्लिश में कहते हैं, नी!"),
     "fact": ("Ghutna mudta hai, toh hum baith paate hain, aur kood bhi paate hain!",
              "घुटना मुड़ता है, तो हम बैठ पाते हैं, और कूद भी पाते हैं!"),
     "kaam": "बैठना · कूदना", "icon": "bend"},
    {"key": "pair", "name": ("पैर", "Pair", "Foot"), "kind": "lens", "style": "grow", "col": "#12A39A",
     "q": ("Chalo daudo! Hum kis se daudte hain?", "चलो दौड़ो! हम किस से दौड़ते हैं?"),
     "rev": ("Shabaash, ye hai pair! Pair ko English mein kehte hain, foot!",
             "शाबाश, ये है पैर! पैर को इंग्लिश में कहते हैं, फुट!"),
     "fact": ("Pair mein bhi, paanch ungliyan hoti hain!", "पैर में भी, पांच उंगलियां होती हैं!"),
     "kaam": "पाँच उंगलियाँ", "count": 5},
]
PK = [c["key"] for c in PARTS]
PT = {c["key"]: c for c in PARTS}
FACE, LIMBS = PK[:7], PK[7:]

# "Chhuo!" game: scene, part key, command (caption, voice), answer (caption, voice)
CHHUO1 = [
    ("c1a", "naak", ("Jaldi se, apni naak chhuo!", "जल्दी से, अपनी नाक छुओ!"), ("Ye rahi naak!", "ये रही नाक!")),
    ("c1b", "kaan", ("Dono haathon se, apne kaan chhuo!", "दोनों हाथों से, अपने कान छुओ!"),
     ("Bahut badhiya! Ye rahe kaan!", "बहुत बढ़िया! ये रहे कान!")),
    ("c1c", "munh", ("Ungli se, apna munh chhuo!", "उंगली से, अपना मुँह छुओ!"), ("Ekdam sahi! Ye raha munh!", "एकदम सही! ये रहा मुंह!")),
    ("c1d", "baal", ("Sir par haath rakho, apne baal chhuo!", "सिर पर हाथ रखो, अपने बाल छुओ!"),
     ("Kamaal kar diya! Ye rahe baal!", "कमाल कर दिया! ये रहे बाल!")),
]
CHHUO2 = [
    ("c2a", "kandha", ("Dono haathon se, apne kandhe chhuo!", "दोनों हाथों से, अपने कंधे छुओ!"),
     ("Shabaash! Ye rahe kandhe!", "शाबाश! ये रहे कंधे!")),
    ("c2b", "kohni", ("Apni kohni chhuo, doosre haath se!", "अपनी कोहनी छुओ, दूसरे हाथ से!"),
     ("Ekdam sahi! Ye rahi kohni!", "एकदम सही! ये रही कोहनी!")),
    ("c2c", "ghutna", ("Thoda jhuko, apne ghutne chhuo!", "थोड़ा झुको, अपने घुटने छुओ!"),
     ("Bahut badhiya! Ye rahe ghutne!", "बहुत बढ़िया! ये रहे घुटने!")),
    ("c2d", "pair", ("Neeche jhuko, apne pair chhuo!", "नीचे झुको, अपने पैर छुओ!"),
     ("Wah, shabaash! Ye rahe pair!", "वाह, शाबाश! ये रहे पैर!")),
]
CHHUO = CHHUO1 + CHHUO2

# Pehchano quiz: scene, part key, photo (a new very tight close-up), question (caption, voice), answer (caption, voice)
QUIZ = [
    ("q1", "aankh", "q_aankh", ("Sawaal number ek! Ye kya hai?", "सवाल नंबर एक! ये क्या है?"),
     ("Sahi jawaab, aankh! Ye aankh ki palkein hain!", "सही जवाब, आंख! ये आंख की पलकें हैं!")),
    ("q2", "kaan", "q_kaan", ("Sawaal number do! Ye kya hai?", "सवाल नंबर दो! ये क्या है?"),
     ("Bilkul sahi, kaan! Ye kaan ka upar wala hissa hai!", "बिल्कुल सही, कान! ये कान का ऊपर वाला हिस्सा है!")),
    ("q3", "angootha", "q_angootha", ("Sawaal number teen! Ye kya hai?", "सवाल नंबर तीन! ये क्या है?"),
     ("Ekdam sahi, angootha! Ye angoothe ki lakeerein hain!", "एकदम सही, अंगूठा! ये अंगूठे की लकीरें हैं!")),
    ("q4", "ghutna", "q_ghutna", ("Sawaal number chaar! Ye kya hai?", "सवाल नंबर चार! ये क्या है?"),
     ("Sahi pehchaana, ghutna! Ye muda hua ghutna hai!", "सही पहचाना, घुटना! ये मुड़ा हुआ घुटना है!")),
    ("q5", "daant", "q_daant", ("Aakhri sawaal! Ye kya hai?", "आखिरी सवाल! ये क्या है?"),
     ("Bahut badhiya, daant! Ye muskuraate hue daant hain!", "बहुत बढ़िया, दांत! ये मुस्कुराते हुए दांत हैं!")),
]

LINES = [
    ("hook", "Chhota haath, bada haath! End mein mazedaar quiz hai, dekhte hain tum kitne naam bata paate ho!",
     "छोटा हाथ, बड़ा हाथ! एंड में मजेदार क्विज है, देखते हैं तुम कितने नाम बता पाते हो!"),
    ("title", "Chalo seekhte hain, hamare sharir ke hisse, Hindi aur English mein!",
     "चलो सीखते हैं, हमारे शरीर के हिस्से, हिंदी और इंग्लिश में!"),
    ("chehra", "Sabse pehle, hamara chehra! Chehra matlab, face!", "सबसे पहले, हमारा चेहरा! चेहरा मतलब, फेस!"),
]


def _part_lines(keys):
    out = []
    for k in keys:
        c = PT[k]
        out += [(f"{k}_q", c["q"][0], c["q"][1]), (k, c["rev"][0], c["rev"][1]), (k, c["fact"][0], c["fact"][1])]
    return out


def _chhuo_lines(game):
    out = []
    for s, _k, (cc, cv), (ac, av) in game:
        out += [(s, cc, cv), (s, ac, av)]
    return out


LINES += _part_lines(FACE)
LINES += [("chhuo1", "Chalo, chhuo khel khelte hain! Jo naam bolun, use chhuo!",
           "चलो, छुओ खेल खेलते हैं! जो नाम बोलूं, उसे छुओ!")]
LINES += _chhuo_lines(CHHUO1)
LINES += [("limbs", "Shabaash! Ab haath aur pair ki baari! Arms and legs!",
           "शाबाश! अब हाथ और पैर की बारी! आर्म्स एंड लेग्स!")]
LINES += _part_lines(LIMBS)
LINES += [("chhuo2", "Phir se chhuo khel! Is baar, haath aur pair!", "फिर से छुओ खेल! इस बार, हाथ और पैर!")]
LINES += _chhuo_lines(CHHUO2)
LINES += [("quiz", "Quiz time! Bahut paas se dekho, aur batao, ye kya hai!",
           "क्विज टाइम! बहुत पास से देखो, और बताओ, ये क्या है!")]
for _q, _k, _ph, (_qc, _qv), (_ac, _av) in QUIZ:
    LINES += [(_q, _qc, _qv), (_q, _ac, _av)]
YAAD = [   # the fourteen names, in four short lists
    ("Pehle bolo baal, phir aankh, phir kaan!", "पहले बोलो बाल, फिर आंख, फिर कान!"),
    ("Phir bolo, naak, munh, daant, jeebh!", "फिर बोलो, नाक, मुंह, दांत, जीभ!"),
    ("Aage bolo, kandha, haath, ungli, angootha!", "आगे बोलो, कंधा, हाथ, उंगली, अंगूठा!"),
    ("Aakhir mein, kohni, ghutna, pair!", "आखिर में, कोहनी, घुटना, पैर!"),
]
LINES += [("yaad", "Shabaash, ab yaad karo, saare chaudah naam!", "शाबाश, अब याद करो, सारे चौदह नाम!")]
LINES += [("yaad", c, v) for c, v in YAAD]
LINES += [
    ("aadat", "Achhi aadat suno! Roz subah aur raat daant saaf karo, aur khaane se pehle haath dho!",
     "अच्छी आदत सुनो! रोज सुबह और रात दांत साफ करो, और खाने से पहले हाथ धो!"),
    ("end", "Bahut badhiya! Tumne chaudah naam seekh liye!", "बहुत बढ़िया! तुमने चौदह नाम सीख लिए!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar padhai ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार पढ़ाई के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = ({c["name"][1].lower() for c in PARTS} | {c["name"][2].lower() for c in PARTS} |
             {"kandhe", "angoothe", "ghutne", "chehra", "face", "chhuo", "quiz", "shabaash", "like", "subscribe",
              "aankhen", "ungliyan", "palkein", "lakeerein"})

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"
_IDX = {s: i for i, (s, _, _) in reversed(list(enumerate(LINES)))}      # first line of each scene
END_LINE = len(LINES) - 1                    # the checked take copied from build/colours (same text, same hash)
F5_SEEDS = {}
F5_SPEEDS = {i: 0.9 for i in range(len(LINES))}
for _j in range(1, 5):
    F5_SPEEDS[_IDX["yaad"] + _j] = 0.8       # the fourteen names, in four short lists
F5_SPEEDS.pop(END_LINE)
# takes picked from candidate runs (whisper-checked): line -> (seed, speed)
# F5-PICK-BEGIN
F5_PICK = {4: (11, 0.8), 13: (11, 0.8), 16: (11, 0.85), 19: (11, 0.8), 22: (11, 0.8), 29: (11, 0.85), 50: (11, 0.8), 53: (3, 0.8), 57: (3, 0.8), 75: (11, 0.9), 76: (7, 0.8), 77: (11, 0.75), 78: (11, 0.75)}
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
PAUSE.update({_IDX[s]: 3.3 for s, *_ in CHHUO})   # chhuo: time to touch (3-2-1)
GAP, SCENE_GAP, CUT_BEFORE = 0.28, 0.42, 0.55
HOLD = {"hook": 0.2, "title": 0.5, "chehra": 0.4, "limbs": 0.4, "chhuo1": 0.3, "chhuo2": 0.3, "quiz": 0.4,
        "yaad": 1.8, "aadat": 0.8, "end": 0.0, **{f"{k}_q": 1.0 for k in PK}, **{k: 0.8 for k in PK},
        **{q: 1.2 for q, *_ in QUIZ}, **{s: 0.9 for s, *_ in CHHUO}}
TAIL = 3.4

# ---------------------------------------------------------------- photos and camera moves
# keys in assets/body_parts/: <k> = the part's real photo (curiosity crop and reveal use the same photo), q_* the quiz
# close-ups, hook, aadat_daant, aadat_haath. A camera move is [[cx, cy, zoom] start, end] in the photo's 0..1 coordinates.
CAM = {}          # the reveal view of each photo (whole part, clear)
QCAM = {}         # the curiosity view (very tight crop) of each part photo
DISC = {}         # [cx, cy, zoom] of the round crops (title, section cards, chhuo, yaad, end card)
# CAMS-BEGIN
# a zoom below 1 shows a tall photo whole on a soft blurred copy of itself (body_parts.js ph())
CAM.update({
    "hook": [[0.42, 0.50, 1.04], [0.38, 0.50, 1.22]],
    "baal": [[0.30, 0.48, 1.05], [0.28, 0.52, 1.20]],
    "aankh": [[0.22, 0.64, 1.70], [0.24, 0.66, 1.95]],
    "kaan": [[0.42, 0.52, 0.56], [0.42, 0.52, 0.64]],
    "naak": [[0.36, 0.45, 1.90], [0.36, 0.46, 2.10]],      # tight on the nose: the eye (top left) stays out
    "munh": [[0.50, 0.50, 1.15], [0.50, 0.50, 1.30]],
    "daant": [[0.50, 0.52, 1.10], [0.50, 0.54, 1.25]],
    "jeebh": [[0.42, 0.56, 1.50], [0.42, 0.59, 1.70]],     # mouth and tongue only, the nose stays out
    "kandha": [[0.28, 0.42, 1.50], [0.28, 0.40, 1.75]],
    "haath": [[0.45, 0.50, 1.00], [0.48, 0.50, 1.12]],
    "ungli": [[0.48, 0.48, 1.00], [0.52, 0.46, 1.12]],
    "angootha": [[0.50, 0.55, 0.55], [0.50, 0.52, 0.62]],
    "kohni": [[0.60, 0.62, 0.60], [0.68, 0.70, 0.72]],
    "ghutna": [[0.55, 0.48, 0.90], [0.55, 0.46, 1.05]],
    "pair": [[0.50, 0.42, 0.52], [0.50, 0.38, 0.60]],
    "q_aankh": [[0.50, 0.48, 1.50], [0.50, 0.48, 1.60]],
    "q_kaan": [[0.45, 0.25, 1.70], [0.45, 0.27, 1.85]],
    "q_angootha": [[0.50, 0.45, 1.30], [0.50, 0.45, 1.40]],   # the ridges; the date stamp (bottom right) stays out
    "q_ghutna": [[0.47, 0.47, 1.80], [0.47, 0.47, 1.90]],
    "q_daant": [[0.40, 0.60, 2.10], [0.40, 0.60, 2.25]],
    "aadat_daant": [[0.45, 0.55, 1.10], [0.40, 0.58, 1.30]],
    "aadat_haath": [[0.62, 0.55, 1.10], [0.62, 0.55, 1.25]],
})
QCAM.update({
    "baal": [[0.30, 0.56, 3.0], [0.30, 0.56, 3.2]],
    "aankh": [[0.30, 0.58, 3.0], [0.30, 0.58, 3.2]],
    "kaan": [[0.42, 0.45, 2.6], [0.42, 0.45, 2.8]],
    "naak": [[0.33, 0.50, 3.2], [0.33, 0.50, 3.4]],
    "munh": [[0.45, 0.55, 2.8], [0.45, 0.55, 3.0]],
    "daant": [[0.60, 0.58, 3.0], [0.60, 0.58, 3.2]],
    "jeebh": [[0.43, 0.66, 3.2], [0.43, 0.66, 3.4]],
    "kandha": [[0.24, 0.38, 3.0], [0.24, 0.38, 3.2]],
    "haath": [[0.35, 0.60, 2.8], [0.35, 0.60, 3.0]],
    "ungli": [[0.82, 0.46, 3.0], [0.82, 0.46, 3.2]],
    "angootha": [[0.56, 0.32, 2.4], [0.56, 0.32, 2.55]],
    "kohni": [[0.82, 0.80, 2.6], [0.82, 0.80, 2.8]],
    "ghutna": [[0.58, 0.40, 2.6], [0.58, 0.40, 2.8]],
    "pair": [[0.40, 0.18, 2.6], [0.40, 0.18, 2.8]],
})
DISC.update({"baal": [0.27, 0.50, 1.5], "aankh": [0.20, 0.66, 2.4], "kaan": [0.43, 0.50, 1.0], "naak": [0.35, 0.45, 2.0],
             "munh": [0.50, 0.52, 1.8], "daant": [0.50, 0.55, 1.6], "jeebh": [0.43, 0.60, 2.0], "kandha": [0.27, 0.40, 1.8],
             "haath": [0.42, 0.50, 1.3], "ungli": [0.70, 0.45, 1.5], "angootha": [0.55, 0.45, 1.3], "kohni": [0.70, 0.75, 1.4],
             "ghutna": [0.55, 0.45, 1.5], "pair": [0.50, 0.30, 1.15]})
# CAMS-END
_D = [[0.5, 0.5, 1.0], [0.5, 0.5, 1.1]]


def _cam(k, d=None):
    return CAM.get(k, d or _D)


def _disc(k):
    return DISC.get(k, [0.5, 0.5, 1.1])


# the short Devanagari question on the curiosity tape (on screen only)
QDEV = {"baal": "कंघी किस में?", "aankh": "किस से देखते हैं?", "kaan": "किस से सुनते हैं?", "naak": "किस से सूंघते हैं?",
        "munh": "किस से खाते हैं?", "daant": "किस से चबाते हैं?", "jeebh": "स्वाद किस से?", "kandha": "बैग कहाँ टाँगते हैं?",
        "haath": "ताली किस से?", "ungli": "गिनती किस पर?", "angootha": "क्या ऊपर करते हैं?", "kohni": "हाथ कहाँ से मुड़ता है?",
        "ghutna": "पैर कहाँ से मुड़ता है?", "pair": "किस से दौड़ते हैं?"}

CHAPTERS = {"hook": "Intro", "chehra": "Chehra: Baal, Aankh, Kaan, Naak", "munh_q": "Chehra: Munh, Daant, Jeebh",
            "chhuo1": "Chhuo khel 1", "limbs": "Haath aur pair: Kandha, Haath, Ungli, Angootha",
            "kohni_q": "Haath aur pair: Kohni, Ghutna, Pair", "chhuo2": "Chhuo khel 2", "quiz": "Pehchano quiz",
            "yaad": "Yaad rakho", "aadat": "Achhi aadat aur bye bye"}


def _build_scenes():
    parts = [[c["key"], *c["name"], c["col"], _disc(c["key"])] for c in PARTS]
    sc = {"hook": {"photo": "hook", "cam": _cam("hook")},
          "title": {"parts": parts},
          "chehra": {"keys": FACE}, "limbs": {"keys": LIMBS},
          "chhuo1": {"keys": [k for _s, k, *_ in CHHUO1]}, "chhuo2": {"keys": [k for _s, k, *_ in CHHUO2]},
          "quiz": {}, "yaad": {},
          "aadat": {"p1": "aadat_daant", "cam1": _cam("aadat_daant"), "p2": "aadat_haath", "cam2": _cam("aadat_haath")},
          "end": {}}
    prev = None
    for n, c in enumerate(PARTS):
        k = c["key"]
        assert c["style"] != prev, f"two {c['style']} reveals in a row at {k}"
        prev = c["style"]
        base = {"n": n, "key": k, "limb": n >= 7, "kind": c["kind"], "style": c["style"], "col": c["col"],
                "name": list(c["name"]), "eng0": c["name"][2].split()[0].lower(), "photo": k,
                "camq": QCAM.get(k, [[0.5, 0.5, 2.2], [0.5, 0.5, 2.35]]), "camw": _cam(k), "qdev": QDEV[k], "disc": _disc(k)}
        sc[f"{k}_q"] = dict(base)
        sc[k] = dict(base, cut="hard", kaam=c["kaam"], count=c.get("count"), icon=c.get("icon"))
    for gn, (s, k, _c, _a) in enumerate(CHHUO):
        sc[s] = {"gn": gn % 4 + 1, "round": 1 if gn < 4 else 2, "key": k, "photo": k, "cam": _cam(k),
                 "col": PT[k]["col"], "name": list(PT[k]["name"]), "disc": _disc(k)}
    for qn, (q, k, ph, _q, _a) in enumerate(QUIZ, 1):
        sc[q] = {"qn": qn, "photo": ph, "cam": _cam(ph), "col": PT[k]["col"], "name": list(PT[k]["name"]),
                 "key": k, "disc": _disc(k)}
    for s, v in sc.items():
        v["brand"] = False
        if s in CHAPTERS:
            v["chapter"] = CHAPTERS[s]
    return sc


SCENES = _build_scenes()

# photos (Wikimedia Commons; licences checked with the Commons API): the files live in assets/body_parts/ (not in git).
# Only public domain, CC0 and CC BY. Credits: episodes/body_parts_credits.txt.
# ASSETS-BEGIN
ASSETS = {
    "hook": ("File:A child reaching for an adult hand.jpg", "CC BY 2.0", "Luis Levrato"),
    "baal": ("File:Braided Hair (Unsplash).jpg", "CC0", "Pete Bellis"),
    "aankh": ("File:Human eye 1.jpg", "CC0", "Nayan j Nath"),
    "kaan": ("File:Lharina耳朵.jpg", "CC0", "Anemone123"),
    "naak": ("File:Human Nose.JPG", "Public domain", "Faceofwiki"),
    "munh": ("File:Mouth and lips (21130060419).jpg", "CC0", "StockyPics"),
    "daant": ("File:Deciduous teeths.jpg", "Public domain", "Sebastian Wallroth"),
    "jeebh": ("File:Woman Sticking Out Tongue.jpg", "CC0", "Lezlie Rewatch"),
    "kandha": ("File:Hiking Through A Forest (Unsplash).jpg", "CC0", "Noah Silliman"),
    "haath": ("File:Mehndi tatoo for wedding in India.jpg", "CC0", "DADEVAL"),
    "ungli": ("File:Hand - Index finger.jpg", "Public domain", "Coolgirly88 at English Wikipedia"),
    "angootha": ("File:Liam Thumb.jpg", "CC0", "Bwyell80"),
    "kohni": ("File:Elbow (body).jpg", "Public domain", "אנדר-ויק"),
    "ghutna": ("File:Woman sits on a pink towel with legs crossed in a room.jpg", "CC BY 2.0", "Shixart1985"),
    "pair": ("File:Human feet and black trousers.jpg", "CC0", "Mn1203"),
    "q_aankh": ("File:Close-up of human eyelashes.jpg", "CC BY 2.0", "Ivan Radic"),
    "q_kaan": ("File:Lharina耳朵.jpg", "CC0", "Anemone123"),
    "q_angootha": ("File:HK asian 亞洲人 手指公 human thumb 指模 fingerprint September 2024 R12S 01.jpg", "CC0", "BioMicroV 002 JL"),
    "q_ghutna": ("File:A knee massage for recovery.jpg", "CC BY 2.0", "Shixart1985"),
    "q_daant": ("File:Deciduous teeths.jpg", "Public domain", "Sebastian Wallroth"),
    "aadat_daant": ("File:Toothbrush, Toothpaste, Dental Care (571741) (cropped).jpg", "CC0", "Steve Buissinne"),
    "aadat_haath": ("File:Hand washing man.jpg", "CC0", "MarkBuckawicki"),
}
# ASSETS-END
CLIP_CREDITS = []
SOUND_CREDITS = []


# ---------------------------------------------------------------- music: an original bed (not the engine's)
SR_M = 44100
_CACHE = {}


def _hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def _glock(f, dur=1.1):
    """a toy glockenspiel bar: a bright fundamental with the bar's inharmonic overtones (2.76, 5.40) dying fast"""
    key = ("g", round(f, 2))
    if key not in _CACHE:
        t = np.arange(int(dur * SR_M)) / SR_M
        x = (np.sin(2 * np.pi * f * t) * np.exp(-t / 0.5) + 0.45 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.09)
             + 0.18 * np.sin(2 * np.pi * f * 5.40 * t) * np.exp(-t / 0.03))
        _CACHE[key] = x * np.minimum(1, t / 0.001)
    return _CACHE[key]


def _pizz(f, dur=0.5):
    """a plucked string (Karplus-Strong, a soft darker pluck, like pizzicato)"""
    key = ("p", round(f, 2))
    if key not in _CACHE:
        n, p = int(dur * SR_M), max(2, int(SR_M / f))
        R = np.random.default_rng(int(f * 7))
        buf = np.convolve(R.uniform(-1, 1, p), np.ones(3) / 3, mode="same")
        out = np.zeros(n)
        for i in range(n):
            out[i] = buf[i % p]
            buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.989
        _CACHE[key] = out * np.exp(-np.arange(n) / SR_M / 0.22)
    return _CACHE[key]


def _drum(kind):
    """soft hand drums: 'lo' a round low thump with a falling pitch, 'hi' a short ringing tap, 'sn' a finger snap"""
    if ("d", kind) in _CACHE:
        return _CACHE[("d", kind)]
    import music as M
    if kind == "lo":
        t = np.arange(int(0.35 * SR_M)) / SR_M
        f = 95 + 70 * np.exp(-t / 0.05)
        x = np.sin(2 * np.pi * np.cumsum(f) / SR_M) * np.exp(-t / 0.16)
    elif kind == "hi":
        t = np.arange(int(0.3 * SR_M)) / SR_M
        x = (np.sin(2 * np.pi * 410 * t) * np.exp(-t / 0.09) + 0.4 * np.sin(2 * np.pi * 860 * t) * np.exp(-t / 0.04))
        x += 0.25 * M.band_noise(0.3, 2000, 6000, 17)[: len(t)] * np.exp(-t / 0.01)
    else:
        nz = M.band_noise(0.12, 1800, 7000, 23)
        t = np.arange(len(nz)) / SR_M
        x = nz * np.exp(-t / 0.018)
    _CACHE[("d", kind)] = x * np.minimum(1, np.arange(len(x)) / SR_M / 0.002)
    return _CACHE[("d", kind)]


def music_for(total, tl, hits=()):
    """Cheerful original bed in D major at 96 bpm, straight (not swung) eighths: plucked pizzicato chords on the
    off-beats, a toy-glockenspiel tune built from two-bar call-and-answer phrases made with a seeded random walk on the
    D major pentatonic (so it is no known melody, and not any body-parts song), a walking pizzicato bass, soft hand
    drums (low on 1 and the 'and' of 2, a tap on 3) and finger snaps on 2 and 4. Chords D G Bm A, then G D A D in the
    games. Each chapter gets its own tune (a new seed) and starts with a little glockenspiel sparkle."""
    if tl.get("slug") not in (None, SLUG):
        return _ENGINE_MUSIC(total, tl, hits)
    import music as M
    SR, beat = SR_M, 60 / 96
    bar = 4 * beat
    n = int((total + 3) * SR)
    out = np.zeros((n, 2))
    PROG = [[(38, [62, 66, 69]), (43, [62, 67, 71]), (47, [62, 66, 71]), (45, [61, 64, 69])],     # D G Bm A
            [(43, [62, 67, 71]), (38, [62, 66, 69]), (45, [61, 64, 69]), (38, [62, 66, 69])]]     # G D A D
    penta = [74, 76, 78, 81, 83, 86, 88, 90]          # D E F# A B (D major pentatonic)
    chs = tl.get("chapters", [{"t0": 0.0, "title": "Intro"}])
    starts = [c["t0"] for c in chs]
    game = {k for k, c in enumerate(chs) if "khel" in c["title"].lower() or "quiz" in c["title"].lower()}
    tune = {}
    for b in range(int(total / bar) + 2):
        t0 = b * bar
        if t0 > total:
            break
        sec = max([k for k, s in enumerate(starts) if s <= t0 + 0.01] or [0])
        root, notes = PROG[1 if sec in game else 0][b % 4]
        fin = min(1.0, (b + 1) / 2)
        for k in range(4):                           # bass walk: root, fifth, octave, fifth
            f = _hz(root + [0, 7, 12, 7][k])
            M.put(out, _pizz(f, 0.5) * 0.11 * fin, t0 + k * beat, pan=-0.1)
        for k, kind in ((0, "lo"), (1.5, "lo"), (2, "hi"), (3.5, "hi")):
            M.put(out, _drum(kind) * (0.11 if kind == "lo" else 0.05) * fin, t0 + k * beat, pan=0.15 if kind == "hi" else 0)
        for k in (1, 3):
            M.put(out, _drum("sn") * 0.07 * fin, t0 + k * beat, pan=0.35)
        if b >= 1:                                   # pizzicato chord on every off-beat
            for e in range(4):
                for j, m in enumerate(notes):
                    M.put(out, _pizz(_hz(m), 0.35) * 0.028 * fin, t0 + (e + 0.5) * beat + j * 0.006, pan=0.35 - 0.12 * j)
        if b >= 2:                                   # the glockenspiel tune: a two-bar call, a two-bar answer
            ph = (sec, (b // 4) % 2)
            if ph not in tune:
                R = np.random.default_rng(7310 + 37 * sec + ph[1])
                i, call = int(R.integers(2, 5)), []
                for s in range(16):
                    if R.random() < (0.7 if s % 2 == 0 else 0.25):
                        i = int(np.clip(i + R.choice([-1, 1, 1, 2, -2, 0]), 0, len(penta) - 1))
                        call.append((s, penta[i]))
                ans = [(s, penta[int(np.clip(penta.index(m) + (1 if s < 12 else -1), 0, len(penta) - 1))]) for s, m in call]
                if ans:
                    ans[-1] = (ans[-1][0], penta[0] if (b // 2) % 2 else penta[3])     # answers land home
                tune[ph] = (call, ans)
            call, ans = tune[ph]
            seq = call if (b // 2) % 2 == 0 else ans
            off = 8 * (b % 2)
            for s, m in seq:
                if off <= s < off + 8:
                    e = s - off
                    M.put(out, _glock(_hz(m)) * 0.05, t0 + e * beat / 2, pan=-0.3 + 0.6 * ((s % 5) / 4))
    for s in starts[1:]:                             # a sparkle into each chapter
        for j, m in enumerate([86, 90, 93, 98]):
            M.put(out, _glock(_hz(m), 0.9) * 0.04, s - 0.35 + j * 0.07, pan=0.5 - 0.3 * j)
    tt = np.arange(n) / SR
    out *= (np.clip(tt / 1.0, 0, 1) * np.clip((total + 0.3 - tt) / 2.5, 0, 1))[:, None]
    return out[: int(total * SR)]


_ENGINE_MUSIC = _LF.music
_LF.music = music_for       # build.py imports longform after this episode: it gets this bed


# ---------------------------------------------------------------- sound effects
def _boing(g=0.1):
    """a soft rising 'bloop' for a sticker landing"""
    t = np.arange(int(0.16 * SR_M)) / SR_M
    f = 380 + 900 * (t / 0.16) ** 0.7
    return np.sin(2 * np.pi * np.cumsum(f) / SR_M) * np.exp(-t / 0.06) * np.minimum(1, t / 0.004) * g


def _peel(g=0.1, seed=3):
    import music as M
    nz = M.band_noise(0.35, 2500, 9000, seed)
    t = np.arange(len(nz)) / SR_M
    return nz * np.sin(np.pi * np.clip(t / 0.35, 0, 1)) ** 1.5 * (0.6 + 0.4 * np.sin(2 * np.pi * 37 * t)) * g


def sfx(put, tl, kw, M):
    sc, L = tl["scenes"], tl["lines"]
    note = lambda m, g=0.08, t=0.0, pan=0.0: put(_glock(_hz(m)) * g, t, pan=pan)
    t0 = sc["hook"]["t0"]
    put(M.pop(0.14), t0 + 0.4)
    put(_boing(0.1), kw(tl, "hook", "quiz") - 0.2, pan=0.1)
    put(_boing(0.08), kw(tl, "hook", "naam") - 0.2, pan=-0.1)
    tt = sc["title"]["t0"]
    put(M.pop(0.14), tt + 0.15)
    for i in range(14):                                    # the fourteen round photos
        note(penta_note(i), 0.045, tt + 0.7 + i * 0.06, pan=-0.6 + 0.09 * i)
    for s in ("chehra", "limbs"):
        put(M.whoosh(0.1), sc[s]["t0"] + 0.05)
        for i in range(7):
            note(penta_note(i + 3), 0.04, sc[s]["t0"] + 0.5 + i * 0.08, pan=-0.5 + 0.16 * i)
    for n, c in enumerate(PARTS):
        k = c["key"]
        q0, r0 = sc[f"{k}_q"]["t0"], sc[k]["t0"]
        put(M.pop(0.11), q0 + 0.35, pan=-0.3)              # the lens / blur and the "?" bubble
        put(_boing(0.07), q0 + 0.6, pan=0.4)
        if c["style"] == "peel":
            put(_peel(0.09, 11 + n), r0 + 0.02)
        elif c["style"] == "tiles":
            for i in range(6):
                put(M.click(0.12), r0 + 0.05 + i * 0.07, pan=-0.5 + 0.2 * i)
        else:
            put(M.whoosh(0.12), r0 + 0.0)
        for j, m in enumerate([81, 86, 90, 93]):
            note(m, 0.06, r0 + 0.12 + j * 0.06, pan=0.2 * j - 0.3)
        na = kw(tl, k, c["name"][1].lower()) - 0.25
        put(_boing(0.1), na + 0.05, pan=0.5)               # the name sticker lands
        put(M.pop(0.1), kw(tl, k, c["name"][2].split()[0].lower()) - 0.15, pan=0.5)
        l2 = L[sc[k]["line"] + 1]["s"]
        put(M.pop(0.12), l2 - 0.25, pan=-0.3)              # the "kaam" sticker
        put(M.ding(0.06), l2 - 0.05, pan=0.4)
        if c.get("count"):
            for i in range(min(5, c["count"])):
                note(penta_note(i + 4), 0.05, l2 + 0.25 + i * 0.22, pan=-0.4 + 0.2 * i)
    for g in ("chhuo1", "chhuo2"):
        put(M.pop(0.14), sc[g]["t0"] + 0.15)
        put(_boing(0.1), sc[g]["t0"] + 0.5)
    for s, k, *_ in CHHUO:                                 # chhuo: tick-tock 3-2-1, then the photo lights up
        rv = L[sc[s]["line"] + 1]["s"] - 0.05
        put(M.pop(0.12), sc[s]["t0"] + 0.1)
        for i in range(3):
            put(M.click(0.3 if i % 2 == 0 else 0.22), rv - 3 + i, pan=0.3 * (-1) ** i)
        put(M.ding(0.15), rv)
        for j, m in enumerate([86, 90, 93, 98]):
            note(m, 0.06, rv + 0.05 + j * 0.05, pan=-0.3 + 0.2 * j)
    for i in range(5):
        put(M.pop(0.11), sc["quiz"]["t0"] + 0.6 + i * 0.13, pan=-0.4 + 0.2 * i)
    for q, *_ in QUIZ:                                     # quiz: tick-tock 3-2-1, then a ding and the sticker
        rv = L[sc[q]["line"] + 1]["s"] - 0.05
        put(M.pop(0.12), sc[q]["t0"] + 0.35)
        for i in range(3):
            put(M.click(0.3 if i % 2 == 0 else 0.22), rv - 3 + i, pan=0.3 * (-1) ** i)
        put(M.ding(0.15), rv)
        put(_boing(0.1), rv + 0.1, pan=0.5)
    for i, c in enumerate(PARTS):                          # yaad rakho: a rising note as each photo lights
        note(penta_note(i), 0.08, kw(tl, "yaad", c["name"][1].lower()) - 0.1, pan=-0.6 + 0.09 * i)
    a0 = sc["aadat"]["t0"]
    put(M.pop(0.13), kw(tl, "aadat", "daant") - 0.3, pan=-0.4)
    put(M.pop(0.13), kw(tl, "aadat", "haath") - 0.3, pan=0.4)
    put(_peel(0.05, 41), a0 + 0.3)
    lk, sb = kw(tl, "end", "like") - 0.2, kw(tl, "end", "subscribe") - 0.25
    put(M.pop(0.15), lk)
    put(M.click(0.4), lk + 0.75)
    put(M.pop(0.15), sb)
    put(M.click(0.4), sb + 0.7)


def penta_note(i):
    """the i-th note going up the D major pentatonic from D4"""
    pen = [62, 64, 66, 69, 71]
    return pen[i % 5] + 12 * (i // 5)
