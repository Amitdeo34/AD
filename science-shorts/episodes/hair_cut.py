"""Short: "Baal katwane par dard kyun nahi hota?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- The hair we see (the shaft) is made of keratin and dead cells.
  KidsHealth (Nemours), "Hair, Skin, & Nails" (for kids, medically reviewed by Larissa Hirsch, MD, Oct 2025):
  "The dead cells and keratin form the shaft of the hair."
- The shaft has no nerves and no blood, so cutting it does not hurt (like cutting nails).
  KidsHealth (above): "Hair doesn't have nerves or blood, so when you cut it, it doesn't hurt."
- The living part is the root, in a tiny sac (the follicle) inside the skin; the hair grows from there.
  KidsHealth (above): the root is "a soft thickened bulb at the base of the hair"; a follicle is "a sac-like pit in
  the skin from which the hair grows". MedlinePlus, "Aging changes in hair and nails" (reviewed 15 Jul 2024): "Hair
  follicles are structures in the skin that make and grow hair." StatPearls (NCBI Bookshelf), "Anatomy, Hair
  Follicle" (Martel JL, Miao JH, Badri T, Fakoya AO; updated 22 Jun 2024): "The matrix is where matrix
  keratinocytes proliferate to form the hair shaft."
- Twist: pulling a hair hurts because there are nerves around the root (the follicle).
  StatPearls (above): "Hair follicles have nerve endings, making them sensitive to touch and vibrations."
  Imperial College London news (27 Oct 2023): touch is detected by "nerve endings present within the skin and
  surrounding hair follicles"; "the follicle contains many sensory nerve endings".
  NIH NCCIH research spotlight (16 Aug 2017, a study in mice): lasso-like nerve endings wrap the base of each
  follicle, and these neurons "responded robustly to hair pulling".
- Home activity (with a grown-up): look at a hair that fell into a comb with a magnifying lens; at one end there is a
  tiny white bulb, the root end. StatPearls (above): as the hair stops growing, "This process forms a club hair with a
  white, hard node at the end."
- Safety line: never use scissors on your own hair; only a grown-up or a barber cuts hair.
- The growth rate (StatPearls: "approximately 1 cm per month") is only in the description, not in the voice.
  Goosebumps are not mentioned (see the goosebumps Short).

PHOTOS: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS and in hair_cut_credits.txt.
None of them is used in an earlier Short (the photos of nails_grow, hair_white and goosebumps are not reused).
The barber photos show adults from behind; no children, no blades near children, no shop names or brands.
The follicle / root / nerve pictures are labelled drawings (DIAGRAM).
"""
TITLE = "Baal katwane par dard kyun nahi hota?"
OUT_NAME = "baal_katwane_par_dard_kyun_nahi_hota.mp4"
SLUG = "hair_cut"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Baal katwane par dard kyun nahi hota?",
     "बाल कटवाने पर दर्द क्यों नहीं होता?"),
    ("tease", "Jawaab sun kar chaunk jaoge! End mein quiz bhi hai!",
     "जवाब सुन कर चौंक जाओगे! एंड में क्विज भी है!"),
    ("shaft", "Bahar dikhne waala baal keratin se bana hai, aur uski cells mar chuki hoti hain!",
     "बाहर दिखने वाला बाल केराटिन से बना है, और उसकी सेल्स मर चुकी होती हैं!"),
    ("nerve", "Baal mein nerves nahi hoti, khoon bhi nahi, isliye nakhoon ki tarah, kaatne par dard nahi hota!",
     "बाल में नर्व्स नहीं होतीं, खून भी नहीं, इसलिए नाखून की तरह, काटने पर दर्द नहीं होता!"),
    ("root", "Baal ki jad zinda hoti hai, chamdi ke andar nanhi si thaili mein, wahin se baal badhta hai!",
     "बाल की जड़ जिंदा होती है, चमड़ी के अंदर नन्ही सी थैली में, वहीं से बाल बढ़ता है!"),
    ("twist", "Kya aap jaante ho? Baal kheencho toh dard hota hai, kyunki jad ke paas nerves hoti hain!",
     "क्या आप जानते हो? बाल खींचो तो दर्द होता है, क्योंकि जड़ के पास नर्व्स होती हैं!"),
    ("safe", "Kainchi khud kabhi mat chalaana, baal sirf bade ya naai hi kaatein!",
     "कैंची खुद कभी मत चलाना, बाल सिर्फ बड़े या नाई ही काटें!"),
    ("home", "Ghar par dekho! Badon ke saath, kanghi mein gira ek baal, lens se dekho!",
     "घर पर देखो! बड़ों के साथ, कंघी में गिरा एक बाल, लेंस से देखो!"),
    ("bulb", "Uske ek sire par chhota safed daana dikhega, wahi hai jad waala sira!",
     "उसके एक सिरे पर छोटा सफेद दाना दिखेगा, वही है जड़ वाला सिरा!"),
    ("quiz", "Quiz time! Baal katne par dard kyun nahi hota, nerves nahi hain, ya kainchi jaadu ki hai?",
     "क्विज टाइम! बाल कटने पर दर्द क्यों नहीं होता, नर्व्स नहीं हैं, या कैंची जादू की है?"),
    ("answer", "Bilkul sahi! Baal mein nerves nahi hoti, isliye dard nahi hota! Shaabaash!",
     "बिल्कुल सही! बाल में नर्व्स नहीं होतीं, इसलिए दर्द नहीं होता! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'baal', 'badhta', 'bade', 'badon', 'bilkul', 'cells', 'chamdi', 'chaunk', 'daana', 'dard', 'ghar',
             'jaadu', 'jad', 'jawaab', 'kainchi', 'kanghi', 'keratin', 'kheencho', 'khoon', 'lens', 'mar', 'mat',
             'naai', 'nakhoon', 'nanhi', 'nerves', 'quiz', 'safed', 'sahi', 'shaabaash', 'thaili', 'zinda'}
ASSETS = {
    "hook": ("File:Barber cutting hair with comb. Back view of young man in barber shop.jpg", "CC BY 2.0", "Nenad Stojkovic"),
    "young": ("File:Young men with trendy haircut at barber shop.jpg", "CC BY 2.0", "Nenad Stojkovic"),
    "back": ("File:Barber cutting hair with comb. Back view of man in barber shop.jpg", "CC BY 2.0", "Nenad Stojkovic"),
    "cut": ("File:Обрезанный волос.jpg", "CC BY 4.0", "Alexander Klepnev"),
    "sem": ("File:SEM image of a hair by Lola Sõukand.jpg", "CC BY 4.0", "Lola Sõukand"),
    "roots": ("File:Haarwurzeln im Vergleich.jpg", "Public domain", "unknown author"),
    "tools": ("File:Scissors and comb placed on a wooden surface in a grooming area in a salon during the day.jpg", "CC BY 2.0", "Shixart1985"),
    "lupe": ("File:Lupe (13980713524).jpg", "CC BY 2.0", "Tim Reckmann from Hamm, Deutschland"),
    "comb": ("File:Comb (8385860768).jpg", "CC BY 2.0", "Dean Hochman"),
    "three": ("File:Волосы трех разных людей.jpg", "CC BY 4.0", "Xpohoce"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {3: 3, 6: 3}              # line 3: seed 3 says "nerves" and both "nahi" clearly; line 6: seed 3 says "sirf"
F5_SPEEDS = {}   # per-line speeds
HOLD = {'hook': 0.1, 'tease': 0.1, 'shaft': 0.1, 'nerve': 0.1, 'root': 0.1, 'twist': 0.1, 'safe': 0.1,
        'home': 0.1, 'bulb': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "nerve", "dard"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "dard"))
    put(M.whoosh(0.12), kw(tl, "tease", "jawaab") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.1), kw(tl, "shaft", "bahar"))
    put(M.pop(0.12), kw(tl, "shaft", "keratin"))
    put(M.pop(0.12), kw(tl, "shaft", "mar"))
    put(M.pop(), kw(tl, "nerve", "nerves"))
    put(M.pop(0.12), kw(tl, "nerve", "khoon"))
    put(M.pop(0.12), kw(tl, "nerve", "nakhoon"))
    put(M.ding(0.12), kw(tl, "nerve", "dard"))
    put(M.pop(), kw(tl, "root", "jad"))
    put(M.whoosh(0.1), kw(tl, "root", "chamdi"))
    put(M.pop(0.12), kw(tl, "root", "thaili"))
    put(M.ding(0.12), kw(tl, "root", "badhta"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.12), kw(tl, "twist", "kheencho"))
    put(M.boom(0.14), kw(tl, "twist", "dard"))
    put(M.pop(0.12), kw(tl, "twist", "nerves"))
    put(M.pop(), kw(tl, "safe", "kainchi"))
    put(M.pop(0.12), kw(tl, "safe", "mat"))
    put(M.ding(0.12), kw(tl, "safe", "naai"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.pop(0.12), kw(tl, "home", "kanghi"))
    put(M.whoosh(0.12), kw(tl, "home", "lens"))
    put(M.pop(0.12), kw(tl, "bulb", "safed"))
    put(M.ding(0.12), kw(tl, "bulb", "jad"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "nerves"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "kainchi"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
