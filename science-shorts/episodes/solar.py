"""Long video (16:9): "Hamare Solar System ki sair" — a tour of the Solar System for kids 5-10 and their parents.

The first long-format episode (FORMAT = "long": 1920x1080, 30 fps, scene templates from engine/long.js).
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari, numbers written as words).
Most scenes are data in SCENES below; S.map (the planets in order) and S.float (Saturn in a bathtub)
are drawn by hand in episodes/solar.js.

Facts used (checked on NASA science pages, Dec 2026, and ISRO; kept simple, no shaky numbers):
  - the Sun is a star; it holds 99.8% of the Solar System's mass; 1.3 million (13 lakh) Earths would fill
    its volume; it is about 150 million km (15 crore km) away; its light takes about 8 minutes to reach us
    (NASA Sun facts; NASA SVS "Origin of light": "eight minutes")
  - 8 planets; Mercury is the smallest and nearest to the Sun, and goes round it in 88 days; its days are
    very hot (about 430 C) and its nights very cold (about -180 C) (NASA)
  - Venus is the hottest planet (about 465 C) because its thick atmosphere traps heat; a Venus day
    (243 Earth days) is longer than its year (225 Earth days); it spins slowly; after the Moon it is the
    brightest natural object in the night sky (NASA)
  - Earth is the only place known to have life; the ocean covers about 71% of its surface; it orbits at a
    distance where water can stay liquid, not too hot and not too cold (NASA)
  - Mars is red because iron minerals in its soil rust; Olympus Mons is the biggest volcano in the Solar
    System, about 22 km high: more than twice Mount Everest's 8.8 km (NASA)
  - India's Mangalyaan (Mars Orbiter Mission) reached Mars orbit in September 2014 on its first attempt (ISRO)
  - Jupiter is the biggest planet, 11 times wider than Earth: if Earth were a grape, Jupiter would be a
    basketball; it has many moons (no number given: the count keeps growing); its Great Red Spot is a storm
    bigger than Earth that has raged for hundreds of years (NASA)
  - Saturn's rings are billions of chunks of ice and rock; Saturn is less dense than water and could float
    in a (giant) bathtub (NASA)
  - Uranus spins on its side, "like a rolling ball"; methane gas in its atmosphere gives it its blue-green
    colour; its year is 84 Earth years (NASA)
  - Neptune is the farthest planet, cold and the windiest; its year is about 165 Earth years; it was the
    first planet found by mathematical prediction (NASA)
  - Pluto was called the ninth planet until 2006, when the IAU made it a dwarf planet; it is about two
    thirds as wide as our Moon; the New Horizons spacecraft flew past it in July 2015 and saw a big
    heart-shaped patch on it (NASA)
"""

TITLE = "Hamare Solar System ki sair"
OUT_NAME = "solar_system_ki_sair.mp4"
SLUG = "solar"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Ek grah aisa hai jo paani mein tair sakta hai! Aur ek grah par din, saal se bhi lamba hota hai!",
     "एक ग्रह ऐसा है जो पानी में तैर सकता है! और एक ग्रह पर दिन, साल से भी लंबा होता है!"),
    ("title", "Toh chalo, rocket mein baitho! Aaj hum karenge hamare Solar System ki sair!",
     "तो चलो, रॉकेट में बैठो! आज हम करेंगे हमारे सोलर सिस्टम की सैर!"),
    ("map", "Hamare Solar System ke beech mein hai Suraj. Uske chaaron taraf aath grah ghoomte hain.",
     "हमारे सोलर सिस्टम के बीच में है सूरज। उसके चारों तरफ़ आठ ग्रह घूमते हैं।"),
    ("map", "Budh, Shukra, Prithvi, Mangal, Brihaspati, Shani, Arun aur Varun!",
     "बुध, शुक्र, पृथ्वी, मंगल, बृहस्पति, शनि, अरुण और वरुण!"),
    # ---- chapter 1: the Sun
    ("ch1", "Pehla padaav: hamara Suraj!",
     "पहला पड़ाव: हमारा सूरज!"),
    ("sun", "Suraj ek tara hai, garam gas ka ek vishaal gola!",
     "सूरज एक तारा है, गरम गैस का एक विशाल गोला!"),
    ("sun", "Hamare Solar System ka lagbhag saara bhaar, Suraj mein hi hai.",
     "हमारे सोलर सिस्टम का लगभग सारा भार, सूरज में ही है।"),
    ("sun_big", "Suraj itna bada hai ki uske andar lagbhag terah lakh Prithviyaan sama jaayein!",
     "सूरज इतना बड़ा है कि उसके अंदर लगभग तेरह लाख पृथ्वियाँ समा जाएँ!"),
    ("sun_light", "Suraj humse lagbhag pandrah karod kilometer door hai.",
     "सूरज हमसे लगभग पंद्रह करोड़ किलोमीटर दूर है।"),
    ("sun_light", "Uski roshni ko yahan tak pahunchne mein bhi lagbhag aath minute lagte hain!",
     "उसकी रोशनी को यहाँ तक पहुँचने में भी लगभग आठ मिनट लगते हैं!"),
    # ---- chapter 2: the rocky planets
    ("ch2", "Doosra padaav: chaar pathreele grah!",
     "दूसरा पड़ाव: चार पथरीले ग्रह!"),
    ("mercury", "Sabse pehle aata hai Budh. Ye sabse chhota grah hai, aur Suraj ke sabse paas bhi.",
     "सबसे पहले आता है बुध। ये सबसे छोटा ग्रह है, और सूरज के सबसे पास भी।"),
    ("mercury", "Budh Suraj ka ek chakkar sirf athaasi din mein laga leta hai. Yaani wahan ek saal, sirf athaasi din ka!",
     "बुध सूरज का एक चक्कर सिर्फ़ अठासी दिन में लगा लेता है। यानी वहाँ एक साल, सिर्फ़ अठासी दिन का!"),
    ("mercury", "Wahan din mein bahut garmi padti hai, aur raat mein kadaake ki thand!",
     "वहाँ दिन में बहुत गर्मी पड़ती है, और रात में कड़ाके की ठंड!"),
    ("venus", "Phir aata hai Shukra, sabse garam grah! Iska mota vaayumandal garmi ko kambal ki tarah kaid kar leta hai.",
     "फिर आता है शुक्र, सबसे गरम ग्रह! इसका मोटा वायुमंडल गर्मी को कंबल की तरह क़ैद कर लेता है।"),
    ("venus", "Aur Shukra itna dheere ghoomta hai, ki wahan ek din, uske ek saal se bhi lamba hota hai!",
     "और शुक्र इतना धीरे घूमता है, कि वहाँ एक दिन, उसके एक साल से भी लंबा होता है!"),
    ("venus", "Aur raat ke aasmaan mein, Chaand ke baad sabse chamakdaar Shukra hi hota hai!",
     "और रात के आसमान में, चाँद के बाद सबसे चमकदार शुक्र ही होता है!"),
    ("earth", "Teesra grah hai hamari Prithvi. Ab tak jeevan sirf yahin mila hai!",
     "तीसरा ग्रह है हमारी पृथ्वी। अब तक जीवन सिर्फ़ यहीं मिला है!"),
    ("earth", "Iski sataah ka sattar pratishat se bhi zyaada hissa paani se dhaka hai.",
     "इसकी सतह का सत्तर प्रतिशत से भी ज़्यादा हिस्सा पानी से ढका है।"),
    ("earth", "Prithvi Suraj se sahi doori par hai: na zyaada garam, na zyaada thandi!",
     "पृथ्वी सूरज से सही दूरी पर है: न ज़्यादा गरम, न ज़्यादा ठंडी!"),
    ("mars", "Chautha grah hai Mangal, laal grah! Iski mitti mein lohe ko zang lag gaya hai, isliye ye laal dikhta hai.",
     "चौथा ग्रह है मंगल, लाल ग्रह! इसकी मिट्टी में लोहे को ज़ंग लग गया है, इसलिए ये लाल दिखता है।"),
    ("olympus", "Mangal par hai Olympus Mons, sabse bada jwalamukhi. Ye Mount Everest se do guna se bhi zyaada ooncha hai!",
     "मंगल पर है ओलिंपस मॉन्स, सबसे बड़ा ज्वालामुखी। ये माउंट एवरेस्ट से दो गुना से भी ज़्यादा ऊँचा है!"),
    ("mangalyaan", "Aur jaante ho? Bharat ka Mangalyaan, do hazaar chaudah mein, pehli hi koshish mein Mangal tak pahunch gaya tha!",
     "और जानते हो? भारत का मंगलयान, दो हज़ार चौदह में, पहली ही कोशिश में मंगल तक पहुँच गया था!"),
    # ---- chapter 3: the gas giants
    ("ch3", "Teesra padaav: gas ke daanav!",
     "तीसरा पड़ाव: गैस के दानव!"),
    ("jupiter", "Ye hai Brihaspati, sabse bada grah! Ye Prithvi se gyaarah guna chauda hai.",
     "ये है बृहस्पति, सबसे बड़ा ग्रह! ये पृथ्वी से ग्यारह गुना चौड़ा है।"),
    ("jupiter", "Aur iske bahut saare chaand hain!",
     "और इसके बहुत सारे चाँद हैं!"),
    ("jup_size", "Agar Prithvi ek angoor jitni ho, toh Brihaspati ek basketball jitna bada hoga!",
     "अगर पृथ्वी एक अंगूर जितनी हो, तो बृहस्पति एक बास्केटबॉल जितना बड़ा होगा!"),
    ("red_spot", "Aur ye laal dhabba? Ye ek toofan hai, jo Prithvi se bhi bada hai, aur saikdon saalon se chal raha hai!",
     "और ये लाल धब्बा? ये एक तूफ़ान है, जो पृथ्वी से भी बड़ा है, और सैकड़ों सालों से चल रहा है!"),
    ("saturn", "Ab aata hai Shani, apne sundar chhallon ke saath. Ye chhalle barf aur pathar ke arabon tukdon se bane hain!",
     "अब आता है शनि, अपने सुंदर छल्लों के साथ। ये छल्ले बर्फ़ और पत्थर के अरबों टुकड़ों से बने हैं!"),
    ("float", "Yaad hai wo grah jo paani mein tair sakta hai? Wo Shani hi hai!",
     "याद है वो ग्रह जो पानी में तैर सकता है? वो शनि ही है!"),
    ("float", "Agar koi itna bada tub hota, toh Shani usmein tairne lagta!",
     "अगर कोई इतना बड़ा टब होता, तो शनि उसमें तैरने लगता!"),
    # ---- chapter 4: the ice giants
    ("ch4", "Chautha padaav: barf ke daanav!",
     "चौथा पड़ाव: बर्फ़ के दानव!"),
    ("uranus", "Arun grah karvat lekar ghoomta hai, jaise koi gend ludhakti ja rahi ho!",
     "अरुण ग्रह करवट लेकर घूमता है, जैसे कोई गेंद लुढ़कती जा रही हो!"),
    ("uranus", "Iska neela-hara rang, iske vaayumandal ki methane gas se aata hai.",
     "इसका नीला-हरा रंग, इसके वायुमंडल की मीथेन गैस से आता है।"),
    ("uranus", "Aur iska ek saal, hamare chauraasi saal ke barabar hai!",
     "और इसका एक साल, हमारे चौरासी साल के बराबर है!"),
    ("neptune", "Sabse door hai Varun. Ye bahut thanda hai, aur yahan Solar System ki sabse tez hawaayein chalti hain!",
     "सबसे दूर है वरुण। ये बहुत ठंडा है, और यहाँ सोलर सिस्टम की सबसे तेज़ हवाएँ चलती हैं!"),
    ("neptune", "Iska ek saal, hamare ek sau painsath saal ka hota hai!",
     "इसका एक साल, हमारे एक सौ पैंसठ साल का होता है!"),
    ("neptune", "Varun ko pehle ganit se dhoondha gaya, aur phir doorbeen se dekha gaya!",
     "वरुण को पहले गणित से ढूँढा गया, और फिर दूरबीन से देखा गया!"),
    # ---- chapter 5: Pluto
    ("ch5", "Aakhri padaav: Pluto!",
     "आख़िरी पड़ाव: प्लूटो!"),
    ("pluto", "Pehle Pluto ko nauvaan grah maana jaata tha. Par do hazaar chhah mein, ise bauna grah, yaani dwarf planet kaha gaya.",
     "पहले प्लूटो को नौवाँ ग्रह माना जाता था। पर दो हज़ार छह में, इसे बौना ग्रह, यानी ड्वार्फ़ प्लैनेट कहा गया।"),
    ("pluto", "Iski sataah par dil ke aakaar ka ek bada sa nishaan hai!",
     "इसकी सतह पर दिल के आकार का एक बड़ा सा निशान है!"),
    ("pluto", "Ye nishaan humne do hazaar pandrah mein dekha, jab New Horizons naam ka yaan, Pluto ke paas se guzra!",
     "ये निशान हमने दो हज़ार पंद्रह में देखा, जब न्यू होराइज़न्स नाम का यान, प्लूटो के पास से गुज़रा!"),
    ("pluto_moon", "Aur Pluto, hamare Chaand se bhi chhota hai!",
     "और प्लूटो, हमारे चाँद से भी छोटा है!"),
    # ---- quiz, recap, end
    ("quiz", "Quiz time! Batao, sabse garam grah kaun sa hai? Budh, Shukra, ya Mangal?",
     "क्विज़ टाइम! बताओ, सबसे गरम ग्रह कौन सा है? बुध, शुक्र, या मंगल?"),
    ("quiz", "Sahi jawab: Shukra! Budh Suraj ke zyaada paas hai, par Shukra ka mota vaayumandal use sabse garam bana deta hai.",
     "सही जवाब: शुक्र! बुध सूरज के ज़्यादा पास है, पर शुक्र का मोटा वायुमंडल उसे सबसे गरम बना देता है।"),
    ("quiz2", "Ek aur sawaal! Suraj ki roshni hum tak kitni der mein pahunchti hai? Aath second, aath minute, ya aath din?",
     "एक और सवाल! सूरज की रोशनी हम तक कितनी देर में पहुँचती है? आठ सेकंड, आठ मिनट, या आठ दिन?"),
    ("quiz2", "Sahi jawab: aath minute! Roshni bahut tez chalti hai, par Suraj bahut door hai.",
     "सही जवाब: आठ मिनट! रोशनी बहुत तेज़ चलती है, पर सूरज बहुत दूर है।"),
    ("recap", "Toh yaad rakho! Sabse bada Brihaspati, sabse chhota Budh, sabse garam Shukra, aur paani mein tairne wala Shani!",
     "तो याद रखो! सबसे बड़ा बृहस्पति, सबसे छोटा बुध, सबसे गरम शुक्र, और पानी में तैरने वाला शनि!"),
    ("end", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"suraj", "budh", "shukra", "prithvi", "mangal", "brihaspati", "shani", "arun", "varun", "pluto",
             "tara", "terah", "lakh", "aath", "minute", "athaasi", "garam", "kambal", "jeevan", "paani", "laal",
             "zang", "mangalyaan", "gyaarah", "angoor", "basketball", "toofan", "chhalle", "tair", "karvat",
             "chauraasi", "thanda", "ganit", "bauna", "dil", "chaand", "subscribe", "mazedaar", "chamakdaar",
             "doori", "methane", "painsath", "horizons", "sawaal", "roshni"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "sun": ("File:The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819.jpg", "Public domain", "NASA/SDO (AIA)"),
    "mercury": ("File:Mercury in color - Prockter07-edit1.jpg", "Public domain", "NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington"),
    "venus": ("File:Venus from Mariner 10.jpg", "Public domain", "NASA/JPL-Caltech"),
    "earth": ("File:The Earth seen from Apollo 17.jpg", "Public domain", "NASA/Apollo 17 crew"),
    "mars": ("File:Mars Valles Marineris.jpeg", "Public domain", "NASA/USGS"),
    "jupiter": ("File:Jupiter, image taken by NASA's Hubble Space Telescope, June 2019 - Edited.jpg", "Public domain", "NASA, ESA, and A. Simon (NASA Goddard), edited by PlanetUser"),
    "saturn": ("File:Saturn from Cassini Orbiter (2004-10-06).jpg", "Public domain", "NASA/JPL/Space Science Institute"),
    "uranus": ("File:Uranus as seen by NASA's Voyager 2 (remastered) - JPEG converted.jpg", "Public domain", "NASA/JPL"),
    "neptune": ("File:Neptune Full.jpg", "Public domain", "NASA/JPL"),
    "pluto": ("File:Pluto in True Color - High-Res.jpg", "Public domain", "NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute/Alex Parker"),
    "moon": ("File:Moon nearside LRO.jpg", "Public domain", "NASA/GSFC/Arizona State University"),
    "rocket": ("File:Apollo 11 Launch - GPN-2000-000630.jpg", "Public domain", "NASA"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
# per-line seeds and speeds, chosen by faster-whisper checks of every line (others: seed 7, speed 1.05).
# Seed 7 dropped "aur jaante" (22) and blurred "padaav" (4), "ek sau painsath" (36), "Suraj ki roshni" (45)
# and "Masti Lab" (48). Lines with many pauses lost their first words at every seed ("toh chalo" in 1,
# "Budh, Shukra" in 3, "toh yaad rakho" in 47) or ran words together ("aath minute" in 46): F5 gives a
# line time by its text length, so these are slower.
F5_SEEDS = {4: 3, 22: 23, 36: 3, 45: 3, 48: 23}
F5_SPEEDS = {1: 0.9, 3: 0.8, 10: 0.9, 46: 0.85, 47: 0.9}
PAUSE = {[l[0] for l in LINES].index(q): 3.4 for q in ("quiz", "quiz2")}   # quiz: thinking time (a countdown) after the question
GAP, SCENE_GAP = 0.3, 0.5             # a little more air between lines than longform.TIMING (kids 5-10)
HOLD = {"sun_big": 0.4, "jup_size": 0.4, "float": 0.4, "pluto_moon": 0.4, "recap": 0.3}

# ------------------------------------------------------------------------------------------- scenes
# Templates and their parameters: engine/long.js. Cues ("at", "reveal", ...): longform.py.
SUN, ROCKY, GAS, ICE, DWARF = "#FFB300", "#FF7043", "#FFB74D", "#4DD0E1", "#CE93D8"
SCENES = {
    "hook": {"tpl": "title", "bg": "stars", "obj": "saturn", "round": False, "obj_size": 860, "glow": "#FFE082",
             "kicker": "KYA AAP JAANTE HO?", "title": ["EK GRAH", "PAANI MEIN", "TAIR SAKTA HAI!"], "hl": [1, 2],
             "at": 0.2, "size": 132, "sub": "AUR EK GRAH PAR DIN, SAAL SE LAMBA!", "sub_at": "aur"},
    "title": {"tpl": "title", "photo": "rocket", "cam": [[0.5, 0.62, 1.0], [0.5, 0.5, 1.18]], "align": "center",
              "title": ["HAMARE SOLAR SYSTEM", "KI SAIR"], "hl": [1], "at": "chalo", "size": 150,
              "sub": "1 TARA · 8 GRAH · 1 BAUNA GRAH", "sub_at": "aaj"},
    "map": {"tag": False},
    "ch1": {"tpl": "chapter", "num": 1, "title": "SURAJ", "sub": "Hamara apna tara", "photo": "sun", "col": SUN,
            "chapter": "Suraj: hamara tara"},
    "sun": {"tpl": "photo", "fit": "space", "photo": "sun", "size": 640, "glow": "#FF8F00", "obj_x": 1240, "obj_y": 560,
            "label": {"text": "SURAJ", "sub": "EK TARA · GARAM GAS KA GOLA", "at": "tara", "col": SUN},
            "headline": {"text": "99.8% BHAAR SURAJ MEIN", "at": "bhaar", "col": SUN}},
    "sun_big": {"tpl": "bignum", "obj": "sun", "obj_size": 620, "glow": "#FF8F00", "value": 13, "style": "none",
                "suffix": "LAKH", "label": "SURAJ MEIN KITNI PRITHVI SAMAYENGI?", "at": "terah", "count": 1.0,
                "sub": "13,00,000 PRITHVIYAAN!", "col": SUN},
    "sun_light": {"tpl": "bignum", "obj": "earth", "obj_size": 380, "glow": "#4FC3F7", "value": 8, "style": "none",
                  "suffix": "MINUTE", "label": "SURAJ SE PRITHVI: 15 CRORE KM", "at": "aath", "count": 0.8,
                  "sub": "ROSHNI KA SAFAR", "col": "#FFE082"},
    "ch2": {"tpl": "chapter", "num": 2, "title": "PATHREELE GRAH", "sub": "Budh, Shukra, Prithvi aur Mangal",
            "photo": "mars", "col": ROCKY, "chapter": "Pathreele grah: Budh, Shukra, Prithvi, Mangal"},
    "mercury": {"tpl": "spotlight", "photo": "mercury", "num": 1, "name": "BUDH", "sub": "MERCURY · GRAH NO. 1",
                "col": "#B0BEC5", "facts": [{"text": "Sabse chhota grah", "at": "chhota"},
                                            {"text": "Suraj ke sabse paas", "at": "paas"},
                                            {"text": "1 saal = sirf 88 din!", "at": "yaani"},
                                            {"text": "Din garam, raat bahut thandi!", "at": "garmi", "col": "#4FC3F7"}]},
    "venus": {"tpl": "spotlight", "side": "right", "photo": "venus", "num": 2, "name": "SHUKRA",
              "sub": "VENUS · GRAH NO. 2", "col": "#FFCA28",
              "facts": [{"text": "Sabse garam: 460°C se zyaada!", "at": "garam", "col": "#FF7043"},
                        {"text": "Mota vaayumandal = garmi ka kambal", "at": "kambal"},
                        {"text": "1 din, 1 saal se bhi lamba!", "at": "din"},
                        {"text": "Chaand ke baad sabse chamakdaar", "at": "chamakdaar"}]},
    "earth": {"tpl": "spotlight", "photo": "earth", "num": 3, "name": "PRITHVI", "sub": "EARTH · HAMARA GHAR",
              "col": "#4FC3F7", "facts": [{"text": "Jeevan ab tak sirf yahin", "at": "jeevan"},
                                          {"text": "70% se zyaada paani", "at": "sattar"},
                                          {"text": "Suraj se sahi doori", "at": "doori"}]},
    "mars": {"tpl": "spotlight", "side": "right", "photo": "mars", "num": 4, "name": "MANGAL", "sub": "MARS · LAAL GRAH",
             "col": ROCKY, "facts": [{"text": "Laal grah", "at": "laal"},
                                     {"text": "Mitti mein lohe ka zang", "at": "zang"}]},
    "olympus": {"tpl": "compare", "mode": "bars", "shape": "mountain", "title": "SABSE BADA JWALAMUKHI",
                "left": {"label": "MOUNT EVEREST", "note": "PRITHVI PAR", "value": 8.8, "at": "everest", "col": "#9FD4FF"},
                "right": {"label": "OLYMPUS MONS", "note": "MANGAL PAR", "value": 21.9, "at": "olympus", "col": "#FF8A65",
                          "wide": 2.0},
                "badge": {"text": "2 GUNA SE ZYAADA!", "at": "guna", "x": 560, "y": 330}},
    "mangalyaan": {"tpl": "photo", "fit": "space", "photo": "mars", "size": 640, "obj_x": 1250, "glow": "#FF7043",
                   "orbit": {"at": "mangalyaan", "label": "MANGALYAAN"},
                   "label": {"text": "BHARAT KA MANGALYAAN", "sub": "2014 · PEHLI HI KOSHISH MEIN!", "at": "pehli",
                             "col": "#FF9933"}},
    "ch3": {"tpl": "chapter", "num": 3, "title": "GAS KE DAANAV", "sub": "Brihaspati aur Shani", "photo": "jupiter",
            "col": GAS, "chapter": "Gas ke daanav: Brihaspati, Shani"},
    "jupiter": {"tpl": "spotlight", "photo": "jupiter", "num": 5, "name": "BRIHASPATI", "sub": "JUPITER · GRAH NO. 5",
                "col": GAS, "size": 680, "facts": [{"text": "Sabse bada grah", "at": "bada"},
                                                   {"text": "Prithvi se 11 guna chauda", "at": "gyaarah"},
                                                   {"text": "Bahut saare chaand", "at": "chaand"}]},
    "jup_size": {"tpl": "compare", "mode": "size",
                 "left": {"photo": "earth", "size": 1, "label": "PRITHVI", "note": "= ANGOOR", "at": "prithvi"},
                 "right": {"photo": "jupiter", "size": 11, "label": "BRIHASPATI", "note": "= BASKETBALL",
                           "at": "brihaspati", "glow": GAS},
                 "badge": {"text": "11 GUNA CHAUDA", "at": "bada", "x": 820, "y": 140}},
    "red_spot": {"tpl": "photo", "photo": "jupiter", "cam": [[0.5, 0.5, 1.0], [0.53, 0.64, 1.75]],   # zooms to the spot
                 "label": {"text": "GREAT RED SPOT", "sub": "PRITHVI SE BADA TOOFAN", "at": "toofan", "col": "#FF7043"}},
    "saturn": {"tpl": "spotlight", "side": "right", "photo": "saturn", "round": False, "num": 6, "name": "SHANI",
               "sub": "SATURN · GRAH NO. 6", "col": "#FFE082", "size": 860,
               "facts": [{"text": "Sundar chhalle", "at": "chhallon"},
                         {"text": "Barf aur pathar ke arabon tukde", "at": "barf"}]},
    "float": {},
    "ch4": {"tpl": "chapter", "num": 4, "title": "BARF KE DAANAV", "sub": "Arun aur Varun", "photo": "neptune",
            "col": ICE, "chapter": "Barf ke daanav: Arun, Varun"},
    "uranus": {"tpl": "spotlight", "photo": "uranus", "num": 7, "name": "ARUN", "sub": "URANUS · GRAH NO. 7",
               "col": "#80DEEA", "axis": 98, "axis_at": "karvat",
               "facts": [{"text": "Karvat lekar ghoomta hai", "at": "karvat"},
                         {"text": "Neela-hara rang: methane gas", "at": "methane"},
                         {"text": "1 saal = hamare 84 saal!", "at": "chauraasi"}]},
    "neptune": {"tpl": "spotlight", "side": "right", "photo": "neptune", "num": 8, "name": "VARUN",
                "sub": "NEPTUNE · GRAH NO. 8", "col": "#5C9DFF",
                "facts": [{"text": "Sabse door, bahut thanda", "at": "thanda"},
                          {"text": "Sabse tez hawaayein", "at": "tez"},
                          {"text": "1 saal = hamare 165 saal!", "at": "painsath"},
                          {"text": "Pehle ganit se dhoondha gaya!", "at": "ganit"}]},
    "ch5": {"tpl": "chapter", "num": 5, "title": "PLUTO", "sub": "Bauna grah (dwarf planet)", "photo": "pluto",
            "col": DWARF, "chapter": "Pluto: bauna grah"},
    "pluto": {"tpl": "photo", "fit": "space", "photo": "pluto", "size": 700, "obj_x": 1250, "glow": DWARF,
              "label": [{"text": "PLUTO", "sub": "2006 SE BAUNA GRAH", "at": "bauna", "until": "line3", "col": DWARF},
                        {"text": "NEW HORIZONS", "sub": "2015 MEIN PLUTO KE PAAS SE GUZRA", "at": "horizons",
                         "col": "#80DEEA"}],
              "tags": [{"text": "DIL JAISA NISHAAN!", "x": 0.6, "y": 0.52, "at": "dil", "dx": 360, "dy": 220,
                        "col": "#F48FB1"}]},
    "pluto_moon": {"tpl": "compare", "mode": "size",
                   "left": {"photo": "moon", "size": 3475, "label": "HAMARA CHAAND", "at": 0.15, "glow": "#CFD8DC"},
                   "right": {"photo": "pluto", "size": 2377, "label": "PLUTO", "at": "pluto", "glow": DWARF},
                   "badge": {"text": "PLUTO CHHOTA HAI!", "at": "chhota", "col": DWARF}},
    "quiz": {"tpl": "quiz", "q": "SABSE GARAM GRAH KAUN SA HAI?", "options": ["BUDH", "SHUKRA", "MANGAL"],
             "option_objs": ["mercury", "venus", "mars"], "answer": 1, "ask": "budh", "reveal": "line2", "count": 3,
             "chapter": "Quiz time"},
    "quiz2": {"tpl": "quiz", "q": "SURAJ KI ROSHNI KITNI DER MEIN AATI HAI?", "options": ["8 SECOND", "8 MINUTE", "8 DIN"],
              "answer": 1, "ask": "aath", "reveal": "line2", "count": 3},
    "recap": {"tpl": "list", "title": "YAAD RAKHO!", "chapter": "Yaad rakho", "obj": "earth", "obj_size": 480,
              "glow": "#4FC3F7",
              "items": [{"text": "Sabse bada: Brihaspati", "obj": "jupiter", "at": "bada"},
                        {"text": "Sabse chhota: Budh", "obj": "mercury", "at": "chhota"},
                        {"text": "Sabse garam: Shukra", "obj": "venus", "at": "garam"},
                        {"text": "Paani mein tair sakta: Shani", "obj": "saturn", "round": False, "obj_size": 100,
                         "at": "paani"}]},
    "end": {"tpl": "end", "at": "subscribe"},
}


def music_hits(tl, kw):
    """Riser + soft boom under the biggest reveals."""
    return [kw(tl, "sun_big", "terah") + 1.0, kw(tl, "jup_size", "brihaspati")]
