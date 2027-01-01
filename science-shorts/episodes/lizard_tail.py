"""Short: "Chhipkali apni poonchh kyun chhod deti hai?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
Facts used (checked against reliable sources):
- Many lizards, house lizards (geckos) too, can drop their tail when a predator grabs it; this is a trick to escape.
  Washington State University, Ask Dr. Universe, "Why do lizards lose their tails?" (15 Jun 2018, with Marcie
  Logsdon, WSU Veterinary Teaching Hospital): the main reason is defence. Barr, Boisvert and Bateman, "At what cost?
  Trade-offs and influences on energetic investment in tail regeneration in lizards following autotomy", Journal of
  Developmental Biology 9(4):53 (2021), PMC8709428: caudal autotomy is used when a lizard is threatened by a
  predator; geckos such as Hemidactylus flaviviridis (the northern house gecko of India) have breaking planes.
- The tail has special weak places, and it breaks there. WSU Ask Dr. Universe: weak spots called fracture planes.
  Barr et al. 2021: pre-formed fracture planes in the tail.
- The dropped tail keeps moving for a while, and the predator looks at it while the lizard runs away. WSU Ask
  Dr. Universe: the tail can keep moving for upwards of half an hour and distracts the predator. Barr et al. 2021:
  the moving tail distracts the threat.
- The tail grows back, but it is not like the old one: it has cartilage instead of bone, and the colour can be
  different. Arizona State University news, "Lizards grow replacement tails, not replicas" (10 Oct 2012): a tube of
  cartilage instead of small bones. WSU Ask Dr. Universe: the regrown tail is usually cartilage, not bone. Barr et al.
  2019, Scientific Reports, "Re-regeneration to reduce negative effects associated with tail loss in lizards"
  (PMC6904483): the regrown tail shows changes in scale pattern and colour from the original tail.
- Growing a tail takes a lot of energy, so the lizard drops it only in danger. Barr et al. 2021: "Regeneration
  requires a large amount of energy", and losing the tail costs the lizard its tail fat store.
- Not used: how long regrowth takes (WSU gives about two months for a green anole, more than a year for an iguana).
Safety: no blood, no predator, no hands holding or pulling a lizard. The Short says to watch from far away, never to
catch a lizard or pull its tail, and that losing the tail is hard for the lizard.
Visuals: real photos (house lizards on walls in New Delhi, West Bengal and Kerala, a gecko with a regrowing tail, a
leopard gecko with a regrown tail, a marbled gecko whose new tail has a different pattern, a wall lizard without a
tail, a wall lizard with a regrowing tail) as camera moves or framed cards, with clean drawn graphics: a DIAGRAM
lizard shape (no eyes) whose tail breaks at its weak points and wriggles, a DIAGRAM of bone vs cartilage, an energy
bar, labels, ticks, crosses and quiz cards.
Photos: Wikimedia Commons (public domain / CC0, CC BY), each licence checked through the Commons API; full credits in
episodes/lizard_tail_credits.txt. None of the photos of episodes/gecko.py is used.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Chhipkali apni poonchh kyun chhod deti hai?"
OUT_NAME = "chhipkali_apni_poonchh_kyun_chhod_deti_hai.mp4"
SLUG = "lizard_tail"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Chhipkali apni poonchh kyun chhod deti hai?",
     "छिपकली अपनी पूंछ क्यों छोड़ देती है?"),
    ("tease", "Yeh uski kamaal ki chaal hai! End mein quiz bhi hai!",
     "ये उसकी कमाल की चाल है! एंड में क्विज भी है!"),
    ("grab", "Shikari poonchh pakde, toh chhipkali poonchh hi chhod deti hai!",
     "शिकारी पूंछ पकड़े, तो छिपकली पूंछ ही छोड़ देती है!"),
    ("weak", "Poonchh mein khaas kamzor jagahein hoti hain, wahin se toot jaati hai!",
     "पूंछ में खास कमजोर जगहें होती हैं, वहीं से टूट जाती है!"),
    ("wriggle", "Tooti poonchh kuch der hilti rehti hai, shikari usi ko dekhta hai!",
     "टूटी पूंछ कुछ देर हिलती रहती है, शिकारी उसी को देखता है!"),
    ("escape", "Itne mein chhipkali bhaag jaati hai!",
     "इतने में छिपकली भाग जाती है!"),
    ("twist", "Kya aap jaante ho? Poonchh wapas ugg aati hai, par pehle jaisi bilkul nahi hoti!",
     "क्या आप जानते हो? पूंछ वापस उग आती है, पर पहले जैसी बिल्कुल नहीं होती!"),
    ("new", "Usmein haddi ki jagah cartilage hota hai, rang bhi alag ho sakta hai!",
     "उसमें हड्डी की जगह कार्टिलेज होता है, रंग भी अलग हो सकता है!"),
    ("cost", "Poonchh ugaane mein bahut taakat lagti hai, isliye woh sirf khatre mein chhodti hai!",
     "पूंछ उगाने में बहुत ताकत लगती है, इसलिए वो सिर्फ खतरे में छोड़ती है!"),
    ("home", "Ghar par dekho! Door se dekho, kya chhipkali ki poonchh alag dikhti hai?",
     "घर पर देखो! दूर से देखो, क्या छिपकली की पूंछ अलग दिखती है?"),
    ("safe", "Chhipkali ko mat pakdo, poonchh mat kheencho, poonchh khona uske liye mushkil hai!",
     "छिपकली को मत पकड़ो, पूंछ मत खींचो, पूंछ खोना उसके लिए मुश्किल है!"),
    ("quiz", "Quiz time! Chhipkali poonchh kyun chhodti hai, bachne ke liye, ya khelne ke liye?",
     "क्विज टाइम! छिपकली पूंछ क्यों छोड़ती है, बचने के लिए, या खेलने के लिए?"),
    ("answer", "Bilkul sahi! Shikari se bachne ke liye! Shaabaash!",
     "बिल्कुल सही! शिकारी से बचने के लिए! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"chhipkali", "poonchh", "kyun", "chhod", "kamaal", "chaal", "quiz", "shikari", "pakde", "khaas",
             "kamzor", "jagahein", "toot", "tooti", "hilti", "bhaag", "wapas", "ugg", "pehle", "nahi", "haddi",
             "cartilage", "rang", "alag", "taakat", "khatre", "ghar", "door", "dekho", "mat", "pakdo", "kheencho",
             "mushkil", "bachne", "khelne", "bilkul", "shaabaash"}

ASSETS = {
    "regen": ("File:Gecko regenerating tail.jpg", "Public domain", "FraKctured"),
    "delhi": ("File:Hemidactylus flaviviridis (15212091236).jpg", "CC BY 2.0", "Donald Hobern from Copenhagen, Denmark"),
    "delhi2": ("File:Hemidactylus flaviviridis (15256662491).jpg", "CC BY 2.0", "Donald Hobern from Copenhagen, Denmark"),
    "bengal": ("File:Hemidactylus frenatus (Common House Gecko) 2.jpg", "CC0", "Apurv013"),
    "bengal2": ("File:Hemidactylus frenatus (Common House Gecko) 3.jpg", "CC0", "Apurv013"),
    "kabini": ("File:Hemidactylus frenatus -kabini -india.jpg", "CC0", "Davidvraju"),
    "wallgecko": ("File:Common House Gecko in Australia (public domain).jpg", "Public domain", "Vicki Nunn"),
    "leopard": ("File:Leopard gecko with new tail.JPG", "Public domain", "Unibrow1994"),
    "marbled": ("File:Marbled Gecko (Christinus marmoratus) post-autotomy.jpg", "CC BY 3.0", "Heath Hunter"),
    "regrow": ("File:Lucertola con coda in ricrescita.jpg", "CC0", "Bramfab"),
    "stump": ("File:Lucertola con inizio di ricrescita di coda.jpg", "CC0", "Bramfab"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {10: 11, 11: 11, 12: 3}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "grab": 0.1, "weak": 0.1, "wriggle": 0.1, "escape": 0.1, "twist": 0.1, "new": 0.1, "cost": 0.1, "home": 0.1, "safe": 0.1, "quiz": 1.25, "answer": 0.1}


def music_hits(tl, kw):
    return [kw(tl, "grab", "chhod"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    sc = tl["scenes"]
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "kamaal") - 0.1)
    put(M.pop(), kw(tl, "tease", "chaal"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.12), kw(tl, "grab", "shikari"))
    put(M.pop(), kw(tl, "grab", "pakde"))
    put(M.boom(0.14), kw(tl, "grab", "chhod"))
    put(M.pop(), kw(tl, "weak", "kamzor"))
    put(M.pop(0.13), kw(tl, "weak", "toot"))
    put(M.whoosh(0.1), kw(tl, "wriggle", "hilti"))
    put(M.ding(0.12), kw(tl, "wriggle", "shikari"))
    put(M.whoosh(0.14), kw(tl, "escape", "bhaag"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.ding(0.12), kw(tl, "twist", "wapas"))
    put(M.pop(), kw(tl, "new", "haddi"))
    put(M.pop(), kw(tl, "new", "cartilage"))
    put(M.ding(0.12), kw(tl, "new", "rang"))
    put(M.whoosh(0.1), kw(tl, "cost", "taakat"))
    put(M.boom(0.12), kw(tl, "cost", "khatre"))
    put(M.pop(), kw(tl, "home", "ghar"))
    put(M.ding(0.12), kw(tl, "home", "door"))
    put(M.pop(), kw(tl, "safe", "pakdo"))
    put(M.pop(), kw(tl, "safe", "kheencho"))
    put(M.boom(0.12), kw(tl, "safe", "mushkil"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "bachne"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "khelne"), pan=0.3)
    end = tl["lines"][sc["quiz"]["line"]]["e"]
    t1 = sc["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
