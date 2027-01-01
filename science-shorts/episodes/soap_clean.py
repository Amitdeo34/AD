"""Short: "Sabun se haath saaf kaise hote hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- Dirt and germs stick in the thin, oily layer on our hands.
  UNSW Sydney / The Conversation, "Curious Kids: Why do we need soap?" (Mary-Louise McLaws, Professor of
  Epidemiology, 5 Feb 2019): germs "like to live in the invisible layer of oil on our hands"; soap "lifts up
  invisible oil that holds germs onto your hand".
- Water alone does not wash off oil: oil and water do not mix.
  The Conversation, "Why does soap clean things?" (Paul E. Richardson, Professor of Biochemistry, Coastal Carolina
  University; republished 29 Apr 2025): "just swishing your hands through water isn't going to get rid of
  water-fearing molecules such as oil or grease." CDC, "Handwashing Facts" (17 Apr 2024): "Using soap to wash hands
  is more effective than using water alone".
- A soap molecule has one end that likes water and one end that likes oil.
  University of Illinois Physics Van, "Soap!" (22 Oct 2007): "one end of the soap molecule can mix with water and the
  other end can mix with oil". Yale Medicine / Ferris Jabr, "Why soap works" (13 Mar 2020): the water-fearing tail
  "prefers to link up with oils and fats".
- When we rub, soap molecules wrap the oily dirt into tiny bundles, and the water carries them away.
  Richardson (above): "Soap molecules come together and surround the grime on your hands, forming what's known as a
  micelle structure." "This structure traps the dirt, and running water washes it all away." Physics Van (above):
  grease "gets trapped in the center of the soap micelles"; "you can rinse away the soapy-water, taking all of the
  trapped oil molecules with it." CDC (above): "the surfactants in soap lift soil and microbes from skin"; "people
  tend to scrub hands more thoroughly when using soap".
- Twist: scrub for at least 20 seconds; humming the "Happy Birthday" song twice is a timer.
  CDC, "About Handwashing" (16 Feb 2024): "Scrub your hands for at least 20 seconds. Need a timer? Hum the 'Happy
  Birthday' song from beginning to end twice." (Only the idea is used; no song words.)
- Scrub the backs of the hands, between the fingers and under the nails.
  CDC (above): "Lather the backs of your hands, between your fingers, and under your nails."
- Home activity (with a grown-up): sprinkle black pepper on a plate of water and touch the middle with a soapy
  finger: the pepper rushes to the edges (soap breaks the surface tension of the water). Then wash hands for 20
  seconds. SERC, Carleton College, and other school science demos describe this pepper-and-soap activity; soap is a
  surfactant that lowers the surface tension of the water.
- Breaking the oily coat of some germs (Richardson: soap and water "can disrupt the membrane") is kept out of the voice.

PHOTOS: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS and in soap_clean_credits.txt.
None of them is used in an earlier Short (the photos of soap_bubble are not reused). Plain soap bars only: no brand,
no logo, no packaging. Germs are drawn as simple shapes, never as monsters or with faces. The soap-molecule, oil-layer,
wrapping and pepper pictures are labelled drawings (DIAGRAM).
"""
TITLE = "Sabun se haath saaf kaise hote hain?"
OUT_NAME = "sabun_se_haath_saaf_kaise_hote_hain.mp4"
SLUG = "soap_clean"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Sabun se haath saaf kaise hote hain?",
     "साबुन से हाथ साफ कैसे होते हैं?"),
    ("tease", "Raaz hai sabun ke nanhe kanon mein! End mein quiz bhi hai!",
     "राज है साबुन के नन्हे कणों में! एंड में क्विज भी है!"),
    ("oil", "Gandagi aur keetanu, haath ki tel jaisi chikanai mein chipakte hain!",
     "गंदगी और कीटाणु, हाथ की तेल जैसी चिकनाई में चिपकते हैं!"),
    ("water", "Sirf paani se tel nahi dhulta, tel aur paani milte hi nahi!",
     "सिर्फ पानी से तेल नहीं धुलता, तेल और पानी मिलते ही नहीं!"),
    ("ends", "Sabun ke kan ka ek sira paani se dosti karta hai, doosra tel se!",
     "साबुन के कण का एक सिरा पानी से दोस्ती करता है, दूसरा तेल से!"),
    ("wrap", "Ragadne par kan gandagi ko potli mein lapet lete hain, paani use baha deta hai!",
     "रगड़ने पर कण गंदगी को पोटली में लपेट लेते हैं, पानी उसे बहा देता है!"),
    ("twist", "Kya aap jaante ho? Bees second ragdo, yaani Happy Birthday do baar gunguna lo!",
     "क्या आप जानते हो? बीस सेकंड रगड़ो, यानी हैप्पी बर्थडे दो बार गुनगुना लो!"),
    ("scrub", "Hatheli ke peeche, ungliyon ke beech, aur nakhoon ke neeche bhi ragdo!",
     "हथेली के पीछे, उंगलियों के बीच, और नाखून के नीचे भी रगड़ो!"),
    ("home", "Ghar par dekho! Badon ke saath, paani par kaali mirch chhidko, phir sabun lagi ungli dubao!",
     "घर पर देखो! बड़ों के साथ, पानी पर काली मिर्च छिड़को, फिर साबुन लगी उंगली डुबाओ!"),
    ("pepper", "Mirch jhat se kinaare bhaagegi! Phir haath achhe se dho lo!",
     "मिर्च झट से किनारे भागेगी! फिर हाथ अच्छे से धो लो!"),
    ("quiz", "Quiz time! Tel waali gandagi kisse jaati hai, sirf paani se, ya sabun se?",
     "क्विज टाइम! तेल वाली गंदगी किससे जाती है, सिर्फ पानी से, या साबुन से?"),
    ("answer", "Bilkul sahi, sabun se! Sabun tel ko lapet kar baha deta hai! Shaabaash!",
     "बिल्कुल सही, साबुन से! साबुन तेल को लपेट कर बहा देता है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'baar', 'badon', 'baha', 'bees', 'bhaagegi', 'bilkul', 'chikanai', 'dho', 'dosti', 'gandagi', 'ghar',
             'gunguna', 'kan', 'kanon', 'keetanu', 'kinaare', 'lapet', 'milte', 'mirch', 'nakhoon', 'nanhe',
             'paani', 'potli', 'quiz', 'raaz', 'ragdo', 'sabun', 'sahi', 'second', 'shaabaash', 'sira', 'tel',
             'ungli', 'ungliyon'}
ASSETS = {
    "hook": ("File:Washing hands (cropped).jpg", "Public domain", "Sgt. Grace L. Waladkewics, U.S. Marine Corps"),
    "foam": ("File:Foam Bubbles.jpg", "CC BY 2.0", "AdaptaLux"),
    "lather": ("File:Hands washing with soap at a sink in a bright bathroom.jpg", "CC BY 2.0", "Shixart1985"),
    "bar": ("File:Soap in blue dish.JPG", "Public domain", "TheLewisRepublic"),
    "bar2": ("File:Handmade soap.jpg", "CC BY 2.5", "Malene Thyssen"),
    "cubes": ("File:Sapone artigianale.jpg", "Public domain", "Simon.zfn"),
    "emul": ("File:Emulsione acqua olio.jpg", "CC BY 3.0", "Francesco Mulas"),
    "tap": ("File:Washing hand.jpg", "CC0", "Beendy234"),
    "pepper": ("File:Black Peppercorns (4422070187).jpg", "CC BY 2.0", "Ryan Snyder"),
    "modern": ("File:Hands are washed at a modern sink in a well-lit bathroom.jpg", "CC BY 2.0", "Shixart1985"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {11: 11}                  # line 11: seed 11 keeps "sabun se" (the default take dropped "se")
F5_SPEEDS = {}   # per-line speeds
HOLD = {'hook': 0.1, 'tease': 0.1, 'oil': 0.1, 'water': 0.1, 'ends': 0.1, 'wrap': 0.1, 'twist': 0.1, 'scrub': 0.1,
        'home': 0.1, 'pepper': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "wrap", "lapet"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "saaf"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "oil", "gandagi"))
    put(M.pop(0.12), kw(tl, "oil", "keetanu"))
    put(M.ding(0.12), kw(tl, "oil", "chikanai"))
    put(M.whoosh(0.1), kw(tl, "water", "paani"))
    put(M.boom(0.12), kw(tl, "water", "milte"))
    put(M.pop(), kw(tl, "ends", "sira"))
    put(M.pop(0.12), kw(tl, "ends", "dosti"))
    put(M.ding(0.12), kw(tl, "ends", "doosra"))
    put(M.whoosh(0.12), kw(tl, "wrap", "ragadne"))
    put(M.pop(0.12), kw(tl, "wrap", "potli"))
    put(M.ding(0.12), kw(tl, "wrap", "lapet"))
    put(M.whoosh(0.12), kw(tl, "wrap", "baha"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.boom(0.14), kw(tl, "twist", "bees"))
    put(M.pop(0.12), kw(tl, "twist", "happy"))
    put(M.ding(0.12), kw(tl, "twist", "baar"))
    put(M.pop(), kw(tl, "scrub", "hatheli"))
    put(M.pop(0.12), kw(tl, "scrub", "ungliyon"))
    put(M.pop(0.12), kw(tl, "scrub", "nakhoon"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.pop(0.12), kw(tl, "home", "mirch"))
    put(M.ding(0.12), kw(tl, "home", "ungli"))
    put(M.whoosh(0.14), kw(tl, "pepper", "jhat"))
    put(M.ding(0.12), kw(tl, "pepper", "haath"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "sirf"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "sabun"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
