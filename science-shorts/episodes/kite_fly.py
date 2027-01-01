"""Short: "Patang hawa mein kaise udti hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- A kite is heavier than air and flies on the push of moving air. The wind hits the tilted front face of the kite and is
  turned downward; the opposite push lifts the kite up (lift). NASA Museum in a Box, "Principles of Flight: Kites"
  (www.nasa.gov/wp-content/uploads/2023/06/kites-5-12-v2.pdf): "When the wind hits the front of the kite, the wind is
  deflected downward, and there is a force in the opposite direction, which pushes the kite upward"; NASA Glenn
  Research Center, Beginner's Guide to Aeronautics, "Four Forces on a Kite" (lift comes from the air moving over the kite).
- The wind also pulls the kite back (drag, in the direction of the wind); the tension in the line holds it against the
  drag. NASA Glenn, "Four Forces on a Kite": "The direction of the drag force is always in the direction of the wind";
  the lines "generate a force called tension which is used to overcome the drag".
- Twist: the string is what keeps the kite up. Without the line the kite moves with the wind, the lift goes to zero and
  it falls to the ground. NASA Glenn, "Four Forces on a Kite"; NASA Museum in a Box (above): "Without the string to
  anchor it, the kite would drift in the direction of the wind ... the kite will eventually fall to the ground".
- The tail keeps the kite steady so it does not loop round and round. NASA Museum in a Box (above), kite-building
  steps: "If the kite loops around in one direction, add more tail loops".
- With no wind a kite cannot fly; on light days you run to make the air move past it. NASA Museum in a Box: "Without
  wind, it is very hard to fly a kite"; NASA Glenn, "Flying a Kite" (grc.nasa.gov/www/k-12/airplane/kitefly.html): "On
  less windy days, we may have to move backwards or run into the wind to get the kite flying"; lift depends on "the
  relative velocity between the air and the kite".
- Festival: on Makar Sankranti (Uttarayan in Gujarat) the sky fills with kites. Gujarat Tourism, "Fair and Festival"
  (gujarattourism.com): during Uttarayan kites crowd the sky across the state from early morning until night;
  Incredible India (Government of India, Ministry of Tourism), "Kite Festival", Rajasthan: kite flying on Makar
  Sankranti. NASA Glenn, "Kites" (kite1.html): kites have been around for thousands of years. No exact date is claimed.
- Safety: fly in an open field, never near electric wires, roads or houses. NASA Glenn, "Kite Safety"
  (grc.nasa.gov/www/k-12/airplane/kitesafe.html): "Fly your kite in an open field", "never, ever fly near high tension
  wires", "Never fly near a highway", "Never fly near houses". The voice says: with a grown-up, away from rooftops, roads
  and wires.
- Never glass-coated or nylon manja: it injures birds and people. National Green Tribunal, order of 11 July 2017 in
  O.A. 384 of 2016 (copy on dste.py.gov.in): ban on nylon / synthetic and glass-coated ("Chinese") manja, which is
  injurious to human beings, birds and animals.
- Home activity: before flying, hold up a ribbon to see which way the wind blows (a windsock works the same way).
- The kite, wind arrows, lift / drag / string arrows, the snapping string, the spinning kite without a tail and the
  fluttering ribbon are DIAGRAMS, not photos. Not claimed: any wind speed or height.

Photos: Wikimedia Commons (public domain, CC0, CC BY 2.0 / 3.0), each licence checked: a kite with long tails against
a blue sky, a painted kite in flight with its line (shown twice), a kite caught in a tree,
a red kite with a ribbon tail, a kite flyer running on a beach (far away), kite trains over Jaipur on Makar Sankranti
(14 January 2012), a man flying a kite on an open sports field (seen from behind), a tangle of electric cables in
Delhi, seized spools of glass-coated kite line (cropped to the spools), and windsocks; full credits in
episodes/kite_fly_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Patang hawa mein kaise udti hai?"
OUT_NAME = "patang_hawa_mein_kaise_udti_hai.mp4"
SLUG = "kite_fly"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Patang hawa mein kaise udti hai?",
     "पतंग हवा में कैसे उड़ती है?"),
    ("tease", "Iska jawaab uski dor mein chhupa hai! End mein quiz bhi hai!",
     "इसका जवाब उसकी डोर में छुपा है! एंड में क्विज भी है!"),
    ("lift", "Hawa tirchhi patang se takra kar neeche mudti hai, aur patang upar uthti hai!",
     "हवा तिरछी पतंग से टकरा कर नीचे मुड़ती है, और पतंग ऊपर उठती है!"),
    ("drag", "Hawa use peeche bhi kheenchti hai, par dor use thaame rakhti hai!",
     "हवा उसे पीछे भी खींचती है, पर डोर उसे थामे रखती है!"),
    ("twist", "Kya aap jaante ho? Dor hi patang ko upar rakhti hai! Dor toote toh patang gir jaati hai!",
     "क्या आप जानते हो? डोर ही पतंग को ऊपर रखती है! डोर टूटे तो पतंग गिर जाती है!"),
    ("tail", "Poonchh patang ko seedha rakhti hai, gol gol ghoomne nahi deti!",
     "पूंछ पतंग को सीधा रखती है, गोल गोल घूमने नहीं देती!"),
    ("nowind", "Hawa na ho toh patang nahi udti, tab daudna padta hai!",
     "हवा न हो तो पतंग नहीं उड़ती, तब दौड़ना पड़ता है!"),
    ("festival", "Makar Sankranti par aasmaan rang birangi patangon se bhar jaata hai!",
     "मकर संक्रांति पर आसमान रंग बिरंगी पतंगों से भर जाता है!"),
    ("safe", "Khule maidan mein badon ke saath udao, chhat, sadak aur taaron se door!",
     "खुले मैदान में बड़ों के साथ उड़ाओ, छत, सड़क और तारों से दूर!"),
    ("manja", "Kaanch ya nylon ka manja kabhi nahi, isse panchhi aur log ghayal hote hain!",
     "कांच या नायलॉन का मांझा कभी नहीं, इससे पंछी और लोग घायल होते हैं!"),
    ("home", "Udaane se pehle ribbon se dekho, hawa kis taraf beh rahi hai!",
     "उड़ाने से पहले रिबन से देखो, हवा किस तरफ बह रही है!"),
    ("quiz", "Quiz time! Bina hawa ke patang ud sakti hai?",
     "क्विज टाइम! बिना हवा के पतंग उड़ सकती है?"),
    ("answer", "Bilkul nahi! Patang ko hawa chahiye! Shaabaash!",
     "बिल्कुल नहीं! पतंग को हवा चाहिए! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"patang", "patangon", "hawa", "kaise", "udti", "jawaab", "dor", "quiz", "tirchhi", "neeche", "upar",
             "uthti", "peeche", "kheenchti", "thaame", "toote", "gir", "poonchh", "seedha", "gol", "daudna", "makar",
             "sankranti", "rang", "birangi", "khule", "maidan", "badon", "chhat", "sadak", "taaron", "door", "kaanch",
             "nylon", "manja", "kabhi", "nahi", "panchhi", "ghayal", "ribbon", "taraf", "bina", "bilkul", "chahiye",
             "shaabaash"}
ASSETS = {
    "aaron": ("File:Aaron Burden 2017-03-08 (Unsplash).jpg", "CC0", "Aaron Burden"),
    "chinese": ("File:Chinese Kite.jpg", "CC BY 3.0", "Tholly"),
    "tree": ("File:Entangled - Just like human wishes... - Flickr - Dr. Santulan Mahanta.jpg", "CC BY 2.0", "Santulan Mahanta"),
    "red": ("File:Cerf volant rouge1.JPG", "Public domain", "KoS"),
    "beach": ("File:Kite and exciting beach (Unsplash).jpg", "CC0", "Denin Williams"),
    "ktrain": ("File:Festival of kite flying. - panoramio (1).jpg", "CC BY 3.0", "pradeep kumar chatte…"),
    "ktrain2": ("File:Festival of kite flying. - panoramio (2).jpg", "CC BY 3.0", "pradeep kumar chatte…"),
    "runner": ("File:Aufsteigender Drache 01.jpg", "CC BY 3.0", "Huhu Uet"),
    "cables": ("File:India (Delhi) Chaos of cables (33871741001).jpg", "CC BY 2.0", "Güldem Üstün"),
    "spools": ("File:(26.05.2020) Apreensão de carreteis de linha de pipa com cerol (49939048747).jpg", "CC BY 2.0", "Prefeitura de Itapevi"),
    "socks": ("File:Wind socks.jpg", "CC0", "GMAX82"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 8: 11, 9: 21, 12: 3}   # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {8: 0.95, 11: 0.95}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "lift": 0.3, "drag": 0.25, "twist": 0.3, "tail": 0.25, "nowind": 0.25,
        "festival": 0.25, "safe": 0.25, "manja": 0.25, "home": 0.25, "quiz": 1.4, "answer": 0.25}


def music_hits(tl, kw):
    return [kw(tl, "lift", "upar"), kw(tl, "twist", "gir")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "kaise"))
    put(M.whoosh(0.12), kw(tl, "tease", "jawaab") - 0.3)
    put(M.pop(), kw(tl, "tease", "dor"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.12), kw(tl, "lift", "hawa"))                      # the wind arrives
    put(M.pop(0.14), kw(tl, "lift", "neeche"))
    put(M.ding(0.12), kw(tl, "lift", "upar"))
    put(M.whoosh(0.1), kw(tl, "drag", "peeche"))
    put(M.pop(), kw(tl, "drag", "dor"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "dor"))
    put(M.click(0.4), kw(tl, "twist", "toote"))                     # the string snaps
    put(M.boom(0.18), kw(tl, "twist", "gir"))
    put(M.pop(), kw(tl, "tail", "poonchh"))
    put(M.whoosh(0.1), kw(tl, "tail", "gol"))
    put(M.pop(), kw(tl, "nowind", "hawa"))
    put(M.whoosh(0.12), kw(tl, "nowind", "daudna"))
    put(M.ding(0.12), kw(tl, "festival", "rang"))
    put(M.pop(), kw(tl, "safe", "khule"))
    put(M.pop(0.14), kw(tl, "safe", "chhat"), pan=-0.2)
    put(M.pop(0.14), kw(tl, "safe", "taaron"), pan=0.2)
    put(M.boom(0.16), kw(tl, "manja", "kabhi"))
    put(M.pop(), kw(tl, "manja", "panchhi"))
    put(M.whoosh(0.1), kw(tl, "home", "ribbon"))
    put(M.pop(), kw(tl, "home", "taraf"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(2):
        put(M.pop(0.12), kw(tl, "quiz", "sakti") + 0.2 + i * 0.2, pan=-0.3 + 0.6 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
