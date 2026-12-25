"""Short: "Chhipkali deewar par ulti kaise chal leti hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (kept simple; the only amounts are "laakhon" and "sainkdon", no exact numbers):
  - the house lizard in Indian homes is a gecko: the common house gecko, Hemidactylus frenatus
    (family Gekkonidae), native to South and Southeast Asia and common in human dwellings
    (Javed et al., Journal of Threatened Taxa 2(10), 2010); the northern house gecko,
    H. flaviviridis, is another chhipkali of north India
  - no glue: geckos have no glands on their toes and leave no sticky tracks; no suction: geckos
    stay stuck to glass even in a vacuum (Autumn et al., PNAS 2002; Science News Explores,
    "How a Gecko Defies Gravity", 2003)
  - the toe pads have thin ridges (lamellae) covered with millions of microscopic hairs, setae
    (Science News Explores 2003; Scientific American, "How do gecko lizards unstick their feet?",
    2003: a tokay gecko has about 6.5 million setae); said as "laakhon" (hundreds of thousands),
    which stays true even for a small house gecko
  - each seta branches into hundreds of even tinier flat tips, the spatulae (Autumn et al., PNAS
    2002: "hundreds of tips"; Science News Explores 2003: "hundreds of tiny bristles, or spatulae")
  - the tips get so close to the surface that a weak attraction between molecules holds them:
    van der Waals force (Autumn et al., "Evidence for van der Waals adhesion in gecko setae",
    PNAS 99(19), 2002, Lewis & Clark College / UC Berkeley); one hair's pull is tiny, millions
    together easily hold the gecko
  - to let go, the gecko peels its toes up from the tip, like peeling off tape; once the hair is
    tilted past a certain angle (about 30 degrees; not said in the video) it pops off at once
    (Science News Explores 2003; Scientific American 2003; Autumn et al., Nature 405, 2000)
  - scientists copy the idea: "gecko tape" (Geim et al., University of Manchester, Nature
    Materials 2003) and wall-climbing robots such as Stanford University's Stickybot (2006)
"""

TITLE = "Chhipkali deewar par ulti kaise chal leti hai?"
OUT_NAME = "chhipkali_deewar_par_kaise.mp4"
SLUG = "gecko"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Chhipkali deewar aur chhat par ulti kaise chal leti hai? Chalo dekhte hain!",
     "छिपकली दीवार और छत पर उल्टी कैसे चल लेती है? चलो देखते हैं!"),
    ("gecko", "Hamare ghar ki chhipkali asal mein ek gecko hai!",
     "हमारे घर की छिपकली असल में एक गेको है!"),
    ("gecko", "Iske pairon mein na gond hai, na suction cup!",
     "इसके पैरों में ना गोंद है, ना सक्शन कप!"),
    ("toes", "Iski ungliyon ke neeche patli patli dhaariyan hoti hain.",
     "इसकी उँगलियों के नीचे पतली पतली धारियाँ होती हैं।"),
    ("setae", "Microscope se dekho, toh in par laakhon nanhe baal hain! Inhe setae kehte hain.",
     "माइक्रोस्कोप से देखो, तो इन पर लाखों नन्हे बाल हैं! इन्हें सीटी कहते हैं।"),
    ("tips", "Aur har baal aage jaakar sainkdon aur bhi chhote, chapte siron mein bat jaata hai!",
     "और हर बाल आगे जाकर सैकड़ों और भी छोटे, चपटे सिरों में बँट जाता है!"),
    ("vdw", "Ye nanhe sire deewar ke molecules ke itne paas pahunch jaate hain, ki ek halka sa khinchaav ban jaata hai.",
     "ये नन्हे सिरे दीवार के मॉलिक्यूल्स के इतने पास पहुँच जाते हैं, कि एक हल्का सा खिंचाव बन जाता है।"),
    ("vdw", "Ise van der Waals force kehte hain!",
     "इसे वैन डर वाल्स फ़ोर्स कहते हैं!"),
    ("team", "Ek baal ka khinchaav bahut kam, par laakhon baal milkar chhipkali ko chhat par bhi tika dete hain!",
     "एक बाल का खिंचाव बहुत कम, पर लाखों बाल मिलकर छिपकली को छत पर भी टिका देते हैं!"),
    ("peel", "Aur pair chhudana ho toh? Chhipkali ungli ko sticker ki tarah upar mod leti hai, aur pakad turant chhoot jaati hai!",
     "और पैर छुड़ाना हो तो? छिपकली उँगली को स्टिकर की तरह ऊपर मोड़ लेती है, और पकड़ तुरंत छूट जाती है!"),
    ("robot", "Isi se seekhkar scientists gecko tape aur deewar par chadhne wale robot bana rahe hain!",
     "इसी से सीखकर साइंटिस्ट्स गेको टेप और दीवार पर चढ़ने वाले रोबोट बना रहे हैं!"),
    ("cta", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"chhipkali", "deewar", "chhat", "ulti", "gecko", "gond", "suction", "cup", "ungliyon", "dhaariyan",
             "microscope", "laakhon", "baal", "setae", "sainkdon", "chapte", "siron", "molecules", "khinchaav",
             "van", "der", "waals", "force", "milkar", "tika", "sticker", "mod", "chhoot", "tape", "robot",
             "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "hook": ("File:Lizard100.jpg", "CC BY 4.0", "Harshvardhan dubey"),
    "house": ("File:Hemidactylus frenatus-Bahía Solano.jpg", "CC BY 4.0", "Linayis Gomez"),
    "toes": ("File:Od spodu.jpg", "CC BY 4.0", "PanWoyteczek"),
    "sem": ("File:Geckofot.jpg", "Attribution", "Oskar Gellerbrant, Lund University"),
    "under": ("File:Setae.png", "Public domain", "Hexasoft (Wikimedia Commons user)"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 23, 1: 23, 2: 23, 5: 23, 10: 23, 11: 23}   # per-line seeds, chosen by speech-recognition checks (11: owl's end line)
F5_SPEEDS = {1: 0.9}                   # line 1 at 1.05 ran "ek gecko" together; slower keeps "ek"
HOLD = {}                             # extra seconds after a scene's last line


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
    return [kwl(tl, "vdw", 1, "van"), kw(tl, "team", "laakhon")]


def sfx(put, tl, kw, M):
    put(M.boom(0.35), 0.3)                                           # title slam
    put(M.whoosh(0.22), kw(tl, "hook", "ulti") - 0.15, pan=0.3)      # the wall flips into a ceiling
    put(M.whoosh(0.2), kw(tl, "hook", "chalo") - 0.1)                # zoom in
    put(M.ding(0.12), kw(tl, "gecko", "gecko"))
    put(M.pop(), kwl(tl, "gecko", 1, "gond"), pan=-0.4)
    put(M.click(), kwl(tl, "gecko", 1, "gond") + 0.3, pan=-0.4)      # crossed out
    put(M.pop(), kwl(tl, "gecko", 1, "suction"), pan=0.4)
    put(M.click(), kwl(tl, "gecko", 1, "suction") + 0.3, pan=0.4)
    put(M.scan(0.8, 0.08), kw(tl, "toes", "ungliyon") - 0.1)
    put(M.ding(0.12), kw(tl, "toes", "dhaariyan"))
    put(M.pop(), kw(tl, "setae", "microscope"))
    put(M.scan(1.0, 0.08), kw(tl, "setae", "laakhon") - 0.3)          # zoom into the hairs
    put(M.ding(0.14), kw(tl, "setae", "setae"))
    put(M.pop(0.12), kw(tl, "tips", "har"))
    put(M.scan(0.7, 0.07), kw(tl, "tips", "sainkdon"))
    put(M.pop(), kw(tl, "tips", "siron"))
    put(M.whoosh(0.16), kw(tl, "vdw", "ye"), pan=-0.3)               # tips rise to the wall
    put(M.pop(), kw(tl, "vdw", "molecules"), pan=0.4)
    put(M.ding(0.12), kw(tl, "vdw", "khinchaav"))
    put(M.pop(), kw(tl, "team", "ek"))
    put(M.scan(1.0, 0.08), kw(tl, "team", "laakhon") - 0.1)
    put(M.whoosh(0.16), kw(tl, "team", "chhat") - 0.15)                # to the photo from below
    put(M.ding(0.14), kw(tl, "team", "tika"))
    put(M.pop(), kw(tl, "peel", "sticker"), pan=0.4)
    put(M.whoosh(0.18), kw(tl, "peel", "mod") - 0.1, pan=0.3)         # the toe peels up
    put(M.ding(0.14), kw(tl, "peel", "chhoot"))
    put(M.pop(), kw(tl, "robot", "gecko"), pan=-0.4)
    put(M.scan(0.9, 0.07), kw(tl, "robot", "robot"), pan=0.4)
    put(M.click(), kw(tl, "cta", "subscribe") + 0.55)
