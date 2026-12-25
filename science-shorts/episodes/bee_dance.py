"""Short: "Madhumakkhi naach kar raasta kaise batati hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- A forager that finds good food comes back and dances on the comb to recruit nestmates; for food farther than
  about 50 m the dance is the "waggle dance": she runs straight forward a short distance wagging her abdomen, turns
  to one side and runs back, waggles along the same straight line again and turns to the other side (a figure of
  eight), normally in darkness on a vertical comb. The direction of the straight run tells the direction of the food
  relative to the sun ("to the sun" is shown as "upwards"). Nobel Prize in Physiology or Medicine 1973, press
  release (nobelprize.org); D. R. Tarpy and J. J. Keller, "The Honey Bee Dance Language", NC State Extension
  publication AG-646 (17 Dec 2025): the dancer's orientation shows the food relative to the sun, the duration of the
  straight run is "the simplest and most reliable indicator of distance" (longer run = farther), recruits follow the
  dancer and then leave the hive for the food.
- Karl von Frisch worked out the dance and shared the 1973 Nobel Prize in Physiology or Medicine (one third) with
  Konrad Lorenz and Nikolaas Tinbergen. nobelprize.org, "Karl von Frisch, Facts"; NC State Extension (above).
- Safety: watch bees on flowers from a distance with a grown-up; never touch a hive or hit a bee (general safety
  advice, given as a tip, not as a science fact).
- The figure-eight dance with the sun angle is a drawn DIAGRAM (tagged on screen).

Photos and clips (Wikimedia Commons; licences checked on the Commons API; none used in earlier Shorts):
  csiro   "CSIRO ScienceImage 3651 Worker Asian honeybees Apis cerana.jpg" (CC BY 3.0, Denis Anderson, CSIRO)
  pump    "20210628-FPAC-KLS-0001-Pumpkin.webm" (public domain, USDA): still of a honey bee at a pumpkin flower
          (the black caption bars cropped off)
  frisch  "Karl von Frisch - Atelier Veritas, c. 1926.jpg" (public domain, Stefanie Ludwig, who died in 1943)
  sun     clip "Polinización de un girasol.webm" (CC BY 2.0, Oscar Gil Fernández): a honey bee on a sunflower
  comb    clip "Waggle Dance.webm" (CC BY 2.0, OakleyOriginals): honey bees crowded on the comb
  dance   clip "East-Learns-from-West-...-pone.0002365.s005.ogv" (CC BY 3.0, Su S, Cai F, Si A, Zhang S, Tautz J,
          Chen S, Giurfa M; PLOS ONE 2008, Movie S3): nestmates following the dance of a marked forager
  snap    clip "Western Honey Bee (Apis mellifera) in snapdragon.webm" (CC BY 4.0, Tlee6552)
Full credits in episodes/bee_dance_credits.txt.

The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Madhumakkhi naach kar raasta kaise batati hai?"
OUT_NAME = "madhumakkhi_naach_kar_raasta_batati.mp4"
SLUG = "bee_dance"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Madhumakkhi naach kar raasta kaise batati hai?",
     "मधुमक्खी नाच कर रास्ता कैसे बताती है?"),
    ("tease", "Raaz ek khaas naach mein hai! End mein quiz bhi hai!",
     "राज एक खास नाच में है! एंड में क्विज भी है!"),
    ("back", "Achhe phool milne par, madhumakkhi chhatte par laut kar naachti hai!",
     "अच्छे फूल मिलने पर, मधुमक्खी, छत्ते पर लौटकर नाचती है!"),
    ("twist", "Kya aap jaante ho? Madhumakkhi naach kar batati hai ki phool kis taraf aur kitni door hain!",
     "क्या आप जानते हो? मधुमक्खी नाच कर बताती है कि फूल किस तरफ और कितनी दूर हैं!"),
    ("run", "Seedhi line mein wo hil hil kar chalti hai, ise waggle dance kehte hain!",
     "सीधी लाइन में वो हिल हिल कर चलती है, इसे वैगल डांस कहते हैं!"),
    ("dir", "Line ki disha batati hai, phool sooraj ke hisaab se kis taraf hain!",
     "लाइन की दिशा बताती है, फूल सूरज के हिसाब से किस तरफ हैं!"),
    ("far", "Waggle jitni lambi, phool utne hi door!",
     "वैगल जितनी लंबी, फूल उतने ही दूर!"),
    ("follow", "Doosri madhumakkhiyan uske peeche chalti hain, phir phoolon ki taraf ud jaati hain!",
     "दूसरी मधुमक्खियां उसके पीछे चलती हैं, फिर फूलों की तरफ उड़ जाती हैं!"),
    ("nobel", "Karl von Frisch ne ye raaz khola, aur unhe Nobel Prize mila!",
     "कार्ल फॉन फ्रिश ने ये राज खोला, और उन्हें नोबेल प्राइज मिला!"),
    ("home", "Ghar par dekho! Kisi bade ke saath, phoolon par madhumakkhiyan door se dekho!",
     "घर पर देखो! किसी बड़े के साथ, फूलों पर मधुमक्खियां दूर से देखो!"),
    ("home", "Chhatte ko kabhi haath mat lagaana, aur madhumakkhi ko maarna mat!",
     "छत्ते को कभी हाथ मत लगाना, और मधुमक्खी को मारना मत!"),
    ("quiz", "Quiz time! Madhumakkhi raasta kaise batati hai?",
     "क्विज टाइम! मधुमक्खी रास्ता कैसे बताती है?"),
    ("answer", "Naach kar batati hai, waggle dance se! Shabaash!",
     "नाच कर बताती है, वैगल डांस से! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"madhumakkhi", "naach", "raasta", "kaise", "raaz", "khaas", "quiz", "phool", "chhatte", "laut",
             "naachti", "taraf", "kitni", "door", "seedhi", "line", "hil", "waggle", "dance", "disha", "sooraj",
             "lambi", "doosri", "peeche", "ud", "karl", "von", "frisch", "nobel", "prize", "bade", "phoolon",
             "haath", "lagaana", "maarna", "batati", "shabaash"}
ASSETS = {
    "csiro": ("File:CSIRO ScienceImage 3651 Worker Asian honeybees Apis cerana.jpg", "CC BY 3.0", "Denis Anderson, CSIRO"),
    "pump": ("File:20210628-FPAC-KLS-0001-Pumpkin.webm", "Public domain", "USDA"),
    "frisch": ("File:Karl von Frisch - Atelier Veritas, c. 1926.jpg", "Public domain", "Stefanie Ludwig, Atelier Veritas (c. 1926)"),
}
CLIPS = {
    "Polinización de un girasol.webm": ("CC BY 2.0", "Oscar Gil Fernández"),
    "Waggle Dance.webm": ("CC BY 2.0", "OakleyOriginals"),
    "East-Learns-from-West-Asiatic-Honeybees-Can-Understand-Dance-Language-of-European-Honeybees-pone.0002365.s005.ogv":
        ("CC BY 3.0", "Su S, Cai F, Si A, Zhang S, Tautz J, Chen S, Giurfa M"),
    "Western Honey Bee (Apis mellifera) in snapdragon.webm": ("CC BY 4.0", "Tlee6552"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 10: 11}                   # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {12: 0.9}                 # per-line speeds (slower brings back a dropped word)
HOLD = {"hook": 0.2, "tease": 0.2, "back": 0.2, "twist": 0.2, "run": 0.2, "dir": 0.3, "far": 0.4,
        "follow": 0.2, "nobel": 0.2, "home": 0.2, "quiz": 1.5, "answer": 0.2}


def kwl(tl, scene, li, word, which=0):
    """Like kw(), for the li-th line of a scene (kw() only reads the scene's first line)."""
    l = tl["lines"][tl["scenes"][scene]["line"] + li]
    n = 0
    for w in l["words"]:
        if "".join(c for c in w["w"].lower() if c.isalnum()).startswith(word):
            if n == which:
                return w["s"]
            n += 1
    return l["s"]


def music_hits(tl, kw):
    return [kw(tl, "twist", "taraf"), kw(tl, "far", "door")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.whoosh(0.12), kw(tl, "hook", "raasta"))                    # flight path
    put(M.boom(0.18), kw(tl, "hook", "kaise"))                       # pill shakes in
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)               # the "?" card pulls out
    put(M.scan(0.6, 0.05), kw(tl, "tease", "naach"))                 # figure-eight hint
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "back", "phool"))
    put(M.whoosh(0.16), kw(tl, "back", "chhatte") - 0.15)            # whip pan to the comb
    put(M.pop(), kw(tl, "back", "naachti"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "jaante"))
    put(M.pop(), kw(tl, "twist", "taraf"))
    put(M.scan(0.5, 0.05), kw(tl, "twist", "kitni"))
    put(M.ding(0.12), kw(tl, "twist", "door"))
    put(M.scan(0.8, 0.05), kw(tl, "run", "seedhi"))                  # dance diagram draws
    put(M.ding(0.14), kw(tl, "run", "waggle"))
    put(M.scan(0.6, 0.05), kw(tl, "dir", "disha"))
    put(M.pop(), kw(tl, "dir", "sooraj"))
    put(M.ding(0.12), kw(tl, "dir", "taraf"))
    put(M.scan(0.5, 0.05), kw(tl, "far", "waggle"))
    put(M.scan(0.6, 0.05), kw(tl, "far", "lambi"))
    put(M.ding(0.14), kw(tl, "far", "door"))
    put(M.pop(), kw(tl, "follow", "peeche"))
    put(M.whoosh(0.14), kw(tl, "follow", "phoolon") - 0.2)
    put(M.whoosh(0.12), 0.0 + tl["scenes"]["nobel"]["t0"])          # portrait slides in
    put(M.pop(), kw(tl, "nobel", "karl"))
    put(M.boom(0.2), kw(tl, "nobel", "nobel"))
    put(M.ding(0.16), kw(tl, "nobel", "nobel") + 0.3)
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.scan(0.5, 0.05), kw(tl, "home", "phoolon"))
    put(M.pop(), kw(tl, "home", "door"))
    put(M.boom(0.15), kwl(tl, "home", 1, "haath"))
    put(M.boom(0.15), kwl(tl, "home", 1, "maarna"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "kaise"))
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.pop(), kw(tl, "answer", "naach"))
    put(M.ding(0.16), kw(tl, "answer", "naach") + 0.3)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
