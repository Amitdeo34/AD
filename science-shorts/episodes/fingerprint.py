"""Short: "Ungliyon ke nishaan sabke alag kyun hote hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- Fingerprints are the patterns of small raised skin ridges on the fingertips; the basic patterns are loops, whorls
  ("chakkar") and arches ("mehraab").
  MedlinePlus Genetics (U.S. National Library of Medicine), "Are fingerprints determined by genetics?" (last updated
  7 Jul 2022): "A person's fingerprints are based on the patterns of skin ridges (called dermatoglyphs) on the pads of
  the fingers" and "the basic whorl, arch, and loop patterns".
- They form before birth, in the womb: MedlinePlus (above): "The ridges begin to develop during the third month of
  fetal development, and they are fully formed by the sixth month" (no numbers are used in the Short).
  Washington State University, Ask Dr. Universe, "Why do we have fingerprints?" (4 Dec 2025): fetuses "form
  fingerprints way before they're born".
- Genes plus the way a baby grows in the womb make each print different: MedlinePlus (above): size, shape and spacing
  "appear to be influenced by genetic factors" and also by "the environment inside the womb"; Ask Dr. Universe (above):
  the pattern "happens because of genes, the density of the fluid inside the uterus" and "how the fetus moves around
  while the ridges form".
- Twist: twins have different fingerprints. MedlinePlus (above): "Even identical twins, who have the same DNA, have
  different fingerprints."
- They stay the same for life. MedlinePlus (above): "Dermatoglyphs develop before birth and remain the same throughout
  life."
- Home activity (with a grown-up): rub a dark pencil patch on paper, press a fingertip on it, lift the print with clear
  tape, stick the tape on white paper and look for loops and whorls with a magnifying glass.

PHOTOS: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS and in fingerprint_credits.txt.
None of them is used in an earlier Short (the fingerprint photos in body_parts and zebra_stripes are not reused).
No faces, no crime or police scenes, no logos.
"""
TITLE = "Ungliyon ke nishaan sabke alag kyun hote hain?"
OUT_NAME = "ungliyon_ke_nishaan_alag_kyun_hote_hain.mp4"
SLUG = "fingerprint"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Ungliyon ke nishaan sabke alag kyun hote hain?",
     "उंगलियों के निशान सबके अलग क्यों होते हैं?"),
    ("tease", "Apni ungli dhyaan se dekho! End mein quiz bhi hai!",
     "अपनी उंगली ध्यान से देखो! एंड में क्विज भी है!"),
    ("ridges", "Ungli ke sire par chhoti chhoti ubhri lakeerein hoti hain!",
     "उंगली के सिरे पर छोटी छोटी उभरी लकीरें होती हैं!"),
    ("types", "Inke design hote hain, jaise loop, chakkar, aur mehraab!",
     "इनके डिजाइन होते हैं, जैसे लूप, चक्कर, और मेहराब!"),
    ("womb", "Nishaan paida hone se pehle hi, maa ke pet mein ban jaate hain!",
     "निशान पैदा होने से पहले ही, मां के पेट में बन जाते हैं!"),
    ("genes", "Hamare gene aur pet mein badhne ka tareeka, milkar nishaan ko alag banate hain!",
     "हमारे जीन और पेट में बढ़ने का तरीका, मिलकर निशान को अलग बनाते हैं!"),
    ("twist", "Kya aap jaante ho? Judwa bachchon ke bhi ungliyon ke nishaan alag alag hote hain!",
     "क्या आप जानते हो? जुड़वा बच्चों के भी उंगलियों के निशान अलग अलग होते हैं!"),
    ("life", "Poori zindagi yeh nishaan ek jaise rehte hain!",
     "पूरी जिंदगी यह निशान एक जैसे रहते हैं!"),
    ("home", "Ghar par dekho! Badon ke saath, kaagaz par pencil ghiso, aur us par ungli dabao!",
     "घर पर देखो! बड़ों के साथ, कागज पर पेंसिल घिसो, और उस पर उंगली दबाओ!"),
    ("tape", "Ungli ko tape par chhaapo, aur lens se loop aur chakkar dhoondho!",
     "उंगली को टेप पर छापो, और लेंस से लूप और चक्कर ढूंढो!"),
    ("quiz", "Quiz time! Nishaan kab bante hain, paida hone se pehle, ya school jaane ke baad?",
     "क्विज टाइम! निशान कब बनते हैं, पैदा होने से पहले, या स्कूल जाने के बाद?"),
    ("answer", "Bilkul sahi! Nishaan paida hone se pehle hi ban jaate hain! Shaabaash!",
     "बिल्कुल सही! निशान पैदा होने से पहले ही बन जाते हैं! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'alag', 'baad', 'bachchon', 'badhne', 'banate', 'bante', 'bilkul', 'chakkar', 'chhaapo', 'chhoti', 'dabao', 'design', 'dhoondho', 'dhyaan', 'gene', 'ghar', 'ghiso', 'hamare', 'hone', 'inke', 'jaane', 'jaate', 'judwa', 'kaagaz', 'lakeerein', 'lens', 'loop', 'mehraab', 'milkar', 'nishaan', 'paida', 'pehle', 'pencil', 'poori', 'quiz', 'rehte', 'sabke', 'sahi', 'school', 'shaabaash', 'sire', 'tape', 'tareeka', 'ubhri', 'ungli', 'ungliyon', 'zindagi'}
ASSETS = {
    "tip": ("File:Fingerprint detail on male finger in Třebíč, Třebíč District.jpg", "CC BY 3.0", "Frettie"),
    "macro": ("File:Fingerprints close-up.jpg", "CC BY 2.0", "Kevin Dooley"),
    "loop": ("File:Fingerprint Loop.jpg", "Public domain", "National Institute of Standards and Technology (NIST)"),
    "whorl": ("File:Fingerprint Whorl.jpg", "Public domain", "National Institute of Standards and Technology (NIST)"),
    "arch": ("File:Fingerprint Arch.jpg", "Public domain", "National Institute of Standards and Technology (NIST)"),
    "baby": ("File:Family (2384588608).jpg", "CC BY 2.0", "Steve Evans from Citizen of the World"),
    "herschel": ("File:Enlarged thumb prints of Sir W. Hercshel in 1856 and 1914 Wellcome L0035112.jpg", "CC BY 4.0", "Wellcome Collection"),
    "lens": ("File:Old Dirty Magnifier (48456840831).jpg", "CC BY 2.0", "Dejan Krsmanovic"),
    "bewick": ("File:Finger print of Thomas Bewick, Wellcome L0035105.jpg", "CC BY 4.0", "Wellcome Collection"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {8: 3, 10: 11}
F5_SPEEDS = {}   # per-line speeds
HOLD = {'hook': 0.1, 'tease': 0.1, 'ridges': 0.1, 'types': 0.1, 'womb': 0.1, 'genes': 0.1, 'twist': 0.1, 'life': 0.1, 'home': 0.1, 'tape': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "womb", "pehle"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "dhyaan") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "ridges", "sire"))
    put(M.pop(0.12), kw(tl, "ridges", "chhoti"))
    put(M.ding(0.12), kw(tl, "ridges", "ubhri"))
    put(M.pop(), kw(tl, "types", "loop"))
    put(M.pop(), kw(tl, "types", "chakkar"))
    put(M.pop(), kw(tl, "types", "mehraab"))
    put(M.pop(), kw(tl, "womb", "paida"))
    put(M.ding(0.12), kw(tl, "womb", "pet"))
    put(M.pop(), kw(tl, "genes", "gene"))
    put(M.pop(0.12), kw(tl, "genes", "tareeka"))
    put(M.whoosh(0.12), kw(tl, "genes", "milkar"))
    put(M.ding(0.12), kw(tl, "genes", "alag"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.12), kw(tl, "twist", "judwa"))
    put(M.boom(0.14), kw(tl, "twist", "alag"))
    put(M.pop(), kw(tl, "life", "zindagi"))
    put(M.ding(0.12), kw(tl, "life", "ek"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.pop(0.12), kw(tl, "home", "pencil"))
    put(M.pop(0.12), kw(tl, "home", "dabao"))
    put(M.pop(), kw(tl, "tape", "tape"))
    put(M.whoosh(0.12), kw(tl, "tape", "lens"))
    put(M.ding(0.12), kw(tl, "tape", "dhoondho"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "paida"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "school"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
