"""Short: "Ghonghe ka ghar uske saath kaise badhta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- A snail hatches with a tiny shell, and that first shell stays as the very tip of the adult shell. Smithsonian
  Insider, "African giant snails: Q&A with Smithsonian mollusk curator Ellen Strong" (July 2014): "The very tip of
  the snail's shell is the shell it had as a hatchling and it has incrementally grown in a spiral shape".
- The shell is joined to the body: the mantle "is the material connecting the snail's body to its shell" (Missouri
  Department of Conservation, field guide "Land Snails and Slugs"); "this layer connects the animal to its shell"
  (Woods Hole Oceanographic Institution, Ocean Learning Hub, "How are seashells made?"). Mollusks build their own
  shells, "stay in the same shells for their entire lives and never stop adding to them" (Smithsonian Magazine, Ask
  Smithsonian, "How do snails get their shells?", November 2021, Jerry Harasewych, curator emeritus, National
  Museum of Natural History).
- Hermit crabs live in empty mollusc shells and "must regularly upgrade their shell to suit their growing bodies"
  (University College Cork, Natural History Collections, "Hermit crab").
- The mantle builds the shell from layers of calcium carbonate (Smithsonian Magazine, above; WHOI, above); land snail
  shells "are made mostly of calcium carbonate" (Carnegie Museum of Natural History, "Land Snail Ecology and Forest
  Calcium"). New shell is added at the opening: "A snail adds to its shell around the opening, where it pokes its
  head out" (WHOI); "a new ring of calcium carbonate around the opening at each growth stage", so the shell grows in
  a spiral (Australian Museum, "Giant Panda Snail").
- Growth lines: "The result is growth rings, like those in a tree" (WHOI). Snails need calcium for the shell, from
  soil and rock (Carnegie Museum; Missouri Department of Conservation): in the description only.
- Safety: CDC, "About Rat Lungworm Disease": if you handle snails or slugs, wear gloves and wash your hands. The tip
  says: look with a grown-up after rain, do not pull the snail off, and wash hands afterwards.
- The spiral-growth picture and the "new layer at the opening" are drawn DIAGRAMS (tagged on screen).

Photos and clip (Wikimedia Commons; licences checked on the Commons API; none used in earlier Shorts):
  hookusda "20180320-OC-PJK-9751 TONED.jpg" (public domain, USDA): giant African land snail shell on a leaf
  gate     "Giant African snail (Achatina fulica) climbing gate.jpg" (CC0, Scot Nelson)
  eggs     "Achatina fulica eggs.jpg" (CC BY 3.0 AU, Ken Walker, Museum Victoria): eggs and hatchlings with tiny shells
  embryo   "Achatina fulica embryo.png" (CC BY 3.0 AU, Ken Walker, Museum Victoria): a baby snail's first shell
  ze1      "Garden Snail 20191228 190415.jpg" (CC BY 2.0, Zachi Evenor): garden snail on white, body and shell
  hc       "Hermit-Crab.jpg" (public domain, ZooFari): a hermit crab in a borrowed sea shell
  l171     "Lissachatina fulica 171262761.jpg" (CC BY 4.0, Ken-ichi Ueda): side view, the shell opening
  l222     "Lissachatina fulica 222364342.jpg" (CC0, Andra Waagmeester): growth lines on the shell
  wall2    "2 snails climbing a wall outdoors.jpg" (CC0, 999real)
  l192     "Lissachatina fulica 192041134.jpg" (CC0, Brendan)
  pd       "Snail1web.jpg" (public domain, Jon Sullivan): garden snail on flowers
  crawl    clip "Zwei Weinbergschnecken.webm" (CC0, Pd4u): a Roman snail crawling in grass (frames crawl_000..053)
Full credits in episodes/snail_shell_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Ghonghe ka ghar uske saath kaise badhta hai?"
OUT_NAME = "ghonghe_ka_ghar_kaise_badhta.mp4"
SLUG = "snail_shell"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Ghonghe ka ghar uske saath kaise badhta hai?",
     "घोंघे का घर उसके साथ कैसे बढ़ता है?"),
    ("tease", "Raaz uske sharir mein chhupa hai! End mein quiz bhi hai!",
     "राज उसके शरीर में छुपा है! एंड में क्विज भी है!"),
    ("born", "Nanha ghongha ande se, chhote se shell ke saath nikalta hai!",
     "नन्हा घोंघा अंडे से, छोटे से शेल के साथ निकलता है!"),
    ("body", "Shell uske sharir ka hi ek hissa hai!",
     "शेल उसके शरीर का ही एक हिस्सा है!"),
    ("crab", "Hermit crab bada hone par, naya khaali shell dhoondhta hai!",
     "हर्मिट क्रैब बड़ा होने पर, नया खाली शेल ढूंढता है!"),
    ("twist", "Kya aap jaante ho? Ghongha apna ghar kabhi nahi badalta, ghar khud uske saath badhta hai!",
     "क्या आप जानते हो? घोंघा अपना घर कभी नहीं बदलता, घर खुद उसके साथ बढ़ता है!"),
    ("mantle", "Mantle naam ka hissa, shell ke kinaare par calcium carbonate ki parat jodta hai!",
     "मेंटल नाम का हिस्सा, शेल के किनारे पर कैल्शियम कार्बोनेट की परत जोड़ता है!"),
    ("spiral", "Jaise jaise ghongha badhta hai, shell spiral mein bada hota jaata hai!",
     "जैसे जैसे घोंघा बढ़ता है, शेल स्पाइरल में बड़ा होता जाता है!"),
    ("lines", "Shell par bani lakeerein batati hain, ki shell kahan kahan badha!",
     "शेल पर बनी लकीरें बताती हैं, कि शेल कहां कहां बढ़ा!"),
    ("home", "Ghar par dekho! Baarish ke baad, kisi bade ke saath, deewar ya patte par ghongha dhoondho!",
     "घर पर देखो! बारिश के बाद, किसी बड़े के साथ, दीवार या पत्ते पर घोंघा ढूंढो!"),
    ("home", "Uska spiral dekho, use kheenchna mat, aur haath dho lena!",
     "उसका स्पाइरल देखो, उसे खींचना मत, और हाथ धो लेना!"),
    ("quiz", "Quiz time! Ghonghe ka shell kaun banata hai?",
     "क्विज टाइम! घोंघे का शेल कौन बनाता है?"),
    ("answer", "Ghongha khud banata hai, apne mantle se! Shabaash!",
     "घोंघा खुद बनाता है, अपने मेंटल से! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"ghonghe", "ghongha", "ghar", "saath", "badhta", "raaz", "sharir", "quiz", "nanha", "ande", "chhote",
             "shell", "hissa", "hermit", "crab", "khaali", "dhoondhta", "kabhi", "khud", "mantle", "munh", "calcium",
             "carbonate", "kinaare", "parat", "spiral", "bada", "lakeerein", "badha", "baarish", "bade", "deewar",
             "patte", "kheenchna", "haath", "kaun", "banata", "shabaash"}
ASSETS = {
    "hookusda": ("File:20180320-OC-PJK-9751 TONED.jpg", "Public domain", "USDA"),
    "gate": ("File:Giant African snail (Achatina fulica) climbing gate.jpg", "CC0", "Scot Nelson"),
    "eggs": ("File:Achatina fulica eggs.jpg", "CC BY 3.0 AU", "Ken Walker, Museum Victoria"),
    "embryo": ("File:Achatina fulica embryo.png", "CC BY 3.0 AU", "Ken Walker, Museum Victoria"),
    "ze1": ("File:Garden Snail 20191228 190415.jpg", "CC BY 2.0", "Zachi Evenor"),
    "hc": ("File:Hermit-Crab.jpg", "Public domain", "ZooFari"),
    "l171": ("File:Lissachatina fulica 171262761.jpg", "CC BY 4.0", "Ken-ichi Ueda"),
    "l222": ("File:Lissachatina fulica 222364342.jpg", "CC0", "Andra Waagmeester"),
    "wall2": ("File:2 snails climbing a wall outdoors.jpg", "CC0", "999real"),
    "l192": ("File:Lissachatina fulica 192041134.jpg", "CC0", "Brendan"),
    "pd": ("File:Snail1web.jpg", "Public domain", "Jon Sullivan"),
}
CLIPS = {
    "Zwei Weinbergschnecken.webm": ("CC0", "Pd4u"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {9: 0.9, 12: 0.9}         # per-line speeds (slower brings back a dropped word)
HOLD = {"hook": 0.2, "tease": 0.2, "born": 0.2, "body": 0.2, "crab": 0.2, "twist": 0.2, "mantle": 0.2,
        "spiral": 0.2, "lines": 0.2, "home": 0.2, "quiz": 1.5, "answer": 0.2}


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
    return [kw(tl, "twist", "khud"), kw(tl, "spiral", "spiral")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(), kw(tl, "hook", "saath"))
    put(M.boom(0.18), kw(tl, "hook", "badhta"))                      # arrows push out
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)               # the "?" card pulls out
    put(M.scan(0.5, 0.05), kw(tl, "tease", "sharir"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.scan(0.5, 0.05), kw(tl, "born", "ande"))
    put(M.pop(0.14), kw(tl, "born", "chhote"))                       # magnifier
    put(M.pop(), kw(tl, "body", "shell"))
    put(M.pop(), kw(tl, "body", "sharir"))
    put(M.ding(0.12), kw(tl, "body", "hissa"))
    put(M.whoosh(0.16), 0.0 + tl["scenes"]["crab"]["t0"])            # card swipes in
    put(M.pop(), kw(tl, "crab", "naya"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "jaante"))
    put(M.whoosh(0.12), kw(tl, "twist", "ghongha") - 0.25)
    put(M.boom(0.15), kw(tl, "twist", "nahi"))
    put(M.ding(0.14), kw(tl, "twist", "khud"))
    put(M.scan(0.5, 0.05), kw(tl, "mantle", "kinaare"))
    put(M.pop(), kw(tl, "mantle", "calcium"))
    put(M.ding(0.12), kw(tl, "mantle", "parat"))
    put(M.scan(0.9, 0.06), kw(tl, "spiral", "jaise"))                # the spiral grows
    put(M.ding(0.14), kw(tl, "spiral", "spiral"))
    put(M.scan(0.6, 0.05), kw(tl, "lines", "lakeerein"))
    put(M.whoosh(0.12), kw(tl, "lines", "kahan"))
    put(M.pop(), kw(tl, "home", "baarish"))
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.scan(0.5, 0.05), kw(tl, "home", "deewar"))
    put(M.boom(0.15), kwl(tl, "home", 1, "kheenchna"))
    put(M.ding(0.12), kwl(tl, "home", 1, "haath"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "kaun"))
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.pop(), kw(tl, "answer", "ghongha"))
    put(M.ding(0.16), kw(tl, "answer", "ghongha") + 0.3)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
