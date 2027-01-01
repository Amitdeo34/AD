"""Short: "Zebra ki dhaariyan kyun hoti hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - every zebra has its own stripe pattern, no two are alike (San Diego Zoo Wildlife Alliance, "Zebra" fact page:
    "Each zebra has a unique stripe pattern—no two are alike"); fingerprints are only a comparison for kids
  - a zebra foal's stripes are brown and white at first (San Diego Zoo Wildlife Alliance, "Zebra": the foal's
    "stripes are usually brown and white at first")
  - why stripes? Biting flies (horse flies) do not land well on zebras: in a 2019 study, horse flies near zebras
    failed to slow down, so they flew past or bumped into them, with far fewer successful landings than on horses;
    horses in striped coats also got fewer landings (University of Bristol news, 20 February 2019, "Zebra stripes";
    UC Davis news, "How Zebra Stripes Disrupt Flies' Flight Patterns"; Caro T et al. 2019, PLOS ONE 14(2): e0210831)
  - other ideas still discussed: keeping cool, confusing predators, recognising each other (University of Bristol
    news 2019: "avoiding predators, better heat regulation and a social function"; San Diego Zoo Wildlife Alliance)
    -> "Vaigyanik abhi bhi pata laga rahe hain"
  - twist: zebra skin under the hair is black / dark (San Diego Zoo Wildlife Alliance: "zebras have black skin
    underneath their hair"; Smithsonian's National Zoo, "Grevy's zebra": "their skin is dark brown or black")
  - ghar par dekho: compare your fingerprint with a friend's; they are different too (safe, no tools)

Photos: a plains zebra facing the camera, a zebra foal at sunset (brownish stripes), a herd at a waterhole, zebras
crossing a river, a zebra mane close-up, fingertips close-up, a horse fly on a rock (small, in a round inset), and
the figure from the 2019 PLOS ONE study (fly flight paths around horses and zebras); two real Commons clips (zebras
at a zoo feeding trough; two zebras eating hay), saved as frame sequences assets/zebra_stripes/<key>_000.jpg ...
(see CLIPS). Clean graphics on top: labels, rings, fly-path arrows, a layer diagram, a magnifier, ticks. No faces
drawn, no predators shown, nothing scary.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Zebra ki dhaariyan kyun hoti hain?"
OUT_NAME = "zebra_ki_dhaariyan_kyun_hoti_hain.mp4"
SLUG = "zebra_stripes"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Zebra ki dhaariyan kyun hoti hain?",
     "जेबरा की धारियां क्यों होती हैं?"),
    ("tease", "Kaali safed dhaariyon ka raaz! End mein quiz bhi hai!",
     "काली सफेद धारियों का राज! एंड में क्विज भी है!"),
    ("unique", "Har zebra ki dhaariyan alag hoti hain, bilkul ungliyon ke nishaan jaisi!",
     "हर जेबरा की धारियां अलग होती हैं, बिल्कुल उंगलियों के निशान जैसी!"),
    ("foal", "Zebra ke bachche ki dhaariyan shuru mein bhoori aur safed hoti hain!",
     "जेबरा के बच्चे की धारियां शुरू में भूरी और सफेद होती हैं!"),
    ("why", "Sabse bada sawaal, ye dhaariyan kis kaam aati hain?",
     "सबसे बड़ा सवाल, ये धारियां किस काम आती हैं?"),
    ("flies", "Vaigyanikon ne paaya, kaatne waali makkhiyan zebra par theek se baith hi nahi paati!",
     "वैज्ञानिकों ने पाया, काटने वाली मक्खियां जेबरा पर ठीक से बैठ ही नहीं पातीं!"),
    ("bump", "Makkhiyan ya to takra jaati hain, ya upar se nikal jaati hain!",
     "मक्खियां या तो टकरा जाती हैं, या ऊपर से निकल जाती हैं!"),
    ("ideas", "Thanda rehna, sher ko chakma dena, ek doosre ko pehchaanna? Vaigyanik abhi bhi pata laga rahe hain!",
     "ठंडा रहना, शेर को चकमा देना, एक दूसरे को पहचानना? वैज्ञानिक अभी भी पता लगा रहे हैं!"),
    ("twist", "Kya aap jaante ho? Zebra ki khaal baalon ke neeche kaali hoti hai!",
     "क्या आप जानते हो? जेबरा की खाल बालों के नीचे काली होती है!"),
    ("home", "Ghar par dekho! Apni ungli ke nishaan dost ki ungli se milao, wo bhi alag alag hain!",
     "घर पर देखो! अपनी उंगली के निशान दोस्त की उंगली से मिलाओ, वो भी अलग अलग हैं!"),
    ("quiz", "Quiz time! Kya do zebra ki dhaariyan ek jaisi hoti hain?",
     "क्विज टाइम! क्या दो जेबरा की धारियां एक जैसी होती हैं?"),
    ("answer", "Bilkul nahi! Har zebra ka pattern alag hota hai!",
     "बिल्कुल नहीं! हर जेबरा का पैटर्न अलग होता है!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"zebra", "dhaariyan", "kyun", "kaali", "safed", "raaz", "quiz", "alag", "ungliyon", "nishaan", "bachche",
             "bhoori", "sawaal", "kaam", "makkhiyan", "baith", "nahi", "takra", "upar", "thanda", "chakma",
             "pehchaanna", "khaal", "kaali", "ungli", "dost", "jaisi", "bilkul", "pattern"}
ASSETS = {
    "front": ("File:Zebra z1.jpg", "CC BY 4.0", "Miroslav.vajdic"),
    "foal": ("File:Little zebra at sunset at Marakele National Park (36580253381).jpg", "CC BY 2.0",
             "Derek Keats from Johannesburg, South Africa"),
    "herd": ("File:Burchell's Zebra (Equus burchelli) (8604316508).jpg", "CC BY 2.0",
             "Ron Knight from Seaford, East Sussex, United Kingdom"),
    "water": ("File:Zebras in Kenya 15.jpg", "CC BY 2.0", "flightlog"),
    "mane": ("File:Zebra mane, Beijing Zoo - Flickr - Dan Zen.jpg", "CC BY 2.0", "Dan Zen from Dundas, Canada"),
    "finger": ("File:Macro Fingerprints.jpg", "CC BY 2.0", "D. Sharon Pruitt"),
    "fly": ("File:Tabanus bovinus (44593523812).jpg", "CC BY 2.0", "Ben Sale from Stevenage, UK"),
    "study": ("File:Journal.pone.0210831.g001.png", "CC BY 4.0",
              "Caro T, Argueta Y, Briolat ES, Bruggink J, Kasprowsky M, Lake J, et al."),
}
# real clips: frame sequences assets/zebra_stripes/<key>_000.jpg (12 frames a second), cut from these Commons videos
CLIPS = {
    "2023-08-18 ZOO LJUBLJANA - Equus quagga.webm": ("CC BY 3.0", "NaIzletuSi ™"),
    "2024-06-01 LJUBLJANA ZOO LJUBLJANA - Equus quagga.webm": ("CC BY 3.0", "NaIzletuSi ™"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {6: 3, 7: 3, 10: 11}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"hook": 0.3, "unique": 0.3, "foal": 0.3, "why": 0.4, "flies": 0.3, "bump": 0.4, "ideas": 0.4, "twist": 0.4,
        "home": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "flies", "makkhiyan"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "kyun"))
    put(M.boom(0.18), kw(tl, "hook", "kyun"))                        # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "raaz"))                     # the "?" card pulls out
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.scan(0.4, 0.05), kw(tl, "unique", "har"))                  # rings on two zebras
    put(M.pop(), kw(tl, "unique", "alag"))
    put(M.pop(0.12), kw(tl, "unique", "ungliyon"))
    put(M.pop(), kw(tl, "foal", "bhoori"), pan=-0.3)
    put(M.pop(), kw(tl, "foal", "safed"), pan=0.3)
    put(M.whoosh(0.12), kw(tl, "why", "kis"))                        # the "?" card pulls out
    put(M.ding(0.12), kw(tl, "flies", "vaigyanikon") + 0.2)
    put(M.pop(), kw(tl, "flies", "makkhiyan"))
    put(M.boom(0.16), kw(tl, "flies", "nahi"))
    put(M.whoosh(0.08), kw(tl, "bump", "makkhiyan") + 0.2)
    put(M.click(0.4), kw(tl, "bump", "takra") + 0.35)                # bump
    put(M.whoosh(0.1), kw(tl, "bump", "upar") + 0.1)                 # flies past
    put(M.pop(), kw(tl, "ideas", "thanda"))
    put(M.pop(), kw(tl, "ideas", "sher"))
    put(M.pop(), kw(tl, "ideas", "pehchaanna"))
    put(M.boom(0.18), kw(tl, "ideas", "abhi"))                       # stamp
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "khaal"))
    put(M.scan(0.45, 0.05), kw(tl, "twist", "neeche"))               # the hair layer slides off
    put(M.ding(0.12), kw(tl, "twist", "kaali"))
    put(M.scan(0.35, 0.05), kw(tl, "home", "ungli"))                 # the lens
    put(M.pop(), kw(tl, "home", "dost"))
    put(M.ding(0.12), kw(tl, "home", "alag"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "ek"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "ek") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul"))
    put(M.pop(), kw(tl, "answer", "pattern"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
