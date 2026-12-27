"""Short: "Mirchi teekhi kyun lagti hai?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
Not repeated from tongue_taste (taste buds, the five tastes, the tongue map, smell): this Short is about the heat
sensor that capsaicin switches on.
Facts used (checked against reliable sources):
- The heat of chilli comes from capsaicin. NIDCR (National Institutes of Health), "NIDCR-funded winners of 2021
  Nobel Prize in Physiology or Medicine" (4 Oct 2021): "capsaicin, the powerful component of chili peppers that
  causes a burning sensation". Ask Dr. Universe, Washington State University (15 Feb 2024): "The spicy feeling comes
  from something called capsaicin."
- Capsaicin fits (switches on) the heat-sensing sensor on the nerves in the mouth, like a key in a lock (the key and
  lock are a drawing). UC Davis Health, "The receptor behind chili-pepper burn may hold clues to pain treatments"
  (15 Oct 2026): "TRPV1 is often called the body's capsaicin receptor." "Located on pain-sensing nerve cells, it
  detects heat ... including the capsaicin in hot peppers". Ask Dr. Universe (WSU): "little bits of capsaicin stick
  to special proteins that sit on the nerve cells on your tongue." David Julius (UCSF), Frontiers for Young Minds,
  "Hot Chili Peppers Help Uncover the Secrets of Pain" (29 Jan 2024): the same receptors respond to chemicals and to
  hot temperatures.
- The brain is told "hot", but the mouth is not really burning. Ask Dr. Universe (WSU): "That sends a signal to your
  brain where it's interpreted as heat and irritation." Daniel Eldridge (Swinburne University of Technology), The
  Conversation, "Why doesn't water help with spicy food? What about milk or beer?" (12 Jun 2024): capsaicin
  "doesn't actually physically heat up your mouth"; receptors in the mouth react to capsaicin and send the brain a
  signal "that something is very hot."
- Twist: chilli helped scientists find this heat sensor, and the discovery won the 2021 Nobel Prize. NIDCR (NIH):
  the Nobel Assembly "awarded David Julius, Ph.D., and Ardem Patapoutian, Ph.D., the Nobel Prize in physiology or
  medicine"; Julius used capsaicin "to recognize a sensor in the skin's nerve endings that reacts to heat". The
  voice says "Mirchi se is sensor ki khoj hui, aur Nobel Prize mila" (the year 2021 is on screen only).
- Capsaicin is oil-like, so plain water does not wash it away well. Ask Dr. Universe (WSU): "But capsaicin doesn't
  mix well with water." The Conversation (Swinburne): capsaicin is "a hydrophobic molecule. That means it hates being
  in contact with water and will not easily mix with it."
- Milk helps more than water. Penn State University, "Milk: Best drink to reduce burn from chili peppers" (25 Jun
  2019): "We weren't surprised that our data suggest milk is the best choice to mitigate burn". Penn State,
  "Proteins in milk, not just fat, may help reduce oral burn of spicy food" (31 Jan 2024): milk was rated
  "significantly better than water in reducing the burning sensation". Ask Dr. Universe (WSU): "milk has two things
  water doesn't have: fats and a protein called casein." Dahi is not claimed (no university, government or
  science-society page found that names it).
- Home activity (with a grown-up, in the kitchen): look at a chilli that a grown-up has cut, at its seeds and the
  white part inside, without tasting it; never ask or dare anyone to eat chilli; never touch the eyes after touching
  chilli; wash hands with soap.
- Not claimed: Scoville numbers, which part is hottest, that chilli is a taste, that birds do not feel the heat.
Visuals: real photos (red and green chillies at a market in Chennai, red chillies drying in the sun, red and green
chillies, a sack of dried chillies at an Indian market, an adult's hand cutting a red chilli on a board with its
seeds and white inside showing, two glasses of milk) with clean drawn graphics: a DIAGRAM of capsaicin as a key
fitting a heat-sensor lock on a nerve in the tongue and the "GARAM!" signal going to the brain (a plain brain
outline, no face), a drawn medal for the Nobel Prize, a DIAGRAM of oil-like capsaicin drops that water slides over,
a zoom bubble of capsaicin drops (DRAWING), small no-tasting / no-eye-touching / hand-washing drawings (no faces),
labels, ticks, crosses and quiz cards. No eating challenges, no crying faces, no children eating chilli, no chilli
near eyes.
Photos: Wikimedia Commons (public domain / CC0, CC BY 2.0, CC BY 4.0), each licence checked through the Commons
API; full credits in episodes/chilli_hot_credits.txt.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""
TITLE = "Mirchi teekhi kyun lagti hai?"
OUT_NAME = "mirchi_teekhi_kyun_lagti_hai.mp4"
SLUG = "chilli_hot"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Mirchi teekhi kyun lagti hai?",
     "मिर्ची तीखी क्यों लगती है?"),
    ("tease", "Raaz mirchi ke andar hai! End mein quiz bhi hai!",
     "राज मिर्ची के अंदर है! एंड में क्विज भी है!"),
    ("caps", "Mirchi mein capsaicin naam ki cheez hoti hai!",
     "मिर्ची में कैप्सेसिन नाम की चीज होती है!"),
    ("key", "Capsaicin munh ke garmi pehchaanne wale sensor mein, chaabi jaisa fit ho jaata hai!",
     "कैप्सेसिन मुंह के गर्मी पहचानने वाले सेंसर में, चाबी जैसा फिट हो जाता है!"),
    ("brain", "Dimaag ko lagta hai, garam! Par munh sach mein jal nahi raha!",
     "दिमाग को लगता है, गरम! पर मुंह सच में जल नहीं रहा!"),
    ("twist", "Kya aap jaante ho? Mirchi se is sensor ki khoj hui, aur Nobel Prize mila!",
     "क्या आप जानते हो? मिर्ची से इस सेंसर की खोज हुई, और नोबेल प्राइज मिला!"),
    ("water", "Capsaicin tel jaisa hai, paani se jaldi nahi dhulta!",
     "कैप्सेसिन तेल जैसा है, पानी से जल्दी नहीं धुलता!"),
    ("milk", "Paani se zyada, doodh madad karta hai!",
     "पानी से ज्यादा, दूध मदद करता है!"),
    ("home", "Ghar par dekho! Badon ke saath kati mirchi ke beej aur safed hissa dekho!",
     "घर पर देखो! बड़ों के साथ कटी मिर्ची के बीज और सफेद हिस्सा देखो!"),
    ("safe", "Chakhna nahi, kisi ko khaane ko mat kehna, aankhein mat chhoona, sabun se haath dhona!",
     "चखना नहीं, किसी को खाने को मत कहना, आंखें मत छूना, साबुन से हाथ धोना!"),
    ("quiz", "Quiz time! Mirchi ka teekhapan kis cheez se aata hai, capsaicin se ya namak se?",
     "क्विज टाइम! मिर्ची का तीखापन किस चीज से आता है, कैप्सेसिन से या नमक से?"),
    ("answer", "Bilkul sahi! Capsaicin se! Shaabaash!",
     "बिल्कुल सही! कैप्सेसिन से! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"mirchi", "teekhi", "kyun", "raaz", "andar", "quiz", "capsaicin", "garmi", "sensor", "chaabi", "fit",
             "dimaag", "garam", "jal", "nahi", "khoj", "nobel", "prize", "tel", "paani", "dhulta", "doodh", "madad",
             "badon", "beej", "safed", "hissa", "chakhna", "mat", "aankhein", "sabun", "haath", "teekhapan", "namak",
             "bilkul", "sahi", "shaabaash"}
ASSETS = {
    "koyam": ("File:India - Koyambedu Market - Chili Peppers 01 (3986954258).jpg", "CC BY 2.0", "McKay Savage"),
    "guntur": ("File:Drying Guntur Chilli.jpg", "CC BY 4.0", "Dr. Chinchu C."),
    "redgreen": ("File:Red and Green Peppers.jpg", "CC0", "Alabama Extension"),
    "mkchil": ("File:India - Markets - chilies (5208314451).jpg", "CC BY 2.0", "McKay Savage"),
    "issknife": ("File:Iss066e023184.jpg", "Public domain", "NASA"),
    "milk2": ("File:Two Glasses of Milk (52633675771).jpg", "CC0", "Alabama Extension"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {9: 13, 10: 11, 11: 11}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "caps": 0.15, "key": 0.15, "brain": 0.15, "twist": 0.15, "water": 0.15,
        "milk": 0.15, "home": 0.1, "safe": 0.1, "quiz": 1.25, "answer": 0.15}


def music_hits(tl, kw):
    return [kw(tl, "key", "chaabi"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "caps", "capsaicin"))
    put(M.ding(0.1), kw(tl, "caps", "cheez"))
    put(M.pop(), kw(tl, "key", "garmi"))
    put(M.whoosh(0.12), kw(tl, "key", "chaabi"))
    put(M.click(0.4), kw(tl, "key", "fit"))                          # the key clicks into the lock
    put(M.whoosh(0.14), kw(tl, "brain", "dimaag"))
    put(M.boom(0.14), kw(tl, "brain", "garam"))
    put(M.pop(0.12), kw(tl, "brain", "jal"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.12), kw(tl, "twist", "khoj"))
    put(M.ding(0.14), kw(tl, "twist", "nobel"))
    put(M.pop(), kw(tl, "water", "tel"))
    put(M.whoosh(0.14), kw(tl, "water", "paani"))
    put(M.pop(0.12), kw(tl, "milk", "doodh"))
    put(M.ding(0.12), kw(tl, "milk", "madad"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.pop(0.12), kw(tl, "home", "beej"))
    put(M.pop(0.12), kw(tl, "home", "safed"))
    put(M.boom(0.12), kw(tl, "safe", "chakhna"))
    put(M.pop(0.12), kw(tl, "safe", "kisi"))
    put(M.pop(0.12), kw(tl, "safe", "aankhein"))
    put(M.ding(0.12), kw(tl, "safe", "sabun"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "capsaicin"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "namak"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
