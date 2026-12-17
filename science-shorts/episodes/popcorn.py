"""Short: "Makka phootkar popcorn kaise banta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used (kept simple; the only number is "lagbhag 180 degree"):
  - popcorn kernels have a hard outer hull, the pericarp; this is why popcorn pops and most other corn
    does not (Purdue University, College of Agriculture news, "What's under the shell of this popular
    snack?", 7 Feb 2020, Prof. Bruce Hamaker: "The hard outer hull of popcorn, called the pericarp,
    explains why ...")
  - a little water is held inside the kernel: about 13 to 14.5 percent of its weight (Purdue: "Popcorn
    must have moisture inside the kernel of about 13 to 14.5 percent of its total weight"; University of
    Minnesota Extension, "Growing popcorn": "The ideal moisture content for popcorn is between 13 percent
    and 14 percent"). Said only as "thoda sa paani"
  - heat turns the water to steam; the kernel works like a pressure cooker and pressure builds (Purdue:
    "The kernel acts as a pressure cooker, building force as the water inside heats and vaporizes";
    UMN Extension: "A small amount of moisture within the hard kernel turns to steam, causing the kernel
    to explode")
  - almost all kernels pop at a critical temperature of about 180 degrees C, when the hull breaks
    (Virot and Ponomarenko, "Popcorn: critical temperature, jump and sound", Journal of the Royal Society
    Interface 12: 20141247, 2015: "critical temperature 180°C at which almost all of popcorn pops";
    "Above a critical vapour pressure, the hull breaks"). Said as "lagbhag 180 degree"
  - the starch expands into a light, spongy foam: the kernel turns inside out (Virot and Ponomarenko:
    the starch granules expand and "form a spongy flake"; Purdue: "the starch then expands rapidly as it
    gelatinizes", "Essentially, the kernel turns inside out")
  - kernels that do not pop: the hull has cuts or weak spots, so the steam leaks out (Purdue: "Some
    kernels don't pop because they have cuts or weaknesses in the outside layer of the popcorn kernel"),
    or the kernel is too dry (UMN Extension: "If the kernels get too dry, they will not pop as well")
  - safety: pop corn only with a grown-up; hot oil and steam can burn
  - left out: the exact pressure (about 10 bar, an estimate in the paper) and the cause of the "pop"
    sound (a hypothesis in the paper)

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Makka phootkar popcorn kaise banta hai?"
OUT_NAME = "popcorn_kaise_banta_hai.mp4"
SLUG = "popcorn"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Makke ka chhota sa daana, phat se popcorn kaise ban jaata hai?",
     "मक्के का छोटा सा दाना, फट से पॉपकॉर्न कैसे बन जाता है?"),
    ("hull", "Popcorn wale makke ke daane ka chhilka, bahut sakht hota hai.",
     "पॉपकॉर्न वाले मक्के के दाने का छिलका, बहुत सख्त होता है।"),
    ("inside", "Iske andar thoda sa paani chhupa hota hai, aur naram starch bhi.",
     "इसके अंदर थोड़ा सा पानी छुपा होता है, और नरम स्टार्च भी।"),
    ("heat", "Garam karne par ye paani, bhaap ban jaata hai.",
     "गरम करने पर ये पानी, भाप बन जाता है।"),
    ("cooker", "Daana ek chhota sa pressure cooker ban jaata hai, andar bhaap ka dabaav badhta jaata hai!",
     "दाना एक छोटा सा प्रेशर कुकर बन जाता है, अंदर भाप का दबाव बढ़ता जाता है!"),
    ("burst", "Lagbhag 180 degree par, chhilka ye dabaav seh nahi paata, aur phat jaata hai!",
     "लगभग एक सौ अस्सी डिग्री पर, छिलका ये दबाव सह नहीं पाता, और फट जाता है!"),
    ("foam", "Andar ka starch phoolkar bahar aata hai, aur jhaag jaisa halka popcorn ban jaata hai!",
     "अंदर का स्टार्च फूलकर बाहर आता है, और झाग जैसा हल्का पॉपकॉर्न बन जाता है!"),
    ("flip", "Kya aap jaante ho? Popcorn asal mein, andar se bahar palta hua daana hai!",
     "क्या आप जानते हो? पॉपकॉर्न असल में, अंदर से बाहर पलटा हुआ दाना है!"),
    ("quiz", "Quiz time! Kuch daane phootte kyun nahi?",
     "क्विज टाइम! कुछ दाने फूटते क्यों नहीं?"),
    ("crack", "Unke chhilke mein darar hoti hai, toh bhaap pehle hi nikal jaati hai.",
     "उनके छिलके में दरार होती है, तो भाप पहले ही निकल जाती है।"),
    ("dry", "Ya phir daana bahut sookh gaya ho, toh bhaap ke liye paani kam pad jaata hai!",
     "या फिर दाना बहुत सूख गया हो, तो भाप के लिए पानी कम पड़ जाता है!"),
    ("safe", "Popcorn hamesha kisi bade ke saath hi banao, garam tel aur bhaap se jal sakte ho!",
     "पॉपकॉर्न हमेशा किसी बड़े के साथ ही बनाओ, गरम तेल और भाप से जल सकते हो!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"makke", "daana", "phat", "popcorn", "chhilka", "sakht", "paani", "starch", "garam", "bhaap",
             "pressure", "cooker", "dabaav", "180", "degree", "phoolkar", "jhaag", "halka", "palta",
             "quiz", "phootte", "darar", "sookh", "bade", "tel", "jal", "like", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "pan": ("File:PopcornGettingCookedInA Pan.jpg", "CC BY 2.0", "keith.bellvay"),
    "kadhai": ("File:Popping Hot Popcorn!!! (9064109331).jpg", "CC BY 2.0", "Richa Yadav from United Kingdom"),
    "defiant": ("File:Defiant kernel (4153346829).jpg", "CC BY 2.0", "frankieleon"),
    "jar": ("File:Popcorn (unpopped) - Massachusetts.jpg", "CC0", "Daderot"),
    "kernels": ("File:Un-popped pop corn (aka corn kernels) (32609389651).jpg", "CC BY 2.0", "Zachary Townsend"),
    "flake": ("File:2016-06-15 08-23-28 popcorn-12f.jpg", "CC BY 4.0", "Thomas Bresson"),
    "cobs": ("File:Popcorn, 2020-11-26, 02.jpg", "CC0", "Cbaile19"),
    "bowl": ("File:Bowl of Popcorn (Unsplash).jpg", "CC0", "Alex Munsell"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {8: 11}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"quiz": 1.6}                  # extra seconds after a scene's last line (the quiz countdown)


def kwl(tl, scene, li, word, which=0):
    """Absolute time of a caption word in the scene's li-th line (kw only reads a scene's first line)."""
    l = tl["lines"][tl["scenes"][scene]["line"] + li]
    n = 0
    for w in l["words"]:
        if "".join(c for c in w["w"].lower() if c.isalnum()).startswith(word):
            if n == which:
                return w["s"]
            n += 1
    return l["s"]


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "burst", "phat"), kw(tl, "flip", "popcorn")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.click(0.6), kw(tl, "hook", "phat"))                        # the pop
    put(M.boom(0.22), kw(tl, "hook", "phat"))
    for i in range(5):                                               # popping in the pan
        put(M.click(0.25), kw(tl, "hook", "phat") + 0.25 + 0.17 * i, pan=(-0.5, 0.3, -0.1, 0.5, -0.3)[i])
    put(M.pop(), kw(tl, "hook", "popcorn"))
    put(M.pop(0.12), 0.2 + tl["scenes"]["hull"]["t0"])               # the cob label
    put(M.whoosh(0.14), kw(tl, "hull", "daane") - 0.1)
    put(M.scan(0.6, 0.06), kw(tl, "hull", "chhilka"))                # reticle on the kernel
    put(M.ding(0.12), kw(tl, "hull", "sakht"))
    put(M.pop(), tl["scenes"]["inside"]["t0"] + 0.1)                 # the cut-away kernel
    put(M.pop(0.14), kw(tl, "inside", "paani"), pan=-0.4)
    put(M.pop(0.14), kw(tl, "inside", "starch"), pan=0.4)
    put(M.scan(1.0, 0.05), kw(tl, "heat", "garam"))                  # heat
    put(M.whoosh(0.14), kw(tl, "heat", "bhaap"))
    put(M.pop(), kw(tl, "cooker", "pressure"), pan=0.3)
    put(M.scan(1.6, 0.05), kw(tl, "cooker", "dabaav"), pan=0.3)      # the pressure rises
    put(M.scan(1.2, 0.06), kw(tl, "burst", "lagbhag"), pan=-0.4)     # thermometer rises
    put(M.click(0.7), kw(tl, "burst", "phat"))                       # the burst
    put(M.boom(0.3), kw(tl, "burst", "phat"))
    put(M.whoosh(0.16), kw(tl, "foam", "phoolkar"))
    put(M.ding(0.12), kw(tl, "foam", "halka"), pan=0.3)
    put(M.pop(), kw(tl, "flip", "kya"))
    put(M.pop(0.14), kw(tl, "flip", "kya") + 0.35)
    put(M.whoosh(0.18), kw(tl, "flip", "popcorn") - 0.1)
    put(M.ding(0.14), kw(tl, "flip", "palta"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "kuch"))
    put(M.pop(0.12), kw(tl, "quiz", "kuch") + 0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.click(0.5), kw(tl, "crack", "darar"))                      # the crack
    put(M.whoosh(0.12), kw(tl, "crack", "nikal"), pan=0.4)          # steam leaks
    put(M.scan(0.8, 0.05), kw(tl, "dry", "sookh"))                   # water drains
    put(M.ding(0.12), kw(tl, "dry", "kam"))
    put(M.pop(), kw(tl, "safe", "bade"))
    put(M.pop(), kw(tl, "safe", "tel"), pan=-0.4)
    put(M.pop(), kw(tl, "safe", "bhaap"), pan=0.3)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
