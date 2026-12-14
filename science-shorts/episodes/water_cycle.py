"""Long video (16:9): "Paani ka safar: baadal se nal tak" — the water cycle for kids 5-10 and their parents,
ending with how water reaches our tap and how to save it.

FORMAT = "long" (1920x1080, 30 fps, scene templates from engine/long.js), built like episodes/solar.py.
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari, numbers written as words).
Most scenes are data in SCENES below; the water-cycle diagram and the other drawings (S.hook, S.fresh, S.cycle, S.evap,
S.cond, S.glass, S.rain, S.ground, S.back, S.pipes) are drawn by hand in episodes/water_cycle.js, which also gives this
episode a water-blue background in place of the starry one.

Facts used (checked Dec 2026; kept simple, few numbers, "lagbhag" where rounded):
  - Earth's water supply does not change, it keeps travelling: the water we drink might once have been drunk
    by a dinosaur (National Geographic Kids, "Water cycle"); water is in constant motion across the planet
    (USGS Water Science School, "The Water Cycle")
  - about 97% of Earth's water is in the ocean (NOAA Ocean Service, "How much water is in the ocean?"); over 96%
    of all water is saline and only about 2.5% is fresh, so "less than 3 drops in 100"; of that fresh water,
    over 68% is locked up in ice and glaciers and about 30% is groundwater (USGS, "Where is Earth's water?")
  - the Sun's energy powers the water cycle; when seawater evaporates the salt remains behind (NASA GPM
    Precipitation Education, "NASA Earth Science: Water Cycle"); evaporation turns liquid water into water
    vapour, a gas; most moisture in the air comes from oceans, seas, lakes and rivers, the rest from plants
    (transpiration) (USGS, "Evaporation and the Water Cycle"); table salt is made by evaporating saline water
    in ponds (same USGS page)
  - as air rises and cools, water vapour condenses into tiny droplets that form clouds; the same happens on
    the outside of a cold glass; droplets combine and grow, and fall as rain, or as snow and ice when it is
    cold (USGS, "Condensation and the Water Cycle", "Precipitation and the Water Cycle")
  - India gets most of its yearly rain in the southwest monsoon, June to September (India Meteorological
    Department: about 75%; no number is said in the video)
  - rain runs off into rivers that carry it to the sea; snow and glacier melt feed rivers; the Bhagirathi,
    the headstream of the Ganga, starts at Gaumukh at the foot of the Gangotri glacier (Central Water
    Commission, Ministry of Jal Shakti, "Bhagirathi")
  - some rain soaks into the ground and fills the tiny spaces between soil and rock particles, like a
    sponge, not an underground river; wells (and hand pumps) bring it up (USGS, "Groundwater: What is
    groundwater?"; Central Ground Water Board)
  - dams hold river water in reservoirs; treatment plants let dirt settle (sedimentation), filter the water
    through sand and gravel, and add a disinfectant to kill germs; then it is stored and piped to homes
    (US CDC, "How Water Treatment Works"; USGS, "Public Supply Water Use")
  - contaminated water can spread diseases such as diarrhoea, cholera and typhoid; covering stored water
    helps keep it safe (WHO fact sheet, "Drinking-water")
  - saving water at home: turn the tap off while brushing, get leaks fixed, reuse clean water on plants,
    catch the rain (Ministry of Jal Shakti, Jal Shakti Abhiyan "Catch the Rain"; US EPA WaterSense)
"""

TITLE = "Paani ka safar: baadal se nal tak"
OUT_NAME = "paani_ka_safar.mp4"
SLUG = "water_cycle"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Jo paani tum aaj pee rahe ho, ho sakta hai use kabhi ek dinosaur ne bhi piya ho!",
     "जो पानी तुम आज पी रहे हो, हो सकता है उसे कभी एक डायनासोर ने भी पिया हो!"),
    ("hook", "Kyunki Prithvi ka paani kahin nahi jaata. Wahi paani, baar baar ghoomta rehta hai!",
     "क्योंकि पृथ्वी का पानी कहीं नहीं जाता। वही पानी, बार बार घूमता रहता है!"),
    ("title", "Chalo, aaj chalte hain paani ke saath ek mazedaar safar par: baadal se lekar hamare nal tak!",
     "चलो, आज चलते हैं पानी के साथ एक मज़ेदार सफ़र पर, बादल से लेकर हमारे नल तक!"),
    ("sea", "Prithvi ka lagbhag sattaanve pratishat paani samundar mein hai, aur wo khaara hai!",
     "पृथ्वी का लगभग सत्तानवे प्रतिशत पानी समुंदर में है, और वो खारा है!"),
    ("fresh", "Agar Prithvi ka saara paani sau boondein ho, toh meetha paani teen boond se bhi kam hoga!",
     "अगर पृथ्वी का सारा पानी सौ बूँदें हो, तो मीठा पानी तीन बूँद से भी कम होगा!"),
    ("fresh", "Aur us meethe paani ka bhi zyaadatar hissa, barf ban kar jama hai!",
     "और उस मीठे पानी का भी ज़्यादातर हिस्सा, बर्फ़ बनकर जमा है!"),
    ("cycle", "Ye paani ghoomta kaise hai? Suraj paani ko bhaap banaata hai, aur bhaap se baadal bante hain.",
     "ये पानी घूमता कैसे है? सूरज पानी को भाप बनाता है, और भाप से बादल बनते हैं।"),
    ("cycle", "Baadal se baarish hoti hai, aur nadiyaan paani ko wapas samundar tak le jaati hain!",
     "बादल से बारिश होती है, और नदियाँ पानी को वापस समुंदर तक ले जाती हैं!"),
    ("cycle", "Isi safar ko kehte hain, jal chakra, yaani water cycle!",
     "इसी सफ़र को कहते हैं, जल चक्र, यानी वॉटर साइकिल!"),
    # ---- chapter 1: evaporation
    ("ch1", "Pehla kadam: Suraj paani ko udaata hai!",
     "पहला क़दम, सूरज पानी को उड़ाता है!"),
    ("evap", "Suraj ki garmi se samundar, nadiyon aur jheelon ka paani, bhaap ban kar upar chala jaata hai.",
     "सूरज की गर्मी से समुंदर, नदियों और झीलों का पानी, भाप बनकर ऊपर चला जाता है।"),
    ("evap", "Ise kehte hain water vapour. Ye ek gas hai, jo hamein dikhti bhi nahi!",
     "इसे कहते हैं वॉटर वेपर। ये एक गैस है, जो हमें दिखती भी नहीं!"),
    ("salt", "Aur jaante ho? Samundar ka namak neeche hi reh jaata hai. Upar sirf paani udta hai!",
     "और जानते हो? समुंदर का नमक नीचे ही रह जाता है। ऊपर सिर्फ़ पानी उड़ता है!"),
    ("salt", "Isi tarah, dhoop mein samundar ka paani sukha kar, namak banaya jaata hai!",
     "इसी तरह, धूप में समुंदर का पानी सुखाकर, नमक बनाया जाता है!"),
    ("leaves", "Ped paudhe bhi apne patton se, paani ko bhaap bana kar hawa mein chhodte hain.",
     "पेड़ पौधे भी अपने पत्तों से, पानी को भाप बनाकर हवा में छोड़ते हैं।"),
    # ---- chapter 2: condensation
    ("ch2", "Doosra kadam: baadal kaise bante hain?",
     "दूसरा क़दम, बादल कैसे बनते हैं?"),
    ("cond", "Bhaap upar jaati hai, jahaan hawa thandi hoti hai.",
     "भाप ऊपर जाती है, जहाँ हवा ठंडी होती है।"),
    ("cond", "Thand se bhaap, paani ki nanhi nanhi boondon mein badal jaati hai.",
     "ठंड से भाप, पानी की नन्ही नन्ही बूँदों में बदल जाती है।"),
    ("cond", "Aur bahut saari nanhi boondein milkar, ban jaata hai ek baadal!",
     "और बहुत सारी नन्ही बूँदें मिलकर, बन जाता है एक बादल!"),
    ("glass", "Ye jaadu tum ghar par bhi dekh sakte ho! Thande paani ke glass ke bahar, boondein aa jaati hain.",
     "ये जादू तुम घर पर भी देख सकते हो! ठंडे पानी के गिलास के बाहर, बूँदें आ जाती हैं।"),
    ("glass", "Ye hawa ki bhaap hai, jo thandi hokar, wapas paani ban gayi!",
     "ये हवा की भाप है, जो ठंडी होकर, वापस पानी बन गई!"),
    # ---- chapter 3: precipitation
    ("ch3", "Teesra kadam: baarish aur barf!",
     "तीसरा क़दम, बारिश और बर्फ़!"),
    ("rain", "Baadal ki nanhi boondein aapas mein milkar, badi aur bhaari ho jaati hain.",
     "बादल की नन्ही बूँदें आपस में मिलकर, बड़ी और भारी हो जाती हैं।"),
    ("rain", "Aur jab wo bahut bhaari ho jaati hain, toh baarish ban kar neeche gir padti hain!",
     "और जब वो बहुत भारी हो जाती हैं, तो बारिश बनकर नीचे गिर पड़ती हैं!"),
    ("snow", "Bahut thandi jagah par, paani barf ban kar girta hai, jaise Himalaya ke pahaadon par!",
     "बहुत ठंडी जगह पर, पानी बर्फ़ बनकर गिरता है, जैसे हिमालय के पहाड़ों पर!"),
    ("monsoon", "Hamare Bharat mein saal ki zyaadatar baarish, monsoon mein hoti hai: June se September tak!",
     "हमारे भारत में साल की ज़्यादातर बारिश, मॉनसून में होती है: जून से सितंबर तक!"),
    ("fields", "Isi baarish se khet hare hote hain, aur nadiyaan aur taalaab bhar jaate hain!",
     "इसी बारिश से खेत हरे होते हैं, और नदियाँ और तालाब भर जाते हैं!"),
    # ---- chapter 4: collection (rivers, sea, groundwater)
    ("ch4", "Chautha kadam: baarish ka paani kahaan jaata hai?",
     "चौथा क़दम, बारिश का पानी कहाँ जाता है?"),
    ("river", "Bahut saara paani beh kar nadiyon mein jaata hai, aur nadiyaan use samundar tak le jaati hain.",
     "बहुत सारा पानी बहकर नदियों में जाता है, और नदियाँ उसे समुंदर तक ले जाती हैं।"),
    ("glacier", "Garmiyon mein pahaadon ki barf pighal kar, nadiyon mein paani bharti hai.",
     "गर्मियों में पहाड़ों की बर्फ़ पिघलकर, नदियों में पानी भरती है।"),
    ("glacier", "Ganga nadi ka safar bhi, Himalaya ke Gangotri glacier se shuru hota hai!",
     "गंगा नदी का सफ़र भी, हिमालय के गंगोत्री ग्लेशियर से शुरू होता है!"),
    ("ground", "Kuch paani mitti mein samaa kar, zameen ke neeche jama ho jaata hai. Ise kehte hain bhoojal, yaani groundwater.",
     "कुछ पानी मिट्टी में समाकर, ज़मीन के नीचे जमा हो जाता है। इसे कहते हैं भूजल, यानी ग्राउंडवॉटर।"),
    ("ground", "Ye paani, spanj ki tarah, mitti aur pattharon ke chhote chhote chhedon mein bhara rehta hai.",
     "ये पानी, स्पंज की तरह, मिट्टी और पत्थरों के छोटे छोटे छेदों में भरा रहता है।"),
    ("pump", "Kuon aur handpump se, hum yahi paani bahar nikaalte hain!",
     "कुओं और हैंडपंप से, हम यही पानी बाहर निकालते हैं!"),
    ("back", "Aur nadiyon ka paani jab samundar mein pahunchta hai, toh Suraj use phir se udaata hai. Safar phir shuru!",
     "और नदियों का पानी जब समुंदर में पहुँचता है, तो सूरज उसे फिर से उड़ाता है। सफ़र फिर शुरू!"),
    # ---- chapter 5: to our tap
    ("ch5", "Ab chalo, dekhte hain paani hamare nal tak kaise pahunchta hai!",
     "अब चलो, देखते हैं पानी हमारे नल तक कैसे पहुँचता है!"),
    ("dam", "Nadi par baandh, yaani dam bana kar, paani ko ek badi jheel mein roka jaata hai.",
     "नदी पर बाँध, यानी डैम बनाकर, पानी को एक बड़ी झील में रोका जाता है।"),
    ("plant", "Wahaan se paani mote pipes se, water treatment plant jaata hai. Yahaan paani ko saaf kiya jaata hai.",
     "वहाँ से पानी मोटे पाइपों से, वॉटर ट्रीटमेंट प्लांट जाता है। यहाँ पानी को साफ़ किया जाता है।"),
    ("clean", "Pehle mitti neeche baith jaati hai. Phir paani ko ret aur bajri se chhaana jaata hai.",
     "पहले मिट्टी नीचे बैठ जाती है। फिर पानी को रेत और बजरी से छाना जाता है।"),
    ("clean", "Aur aakhir mein, kitaanu maarne ke liye dawa daali jaati hai.",
     "और आख़िर में, कीटाणु मारने के लिए दवा डाली जाती है।"),
    ("pipes", "Phir saaf paani badi tankiyon mein bhara jaata hai, aur zameen ke neeche bichhe pipes se, hamare ghar ke nal tak pahunchta hai!",
     "फिर साफ़ पानी बड़ी टंकियों में भरा जाता है, और ज़मीन के नीचे बिछे पाइपों से, हमारे घर के नल तक पहुँचता है!"),
    ("safe", "Gande paani se beemaari ho sakti hai. Isliye hamesha saaf paani hi piyo, aur paani ke bartan dhak kar rakho!",
     "गंदे पानी से बीमारी हो सकती है। इसलिए हमेशा साफ़ पानी ही पियो, और पानी के बर्तन ढककर रखो!"),
    # ---- chapter 6: save water
    ("ch6", "Ab, sabse zaroori baat: paani bachao!",
     "अब, सबसे ज़रूरी बात, पानी बचाओ!"),
    ("save", "Paani ghoomta toh rehta hai, par saaf meetha paani bahut kam hai. Isliye har boond keemti hai!",
     "पानी घूमता तो रहता है, पर साफ़ मीठा पानी बहुत कम है। इसलिए हर बूँद क़ीमती है!"),
    ("save", "Brush karte waqt nal band rakho. Aur koi nal tapak raha ho, toh bade logon ko batao.",
     "ब्रश करते वक़्त नल बंद रखो। और कोई नल टपक रहा हो, तो बड़े लोगों को बताओ।"),
    ("save", "Bacha hua saaf paani paudhon ko do, aur baarish ka paani jama karo!",
     "बचा हुआ साफ़ पानी पौधों को दो, और बारिश का पानी जमा करो!"),
    # ---- quiz, recap, end
    ("quiz", "Quiz time! Batao, baadal kis cheez se bante hain? Dhuein se, rui se, ya paani ki nanhi boondon se?",
     "क्विज़ टाइम! बताओ, बादल किस चीज़ से बनते हैं? धुएँ से, रुई से, या पानी की नन्ही बूँदों से?"),
    ("quiz", "Sahi jawab: paani ki nanhi boondon se! Bhaap thandi hokar nanhi boondein ban jaati hai, aur boondon se baadal banta hai.",
     "सही जवाब, पानी की नन्ही बूँदों से! भाप ठंडी होकर नन्ही बूँदें बन जाती है, और बूँदों से बादल बनता है।"),
    ("quiz2", "Ek aur sawaal! Prithvi ka zyaadatar paani kahaan hai? Nadiyon mein, samundar mein, ya baadalon mein?",
     "एक और सवाल! पृथ्वी का ज़्यादातर पानी कहाँ है? नदियों में, समुंदर में, या बादलों में?"),
    ("quiz2", "Sahi jawab: samundar mein! Prithvi ka lagbhag sattaanve pratishat paani, samundar ka khaara paani hai.",
     "सही जवाब, समुंदर में! पृथ्वी का लगभग सत्तानवे प्रतिशत पानी, समुंदर का खारा पानी है।"),
    ("recap", "Toh yaad rakho! Suraj se bhaap, bhaap se baadal, aur baadal se baarish.",
     "तो याद रखो! सूरज से भाप, भाप से बादल, और बादल से बारिश।"),
    ("recap", "Nadiyaan paani ko phir samundar tak le jaati hain. Aur har boond keemti hai, isliye paani bachao!",
     "नदियाँ पानी को फिर समुंदर तक ले जाती हैं। और हर बूँद क़ीमती है, इसलिए पानी बचाओ!"),
    ("end", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"dinosaur", "safar", "baadal", "nal", "samundar", "khaara", "meetha", "sattaanve", "barf",
             "suraj", "bhaap", "baarish", "nadiyaan", "nadiyon", "chakra", "vapour", "gas", "namak", "thandi",
             "boondein", "boondon", "glass", "monsoon", "himalaya", "ganga", "gangotri", "bhoojal", "groundwater",
             "spanj", "handpump", "dam", "baandh", "saaf", "kitaanu", "tankiyon", "bachao", "keemti", "brush",
             "subscribe", "mazedaar", "sawaal", "jaadu", "pratishat", "garmi"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "dino": ("File:Brontosaurus by Knight.jpg", "Public domain", "Charles R. Knight"),
    "ocean": ("File:Sea sky and clouds, Ibiza, Spain.jpg", "CC0", "Joselodos"),
    "earth": ("File:The Earth seen from Apollo 17.jpg", "Public domain", "NASA/Apollo 17 crew"),
    "sun": ("File:The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819.jpg", "Public domain", "NASA/SDO (AIA)"),
    "salt": ("File:Salt pans in Marakkanam, India.jpg", "CC BY 3.0", "Dey.sandip"),
    "tree": ("File:Banyan tree, Paliem, Goa, India.jpg", "CC BY 4.0", "Vyacheslav Argenberg"),
    "cloud": ("File:Cumulus clouds in the sky.jpg", "CC0", "desilia"),
    "rain": ("File:Dark blue clouds and rain around mountain valleys (India, 2017).jpg", "CC BY 4.0", "Hari Samynaath"),
    "snow": ("File:Kanchenjunga from Pelling.jpg", "CC BY 4.0", "Sudipto2cool"),
    "fields": ("File:(1) Agriculture and rural farms of India.jpg", "CC BY 2.0", "Rajarshi MITRA"),
    "river": ("File:Ganges River at Rishikesh.jpg", "CC BY 2.0", "Fred Hsu"),
    "glacier": ("File:Gaumukh (gangotri glaciar) may 28 2007.JPG", "Public domain", "Anshulsawant at English Wikipedia"),
    "pump": ("File:Hand water pump in India (3382861084).jpg", "CC BY 2.0", "SuSanA Secretariat"),
    "dam": ("File:Sardar Sarovar Dam 2006, India.jpg", "Public domain", "AceFighter19"),
    "plant": ("File:40 MGD Water Treatment Plant, Akra.jpg", "CC0", "Soumava2002"),
    "drink": ("File:Boy drinking water in house.jpg", "CC0", "Debske"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
# per-line seeds and speeds, chosen by faster-whisper checks of every line (others: seed 7, speed 1.05).
# Voice text avoids ':' (F5 voiced it as a breathy 'h': "kadam-ha"); commas instead. 52 = the series end line (seed 23).
F5_SEEDS = {0: 23, 4: 11, 21: 23, 24: 11, 34: 23, 46: 23, 52: 23}
F5_SPEEDS = {2: 0.9, 8: 0.9, 10: 0.9, 44: 0.9, 46: 0.9, 48: 0.9, 50: 0.85}
PAUSE = {[l[0] for l in LINES].index(q): 3.4 for q in ("quiz", "quiz2")}   # quiz: thinking time (a countdown) after the question
GAP, SCENE_GAP = 0.3, 0.5             # a little more air between lines than longform.TIMING (kids 5-10)
HOLD = {"cond": 1.0}                  # a second to see the new cloud

SUN, CLOUD, RAIN, RIVER, TAP, SAVE = "#FFB300", "#9FD4FF", "#4FC3F7", "#2EE6C5", "#FF8A65", "#2EE67A"
SCENES = {
    "hook": {"chapter": "Intro"},                                         # drawn in water_cycle.js (S.hook)
    "title": {"tpl": "title", "photo": "ocean", "cam": [[0.5, 0.55, 1.0], [0.5, 0.5, 1.15]], "align": "center",
              "title": ["PAANI KA SAFAR"], "hl": [0], "at": "chalo", "size": 190,
              "kicker": "WATER CYCLE", "kicker_bg": "#1E88E5", "sub": "BAADAL SE HAMARE NAL TAK!", "sub_at": "baadal"},
    "sea": {"tpl": "bignum", "obj": "earth", "obj_size": 560, "glow": "#4FC3F7", "value": 97, "style": "none",
            "suffix": "%", "label": "PRITHVI KA PAANI KAHAAN HAI?", "at": "sattaanve", "count": 1.0,
            "sub": "SAMUNDAR MEIN · KHAARA PAANI", "sub_at": "khaara", "col": "#4FC3F7"},
    "fresh": {},                                                          # S.fresh: 100 drops
    "cycle": {},                                                          # S.cycle: the whole cycle
    "ch1": {"tpl": "chapter", "num": 1, "title": "SURAJ PAANI KO UDAATA HAI", "sub": "Evaporation: paani se bhaap",
            "photo": "sun", "size": 520, "col": SUN, "chapter": "Suraj paani ko udaata hai", "short": "Bhaap"},
    "evap": {},
    "salt": {"tpl": "photo", "photo": "salt", "cam": [[0.5, 0.5, 1.0], [0.55, 0.55, 1.15]],
             "headline": {"text": "NAMAK NEECHE, PAANI UPAR!", "at": "namak", "col": "#FFFFFF"},
             "label": {"text": "NAMAK KE KHET", "sub": "DHOOP SE SAMUNDAR KA PAANI UDTA HAI", "at": "isi", "col": SUN}},
    "leaves": {"tpl": "photo", "photo": "tree", "cam": [[0.5, 0.45, 1.0], [0.5, 0.4, 1.12]],
               "label": {"text": "PED PAUDHE BHI", "sub": "PATTON SE BHAAP HAWA MEIN", "at": "patton", "col": "#7CF29A"}},
    "ch2": {"tpl": "chapter", "num": 2, "title": "BAADAL KAISE BANTE HAIN?", "sub": "Condensation: bhaap se boondein",
            "photo": "cloud", "obj_fit": "photo", "z": 1.3, "col": CLOUD, "chapter": "Baadal kaise bante hain",
            "short": "Baadal"},
    "cond": {},
    "glass": {},
    "ch3": {"tpl": "chapter", "num": 3, "title": "BAARISH AUR BARF", "sub": "Precipitation: aasmaan se paani",
            "photo": "rain", "obj_fit": "photo", "z": 1.2, "col": RAIN, "chapter": "Baarish aur barf",
            "short": "Baarish"},
    "rain": {},
    "snow": {"tpl": "photo", "photo": "snow", "cam": [[0.62, 0.62, 1.15], [0.66, 0.6, 1.35]],
             "label": {"text": "HIMALAYA PAR BARF", "sub": "KANCHENJUNGA PARVAT", "at": "himalaya", "col": "#FFFFFF"}},
    "monsoon": {"tpl": "photo", "photo": "rain", "cam": [[0.5, 0.45, 1.0], [0.55, 0.5, 1.12]],
                "headline": {"text": "MONSOON: JUNE SE SEPTEMBER", "at": "monsoon", "col": "#FFD23F"},
                "label": {"text": "BHARAT KA MONSOON", "sub": "SAAL KI ZYAADATAR BAARISH", "at": "zyaadatar", "col": RAIN}},
    "fields": {"tpl": "photo", "photo": "fields", "cam": [[0.5, 0.5, 1.0], [0.5, 0.55, 1.12]],
               "label": {"text": "HARE BHARE KHET", "sub": "NADIYAAN AUR TAALAAB BHAR JAATE HAIN", "at": "khet", "col": "#7CF29A"}},
    "ch4": {"tpl": "chapter", "num": 4, "title": "PAANI KAHAAN JAATA HAI?",
            "sub": "Nadi, samundar aur zameen ke neeche", "photo": "river", "obj_fit": "photo", "z": 1.3, "col": RIVER,
            "chapter": "Nadi, samundar aur zameen ke neeche ka paani", "short": "Nadi aur bhoojal"},
    "river": {"tpl": "photo", "photo": "river", "cam": [[0.5, 0.6, 1.0], [0.55, 0.65, 1.12]],
              "label": {"text": "GANGA NADI", "sub": "RISHIKESH, UTTARAKHAND", "at": "nadiyon", "col": RIVER}},
    "glacier": {"tpl": "photo", "photo": "glacier", "cam": [[0.55, 0.4, 1.0], [0.6, 0.35, 1.15]],
                "label": [{"text": "BARF PIGHALTI HAI", "sub": "GARMIYON MEIN NADIYAAN BHARTI HAIN", "at": "pighal",
                           "until": "line2-0.3", "col": "#FFFFFF"},
                          {"text": "GAUMUKH: GANGOTRI GLACIER", "sub": "YAHAN SE GANGA KA SAFAR SHURU", "at": "gangotri",
                           "col": RIVER}]},
    "ground": {},
    "pump": {"tpl": "photo", "photo": "pump", "cam": [[0.5, 0.5, 1.0], [0.5, 0.55, 1.1]],
             "label": {"text": "HANDPUMP", "sub": "ZAMEEN KE NEECHE KA PAANI BAHAR", "at": "handpump", "col": RIVER}},
    "back": {},
    "ch5": {"tpl": "chapter", "num": 5, "title": "HAMARE NAL TAK", "sub": "Dam se ghar tak paani ka safar",
            "photo": "dam", "obj_fit": "photo", "z": 1.2, "col": TAP, "chapter": "Hamare nal tak", "short": "Nal tak"},
    "dam": {"tpl": "photo", "photo": "dam", "cam": [[0.5, 0.5, 1.0], [0.5, 0.45, 1.12]],
            "label": {"text": "BAANDH = DAM", "sub": "SARDAR SAROVAR DAM, NARMADA NADI", "at": "baandh", "col": TAP}},
    "plant": {"tpl": "photo", "photo": "plant", "cam": [[0.5, 0.45, 1.0], [0.5, 0.42, 1.1]],
              "label": {"text": "WATER TREATMENT PLANT", "sub": "YAHAN PAANI SAAF HOTA HAI", "at": "water", "col": TAP}},
    "clean": {"tpl": "list", "title": "PAANI KAISE SAAF HOTA HAI?", "bg_photo": "plant", "col": RIVER,
              "items": [{"text": "Mitti neeche baith jaati hai", "at": "mitti"},
                        {"text": "Ret aur bajri se chhaana jaata hai", "at": "ret"},
                        {"text": "Kitaanu maarne ki dawa", "at": "kitaanu"}]},
    "pipes": {},
    "safe": {"tpl": "photo", "photo": "drink", "cam": [[0.5, 0.45, 1.0], [0.5, 0.42, 1.12]],
             "label": [{"text": "GANDA PAANI = BEEMAARI", "sub": "ISLIYE...", "at": "gande", "until": "isliye-0.2",
                        "col": "#FF7043"},
                       {"text": "HAMESHA SAAF PAANI PIYO", "sub": "AUR PAANI KE BARTAN DHAK KAR RAKHO", "at": "isliye",
                        "col": SAVE}]},
    "ch6": {"tpl": "chapter", "num": 6, "title": "PAANI BACHAO!", "sub": "Har boond keemti hai", "photo": "earth",
            "size": 520, "col": SAVE, "chapter": "Paani bachao", "short": "Paani bachao"},
    "save": {"tpl": "list", "title": "PAANI KAISE BACHAAYEIN?", "obj": "earth", "obj_size": 420, "glow": "#4FC3F7",
             "col": SAVE,
             "items": [{"text": "Meetha paani kam hai: har boond keemti!", "at": "keemti"},
                       {"text": "Brush karte waqt nal band", "at": "brush"},
                       {"text": "Tapakta nal? Bade logon ko batao", "at": "tapak"},
                       {"text": "Bacha saaf paani paudhon ko", "at": "bacha"},
                       {"text": "Baarish ka paani jama karo", "at": "baarish"}]},
    "quiz": {"tpl": "quiz", "q": "BAADAL KIS CHEEZ SE BANTE HAIN?", "options": ["DHUAAN", "RUI", "NANHI BOONDEIN"],
             "answer": 2, "ask": "dhuein", "reveal": "line2", "count": 3, "bg_photo": "cloud", "chapter": "Quiz time"},
    "quiz2": {"tpl": "quiz", "q": "PRITHVI KA ZYAADATAR PAANI KAHAAN HAI?", "options": ["NADI", "SAMUNDAR", "BAADAL"],
              "answer": 1, "ask": "nadiyon", "reveal": "line2", "count": 3, "bg_photo": "ocean"},
    "recap": {"tpl": "list", "title": "YAAD RAKHO!", "chapter": "Yaad rakho", "obj": "earth", "obj_size": 420,
              "glow": "#4FC3F7", "col": "#FFD23F",
              "items": [{"text": "Suraj se bhaap", "at": "suraj"},
                        {"text": "Bhaap se baadal", "at": "bhaap#2"},
                        {"text": "Baadal se baarish", "at": "baadal#2"},
                        {"text": "Nadi se phir samundar", "at": "nadiyaan"},
                        {"text": "Har boond keemti: paani bachao!", "at": "keemti", "col": SAVE}]},
    "end": {"tpl": "end", "at": "subscribe"},
}


def music_hits(tl, kw):
    """Riser + soft boom under the biggest reveals."""
    return [kw(tl, "sea", "sattaanve"), kw(tl, "cycle", "jal")]
