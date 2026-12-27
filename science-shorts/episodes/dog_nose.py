"""Short: "Kutte ki naak geeli kyun rehti hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts and sources (checked 2026-12-27):
- A dog's nose has something like mucus on the outside (a serous secretion), and dogs lick their noses to spread it:
  Washington State University, Ask Dr. Universe, "Why do dogs have wet noses?" (18 May 2018, with Katrina Mealey,
  WSU veterinarian and researcher): "dogs have something kind of like mucus on the outside of their noses. It's called
  serous secretion"; "Dogs also have wet noses because they lick them."
- The moisture helps catch smell chemicals from the air, so a wet nose helps a dog smell better: same page: "The
  moisture ... can help them capture different chemicals in the air and smell better"; "a wet nose can actually help
  increase a dog's ability to smell." The video says the wet layer catches "gandh ke nanhe kan" (tiny smell bits).
- Dogs have more than 300 million smell receptors, people about six million: same page: "Dogs have more than 300
  million little receptors in their nose that help them smell ... while humans have only about six million." The
  video says "lagbhag 60 lakh" for people and "30 crore se bhi zyada" for dogs.
- Twist: every dog's nose pattern is its own, like a fingerprint: Seoul National University, Konkuk University College
  of Veterinary Medicine and others, "The Formation and Invariance of Canine Nose Pattern of Beagle Dogs from Early
  Puppy to Young Adult Periods", Animals (Basel) 2021, 11(9):2664 (NIH National Library of Medicine, PMC8468693):
  "the canine nose pattern is indeed unique to each animal"; "comparable to the human fingerprint".
Left out: the nose helping a dog stay cool (it is a small part, the brief asks not to stress it), anything about dry
noses (no vet school page found that says it), the brain, any exact count beyond the numbers above.
"""

TITLE = "Kutte ki naak geeli kyun rehti hai?"
OUT_NAME = "kutte_ki_naak_geeli_kyun_rehti_hai.mp4"
SLUG = "dog_nose"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Kutte ki naak geeli kyun rehti hai?",
     "कुत्ते की नाक गीली क्यों रहती है?"),
    ("tease", "Raaz bada mazedaar hai! End mein quiz bhi hai!",
     "राज बड़ा मजेदार है! एंड में क्विज भी है!"),
    ("layer", "Kutte ki naak ke upar ek patli, chipchipi parat hoti hai!",
     "कुत्ते की नाक के ऊपर एक पतली, चिपचिपी परत होती है!"),
    ("lick", "Kutta jeebh se naak chaatkar yeh geelapan phailata hai!",
     "कुत्ता जीभ से नाक चाटकर यह गीलापन फैलाता है!"),
    ("catch", "Geeli parat hawa se gandh ke nanhe kan pakad leti hai!",
     "गीली परत हवा से गंध के नन्हे कण पकड़ लेती है!"),
    ("better", "Isse kutta aur bhi achhe se soongh paata hai!",
     "इससे कुत्ता और भी अच्छे से सूंघ पाता है!"),
    ("number", "Hamari naak mein lagbhag 60 lakh smell sensor, kutte ki naak mein 30 crore se bhi zyada!",
     "हमारी नाक में लगभग साठ लाख स्मेल सेंसर, कुत्ते की नाक में तीस करोड़ से भी ज्यादा!"),
    ("twist", "Kya aap jaante ho? Har kutte ki naak ka pattern alag hota hai, hamare fingerprint jaisa!",
     "क्या आप जानते हो? हर कुत्ते की नाक का पैटर्न अलग होता है, हमारे फिंगरप्रिंट जैसा!"),
    ("home", "Ghar par dekho! Badon ke saath, paaltu kutte ko ghaas soonghte dekho!",
     "घर पर देखो! बड़ों के साथ, पालतू कुत्ते को घास सूंघते देखो!"),
    ("safe", "Kutte ka chehra mat chhuo, aur gali ke anjaan kutton se door raho!",
     "कुत्ते का चेहरा मत छुओ, और गली के अनजान कुत्तों से दूर रहो!"),
    ("rules", "Sote, khaate, ya pillon wale kutte ko kabhi pareshaan mat karo!",
     "सोते, खाते, या पिल्लों वाले कुत्ते को कभी परेशान मत करो!"),
    ("quiz", "Quiz time! Geeli naak kutte ki kis cheez mein madad karti hai, soonghne mein ya bhaunkne mein?",
     "क्विज टाइम! गीली नाक कुत्ते की किस चीज में मदद करती है, सूंघने में या भौंकने में?"),
    ("answer", "Bilkul sahi! Geeli naak soonghne mein madad karti hai! Shaabaash!",
     "बिल्कुल सही! गीली नाक सूंघने में मदद करती है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"kutte", "kutta", "naak", "geeli", "raaz", "bada", "mazedaar", "quiz", "patli", "chipchipi", "parat", "jeebh",
             "chaatkar", "geelapan", "phailata", "hawa", "gandh", "nanhe", "kan", "pakad", "soongh", "achhe",
             "lagbhag", "60", "lakh", "30", "crore", "zyada", "har", "pattern", "alag", "fingerprint", "ghar", "badon",
             "paaltu", "ghaas", "soonghte", "chehra", "mat", "chhuo", "anjaan", "door", "sote", "khaate",
             "pillon", "pareshaan", "soonghne", "bhaunkne", "madad", "bilkul", "sahi", "shaabaash"}
ASSETS = {
    "nf2": ("File:Dog nose 0002.jpg", "CC BY 2.0", "OakleyOriginals"),
    "ipd2": ("File:Indian Pariah Dog, Tirupur,India.jpg", "CC0", "IND-226"),
    "lick4": ("File:Pahrump, Nevada - Dog licking her nose.jpg", "CC BY 4.0", "Alexis Jazz"),
    "nose1": ("File:The nose of a dog.JPG", "Public domain", "HTO"),
    "cbpag1": ("File:CBP Agricultural Canine (8406682858).jpg", "Public domain", "U.S. Customs and Border Protection"),
    "akita": ("File:Akita Inu Togaku.jpg", "CC BY 3.0", "Cyril Deug"),
    "nose2": ("File:Dog nose.jpg", "CC BY 3.0", "Elucidate"),
    "tux": ("File:Tux the dog hunts a scent (Philadelphia, 6 Feb 2007).jpg", "Public domain", "BTBM"),
    "ipd3": ("File:Dog 05900.JPG", "CC BY 3.0", "Biswarup Ganguly; child in the background blurred and cropped out"),
    "husky": ("File:S. Husky mix sleeping.jpg", "CC BY 2.0", "Alex Steffler"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 11, 1: 11, 9: 3, 11: 11}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "layer": 0.1, "lick": 0.1, "catch": 0.15, "better": 0.1, "number": 0.15,
        "twist": 0.15, "home": 0.1, "safe": 0.1, "rules": 0.1, "quiz": 1.25, "answer": 0.15}


def music_hits(tl, kw):
    return [kw(tl, "catch", "gandh"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "geeli"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "layer", "patli"))
    put(M.ding(0.12), kw(tl, "layer", "parat"))
    put(M.whoosh(0.12), kw(tl, "lick", "jeebh"))
    put(M.pop(0.12), kw(tl, "lick", "phailata"))
    put(M.whoosh(0.12), kw(tl, "catch", "hawa"))
    put(M.pop(0.12), kw(tl, "catch", "pakad"))
    put(M.ding(0.12), kw(tl, "better", "soongh"))
    put(M.pop(), kw(tl, "number", "60"))
    put(M.boom(0.16), kw(tl, "number", "30"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.12), kw(tl, "twist", "pattern"))
    put(M.ding(0.12), kw(tl, "twist", "fingerprint"))
    put(M.pop(), kw(tl, "home", "ghar"))
    put(M.pop(), kw(tl, "home", "soonghte"))
    put(M.boom(0.12), kw(tl, "safe", "mat"))
    put(M.pop(0.12), kw(tl, "safe", "door"))
    put(M.pop(), kw(tl, "rules", "sote"))
    put(M.pop(), kw(tl, "rules", "khaate"))
    put(M.pop(), kw(tl, "rules", "pillon"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "soonghne"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "bhaunkne"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
