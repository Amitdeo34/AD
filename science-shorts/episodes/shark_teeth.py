"""Short: "Shark ke daant baar baar kyun ugte hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used:
  - a shark has several rows of teeth, one behind the other (Natural History Museum, London, "What can shark teeth
    tell us?": sharks have rows of teeth, up to around ten rows in some species; Hawaii Division of Aquatic
    Resources, "Shark anatomy": "Sharks have several rows of teeth")
  - shark teeth fall out often and the tooth behind moves forward, like a conveyor belt, so a new tooth is always
    ready (NHM London: the rows of teeth push forward "like a conveyor belt"; Hawaii DAR: the connective tissue
    moves forward and new teeth replace the old ones; Florida Museum of Natural History, "A shark's infinite
    regeneration of teeth", G. Fraser, 2020: sharks regenerate their teeth constantly throughout their lives)
  - some sharks go through about 30,000 teeth in a lifetime (NHM London: "some species of shark can go through
    30,000 teeth in their lifetime"); said with "lagbhag"
  - people get only two sets of teeth, milk teeth and then permanent teeth (Florida Museum, G. Fraser, 2020:
    humans have only two sets of teeth, baby and adult)
  - shark skin is covered in tiny tooth-like scales, dermal denticles (NHM London; Hawaii DAR: the scales
    "have a structure similar to teeth"; Smithsonian Ocean, "Sharks": placoid scales or dermal denticles)
  - shark teeth are the most common vertebrate fossils and are often found on beaches (NHM London: shark teeth are
    the most common vertebrate fossil; look along the shoreline at low tide)
  - kid-safe: no attacks, no blood, no hunting, no open-jaw close-ups; calm reef sharks only
  - left out: tooth shapes for different foods, megalodon size, shark species counts

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Shark ke daant baar baar kyun ugte hain?"
OUT_NAME = "shark_ke_daant_baar_baar_kyun_ugte.mp4"
SLUG = "shark_teeth"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Shark ke daant baar baar kyun ugte hain?",
     "शार्क के दांत बार बार क्यों उगते हैं?"),
    ("tease", "Raaz chhupa hai uske munh mein! End mein quiz bhi hai!",
     "राज छुपा है उसके मुंह में! एंड में क्विज भी है!"),
    ("rows", "Shark ke munh mein daanton ki kai lines hoti hain, ek ke peeche ek!",
     "शार्क के मुंह में दांतों की कई लाइनें होती हैं, एक के पीछे एक!"),
    ("fall", "Daant aksar girte rehte hain, toh peeche wala daant aage aa jaata hai!",
     "दांत अक्सर गिरते रहते हैं, तो पीछे वाला दांत आगे आ जाता है!"),
    ("belt", "Bilkul conveyor belt jaise! Isliye naya daant hamesha taiyaar rehta hai.",
     "बिल्कुल कन्वेयर बेल्ट जैसे! इसलिए नया दांत हमेशा तैयार रहता है।"),
    ("count", "Kuch sharks zindagi bhar mein, hazaaron daant badal dete hain, lagbhag 30 hazaar!",
     "कुछ शार्क्स जिंदगी भर में, हजारों दांत बदल देते हैं, लगभग तीस हजार!"),
    ("milk", "Hamare doodh ke daant? Wo bas ek baar girte hain, phir pakke daant aate hain!",
     "हमारे दूध के दांत? वो बस एक बार गिरते हैं, फिर पक्के दांत आते हैं!"),
    ("twist", "Kya aap jaante ho? Shark ki skin par bhi, nanhe nanhe daant jaise scale hote hain!",
     "क्या आप जानते हो? शार्क की स्किन पर भी, नन्हे नन्हे दांत जैसे स्केल होते हैं!"),
    ("fossil", "Shark ke purane daant, fossil bankar samundar kinaare milte hain!",
     "शार्क के पुराने दांत, फॉसिल बनकर समुंदर किनारे मिलते हैं!"),
    ("quiz", "Quiz time! Kiske daant zyada baar badalte hain, aapke ya shark ke?",
     "क्विज टाइम! किसके दांत ज्यादा बार बदलते हैं, आपके या शार्क के?"),
    ("answer", "Shark ke! Uske daant zindagi bhar badalte rehte hain, aur hamare sirf ek baar!",
     "शार्क के! उसके दांत जिंदगी भर बदलते रहते हैं, और हमारे सिर्फ एक बार!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"shark", "daant", "ugte", "raaz", "munh", "quiz", "lines", "peeche", "girte", "aage",
             "conveyor", "belt", "naya", "taiyaar", "hazaaron", "30", "hazaar", "doodh", "ek", "pakke", "skin",
             "scale", "fossil", "samundar", "kinaare", "aapke", "zindagi", "badalte", "hamare", "sirf"}
ASSETS = {
    "shark": ("File:NMSAS - Blacktip reef shark at Rose Atoll (27618415861).jpg", "Public domain",
              "NOAA National Marine Sanctuaries"),
    "reef": ("File:Blacktips (12198158916).jpg", "Public domain", "U.S. Fish and Wildlife Service - Pacific Region"),
    "blacktip": ("File:Blacktip reef shark (Carcharhinus melanopterus).jpg", "CC BY 2.0", "Rickard Zerpe"),
    "whitetip": ("File:Whitetip reef shark (Triaenodon obesus) (28655530807).jpg", "CC BY 2.0", "Rickard Zerpe"),
    "jaw": ("File:Small shark jaw.jpg", "Public domain", "Tangopaso"),
    "denticle": ("File:Dermal denticles (10.3897-zse.96.51962) Figure 7.jpg", "CC BY 4.0",
                 "Viana S.T.F.L. and Carvalho M.R. (2020), Zoosystematics and Evolution 96(2)"),
    "pile": ("File:Shark teeth for sale.jpg", "CC BY 2.0", "Clemens Vasters"),
    "gap": ("File:Deciduous teeths.jpg", "Public domain", "Sebastian Wallroth"),
    "milk": ("File:Silvia teeth 27 may 06 email.jpg", "Public domain", "Casliber"),
    "fossil": ("File:Carcharodon megalodon (fossil shark teeth) (Miocene; Aurora, North Carolina, USA) (34806949391).jpg",
               "CC BY 2.0", "James St. John"),
    "found": ("File:Shark Teeth Found (43291380915).jpg", "CC BY 2.0", "Virginia State Parks"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 5: 11, 10: 11}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"belt": 0.4, "count": 0.5, "twist": 0.4, "fossil": 0.3, "quiz": 1.6, "answer": 0.3}                  # extra seconds after a scene's last line (the quiz countdown)


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "belt", "conveyor"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "baar"), pan=0.3)
    put(M.pop(), kw(tl, "tease", "raaz"), pan=-0.3)
    put(M.whoosh(0.1), kw(tl, "tease", "munh"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "rows", "lines"), pan=-0.2)
    put(M.pop(0.12), kw(tl, "rows", "peeche"), pan=0.2)
    put(M.whoosh(0.12), kw(tl, "fall", "girte"))
    put(M.ding(0.12), kw(tl, "fall", "aage"))
    put(M.boom(0.2), kw(tl, "belt", "conveyor"))
    put(M.ding(0.12), kw(tl, "belt", "taiyaar"))
    put(M.scan(1.0, 0.05), kw(tl, "count", "hazaaron"))              # the counter runs
    put(M.boom(0.22), kw(tl, "count", "30"))
    put(M.pop(), kw(tl, "milk", "doodh"), pan=-0.3)
    put(M.ding(0.12), kw(tl, "milk", "ek"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "nanhe"))
    put(M.ding(0.14), kw(tl, "twist", "scale"))
    put(M.pop(), kw(tl, "fossil", "fossil"))
    put(M.ding(0.12), kw(tl, "fossil", "samundar"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "aapke"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "shark"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "shark"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
