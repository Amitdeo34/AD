"""Short: "Saanp kenchul kyun utaarta hai?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
(The earlier Short snake_tongue is about the tongue and smell; this one is only about shedding, with new photos.)
Facts used (checked against reliable sources):
- A snake keeps growing, but its outer skin does not, so it sheds it. San Diego Zoo Wildlife Alliance, Animals and
  Plants, "Snake": "A snake continues to grow its entire life, but its outer skin does not." Iowa Department of
  Natural Resources, "Why do snakes shed their skin?" (25 Aug 2015): "while the snake's body continues to grow, its
  skin does not." Smithsonian's National Zoo, "Do Snakes Have Ears? And Other Sensational Serpent Questions"
  (4 Mar 2022, with keeper Robin Saunders): "young snakes shed to grow".
- A new skin forms under the old one. San Diego Zoo: fluid separates the old layer from the new. National Zoo:
  "a layer of fluid develops between the old and new skin". Iowa DNR: "A roomier skin layer is generated, and the
  old layer is discarded."
- Before a shed the eyes turn cloudy and bluish. NPS, Upper Delaware Scenic and Recreational River, "Snakes": "Just
  before shedding, their eyes typically take on a cloudy or bluish appearance." Purdue University College of
  Veterinary Medicine, "What to Know About Shedding in Reptiles": the eyes turn whitish blue because fluid builds up
  between the old eye covering and the new one. Washington State University, Ask Dr. Universe (9 Jun 2017, with
  zoologist Kenneth Kardong): the eyes turn a milky colour.
- The snake rubs its head on something rough to tear the old skin open. NPS Upper Delaware: snakes rub against an
  object like a tree or rock to tear open the layer of skin. Iowa DNR: it rubs its head on something abrasive, like a
  rock, to tear open the outer layer. WSU: it breaks the skin near its snout.
- It slides out head first and the old skin comes off inside out, often in one piece, like a sock. NPS Upper
  Delaware: snakes shed "in one continuous piece" and "slither out of the skin head first, leaving the discarded skin
  inside out." Iowa DNR: the old skin comes off "inside out much like a child peeling off a sock." San Diego Zoo:
  rubbing its head helps "turn the skin inside out". National Zoo: in good health the skin sheds in one piece.
- Twist: the clear scale over each eye comes off with the shed. National Zoo: snakes have a spectacle, or eye cap,
  and "the old spectacles are shed along with the rest of their skin." Iowa DNR: snakes have eye caps instead of
  eyelids.
- Young snakes shed more often. San Diego Zoo: a snake "grows quickly at first and sheds several times in the first
  year. As the snake gets older, it molts less often, perhaps just two to four times per year."
- Safety: if you see a snake, leave it alone. NPS Upper Delaware: "If you encounter a snake, leave it alone." and
  "Do not attempt to harass or handle any snake and keep a safe distance." (The Short also says: do not touch a shed
  skin found outside, move away and tell a grown-up.)
Visuals: real photos (a whole shed skin in a zoo enclosure with the snake behind it, a shed skin laid out flat, a
rat snake at a snake park in India, a northern water snake and a black rat snake with cloudy blue eyes before a
shed, a dice snake with its old skin peeling at the head, a shed skin lying in a garden), all non-venomous snakes or
shed skins, seen from a distance, with clean drawn graphics: DIAGRAMs of old skin over new skin, a snake sliding out
of its old skin which turns inside out like a sock, the clear eye scale lifting off with the shed, a young and an
older snake with their sheds a year, labels, ticks, crosses and quiz cards. No striking, open mouths, fangs or
hands holding snakes.
Photos: Wikimedia Commons (public domain / CC0, CC BY), each licence checked through the Commons API; full credits in
episodes/snake_shed_credits.txt.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""
TITLE = "Saanp kenchul kyun utaarta hai?"
OUT_NAME = "saanp_kenchul_kyun_utaarta_hai.mp4"
SLUG = "snake_shed"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Saanp kenchul kyun utaarta hai?",
     "सांप केंचुल क्यों उतारता है?"),
    ("tease", "Poori skin, ek hi tukde mein! End mein quiz bhi hai!",
     "पूरी स्किन, एक ही टुकड़े में! एंड में क्विज भी है!"),
    ("grow", "Saanp badhta rehta hai, par bahari skin nahi badhti!",
     "सांप बढ़ता रहता है, पर बाहरी स्किन नहीं बढ़ती!"),
    ("new", "Isliye purani skin ke neeche nayi skin banti hai!",
     "इसलिए पुरानी स्किन के नीचे नई स्किन बनती है!"),
    ("eyes", "Kenchul se pehle aankhen dhundhli, neeli si ho jaati hain!",
     "केंचुल से पहले आंखें धुंधली, नीली सी हो जाती हैं!"),
    ("rub", "Phir saanp sir ragadkar purani skin phaad deta hai!",
     "फिर सांप सिर रगड़कर पुरानी स्किन फाड़ देता है!"),
    ("sock", "Sir se poonchh tak, skin moze ki tarah ulti utarti hai!",
     "सिर से पूंछ तक, स्किन मोजे की तरह उल्टी उतरती है!"),
    ("twist", "Kya aap jaante ho? Saanp ki aankh ka saaf scale bhi kenchul ke saath utarta hai!",
     "क्या आप जानते हो? सांप की आंख का साफ स्केल भी केंचुल के साथ उतरता है!"),
    ("young", "Chhote saanp jaldi badhte hain, toh zyada baar kenchul utaarte hain!",
     "छोटे सांप जल्दी बढ़ते हैं, तो ज्यादा बार केंचुल उतारते हैं!"),
    ("zoo", "Zoo mein badon ke saath, saanp ke ghar mein kenchul dhoondho!",
     "जू में बड़ों के साथ, सांप के घर में केंचुल ढूंढो!"),
    ("safe", "Dhyaan rakho! Bahar saanp ya kenchul dikhe, mat chhoona, door hato, badon ko batao!",
     "ध्यान रखो! बाहर सांप या केंचुल दिखे, मत छूना, दूर हटो, बड़ों को बताओ!"),
    ("quiz", "Quiz time! Saanp kenchul kyun utaarta hai, bada hone ke liye, ya thand ki wajah se?",
     "क्विज टाइम! सांप केंचुल क्यों उतारता है, बड़ा होने के लिए, या ठंड की वजह से?"),
    ("answer", "Bilkul sahi! Bada hone ke liye, saanp kenchul utaarta hai! Shaabaash!",
     "बिल्कुल सही! बड़ा होने के लिए, सांप केंचुल उतारता है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"saanp", "kenchul", "kyun", "poori", "skin", "tukde", "quiz", "badhta", "bahari", "nahi", "badhti",
             "purani", "neeche", "nayi", "aankhen", "dhundhli", "neeli", "sir", "ragadkar", "phaad", "poonchh",
             "moze", "ulti", "aankh", "saaf", "scale", "chhote", "jaldi", "zyada", "zoo", "badon", "ghar",
             "dhoondho", "bahar", "mat", "chhoona", "door", "hato", "batao", "bada", "thand", "bilkul", "shaabaash"}
ASSETS = {
    "zoo": ("File:Mue d'un serpent (Alligator Bay).jpg", "CC0", "Van Der Meulen Christofle"),
    "skin": ("File:Skin shed by snake.jpg", "CC BY 4.0", "Kiran Vati K"),
    "park": ("File:Ptyas Mucosus(Rat Snake) in Parassinikadavu Snake Park.jpg", "CC BY 3.0", "Vaikoovery"),
    "water": ("File:Shedding Northern Water Snake (48935526572).jpg", "Public domain",
              "Grayson Smith, U.S. Fish and Wildlife Service"),
    "blue": ("File:Black Rat Snake.jpg", "CC BY 2.0", "sherseydc"),
    "dice": ("File:Würfelnatter Natrix tessellata Häutung.jpg", "CC BY 3.0", "Holger Krisp"),
    "grass": ("File:Shed skin of a snake.jpg", "CC0", "Dr. Gannavarapu Narasimha Murthy"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 5: 11, 9: 3}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {10: 0.9, 11: 0.9}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "grow": 0.1, "new": 0.1, "eyes": 0.1, "rub": 0.1, "sock": 0.1, "twist": 0.1,
        "young": 0.1, "zoo": 0.1, "safe": 0.1, "quiz": 1.25, "answer": 0.1}


def music_hits(tl, kw):
    return [kw(tl, "sock", "ulti"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "poori") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "grow", "badhta"))
    put(M.boom(0.12), kw(tl, "grow", "nahi"))
    put(M.whoosh(0.12), kw(tl, "new", "neeche"))
    put(M.ding(0.12), kw(tl, "new", "nayi"))
    put(M.pop(), kw(tl, "eyes", "dhundhli"))
    put(M.ding(0.12), kw(tl, "eyes", "neeli"))
    put(M.whoosh(0.12), kw(tl, "rub", "ragadkar"))
    put(M.pop(0.12), kw(tl, "rub", "phaad"))
    put(M.whoosh(0.14), kw(tl, "sock", "sir"))
    put(M.pop(), kw(tl, "sock", "ulti"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.ding(0.14), kw(tl, "twist", "scale"))
    put(M.pop(), kw(tl, "young", "chhote"))
    put(M.ding(0.12), kw(tl, "young", "zyada"))
    put(M.pop(), kw(tl, "zoo", "zoo"))
    put(M.ding(0.12), kw(tl, "zoo", "dhoondho"))
    put(M.boom(0.12), kw(tl, "safe", "chhoona"))
    put(M.pop(0.12), kw(tl, "safe", "door"))
    put(M.pop(0.12), kw(tl, "safe", "batao"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "bada"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "thand"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
