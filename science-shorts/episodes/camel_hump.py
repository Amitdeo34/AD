"""Short: "Oont ke kubad mein paani hota hai? Nahi!" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used (kept simple; the only numbers are "1 hafta", "13 minute", "100 litre", 1 and 2 humps):
  - the hump stores fat, not water; the fat is the camel's energy store (San Diego Zoo Wildlife Alliance,
    Animals and Plants, "Camel": "They store fat, not water. The fat becomes an energy source for the
    camel"; National Geographic, "Arabian Camel": "The hump stores up to 80 pounds of fat")
  - when food is scarce the body uses the fat in the hump, so the hump leans over and droops (San Diego
    Zoo: "When food is scarce, the camel's body uses the fat stored in the hump, causing the hump to lean
    over and droop")
  - a camel can go a week or more without water (San Diego Zoo: "A camel can go a week or more without
    water"); said as "ek hafte ya usse bhi zyada"
  - a very thirsty camel can drink about 30 gallons (about 113 litres) in only 13 minutes (National
    Geographic, "Arabian Camel": "A very thirsty animal can drink 30 gallons of water in only 13
    minutes"; San Diego Zoo: up to 145 litres in one drinking session). Said as "100 litre se bhi zyada"
  - the dromedary (Arabian camel) has one hump, the Bactrian camel two (National Geographic: "Arabian
    camels, also known as dromedaries, have only one hump"; San Diego Zoo: "The dromedary camel has one
    hump and the Bactrian camel has two"); Bactrian camels are native to the Gobi Desert of China and
    Mongolia, cold in winter, and grow a shaggy winter coat (San Diego Zoo). The camels of Rajasthan
    are dromedaries (one hump)
  - the camel is Rajasthan's state animal (Government of Rajasthan, cabinet decision 30 June 2014,
    notified September 2014; reported by PTI / Business Standard, "Camel is Rajasthan's State animal",
    19 September 2014). "Registaan ka jahaaz" (ship of the desert) is the common Hindi name
  - double rows of extra-long eyelashes keep sand out of the eyes, and camels can close their nostrils to
    keep sand out of the nose (San Diego Zoo: "Double rows of extra-long eyelashes also help keep sand out
    of the eyes"; "camels can close their nostrils to keep sand out of their nose")
  - left out: "the hump turns into water" (not supported: San Diego Zoo does not say it; scientists
    doubt it), and exact hump weights

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Oont ke kubad mein paani hota hai? Nahi!"
OUT_NAME = "oont_ka_kubad.mp4"
SLUG = "camel_hump"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Oont ke kubad mein paani hota hai? Bilkul nahi!",
     "ऊँट के कूबड़ में पानी होता है? बिल्कुल नहीं!"),
    ("myth", "Bahut log sochte hain ki oont kubad mein paani bharkar rakhta hai.",
     "बहुत लोग सोचते हैं कि ऊँट कूबड़ में पानी भरकर रखता है।"),
    ("fat", "Asal mein kubad mein charbi hoti hai, yaani fat!",
     "असल में कूबड़ में चर्बी होती है, यानी फैट!"),
    ("energy", "Khaana na mile, toh oont isi charbi se taakat leta hai.",
     "खाना न मिले, तो ऊँट इसी चर्बी से ताकत लेता है।"),
    ("droop", "Charbi kam hone lagti hai, toh kubad dheela hokar ek taraf latak jaata hai!",
     "चर्बी कम होने लगती है, तो कूबड़ ढीला होकर एक तरफ लटक जाता है!"),
    ("days", "Oont bina paani piye, ek hafte ya usse bhi zyada chal sakta hai!",
     "ऊँट बिना पानी पिए, एक हफ्ते या उससे भी ज्यादा चल सकता है!"),
    ("drink", "Kya aap jaante ho? Bahut pyaasa oont sirf 13 minute mein, 100 litre se bhi zyada paani pee jaata hai!",
     "क्या आप जानते हो? बहुत प्यासा ऊँट सिर्फ तेरह मिनट में, सौ लीटर से भी ज्यादा पानी पी जाता है!"),
    ("quiz", "Quiz time! Gino, in dono oonton ke kitne kubad hain?",
     "क्विज टाइम! गिनो, इन दोनों ऊँटों के कितने कूबड़ हैं?"),
    ("one", "Iska ek kubad! Ye dromedary hai, Rajasthan wala oont.",
     "इसका एक कूबड़! ये ड्रोमेडरी है, राजस्थान वाला ऊँट।"),
    ("two", "Iske do kubad! Ye Bactrian oont hai, Gobi ke thande registaan wala.",
     "इसके दो कूबड़! ये बैक्ट्रियन ऊँट है, गोबी के ठंडे रेगिस्तान वाला।"),
    ("raj", "Rajasthan mein oont ko registaan ka jahaaz kehte hain, aur ye wahan ka rajya pashu bhi hai!",
     "राजस्थान में ऊँट को रेगिस्तान का जहाज कहते हैं, और ये वहाँ का राज्य पशु भी है!"),
    ("sand", "Lambi palkein aur band hone wale nathune, ret ko aankh aur naak se door rakhte hain!",
     "लंबी पलकें और बंद होने वाले नथुने, रेत को आँख और नाक से दूर रखते हैं!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"oont", "kubad", "paani", "nahi", "charbi", "fat", "taakat", "dheela", "latak", "hafte", "zyada",
             "pyaasa", "13", "minute", "100", "litre", "quiz", "kitne", "ek", "do", "dromedary", "bactrian",
             "rajasthan", "gobi", "thande", "registaan", "jahaaz", "rajya", "pashu", "palkein", "nathune",
             "ret", "aankh", "naak", "like", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "side": ("File:Thirsty 1 (4313440802).jpg", "CC BY 2.0", "KELANTAN JOTTINGS"),
    "safari": ("File:Camel Safari at Sam Sand Dunes in Jaisalmer.jpg", "CC0", "Rudolph.A.furtado"),
    "thar": ("File:20170308 121000 Desert Thar between Bikaner and Jaisalmer anagoria.JPG", "CC BY 3.0", "Anagoria"),
    "droop": ("File:Humphrey (3831463812).jpg", "CC BY 2.0", "Becks"),
    "dunes": ("File:Desert Break (6652765719).jpg", "CC BY 2.0", "Michael Day"),
    "tree": ("File:Camel under the shed of tree.jpg", "CC BY 4.0", "Krishnav soni"),
    "snow": ("File:Bactrian Camel photo.jpg", "CC BY 2.0", "Jim Winstead"),
    "sunset": ("File:In the evening, When the day is done..EXPLORED - Flickr - Manoj Kengudelu.jpg", "CC BY 2.0",
               "Manoj Vasanth from Bangalore, India"),
    "face": ("File:Dromedary Arabian camel (8454264337).jpg", "CC BY 2.0", "shankar s. from Dubai, United Arab Emirates"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {5: 11, 7: 11, 8: 11, 11: 11}                         # per-line seeds, chosen by speech-recognition checks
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
    return [kw(tl, "fat", "charbi"), kw(tl, "one", "ek")]


def sfx(put, tl, kw, M):
    put(M.boom(0.35), 0.3)                                           # title slam
    put(M.pop(), kw(tl, "hook", "paani"), pan=-0.2)                  # water fills the hump
    put(M.click(0.5), kw(tl, "hook", "nahi"))                        # the NAHI stamp
    put(M.boom(0.18), kw(tl, "hook", "nahi"))
    put(M.pop(0.14), kw(tl, "myth", "sochte"), pan=0.3)              # the thought bubble
    put(M.ding(0.12), kw(tl, "myth", "rakhta"), pan=0.3)
    put(M.scan(0.9, 0.07), kw(tl, "fat", "kubad") - 0.1)             # the X-ray scan
    put(M.pop(), kw(tl, "fat", "charbi"))
    put(M.click(), kw(tl, "fat", "charbi") + 0.3, pan=0.4)           # water crossed out
    put(M.ding(0.14), kw(tl, "fat", "fat"))
    put(M.pop(), kw(tl, "energy", "khaana"), pan=-0.4)               # the leaves
    put(M.click(), kw(tl, "energy", "khaana") + 0.25, pan=-0.4)
    put(M.scan(1.2, 0.06), kw(tl, "energy", "charbi"), pan=0.3)      # the battery charges
    put(M.ding(0.14), kw(tl, "energy", "taakat"), pan=0.4)
    put(M.scan(1.0, 0.05), kw(tl, "droop", "kam"))                   # the hump shrinks
    put(M.whoosh(0.14), kw(tl, "droop", "dheela"))
    put(M.pop(), kw(tl, "droop", "latak"))
    put(M.pop(), kw(tl, "days", "bina"), pan=0.4)                    # the calendar
    put(M.scan(1.0, 0.05), kw(tl, "days", "bina") + 0.2, pan=0.4)
    put(M.ding(0.14), kw(tl, "days", "zyada"), pan=0.4)
    put(M.pop(), kw(tl, "drink", "kya"))
    put(M.pop(0.14), kw(tl, "drink", "kya") + 0.35)
    put(M.whoosh(0.18), kw(tl, "drink", "bahut") - 0.1)
    put(M.scan(1.0, 0.06), kw(tl, "drink", "13"), pan=-0.4)          # the stopwatch
    put(M.scan(1.2, 0.06), kw(tl, "drink", "100"), pan=0.3)          # the litre gauge
    put(M.ding(0.16), kw(tl, "drink", "pee"), pan=0.3)
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "kitne"))                            # question marks
    put(M.pop(0.12), kw(tl, "quiz", "kitne") + 0.24)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.16), kw(tl, "one", "ek"))                           # answer A
    put(M.pop(), kw(tl, "one", "dromedary"))
    put(M.ding(0.16), kw(tl, "two", "do"))                           # answer B
    put(M.ding(0.12), kw(tl, "two", "do") + 0.2)
    put(M.pop(), kw(tl, "two", "bactrian"))
    put(M.whoosh(0.16), kw(tl, "raj", "registaan") - 0.1)
    put(M.boom(0.2), kw(tl, "raj", "rajya"))                         # the medal
    put(M.ding(0.16), kw(tl, "raj", "rajya") + 0.2)
    put(M.scan(0.6, 0.06), kw(tl, "sand", "palkein"), pan=0.4)       # reticle on the eye
    put(M.scan(0.6, 0.06), kw(tl, "sand", "nathune"), pan=-0.4)      # reticle on the nostril
    put(M.whoosh(0.12), kw(tl, "sand", "ret"))                       # blowing sand
    put(M.ding(0.14), kw(tl, "sand", "ret") + 0.5)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
