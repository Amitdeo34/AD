"""Short: "Haathi ki soond mein kitni maanspeshiyan?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- The trunk is the elephant's nose and upper lip joined together. Smithsonian's National Zoo and Conservation Biology
  Institute, "Asian elephant" (nationalzoo.si.edu/animals/asian-elephant): "The trunk is a fusion of the nose and
  upper lip."
- The trunk has no bones: Smithsonian, "Asian elephant": "It contains no bones, but is composed of muscles, blood and
  lymph vessels, nerves ..." (cartilage only at the base, between the nostrils).
- Muscles: tens of thousands of small muscle bundles. Longren, Eigen et al. (Humboldt-Universitaet zu Berlin /
  Leibniz-IZW), "Dense reconstruction of elephant trunk musculature", Current Biology, 26 Sep 2023
  (doi:10.1016/j.cub.2023.09.007): micro-CT of an Asian elephant calf's trunk; an estimated 90,000 muscle fascicles in
  the full trunk. Confirmed in the Current Biology dispatch by Olson, Zhang, O'Connor and Kleinfeld, "Elephant trunks:
  Strength and dexterity from mini-fascicles", Current Biology 33 (20 Nov 2023), doi:10.1016/j.cub.2023.10.012
  ("an astounding 90,000 for the full trunk"). Counts differ with the counting method (the Smithsonian page says about
  150,000 "muscle units and tendons"), so the voice says "lagbhag nabbe hazaar chhote guchchhe" (about ninety thousand
  small bundles) and the screen names the 2023 study.
- The trunk is used to breathe and smell, to pick up food, to lift heavy objects and to touch other elephants:
  Smithsonian, "Asian elephant" (uses: feeding, smelling, touching, lifting, pushing, sound production and
  communication; "can lift heavy objects with ease"; elephants identify each other by touch and smell).
- Asian elephants have one small finger-like tip on the trunk that helps them pick up small things: Smithsonian, "Asian
  elephant"; the Current Biology dispatch also describes the Asian trunk tip's "finger".
- Drinking: "Elephants use their trunks to take up water and squirt it into their mouths." Smithsonian, "Asian
  elephant". So the trunk is not a straw: water is drawn into the trunk, then squirted into the mouth.
- Safety: watch elephants only with a grown-up, from a safe distance, at a zoo or sanctuary; never touch or feed them.
- The muscle-bundle drawing, the nose and lip labels and the water path are DIAGRAMS, not photos.
- Not claimed: an exact muscle number (the voice says "lagbhag"), how much water a trunk holds, or how heavy a load
  it can lift.

Photos: Wikimedia Commons (CC BY 2.0 / 3.0 / 4.0), each licence checked: wild elephants in Sri Lanka and Kerala, two
elephants at a rescue park in Thailand, and elephants in Thailand and India shown with no riders, chains or saddles
(no rides, circus or street elephants); full credits in episodes/elephant_trunk_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Haathi ki soond mein kitni maanspeshiyan?"
OUT_NAME = "haathi_ki_soond_mein_kitni_maanspeshiyan.mp4"
SLUG = "elephant_trunk"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Haathi ki soond mein kitni maanspeshiyan hoti hain?",
     "हाथी की सूंड में कितनी मांसपेशियां होती हैं?"),
    ("tease", "Jawaab sun kar chaunk jaoge! End mein quiz bhi hai!",
     "जवाब सुन कर चौंक जाओगे! एंड में क्विज भी है!"),
    ("nose", "Soond asal mein haathi ki naak aur upar wala honth hai, dono jude hue!",
     "सूंड असल में हाथी की नाक और ऊपर वाला होंठ है, दोनों जुड़े हुए!"),
    ("muscle", "Ismein maanspeshiyon ke lagbhag nabbe hazaar chhote guchchhe hain!",
     "इसमें मांसपेशियों के लगभग नब्बे हजार छोटे गुच्छे हैं!"),
    ("bone", "Haddi ek bhi nahi, isliye soond har taraf mud jaati hai!",
     "हड्डी एक भी नहीं, इसलिए सूंड हर तरफ मुड़ जाती है!"),
    ("smell", "Isi soond se haathi saans leta hai aur soonghta hai!",
     "इसी सूंड से हाथी सांस लेता है और सूंघता है!"),
    ("finger", "Soond ki nok par ek chhoti si ungli hai, jo ek tinka bhi utha leti hai!",
     "सूंड की नोक पर एक छोटी सी उंगली है, जो एक तिनका भी उठा लेती है!"),
    ("lift", "Bhaari daaliyan bhi yahi soond utha leti hai!",
     "भारी डालियां भी यही सूंड उठा लेती है!"),
    ("twist", "Kya aap jaante ho? Haathi soond se paani peeta nahi, soond mein bhar kar munh mein daalta hai!",
     "क्या आप जानते हो? हाथी सूंड से पानी पीता नहीं, सूंड में भर कर मुंह में डालता है!"),
    ("greet", "Soond se haathi doston ko chhoo kar hello kehta hai!",
     "सूंड से हाथी दोस्तों को छू कर हेलो कहता है!"),
    ("home", "Badon ke saath, door se dekho! Haathi ko kabhi chhoona ya khilaana mat!",
     "बड़ों के साथ, दूर से देखो! हाथी को कभी छूना या खिलाना मत!"),
    ("quiz", "Quiz time! Haathi ki soond mein kitni haddiyan hoti hain?",
     "क्विज टाइम! हाथी की सूंड में कितनी हड्डियां होती हैं?"),
    ("answer", "Bilkul sahi, ek bhi nahi! Shaabaash!",
     "बिल्कुल सही, एक भी नहीं! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"haathi", "soond", "maanspeshiyan", "kitni", "jawaab", "chaunk", "quiz", "naak", "honth", "jude",
             "maanspeshiyon", "lagbhag", "nabbe", "hazaar", "guchchhe", "haddi", "nahi", "mud", "saans",
             "soonghta", "nok", "ungli", "tinka", "bhaari", "daaliyan", "paani", "peeta", "munh", "doston",
             "hello", "badon", "door", "mat", "haddiyan", "sahi", "shaabaash"}
ASSETS = {
    "yala": ("File:Sri Lanka Elephant (16721704105).jpg", "CC BY 2.0", "Peyman Zehtab Fard"),
    "herd": ("File:Asian Elephants (16942004431).jpg", "CC BY 2.0", "Rison Thumboor"),
    "side": ("File:Grazing (7568147286).jpg", "CC BY 2.0", "shankar s."),
    "front": ("File:Elephant in Thailand.jpg", "CC BY 2.0", "R. M. Calamar"),
    "dust": ("File:Asian Elephant Dust Bathing.jpg", "CC BY 4.0", "Alexander Klink"),
    "grass": ("File:Elephant d'Asie (Elephant nature park, Thaïlande).jpg", "CC BY 4.0", "Chirstelle EL JAMALI"),
    "branch": ("File:Elephant - Chiang-Mai, Thailand (49418887446).jpg", "CC BY 2.0", "Nina R"),
    "river": ("File:Słoń indyjski w rzece.JPG", "CC BY 3.0", "Andrzej Kosiński"),
    "friends": ("File:Elephants in Kaudulla Wewa (43827022524).jpg", "CC BY 2.0", "David Stanley"),
    "family": ("File:Rodzina słoni4.jpg", "CC BY 4.0", "ZiemowitJ"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 11, 2: 11, 4: 11, 5: 11, 7: 11, 10: 3, 11: 3}   # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {0: 0.95, 12: 0.9}                 # per-line speeds (a short line at 1.05 drops its opening words)
HOLD = {"hook": 0.1, "tease": 0.1, "nose": 0.25, "muscle": 0.3, "bone": 0.25, "smell": 0.2, "finger": 0.25,
        "lift": 0.2, "twist": 0.25, "greet": 0.2, "home": 0.25, "quiz": 1.4, "answer": 0.25}


def music_hits(tl, kw):
    return [kw(tl, "muscle", "nabbe"), kw(tl, "twist", "munh")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "kitni"))
    put(M.whoosh(0.12), kw(tl, "tease", "jawaab") - 0.3)
    put(M.pop(), kw(tl, "tease", "chaunk"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "nose", "naak"), pan=-0.2)
    put(M.pop(), kw(tl, "nose", "honth"), pan=0.2)
    put(M.ding(0.12), kw(tl, "nose", "jude"))
    put(M.whoosh(0.12), kw(tl, "muscle", "maanspeshiyon"))
    put(M.boom(0.18), kw(tl, "muscle", "nabbe"))
    put(M.pop(), kw(tl, "bone", "haddi"))
    put(M.whoosh(0.14), kw(tl, "bone", "mud"))                       # the trunk bends
    put(M.whoosh(0.1), kw(tl, "smell", "saans"))
    put(M.pop(), kw(tl, "smell", "soonghta"))
    put(M.pop(), kw(tl, "finger", "ungli"))
    put(M.ding(0.12), kw(tl, "finger", "tinka"))
    put(M.boom(0.16), kw(tl, "lift", "bhaari"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "jaante"))
    put(M.whoosh(0.12), kw(tl, "twist", "bhar"))                    # water up the trunk
    put(M.ding(0.12), kw(tl, "twist", "munh"))
    put(M.pop(), kw(tl, "greet", "doston"))
    put(M.ding(0.12), kw(tl, "greet", "hello"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.whoosh(0.12), kw(tl, "home", "mat"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(3):
        put(M.pop(0.12), kw(tl, "quiz", "haddiyan") + 0.15 + i * 0.15, pan=-0.3 + 0.3 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "nahi") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
