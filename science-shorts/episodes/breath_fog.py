"""Short: "Sardi mein munh se dhuaan kyun nikalta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- Our breath is warm and holds water vapour, an invisible gas. NASA Science for kids, "How Do Clouds Form?"
  (science.nasa.gov/kids/earth/how-do-clouds-form/): "water vapor, an invisible gas"; Washington State University,
  "Ask Dr. Universe: Why do mirrors fog up when you breathe on them?" (askdruniverse.wsu.edu, 26 Feb 2021): we breathe
  out water, "the water vapor that comes from your warm human body".
- In cold air the vapour cools and condenses into tiny droplets of liquid water, which we see as a little cloud.
  WSU Ask Dr. Universe: "As we breathe into the chilly air, the warm water vapor condenses into tiny droplets of
  liquid water." NASA kids: cooled air cannot hold all its vapour, so the vapour "turns into liquid water droplets";
  warmer air can hold more water vapour. UCAR Center for Science Education, "Humidity": warmer air holds more water
  vapour.
- In summer the air is warm, so the breath vapour does not turn into droplets and stays invisible (same sources:
  warm air holds more vapour).
- Animals' warm breath shows in cold air in the same way (same physics; the photos show bison, a grizzly bear and
  calves with their breath showing in cold air).
- It is not smoke: it is like a small cloud. NWS Flagstaff, "Clouds and Contrails" (weather.gov/fgz/CloudsContrails):
  cloud formation is "very similar to the process that occurs when you breath on a cold winter day"; "see your own
  breath in the form of a cloud". UCAR, "Clouds and How They Form": clouds are made of tiny water droplets or ice
  crystals.
- A cold mirror or glass fogs up when you breathe on it: thousands of tiny droplets form, then disappear (WSU Ask
  Dr. Universe). The home activity is a gentle breath on a cold mirror or a cold steel glass, with a grown-up.
- The vapour dots, droplets and thermometers are DIAGRAMS, not photos. Not claimed: any temperature number or
  droplet size.

Photos and clip: Wikimedia Commons (public domain, CC0, CC BY 2.0 / 3.0 / 4.0), each licence checked: two people
walking in snow seen from behind, bison and a grizzly bear in Yellowstone (US National Park Service, public domain),
calves with steaming breath, frosty grass, a cold glass and a fogged window with condensation, water droplets on
glass, a slice of watermelon held up against a summer sky, a single cloud, and a cloud time-lapse clip; full
credits in episodes/breath_fog_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Sardi mein munh se dhuaan kyun nikalta hai?"
OUT_NAME = "sardi_mein_munh_se_dhuaan_kyun_nikalta_hai.mp4"
SLUG = "breath_fog"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Sardi mein munh se dhuaan kyun nikalta hai?",
     "सर्दी में मुंह से धुआं क्यों निकलता है?"),
    ("tease", "Jawaab sun kar hairaan ho jaoge! End mein quiz bhi hai!",
     "जवाब सुन कर हैरान हो जाओगे! एंड में क्विज भी है!"),
    ("vapour", "Hamari garam saans mein paani ki bhaap hoti hai, jo dikhti nahi!",
     "हमारी गरम सांस में पानी की भाप होती है, जो दिखती नहीं!"),
    ("cold", "Thandi hawa mein yeh bhaap jhat se thandi ho jaati hai!",
     "ठंडी हवा में ये भाप झट से ठंडी हो जाती है!"),
    ("drops", "Thandi bhaap paani ki nanhi nanhi boondon mein badal jaati hai!",
     "ठंडी भाप पानी की नन्ही नन्ही बूंदों में बदल जाती है!"),
    ("cloud", "Dher saari boondein milkar humein safed dhuaan jaisi dikhti hain!",
     "ढेर सारी बूंदें मिलकर हमें सफेद धुएं जैसी दिखती हैं!"),
    ("summer", "Garmi mein hawa garam hoti hai, isliye bhaap dikhti hi nahi!",
     "गर्मी में हवा गरम होती है, इसलिए भाप दिखती ही नहीं!"),
    ("animal", "Jaanwaron ki garam saans bhi sardi mein aise hi dikhti hai!",
     "जानवरों की गरम सांस भी सर्दी में ऐसे ही दिखती है!"),
    ("twist", "Kya aap jaante ho? Munh ka yeh dhuaan asal mein ek chhota sa baadal hai!",
     "क्या आप जानते हो? मुंह का ये धुआं असल में एक छोटा सा बादल है!"),
    ("home", "Ghar par dekho! Badon ke saath, thande sheeshe par dheere se saans chhodo!",
     "घर पर देखो! बड़ों के साथ, ठंडे शीशे पर धीरे से सांस छोड़ो!"),
    ("mirror", "Sheeshe par nanhi boondon ki dhundh aayegi, phir gayab ho jaayegi!",
     "शीशे पर नन्ही बूंदों की धुंध आएगी, फिर गायब हो जाएगी!"),
    ("quiz", "Quiz time! Munh ka dhuaan kis cheez se bana hai?",
     "क्विज टाइम! मुंह का धुआं किस चीज से बना है?"),
    ("answer", "Bilkul sahi, paani ki nanhi boondon se! Shaabaash!",
     "बिल्कुल सही, पानी की नन्ही बूंदों से! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"munh", "dhuaan", "kyun", "jawaab", "hairaan", "quiz", "garam", "saans", "bhaap", "nahi", "thandi",
             "jhat", "nanhi", "boondon", "boondein", "safed", "garmi", "jaanwaron", "baadal", "ghar", "dekho", "badon",
             "sheeshe", "dheere", "dhundh", "gayab", "sahi", "shaabaash"}
ASSETS = {
    "snow": ("File:Snowboarders breath on a cold day (Unsplash).jpg", "CC0", "Alain Wong"),
    "bison": ("File:Bison herd sunrise at -20°F (d1617be8-300b-45cf-9a26-291953fe197f).jpg", "Public domain", "Jacob W. Frank, US National Park Service"),
    "bear": ("File:Grizzly bear (aa0ace2b-bd74-4bce-bb41-3f24c8107d54).jpg", "Public domain", "Jim Peaco, US National Park Service"),
    "calves": ("File:Steaming breath (3754232488).jpg", "CC BY 2.0", "Beatrice Murch"),
    "frost": ("File:Frosty grass in the morning sun - Flickr - conall...jpg", "CC BY 2.0", "Conall"),
    "drops": ("File:Condensation droplets on glass surface.jpg", "CC BY 4.0", "Dreamora96x"),
    "macro": ("File:Macro view of water droplets on transparent surface.jpg", "CC BY 4.0", "Dreamora96x"),
    "glass": ("File:Cold water (1733066814).jpg", "CC BY 2.0", "くーさん"),
    "window": ("File:Windowcondensation.jpg", "Public domain", "Doggo19292"),
    "summer": ("File:Summer (Unsplash).jpg", "CC0", "Juja Han"),
    "cloud": ("File:Awan-awan.jpg", "CC0", "PenaTulip"),
}
CLIPS = {
    "2014-05-29 17-19-06 timelapse-nuages-belfort.ogv": ("CC BY 3.0", "Thomas Bresson"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {4: 3, 5: 11, 9: 3, 10: 3}   # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {9: 0.9}           # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "vapour": 0.25, "cold": 0.25, "drops": 0.3, "cloud": 0.3, "summer": 0.25,
        "animal": 0.25, "twist": 0.3, "home": 0.25, "mirror": 0.25, "quiz": 1.4, "answer": 0.25}


def music_hits(tl, kw):
    return [kw(tl, "drops", "nanhi"), kw(tl, "twist", "baadal")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "jawaab") - 0.3)
    put(M.pop(), kw(tl, "tease", "hairaan"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.12), kw(tl, "vapour", "garam"))                   # the warm breath
    put(M.pop(), kw(tl, "vapour", "bhaap"))
    put(M.pop(0.14), kw(tl, "vapour", "dikhti"))
    put(M.whoosh(0.1), kw(tl, "cold", "thandi"))
    put(M.pop(), kw(tl, "cold", "jhat"))
    put(M.ding(0.12), kw(tl, "drops", "nanhi"))
    put(M.pop(), kw(tl, "drops", "badal"))
    put(M.whoosh(0.14), kw(tl, "cloud", "safed") - 0.3)              # the pull-out
    put(M.pop(), kw(tl, "summer", "garmi"))
    put(M.pop(), kw(tl, "summer", "dikhti"))
    put(M.pop(), kw(tl, "animal", "jaanwaron"), pan=-0.2)
    put(M.pop(), kw(tl, "animal", "sardi"), pan=0.2)
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "munh"))
    put(M.boom(0.18), kw(tl, "twist", "baadal"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.pop(), kw(tl, "home", "thande"))
    put(M.whoosh(0.1), kw(tl, "mirror", "dhundh"))
    put(M.ding(0.12), kw(tl, "mirror", "gayab"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(2):
        put(M.pop(0.12), kw(tl, "quiz", "bana") + 0.2 + i * 0.2, pan=-0.3 + 0.6 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "paani") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
