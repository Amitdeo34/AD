"""Short: "Pasina kyun aata hai?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
Facts used (checked against reliable sources):
- We sweat when the body gets hot: in hot weather and when we exercise (play, run). MedlinePlus (US National Library
  of Medicine), Medical Encyclopedia "Sweating" (reviewed 19 May 2025): hot weather and exercise are causes of
  sweating; "Sweating helps your body stay cool." MedlinePlus health topic "Sweat" (updated 7 Aug 2024): "Sweating
  is how your body cools itself", sweating a lot is normal when it is hot or when you exercise. NOAA National Weather
  Service, Amarillo office, "What is the heat index?": "When the body gets too hot, it begins to perspire or sweat to
  cool itself off."
- Sweat glands in the skin make sweat and send it out to the skin surface. MedlinePlus anatomy video "Sweating":
  sweat glands lie deep in the skin and "are connected to the surface by coiled tubes called ducts". MedlinePlus
  "Sweat": "a clear, salty liquid produced by glands in your skin".
- Sweat is mostly water with a little salt. MedlinePlus anatomy video "Sweating": "Sweat is a liquid made from 99%
  water and 1% salt and fat." (on screen: "LAGBHAG 99% PAANI").
- When sweat dries (evaporates) it takes heat away, and the body cools down. MedlinePlus anatomy video: "The
  evaporation of sweat from your skin cools your body down." University of Wollongong, Curious Kids (Assoc. Prof.
  Nigel Taylor, 20 Mar 2018): "If that sweat can evaporate, we will cool down", "Evaporation helps take away heat."
  NWS Amarillo: "Evaporation is a cooling process."
- Moving air (a breeze, a fan) dries sweat faster and cools more. Arizona State University News, "The science of
  sweating still holds surprises" (Joe Rojas-Burke, with Konrad Rykaczewski): "Air movement speeds evaporation and
  enhances cooling."
- On a humid day sweat dries slowly, so we feel hotter. NWS Amarillo: when the relative humidity is high, "the rate
  of evaporation from the body decreases. In other words, the human body feels warmer in humid conditions."
  (Not claimed: that sweat feels "sticky"; no reliable page found that says it.)
- Twist: our skin has lakhs of tiny sweat glands. MedlinePlus anatomy video: "A body has between two and four
  million sweat glands"; MedlinePlus encyclopedia: "A person is born with about 2 to 4 million sweat glands"
  (on screen: "LAGBHAG 20 SE 40 LAAKH"). University of Wollongong: about 2 million.
- Sweating takes water out of the body, so drink water after playing. MedlinePlus encyclopedia: "Drink plenty of
  fluids ... to replace sweat."
- Home activity (with a grown-up): put a little water on the back of the hand, blow on it or hold it in front of a
  fan, and feel it get cool as it dries. This is the same evaporation cooling (sources above).
Visuals: real photos (an adult runner with a sweaty face drinking water, a farmer's shirt soaked with sweat seen from
behind, an adult on an exercise bike, a small desk fan, runners taking cups of water at a fun run, a glass of water,
water on cupped hands), a public-domain NIH illustration of a sweat gland, with clean drawn graphics: DIAGRAMs of skin
with a sweat gland, its duct and sweat coming out, sweat drying and taking heat away, a fan's breeze drying sweat
faster, dry air next to humid air, tiny glands all over the skin, labels, ticks, crosses and quiz cards. No children
in the photos; no heat-stroke scare.
Photos: Wikimedia Commons (public domain / CC0, CC BY), each licence checked through the Commons API; full credits in
episodes/sweat_cool_credits.txt.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""
TITLE = "Pasina kyun aata hai?"
OUT_NAME = "pasina_kyun_aata_hai.mp4"
SLUG = "sweat_cool"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Humein pasina kyun aata hai?",
     "हमें पसीना क्यों आता है?"),
    ("tease", "Pasina hai hamara cooler! End mein quiz bhi hai!",
     "पसीना है हमारा कूलर! एंड में क्विज भी है!"),
    ("hot", "Khelte, bhaagte, ya garmi mein, sharir garam hone lagta hai!",
     "खेलते, भागते, या गर्मी में, शरीर गरम होने लगता है!"),
    ("gland", "Tab skin ki chhoti granthiyan pasina banakar bahar bhejti hain!",
     "तब स्किन की छोटी ग्रंथियां पसीना बनाकर बाहर भेजती हैं!"),
    ("salt", "Pasina zyadatar paani hota hai, thoda sa namak bhi!",
     "पसीना ज्यादातर पानी होता है, थोड़ा सा नमक भी!"),
    ("dry", "Jab pasina sookhta hai, toh sharir ki garmi saath le jaata hai!",
     "जब पसीना सूखता है, तो शरीर की गर्मी साथ ले जाता है!"),
    ("fan", "Pankhe ki hawa pasina jaldi sukhati hai, isliye zyada thandak lagti hai!",
     "पंखे की हवा पसीना जल्दी सुखाती है, इसलिए ज्यादा ठंडक लगती है!"),
    ("humid", "Umas wale din pasina dheere sookhta hai, toh garmi zyada lagti hai!",
     "उमस वाले दिन पसीना धीरे सूखता है, तो गर्मी ज्यादा लगती है!"),
    ("twist", "Kya aap jaante ho? Skin mein laakhon pasine ki nanhi granthiyan hoti hain!",
     "क्या आप जानते हो? स्किन में लाखों पसीने की नन्ही ग्रंथियां होती हैं!"),
    ("drink", "Pasine se sharir ka paani kam hota hai, isliye khelkar paani piyo!",
     "पसीने से शरीर का पानी कम होता है, इसलिए खेलकर पानी पियो!"),
    ("home", "Ghar par dekho! Badon ke saath, geele haath par phoonk maaro, thanda lagega!",
     "घर पर देखो! बड़ों के साथ, गीले हाथ पर फूंक मारो, ठंडा लगेगा!"),
    ("quiz", "Quiz time! Pasina kaise thanda karta hai, sookhkar, ya chamakkar?",
     "क्विज टाइम! पसीना कैसे ठंडा करता है, सूखकर, या चमककर?"),
    ("answer", "Bilkul sahi! Pasina sookhkar humein thanda karta hai! Shaabaash!",
     "बिल्कुल सही! पसीना सूखकर हमें ठंडा करता है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"pasina", "pasine", "kyun", "cooler", "quiz", "khelte", "bhaagte", "garmi", "sharir", "garam", "skin",
             "granthiyan", "bahar", "zyadatar", "paani", "namak", "sookhta", "garmi", "pankhe", "hawa", "jaldi",
             "sukhati", "zyada", "thandak", "umas", "dheere", "laakhon", "nanhi", "kam", "piyo", "badon", "geele", "haath",
             "phoonk", "thanda", "sookhkar", "chamakkar", "bilkul", "shaabaash"}
ASSETS = {
    "sweaty": ("File:Army Reserve 2010 Best Warrior Competition Army Physical Fitness Test DVIDS303383.jpg",
               "Public domain", "Staff Sgt. Mark Burrell, U.S. Army Reserve"),
    "farmer": ("File:The farmer's sweat-earned harvest.jpg", "CC0", "Dewan Mazedul Islam Mahim"),
    "bike": ("File:Gambatte! Yokota Airman extends warrior ethos to the ring (9410541).jpg", "Public domain",
             "Staff Sgt. Spencer Tobler, U.S. Air Force"),
    "fan": ("File:Small Desk Fan 1.jpg", "Public domain", "Couch-scratching-cats"),
    "run": ("File:Flickr - Official U.S. Navy Imagery - A Sailor takes a cup of water..jpg", "Public domain",
            "MC2 Spencer Mickler, U.S. Navy"),
    "water": ("File:Glass of Water (50838445027).jpg", "CC0", "Alabama Extension"),
    "hands": ("File:Freezing image.jpg", "CC0", "Viveka Ravichandran V"),
    "gland": ("File:Sweat Gland Cross Section (NIH BioArt 504).png", "Public domain", "NIAID, Ryan Kissinger"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {2: 3, 3: 13, 12: 3}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {2: 0.9, 10: 0.9, 11: 0.9}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "hot": 0.1, "gland": 0.1, "salt": 0.1, "dry": 0.1, "fan": 0.1, "humid": 0.1,
        "twist": 0.1, "drink": 0.1, "home": 0.1, "quiz": 1.25, "answer": 0.1}


def music_hits(tl, kw):
    return [kw(tl, "dry", "garmi"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "cooler") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "hot", "khelte"))
    put(M.pop(0.12), kw(tl, "hot", "bhaagte"))
    put(M.pop(0.12), kw(tl, "hot", "garmi"))
    put(M.ding(0.12), kw(tl, "hot", "garam"))
    put(M.whoosh(0.12), kw(tl, "gland", "skin"))
    put(M.pop(), kw(tl, "gland", "granthiyan"))
    put(M.pop(0.12), kw(tl, "gland", "bahar"))
    put(M.pop(), kw(tl, "salt", "paani"))
    put(M.ding(0.12), kw(tl, "salt", "namak"))
    put(M.whoosh(0.14), kw(tl, "dry", "sookhta"))
    put(M.ding(0.12), kw(tl, "dry", "garmi"))
    put(M.whoosh(0.14), kw(tl, "fan", "hawa"))
    put(M.ding(0.12), kw(tl, "fan", "thandak"))
    put(M.pop(), kw(tl, "humid", "umas"))
    put(M.pop(0.12), kw(tl, "humid", "dheere"))
    put(M.boom(0.12), kw(tl, "humid", "garmi"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.ding(0.14), kw(tl, "twist", "laakhon"))
    put(M.pop(), kw(tl, "drink", "kam"))
    put(M.ding(0.12), kw(tl, "drink", "piyo"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.whoosh(0.12), kw(tl, "home", "phoonk"))
    put(M.ding(0.12), kw(tl, "home", "thanda"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "sookhkar"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "chamakkar"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
