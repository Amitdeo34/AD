"""Short: "Cheentiyan line mein kyun chalti hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used (kept simple; no numbers):
  - an ant that finds food marks its way back to the nest with a scent, a pheromone; other ants pick up
    the scent with their antennae, follow it, and lay more of it, so the trail gets stronger and they
    walk in a line (University of Colorado Boulder, CU Boulder Today, "CUriosity: Why and how do ants walk
    in a perfect line?", 6 May 2025: "When an ant finds a promising snack, it marks its path with
    pheromones as it heads back to the colony"; "Fellow ants follow the trail by picking up the scent
    using sensors often in their antennae"; "They also lay down more of the same scent along the way to
    strengthen the trail"; "That's why they march in a nearly perfect line")
  - a pheromone is a chemical signal; ants talk mainly with chemicals sensed by the antennae, and also by
    touch (Arizona State University, Ask A Biologist, "Ant Factoids": "Pheromone: a chemical signal used for
    communication"; "Ants communicate mainly using chemicals, which they sense with their antennae";
    "Ants can also use touch and vibration to communicate")
  - ants do not see very well, the scent trail is how they find the way (CU Boulder: "Generally, ants
    don't see very well compared to humans. Instead, the pheromone trails help them navigate without
    getting lost"). Said as "khushboo hi unka nakshaa hai"
  - wiping a strip of the trail with soapy water removes the scent (University of California Statewide
    IPM Program, Pest Notes: Ants, UC ANR Publication 7411, M.K. Rust and D.H. Choe: "Soapy water removes
    the ant's scent trail"). Home activity only with a grown-up, wiping the empty path, never the ants.
    What the ants then do (stop, look around, find the scent again) is the kid-level picture of that
  - some ants bite or sting, so do not touch them (ASU Ask A Biologist "Ant Factoids": "even tiny ants can
    deliver venom through their stings, resulting in burning, itching, and/or swelling"; UC IPM Pest
    Notes: "Ants can bite with their pincerlike jaws"; "A few ants sting, including native fire ants")
  - left out: different pheromones for good and poor food, the "death spiral", ant numbers

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Cheentiyan line mein kyun chalti hain?"
OUT_NAME = "cheentiyan_line_mein_kyun_chalti_hain.mp4"
SLUG = "ant_line"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Cheentiyan hamesha line mein kyun chalti hain?",
     "चींटियाँ हमेशा लाइन में क्यों चलती हैं?"),
    ("scout", "Khaana milte hi, cheenti ghar lautte hue raaste par ek khaas khushboo chhodti hai.",
     "खाना मिलते ही, चींटी घर लौटते हुए रास्ते पर एक खास खुशबू छोड़ती है।"),
    ("phero", "Is khushboo ko pheromone kehte hain!",
     "इस खुशबू को फेरोमोन कहते हैं!"),
    ("follow", "Baaki cheentiyan apne antennae se ye khushboo soonghti hain, aur usi raaste par chalti hain.",
     "बाकी चींटियाँ अपने एंटीना से ये खुशबू सूँघती हैं, और उसी रास्ते पर चलती हैं।"),
    ("strong", "Wo bhi khushboo chhodti jaati hain, toh raasta aur pakka ho jaata hai, aur ban jaati hai line!",
     "वो भी खुशबू छोड़ती जाती हैं, तो रास्ता और पक्का हो जाता है, और बन जाती है लाइन!"),
    ("twist", "Kya aap jaante ho? Cheentiyan hamari tarah achhe se dekh nahi paati, khushboo hi unka nakshaa hai!",
     "क्या आप जानते हो? चींटियाँ हमारी तरह अच्छे से देख नहीं पातीं, खुशबू ही उनका नक्शा है!"),
    ("touch", "Antennae se chhookar bhi, cheentiyan aapas mein baat karti hain!",
     "एंटीना से छूकर भी, चींटियाँ आपस में बात करती हैं!"),
    ("home", "Ghar par dekho! Kisi bade ke saath, saabun wale geele kapde se, line ke beech ka thoda raasta poncho.",
     "घर पर देखो! किसी बड़े के साथ, साबुन वाले गीले कपड़े से, लाइन के बीच का थोड़ा रास्ता पोंछो।"),
    ("quiz", "Quiz time! Ab cheentiyan wahan pahunchkar kya karengi?",
     "क्विज टाइम! अब चींटियाँ वहाँ पहुँचकर क्या करेंगी?"),
    ("answer", "Rukkar idhar udhar ghoomengi, aur khushboo wala raasta dhoondhengi!",
     "रुककर इधर उधर घूमेंगी, और खुशबू वाला रास्ता ढूँढेंगी!"),
    ("safe", "Cheentiyon ko haath mat lagana, kuch cheentiyan kaat leti hain!",
     "चींटियों को हाथ मत लगाना, कुछ चींटियाँ काट लेती हैं!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"cheentiyan", "cheenti", "line", "khaana", "ghar", "khushboo", "pheromone", "antennae", "soonghti",
             "pakka", "nakshaa", "dekh", "chhookar", "baat", "saabun", "geele", "poncho", "bade", "quiz",
             "ghoomengi", "dhoondhengi", "haath", "kaat", "like", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "walk": ("File:Ameisenstraße.jpg", "Public domain", "Head (German Wikipedia)"),
    "busy": ("File:Ants on sidewalk (28130242443).jpg", "CC0", "dankeck"),
    "candy": ("File:Ants on candy.jpg", "CC BY 2.0", "Justin Taylor"),
    "sand": ("File:Gambia02AbukoLaminLodge011 (5400620394).jpg", "CC BY 2.0", "tjabeljan"),
    "weaver": ("File:Green Tree Ant two times life size.JPG", "Public domain", "Lepidlizard"),
    "group": ("File:Weaver ants (Oecophylla smaragdina).jpg", "CC0", "David Mead"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 42, 1: 11, 6: 11, 7: 23}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"quiz": 1.6, "strong": 0.7}                  # extra seconds after a scene's last line (the quiz countdown)


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "phero", "pheromone"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(), kw(tl, "hook", "line"))
    put(M.pop(0.14), kw(tl, "hook", "kyun"), pan=0.3)                # the question
    put(M.pop(), kw(tl, "scout", "khaana"), pan=0.3)                 # the food
    put(M.whoosh(0.12), kw(tl, "scout", "ghar"))                     # the scout runs home
    put(M.scan(1.0, 0.05), kw(tl, "scout", "khushboo"))              # the scent trail draws on
    put(M.pop(), kw(tl, "phero", "khushboo"))
    put(M.boom(0.22), kw(tl, "phero", "pheromone"))                  # the word
    put(M.pop(), kw(tl, "follow", "antennae"), pan=-0.3)
    put(M.scan(0.8, 0.05), kw(tl, "follow", "soonghti"))             # scent into the antenna
    put(M.whoosh(0.12), kw(tl, "follow", "usi"))
    put(M.scan(1.2, 0.05), kw(tl, "strong", "khushboo"))             # the trail glows brighter
    put(M.ding(0.14), kw(tl, "strong", "line"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.click(0.5), kw(tl, "twist", "dekh"))                       # the crossed eye
    put(M.ding(0.14), kw(tl, "twist", "nakshaa"))
    put(M.pop(), kw(tl, "touch", "antennae"))
    put(M.ding(0.12), kw(tl, "touch", "baat"))
    put(M.pop(), kw(tl, "home", "bade"), pan=-0.3)
    put(M.whoosh(0.16), kw(tl, "home", "poncho"))                    # the cloth wipes
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "kya"))
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "rukkar"))
    put(M.scan(1.0, 0.05), kw(tl, "answer", "ghoomengi"))
    put(M.ding(0.14), kw(tl, "answer", "dhoondhengi"))
    put(M.click(0.5), kw(tl, "safe", "haath"))                       # the stop sign
    put(M.pop(), kw(tl, "safe", "kaat"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
