"""Short: "Namak paani mein kahan gayab ho jaata hai?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
Facts used (checked against reliable sources):
- Salt is made of very tiny bits; in water, the water pulls the bits apart and they spread out between the water
  bits, too small to see. This is dissolving. USGS Water Science School, "Water, the Universal Solvent": water
  molecules pull the sodium and chloride of salt apart, and the salt dissolves. Science Buddies with Scientific
  American, "Solubility Science: How Much Is Too Much?" (17 Jan 2019): when salt dissolves, its tiny pieces spread
  out in the water and you cannot see them any more.
- The salt is still in the water, which is why the water tastes salty. USGS (above): the dissolved salt stays in
  the water (sea water is salty because of dissolved salts).
- When the water dries up (evaporates) in the sun, the salt is left behind as white crystals. Exploratorium with
  Scientific American, "Salt Sculpture Stalactites" (15 Jan 2015): as the water evaporates, the salt is left behind
  and forms crystals. NASA JPL Education, "Mineral Mystery" experiment: dissolve salt in water, let the water
  evaporate, and crystals stay behind.
- Salt is made this way in the salt fields of Gujarat: the sun dries sea water or brine in shallow pans and the
  salt stays. NASA Earth Observatory, "India's Largest Salt Producer" (28 Feb 2019): Gujarat makes about three
  quarters of India's salt, in the Little Rann of Kutch and along the coast, by letting the sun evaporate brine.
- Not used: how much salt a glass of water can hold (the second twist in the brief).
Safety: no tasting of unknown powders, no boiling. The home test is done with a grown-up: stir a spoon of salt into
a glass of water, and keep a little salt water on a plate in the sun for a day or two.
Visuals: real photos (salt pouring into a glass of water, a heap of table salt, one salt grain under an electron
microscope, salt crystals left after the water dried up, the salt beds of the Little Rann of Kutch in Gujarat, salt
being stirred into a glass, salt in a dish) as camera moves or framed cards, with clean drawn graphics: a DIAGRAM
glass in which a block of tiny salt bits is pulled apart by water bits and spreads out, a DIAGRAM of the sun drying
the water away, a drying plate, labels, ticks, crosses and quiz cards.
Photos: Wikimedia Commons (public domain / CC0, CC BY), each licence checked through the Commons API; full credits in
episodes/salt_dissolve_credits.txt. None of the photos of episodes/sea_salt.py is used.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Namak paani mein kahan gayab ho jaata hai?"
OUT_NAME = "namak_paani_mein_kahan_gayab_ho_jaata_hai.mp4"
SLUG = "salt_dissolve"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Namak paani mein kahaan gaayab ho jaata hai?",
     "नमक पानी में कहां गायब हो जाता है?"),
    ("tease", "Chalo yeh raaz kholte hain! End mein quiz bhi hai!",
     "चलो ये राज खोलते हैं! एंड में क्विज भी है!"),
    ("tiny", "Namak bahut hi nanhe nanhe kanon se bana hota hai!",
     "नमक बहुत ही नन्हे नन्हे कणों से बना होता है!"),
    ("pull", "Chammach se ghumao, toh paani in kanon ko kheench kar alag alag kar deta hai!",
     "चम्मच से घुमाओ, तो पानी इन कणों को खींच कर अलग अलग कर देता है!"),
    ("spread", "Yeh kan paani ke beech phail jaate hain, itne chhote ki dikhte hi nahi!",
     "ये कण पानी के बीच फैल जाते हैं, इतने छोटे कि दिखते ही नहीं!"),
    ("name", "Isi ko kehte hain ghulna, yaani dissolving!",
     "इसी को कहते हैं घुलना, यानी डिजॉल्विंग!"),
    ("still", "Namak ab bhi paani mein hi hai, isliye paani namkeen lagta hai!",
     "नमक अब भी पानी में ही है, इसलिए पानी नमकीन लगता है!"),
    ("twist", "Kya aap jaante ho? Paani sukha do, toh namak wapas aa jaata hai!",
     "क्या आप जानते हो? पानी सुखा दो, तो नमक वापस आ जाता है!"),
    ("pans", "Gujarat ke namak ke kheton mein bhi, dhoop paani udaati hai, namak bach jaata hai!",
     "गुजरात के नमक के खेतों में भी, धूप पानी उड़ाती है, नमक बच जाता है!"),
    ("home", "Ghar par dekho! Badon ke saath, ek gilaas paani mein ek chammach namak gholo!",
     "घर पर देखो! बड़ों के साथ, एक गिलास पानी में एक चम्मच नमक घोलो!"),
    ("plate", "Thoda namak wala paani plate mein dhoop mein rakho, ek do din mein safed namak dikhega!",
     "थोड़ा नमक वाला पानी प्लेट में धूप में रखो, एक दो दिन में सफेद नमक दिखेगा!"),
    ("quiz", "Quiz time! Namak paani mein kahaan gaya, khatam ho gaya, ya paani mein ghul gaya?",
     "क्विज टाइम! नमक पानी में कहां गया, खत्म हो गया, या पानी में घुल गया?"),
    ("answer", "Bilkul sahi! Namak paani mein ghul gaya! Shaabaash!",
     "बिल्कुल सही! नमक पानी में घुल गया! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"namak", "paani", "kahaan", "gaayab", "raaz", "quiz", "nanhe", "kanon", "kan", "chammach", "ghumao",
             "kheench", "alag", "phail", "chhote", "dikhte", "nahi", "ghulna", "dissolving", "namkeen", "sukha",
             "wapas", "gujarat", "dhoop", "udaati", "bach", "ghar", "dekho", "badon", "gilaas", "gholo", "plate",
             "safed", "khatam", "ghul", "bilkul", "shaabaash"}

ASSETS = {
    "solution": ("File:SoluzioneSale.jpg", "Public domain", "Poecus"),
    "mol": ("File:Ein Mol (NaCl).jpg", "CC0", "Rhetos"),
    "grain": ("File:Single grain of table salt (electron micrograph).jpg", "Public domain", "Chhe"),
    "evap": ("File:Cristales sal com.jpg", "CC BY 3.0", "Luis H. Jovel"),
    "rann": ("File:Bed of salt, Little Rann of Kutch (16062087903).jpg", "CC BY 2.0", "Nagarjun Kandukuru from Bangalore, India"),
    "stir": ("File:Versuch Lösungskühle (NaCl).jpg", "CC0", "Rhetos"),
    "petri2": ("File:Petri dish containing Sodium Chloride.jpg", "CC0", "Roi.Frvr"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {5: 3, 12: 11}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "tiny": 0.1, "pull": 0.1, "spread": 0.1, "name": 0.1, "still": 0.1, "twist": 0.1, "pans": 0.1, "home": 0.1, "plate": 0.1, "quiz": 1.25, "answer": 0.1}


def music_hits(tl, kw):
    return [kw(tl, "pull", "kheench"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    sc = tl["scenes"]
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "gaayab"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "tiny", "nanhe"))
    put(M.pop(0.13), kw(tl, "tiny", "kanon"))
    put(M.whoosh(0.12), kw(tl, "pull", "ghumao"))
    put(M.boom(0.13), kw(tl, "pull", "kheench"))
    put(M.pop(), kw(tl, "pull", "alag"))
    put(M.whoosh(0.1), kw(tl, "spread", "phail"))
    put(M.ding(0.12), kw(tl, "spread", "dikhte"))
    put(M.boom(0.13), kw(tl, "name", "ghulna"))
    put(M.pop(), kw(tl, "name", "dissolving"))
    put(M.pop(), kw(tl, "still", "ab"))
    put(M.ding(0.12), kw(tl, "still", "namkeen"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.12), kw(tl, "twist", "sukha"))
    put(M.ding(0.14), kw(tl, "twist", "wapas"))
    put(M.pop(), kw(tl, "pans", "gujarat"))
    put(M.whoosh(0.1), kw(tl, "pans", "udaati"))
    put(M.ding(0.12), kw(tl, "pans", "bach"))
    put(M.pop(), kw(tl, "home", "ghar"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.ding(0.12), kw(tl, "home", "gholo"))
    put(M.pop(), kw(tl, "plate", "dhoop"))
    put(M.click(0.3), kw(tl, "plate", "ek"))
    put(M.ding(0.13), kw(tl, "plate", "safed"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "khatam"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "ghul"), pan=0.3)
    end = tl["lines"][sc["quiz"]["line"]]["e"]
    t1 = sc["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
