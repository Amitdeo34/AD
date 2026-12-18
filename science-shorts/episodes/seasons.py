"""Long video (16:9): "Garmi aur sardi kyun aati hai?" — why we have seasons, for kids 5-10 and their parents.

FORMAT = "long" (1920x1080, 30 fps, scene templates from engine/long.js), built like episodes/water_cycle.py.
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari, numbers written as words).
Most scenes are data in SCENES below; the diagrams (S.hook, S.myth, S.orbit, S.tilt, S.year, S.torch, S.sunangle,
S.days, S.flip, S.imd, S.monsoon, S.equator, S.poles) are drawn by hand in episodes/seasons.js.

Facts used (checked Dec 2026; kept simple, few numbers, "lagbhag" where rounded):
  - Earth is closest to the Sun (perihelion) in January and farthest (aphelion) in July; the difference is small
    compared with the whole distance; in the Northern Hemisphere it is winter when Earth is closest; seasons come
    from the tilt of Earth's axis, not from the distance (NASA Space Place, "What Causes the Seasons?");
    perihelion is around 4 January and "seasonal weather patterns are mostly caused by the 23.5-degree tilt"
    (NASA StarChild, "When is Earth closest to the Sun?")
  - Earth's axis is tilted about 23.4-23.5 degrees to the plane of its orbit; it takes about 365 days to go once
    round the Sun; the tilt causes the yearly cycle of seasons (NASA Science, "Earth: Facts"; National Geographic
    Education, "The Reason for the Seasons": "approximately 23.5 degree tilt"). Said as "lagbhag saadhe teis degree".
  - the hemisphere tilted toward the Sun gets more direct sunlight and is warmer; slanted sunlight spreads the same
    energy over a larger area, so it warms less; a torch (flashlight) and a globe model this (National Geographic
    Education, "The Reason for the Seasons"; NASA My NASA Data lesson "Seasonal Science: Building Claims from
    Evidence"; NASA Space Place)
  - in June the Northern Hemisphere is tilted toward the Sun and gets more hours of daylight; in December fewer;
    the June solstice (20 or 21 June) has the most daylight of the year in the Northern Hemisphere (National
    Geographic Education, "Season"). Said as "lagbhag ikkees June".
  - the hemispheres have opposite seasons (NASA Space Place); in Australia winter begins in June (National
    Geographic Education, "Season"); Christmas in Australia falls in summer and many people spend it at the beach
    (Western Australian Museum, "What does Christmas mean to you?")
  - India Meteorological Department seasons: winter (January-February), pre-monsoon (March-May), southwest
    monsoon (June-September), post-monsoon (October-December); the normal date of monsoon onset over Kerala is
    1 June, and it normally covers the whole country by 8 July (IMD, "Statement on Climate of India during
    2025", press release, 1 January 2026)
  - monsoon: land heats up faster than water; warm air over the land rises and makes low pressure that draws in
    moist air from the Indian Ocean, which brings the rain (Met Office, "Met Office explains: What are monsoons?";
    UCAR Center for Science Education, "Monsoons")
  - places near the Equator have little seasonal variation and about the same daylight and darkness all year;
    far north (Utqiagvik/Barrow, Alaska) it stays light all day from mid-May to early August and is dark from
    mid-November to January (National Geographic Education, "Season"). Said as "mahino tak".
"""

TITLE = "Garmi aur sardi kyun aati hai?"
OUT_NAME = "garmi_sardi_kyun_aati_hai.mp4"
SLUG = "seasons"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "May mein itni garmi, aur January mein itni sardi! Aisa kyun hota hai?",
     "मई में इतनी गर्मी, और जनवरी में इतनी सर्दी! ऐसा क्यों होता है?"),
    ("hook", "Suraj toh roz wahi hai. Phir mausam kyun badalta hai?",
     "सूरज तो रोज़ वही है। फिर मौसम क्यों बदलता है?"),
    ("title", "Chalo, aaj pata lagaate hain: garmi aur sardi kyun aati hai!",
     "चलो, आज पता लगाते हैं, गर्मी और सर्दी क्यों आती है!"),
    # ---- chapter 1: the distance myth
    ("ch1", "Pehla raaz: Suraj se doori ka sach!",
     "पहला राज़, सूरज से दूरी का सच!"),
    ("myth", "Bahut log sochte hain, ki garmi mein Prithvi Suraj ke paas aa jaati hai, aur sardi mein door chali jaati hai.",
     "बहुत लोग सोचते हैं, कि गर्मी में पृथ्वी सूरज के पास आ जाती है, और सर्दी में दूर चली जाती है।"),
    ("orbit", "Lekin ye sach nahi hai! Prithvi Suraj ke sabse paas, January ki shuruaat mein hoti hai, jab Bharat mein sardi hoti hai!",
     "लेकिन ये सच नहीं है! पृथ्वी सूरज के सबसे पास, जनवरी की शुरुआत में होती है, जब भारत में सर्दी होती है!"),
    ("orbit", "July mein, Prithvi Suraj se sabse door hoti hai. Par tab hamare yahan sardi nahi hoti!",
     "जुलाई में, पृथ्वी सूरज से सबसे दूर होती है। पर तब हमारे यहाँ सर्दी नहीं होती!"),
    ("orbit", "Waise ye doori ka farak bahut chhota hai. Prithvi ka raasta lagbhag gol hai.",
     "वैसे ये दूरी का फ़र्क़ बहुत छोटा है। पृथ्वी का रास्ता लगभग गोल है।"),
    ("orbit", "Matlab mausam, Suraj se doori ki wajah se nahi badalta. Toh phir kyun?",
     "मतलब मौसम, सूरज से दूरी की वजह से नहीं बदलता। तो फिर क्यों?"),
    # ---- chapter 2: the tilt
    ("ch2", "Doosra raaz: Prithvi jhuki hui hai!",
     "दूसरा राज़, पृथ्वी झुकी हुई है!"),
    ("tilt", "Prithvi lattu ki tarah ghoomti hai. Socho, uske beech se ek seedhi line jaati hai, North Pole se South Pole tak.",
     "पृथ्वी लट्टू की तरह घूमती है। सोचो, उसके बीच से एक सीधी लाइन जाती है, नॉर्थ पोल से साउथ पोल तक।"),
    ("tilt", "Is line ko kehte hain dhuri, yaani axis.",
     "इस लाइन को कहते हैं धुरी, यानी ऐक्सिस।"),
    ("tilt", "Lekin dhuri, seedhi khadi nahi hai. Ye lagbhag saadhe teis degree jhuki hui hai!",
     "लेकिन धुरी, सीधी खड़ी नहीं है। ये लगभग साढ़े तेईस डिग्री झुकी हुई है!"),
    ("year", "Prithvi ek saal mein, Suraj ka ek poora chakkar lagaati hai.",
     "पृथ्वी एक साल में, सूरज का एक पूरा चक्कर लगाती है।"),
    ("year", "Poore safar mein, uska jhukaav hamesha ek hi taraf rehta hai.",
     "पूरे सफ़र में, उसका झुकाव हमेशा एक ही तरफ़ रहता है।"),
    ("year", "June ke aas paas, Prithvi ka upar wala hissa, jahan Bharat hai, Suraj ki taraf jhuka hota hai. Tab hamare yahan garmiyaan hoti hain!",
     "जून के आस पास, पृथ्वी का ऊपर वाला हिस्सा, जहाँ भारत है, सूरज की तरफ़ झुका होता है। तब हमारे यहाँ गर्मियाँ होती हैं!"),
    ("year", "December ke aas paas, wahi hissa Suraj se door jhuka hota hai. Tab hamare yahan sardi hoti hai!",
     "दिसंबर के आस पास, वही हिस्सा सूरज से दूर झुका होता है। तब हमारे यहाँ सर्दी होती है!"),
    # ---- chapter 3: direct and slanted sunlight, long and short days
    ("ch3", "Teesra raaz: seedhi dhoop aur tirchhi dhoop!",
     "तीसरा राज़, सीधी धूप और तिरछी धूप!"),
    ("torch", "Ghar par ek torch lo, aur use kaagaz par bilkul seedha chamkao. Roshni ka ek chhota, chamakdaar gola banega!",
     "घर पर एक टॉर्च लो, और उसे कागज़ पर बिल्कुल सीधा चमकाओ। रोशनी का एक छोटा, चमकदार गोला बनेगा!"),
    ("torch", "Ab torch ko tirchha karo. Wahi roshni, bade hisse mein phail jaati hai, aur halki ho jaati hai!",
     "अब टॉर्च को तिरछा करो। वही रोशनी, बड़े हिस्से में फैल जाती है, और हल्की हो जाती है!"),
    ("sunangle", "Suraj ki dhoop bhi aisi hi hai. Garmiyon mein dhoop seedhi padti hai, isliye zameen zyaada garam hoti hai.",
     "सूरज की धूप भी ऐसी ही है। गर्मियों में धूप सीधी पड़ती है, इसलिए ज़मीन ज़्यादा गरम होती है।"),
    ("sunangle", "Sardiyon mein dhoop tirchhi padti hai, aur phail jaati hai. Isliye kam garmi milti hai.",
     "सर्दियों में धूप तिरछी पड़ती है, और फैल जाती है। इसलिए कम गर्मी मिलती है।"),
    ("days", "Garmiyon mein din bhi lambe hote hain! Suraj ko zameen garam karne ke liye, zyaada ghante milte hain.",
     "गर्मियों में दिन भी लंबे होते हैं! सूरज को ज़मीन गरम करने के लिए, ज़्यादा घंटे मिलते हैं।"),
    ("days", "Sardiyon mein din chhote, aur raatein lambi hoti hain.",
     "सर्दियों में दिन छोटे, और रातें लंबी होती हैं।"),
    ("days", "Bharat mein saal ka sabse lamba din, lagbhag ikkees June ko hota hai!",
     "भारत में साल का सबसे लंबा दिन, लगभग इक्कीस जून को होता है!"),
    # ---- chapter 4: opposite seasons in the north and the south
    ("ch4", "Chautha raaz: ulta mausam!",
     "चौथा राज़, उल्टा मौसम!"),
    ("flip", "Jab Prithvi ka upar wala hissa Suraj ki taraf jhukta hai, tab neeche wala hissa Suraj se door hota hai.",
     "जब पृथ्वी का ऊपर वाला हिस्सा सूरज की तरफ़ झुकता है, तब नीचे वाला हिस्सा सूरज से दूर होता है।"),
    ("flip", "Isliye June mein, jab Bharat mein garmi hoti hai, tab Australia mein sardi shuru hoti hai!",
     "इसलिए जून में, जब भारत में गर्मी होती है, तब ऑस्ट्रेलिया में सर्दी शुरू होती है!"),
    ("xmas", "December mein, jab hum sweater pehente hain, tab Australia mein garmi hoti hai!",
     "दिसंबर में, जब हम स्वेटर पहनते हैं, तब ऑस्ट्रेलिया में गर्मी होती है!"),
    ("beach", "Wahan Christmas garmiyon mein aata hai! Kai log toh Christmas, samundar ke kinaare manaate hain!",
     "वहाँ क्रिसमस गर्मियों में आता है! कई लोग तो क्रिसमस, समुंदर के किनारे मनाते हैं!"),
    # ---- chapter 5: India's seasons and the monsoon
    ("ch5", "Paanchwa raaz: Bharat ke mausam aur monsoon!",
     "पाँचवाँ राज़, भारत के मौसम और मॉनसून!"),
    ("imd", "Bharat ka mausam vibhaag, yaani IMD, saal ko chaar mausamon mein baantta hai.",
     "भारत का मौसम विभाग, यानी आई एम डी, साल को चार मौसमों में बाँटता है।"),
    ("imd", "January aur February mein sardi. March se May tak garmi.",
     "जनवरी और फ़रवरी में सर्दी। मार्च से मई तक गर्मी।"),
    ("imd", "June se September tak monsoon. Aur October se December tak, monsoon ke baad ka mausam.",
     "जून से सितंबर तक मॉनसून। और अक्टूबर से दिसंबर तक, मॉनसून के बाद का मौसम।"),
    ("monsoon", "Monsoon aata kaise hai? Garmiyon mein zameen, samundar se jaldi garam ho jaati hai.",
     "मॉनसून आता कैसे है? गर्मियों में ज़मीन, समुंदर से जल्दी गरम हो जाती है।"),
    ("monsoon", "Garam zameen par hawa garam hokar, upar uthti hai.",
     "गरम ज़मीन पर हवा गरम होकर, ऊपर उठती है।"),
    ("monsoon", "Uski jagah lene, samundar se nami bhari hawa aati hai. Yahi hawa, baadal aur baarish laati hai!",
     "उसकी जगह लेने, समुंदर से नमी भरी हवा आती है। यही हवा, बादल और बारिश लाती है!"),
    ("kerala", "Monsoon aam taur par, June ki shuruaat mein Kerala pahunchta hai, aur phir dheere dheere poore desh mein phail jaata hai!",
     "मॉनसून आम तौर पर, जून की शुरुआत में केरल पहुँचता है, और फिर धीरे धीरे पूरे देश में फैल जाता है!"),
    # ---- chapter 6: the equator and the poles
    ("ch6", "Chhatha raaz: equator aur dhruv!",
     "छठा राज़, इक्वेटर और ध्रुव!"),
    ("equator", "Prithvi ke beech mein, equator ke paas, saal bhar din aur raat lagbhag barabar hote hain.",
     "पृथ्वी के बीच में, इक्वेटर के पास, साल भर दिन और रात लगभग बराबर होते हैं।"),
    ("equator", "Isliye wahan garmi aur sardi ka farak, bahut kam hota hai.",
     "इसलिए वहाँ गर्मी और सर्दी का फ़र्क़, बहुत कम होता है।"),
    ("poles", "Dhruvon ke paas, kahani bilkul alag hai! Garmiyon mein wahan Suraj, mahino tak doobta hi nahi!",
     "ध्रुवों के पास, कहानी बिल्कुल अलग है! गर्मियों में वहाँ सूरज, महीनों तक डूबता ही नहीं!"),
    ("poles", "Sardiyon mein ulta: mahino tak raat hi raat!",
     "सर्दियों में उल्टा, महीनों तक रात ही रात!"),
    # ---- quiz, recap, end
    ("quiz", "Quiz time! Batao, Prithvi Suraj ke sabse paas kab hoti hai? May mein, July mein, ya January mein?",
     "क्विज़ टाइम! बताओ, पृथ्वी सूरज के सबसे पास कब होती है? मई में, जुलाई में, या जनवरी में?"),
    ("quiz", "Sahi jawab: January mein! Tab Bharat mein sardi hoti hai. Yaani mausam, doori se nahi badalta!",
     "सही जवाब, जनवरी में! तब भारत में सर्दी होती है। यानी मौसम, दूरी से नहीं बदलता!"),
    ("quiz2", "Ek aur sawaal! Garmi aur sardi, asal mein kis wajah se aati hain? Suraj se doori, Prithvi ka jhukaav, ya baadal?",
     "एक और सवाल! गर्मी और सर्दी, असल में किस वजह से आती हैं? सूरज से दूरी, पृथ्वी का झुकाव, या बादल?"),
    ("quiz2", "Sahi jawab: Prithvi ka jhukaav! Jhukaav se dhoop seedhi ya tirchhi padti hai, aur din lambe ya chhote hote hain.",
     "सही जवाब, पृथ्वी का झुकाव! झुकाव से धूप सीधी या तिरछी पड़ती है, और दिन लंबे या छोटे होते हैं।"),
    ("recap", "Toh yaad rakho! Prithvi jhuki hui hai, isliye mausam badalte hain.",
     "तो याद रखो! पृथ्वी झुकी हुई है, इसलिए मौसम बदलते हैं।"),
    ("recap", "Seedhi dhoop aur lambe din, matlab garmi. Tirchhi dhoop aur chhote din, matlab sardi!",
     "सीधी धूप और लंबे दिन, मतलब गर्मी। तिरछी धूप और छोटे दिन, मतलब सर्दी!"),
    ("recap", "Prithvi ke upar aur neeche ke hisson mein, mausam hamesha ulta hota hai!",
     "पृथ्वी के ऊपर और नीचे के हिस्सों में, मौसम हमेशा उल्टा होता है!"),
    ("end", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"garmi", "sardi", "garmiyon", "sardiyon", "garmiyaan", "suraj", "prithvi", "january", "july", "june",
             "december", "may", "mausam", "doori", "raaz", "jhuki", "jhukaav", "jhuka", "dhuri", "axis", "degree",
             "lattu", "seedhi", "tirchhi", "dhoop", "torch", "lambe", "chhote", "lamba", "australia", "christmas",
             "ulta", "imd", "monsoon", "kerala", "equator", "dhruv", "dhruvon", "raat", "gol", "sawaal", "subscribe",
             "mazedaar", "chakkar", "baarish", "nami", "barabar", "sach", "saadhe"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "earth": ("File:The Earth seen from Apollo 17.jpg", "Public domain", "NASA/Apollo 17 crew"),
    "sun": ("File:The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819.jpg", "Public domain", "NASA/SDO (AIA)"),
    "hot": ("File:Quenching the Body Thirst.jpg", "CC BY 4.0", "Danish Jain"),
    "cold": ("File:Foggy Afternoons (Unsplash).jpg", "CC0", "Hans Vivek"),
    "beach": ("File:66-334 Sydney Bondi Beach Australia 1966 (51192306482).jpg", "CC BY 2.0", "wilford peloquin"),
    "xmasd": ("File:Christmas Displays on North Terrace.jpg", "CC BY 4.0", "AlphaLemur"),
    "kerala": ("File:Kerala Monsoon clouds over Western Ghats India.jpg", "CC BY 2.0", "Nagesh Jayaraman"),
    "eqsign": ("File:Equator Uganda2.jpg", "CC0", "Ssemmanda will"),
    "midsun": ("File:Midnight sun and sea ice (51356505657).jpg", "Public domain", "Lisa Hupp/USFWS"),
    "night": ("File:High Moon in Adventdalen, Svalbard 2009.jpg", "CC BY 3.0", "PaterMcFly"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
# per-line seeds and speeds, chosen by faster-whisper checks of every line (others: seed 7, speed 1.05).
# Voice text avoids ':' (F5 voices it as a breathy 'h'); commas instead. 50 = the series end line (seed 23).
F5_SEEDS = {3: 11, 11: 23, 12: 11, 34: 11, 50: 23}
F5_SPEEDS = {0: 0.9, 3: 0.9, 10: 0.95, 12: 0.9, 17: 0.9, 19: 0.9, 25: 0.9, 30: 0.9, 38: 0.9, 45: 0.9, 46: 0.9, 47: 0.9}   # a short word at a line start (मई, अब, एक, तो, पहला...) can drop at 1.05
PAUSE = {[l[0] for l in LINES].index(q): 3.4 for q in ("quiz", "quiz2")}   # quiz: thinking time (a countdown) after the question
GAP, SCENE_GAP = 0.3, 0.5             # a little more air between lines than longform.TIMING (kids 5-10)
HOLD = {"tilt": 0.8, "year": 0.8, "monsoon": 0.8}   # a moment to see the tilt, the year and the rain

SUN, TILT, RAYS, FLIP, MONS, POLE = "#FFB300", "#4FC3F7", "#FF8A65", "#FF7043", "#26C6DA", "#7CF29A"
SCENES = {
    "hook": {"chapter": "Intro"},                                         # drawn in seasons.js (S.hook)
    "title": {"tpl": "title", "bg": "stars", "obj": "earth", "obj_size": 600, "glow": "#4FC3F7",
              "title": ["GARMI AUR SARDI", "KYUN AATI HAI?"], "hl": [1], "at": "chalo", "size": 150,
              "kicker": "MAUSAM KA RAAZ", "kicker_bg": "#1E88E5", "sub": "CHALO PATA LAGAATE HAIN!", "sub_at": "garmi"},
    "ch1": {"tpl": "chapter", "num": 1, "title": "SURAJ SE DOORI KA SACH", "sub": "Kya garmi mein Prithvi Suraj ke paas hoti hai?",
            "photo": "sun", "size": 520, "col": SUN, "chapter": "Ek galat soch: Suraj se doori", "short": "Doori"},
    "myth": {},                                                           # S.myth: the wrong idea (an oval orbit)
    "orbit": {},                                                          # S.orbit: closest in January, almost round
    "ch2": {"tpl": "chapter", "num": 2, "title": "PRITHVI JHUKI HUI HAI!", "sub": "Dhuri, yaani axis, aur saal bhar ka safar",
            "photo": "earth", "size": 520, "col": TILT, "chapter": "Prithvi ka jhukaav", "short": "Jhukaav"},
    "tilt": {},                                                           # S.tilt: spin, axis, 23.5 degrees
    "year": {},                                                           # S.year: one trip round the Sun
    "ch3": {"tpl": "chapter", "num": 3, "title": "SEEDHI AUR TIRCHHI DHOOP", "sub": "Torch se samjho, aur lambe din",
            "photo": "hot", "obj_fit": "photo", "z": 1.2, "col": RAYS, "chapter": "Seedhi aur tirchhi dhoop",
            "short": "Dhoop"},
    "torch": {},                                                          # S.torch: straight and slanted torch
    "sunangle": {},                                                       # S.sunangle: high and low Sun
    "days": {},                                                           # S.days: long and short days, 21 June
    "ch4": {"tpl": "chapter", "num": 4, "title": "ULTA MAUSAM!", "sub": "Bharat mein sardi, tab Australia mein garmi",
            "photo": "beach", "obj_fit": "photo", "z": 1.2, "col": FLIP, "chapter": "Ulta mausam: Bharat aur Australia",
            "short": "Ulta mausam"},
    "flip": {},                                                           # S.flip: north and south halves
    "xmas": {"tpl": "compare", "mode": "photo", "bg_photo": "beach",
             "left": {"photo": "cold", "label": "BHARAT", "note": "DECEMBER: SARDI, SWEATER", "at": "december",
                      "cam": [[0.5, 0.55, 1.0], [0.5, 0.55, 1.1]]},
             "right": {"photo": "beach", "label": "AUSTRALIA", "note": "DECEMBER: GARMI!", "at": "australia",
                       "cam": [[0.5, 0.55, 1.0], [0.52, 0.55, 1.1]]},
             "vs": False},
    "beach": {},                                                          # S.beach: a Christmas display in the sun, then the beach
    "ch5": {"tpl": "chapter", "num": 5, "title": "BHARAT KE MAUSAM", "sub": "Chaar mausam, aur monsoon kaise aata hai",
            "photo": "kerala", "obj_fit": "photo", "z": 1.3, "col": MONS, "chapter": "Bharat ke mausam aur monsoon",
            "short": "Monsoon"},
    "imd": {},                                                            # S.imd: the four IMD seasons
    "monsoon": {},                                                        # S.monsoon: land, sea, wind, rain
    "kerala": {"tpl": "photo", "photo": "kerala", "cam": [[0.5, 0.45, 1.08], [0.55, 0.45, 1.2]],
               "headline": {"text": "MONSOON KE BAADAL", "at": "monsoon", "col": "#FFFFFF"},
               "label": [{"text": "KERALA", "sub": "AAM TAUR PAR JUNE KI SHURUAAT MEIN", "at": "kerala", "until": "dheere-0.2",
                          "col": MONS},
                         {"text": "PHIR POORA DESH", "sub": "LAGBHAG 8 JULY TAK (IMD)", "at": "dheere", "col": MONS}]},
    "ch6": {"tpl": "chapter", "num": 6, "title": "EQUATOR AUR DHRUV", "sub": "Kahin mausam kam badalta hai, kahin mahino tak din!",
            "photo": "earth", "size": 520, "col": POLE, "chapter": "Equator aur dhruv", "short": "Equator aur dhruv"},
    "equator": {},                                                        # S.equator
    "poles": {},                                                          # S.poles: midnight sun, polar night
    "quiz": {"tpl": "quiz", "q": "PRITHVI SURAJ KE SABSE PAAS KAB HOTI HAI?", "options": ["MAY", "JULY", "JANUARY"],
             "answer": 2, "ask": "may", "reveal": "line2", "count": 3, "bg_photo": "earth", "chapter": "Quiz time",
             "explain": {"text": "TAB BHARAT MEIN SARDI HOTI HAI!", "at": "bharat"}},
    "quiz2": {"tpl": "quiz", "q": "GARMI AUR SARDI KIS WAJAH SE AATI HAIN?",
              "options": ["SURAJ SE DOORI", "PRITHVI KA JHUKAAV", "BAADAL"], "answer": 1, "ask": "doori",
              "reveal": "line2", "count": 3, "bg_photo": "sun",
              "explain": {"text": "SEEDHI YA TIRCHHI DHOOP, LAMBE YA CHHOTE DIN", "at": "jhukaav#3"}},
    "recap": {"tpl": "list", "title": "YAAD RAKHO!", "chapter": "Yaad rakho", "obj": "earth", "obj_size": 420,
              "glow": "#4FC3F7", "col": "#FFD23F",
              "items": [{"text": "Prithvi jhuki hui hai (lagbhag 23.5°)", "at": "jhuki"},
                        {"text": "Seedhi dhoop + lambe din = garmi", "at": "seedhi", "col": SUN},
                        {"text": "Tirchhi dhoop + chhote din = sardi", "at": "tirchhi", "col": TILT},
                        {"text": "Upar aur neeche: mausam ulta!", "at": "upar", "col": FLIP}]},
    "end": {"tpl": "end", "at": "subscribe"},
}


def music_hits(tl, kw):
    """Riser + soft boom under the biggest reveals."""
    return [kw(tl, "orbit", "january"), kw(tl, "tilt", "jhuki")]
