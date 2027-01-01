"""Short: "Pahaad ya plane mein kaan kyun band ho jaate hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- Behind each eardrum is a small air space, the middle ear. Nemours KidsHealth, "Flying and Your Child's Ears"
  (reviewed September 2023): the popping is "related to pressure changes in the air space behind the eardrum (the
  middle ear)".
- Twist: the ear and the throat are joined by a thin tube, the Eustachian tube. MedlinePlus (U.S. National Library of
  Medicine), Medical Encyclopedia "Ear barotrauma" (reviewed 29 Apr 2026): "The eustachian tube is the connection
  between the middle ear and the back of the nose and upper throat." American Academy of Otolaryngology-Head and Neck
  Surgery, ENThealth, "Ears and Altitude (Barotrauma)": "a membrane-lined tube about the width of a pencil lead that
  connects the back of the nose with the middle ear". Nemours (above): "a passageway that leads from the middle ear to
  the back of the throat behind the nose"; it normally evens out the air pressure in the middle ear with the outside.
- Going up or down a hill road or in a plane changes the outside air pressure. Nemours (above): "air pressure decreases
  as you go higher and increases as you go lower"; if it is not balanced, "the higher air pressure pushes on one side
  of the eardrum". MedlinePlus (above): the problem "often occurs with altitude changes, such as flying, scuba diving,
  or driving in the mountains"; symptoms include a "sensation of fullness or stuffiness in the ears".
- Swallowing, yawning or chewing opens the tube and the ear "pops". MedlinePlus (above): "Swallowing or yawning opens
  the eustachian tube and allows air to flow into or out of the middle ear"; "Chew gum", "Yawn". ENThealth (above):
  "The simplest way to help clear your ears ... is to swallow"; "You'll know if it worked when you hear a pop".
- Babies (not spoken, to keep the Short under 58 s; said in the description only): Nemours (above) recommends a bottle, a pacifier or breastfeeding during takeoff and landing; MedlinePlus
  (above): "For infants and small children, nursing or taking sips of a drink may help."
- Safety: never put anything inside the ear; tell a grown-up if the ear hurts. No numbers are used in this Short.

PHOTOS: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS / CLIPS and in
ear_pop_credits.txt. None of them is used in an earlier Short (the yawning photos of yawn are not reused). No close-up
faces of children, no crying babies, no infections, no medical procedures. The ear drawings are labelled DIAGRAM.
"""
TITLE = "Pahaad ya plane mein kaan kyun band ho jaate hain?"
OUT_NAME = "pahaad_plane_mein_kaan_kyun_band_hote_hain.mp4"
SLUG = "ear_pop"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Pahaad ya plane mein kaan kyun band ho jaate hain?",
     "पहाड़ या प्लेन में कान क्यों बंद हो जाते हैं?"),
    ("tease", "Kaan mein chhupa hai ek raaz! End mein quiz bhi hai!",
     "कान में छुपा है एक राज! एंड में क्विज भी है!"),
    ("space", "Kaan ke parde ke peeche, hawa ki ek chhoti si jagah hoti hai!",
     "कान के पर्दे के पीछे, हवा की एक छोटी सी जगह होती है!"),
    ("twist", "Kya aap jaante ho? Kaan aur gala ek patli nali se jude hote hain!",
     "क्या आप जानते हो? कान और गला एक पतली नली से जुड़े होते हैं!"),
    ("up", "Pahaadi sadak ya plane mein, upar neeche jaate hi hawa ka dabaav badalta hai!",
     "पहाड़ी सड़क या प्लेन में, ऊपर नीचे जाते ही हवा का दबाव बदलता है!"),
    ("push", "Dabaav ka yeh fark parde ko dhakelta hai, aur kaan band sa lagta hai!",
     "दबाव का यह फर्क पर्दे को धकेलता है, और कान बंद सा लगता है!"),
    ("fix", "Tarkeeb aasaan hai! Nigalo, ubaasi lo, ya kuch chabao!",
     "तरकीब आसान है! निगलो, उबासी लो, या कुछ चबाओ!"),
    ("pop", "Nali pal bhar ko khulti hai, dabaav barabar hota hai, aur kaan pop se khul jaata hai!",
     "नली पल भर को खुलती है, दबाव बराबर होता है, और कान पॉप से खुल जाता है!"),
    ("home", "Safar mein dekho! Badon ke saath, paani nigal kar kaan ka pop mehsoos karo!",
     "सफर में देखो! बड़ों के साथ, पानी निगल कर कान का पॉप महसूस करो!"),
    ("safe", "Kaan mein kabhi kuch mat daalo, aur dard ho toh badon ko batao!",
     "कान में कभी कुछ मत डालो, और दर्द हो तो बड़ों को बताओ!"),
    ("quiz", "Quiz time! Kaan band ho toh kya karein, nigalna, ya kaan mein ungli daalna?",
     "क्विज टाइम! कान बंद हो तो क्या करें, निगलना, या कान में उंगली डालना?"),
    ("answer", "Bilkul sahi! Nigalo ya ubaasi lo, kaan khul jaayega! Shaabaash!",
     "बिल्कुल सही! निगलो या उबासी लो, कान खुल जाएगा! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'pahaad', 'plane', 'kaan', 'band', 'raaz', 'quiz', 'parde', 'peeche', 'hawa', 'jagah', 'gala',
             'patli', 'nali', 'jude', 'pahaadi', 'sadak', 'upar', 'neeche', 'dabaav', 'badalta', 'fark', 'dhakelta',
             'tarkeeb', 'nigalo', 'ubaasi', 'chabao', 'khulti', 'barabar', 'pop',
             'paani', 'safar', 'badon', 'nigal', 'kabhi', 'mat', 'dard', 'batao', 'nigalna', 'ungli',
             'bilkul', 'sahi', 'shaabaash', 'khul'}
ASSETS = {
    "hairpin": ("File:Hairpin bends in Valaparai Hills.png", "Public domain", "Ragunavarasu"),
    "ooty": ("File:Hairpins @ Ooty Ghat Road - panoramio.jpg", "CC BY 3.0", "Jaseem Hamza"),
    "valparai1": ("File:Valparai Ghat Road 40 Hairpin bends - panoramio (1).jpg", "CC BY 3.0", "Jaseem Hamza"),
    "drink": ("File:Drink before you are thirsty! (53706697102).jpg", "Public domain", "National Park Service"),
    "yawn": ("File:Gus Grissom having breakfast before a scrubbed launch.jpg", "Public domain", "NASA"),
}
CLIPS = {
    "Airplane inside while taking off.webm": ("CC BY 3.0", "Atomicdragon136"),
    "Flight landing.webm": ("CC0", "Knowledge and philosophy"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 11, 11: 3}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {6: 0.9, 11: 0.9}   # per-line speeds (slower takes keep "तरकीब" and "बिल्कुल सही")
HOLD = {'hook': 0.1, 'tease': 0.1, 'space': 0.1, 'twist': 0.15, 'up': 0.1, 'push': 0.1, 'fix': 0.1, 'pop': 0.1,
        'home': 0.1, 'safe': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "twist", "kya"), kw(tl, "pop", "pop")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "space", "parde"))
    put(M.ding(0.12), kw(tl, "space", "jagah"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.12), kw(tl, "twist", "nali"))
    put(M.boom(0.14), kw(tl, "twist", "jude"))
    put(M.whoosh(0.12), kw(tl, "up", "upar"))
    put(M.ding(0.12), kw(tl, "up", "dabaav"))
    put(M.pop(), kw(tl, "push", "dhakelta"))
    put(M.pop(0.12), kw(tl, "push", "band"))
    put(M.pop(), kw(tl, "fix", "nigalo"))
    put(M.pop(), kw(tl, "fix", "ubaasi"))
    put(M.pop(), kw(tl, "fix", "chabao"))
    put(M.whoosh(0.12), kw(tl, "pop", "khulti"))
    put(M.ding(0.12), kw(tl, "pop", "barabar"))
    put(M.pop(0.2), kw(tl, "pop", "pop"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.pop(0.2), kw(tl, "home", "pop"))
    put(M.pop(), kw(tl, "safe", "kuch"))
    put(M.ding(0.12), kw(tl, "safe", "badon"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "nigalna"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "ungli"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
