"""Short: "Chaand ka ek hi chehra kyun dikhta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used (kept simple; the only numbers are "lagbhag 27 din", 1959 and 2019):
  - the Moon goes once round the Earth in about 27 days and spins once on its axis in that same
    time, so the same side (the near side) always faces us (NASA Science, "Moon Facts": "The Moon
    makes a complete orbit around Earth in 27 Earth days and rotates or spins at that same rate";
    NASA Science, "Tidal Locking"; NASA Space Place, "All About the Moon": "it also rotates on its
    own axis at the same speed"). Said as "lagbhag 27 din"
  - long ago the young Moon spun fast ("spinning wildly"); Earth's gravity pulled on it and its spin
    slowed "until a single spin on its axis took the same amount of time as one trip around Earth"
    (NASA Science, "Tidal Locking", science advisors O. Aharonson, W. Henning, J. Keller; National
    Geographic 2019: "Earth's gravitational tug has forced the moon's rotation speed to sync up with
    its orbit"). Called "tidal locking" on screen
  - home demo: walk round a chair (or a person) while always facing it; you turn round once too
    (Canadian Space Agency, "Move like the Earth and the Moon": "the Moon-person should always face
    the Earth-person when moving around them"; NASA Science, "Tidal Locking": "like a dancer circling
    - but always facing - its partner"; JPL Night Sky Network / Astronomical Society of the Pacific,
    "Does the Moon Rotate?")
  - the far side is not always dark: "dark side" is a misleading name; at new moon (amavasya) the far
    side has full sunlight while the side facing us has its night (NASA Science, "Moon Facts"; NASA
    Space Place, "All About the Moon": "The side we don't see gets just as much light, so a more
    accurate name for that part of the Moon is the 'far side'"; National Geographic 2019: "During a
    new moon, the lunar near side is plunged into darkness, but the far side is fully lit")
  - the first pictures of the far side: the Soviet probe Luna 3, 7 October 1959 (NASA Science, "First
    Close-up of the Far Side of Moon": "taken by the former Soviet Union's Luna 3 spacecraft - marks
    the first time human beings saw the far side of the Moon"; NASA Science, "Moon Facts": "Humans
    didn't see the lunar far side until a Soviet spacecraft flew past in 1959")
  - China's Chang'e 4 was the first spacecraft to land on the far side, on 2/3 January 2019 (National
    Geographic, "China just landed on the far side of the moon: What comes next?", M. Greshko,
    3 January 2019: "the first spacecraft ever to do so"; The Planetary Society, "Chang'e-4 and Yutu-2: China's mission to the Moon's farside": "the
    first farside landing ever")
  - left out: an India link (Chandrayaan); no licence-clean photo and the Short is already full

Voice notes (F5, voice m1, speed 1.05):
  - line 8 starts with "Kuch log": every take that began with "पीछे" got an extra sound in front of it
  - line 10 says the year in English ("नाइनटीन फिफ्टी नाइन"): "उन्नीस सौ उनसठ" came out slurred in every take
  - the end line is the series take copied from build/gecko/voice/f5_11_e25425f9.wav (seed 23)
"""

TITLE = "Chaand ka ek hi chehra kyun dikhta hai?"
OUT_NAME = "chaand_ka_ek_hi_chehra.mp4"
SLUG = "moon_face"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Chaand ka ek hi chehra kyun dikhta hai? Chalo dekhte hain!",
     "चाँद का एक ही चेहरा क्यों दिखता है? चलो देखते हैं!"),
    ("same", "Dharti se hamesha Chaand ka yahi hissa dikhta hai, peeche wala kabhi nahi!",
     "धरती से हमेशा चाँद का यही हिस्सा दिखता है, पीछे वाला कभी नहीं!"),
    ("orbit", "Chaand lagbhag 27 din mein Dharti ka ek chakkar lagata hai.",
     "चाँद लगभग सत्ताईस दिन में धरती का एक चक्कर लगाता है।"),
    ("spin", "Theek utne hi dinon mein, wo lattu ki tarah khud bhi ek baar ghoom jaata hai!",
     "ठीक उतने ही दिनों में, वो लट्टू की तरह खुद भी एक बार घूम जाता है!"),
    ("face", "Isliye uska wahi chehra hamesha hamari taraf rehta hai!",
     "इसलिए उसका वही चेहरा हमेशा हमारी तरफ रहता है!"),
    ("demo", "Ghar par karke dekho! Kursi ki taraf munh karke uske chaaron taraf ghoomo.",
     "घर पर करके देखो! कुर्सी की तरफ मुँह करके उसके चारों तरफ घूमो।"),
    ("demo", "Chakkar poora hote hi, tum khud bhi ek baar poore ghoom chuke hoge!",
     "चक्कर पूरा होते ही, तुम खुद भी एक बार पूरे घूम चुके होगे!"),
    ("slow", "Bahut pehle Chaand tez ghoomta tha. Dharti ke khinchaav ne use dheema karke chakkar ke barabar kar diya!",
     "बहुत पहले चाँद तेज घूमता था। धरती के खिंचाव ने उसे धीमा करके चक्कर के बराबर कर दिया!"),
    ("dark", "Kuch log peeche wale hisse ko dark side kehte hain, par ye naam galat hai!",
     "कुछ लोग पीछे वाले हिस्से को डार्क साइड कहते हैं, पर ये नाम गलत है!"),
    ("sun", "Amavasya par jab Chaand hamein nahi dikhta, tab peeche wala hissa poori dhoop mein chamakta hai!",
     "अमावस्या पर जब चाँद हमें नहीं दिखता, तब पीछे वाला हिस्सा पूरी धूप में चमकता है!"),
    ("luna", "Far side ki pehli photo 1959 mein, Soviet yaan Luna 3 ne kheenchi thi!",
     "फार साइड की पहली फोटो, नाइनटीन फिफ्टी नाइन में, सोवियत यान लूना थ्री ने खींची थी!"),
    ("lander", "China ka Chang'e 4, 2019 mein, wahan utarne wala pehla yaan bana!",
     "चीन का चांग ई फोर, दो हजार उन्नीस में, वहाँ उतरने वाला पहला यान बना!"),
    ("cta", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"chaand", "chehra", "dharti", "hamesha", "hissa", "peeche", "lagbhag", "27", "din", "chakkar",
             "dinon", "lattu", "ghoom", "khud", "wahi", "taraf", "ghar", "kursi", "munh", "chaaron", "ghoomo",
             "poora", "poore", "tez", "khinchaav", "dheema", "barabar", "dark", "side", "galat", "amavasya",
             "dhoop", "chamakta", "far", "photo", "1959", "soviet", "luna", "3", "china", "change", "4", "2019",
             "pehla", "yaan", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "hook": ("File:Supermoon From Washington.jpg", "Public domain", "NASA / Bill Ingalls"),
    "rise": ("File:Moonrise Baikonur Kazakhstan (NHQ201611130008).jpg", "Public domain", "NASA / Bill Ingalls"),
    "moon": ("File:Moon nearside LRO.jpg", "Public domain", "NASA/GSFC/Arizona State University (Lunar Reconnaissance Orbiter)"),
    "far": ("File:Moon Farside LRO.jpg", "Public domain", "NASA/GSFC/Arizona State University (Lunar Reconnaissance Orbiter)"),
    "earth": ("File:The Earth seen from Apollo 17.jpg", "Public domain", "NASA / Apollo 17 crew"),
    "sun": ("File:The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819.jpg", "Public domain", "NASA/SDO (AIA)"),
    "luna3": ("File:Luna 3 moon.jpg", "Public domain", "OKB-1 (Soviet Luna 3 spacecraft, 7 October 1959)"),
    "lander": ("File:ChangE-4 - PCAM.png", "CC BY 2.0", "CNSA / Siyu Zhang / Kevin M. Gill"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 23, 3: 23, 12: 23}     # per-line seeds, chosen by speech checks (faster-whisper small + medium); 12: the series end line
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"slow": 0.5, "sun": 0.6}      # extra seconds after a scene's last line (so the end state can be read)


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
    return [kw(tl, "spin", "khud"), kw(tl, "sun", "peeche")]


def sfx(put, tl, kw, M):
    put(M.boom(0.35), 0.3)                                           # title slam
    put(M.pop(), kw(tl, "hook", "ek"), pan=-0.3)                     # "ek hi chehra?"
    put(M.pop(0.14), kw(tl, "hook", "chehra"), pan=0.2)              # the face appears
    put(M.pop(), kw(tl, "hook", "kyun"), pan=0.3)
    put(M.whoosh(0.2), kw(tl, "hook", "chalo") - 0.1)                # zoom in
    put(M.scan(0.7, 0.07), kw(tl, "same", "yahi") - 0.1, pan=0.3)    # the reticle on the Moon
    put(M.ding(0.12), kw(tl, "same", "yahi") + 0.2, pan=0.3)
    put(M.whoosh(0.16), kw(tl, "same", "peeche") - 0.15)
    put(M.pop(), kw(tl, "same", "peeche") + 0.15, pan=0.3)           # the question-mark disc
    put(M.click(), kw(tl, "same", "kabhi"), pan=0.3)                 # crossed out
    put(M.scan(1.2, 0.06), kw(tl, "orbit", "lagbhag") - 0.05)        # the Moon goes round
    put(M.ding(0.14), kw(tl, "orbit", "chakkar") + 0.4)
    put(M.pop(), kw(tl, "spin", "lattu"), pan=0.4)                   # the top pops in
    put(M.scan(1.4, 0.07), kw(tl, "spin", "khud") - 0.05)            # the Moon turns once
    put(M.ding(0.14), kw(tl, "spin", "ghoom") + 0.6)
    put(M.ding(0.14), kw(tl, "face", "wahi"))
    put(M.pop(), kw(tl, "face", "taraf") - 0.1)
    put(M.pop(), kw(tl, "demo", "kursi"))                            # the chair
    put(M.pop(), kw(tl, "demo", "munh"), pan=0.2)                    # the child
    put(M.scan(1.6, 0.05), kw(tl, "demo", "ghoomo"))                 # walking round
    put(M.ding(0.16), kwl(tl, "demo", 1, "chuke"))
    put(M.whoosh(0.2), kw(tl, "slow", "tez") - 0.1, pan=0.3)         # spinning fast
    put(M.whoosh(0.14), kw(tl, "slow", "tez") + 0.3, pan=0.3)
    put(M.scan(1.0, 0.07), kw(tl, "slow", "khinchaav"), pan=-0.3)    # the pull
    put(M.ding(0.16), kw(tl, "slow", "barabar"))
    put(M.pop(), kw(tl, "dark", "dark"))
    put(M.click(0.5), kw(tl, "dark", "galat"))                       # the stamp
    put(M.boom(0.18), kw(tl, "dark", "galat"))
    put(M.scan(0.8, 0.06), kw(tl, "sun", "amavasya"), pan=-0.4)      # sunlight rays
    put(M.ding(0.14), kw(tl, "sun", "chamakta"), pan=-0.3)
    put(M.pop(), kw(tl, "luna", "photo"))                            # the photo print
    put(M.ding(0.14), kw(tl, "luna", "1959"))
    put(M.whoosh(0.2), kw(tl, "luna", "soviet"), pan=-0.4)           # Luna 3 flies past
    put(M.scan(0.8, 0.07), kw(tl, "lander", "change"))               # the reticle on the lander
    put(M.pop(), kw(tl, "lander", "2019"), pan=-0.3)
    put(M.ding(0.16), kw(tl, "lander", "pehla"), pan=0.3)
    put(M.click(), kw(tl, "cta", "subscribe") + 0.55)
