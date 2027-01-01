"""Short: "Machhli aankh khol kar kaise soti hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- Most fish have no eyelids, so their eyes stay open. The Cousteau Society, Cousteau Kids, "Why don't fish have
  eyelids?" (11 July 2019): "Most fishes don't have eyelids, and that's because they really don't need them."
  Stanford Medicine magazine: "It's hard to tell when fish are asleep because they keep their eyes open."
  The voice says "zyadatar" (most): some fish, such as some sharks, do have eyelid-like membranes.
- Fish do not sleep the way we do, but most fish rest: they slow down, some float in place, some wedge themselves
  into a safe spot in mud or coral, and they stay alert to danger. NOAA National Ocean Service, "Do fish sleep?"
  (oceanservice.noaa.gov/facts/fish-sleep.html): "While fish do not sleep in the same way that land mammals sleep,
  most fish do rest."; they "may reduce their activity and metabolism while remaining alert to danger"; "Some fish
  float in place, some wedge themselves into a secure spot in the mud or coral".
- Some parrotfish make a mucus "sleeping bag" (cocoon) for the night. Australian Museum, "Do fishes sleep?":
  parrotfish "secrete a mucus envelope in which they spend the night". The University of Texas Marine Science
  Institute, "Science and the Sea: Mosquito Netting": "some species of parrotfish surround themselves in a thick
  cocoon of mucus" before they sleep. National Geographic (Ed Yong, 2010, on a study by Alexandra Grutter,
  University of Queensland): many parrotfish and wrasses make cocoons every night, and the cocoon protects them
  from tiny blood-sucking parasites (gnathiid isopods); the voice says "nanhe jeevon se" (from tiny creatures).
- Not claimed: that the cocoon is see-through, or how fast a resting fish wakes up. Not repeated from the
  fish_breath Short (gills).
- The open eye and the resting parrotfish are real photos; the mucus cocoon, the "no eyelid" marks and the alert
  rings are drawn as labelled diagrams over them.

Photos: Wikimedia Commons (public domain, CC BY 2.0, CC BY 3.0, CC BY 4.0), each licence checked on its file page;
full credits in episodes/fish_sleep_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Machhli aankh khol kar kaise soti hai?"
OUT_NAME = "machhli_aankh_khol_kar_kaise_soti_hai.mp4"
SLUG = "fish_sleep"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Machhli aankh khol kar kaise soti hai?",
     "मछली आंख खोल कर कैसे सोती है?"),
    ("tease", "Raaz bada mazedaar hai! End mein quiz bhi hai!",
     "राज बड़ा मजेदार है! एंड में क्विज भी है!"),
    ("lids", "Zyadatar machhliyon ki palkein hi nahi hoti!",
     "ज्यादातर मछलियों की पलकें ही नहीं होतीं!"),
    ("open", "Isliye unki aankhein hamesha khuli rehti hain!",
     "इसलिए उनकी आंखें हमेशा खुली रहती हैं!"),
    ("rest", "Machhliyan hamari tarah nahi soti, par zyadatar aaram karti hain!",
     "मछलियां हमारी तरह नहीं सोतीं, पर ज्यादातर आराम करती हैं!"),
    ("float", "Dheemi ho jaati hain, aur kuch ek hi jagah thehri rehti hain!",
     "धीमी हो जाती हैं, और कुछ एक ही जगह ठहरी रहती हैं!"),
    ("hide", "Moonge ki chattanon mein kuch machhliyan chhup jaati hain!",
     "मूंगे की चट्टानों में कुछ मछलियां छुप जाती हैं!"),
    ("alert", "Aaram mein bhi wo khatre se chaukanni rehti hain!",
     "आराम में भी वो खतरे से चौकन्नी रहती हैं!"),
    ("twist", "Kya aap jaante ho? Kuch parrotfish raat ko apne liye chipchipa sleeping bag banati hain!",
     "क्या आप जानते हो? कुछ पैरटफिश रात को अपने लिए चिपचिपा स्लीपिंग बैग बनाती हैं!"),
    ("cocoon", "Chipchipa bag unhe raat mein nanhe jeevon se bachaata hai!",
     "चिपचिपा बैग उन्हें रात में नन्हे जीवों से बचाता है!"),
    ("home", "Ghar par dekho! Kisi bade ke saath, raat ko dheemi roshni mein aquarium dekho! Kaanch mat thapthapaana!",
     "घर पर देखो! किसी बड़े के साथ, रात को धीमी रोशनी में एक्वेरियम देखो! कांच मत थपथपाना!"),
    ("quiz", "Quiz time! Machhli aankh band kyun nahi karti?",
     "क्विज टाइम! मछली आंख बंद क्यों नहीं करती?"),
    ("answer", "Kyunki zyadatar machhliyon ki palkein hi nahi hoti!",
     "क्योंकि ज्यादातर मछलियों की पलकें ही नहीं होतीं!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"machhli", "machhliyon", "machhliyan", "aankh", "aankhein", "khol", "soti", "quiz", "raaz", "palkein",
             "nahi", "hamesha", "khuli", "aaram", "dheemi", "jagah", "thehri", "moonge", "chhup", "khatre",
             "chaukanni", "parrotfish", "chipchipa", "sleeping", "bag", "nanhe", "jeevon", "bachaata", "bade",
             "dheemi", "roshni", "aquarium", "kaanch", "mat", "band", "kyun", "zyadatar"}
ASSETS = {
    "fe3": ("File:Fish Eye (23776771701).jpg", "CC BY 2.0", "incidencematrix"),
    "eyewit": ("File:Eyewitness (218727656).jpg", "CC BY 2.0", "jayhem from Antibes, France"),
    "puffer": ("File:Arothron stellatus in UShaka Sea World 0875.jpg", "CC BY 3.0", "Amada44"),
    "ifrA": ("File:Poisson-perroquet dormant (Hipposcarus harid) (Ifremer 00619-73123 - 29090).jpg", "CC BY 4.0",
             "Jerome Paillet (Ifremer)"),
    "ifrB": ("File:Poisson-perroquet dormant (Scarus) (Ifremer 00619-73123 - 29089).jpg", "CC BY 4.0",
             "Jerome Paillet (Ifremer)"),
    "keats": ("File:Parrotfish sleeping in a hole at night at Marsa Shouna, Red Sea, Egypt -SCUBA (6288743019).jpg",
              "CC BY 2.0", "Derek Keats"),
    "sawitri": ("File:Sleeping parrotfish (4590716878).jpg", "CC BY 2.0", "Lakshmi Sawitri"),
    "amat": ("File:Amaterske akvarium.jpg", "Public domain", "Aleš Tošovský"),
    "a60": ("File:Aquarium 60cm.JPG", "Public domain", "16toki"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 3}                     # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {10: 0.9}                 # per-line speeds
HOLD = {"hook": 0.3, "lids": 0.3, "open": 0.3, "rest": 0.3, "float": 0.3, "hide": 0.3, "alert": 0.3, "twist": 0.4,
        "cocoon": 0.4, "home": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "lids", "palkein"), kw(tl, "twist", "sleeping")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "kaise"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)               # the "?" card pulls out
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.1), kw(tl, "lids", "machhliyon"))                 # zoom to the eye
    put(M.boom(0.15), kw(tl, "lids", "nahi"))                        # the cross
    put(M.pop(), kw(tl, "open", "hamesha"))
    put(M.ding(0.12), kw(tl, "open", "khuli"))
    put(M.pop(), kw(tl, "rest", "nahi"))
    put(M.ding(0.12), kw(tl, "rest", "aaram"))
    put(M.scan(0.5, 0.05), kw(tl, "float", "jagah"))
    put(M.whoosh(0.1), kw(tl, "hide", "moonge"))
    put(M.pop(), kw(tl, "hide", "chhup"))
    put(M.scan(0.6, 0.05), kw(tl, "alert", "khatre"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "jaante"))
    put(M.whoosh(0.12), kw(tl, "twist", "parrotfish") - 0.25)
    put(M.boom(0.15), kw(tl, "twist", "sleeping"))
    put(M.whoosh(0.1), kw(tl, "cocoon", "chipchipa"))               # the cocoon wraps
    put(M.ding(0.12), kw(tl, "cocoon", "bachaata"))
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.ding(0.12), kw(tl, "home", "roshni"))
    put(M.pop(), kw(tl, "home", "kaanch"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(3):
        put(M.pop(0.12), kw(tl, "quiz", "kyun") + 0.15 + i * 0.15, pan=-0.3 + 0.3 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "palkein") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
