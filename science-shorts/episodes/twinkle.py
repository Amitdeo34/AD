"""Short: "Taare timtimaate kyun hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used (no numbers):
  - stars twinkle because we see them through our moving air: shifting pockets of air bend their light (NASA
    Science, Hubble, "Why Have a Telescope in Space?": "When you look up at the stars in the sky, they seem to
    twinkle. That's because shifting pockets of air in Earth's atmosphere distort your view, even on the clearest
    nights."; University of Wisconsin-Madison News, "Curiosities: Why do stars appear to twinkle in the night
    sky?", 1 Nov 2010, quoting James Lattis, director of UW-Madison Space Place: "Stars twinkle because we view
    them through our atmosphere"; "A ray of starlight bends slightly each time it enters warmer or cooler air";
    Hong Kong Observatory, "Why do stars twinkle?": "What distorts the light coming from a star is temperature
    variations in the air"); the twinkling is called scintillation (shown on screen)
  - stars are so far away that they look like tiny points; planets are closer, show tiny discs, and twinkle much
    less (UW-Madison: "Planets are so much closer that we can actually see their disks"; "planets generally don't
    twinkle nearly as much as stars"; Hong Kong Observatory: stars "can be treated as points of light")
  - ghar par dekho: a bright dot that does not twinkle may be a planet such as Venus (Shukra) or Jupiter
    (Brihaspati) (follows from the point above; said with "ho sakta hai")
  - near the horizon the light crosses the most air, so stars low in the sky twinkle more (Penn State, ASTRO 801,
    "The Effect of the Earth's Atmosphere": looking near the horizon "you are looking through a path with the
    maximum amount of atmosphere between you and the object"; "Turbulent motion in different layers of air in the
    atmosphere blurs the light from stars" ... "this is why stars appear to twinkle")
  - Hubble orbits above the air, so it sees no twinkle (NASA Hubble page: "Hubble was placed into orbit above the
    atmosphere to avoid these effects"; UW-Madison: "Seen from the moon, where there is no atmosphere, stars do not
    twinkle at all")
  - left out: colours of twinkling, adaptive optics, star distances

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Taare timtimaate kyun hain?"
OUT_NAME = "taare_timtimaate_kyun_hain.mp4"
SLUG = "twinkle"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Raat mein taare timtimaate kyun hain?",
     "रात में तारे टिमटिमाते क्यों हैं?"),
    ("tease", "Kya taare sach mein jhapakte hain? Nahi! End mein quiz bhi hai!",
     "क्या तारे सच में झपकते हैं? नहीं! एंड में क्विज भी है!"),
    ("far", "Taare bahut door hain, isliye nanhe bindu jaise dikhte hain.",
     "तारे बहुत दूर हैं, इसलिए नन्हे बिंदु जैसे दिखते हैं।"),
    ("air", "Taaron ki roshni, hamari hawa ki kai parton se hokar aati hai.",
     "तारों की रोशनी, हमारी हवा की कई परतों से होकर आती है।"),
    ("move", "Kahin garam hawa, kahin thandi, aur ye hawa hamesha hilti rehti hai!",
     "कहीं गरम हवा, कहीं ठंडी, और ये हवा हमेशा हिलती रहती है!"),
    ("bend", "Har parat roshni ko thoda idhar udhar mod deti hai, isliye taara timtimata dikhta hai!",
     "हर परत रोशनी को थोड़ा इधर उधर मोड़ देती है, इसलिए तारा टिमटिमाता दिखता है!"),
    ("twist", "Kya aap jaante ho? Grah kam timtimaate hain!",
     "क्या आप जानते हो? ग्रह कम टिमटिमाते हैं!"),
    ("disc", "Grah paas hain, wo nanhi thaali jaise hain, isliye unki chamak kam hilti hai!",
     "ग्रह पास हैं, वो नन्ही थाली जैसे हैं, इसलिए उनकी चमक कम हिलती है!"),
    ("home", "Ghar par dekho! Jo chamakta bindu na timtimaaye, wo Shukra ya Brihaspati grah ho sakta hai!",
     "घर पर देखो! जो चमकता बिंदु न टिमटिमाए, वो शुक्र या बृहस्पति ग्रह हो सकता है!"),
    ("low", "Aasmaan mein neeche wale taare zyada timtimaate hain, unki roshni zyada hawa paar karti hai!",
     "आसमान में नीचे वाले तारे ज्यादा टिमटिमाते हैं, उनकी रोशनी ज्यादा हवा पार करती है!"),
    ("quiz", "Quiz time! Hubble telescope ko antariksh mein, taare timtimaate dikhenge ya nahi?",
     "क्विज टाइम! हबल टेलीस्कोप को अंतरिक्ष में, तारे टिमटिमाते दिखेंगे या नहीं?"),
    ("answer", "Nahi! Wahan hilti hawa nahi hai, isliye taare nahi timtimaate!",
     "नहीं! वहाँ हिलती हवा नहीं है, इसलिए तारे नहीं टिमटिमाते!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"taare", "timtimaate", "jhapakte", "nahi", "quiz", "door", "bindu", "roshni", "hawa", "parton",
             "garam", "thandi", "hilti", "parat", "mod", "timtimata", "grah", "kam", "thaali", "chamak", "shukra",
             "brihaspati", "neeche", "zyada", "hubble", "antariksh", "like", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "sky": ("File:My Space Ship Rock (216267149).jpeg", "CC BY 3.0", "Yosippavar"),
    "wayanad": ("File:Nightsky, Wayanad 2.jpg", "CC BY 4.0", "Shyamal L."),
    "field": ("File:Anfal Shamsudeen 2015-08-18 (Unsplash).jpg", "CC0", "Anfal Shamsudeen"),
    "atmo": ("File:Top of Atmosphere.jpg", "Public domain", "NASA Earth Observatory"),
    "isslimb": ("File:Sunset from the ISS.JPG", "Public domain", "NASA, ISS Expedition 23 crew"),
    "conj1": ("File:Conjunction of Venus and Jupiter at sunset 44 Philippine Pde Palm Beach L1020467.jpg", "CC0",
              "John Robert McPherson"),
    "conj2": ("File:Jupiter Venus Conjunction - 6-30-15 (20751194104).jpg", "CC BY 2.0", "Daniel Ramirez"),
    "jupiter": ("File:Jupiter, image taken by NASA's Hubble Space Telescope, June 2019 - Edited.jpg", "Public domain",
                "NASA, ESA, and A. Simon (NASA Goddard), edited by PlanetUser"),
    "hubble": ("File:HST-SM4.jpeg", "Public domain", "NASA, crew of STS-125"),
    "proxima": ("File:New shot of Proxima Centauri, our nearest neighbour (10581847073).jpg", "CC BY 2.0",
                "ESA/Hubble & NASA"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"quiz": 1.6}                  # extra seconds after a scene's last line (the quiz countdown)


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "bend", "har"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "timtimaate"), pan=0.3)          # the question
    put(M.pop(), kw(tl, "tease", "jhapakte"), pan=-0.3)
    put(M.boom(0.18), kw(tl, "tease", "nahi"))                       # the NAHI stamp
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.scan(0.7, 0.05), kw(tl, "far", "nanhe"))                   # the zoom onto one star
    put(M.ding(0.12), kw(tl, "far", "bindu"))
    put(M.scan(0.9, 0.05), kw(tl, "air", "kai"))                     # the air layers draw on
    put(M.pop(), kw(tl, "air", "parton"))
    put(M.pop(), kw(tl, "move", "garam"), pan=-0.3)
    put(M.pop(), kw(tl, "move", "thandi"), pan=0.3)
    put(M.whoosh(0.12), kw(tl, "move", "hilti"))
    put(M.whoosh(0.12), kw(tl, "bend", "idhar"))
    put(M.ding(0.12), kw(tl, "bend", "timtimata"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.ding(0.14), kw(tl, "twist", "kam"))
    put(M.pop(), kw(tl, "disc", "thaali"))
    put(M.ding(0.12), kw(tl, "disc", "kam"))
    put(M.pop(), kw(tl, "home", "shukra"), pan=-0.3)
    put(M.pop(), kw(tl, "home", "brihaspati"), pan=0.3)
    put(M.pop(), kw(tl, "low", "neeche"))
    put(M.scan(0.8, 0.05), kw(tl, "low", "hawa"))                    # the long path draws on
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "dikhenge"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "nahi"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "nahi"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
