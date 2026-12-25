"""Short: "Kangaroo ka bachcha thaili mein kyun rehta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - joey: "A baby wallaby or kangaroo is called a joey" (CSIRO, Australia Telescope National Facility, daily picture
    "ATCA joey", 12 July 2022)
  - newborn: "Newborn joeys are highly underdeveloped - hairless and blind" (CSIRO, same page); the red kangaroo's baby
    "at birth is the size of a jellybean" (Australian Museum, "Red Kangaroo"); "Weight at birth: 1 g" (San Diego Zoo
    Wildlife Alliance Library, Red Kangaroo fact sheet, Reproduction); red kangaroo joeys average "2.5 centimeters
    long and 0.75 grams" (Animal Diversity Web, University of Michigan); the eastern grey's newborn "weighs less than
    one gram" (Australian Museum, "Eastern Grey Kangaroo")
  - twist, rajma: a dried rajma (kidney bean) is also about 1.5-2 cm long and well under a gram, so "lagbhag ek rajma
    ke daane jitna" matches the museum's jellybean comparison
  - to the pouch: "The infant immediately climbs into its mother's pouch" (Australian Museum, Red Kangaroo); "It climbs
    unaided into the pouch and shortly afterwards attaches to one of the four teats" (Australian Museum, Eastern Grey);
    "Newborn travels up mother's belly and fastens to a teat in about 3 minutes" (SDZWA fact sheet)
  - grows in the pouch: "The young kangaroo is raised in the pouch until it can survive outside" (Australian Museum,
    Eastern Grey)
  - about 6 months: "By 190 days and 2 kg (4.4 lb) weight, young is furred and can exit pouch for short periods"
    (SDZWA fact sheet); joeys "remain there for around six months. At that age, joeys will leave the pouch for short
    periods and return to feed" (CSIRO); the red kangaroo joey "will permanently leave the pouch at around 235 days old,
    but will continue to suckle until it reaches 12 months of age" (Australian Museum)
  - marsupial: the red kangaroo "is the largest living marsupial in the world" (Australian Museum, "Red Kangaroo");
    "The pouch is designed to protect the offspring while they suckle on the nipples" (Australian Museum, "What is a
    marsupial?"); the name comes from the Latin word for pouch (CSIRO, "Quick facts: marsupials", 2017) ->
    "marsupial, yaani thaili waala jaanwar" (said of the kangaroo only: not every marsupial has a full pouch)
  - ghar par karke dekho: hold one rajma bean on your palm and imagine a baby that small
  - left out: "pink" (not in the sources checked), the exact day counts

Photos (Wikimedia Commons, licences checked through the Commons API; see kangaroo_pouch_credits.txt):
mother kangaroos with a joey looking out of the pouch, a 50-day-old joey inside the pouch (black and white, CSIRO),
rajma beans. No birth close-ups, nothing graphic, no people.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Kangaroo ka bachcha thaili mein kyun rehta hai?"
OUT_NAME = "kangaroo_ka_bachcha_thaili_mein_kyun_rehta_hai.mp4"
SLUG = "kangaroo_pouch"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Kangaroo ka bachcha thaili mein kyun rehta hai?",
     "कंगारू का बच्चा थैली में क्यों रहता है?"),
    ("tease", "Jawaab ek nanhi si baat mein hai! End mein quiz bhi hai!",
     "जवाब एक नन्ही सी बात में है! एंड में क्विज भी है!"),
    ("tiny", "Kangaroo ke bachche ko joey kehte hain! Naya joey bina baal ka hota hai, aur dekh nahi paata!",
     "कंगारू के बच्चे को जोई कहते हैं! नया जोई बिना बाल का होता है, और देख नहीं पाता!"),
    ("crawl", "Nanha joey khud reng kar maa ki thaili mein chadh jaata hai!",
     "नन्हा जोई खुद रेंगकर मां की थैली में चढ़ जाता है!"),
    ("milk", "Thaili mein wo maa ka doodh peeta hai, aur surakshit rehkar bada hota hai!",
     "थैली में वो मां का दूध पीता है, और सुरक्षित रहकर बड़ा होता है!"),
    ("peek", "Joey lagbhag 6 mahine baad, pehli baar thaili se bahar nikalta hai!",
     "जोई लगभग छह महीने बाद, पहली बार थैली से बाहर निकलता है!"),
    ("back", "Agle kuch mahine, wo doodh peene waapas thaili mein aata rehta hai!",
     "अगले कुछ महीने, वो दूध पीने वापस थैली में आता रहता है!"),
    ("pouch", "Kangaroo ek marsupial hai, yaani thaili waala jaanwar!",
     "कंगारू एक मार्सुपियल है, यानी थैली वाला जानवर!"),
    ("twist", "Kya aap jaante ho? Naya kangaroo bachcha lagbhag ek rajma ke daane jitna chhota hota hai!",
     "क्या आप जानते हो? नया कंगारू बच्चा लगभग एक राजमा के दाने जितना छोटा होता है!"),
    ("home", "Ghar par karke dekho! Hatheli par ek rajma rakho, aur socho, itna nanha bachcha!",
     "घर पर करके देखो! हथेली पर एक राजमा रखो, और सोचो, इतना नन्हा बच्चा!"),
    ("quiz", "Quiz time! Kangaroo ke bachche ko kya kehte hain?",
     "क्विज टाइम! कंगारू के बच्चे को क्या कहते हैं?"),
    ("answer", "Sahi jawaab, joey! Kangaroo ka nanha joey!",
     "सही जवाब, जोई! कंगारू का नन्हा जोई!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"kangaroo", "bachcha", "bachche", "thaili", "kyun", "rehta", "jawaab", "nanhi", "quiz", "joey", "baal",
             "dekh", "nahi", "nanha", "reng", "maa", "doodh", "surakshit", "bada", "6", "mahine", "bahar", "waapas",
             "marsupial", "naya", "rajma", "daane", "chhota", "hatheli", "socho"}
ASSETS = {
    "mom": ("File:Kangaroo joey.jpg", "CC0", "825545"),
    "peek": ("File:Joey in pouch (4782815184).jpg", "CC BY 2.0", "brittgow"),
    "grey": ("File:Grey kangaroo with Joey.jpg", "CC BY 2.0", "nh53"),
    "stand": ("File:Kangaroo and joey06.jpg", "CC BY 2.0", "jenny-bee"),
    "tiny": ("File:CSIRO ScienceImage 2059 A Fiftydayold Kangaroo in Pouch.jpg", "CC BY 3.0", "Ederic Slater, CSIRO"),
    "beans": ("File:Red Beans Photographed by Trisorn Triboon.jpg", "CC BY 3.0", "Tris T7"),
    "beans2": ("File:Red Kidney Beans (49684142646).jpg", "CC BY 2.0", "Ajay Suresh"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {5: 3, 7: 11, 9: 3}        # per-line seeds, chosen by speech-recognition checks (5: "joey lagbhag ... thaili"; 7: "kangaroo ... marsupial"; 9: "ghar par karke dekho", with speed 0.9)
F5_SPEEDS = {9: 0.9, 11: 0.9}         # per-line speeds (at 1.05 these lines lost their first words: "ghar par", "sahi jawaab")
HOLD = {"hook": 0.3, "tiny": 0.3, "crawl": 0.3, "milk": 0.3, "peek": 0.3, "back": 0.3, "pouch": 0.3,
        "twist": 0.4, "home": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "tease", "nanhi"), kw(tl, "twist", "rajma")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.scan(0.5, 0.05), kw(tl, "hook", "bachcha"))                # reticle on the joey
    put(M.boom(0.18), kw(tl, "hook", "kyun"))                        # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "nanhi") - 0.1)              # reveal
    put(M.ding(0.1), kw(tl, "tease", "quiz"))
    put(M.ding(0.12), kw(tl, "tiny", "joey"))
    put(M.whoosh(0.12), kw(tl, "tiny", "naya"))
    put(M.pop(), kw(tl, "tiny", "baal"))
    put(M.pop(), kw(tl, "tiny", "dekh"))
    put(M.pop(), kw(tl, "crawl", "khud"))
    put(M.scan(0.6, 0.05), kw(tl, "crawl", "reng"))                  # the climb
    put(M.ding(0.12), kw(tl, "crawl", "thaili"))
    put(M.pop(), kw(tl, "milk", "doodh"))
    put(M.pop(), kw(tl, "milk", "surakshit"))
    put(M.ding(0.1), kw(tl, "milk", "bada"))
    for i in range(7):                                               # month counter 0..6
        put(M.click(0.18), kw(tl, "peek", "lagbhag") + i * 0.18)
    put(M.boom(0.15), kw(tl, "peek", "pehli"))
    put(M.pop(), kw(tl, "back", "agle"))
    put(M.whoosh(0.1), kw(tl, "back", "waapas"))
    put(M.ding(0.12), kw(tl, "pouch", "marsupial"))
    put(M.scan(0.5, 0.05), kw(tl, "pouch", "thaili"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "naya"))
    put(M.boom(0.2), kw(tl, "twist", "rajma"))
    put(M.pop(), kw(tl, "home", "hatheli"))
    put(M.pop(), kw(tl, "home", "socho"))
    put(M.ding(0.1), kw(tl, "home", "itna"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "kehte"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "kehte") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on the wrong card
    put(M.whoosh(0.12), kw(tl, "answer", "nanha"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
