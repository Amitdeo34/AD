"""Short: "Nimbu khatta kyun lagta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- Lemon juice has a lot of citric acid; sour foods are high in acids.
  USC Dornsife, "New study shows how sour flavors are tasted" (USC Staff, 30 Sep 2019): "Fruits and vegetables that
  taste sour have a low pH, meaning they are high in acids, including citric acid for lemons".
- Taste buds on the tongue hold taste cells; some respond to sour; they send messages to the brain.
  NIH NIDCD, "Taste Disorders" (updated 31 Jul 2023): "taste cells, or gustatory cells, are clustered within the taste
  buds of the tongue and roof of the mouth"; "Taste cells have receptors that respond to one of at least five basic
  taste qualities: sweet, sour, bitter, salty, and umami"; "When the taste cells are stimulated, they send messages
  through three specialized taste nerves to the brain".
  USC Dornsife (above): the protein Otop1 is needed by "sour-taste receptor cells" to sense acids.
- Twist: raw mango and tamarind taste sour for the same reason: they have acids too.
  M. A. Hossain, M. M. Rana, Y. Kimura, H. A. Roslan, "Changes in Biochemical Characteristics and Activities of
  Ripening Associated Enzymes in Mango Fruit during the Storage at Different Temperatures", BioMed Research
  International 2014 (PMC4129145): "Titratable acidity ... were higher at unripe state"; "Citric acid and malic acid are
  the main organic acids" in mango. Purdue University NewCROP, J. Morton, "Tamarind", Fruits of Warm Climates (1987):
  the pulp is acidulous and rich in tartaric acid.
- Lemons and other citrus fruits also have vitamin C.
  MedlinePlus, "Vitamin C" (Medical Encyclopedia, reviewed 21 Jan 2025): "Citrus fruits and juices" are among the fruits
  with the highest vitamin C. (The lemon is a citrus fruit, Citrus limon.)
- Home activity (with a grown-up): taste one tiny drop of lemon juice, then a drop of sweet nimbu paani; sugar masks
  the sourness. "Taste Interactions between Sweetness of Sucrose and Sourness of Citric and Tartaric Acid among Chinese
  and Danish Consumers", Foods 2020 (PMC7600934): sucrose suppresses the sourness of citric and tartaric acid.
  Safety line: keep lemon away from the eyes, and rinse the mouth with water afterwards.
- Left out: that sourness warns of unripe or spoiled food, and "the mouth waters" (not confirmed in a reliable source
  for kids), and any numbers (pH, amounts of acid).

PHOTOS: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS and in lemon_sour_credits.txt.
None of them is used in an earlier Short (the photos of tongue_taste, chilli_hot, onion and apple_brown are not reused).
No children's faces, no brands, no lab acids. The tongue, taste bud and sour cell pictures are labelled drawings (DIAGRAM).
"""
TITLE = "Nimbu khatta kyun lagta hai?"
OUT_NAME = "nimbu_khatta_kyun_lagta_hai.mp4"
SLUG = "lemon_sour"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Nimbu khatta kyun lagta hai?",
     "नींबू खट्टा क्यों लगता है?"),
    ("tease", "Raaz hai nimbu ke ras mein! End mein quiz bhi hai!",
     "राज है नींबू के रस में! एंड में क्विज भी है!"),
    ("acid", "Nimbu ke ras mein bahut saara citric acid hota hai!",
     "नींबू के रस में बहुत सारा सिट्रिक एसिड होता है!"),
    ("cells", "Jeebh ke taste buds mein, kuch khaas cells khatta swaad pehchaante hain!",
     "जीभ के टेस्ट बड्स में, कुछ खास सेल्स खट्टा स्वाद पहचानते हैं!"),
    ("sense", "Yeh cells acid ko pakadte hi dimaag ko bataate hain, khatta!",
     "ये सेल्स एसिड को पकड़ते ही दिमाग को बताते हैं, खट्टा!"),
    ("twist", "Kya aap jaante ho? Kachcha aam aur imli bhi isi liye khatte lagte hain, unmein bhi acid hota hai!",
     "क्या आप जानते हो? कच्चा आम और इमली भी इसी लिए खट्टे लगते हैं, उनमें भी एसिड होता है!"),
    ("vitc", "Nimbu jaise khatte phalon mein vitamin C bhi hota hai!",
     "नींबू जैसे खट्टे फलों में विटामिन सी भी होता है!"),
    ("home", "Ghar par dekho! Badon ke saath, nimbu ke ras ki ek nanhi boond chakho!",
     "घर पर देखो! बड़ों के साथ, नींबू के रस की एक नन्ही बूंद चखो!"),
    ("sugar", "Cheeni waale nimbu paani ki boond bhi chakho, cheeni khattapan chhupa deti hai!",
     "चीनी वाले नींबू पानी की बूंद भी चखो, चीनी खट्टापन छुपा देती है!"),
    ("safe", "Nimbu aankhon se door rakho, aur baad mein paani se kulla karo!",
     "नींबू आंखों से दूर रखो, और बाद में पानी से कुल्ला करो!"),
    ("quiz", "Quiz time! Nimbu khatta kyun lagta hai, usmein acid hai, ya cheeni?",
     "क्विज टाइम! नींबू खट्टा क्यों लगता है, उसमें एसिड है, या चीनी?"),
    ("answer", "Bilkul sahi, usmein acid hai! Acid ka swaad hi khatta hota hai! Shaabaash!",
     "बिल्कुल सही, उसमें एसिड है! एसिड का स्वाद ही खट्टा होता है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'khatta', 'raaz', 'quiz', 'citric', 'acid', 'taste', 'buds', 'khaas', 'cells', 'dimaag', 'kachcha',
             'imli', 'vitamin', 'badon', 'nanhi', 'boond', 'cheeni', 'aankhon', 'door', 'kulla', 'bilkul', 'shaabaash'}
ASSETS = {
    "pile": ("File:Citrons de Menton (close-up).jpg", "Public domain", "Tangopaso"),
    "split": ("File:Lemon-Whole-Split.jpg", "Public domain", "Evan-Amos"),
    "lemon": ("File:Lemon (36488721514).jpg", "CC BY 2.0", "Theo Crazzolara"),
    "drink": ("File:Shakanjbeen.JPG", "Public domain", "Miansari66"),
    "spoon": ("File:A slice of lemon on a mixing spoon. Smaller wooden spoon and three lemons in a blurry background.jpg",
              "CC BY 2.0", "Shixart1985"),
    "mango": ("File:Green Mangoes (Mangifera indica).jpg", "CC0", "Apurv013"),
    "imli": ("File:Tamarind fruktbaljor.JPG", "Public domain", "David Veisland"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {}
F5_SPEEDS = {}   # per-line speeds
HOLD = {'hook': 0.1, 'tease': 0.1, 'acid': 0.1, 'cells': 0.1, 'sense': 0.1, 'twist': 0.1, 'vitc': 0.1, 'home': 0.1, 'sugar': 0.1, 'safe': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "acid", "citric"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "khatta"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "acid", "nimbu"))
    put(M.boom(0.12), kw(tl, "acid", "citric"))
    put(M.whoosh(0.1), kw(tl, "cells", "jeebh"))
    put(M.pop(0.12), kw(tl, "cells", "khaas"))
    put(M.ding(0.12), kw(tl, "cells", "pehchaante"))
    put(M.pop(), kw(tl, "sense", "pakadte"))
    put(M.whoosh(0.1), kw(tl, "sense", "dimaag"))
    put(M.ding(0.14), kw(tl, "sense", "khatta"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.12), kw(tl, "twist", "kachcha"))
    put(M.pop(0.12), kw(tl, "twist", "imli"))
    put(M.ding(0.12), kw(tl, "twist", "unmein"))
    put(M.pop(), kw(tl, "vitc", "vitamin"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.ding(0.1), kw(tl, "home", "boond"))
    put(M.pop(), kw(tl, "sugar", "cheeni"))
    put(M.ding(0.12), kw(tl, "sugar", "chhupa"))
    put(M.pop(), kw(tl, "safe", "aankhon"))
    put(M.pop(0.12), kw(tl, "safe", "kulla"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "usmein"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "cheeni"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
