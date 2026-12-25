"""Short: "Jeebh ko swaad kaise pata chalta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- The small bumps on the tongue (papillae) hold the taste buds. NIDCD (US National Institute on Deafness and Other
  Communication Disorders), "Taste disorders": "Many of the small bumps that can be seen on the tip of the tongue
  contain taste buds." InformedHealth.org (IQWiG, Germany), "How does our sense of taste work?": the papillae are
  "wart-like projections" on the tongue, and the taste buds sit in them. The voice says "chhote chhote daanon mein,
  hazaaron taste buds" (thousands of taste buds in the bumps, all together); it does not say that every bump
  has them, because not every kind of papilla does.
- How many: adults have about 2,000 to 4,000 taste buds (InformedHealth.org); at birth about 10,000 (NIDCD: "At
  birth, you have about 10,000 taste buds"). The voice only says "hazaaron" (thousands); the numbers, with
  "lagbhag", are in the description.
- The taste cells send messages to the brain through nerves, and the brain tells which taste it is. NIDCD: "When
  the taste cells are stimulated, they send messages through three specialized taste nerves to the brain".
- Five basic tastes: sweet, salty, sour, bitter and umami. NIDCD: "at least five basic taste qualities: sweet, sour,
  bitter, salty, and umami". InformedHealth.org: umami is a savoury taste (meat broth, glutamate). Penn State
  Extension / Penn State, "What is umami?": a meaty, brothy, savoury taste, found in tomatoes, cheese and shiitake
  mushrooms. The voice says "tamatar aur mushroom wala swaad".
- The "tongue map" (each taste only on one part of the tongue) is wrong: all parts of the tongue can sense all
  tastes. InformedHealth.org: all tastes can be sensed in all the areas of the tongue that have taste buds; the
  map came from a misread illustration.
- Smell helps taste: with a blocked nose food tastes bland. NIDCD: "Without smell, foods tend to taste bland and
  have little or no flavor"; a stuffed-up nose from a cold or flu blocks this channel. InformedHealth.org: a stuffy
  nose makes tasting harder.
- Home test (with a grown-up): hold your nose and eat a small piece of apple, then let go and taste again.
- Not claimed: exact numbers in the voice; that a taste bud senses only one taste.
- The tongue diagram, the old "map" and its cross, the signal to the brain and the smell lines are drawings
  (labelled "DIAGRAM"); the foods, the child eating (seen from above and framed below the eyes, so no face is shown), the papillae under a microscope (the file
  page does not say which animal or person the tissue is from, so the label only says "jeebh ke daane"), the apple
  and the nose are real photos. No photo of a child holding the nose with a free licence was found, so the nose
  scene uses a public-domain (CC0) photo of an adult covering her nose with a tissue.

Photos: Wikimedia Commons (public domain / CC0, CC BY 2.0, CC BY 4.0), each licence checked on its file page;
full credits in episodes/tongue_taste_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Jeebh ko swaad kaise pata chalta hai?"
OUT_NAME = "jeebh_ko_swaad_kaise_pata_chalta_hai.mp4"
SLUG = "tongue_taste"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Jeebh ko swaad kaise pata chalta hai?",
     "जीभ को स्वाद कैसे पता चलता है?"),
    ("tease", "Jawaab bada mazedaar hai! End mein quiz bhi hai!",
     "जवाब बड़ा मजेदार है! एंड में क्विज भी है!"),
    ("buds", "Jeebh ke chhote chhote daanon mein, hazaaron taste buds hote hain!",
     "जीभ के छोटे छोटे दानों में, हजारों टेस्ट बड्स होते हैं!"),
    ("brain", "Taste buds dimaag ko sandesh bhejte hain, tab humein swaad pata chalta hai!",
     "टेस्ट बड्स दिमाग को संदेश भेजते हैं, तब हमें स्वाद पता चलता है!"),
    ("five", "Hamari jeebh paanch mool swaad pehchaanti hai!",
     "हमारी जीभ पांच मूल स्वाद पहचानती है!"),
    ("foods", "Paanchon swaad hain, meetha, namkeen, khatta, kadwa, aur umami!",
     "पांचों स्वाद हैं, मीठा, नमकीन, खट्टा, कड़वा, और उमामी!"),
    ("umami", "Umami matlab tamatar aur mushroom wala swaad!",
     "उमामी मतलब टमाटर और मशरूम वाला स्वाद!"),
    ("map", "Kitaabon wala jeebh ka naksha galat hai! Jeebh ka har hissa, har swaad pehchaanta hai!",
     "किताबों वाला जीभ का नक्शा गलत है! जीभ का हर हिस्सा, हर स्वाद पहचानता है!"),
    ("twist", "Kya aap jaante ho? Naak band karo, toh khaane ka swaad bhi kam lagta hai!",
     "क्या आप जानते हो? नाक बंद करो, तो खाने का स्वाद भी कम लगता है!"),
    ("smell", "Kyunki khushboo bhi swaad pehchaanne mein madad karti hai!",
     "क्योंकि खुशबू भी स्वाद पहचानने में मदद करती है!"),
    ("home", "Ghar par karke dekho! Kisi bade ke saath, naak band karke seb ka tukda khao, phir naak kholkar dobara chakho!",
     "घर पर करके देखो! किसी बड़े के साथ, नाक बंद करके सेब का टुकड़ा खाओ, फिर नाक खोलकर दोबारा चखो!"),
    ("quiz", "Quiz time! Kitne mool swaad hote hain?",
     "क्विज टाइम! कितने मूल स्वाद होते हैं?"),
    ("answer", "Bilkul sahi, paanch mool swaad! Shaabaash!",
     "बिल्कुल सही, पांच मूल स्वाद! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"jeebh", "swaad", "quiz", "mazedaar", "daanon", "hazaaron", "taste", "buds", "dimaag", "sandesh",
             "paanch", "mool", "meetha", "namkeen", "khatta", "kadwa", "umami", "tamatar", "mushroom", "naksha",
             "galat", "har", "hissa", "naak", "band", "kam", "khushboo", "madad", "bade", "seb", "tukda", "kholkar",
             "chakho", "kitne", "bilkul", "sahi"}
ASSETS = {
    "oat": ("File:Close-up of a young girl eating oatmil from the bowl with a spoon.jpg", "CC BY 2.0", "Shixart1985"),
    "spoon": ("File:Close-up of a young girl holding a spoon with her hand.jpg", "CC BY 2.0", "Shixart1985"),
    "leaf": ("File:Leaf - shaped papillae of the tongue.jpg", "CC BY 4.0", "Виноградова Анастасия Витальевна"),
    "jal": ("File:Jalebis (6334969437).jpg", "CC BY 2.0", "Trekity"),
    "namk": ("File:Merchant selling namkeen snacks, Khan Market, Delhi.jpg", "CC BY 2.0", "Laszlo Ilyes"),
    "lem": ("File:Lemon slices (16282281827).jpg", "CC0", "Thad Zajdowicz"),
    "kar": ("File:Indian bitter melons - Heart of the City Farmers' Market - San Francisco.jpg", "CC0", "Daderot"),
    "tom": ("File:India - Koyambedu Market - Tomatoes 02 (3987058522).jpg", "CC BY 2.0", "McKay Savage"),
    "mush": ("File:Shiitake mushroom.jpg", "Public domain", "Keith Weller (USDA ARS)"),
    "apple": ("File:Cut apples (8167952946).jpg", "CC BY 2.0", "Leslie Seaton"),
    "blow": ("File:A woman blowing her nose.jpg", "CC0", "Mojpe"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 2: 3, 3: 11, 5: 3, 6: 3, 11: 11}  # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {10: 0.9, 12: 0.9}         # per-line speeds
HOLD = {"hook": 0.2, "buds": 0.2, "brain": 0.3, "five": 0.2, "foods": 0.3, "umami": 0.2, "map": 0.3, "twist": 0.4,
        "smell": 0.2, "home": 0.3, "quiz": 1.6, "answer": 0.3}   # trimmed so the Short stays under 58 s


def music_hits(tl, kw):
    return [kw(tl, "buds", "hazaaron"), kw(tl, "twist", "naak")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "kaise"))
    put(M.whoosh(0.12), kw(tl, "tease", "jawaab") - 0.3)             # the "?" card pulls out
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.1), kw(tl, "buds", "jeebh"))                      # zoom into the microscope photo
    put(M.pop(), kw(tl, "buds", "hazaaron"))
    put(M.scan(0.6, 0.05), kw(tl, "brain", "sandesh"))               # the signal runs up
    put(M.ding(0.12), kw(tl, "brain", "swaad"))
    for i, w in enumerate(["meetha", "namkeen", "khatta", "kadwa", "umami"]):
        put(M.pop(0.12), kw(tl, "foods", w), pan=-0.4 + 0.2 * i)
    put(M.boom(0.12), kw(tl, "five", "paanch"))
    put(M.whoosh(0.1), kw(tl, "umami", "tamatar"))
    put(M.whoosh(0.1), kw(tl, "umami", "mushroom"))
    put(M.boom(0.15), kw(tl, "map", "galat"))                        # the old map is crossed out
    put(M.ding(0.12), kw(tl, "map", "har"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "jaante"))
    put(M.boom(0.15), kw(tl, "twist", "kam"))
    put(M.whoosh(0.1), kw(tl, "smell", "khushboo"))
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.pop(), kw(tl, "home", "naak"))
    put(M.ding(0.12), kw(tl, "home", "chakho"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(3):
        put(M.pop(0.12), kw(tl, "quiz", "kitne") + 0.15 + i * 0.15, pan=-0.3 + 0.3 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "paanch") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
