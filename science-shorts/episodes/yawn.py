"""Short: "Ubaasi kyun aati hai? Aur doosron ko dekh kar kyun?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- A yawn is a wide opening of the mouth with a deep breath in. Scientists still do not agree on why we yawn.
  Gallup AC & Eldakar OT (2013), "The thermoregulatory theory of yawning: what we know from over 5 years of
  research", Frontiers in Neuroscience 6:188 (PMC3534187): "gaping of the mouth with deep inspiration";
  "lack of consensus regarding its function". National Geographic (Mary Bates, 31 Mar 2021): scientists
  "still don't know enough".
- One idea (a theory, said as "shayad ... ek idea"): yawning cools the brain. Gallup & Eldakar (2013):
  "yawning functions as a compensatory cooling mechanism"; National Geographic (2021): research points to
  increasing blood flow to the head, oxygenating and cooling the brain.
- Yawns are catching: seeing, hearing, reading or even thinking about yawning can start one. Massen, Church &
  Gallup (2015), "Auditory Contagious Yawning in Humans", Frontiers in Psychology 6:1735 (PMC4636538);
  University of Washington, Neuroscience for Kids, "Contagious Yawning" ("You read about yawning").
- Chimpanzees and dogs catch yawns: Massen et al. (2015) (chimpanzees; domestic dogs catch human yawns);
  Madsen E et al. (2013), PLoS ONE 8(10): e76266 (Lund University) on chimpanzees; National Geographic (2021):
  pet dogs yawn more after their owners yawn.
- Many animals yawn, including lions, cats, hippos and fish: Gallup et al. (2017), Temperature 4(4):429-435
  (PMC5800375): yawning has been "documented across vertebrate classes"; Baenninger R (1987), Journal of
  Comparative Psychology 101(4):349-354 (yawning in Siamese fighting fish, a lion, baboons and people);
  National Geographic (2021): lions yawn more after seeing a pride member yawn.
- Babies yawn before they are born: Reissland N et al. (2012), PLoS ONE (Durham University with Lancaster
  University), 4D scans of fetuses yawning; Gallup & Eldakar (2013): yawning starts as early as 11 weeks.
- The twist ("this video may make you yawn too") follows from the reading/thinking finding above.

Photos: Wikimedia Commons, each licence checked on its file page (public domain, CC0, CC BY 2.0, CC BY 4.0);
full credits in episodes/yawn_credits.txt. No identifiable children's faces.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Ubaasi kyun aati hai? Aur doosron ko dekh kar kyun?"
OUT_NAME = "ubaasi_kyun_aati_hai.mp4"
SLUG = "yawn"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Ubaasi kyun aati hai? Aur doosron ko dekh kar kyun?",
     "उबासी क्यों आती है? और दूसरों को देखकर क्यों?"),
    ("tease", "Ye ek mazedaar paheli hai! End mein quiz bhi hai!",
     "ये एक मजेदार पहेली है! एंड में क्विज भी है!"),
    ("what", "Ubaasi mein hum munh bada khol kar lambi saans lete hain!",
     "उबासी में हम मुंह बड़ा खोलकर लंबी सांस लेते हैं!"),
    ("unsure", "Iska pakka jawaab vaigyanik bhi abhi nahi jaante!",
     "इसका पक्का जवाब वैज्ञानिक भी अभी नहीं जानते!"),
    ("cool", "Shayad ubaasi dimaag ko thanda karti hai, ye ek idea hai!",
     "शायद उबासी दिमाग को ठंडा करती है, ये एक आइडिया है!"),
    ("catch", "Ubaasi failti hai! Dekh kar, sun kar, ya padh kar bhi aa jaati hai!",
     "उबासी फैलती है! देखकर, सुनकर, या पढ़कर भी आ जाती है!"),
    ("chimp", "Chimpanzee aur kutte bhi ubaasi pakad lete hain!",
     "चिंपैंजी और कुत्ते भी उबासी पकड़ लेते हैं!"),
    ("animals", "Sher, billi, dariyai ghoda, aur machhli bhi ubaasi lete hain!",
     "शेर, बिल्ली, दरियाई घोड़ा, और मछली भी उबासी लेते हैं!"),
    ("womb", "Bachche janam se pehle, maa ke pet mein bhi ubaasi lete hain!",
     "बच्चे जन्म से पहले, मां के पेट में भी उबासी लेते हैं!"),
    ("twist", "Kya aap jaante ho? Ye video dekh kar shayad tumhe bhi ubaasi aa jaaye!",
     "क्या आप जानते हो? ये वीडियो देखकर शायद तुम्हें भी उबासी आ जाए!"),
    ("home", "Ghar par dekho! Parivaar ke saamne ubaasi lo, phir gino kise ubaasi aayi!",
     "घर पर देखो! परिवार के सामने उबासी लो, फिर गिनो किसे उबासी आई!"),
    ("quiz", "Quiz time! Kya jaanwar bhi ubaasi lete hain?",
     "क्विज टाइम! क्या जानवर भी उबासी लेते हैं?"),
    ("answer", "Haan bilkul! Kai jaanwar ubaasi lete hain!",
     "हां बिल्कुल! कई जानवर उबासी लेते हैं!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"ubaasi", "kyun", "doosron", "dekh", "paheli", "quiz", "munh", "bada", "lambi", "saans", "pakka",
             "vaigyanik", "nahi", "shayad", "dimaag", "thanda", "idea", "failti", "sun", "padh", "chimpanzee",
             "kutte", "sher", "billi", "dariyai", "ghoda", "machhli", "bachche", "janam", "pet", "tumhe",
             "parivaar", "gino", "jaanwar", "bilkul", "kai", "haan"}
ASSETS = {
    "calico": ("File:Calico Yawn.jpg", "Public domain", "Ard0"),
    "dalm": ("File:Yawning Dalmatian.jpg", "CC0", "Krugglesuvu"),
    "woman": ("File:Yawning woman.jpg", "CC BY 2.0", "Wheeler Cowperthwaite"),
    "shiba": ("File:Picography-dog-yawning-1.jpg", "CC0", "Picography"),
    "sueno": ("File:Sue\u00f1o (9215495371).jpg", "CC BY 2.0", "Juanedc from Zaragoza, Espa\u00f1a"),
    "hyena": ("File:Contagious yawning (14090242489).jpg", "CC BY 2.0", "zoofanatic"),
    "chimp": ("File:Chimp Eden Sanctuary - Chimpanzee yawns (5187382345).jpg", "CC BY 2.0", "Afrika Force"),
    "terrier": ("File:Terrier yawn.jpg", "CC BY 4.0", "Larry D. Moore"),
    "lion": ("File:Lion yawning (8951427369).jpg", "CC BY 2.0", "flowcomm"),
    "whitecat": ("File:White cat yawning.jpg", "CC BY 2.0", "polandeze"),
    "hippo": ("File:Please cover your mouth when yawning! (52625401625).jpg", "CC BY 2.0", "Andy Morffew"),
    "frogfish": ("File:Painted FrogFish yawning.jpg", "CC BY 2.0", "Steve Childs"),
    "womb": ("File:Child places a hand on a pregnant persons belly while sitting beside them.jpg", "CC BY 2.0", "Shixart1985"),
    "cub": ("File:Lion Cub Yawn, South Luangwa National Park (51871357286).jpg", "CC BY 2.0", "I've Got It On Film!"),
    "sleepy": ("File:Sleepy (6061273174).jpg", "CC BY 2.0", "Chris Waits"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 13, 2: 3, 5: 7, 7: 7}     # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {5: 0.95, 7: 0.9}           # per-line speeds
HOLD = {"hook": 0.3, "what": 0.3, "unsure": 0.3, "cool": 0.3, "catch": 0.3, "chimp": 0.3, "animals": 0.3, "womb": 0.3,
        "twist": 0.4, "home": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "cool", "thanda"), kw(tl, "twist", "tumhe")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "kyun"))                        # the shake
    put(M.pop(0.14), kw(tl, "hook", "doosron"))
    put(M.whoosh(0.12), kw(tl, "tease", "paheli") - 0.3)             # the "?" card pulls out
    put(M.ding(0.12), kw(tl, "tease", "paheli"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.scan(0.5, 0.05), kw(tl, "what", "munh"))                   # ring on the mouth
    put(M.whoosh(0.12), kw(tl, "what", "lambi"))                     # air goes in
    put(M.pop(), kw(tl, "unsure", "vaigyanik"))
    put(M.boom(0.15), kw(tl, "unsure", "nahi"))
    put(M.pop(0.14), kw(tl, "cool", "dimaag"))                       # the brain diagram pops in
    put(M.whoosh(0.12), kw(tl, "cool", "thanda"))                    # it cools down
    put(M.boom(0.15), kw(tl, "cool", "idea"))                        # the stamp
    put(M.whoosh(0.12), kw(tl, "catch", "failti"))
    put(M.pop(), kw(tl, "catch", "dekh"), pan=-0.3)
    put(M.pop(), kw(tl, "catch", "sun"))
    put(M.pop(), kw(tl, "catch", "padh"), pan=0.3)
    put(M.pop(), kw(tl, "chimp", "chimpanzee"), pan=-0.2)
    put(M.pop(), kw(tl, "chimp", "kutte"), pan=0.2)
    put(M.ding(0.12), kw(tl, "chimp", "pakad"))
    put(M.pop(), kw(tl, "animals", "sher"), pan=-0.3)
    put(M.pop(), kw(tl, "animals", "billi"), pan=0.3)
    put(M.pop(), kw(tl, "animals", "dariyai"), pan=-0.3)
    put(M.pop(), kw(tl, "animals", "machhli"), pan=0.3)
    put(M.ding(0.12), kw(tl, "animals", "lete"))
    put(M.ding(0.12), kw(tl, "womb", "pet"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "video"))
    put(M.ding(0.14), kw(tl, "twist", "tumhe"))
    put(M.pop(), kw(tl, "home", "parivaar"))
    put(M.pop(), kw(tl, "home", "gino"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "home", "gino") + 0.45, pan=0.3)
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "ubaasi"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "ubaasi") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])           # tick on HAAN
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on NAHI?
    put(M.pop(), kw(tl, "answer", "kai"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
