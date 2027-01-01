"""Long video (16:9): "Hindi Rhymes for LKG: 5 mazedaar original chants" for toddlers and LKG kids (2-6) and their
parents. Made for kids. Realistic look: real Wikimedia Commons / NASA photos and real video clips with gentle camera
moves; the words and badges are clean bold graphics in bright colours. No cartoons, no drawn faces.

FORMAT = "long" (1920x1080, 30 fps), built like episodes/hindi_ginti_1_10.py; every scene is drawn by hand in
episodes/hindi_rhymes_lkg.js. Devanagari text uses Baloo 2 ExtraBold (SIL OFL 1.1), loaded by the .js from
assets/hindi_swar/fonts/.

Everything here is original: the five chants' words (written for this video, not taken or adapted from any known
rhyme or film song), the beat and the little tunes (made with numpy below, not any known melody).
F5 cannot sing, so every rhyme is a rhythmic CHANT on a steady beat:
  bar = 4 beats; a lyric line is one bar: its first half lands on beat 1, its second half on beat 3.
  Each chant: verse (2 lines), refrain (2 lines), two action bars, verse (2 lines), refrain again, two action bars.
  The chant voice is ONE line, assembled by a scratch script from separate checked F5 takes (one take per lyric
  line, cut at its comma) placed on the beat grid, and saved under the file name build.py expects.

Rounds:
  Intro: the promise ("5 mazedaar rhymes!"), quick flashes of the five real things, the quiz promise, the title.
  Five chants: Haathi, Titli, Baarish, Bandar, Chaand aur taare. Each: a name card, the chant (every half-line's
  photo or clip pops in on its beat; the line in Devanagari, the Roman in the captions), one action shown big
  (pair uthaao, haath hilao, taali bajao, kood lagao, taare gino), then one checked true fun fact.
  Kaun tha? quiz: four real close-ups / sounds, "ye kis rhyme mein tha?", a 3-2-1 countdown, the answer.
  End card: LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell; made for kids).
"""
import hashlib
import os

import numpy as np

import longform as _LF          # the episode adds its own chant grooves to the engine's music (see music_for below)

TITLE = "Hindi Rhymes for LKG: 5 mazedaar chants"
OUT_NAME = "hindi_rhymes_for_lkg_masti_lab.mp4"
SLUG = "hindi_rhymes_lkg"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # no bell anywhere, no "comment karo"

_HERE = os.path.dirname(os.path.abspath(__file__))
_ROOT = os.path.dirname(_HERE)

# ---------------------------------------------------------------- the five chants (original words)
# each lyric line: ((Roman half 1, Devanagari half 1), (Roman half 2, Devanagari half 2))
# verse lines 0-3 (two couplets), refrain lines 0-1; the action is the refrain's second line
RHYMES = [
    {"key": "haathi", "name": ("हाथी", "Haathi", "Elephant"), "col": "#1E88E5", "bpm": 100,
     "act": ("PAIR UTHAAO!", "stomp", "पैर उठाओ!"),
     "intro": ("Rhyme number ek, haathi! Haathi nahaane chala!", "राइम नंबर एक, हाथी! हाथी नहाने चला!"),
     "verse": [(("Bhaari bhaari,", "भारी भारी,"), ("pair uthaata,", "पैर उठाता,")),
               (("Haathi nadi pe,", "हाथी नदी पे,"), ("nahaane jaata!", "नहाने जाता!")),
               (("Sir pe paani,", "सिर पे पानी,"), ("peeth pe paani,", "पीठ पे पानी,")),
               (("Haathi karta,", "हाथी करता,"), ("khoob shaitaani!", "खूब शैतानी!"))],
     "refrain": [(("Soond uthaao,", "सूंड उठाओ,"), ("paani udaao,", "पानी उड़ाओ,")),
                 (("Dham dham dham,", "धम धम धम,"), ("pair uthaao!", "पैर उठाओ!"))],
     "fact": ("Pata hai? Haathi soond mein paani bharkar, peeta bhi hai, aur nahaata bhi hai!",
              "पता है? हाथी सूंड में पानी भरकर, पीता भी है, और नहाता भी है!"),
     "fact_src": "Smithsonian's National Zoo, Asian elephant: https://nationalzoo.si.edu/animals/asian-elephant"},
    {"key": "titli", "name": ("तितली", "Titli", "Butterfly"), "col": "#E91E8C", "bpm": 106,
     "act": ("HAATH HILAAO!", "wave", "हाथ हिलाओ!"),
     "intro": ("Rhyme number do, titli! Phoolon pe, titli aayi!", "राइम नंबर दो, तितली! फूलों पे, तितली आई!"),
     "verse": [(("Phool pe baithi,", "फूल पे बैठी,"), ("chhoti titli,", "छोटी तितली,")),
               (("Pankh hilaaye,", "पंख हिलाए,"), ("neeli peeli!", "नीली पीली!")),
               (("Phoolon ka ras,", "फूलों का रस,"), ("peeti jaaye,", "पीती जाए,")),
               (("Dhoop mein baith,", "धूप में बैठ,"), ("pankh phailaaye!", "पंख फैलाए!"))],
     "refrain": [(("Dono haath,", "दोनों हाथ,"), ("pankh banaao,", "पंख बनाओ,")),
                 (("Phar phar phar,", "फर फर फर,"), ("haath hilaao!", "हाथ हिलाओ!"))],
     "fact": ("Pata hai? Titli apne pairon se, swaad pehchaanti hai!", "पता है? तितली अपने पैरों से, स्वाद पहचानती है!"),
     "fact_src": "National Geographic, Some insects taste with their feet: "
                 "https://www.nationalgeographic.com/animals/article/insects-butterflies-anatomy-senses-animals"},
    {"key": "baarish", "name": ("बारिश", "Baarish", "Rain"), "col": "#00A0B4", "bpm": 104,
     "act": ("TAALI BAJAAO!", "clap", "ताली बजाओ!"),
     "intro": ("Rhyme number teen, baarish! Chhatri taiyaar?", "राइम नंबर तीन, बारिश! छतरी तैयार?"),
     "verse": [(("Kaale baadal,", "काले बादल,"), ("gad gad bole,", "गड़ गड़ बोले,")),
               (("Boond giri to,", "बूंद गिरी तो,"), ("patte dole!", "पत्ते डोले!")),
               (("Ped nahaaye,", "पेड़ नहाए,"), ("phool nahaaye,", "फूल नहाए,")),
               (("Mendhak khush ho,", "मेंढक खुश हो,"), ("gaana gaaye!", "गाना गाए!"))],
     "refrain": [(("Chhatri kholo,", "छतरी खोलो,"), ("baahar aao,", "बाहर आओ,")),
                 (("Tap tap tap,", "टप टप टप,"), ("taali bajaao!", "ताली बजाओ!"))],
     "fact": ("Pata hai? Baarish ki chhoti boondein, aansoo jaisi nahin, gol gol hoti hain!",
              "पता है? बारिश की छोटी बूंदें, आंसू जैसी नहीं, गोल गोल होती हैं!"),
     "fact_src": "NASA GPM, Are raindrops really shaped like teardrops?: "
                 "https://gpm.nasa.gov/resources/faq/are-raindrops-really-shaped-teardrops"},
    {"key": "bandar", "name": ("बंदर", "Bandar", "Monkey"), "col": "#FF8A00", "bpm": 110,
     "act": ("KOOD LAGAAO!", "jump", "कूद लगाओ!"),
     "intro": ("Rhyme number chaar, bandar! Koodne ko taiyaar?", "राइम नंबर चार, बंदर! कूदने को तैयार?"),
     "verse": [(("Daali daali,", "डाली डाली,"), ("koode bandar,", "कूदे बंदर,")),
               (("Upar neeche,", "ऊपर नीचे,"), ("baahar andar!", "बाहर अंदर!")),
               (("Bachcha bandar,", "बच्चा बंदर,"), ("maa se chipka,", "माँ से चिपका,")),
               (("Maa ke pet se,", "माँ के पेट से,"), ("kaskar latka!", "कसकर लटका!"))],
     "refrain": [(("Peela kela,", "पीला केला,"), ("chheel ke khaao,", "छील के खाओ,")),
                 (("Bandar jaise,", "बंदर जैसे,"), ("kood lagaao!", "कूद लगाओ!"))],
     "fact": ("Pata hai? Bandar sirf kela nahin khaate, woh phal, beej aur jadein bhi khaate hain!",
              "पता है? बंदर सिर्फ केला नहीं खाते, वो फल, बीज और जड़ें भी खाते हैं!"),
     "fact_src": "National Geographic, Rhesus monkey: https://www.nationalgeographic.com/animals/mammals/facts/rhesus-macaque"},
    {"key": "chaand", "name": ("चाँद", "Chaand", "Moon"), "col": "#7B4DFF", "bpm": 100,
     "act": ("TAARE GINO!", "count", "तारे गिनो!"),
     "intro": ("Rhyme number paanch, chaand aur taare! Raat ho gayi!", "राइम नंबर पाँच, चाँद और तारे! रात हो गई!"),
     "verse": [(("Raat hui to,", "रात हुई तो,"), ("chaand nikla,", "चाँद निकला,")),
               (("Gol gol sa,", "गोल गोल सा,"), ("ujla ujla!", "उजला उजला!")),
               (("Chaand ne bola,", "चाँद ने बोला,"), ("so jaao,", "सो जाओ,")),
               (("Meethe meethe,", "मीठे मीठे,"), ("sapne paao!", "सपने पाओ!"))],
     "refrain": [(("Upar dekho,", "ऊपर देखो,"), ("kitne taare,", "कितने तारे,")),
                 (("Ungli se,", "उंगली से,"), ("gin lo saare!", "गिन लो सारे!"))],
     "fact": ("Pata hai? Chaand khud nahin chamakta, woh Sooraj ki roshni se chamakta hai!",
              "पता है? चाँद खुद नहीं चमकता, वो सूरज की रोशनी से चमकता है!"),
     "fact_src": "NASA Space Place, All About the Moon: https://spaceplace.nasa.gov/all-about-the-moon/en/"},
]
RK = [r["key"] for r in RHYMES]
RH = {r["key"]: r for r in RHYMES}

# the bars of every chant: ("v", verse line) / ("r", refrain line) / ("act", None) = the action bar (music only)
BARS = [("v", 0), ("v", 1), ("r", 0), ("r", 1), ("act", None), ("act", None),
        ("v", 2), ("v", 3), ("r", 0), ("r", 1), ("act", None), ("act", None)]
CHANT_BEATS = 4 * len(BARS)      # 48 beats, then a final hit on beat 48
CHANT_LEAD = 0.04                # build.py trims silence but keeps 40 ms before the first sound
PRE_BEATS = 8                    # the groove starts two bars before the voice (under the name card, then a 1-2-3-4)


def beat_len(key):
    return 60.0 / RH[key]["bpm"]


def chant_grid(key):
    """(beat from the chant line start, kind, (part, line index, half)) for every sung half-line."""
    g = []
    for b, (part, li) in enumerate(BARS):
        if part == "act":
            continue
        for h in (0, 1):
            g.append((4 * b + 2 * h, "half", (part, li, h)))
    return g


def _halves(key, roman=True):
    r = RH[key]
    out = []
    for _b, _k, (part, li, h) in chant_grid(key):
        pair = (r["verse"] if part == "v" else r["refrain"])[li][h]
        out.append(pair[0] if roman else pair[1])
    return out


def _caption(key):
    words = " ".join(_halves(key, True))
    return words[0].upper() + words[1:]


LINES = [
    ("hook", "Aaj gaayenge, paanch mazedaar rhymes!", "आज गाएंगे, पाँच मजेदार राइम्स!"),
    ("hook", "Haathi, titli, baarish, bandar, aur chaand!", "हाथी, तितली, बारिश, बंदर, और चाँद!"),
    ("hook", "End mein quiz bhi hai! Taiyaar?", "एंड में क्विज भी है! तैयार?"),
    ("title", "Chalo, gaao mere saath! Taali bajao!", "चलो, गाओ मेरे साथ! ताली बजाओ!"),   # the checked take from hindi_swar
]
for _r in RHYMES:
    _k = _r["key"]
    LINES += [
        (f"{_k}_in", _r["intro"][0], _r["intro"][1]),
        (_k, _caption(_k), " ".join(_halves(_k, False))),        # audio: assembled from the line takes on the beat
        (f"{_k}_f", _r["fact"][0], _r["fact"][1]),
    ]

# Kaun tha? quiz: key, rhyme, kind (photo close-up / sound), question (caption, voice), answer (caption, voice)
QUIZ = [
    ("q1", "titli", "photo", ("Bahut paas se dekho! Ye kis rhyme mein tha?", "बहुत पास से देखो! ये किस राइम में था?"),
     ("Titli! Ye titli ka pankh hai!", "तितली! ये तितली का पंख है!")),
    ("q2", "baarish", "sound", ("Ab ye awaaz suno! Ye kis rhyme mein thi?", "अब ये आवाज सुनो! ये किस राइम में थी?"),
     ("Baarish! Ye baarish ki awaaz thi!", "बारिश! ये बारिश की आवाज थी!")),
    ("q3", "haathi", "photo", ("Ye lambi si cheez, kis rhyme mein thi?", "ये लंबी सी चीज, किस राइम में थी?"),
     ("Haathi! Ye haathi ki soond hai!", "हाथी! ये हाथी की सूंड है!")),
    ("q4", "chaand", "photo", ("Aakhri sawaal! Ye gol gaddhe, kis rhyme mein the?", "आखिरी सवाल! ये गोल गड्ढे, किस राइम में थे?"),
     ("Chaand! Tum toh champion ho!", "चाँद! तुम तो चैंपियन हो!")),
]
LINES += [("quiz", "Quiz time! Batao, ye kis rhyme mein tha?", "क्विज टाइम! बताओ, ये किस राइम में था?")]
for _q, _rk, _kind, (_qc, _qv), (_ac, _av) in QUIZ:
    LINES += [(_q, _qc, _qv), (_q, _ac, _av)]
LINES += [
    ("end", "Shabaash! Tumne paanch rhymes gaayin!", "शाबाश! तुमने पाँच राइम्स गाईं!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar padhai ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार पढ़ाई के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"haathi", "titli", "baarish", "bandar", "chaand", "taare", "quiz", "shabaash", "like", "subscribe",
             "rhyme", "rhymes", "champion"}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"
_IDX = {s: i for i, (s, _, _) in reversed(list(enumerate(LINES)))}      # first line of each scene
ASSEMBLED = [_IDX[k] for k in RK]
REUSED = [_IDX["title"], len(LINES) - 1]   # copied checked takes (the gaao line, the end line) from build/hindi_swar
F5_SEEDS = {}
F5_SPEEDS = {i: 0.88 for i in range(len(LINES))}
F5_SPEEDS.update({_IDX[f"{k}_f"]: 0.85 for k in RK})                     # the fun facts: calm and clear
F5_SPEEDS.update({_IDX[q] + 1: 0.85 for q, *_ in QUIZ})                  # quiz answers
F5_SPEEDS[_IDX["title"]] = 0.8              # as in hindi_swar, so the copied take keeps its file name
for _i in ASSEMBLED + [len(LINES) - 1]:
    F5_SPEEDS.pop(_i, None)
F5_SPEEDS[1] = 0.8                          # the five names: at 0.88 F5 dropped the first one (haathi) in every take
F5_SEEDS[_IDX["q2"] + 1] = 3                # "बारिश! ये बारिश की आवाज थी!": seed 3 said every word (7 and 11: "आवाज ती")

# the chant line takes (scratch F5 jobs, not build.py): one take per lyric line, "half 1, half 2!"
CHANT_TAKE_SPEED = 0.95


def take_text(key, part, li):
    r = RH[key]
    (a, b) = (r["verse"] if part == "v" else r["refrain"])[li]
    return f"{a[1]} {b[1].rstrip(',!')}!"


# ---------------------------------------------------------------- timing
def _vname(i):
    hindi = LINES[i][2]
    extra = (f"seed{F5_SEEDS[i]}" if i in F5_SEEDS else "") + (f"speed{F5_SPEEDS[i]}" if i in F5_SPEEDS else "")
    h = hashlib.md5(("f5" + f"{F5_VOICE}{1.05}" + hindi + extra).encode()).hexdigest()[:8]
    return os.path.join(_ROOT, "build", SLUG, "voice", f"f5_{i:02d}_{h}.wav")


def _chant_len(key):
    """Trimmed length of the assembled chant line (as build.py will see it); an estimate before it exists."""
    p = _vname(_IDX[key])
    B = beat_len(key)
    if os.path.exists(p):
        try:
            import soundfile as sf
            a, sr = sf.read(p, dtype="float32")
            idx = np.where(np.abs(a) > 0.012)[0]
            if len(idx):
                return (min(len(a), idx[-1] + int(0.04 * sr)) - max(0, idx[0] - int(0.04 * sr))) / sr
        except Exception:
            pass
    return 34 * B + CHANT_LEAD + 0.85


PAUSE = {_IDX[q]: 3.3 for q, *_ in QUIZ}          # quiz: thinking time (3-2-1)
GAP, SCENE_GAP, CUT_BEFORE = 0.3, 0.45, 0.7
INTRO_HOLD = {k: 4 * beat_len(k) + 0.35 for k in RK}   # name card line end -> beat 0: the 1-2-3-4 count-in bar
HOLD = {"hook": 0.3, "title": 0.6, "quiz": 0.5, **{q: 1.5 for q, *_ in QUIZ}, "end": 0.0,
        **{f"{k}_in": INTRO_HOLD[k] - SCENE_GAP for k in RK},
        **{k: CHANT_BEATS * beat_len(k) + CHANT_LEAD - _chant_len(k) + 0.9 for k in RK},
        **{f"{k}_f": 1.2 for k in RK}}
TAIL = 3.4


def chant_t0(tl, key):
    """Absolute time of beat 0 of a chant (the first half-line's onset)."""
    return tl["lines"][_IDX[key]]["s"] + CHANT_LEAD


def chant_span(tl, key):
    t0, B = chant_t0(tl, key), beat_len(key)
    return t0 - PRE_BEATS * B, t0 + CHANT_BEATS * B


# ---------------------------------------------------------------- what shows on every bar
# VIS[key] = for each of the 12 bars: [photo key or "clip:segment", [cx, cy, zoom] at the bar start, [cx, cy, zoom] at its end]
VIS = {
    "haathi": [["h_walk", [0.36, 0.62, 1.25], [0.38, 0.6, 1.38]],        # bhaari bhaari, pair uthaata
               ["h_spray", [0.5, 0.55, 1.0], [0.52, 0.55, 1.12]],        # nadi pe nahaane jaata
               ["h_spray", [0.47, 0.42, 1.45], [0.47, 0.36, 1.65]],      # soond uthaao, paani udaao
               ["h_zoo", [0.38, 0.62, 1.5], [0.36, 0.64, 1.62]],         # dham dham dham, pair uthaao
               ["h_walk", [0.34, 0.66, 1.6], [0.34, 0.66, 1.75]],        # action: stomp
               ["h_zoo", [0.5, 0.55, 1.05], [0.5, 0.55, 1.15]],
               ["h_shower", [0.5, 0.45, 1.05], [0.52, 0.45, 1.16]],      # sir pe paani, peeth pe paani
               ["h_shower", [0.62, 0.38, 1.5], [0.64, 0.38, 1.66]],      # khoob shaitaani
               ["h_spray", [0.47, 0.42, 1.45], [0.47, 0.36, 1.65]],
               ["h_zoo", [0.38, 0.62, 1.5], [0.36, 0.64, 1.62]],
               ["h_spray", [0.48, 0.5, 1.15], [0.48, 0.45, 1.3]],
               ["h_shower", [0.45, 0.5, 1.1], [0.47, 0.5, 1.2]]],
    "titli": [["t_mon", [0.42, 0.45, 1.1], [0.42, 0.42, 1.22]],          # phool pe baithi, chhoti titli
              ["clip:jay", [0.5, 0.5, 1.0], [0.5, 0.5, 1.06]],           # pankh hilaaye, neeli peeli
              ["clip:jwing", [0.55, 0.5, 1.0], [0.55, 0.5, 1.06]],       # dono haath, pankh banaao
              ["t_two", [0.55, 0.45, 1.1], [0.57, 0.42, 1.22]],          # phar phar phar, haath hilaao
              ["clip:jwing", [0.6, 0.5, 1.15], [0.6, 0.5, 1.2]],         # action: wave
              ["t_mon", [0.45, 0.4, 1.4], [0.45, 0.4, 1.55]],
              ["clip:jfeed", [0.45, 0.5, 1.05], [0.45, 0.5, 1.12]],      # phoolon ka ras, peeti jaaye
              ["t_dry", [0.55, 0.42, 1.05], [0.55, 0.4, 1.16]],          # dhoop mein baith, pankh phailaaye
              ["clip:jwing", [0.55, 0.5, 1.0], [0.55, 0.5, 1.06]],
              ["t_two", [0.55, 0.45, 1.1], [0.57, 0.42, 1.22]],
              ["clip:jay", [0.5, 0.5, 1.0], [0.5, 0.5, 1.06]],
              ["clip:jfeed", [0.45, 0.5, 1.05], [0.45, 0.5, 1.12]]],
    "baarish": [["b_cloud", [0.5, 0.42, 1.05], [0.52, 0.4, 1.16]],       # kaale baadal, gad gad bole
                ["clip:leaf", [0.5, 0.5, 1.0], [0.5, 0.5, 1.06]],        # boond giri to, patte dole
                ["b_umb", [0.5, 0.45, 1.05], [0.5, 0.42, 1.18]],         # chhatri kholo, baahar aao
                ["b_puddle", [0.5, 0.5, 1.1], [0.5, 0.52, 1.22]],        # tap tap tap, taali bajaao
                ["b_water", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25]],          # action: clap
                ["b_drops", [0.5, 0.45, 1.05], [0.5, 0.42, 1.15]],
                ["b_flower", [0.5, 0.42, 1.0], [0.5, 0.42, 1.1]],        # ped nahaaye, phool nahaaye
                ["b_frog", [0.5, 0.45, 1.1], [0.52, 0.45, 1.2]],         # mendhak khush ho, gaana gaaye
                ["b_umb", [0.5, 0.45, 1.05], [0.5, 0.42, 1.18]],
                ["b_puddle", [0.5, 0.5, 1.1], [0.5, 0.52, 1.22]],
                ["b_water", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25]],
                ["b_umb", [0.5, 0.5, 1.2], [0.5, 0.5, 1.35]]],
    "bandar": [["m_tree", [0.5, 0.4, 1.05], [0.5, 0.38, 1.16]],           # daali daali, koode bandar
               ["m_post", [0.42, 0.45, 1.1], [0.42, 0.42, 1.22]],         # upar neeche, baahar andar
               ["clip:monk", [0.4, 0.55, 1.05], [0.4, 0.55, 1.12]],       # peela kela, chheel ke khaao
               ["m_roof", [0.62, 0.42, 1.5], [0.62, 0.42, 1.65]],         # bandar jaise, kood lagaao
               ["m_tree", [0.5, 0.35, 1.35], [0.5, 0.33, 1.5]],           # action: jump
               ["clip:monk", [0.4, 0.55, 1.05], [0.4, 0.55, 1.12]],
               ["m_hug", [0.55, 0.42, 1.15], [0.55, 0.42, 1.28]],         # bachcha bandar, maa se chipka
               ["m_mama", [0.4, 0.5, 1.0], [0.4, 0.55, 1.1]],             # maa ke pet se, kaskar latka
               ["clip:monk", [0.4, 0.55, 1.05], [0.4, 0.55, 1.12]],
               ["m_roof", [0.62, 0.42, 1.5], [0.62, 0.42, 1.65]],
               ["m_tree", [0.5, 0.4, 1.05], [0.5, 0.38, 1.16]],
               ["m_hug", [0.5, 0.45, 1.05], [0.5, 0.45, 1.15]]],
    "chaand": [["c_rise", [0.75, 0.22, 1.35], [0.75, 0.24, 1.5]],         # raat hui to, chaand nikla
               ["c_super", [0.5, 0.5, 1.6], [0.5, 0.5, 1.9]],             # gol gol sa, ujla ujla
               ["c_sky", [0.5, 0.35, 1.05], [0.52, 0.32, 1.15]],          # upar dekho, kitne taare
               ["c_sky", [0.62, 0.3, 1.35], [0.6, 0.3, 1.5]],             # ungli se, gin lo saare
               ["c_sky", [0.45, 0.3, 1.2], [0.45, 0.3, 1.32]],            # action: count
               ["c_sky", [0.55, 0.32, 1.2], [0.57, 0.32, 1.32]],
               ["c_andaman", [0.6, 0.45, 1.1], [0.6, 0.45, 1.22]],        # chaand ne bola, so jaao
               ["c_thin", [0.5, 0.5, 1.5], [0.5, 0.5, 1.7]],              # meethe meethe, sapne paao
               ["c_sky", [0.5, 0.35, 1.05], [0.52, 0.32, 1.15]],
               ["c_sky", [0.62, 0.3, 1.35], [0.6, 0.3, 1.5]],
               ["c_sky", [0.45, 0.3, 1.2], [0.45, 0.3, 1.32]],
               ["c_sky", [0.55, 0.32, 1.2], [0.57, 0.32, 1.32]]],
}
HERO = {"haathi": ["h_spray", [0.5, 0.5, 1.05]], "titli": ["t_mon", [0.45, 0.45, 1.1]], "baarish": ["b_umb", [0.5, 0.45, 1.05]],
        "bandar": ["m_tree", [0.5, 0.42, 1.1]], "chaand": ["c_super", [0.5, 0.5, 1.7]]}
# the fun facts: photo, camera, the graphic, and the words the graphic follows
FACT = {
    "haathi": {"photo": "h_spray", "cam": [[0.48, 0.45, 1.1], [0.47, 0.4, 1.3]], "kind": "pills",
               "pills": [["पीना", "PEENA", "peeta"], ["नहाना", "NAHAANA", "nahaata"]]},
    "titli": {"photo": "t_dry", "cam": [[0.4, 0.62, 1.05], [0.36, 0.72, 1.35]], "kind": "feet", "ring": [0.27, 0.86], "at": "pairon",
              "pills": [["पैर = स्वाद!", "PAIR SE SWAAD", "swaad"]]},
    "baarish": {"photo": "b_drops", "cam": [[0.5, 0.45, 1.0], [0.5, 0.42, 1.12]], "kind": "drop", "no": "aansoo", "yes": "gol"},
    "bandar": {"photo": "m_post", "cam": [[0.45, 0.42, 1.15], [0.45, 0.4, 1.3]], "kind": "pills",
               "pills": [["केला", "KELA", "kela"], ["फल", "PHAL", "phal"], ["बीज", "BEEJ", "beej"], ["जड़ें", "JADEIN", "jadein"]]},
    "chaand": {"photo": "c_lro", "cam": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.0]], "kind": "sun", "at": "sooraj"},
}
CLIP = {"fps": 15, "segs": {"jfeed": [0, 50], "jwing": [50, 50], "jay": [100, 45], "monk": [145, 50], "leaf": [195, 50]}}
QUIZ_PH = {"q1": ["q_scale", [[0.5, 0.5, 1.15], [0.5, 0.5, 1.3]]], "q2": ["b_umb", [[0.5, 0.45, 1.05], [0.5, 0.42, 1.15]]],
           "q3": ["q_trunk", [[0.5, 0.45, 1.05], [0.5, 0.5, 1.15]]], "q4": ["c_lro", [[0.34, 0.36, 2.6], [0.36, 0.38, 2.9]]]}

# photos (Wikimedia Commons / NASA; licences checked with the Commons API) — the files live in assets/hindi_rhymes_lkg/
# (not in git). Only public domain, CC0 and CC BY. Credits: episodes/hindi_rhymes_lkg_credits.txt.
ASSETS = {
    "h_walk": ("File:Elephant District of Wayanad, Kerala, India.jpg", "CC0", "M V Satheesh Kumar, Wayanad, Kerala State, India"),
    "h_spray": ("File:Elephant in Nagarhole National Park.jpg", "CC BY 2.0", "Dhruvaraj S"),
    "h_shower": ("File:Take a shower (7039503877).jpg", "CC BY 2.0", "Alias 0591 from the Netherlands"),
    "h_zoo": ("File:Elephas maximus in Singapore Zoo, 20240206 0857 6202.jpg", "CC BY 4.0", "Jakub Hałun"),
    "q_trunk": ("File:Elephas Maximus Trunk Closeup.jpg", "CC BY 3.0", "AlexanderKlink"),
    "t_mon": ("File:Monarch Butterfly.(Danaus plexippus) (14256022010).jpg", "CC0", "Bernard Spragg"),
    "t_dry": ("File:Monarch butterfly drying out it's wings after emerging from chrysalis in Wisconsin (28027169922).jpg",
              "Public domain", "U.S. Fish and Wildlife Service, Midwest Region"),
    "t_two": ("File:Two butterflies - Butterfly Place in Westford, Massachusetts.jpg", "CC BY 2.0", "liz west"),
    "q_scale": ("File:Scaled Butterfly Wing.jpg", "CC BY 4.0", "Fedaro"),
    "b_cloud": ("File:Dark blue clouds and rain around mountain valleys (India, 2017).jpg", "CC BY 4.0", "Hari Samynaath"),
    "b_umb": ("File:Red umbrella1.jpg", "CC BY 4.0", "Mary and Andrew"),
    "b_puddle": ("File:Moody Raindrops In Dark Blue Puddle (2387754376).jpg", "CC BY 2.0", "Pink Sherbet Photography"),
    "b_water": ("File:Raindrops on water.jpg", "Public domain", "Leon Brooks"),
    "b_flower": ("File:Flower in the Rain.jpg", "CC0", "Đana Talić"),
    "b_frog": ("File:Frogs life.jpg", "CC0", "9182hasib"),
    "b_drops": ("File:Rain drops FB IMG 1701879349607BINOY.jpg", "CC0", "BINOYBISWAS1977"),
    "m_tree": ("File:Two Monkeys in a tree near Jim Corbett Park, Uttarakhand, India.jpg", "CC BY 2.0", "Ross Huggett"),
    "m_post": ("File:Arun image19.jpg", "CC BY 2.5", "M.arunprasad"),
    "m_hug": ("File:Embracing monkeys (Unsplash).jpg", "CC0", "Austin Neill"),
    "m_mama": ("File:Mama - Flickr - laszlo-photo.jpg", "CC BY 2.0", "LASZLO ILYES"),
    "m_roof": ("File:Monkey with her child.jpg", "CC BY 4.0", "Kishor Kumar Jha"),
    "c_rise": ("File:Moonrise Baikonur Kazakhstan (NHQ201611130008).jpg", "Public domain", "NASA / Bill Ingalls"),
    "c_super": ("File:Supermoon From Washington.jpg", "Public domain", "NASA / Bill Ingalls"),
    "c_sky": ("File:My Space Ship Rock (216267149).jpeg", "CC BY 3.0", "Yosippavar"),
    "c_andaman": ("File:Andaman Islands, Full moon night, Forest by the sea at night.jpg", "CC BY 4.0", "Vyacheslav Argenberg"),
    "c_thin": ("File:4% Illuminated Crescent Moon with Earthshine (41490002672).jpg", "CC0", "Stephen Rahn"),
    "c_lro": ("File:Moon nearside LRO.jpg", "Public domain", "NASA/GSFC/Arizona State University"),
}
CLIP_CREDITS = [
    ("File:Julia Butterfly (Dryas iulia).webm", "CC BY 2.0", "Brandon"),
    ("File:Common Jay (Graphium doson) butterflies in India.webm", "CC BY 2.0", "Ian Brown"),
    ("File:Baby monkey eating.webm", "CC0", "Free Videos"),
    ("File:RainingWebm.webm", "CC BY 3.0", "Beachfront B-Roll"),
]
SOUND_CREDITS = [
    ("Rain sound: from File:Rain in Sonoma - December 2025 - Sarah Stierch.webm (Wikimedia Commons)", "CC0", "Missvain"),
    ("Elephant sound (freesound.org/people/ikbenraar/sounds/819668)", "CC0", "ikbenraar"),
    ("frog croaking field recording (freesound.org/people/Garuda1982/sounds/428536)", "CC0", "Garuda1982"),
    ("Affen schreit.mp3 (freesound.org/people/Bidone/sounds/67361)", "CC0", "Bidone"),
]
EXTRA_CREDITS = []
SND_DIR = os.path.join(_ROOT, "assets", SLUG, "sounds")

SCENES = {"hook": {"chapter": "Intro", "brand": False, "hero": HERO, "rk": RK, "clip": CLIP,
                   "names": {k: list(RH[k]["name"]) for k in RK}, "cols": {k: RH[k]["col"] for k in RK}},
          "title": {"brand": False},
          "quiz": {"brand": False, "chapter": "Kaun tha? quiz"},
          "end": {"brand": False, "chapter": "Shabaash! Bye bye"}}
for _r in RHYMES:
    _k = _r["key"]
    _base = {"brand": False, "rhyme": _k, "n": RK.index(_k) + 1, "name": list(_r["name"]), "col": _r["col"],
             "bpm": _r["bpm"], "act": list(_r["act"]), "hero": HERO[_k], "lead": CHANT_LEAD}
    SCENES[f"{_k}_in"] = {**_base, "chapter": _r["name"][1] if _k != "chaand" else "Chaand aur taare"}
    SCENES[_k] = {**_base, "grid": [[b, kind, list(w)] for b, kind, w in chant_grid(_k)],
                  "bars": [[p, li] for p, li in BARS], "vis": VIS[_k],
                  "dev": _halves(_k, False), "rom": _halves(_k, True), "beats": CHANT_BEATS}
    SCENES[f"{_k}_f"] = {**_base, "fact": FACT[_k]}
for _q, _rk, _kind, _qq, _aa in QUIZ:
    SCENES[_q] = {"brand": False, "rhyme": _rk, "kind": _kind, "name": list(RH[_rk]["name"]), "col": RH[_rk]["col"],
                  "qn": int(_q[1:]), "photo": QUIZ_PH[_q][0], "cam": QUIZ_PH[_q][1]}


# ---------------------------------------------------------------- music: one original groove per chant
def _chant_music(M, n, t_start, t_end, SR, key):
    """An original nursery-chant groove (kick on 1 and 3, hand claps on 2 and 4, shaker eighths, a bouncy bass and a
    simple marimba motif). Each rhyme has its own tempo, key, bass line and motif; none is any known rhyme's tune."""
    out = np.zeros((n, 2))
    beat = beat_len(key)
    nb = int(round((t_end - t_start) / beat)) + 1
    style = {
        "haathi": dict(root=0, bass=[36, 43, 41, 43], motif=[[67, None, 64, 67], [69, None, 67, None], [65, None, 64, 62], [64, None, 60, None]], tone=0.16, kick=0.34),
        "titli": dict(root=2, bass=[38, 45, 43, 45], motif=[[74, 76, 78, None], [81, None, 78, 76], [74, 76, 78, 81], [78, None, 74, None]], tone=0.10, kick=0.28),
        "baarish": dict(root=5, bass=[41, 36, 38, 36], motif=[[72, None, 69, 72], [74, None, 72, 69], [70, None, 69, 67], [65, None, 67, None]], tone=0.13, kick=0.32),
        "bandar": dict(root=7, bass=[43, 38, 40, 38], motif=[[71, 74, None, 74], [76, None, 74, 71], [72, 71, None, 69], [67, None, 71, None]], tone=0.12, kick=0.34),
        "chaand": dict(root=3, bass=[39, 46, 44, 46], motif=[[70, None, 75, None], [74, None, 70, None], [72, None, 68, None], [70, None, 67, None]], tone=0.20, kick=0.24),
    }[key]

    def clap():                                            # three quick noise bursts, band-passed
        x = np.zeros(int(0.2 * SR))
        for j, d in enumerate((0.0, 0.011, 0.023)):
            nz = M.band_noise(0.17, 900, 6000, 40 + j)
            seg = nz * np.exp(-np.arange(len(nz)) / SR / (0.03 if j < 2 else 0.06))
            i = int(d * SR)
            x[i:i + len(seg)] += seg[: len(x) - i] * 0.5
        return x
    clap_s = clap()

    def marimba(f, dur=0.5, dec=0.16):
        tt = np.arange(int(dur * SR)) / SR
        return (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(2 * np.pi * f * 4 * tt) * np.exp(-tt / 0.03)) * \
            np.exp(-tt / dec) * np.minimum(1, tt / 0.003)
    for b in range(nb):
        t = t_start + b * beat
        if t > t_end + 0.05:
            break
        k, bar = b % 4, b // 4
        fin = min(1.0, (b + 1) / 4)                        # a soft start over the first bar
        if k in (0, 2):
            M.put(out, M.kick() * style["kick"] * fin, t)
        if k in (1, 3):
            M.put(out, clap_s * 0.15 * fin, t, pan=0.15)
        for e in range(2):
            M.put(out, M.hat(b * 2 + e) * (0.03 if e else 0.02) * fin, t + e * beat / 2, pan=-0.35 if e else 0.35)
        bn = style["bass"][bar % 4]
        tt = np.arange(int(0.42 * SR)) / SR
        f = M.hz(bn if k != 2 else bn + 12)
        bs = (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt / 0.22) * np.minimum(1, tt / 0.008)
        M.put(out, bs * 0.15 * fin, t)
        m = style["motif"][bar % 4][k]
        if m is not None and b >= 4:
            M.put(out, marimba(M.hz(m), dec=style["tone"]) * 0.05, t + beat / 2, pan=0.35 * (-1) ** b)
    tt = np.arange(n) / SR
    env = np.clip((tt - t_start + 0.3) / 0.3, 0, 1) * np.clip((t_end + 1.2 - tt) / 1.2, 0, 1)
    return out * env[:, None]


_ENGINE_MUSIC = _LF.music


def music_for(total, tl, hits=()):
    """The engine's long-video bed, quiet during every chant (each chant's own groove is added in sfx, so it is not
    ducked under the chant voice)."""
    m = _ENGINE_MUSIC(total, tl, hits)
    if tl.get("slug") != SLUG:
        return m
    SR = len(m) / max(total, 1e-6)
    tt = np.arange(len(m)) / SR
    gate = np.ones(len(m))
    for k in RK:
        a, b = chant_span(tl, k)
        gate *= 1 - np.clip((tt - (a - 1.0)) / 1.0, 0, 1) * np.clip((b + 2.0 - tt) / 1.0, 0, 1)
    return m * gate[:, None]


_LF.music = music_for       # build.py imports longform after this episode: it gets the gated bed


def _load(name):
    import wave
    p = os.path.join(SND_DIR, name + ".wav")
    if not os.path.exists(p):
        return None
    with wave.open(p) as f:
        return np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(np.float64) / 32768


def _rain(M, secs, seed=3):
    """the real rain recording (CC0), high-passed (no rumble), looped with a crossfade to the length asked"""
    a = _load("rain")
    if a is None:
        return M.band_noise(secs, 1500, 9000, seed) * 0.05
    A = np.fft.rfft(a)
    fr = np.fft.rfftfreq(len(a), 1 / M.SR)
    A[fr < 350] *= 0.0
    A[(fr >= 350) & (fr < 700)] *= 0.5
    a = np.fft.irfft(A, len(a))
    a = a / (np.sqrt((a ** 2).mean()) + 1e-9) * 0.05
    n = int(secs * M.SR)
    out = np.zeros(n)
    i, fade = 0, int(0.3 * M.SR)
    while i < n:
        seg = a[: min(len(a), n - i)].copy()
        if i:
            seg[:fade] *= np.linspace(0, 1, fade)[: len(seg)]
        out[i:i + len(seg)] += seg
        i += len(a) - fade
    tt = np.arange(n) / M.SR
    return out * np.clip(tt / 0.4, 0, 1) * np.clip((secs - tt) / 0.6, 0, 1)


def _kw(tl, scene, word, which=0):
    """Absolute time of a caption word anywhere in a scene's lines (same rule as LK.cue in engine/long.js)."""
    i, n = tl["scenes"][scene]["line"], 0
    while i < len(tl["lines"]) and tl["lines"][i]["scene"] == scene:
        for w in tl["lines"][i]["words"]:
            if "".join(c for c in w["w"].lower() if c.isalnum()).startswith(word):
                if n == which:
                    return w["s"]
                n += 1
        i += 1
    return tl["lines"][tl["scenes"][scene]["line"]]["s"]


def sfx(put, tl, kw, M):
    kw = _kw
    sc = tl["scenes"]
    n = int((tl["total"] + 3) * M.SR)
    for k in RK:
        a, b = chant_span(tl, k)
        groove = _chant_music(M, n, a, b, M.SR, k)
        put(groove[:, 0] / 1.41, 0.0, pan=-1.0)            # put() takes mono: one channel at a time
        put(groove[:, 1] / 1.41, 0.0, pan=1.0)
        t0, B = chant_t0(tl, k), beat_len(k)
        # build.py puts a whoosh on every scene change; the name card -> chant change falls in the count-in, where it
        # would sound off the beat (the picture does not change there), so it is cancelled exactly (same seed, -gain)
        put(M.whoosh(), sc[k]["t0"] - 0.35, pan=0.2, gain=-_LF.CUT_WHOOSH)
        for c in range(4):                                 # count-in: wood-stick clicks on 1-2-3-4
            put(M.click(0.34 if c == 0 else 0.26), t0 + (c - 4) * B - 0.01, pan=0.2 * (-1) ** c)
        for bar, (part, li) in enumerate(BARS):            # a soft pop as each bar's photo lands
            put(M.pop(0.08), t0 + 4 * bar * B - 0.02, pan=-0.2)
            if part == "act":                              # the action bar: the action's own sound on every beat
                act = RH[k]["act"][1]
                for c in range(4):
                    tb = t0 + (4 * bar + c) * B
                    if act == "clap":
                        put(M.band_noise(0.12, 1200, 7000, 90 + c) * np.exp(-np.arange(int(0.12 * M.SR)) / M.SR / 0.025) * 0.5, tb, pan=0.25 * (-1) ** c)
                    elif act == "stomp":
                        put(M.boom(0.45) * 0.5, tb)
                    elif act == "jump":
                        put(M.whoosh(0.12), tb - 0.05, pan=0.3 * (-1) ** c)
                        put(M.pop(0.12), tb + B * 0.5)
                    elif act == "count":
                        put(M.ding(0.08 + 0.01 * c), tb, pan=-0.3 + 0.2 * c)
                    else:                                  # wave: a soft swish
                        put(M.whoosh(0.1), tb - 0.05, pan=0.4 * (-1) ** c)
        put(M.ding(0.12), t0 + CHANT_BEATS * B, pan=0.1)    # the last hit
    # the animals and the rain, at their name cards and in the chants
    el = _load("elephant_b")
    if el is not None:
        put(el * 0.35, tl["lines"][sc["haathi_in"]["line"]]["e"] + 0.15, pan=0.2)
    mk = _load("monkey_b")
    if mk is not None:
        put(mk * 0.25, tl["lines"][sc["bandar_in"]["line"]]["e"] + 0.15, pan=-0.2)
    fr = _load("frog_b")
    if fr is not None:
        put(fr * 0.3, chant_t0(tl, "baarish") + CHANT_BEATS * beat_len("baarish") + 0.35, pan=0.3)
    l_in = tl["lines"][sc["baarish_in"]["line"]]
    put(_rain(M, l_in["e"] - l_in["s"] + 2.2) * 0.8, l_in["s"] - 0.3, pan=0.0)
    t0, B = chant_t0(tl, "baarish"), beat_len("baarish")
    rum = M.band_noise(1.6, 40, 260, 61)                   # "gad gad": a soft far thunder under bar 1
    tt = np.arange(len(rum)) / M.SR
    put(rum * np.clip(tt / 0.3, 0, 1) * np.exp(-tt / 0.7) * 0.35, t0 + 0.05, pan=-0.2)
    # the hook: a pop for each flash
    for w in ("haathi", "titli", "baarish", "bandar", "chaand"):
        put(M.pop(0.12), kw(tl, "hook", w) - 0.08, pan=0.2)
    # the facts: a "pata hai?" ding
    for k in RK:
        put(M.ding(0.12), sc[f"{k}_f"]["t0"] + 0.75, pan=-0.2)
    # quiz: the rain sound for q2, tick-tock 3-2-1, then a ding
    for q, rk, kind, *_ in QUIZ:
        rv = tl["lines"][sc[q]["line"] + 1]["s"] - 0.05
        put(M.pop(0.13), sc[q]["t0"] + 0.3)
        if kind == "sound":
            put(_rain(M, rv - sc[q]["t0"] + 0.6) * 1.1, sc[q]["t0"] + 0.4, pan=0.0)
        for i in range(3):
            put(M.click(0.3 if i % 2 == 0 else 0.22), rv - 3 + i, pan=0.3 * (-1) ** i)
        put(M.ding(0.15), rv)
    lk, sb = kw(tl, "end", "like") - 0.2, kw(tl, "end", "subscribe") - 0.25
    put(M.pop(0.15), lk)
    put(M.click(0.4), lk + 0.75)
    put(M.pop(0.15), sb)
    put(M.click(0.4), sb + 0.7)
