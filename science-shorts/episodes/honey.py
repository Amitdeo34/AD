"""Short: "Shahad kabhi kharab kyun nahi hota?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (kept simple; no numbers are said; the only number on screen is the "1 saal" of the parents' note):
  - honey does not go bad as long as it stays sealed and no water gets in; left open in a humid place
    it can spoil (Smithsonian Magazine, "The Science Behind Honey's Eternal Shelf Life", Natasha Geiling,
    2013, quoting Amina Harris, Honey and Pollination Center, University of California, Davis: "As long
    as the lid stays on it and no water is added to it, honey will not go bad"; Mississippi State
    University Extension, "Does Honey Go Bad?": safe indefinitely when stored in an air-tight container)
  - microbes need water to live; honey has very little water (about 17-18 %, not said in the video),
    so germs cannot grow in it (Ask Dr. Universe, Washington State University, "How does honey last
    forever?", 2022, with entomologist Brandon Hopkins; Smithsonian 2013: "very low moisture", "very few
    bacteria or microorganisms can survive")
  - honey is mostly sugar, a supersaturated sugar solution; water from inside a bacterium that gets in
    diffuses into the honey, so the germ is dried out ("dehydrated") (McGill University Office for
    Science and Society, "Honey Is More Than Just Sweet... It's also Antimicrobial", 2017)
  - honey is acidic, pH about 3 to 4.5 (Smithsonian 2013; Ask Dr. Universe, WSU 2022: "Honey is an acid")
  - bees add an enzyme, glucose oxidase, to the nectar; it breaks the nectar down into gluconic acid and
    hydrogen peroxide, which also helps keep germs away (Smithsonian 2013; Ask Dr. Universe, WSU 2022)
  - bees dry the nectar by fanning their wings (Smithsonian 2013: "flapping their wings"; Ask Dr.
    Universe, WSU 2022: "Bees dry out the nectar by fanning their wings")
  - when the moisture is low enough, they put a thin layer of wax over each cell of honey (Ask Dr.
    Universe, WSU 2022)
  - archaeologists excavating ancient Egyptian tombs have found pots of honey thousands of years old,
    "and yet still preserved" (Smithsonian 2013; Ask Dr. Universe, WSU 2022: archaeologists "sometimes find
    honey" in ancient Egyptian tombs). Said carefully: pots were found and the honey had not spoiled
    (no claim that anyone ate it)
  - keep the lid closed: open honey takes up moisture from the air and can then spoil (Smithsonian 2013)
  - safety note for parents (on screen and in the description): do not give honey to a child under 1 year
    (NHS, "Foods to avoid giving babies and young children": risk of infant botulism; CDC, "Botulism
    Prevention": "Do not feed honey to a child who is younger than 1 year old")
"""

TITLE = "Shahad kabhi kharab kyun nahi hota?"
OUT_NAME = "shahad_kharab_kyun_nahi_hota.mp4"
SLUG = "honey"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Shahad kabhi kharab kyun nahi hota? Chalo dekhte hain!",
     "शहद कभी ख़राब क्यों नहीं होता? चलो देखते हैं!"),
    ("keep", "Doodh aur phal jaldi kharab ho jaate hain. Par band jar mein shahad saalon saal theek rehta hai!",
     "दूध और फल जल्दी ख़राब हो जाते हैं। पर बंद जार में शहद सालों साल ठीक रहता है!"),
    ("germs", "Khaana kharab karte hain nanhe nanhe germs, aur unhe badhne ke liye paani chahiye!",
     "खाना ख़राब करते हैं नन्हे नन्हे जर्म्स, और उन्हें बढ़ने के लिए पानी चाहिए!"),
    ("water", "Shahad mein paani bahut kam hota hai, aur cheeni bahut zyada!",
     "शहद में पानी बहुत कम होता है, और चीनी बहुत ज़्यादा!"),
    ("dry", "Koi germ shahad mein aa jaaye, toh shahad uska paani kheench leta hai, aur germ sookh jaata hai!",
     "कोई जर्म शहद में आ जाए, तो शहद उसका पानी खींच लेता है, और जर्म सूख जाता है!"),
    ("acid", "Upar se shahad acidic bhi hai. Germs ko ye bilkul pasand nahi!",
     "ऊपर से शहद एसिडिक भी है। जर्म्स को ये बिल्कुल पसंद नहीं!"),
    ("enzyme", "Madhumakkhiyan phoolon ke ras mein ek khaas enzyme milaati hain, jisse thoda sa hydrogen peroxide banta hai. Ye bhi germs ko rokta hai!",
     "मधुमक्खियाँ फूलों के रस में एक ख़ास एंज़ाइम मिलाती हैं, जिससे थोड़ा सा हाइड्रोजन पेरोक्साइड बनता है। ये भी जर्म्स को रोकता है!"),
    ("fan", "Pankh hila hila kar, ye ras ka faltu paani sukha deti hain!",
     "पंख हिला हिला कर, ये रस का फ़ालतू पानी सुखा देती हैं!"),
    ("seal", "Shahad gaadha hote hi, har khaane ko mom ke dhakkan se band kar deti hain!",
     "शहद गाढ़ा होते ही, हर ख़ाने को मोम के ढक्कन से बंद कर देती हैं!"),
    ("egypt", "Misr ke hazaaron saal purane maqbaron mein bhi shahad ke matke mile hain, jo kharab nahi hue the!",
     "मिस्र के हज़ारों साल पुराने मक़बरों में भी शहद के मटके मिले हैं, जो ख़राब नहीं हुए थे!"),
    ("lid", "Dhakkan hamesha band rakhna! Khula shahad hawa se nami kheenchkar kharab ho sakta hai.",
     "ढक्कन हमेशा बंद रखना! खुला शहद हवा से नमी खींचकर ख़राब हो सकता है।"),
    ("cta", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"shahad", "kharab", "doodh", "phal", "jar", "saalon", "saal", "germs", "germ", "paani", "kam",
             "cheeni", "zyada", "kheench", "sookh", "acidic", "madhumakkhiyan", "phoolon", "ras", "enzyme",
             "hydrogen", "peroxide", "rokta", "pankh", "sukha", "gaadha", "mom", "dhakkan", "misr", "hazaaron",
             "maqbaron", "matke", "hamesha", "band", "nami", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "hook": ("File:Runny hunny.jpg", "Public domain", "Scott Bauer, USDA Agricultural Research Service (K7240-6)"),
    "nectar": ("File:European honey bee extracts nectar.jpg", "Public domain", "John Severns (Severnjc)"),
    "comb": ("File:Honey Bees (27637271876).jpg", "CC BY 2.0", "Ryan Moehring / USFWS Mountain-Prairie"),
    "capped": ("File:Honey comb with capped honey.jpg", "CC BY 4.0", "Einebillion"),
    "egypt": ("File:Pyramids in Giza - Egypt.jpg", "CC0", "Walkerssk (via goodfreephotos.com)"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 23, 6: 11, 10: 11, 11: 23}                   # per-line seeds, chosen by speech-recognition checks (11: the series end line)
F5_SPEEDS = {}                        # per-line speeds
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
    return [kw(tl, "dry", "sookh"), kw(tl, "egypt", "kharab")]


def sfx(put, tl, kw, M):
    put(M.boom(0.35), 0.3)                                           # title slam
    put(M.buzz(2.6, 0.03, 230, 3), 0.2, pan=-0.3)                    # the little bee round the jar
    put(M.pop(), kw(tl, "hook", "kabhi"), pan=-0.3)
    put(M.pop(), kw(tl, "hook", "nahi"), pan=0.3)
    put(M.whoosh(0.2), kw(tl, "hook", "chalo") - 0.1)                # zoom in
    put(M.pop(), kw(tl, "keep", "doodh"), pan=-0.4)
    put(M.pop(), kw(tl, "keep", "phal"))
    put(M.click(), kw(tl, "keep", "kharab") + 0.05, pan=-0.4)        # crossed out
    put(M.click(), kw(tl, "keep", "kharab") + 0.17)
    put(M.pop(), kw(tl, "keep", "par"), pan=0.4)
    put(M.scan(0.8, 0.07), kw(tl, "keep", "saalon"), pan=0.4)        # the calendar flips
    put(M.ding(0.14), kw(tl, "keep", "theek"), pan=0.4)
    put(M.scan(0.6, 0.06), tl["scenes"]["germs"]["t0"] + 0.05)       # the lens opens
    for i in range(3):
        put(M.pop(0.14), kw(tl, "germs", "nanhe") + 0.15 * i, pan=-0.3 + 0.3 * i)
    for i in range(3):                                               # water drops
        put(M.pop(0.1), kw(tl, "germs", "paani") + 0.3 + 0.18 * i, pan=-0.3 + 0.3 * i)
    for i in range(6):                                               # the germs multiply
        put(M.pop(0.09), kw(tl, "germs", "paani") + 0.6 + i / 6, pan=0.4 if i % 2 else -0.4)
    put(M.scan(0.6, 0.06), kw(tl, "water", "paani"), pan=0.2)
    put(M.pop(), kw(tl, "water", "kam"), pan=0.2)
    put(M.scan(0.9, 0.08), kw(tl, "water", "cheeni"), pan=0.4)
    put(M.ding(0.14), kw(tl, "water", "zyada"))
    put(M.whoosh(0.14), kw(tl, "dry", "koi") - 0.05)
    put(M.pop(0.22), kw(tl, "dry", "koi") + 0.45)                    # plop into the honey
    put(M.scan(1.0, 0.07), kw(tl, "dry", "kheench") - 0.1)
    put(M.ding(0.14), kw(tl, "dry", "sookh"))
    put(M.scan(0.5, 0.07), kw(tl, "acid", "acidic") - 0.1)           # the needle swings
    put(M.ding(0.12), kw(tl, "acid", "acidic") + 0.3)
    put(M.pop(), kw(tl, "acid", "germs"), pan=0.4)
    put(M.click(), kw(tl, "acid", "pasand"), pan=0.4)
    put(M.whoosh(0.14), kw(tl, "acid", "pasand") + 0.2, pan=0.5)     # the germ backs off
    put(M.buzz(2.2, 0.025, 230, 5), tl["scenes"]["enzyme"]["t0"] + 0.1, pan=-0.2)
    put(M.scan(0.8, 0.07), kw(tl, "enzyme", "enzyme") - 0.1)
    put(M.ding(0.12), kw(tl, "enzyme", "enzyme"))
    put(M.whoosh(0.16), kw(tl, "enzyme", "jisse") - 0.1)
    for i in range(4):                                               # bubbles
        put(M.pop(0.1), kw(tl, "enzyme", "hydrogen") + 0.2 + 0.25 * i, pan=(-0.4, 0.2, -0.1, 0.4)[i])
    put(M.ding(0.16), kw(tl, "enzyme", "rokta"))
    put(M.buzz(3.0, 0.04, 250, 7), kw(tl, "fan", "pankh") - 0.1, pan=-0.3)   # fanning wings
    put(M.whoosh(0.2), kw(tl, "fan", "pankh") + 0.2, pan=0.3)
    put(M.whoosh(0.16), kw(tl, "fan", "paani"), pan=0.4)
    put(M.ding(0.12), kw(tl, "fan", "sukha"))
    put(M.pop(), kw(tl, "seal", "gaadha"))
    put(M.pop(), kw(tl, "seal", "har"), pan=-0.3)
    mo, ba = kw(tl, "seal", "mom") - 0.1, kw(tl, "seal", "band") - 0.1
    span = max(0.8, ba + 0.3 - mo)
    for i in range(0, 18, 3):                                        # wax lids close
        put(M.pop(0.08), mo + i * span / 18 + 0.1, pan=-0.4 + 0.16 * (i // 3))
    put(M.ding(0.14), ba + 0.35)
    put(M.scan(0.9, 0.07), kw(tl, "egypt", "hazaaron"))
    put(M.pop(), kw(tl, "egypt", "matke"), pan=-0.3)
    put(M.pop(), kw(tl, "egypt", "matke") + 0.15, pan=0.3)
    put(M.ding(0.16), kw(tl, "egypt", "kharab"))
    put(M.click(), kw(tl, "lid", "dhakkan") + 0.1)
    put(M.ding(0.12), kw(tl, "lid", "hamesha"))
    put(M.pop(0.2), kw(tl, "lid", "khula"))                          # the lid comes off
    put(M.whoosh(0.14), kw(tl, "lid", "hawa"), pan=-0.3)
    put(M.click(), kw(tl, "lid", "kharab"))
    put(M.click(), kw(tl, "cta", "subscribe") + 0.55)
