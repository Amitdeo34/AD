"""Short: "Haathi ke kaan itne bade kyun?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used:
  - African savanna elephants have the biggest ears of all elephants, about 150 to 200 cm long, about twice the
    size of an Asian elephant's ears (San Diego Zoo Wildlife Alliance Library, "African Elephants Fact Sheet",
    physical characteristics; San Diego Zoo Wildlife Alliance, Animals and Plants, "African elephant"); said as
    "lagbhag 2 metre tak" and "lagbhag 2 guna"
  - the ears are full of blood vessels; flapping the ears cools the blood in them, and the cooler blood then
    helps cool the whole body (Smithsonian's National Zoo, "Asian elephant": the large ears help control body
    temperature, flapping cools the blood in the ear's many vessels; San Diego Zoo Wildlife Alliance: the ears
    work like a radiator)
  - an African elephant's ears are shaped like the continent of Africa (San Diego Zoo Wildlife Alliance,
    Animals and Plants, "African elephant")
  - elephants make and hear very low, deep rumbles that carry several kilometres (San Diego Zoo Wildlife
    Alliance: low-frequency calls can be heard by other elephants kilometres away, up to about 8 km); said as
    "kai kilometer"
  - India has the largest population of wild Asian elephants in the world (Smithsonian's National Zoo, "Asian
    elephant": India has the largest remaining population)
  - kid-safe: wild elephants only; no hunting, no captivity, no riding
  - left out: tusks and ivory, poaching, exact population numbers

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Haathi ke kaan itne bade kyun?"
OUT_NAME = "haathi_ke_kaan_itne_bade_kyun.mp4"
SLUG = "elephant_ears"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Haathi ke kaan itne bade kyun hote hain?",
     "हाथी के कान इतने बड़े क्यों होते हैं?"),
    ("tease", "Kaan sirf sunne ke liye nahi hain! Raaz jaano, end mein quiz bhi hai!",
     "कान सिर्फ सुनने के लिए नहीं हैं! राज जानो, एंड में क्विज भी है!"),
    ("size", "African haathi ke kaan sabse bade hote hain, lagbhag 2 metre tak lambe!",
     "अफ्रीकन हाथी के कान सबसे बड़े होते हैं, लगभग दो मीटर तक लंबे!"),
    ("vessels", "Kaanon mein khoon ki bahut saari naliyan hoti hain.",
     "कानों में खून की बहुत सारी नलियाँ होती हैं।"),
    ("flap", "Garmi mein haathi kaan hilaata hai, toh hawa se khoon thanda ho jaata hai!",
     "गर्मी में हाथी कान हिलाता है, तो हवा से खून ठंडा हो जाता है!"),
    ("cool", "Phir ye thanda khoon, poore shareer ko thanda kar deta hai! Haathi ka apna AC!",
     "फिर ये ठंडा खून, पूरे शरीर को ठंडा कर देता है! हाथी का अपना ए सी!"),
    ("twist", "Kya aap jaante ho? African haathi ke kaan, Africa ke naqshe jaise dikhte hain!",
     "क्या आप जानते हो? अफ्रीकन हाथी के कान, अफ्रीका के नक्शे जैसे दिखते हैं!"),
    ("hear", "Haathi bahut gehri, dheemi awaazein bhi sun lete hain, jo kai kilometer door se aati hain!",
     "हाथी बहुत गहरी, धीमी आवाजें भी सुन लेते हैं, जो कई किलोमीटर दूर से आती हैं!"),
    ("india", "Hamare Bharat mein, duniya ke sabse zyada Asian haathi rehte hain!",
     "हमारे भारत में, दुनिया के सबसे ज्यादा एशियन हाथी रहते हैं!"),
    ("quiz", "Quiz time! Kiske kaan bade hain, African haathi ke, ya Indian haathi ke?",
     "क्विज टाइम! किसके कान बड़े हैं, अफ्रीकन हाथी के, या इंडियन हाथी के?"),
    ("answer", "African haathi ke! Wo Indian haathi ke kaanon se, lagbhag 2 guna bade hote hain!",
     "अफ्रीकन हाथी के! वो इंडियन हाथी के कानों से, लगभग दो गुना बड़े होते हैं!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"haathi", "kaan", "bade", "kyun", "raaz", "quiz", "african", "sabse", "2", "metre", "khoon",
             "naliyan", "garmi", "hilaata", "hawa", "thanda", "shareer", "ac", "africa", "naqshe", "gehri", "dheemi",
             "kilometer", "bharat", "duniya", "asian", "indian", "guna"}
ASSETS = {
    # Wikimedia Commons photos: licence checked through the Commons API (PD, CC0 or CC BY only).
    "big": ("File:Elephant In South Africa.jpg", "CC0", "safaritravelplus"),
    "kruger": ("File:Baby elephant ears out at our car Kruger South Africa.jpg", "CC BY 2.0", "amanderson2"),
    "herd": ("File:Gentle Giants, A Family of Five Elephants in Maasai Mara - Flickr - . Ray in Manila.jpg", "CC BY 2.0",
             ". Ray in Manila"),
    "calf": ("File:African Elephant and calf (7513394266).jpg", "CC BY 2.0", "shankar s. from Dubai, united arab emirates"),
    "kariba": ("File:Lonely Kariba Elephant - Zimbabwe 1993 - Keep the Car Running (4441502014).jpg", "CC BY 2.0",
               "Gareth Williams from Redhill, England"),
    "africa": ("File:Africa (satellite image).jpg", "Public domain", "NASA"),
    "tusker": ("File:Lone tusker in Kaziranga.jpg", "CC0", "Smitha Surya"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 2: 11, 5: 3, 10: 11}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"size": 0.4, "cool": 0.4, "twist": 0.4, "hear": 0.3, "quiz": 1.6, "answer": 0.3}                  # extra seconds after a scene's last line (the quiz countdown)


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "flap", "hawa"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "itne"), pan=0.3)
    put(M.whoosh(0.12), kw(tl, "hook", "kaan"))                      # the card pulls out
    put(M.pop(), kw(tl, "tease", "sirf"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "tease", "nahi"), pan=0.3)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "size", "sabse"))
    put(M.scan(0.8, 0.05), kw(tl, "size", "lagbhag"))                # the metre counter runs
    put(M.ding(0.12), kw(tl, "size", "2"))
    put(M.whoosh(0.1), kw(tl, "vessels", "khoon"))
    put(M.ding(0.12), kw(tl, "vessels", "naliyan"))
    put(M.pop(), kw(tl, "flap", "garmi"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "flap", "hilaata"), pan=0.3)
    put(M.whoosh(0.14), kw(tl, "flap", "hawa"))
    put(M.ding(0.12), kw(tl, "flap", "thanda"))
    put(M.whoosh(0.1), kw(tl, "cool", "khoon"))
    put(M.boom(0.22), kw(tl, "cool", "ac"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.pop(), kw(tl, "twist", "african"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "twist", "africa", 1), pan=0.3)
    put(M.ding(0.14), kw(tl, "twist", "naqshe"))
    put(M.whoosh(0.1), kw(tl, "hear", "gehri"))
    put(M.ding(0.12), kw(tl, "hear", "kilometer"))
    put(M.pop(), kw(tl, "india", "bharat"))
    put(M.ding(0.12), kw(tl, "india", "duniya"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "african"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "indian"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "african"))
    put(M.boom(0.2), kw(tl, "answer", "guna"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
