"""Long video (16:9): "Prithvi ke andar kya hai?" — a journey from the surface to the centre of the Earth, for kids
5-10 and their parents.

FORMAT = "long" (1920x1080, 30 fps, scene templates from engine/long.js), built like episodes/photosynthesis.py.
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari, numbers written as words).
Chapter cards, the aurora photo, the quizzes and the recap are templates (SCENES below); everything else is drawn
in episodes/earth_inside.js: the cut-away Earth, the four "dig" reveals (each one a different style), the depth
meter on the left (0 -> 6,371 km), wave paths, plates, the magnetic field and the end card with LIKE + SUBSCRIBE.
The layer diagrams are drawn, not to scale (the crust is drawn thicker than it really is so it can be seen).

Facts used (checked Dec 2026; kept simple, few numbers, "lagbhag" where rounded):
  - the Earth's layers are like a boiled egg: the crust is the shell, the mantle the white, the core the yolk; the
    crust is brittle and "only skin deep"; oceanic crust about 5 km, continental crust about 30 km on average and up
    to about 100 km under large mountain ranges; mantle about 2,900 km thick, semi-solid rock; core of iron and
    nickel: a liquid outer core about 2,200 km thick and a solid inner core about 1,250 km thick; as the Earth
    rotates the liquid outer core spins and makes the Earth's magnetic field; the outer layer is broken into plates
    that move over a slowly flowing layer of the mantle (USGS, "This Dynamic Earth: Inside the Earth")
  - oceanic crust about 5-10 km, continental crust up to about 70 km thick (National Geographic Education, "Crust");
    the mantle is about 2,900 km thick, mostly solid rock that moves very slowly over millions of years, the largest
    part of the Earth (about 84% of its volume); magma is molten or partly molten rock below the surface
    (National Geographic Education, "Mantle", "Magma"); said as "lagbhag 5 se 10" and "lagbhag 70 kilometre tak"
  - the outer core is liquid iron and nickel, about 2,200 km thick; the inner core is solid, about 5,200 degrees C,
    about as hot as the surface of the Sun, and stays solid because of the huge pressure on it; the swirling outer
    core makes the magnetic field; we know about the core by measuring seismic waves (National Geographic
    Education, "Core"; NASA Space Place, "What is inside the Earth?")
  - the Earth's mean radius is about 6,371 km (NASA Earth fact sheet); said as "lagbhag 6,400 kilometre"
  - the deepest hole people have dug, the Kola Superdeep Borehole in Russia, is about 12.2 km deep (Scientific
    American, "How deep is the deepest hole in the world?"); said as "lagbhag 12 kilometre"
  - seismic waves change speed and bend at the boundaries between layers; S-waves cannot pass through the liquid
    outer core, which is how scientists know it is liquid; seismometers around the world record the waves, and
    seismic tomography is "sort of like taking a CAT scan of the Earth" (IRIS/EarthScope, "Exploring the Earth
    using seismology"; British Geological Survey, "Earth structure")
  - tectonic plates move roughly at the rate fingernails grow (USGS FAQ, "How fast do tectonic plates move?")
  - the Indian plate hit Asia about 40-50 million years ago, the collision pushed up the Himalaya, and India is still
    pushing into Asia, so the Himalaya still rise a few millimetres a year (USGS, "This Dynamic Earth: The Himalayas";
    National Geographic Education, "Himalaya"); said as "karodon saal pehle" and "har saal thoda sa"
  - most volcanoes and earthquakes happen at plate boundaries; magma that reaches the surface is lava, and it cools
    into new rock (USGS, "This Dynamic Earth: Understanding plate motions"; National Geographic Education, "Lava")
  - Earth's magnetic field protects us from most of the Sun's energetic particles; near the poles they light up
    the sky as auroras; a compass needle lines up with the magnetic field and points north (NASA Space Place,
    "What is an aurora?"; British Geological Survey, "The Earth's magnetic field")

Sources: USGS (This Dynamic Earth, FAQ), National Geographic Education, NASA Space Place, NASA Earth fact sheet,
IRIS/EarthScope, British Geological Survey, Scientific American.
"""

TITLE = "Prithvi ke andar kya hai?"
OUT_NAME = "prithvi_ke_andar_kya_hai.mp4"
SLUG = "earth_inside"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Zameen mein seedha neeche khodte jaayein, toh kya milega?",
     "जमीन में सीधा नीचे खोदते जाएं, तो क्या मिलेगा?"),
    ("hook", "End mein mazedaar quiz hai, dekhte hain tum kitne jawab de paate ho!",
     "एंड में मजेदार क्विज है, देखते हैं तुम कितने जवाब दे पाते हो!"),
    ("hook", "Insaanon ka khoda sabse gehra gaddha, lagbhag 12 kilometre gehra hai.",
     "इंसानों का खोदा सबसे गहरा गड्ढा, लगभग बारह किलोमीटर गहरा है।"),
    ("hook", "Lekin Prithvi ka centre, lagbhag 6,400 kilometre neeche hai!",
     "लेकिन पृथ्वी का सेंटर, लगभग छह हजार चार सौ किलोमीटर नीचे है!"),
    ("title", "Chalo, aaj Prithvi ke andar ka safar karte hain!",
     "चलो, आज पृथ्वी के अंदर का सफर करते हैं!"),
    # ---- chapter 1: the Earth is like an egg
    ("ch1", "Prithvi ki banaawat, bilkul ek uble ande jaisi hai!",
     "पृथ्वी की बनावट, बिल्कुल एक उबले अंडे जैसी है!"),
    ("egg", "Ande mein patla chhilka, safed hissa, aur peeli zardi hoti hai.",
     "अंडे में पतला छिलका, सफेद हिस्सा, और पीली जरदी होती है।"),
    ("egg", "Prithvi ka chhilka hai crust, aur safed hissa hai mantle.",
     "पृथ्वी का छिलका है क्रस्ट, और सफेद हिस्सा है मेंटल।"),
    ("egg", "Beech mein hai core, zardi jaisa! Iske bhi do hisse hain.",
     "बीच में है कोर, जरदी जैसा! इसके भी दो हिस्से हैं।"),
    ("egg", "Yaani Prithvi ki kul chaar parten hain! Chalo, ek ek karke neeche chalte hain.",
     "यानी पृथ्वी की कुल चार परतें हैं! चलो, एक एक करके नीचे चलते हैं।"),
    # ---- chapter 2: the crust
    ("dig1", "Sabse upar ki parat hai crust. Isi par hum sab rehte hain!",
     "सबसे ऊपर की परत है क्रस्ट। इसी पर हम सब रहते हैं!"),
    ("crust", "Pahaad, maidaan, nadiyaan, aur samundar ka tala, sab crust par hain.",
     "पहाड़, मैदान, नदियां, और समुंदर का तला, सब क्रस्ट पर हैं।"),
    ("crust", "Samundar ke neeche ye lagbhag 5 se 10 kilometre moti hai, aur bade pahaadon ke neeche, 70 kilometre tak!",
     "समुंदर के नीचे ये लगभग पांच से दस किलोमीटर मोटी है, और बड़े पहाड़ों के नीचे, सत्तर किलोमीटर तक!"),
    ("thin", "Sunne mein bahut lagta hai na?",
     "सुनने में बहुत लगता है ना?"),
    ("thin", "Lekin puri Prithvi ke saamne, crust seb ke chhilke jitni patli hai!",
     "लेकिन पूरी पृथ्वी के सामने, क्रस्ट सेब के छिलके जितनी पतली है!"),
    # ---- chapter 3: the mantle
    ("dig2", "Aur neeche kya hoga? Chalo, crust ke paar chalte hain!",
     "और नीचे क्या होगा? चलो, क्रस्ट के पार चलते हैं!"),
    ("mantle", "Ye hai mantle, Prithvi ki sabse moti parat, lagbhag 2,900 kilometre!",
     "ये है मेंटल, पृथ्वी की सबसे मोटी परत, लगभग दो हजार नौ सौ किलोमीटर!"),
    ("mantle", "Ye garam, thos chattanen hain, jo bahut dheere dheere khisakti hain.",
     "ये गरम, ठोस चट्टानें हैं, जो बहुत धीरे धीरे खिसकती हैं।"),
    ("magma", "Kahin kahin chattan pighal jaati hai. Is pighli chattan ko kehte hain magma!",
     "कहीं कहीं चट्टान पिघल जाती है। इस पिघली चट्टान को कहते हैं मैग्मा!"),
    # ---- chapter 4: the core
    ("dig3", "Aur neeche kya hai? Yahan garmi aur badh jaati hai!",
     "और नीचे क्या है? यहां गर्मी और बढ़ जाती है!"),
    ("outer", "Ye hai bahari core, pighli dhaatu ka ek samundar!",
     "ये है बाहरी कोर, पिघली धातु का एक समुंदर!"),
    ("outer", "Ye zyaadatar loha aur nickel hai, lagbhag 2,200 kilometre moti parat.",
     "ये ज्यादातर लोहा और निकल है, लगभग दो हजार दो सौ किलोमीटर मोटी परत।"),
    ("outer", "Ye pighla loha hamesha ghoomta rehta hai. Ye baat yaad rakhna!",
     "ये पिघला लोहा हमेशा घूमता रहता है। ये बात याद रखना!"),
    ("dig4", "Aur bilkul beech mein kya hai?",
     "और बिल्कुल बीच में क्या है?"),
    ("inner", "Andar ka core! Ye loha aur nickel ki ek thos gend hai.",
     "अंदर का कोर! ये लोहे और निकल की एक ठोस गेंद है।"),
    ("inner", "Ye lagbhag Suraj ki satah jitna garam hai!",
     "ये लगभग सूरज की सतह जितना गरम है!"),
    ("inner", "Phir bhi ye pighalta nahi, kyunki upar ki parten ise zor se dabaati hain!",
     "फिर भी ये पिघलता नहीं, क्योंकि ऊपर की परतें इसे जोर से दबाती हैं!"),
    ("inner", "Hum pahunch gaye Prithvi ke centre par, lagbhag 6,400 kilometre neeche!",
     "हम पहुंच गए पृथ्वी के सेंटर पर, लगभग छह हजार चार सौ किलोमीटर नीचे!"),
    # ---- chapter 5: how do we know?
    ("ch5", "Ruko! Wahan tak toh koi gaya hi nahi. Phir ye pata kaise chala?",
     "रुको! वहां तक तो कोई गया ही नहीं। फिर ये पता कैसे चला?"),
    ("waves", "Bhookamp ke waqt, zameen ke andar lehrein chalti hain.",
     "भूकंप के वक्त, जमीन के अंदर लहरें चलती हैं।"),
    ("waves", "Har parat mein ye alag raftaar se chalti hain, aur mud jaati hain.",
     "हर परत में ये अलग रफ्तार से चलती हैं, और मुड़ जाती हैं।"),
    ("waves", "Kuch lehrein pighli dhaatu ke paar nahi jaatin. Isi se pata chala, ki bahari core pighla hai!",
     "कुछ लहरें पिघली धातु के पार नहीं जातीं। इसी से पता चला, कि बाहरी कोर पिघला है!"),
    ("waves", "Machines in lehron ko record karti hain. Ye Prithvi ka X-ray jaisa hai!",
     "मशीनें इन लहरों को रिकॉर्ड करती हैं। ये पृथ्वी का एक्सरे जैसा है!"),
    # ---- chapter 6: moving plates, Himalaya, volcanoes and earthquakes
    ("ch6", "Ab ek mazedaar raaz! Zameen ke tukde chalte hain!",
     "अब एक मजेदार राज! जमीन के टुकड़े चलते हैं!"),
    ("plates", "Prithvi ki upari parat, bade tukdon mein bati hai. Inhe kehte hain plates.",
     "पृथ्वी की ऊपरी परत, बड़े टुकड़ों में बंटी है। इन्हें कहते हैं प्लेट्स।"),
    ("plates", "Ye plates, neeche ke garam mantle par, dheere dheere khisakti rehti hain.",
     "ये प्लेट्स, नीचे के गरम मेंटल पर, धीरे धीरे खिसकती रहती हैं।"),
    ("nail", "Kitni dheere? Lagbhag utni, jitni tezi se tumhare naakhun badhte hain!",
     "कितनी धीरे? लगभग उतनी, जितनी तेजी से तुम्हारे नाखून बढ़ते हैं!"),
    ("india", "Karodon saal pehle, Bharat ki plate khisak kar Asia se takra gayi.",
     "करोड़ों साल पहले, भारत की प्लेट खिसक कर एशिया से टकरा गई।"),
    ("india", "Is takkar se zameen upar uthi, aur Himalaya parvat bana!",
     "इस टक्कर से जमीन ऊपर उठी, और हिमालय पर्वत बना!"),
    ("himalaya", "Bharat ki plate aaj bhi Asia ko dhakel rahi hai.",
     "भारत की प्लेट आज भी एशिया को धकेल रही है।"),
    ("himalaya", "Isliye Himalaya aaj bhi, har saal thoda sa upar uthta hai!",
     "इसलिए हिमालय आज भी, हर साल थोड़ा सा ऊपर उठता है!"),
    ("volcano", "Prithvi apni andar ki garmi, bahar kaise nikaalti hai?",
     "पृथ्वी अपनी अंदर की गर्मी, बाहर कैसे निकालती है?"),
    ("volcano", "Kabhi kabhi magma, daraaron se bahar aa jaata hai. Ye hai jwalamukhi!",
     "कभी कभी मैग्मा, दरारों से बाहर आ जाता है। ये है ज्वालामुखी!"),
    ("volcano", "Bahar aakar ise lava kehte hain. Thanda hokar, ye nayi chattan ban jaata hai!",
     "बाहर आकर इसे लावा कहते हैं। ठंडा होकर, ये नई चट्टान बन जाता है!"),
    ("quake", "Jab plates achaanak khisakti hain, toh zameen hilti hai. Ye hai bhookamp!",
     "जब प्लेट्स अचानक खिसकती हैं, तो जमीन हिलती है। ये है भूकंप!"),
    ("quake", "Zyaadatar bhookamp aur jwalamukhi, plates ke kinaaron par hote hain.",
     "ज्यादातर भूकंप और ज्वालामुखी, प्लेट्स के किनारों पर होते हैं।"),
    ("quake", "Vaigyanik in par nazar rakhte hain, taaki hum surakshit rahein.",
     "वैज्ञानिक इन पर नजर रखते हैं, ताकि हम सुरक्षित रहें।"),
    # ---- chapter 7: the magnetic shield
    ("ch7", "Ab milo Prithvi ke ek anokhe kavach se!",
     "अब मिलो पृथ्वी के एक अनोखे कवच से!"),
    ("magnet", "Bahari core ka ghoomta pighla loha yaad hai?",
     "बाहरी कोर का घूमता पिघला लोहा याद है?"),
    ("magnet", "Wahi Prithvi ko ek bahut bada magnet bana deta hai!",
     "वही पृथ्वी को एक बहुत बड़ा मैग्नेट बना देता है!"),
    ("magnet", "Isiliye compass ki sui, hamesha uttar ki taraf ishaara karti hai.",
     "इसीलिए कंपास की सुई, हमेशा उत्तर की तरफ इशारा करती है।"),
    ("shield", "Ye magnetic shakti, Prithvi ke chaaron taraf ek adrishya kavach banati hai.",
     "ये मैग्नेटिक शक्ति, पृथ्वी के चारों तरफ एक अदृश्य कवच बनाती है।"),
    ("shield", "Ye kavach, Suraj se aane waale tez kanon se hamein bachata hai!",
     "ये कवच, सूरज से आने वाले तेज कणों से हमें बचाता है!"),
    ("aurora", "Dhruvon ke paas, ye kan aasmaan mein rang birangi roshni banaate hain.",
     "ध्रुवों के पास, ये कण आसमान में रंग बिरंगी रोशनी बनाते हैं।"),
    ("aurora", "Ise kehte hain aurora! Kitna sundar hai na?",
     "इसे कहते हैं औरोरा! कितना सुंदर है ना?"),
    # ---- chapter 8: a safe home demo
    ("ch8", "Chalo, ghar par banaate hain apni Prithvi!",
     "चलो, घर पर बनाते हैं अपनी पृथ्वी!"),
    ("demo", "Bade logon ki madad se, ek anda ubaalo. Garam paani aur chaaku, sirf bade chhuenge!",
     "बड़े लोगों की मदद से, एक अंडा उबालो। गरम पानी और चाकू, सिर्फ बड़े छुएंगे!"),
    ("demo", "Thanda hone par, bade use beech se kaatein. Chhilka crust, safed hissa mantle, aur zardi core!",
     "ठंडा होने पर, बड़े उसे बीच से काटें। छिलका क्रस्ट, सफेद हिस्सा मेंटल, और जरदी कोर!"),
    ("demo", "Clay se bhi bana sakte ho! Ek gend par, alag alag rang ki parten lapeto, aur bade use aadha kaatein.",
     "क्ले से भी बना सकते हो! एक गेंद पर, अलग अलग रंग की परतें लपेटो, और बड़े उसे आधा काटें।"),
    # ---- quiz, recap, end
    ("quiz", "Quiz time! Batao, hum Prithvi ki kis parat par rehte hain? Crust, mantle, ya core?",
     "क्विज टाइम! बताओ, हम पृथ्वी की किस परत पर रहते हैं? क्रस्ट, मेंटल, या कोर?"),
    ("quiz", "Sahi jawab, crust! Ande ke chhilke jaisi patli parat.",
     "सही जवाब, क्रस्ट! अंडे के छिलके जैसी पतली परत।"),
    ("quiz2", "Doosra sawaal! Bahari core kis cheez ka bana hai? Paani, pighla loha, ya ret?",
     "दूसरा सवाल! बाहरी कोर किस चीज का बना है? पानी, पिघला लोहा, या रेत?"),
    ("quiz2", "Sahi jawab, pighla loha! Yahi Prithvi ko magnet banata hai.",
     "सही जवाब, पिघला लोहा! यही पृथ्वी को मैग्नेट बनाता है।"),
    ("quiz3", "Teesra sawaal! Himalaya kaise bana? Baarish se, plates ki takkar se, ya hawa se?",
     "तीसरा सवाल! हिमालय कैसे बना? बारिश से, प्लेट्स की टक्कर से, या हवा से?"),
    ("quiz3", "Sahi jawab, plates ki takkar se! Wo aaj bhi upar uth raha hai.",
     "सही जवाब, प्लेट्स की टक्कर से! वो आज भी ऊपर उठ रहा है।"),
    ("score", "Teeno jawab sahi? Shaabaash, tum toh Prithvi expert ho!",
     "तीनों जवाब सही? शाबाश, तुम तो पृथ्वी एक्सपर्ट हो!"),
    ("recap", "Toh yaad rakho! Prithvi ki chaar parten hain, crust, mantle, bahari core, aur andar ka core.",
     "तो याद रखो! पृथ्वी की चार परतें हैं, क्रस्ट, मेंटल, बाहरी कोर, और अंदर का कोर।"),
    ("recap", "Chalti plates ne Himalaya banaya, aur inhi se bhookamp aur jwalamukhi aate hain.",
     "चलती प्लेट्स ने हिमालय बनाया, और इन्हीं से भूकंप और ज्वालामुखी आते हैं।"),
    ("recap", "Ghoomta pighla loha, Prithvi ko magnetic kavach deta hai!",
     "घूमता पिघला लोहा, पृथ्वी को मैग्नेटिक कवच देता है!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"prithvi", "zameen", "khodte", "quiz", "gaddha", "centre", "ande", "anda", "chhilka", "chhilke", "safed",
             "zardi", "crust", "mantle", "core", "parten", "parat", "chaar", "pahaad", "maidaan", "nadiyaan",
             "samundar", "seb", "chattanon", "chattanen", "chattan", "magma", "garmi", "pighli", "pighla", "dhaatu",
             "loha", "nickel", "suraj", "thos", "gend", "bhookamp", "lehrein", "lehron", "xray", "plates", "plate",
             "naakhun", "bharat", "asia", "himalaya", "takkar", "jwalamukhi", "lava", "magnet", "compass", "uttar",
             "kavach", "aurora", "clay", "like", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "earth": ("File:The Earth seen from Apollo 17.jpg", "Public domain", "NASA/Apollo 17 crew"),
    "sun": ("File:The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819.jpg", "Public domain", "NASA/SDO (AIA)"),
    "himalaya": ("File:Kanchenjunga from Pelling.jpg", "CC BY 4.0", "Sudipto2cool"),
    "river": ("File:Ganges River at Rishikesh.jpg", "CC BY 2.0", "Fred Hsu"),
    "ocean": ("File:Sea sky and clouds, Ibiza, Spain.jpg", "CC0", "Joselodos"),
    "fields": ("File:(1) Agriculture and rural farms of India.jpg", "CC BY 2.0", "Rajarshi MITRA"),
    "apple": ("File:Honeycrisp-Apple.jpg", "CC0", "Evan-Amos"),
    "egg": ("File:Egg upright.jpg", "Public domain", "Paolo Neo"),
    "egg_cut": ("File:Overcooked hardboiled egg cut in half.jpg", "CC0", "Ll1324"),
    "aurora": ("File:Aurora borealis over Eielson Air Force Base, Alaska.jpg", "Public domain", "United States Air Force photo by Senior Airman Joshua Strang"),
    "lava": ("File:Lava Fountains and Lava Flows at Piton de la Fournaise 2016.jpg", "CC BY 3.0", "Martin Mergili (BOKU University, Vienna)"),
    "pahoehoe": ("File:Pahoehoe toe.jpg", "Public domain", "USGS Hawaiian Volcano Observatory"),
    "coollava": ("File:Creeping Hot (49818375707).jpg", "CC BY 2.0", "G. Lamar"),
    "compass": ("File:Needle in compass.jpg", "CC BY 4.0", "Gabriel Fredrick Sindahnai"),
    "plates": ("File:Plates tect2 en.svg", "Public domain", "Map: USGS; description: Scott Nash"),
}
# A short piece of a video, used as frames assets/earth_inside/vlava_000.jpg ... vlava_089.jpg (S.volcano plays them;
# without them it shows the 'lava' photo). Kept out of ASSETS because fetch_assets.py reads only photos. To remake them,
# download the video from Commons and run:  ffmpeg -ss 11 -t 6 -i video.webm -vf fps=15,scale=1280:-2 -q:v 4 -start_number 0 vlava_%03d.jpg
VIDEO_ASSETS = {
    "vlava": ("File:April 22, 2025 — Kīlauea Episode 18 Lava Fountaining Video.webm", "Public domain",
              "USGS video by H. Winslow and M. Patrick"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
# per-line seeds and speeds, chosen by faster-whisper checks of every line (others: seed 7, speed 1.05).
# Voice text avoids ':' (F5 voices it as a breathy 'h'); commas instead.
F5_SEEDS = {4: 11, 11: 13, 36: 11}   # 4: चलो was dropped, 11: पहाड़ was dropped, 36: कितनी stuttered
F5_SPEEDS = {15: 0.9, 19: 0.9, 23: 0.9, 61: 0.9, 66: 0.9,   # slower for a short word at a line start (और, दूसरा, तो)
             4: 0.9, 11: 0.95, 16: 0.9, 20: 0.9, 60: 0.95}  # 16/20: है was dropped, 60: क्रस्ट (the quiz answer) was dropped
PAUSE = {[l[0] for l in LINES].index(q): 3.4 for q in ("quiz", "quiz2", "quiz3")}   # quiz: thinking time after the question
GAP, SCENE_GAP = 0.26, 0.42           # a little more air between lines than longform.TIMING (kids 5-10)
HOLD = {"egg": 0.4, "dig4": 0.4, "inner": 0.5, "waves": 0.4, "india": 0.4}   # a moment to see the diagram

CRUST, MANTLE, OUTER, INNER = "#C8A27A", "#FF7A2F", "#FFB52E", "#FFF2A8"
WAVE, PLATE, MAG, DEMO = "#4FC3F7", "#FF8A65", "#7CF2D8", "#CE93D8"
SCENES = {
    "hook": {"chapter": "Intro"},                                         # drawn in earth_inside.js (S.hook)
    "title": {},                                                          # S.title: the cut-away Earth opens
    "ch1": {"tpl": "chapter", "num": 1, "title": "PRITHVI EK ANDA?", "sub": "Chhilka, safed hissa aur zardi",
            "photo": "egg_cut", "obj_fit": "photo", "z": 1.5, "cx": 0.262, "cy": 0.42, "col": INNER,
            "chapter": "Prithvi ek uble ande jaisi", "short": "Anda model"},
    "egg": {},                                                            # S.egg: the cut egg next to the cut Earth
    "dig1": {"chapter": "Crust: hamari zameen", "num": 2, "short": "Crust", "col": CRUST},     # S.dig1: scroll down
    "crust": {},
    "thin": {},
    "dig2": {"chapter": "Mantle: garam chattanen", "num": 3, "short": "Mantle", "col": MANTLE},  # S.dig2: drill + ?
    "mantle": {},
    "magma": {},
    "dig3": {"chapter": "Core: pighla aur thos loha", "num": 4, "short": "Core", "col": OUTER},  # S.dig3: zoom + iris
    "outer": {},
    "dig4": {},                                                           # S.dig4: fast tunnel + flash
    "inner": {},
    "ch5": {"tpl": "chapter", "num": 5, "title": "KAISE PATA CHALA?", "sub": "Bhookamp ki lehrein, Prithvi ka X-ray",
            "photo": "earth", "size": 520, "col": WAVE, "chapter": "Bina khode kaise pata chala?", "short": "Lehrein"},
    "waves": {},
    "ch6": {"tpl": "chapter", "num": 6, "title": "CHALTI PLATES", "sub": "Himalaya, jwalamukhi aur bhookamp",
            "photo": "himalaya", "obj_fit": "photo", "z": 1.5, "cx": 0.6, "cy": 0.52, "col": PLATE,
            "chapter": "Chalti plates: Himalaya, jwalamukhi, bhookamp", "short": "Plates"},
    "plates": {},
    "nail": {},
    "india": {},
    "himalaya": {},
    "volcano": {},
    "quake": {},
    "ch7": {"tpl": "chapter", "num": 7, "title": "PRITHVI KA KAVACH", "sub": "Magnet, compass aur aurora",
            "photo": "aurora", "obj_fit": "photo", "z": 1.3, "cx": 0.5, "cy": 0.45, "col": MAG,
            "chapter": "Magnetic kavach aur aurora", "short": "Kavach"},
    "magnet": {},
    "shield": {},
    "aurora": {"tpl": "photo", "photo": "aurora", "cam": [[0.5, 0.45, 1.0], [0.52, 0.4, 1.14]],
               "headline": {"text": "AURORA!", "at": "aurora", "col": MAG},
               "label": {"text": "DHRUVON KE PAAS", "sub": "ALASKA, AMERICA", "at": "dhruvon", "col": MAG}},
    "ch8": {"tpl": "chapter", "num": 8, "title": "GHAR PAR PRAYOG", "sub": "Ubla anda aur clay ki Prithvi",
            "photo": "egg_cut", "obj_fit": "photo", "z": 1.5, "cx": 0.262, "cy": 0.42, "col": DEMO,
            "chapter": "Ghar par prayog", "short": "Prayog"},
    "demo": {},
    "quiz": {"tpl": "quiz", "q": "HUM PRITHVI KI KIS PARAT PAR REHTE HAIN?",
             "options": ["CRUST", "MANTLE", "CORE"], "answer": 0, "ask": "crust", "reveal": "line2",
             "count": 3, "bg_photo": "fields", "chapter": "Quiz time",
             "explain": {"text": "ANDE KE CHHILKE JAISI PATLI PARAT", "at": "ande"}},
    "quiz2": {"tpl": "quiz", "q": "BAHARI CORE KIS CHEEZ KA BANA HAI?",
              "options": ["PAANI", "PIGHLA LOHA", "RET"], "answer": 1, "ask": "paani", "reveal": "line2",
              "count": 3, "bg_photo": "lava",
              "explain": {"text": "LOHA + NICKEL = PRITHVI KA MAGNET", "at": "yahi"}},
    "quiz3": {"tpl": "quiz", "q": "HIMALAYA KAISE BANA?",
              "options": ["BAARISH SE", "PLATES KI TAKKAR SE", "HAWA SE"], "answer": 1, "ask": "baarish",
              "reveal": "line2", "count": 3, "bg_photo": "himalaya",
              "explain": {"text": "AAJ BHI UPAR UTH RAHA HAI!", "at": "aaj"}},
    "score": {},
    "recap": {"tpl": "list", "title": "YAAD RAKHO!", "chapter": "Yaad rakho", "bg_photo": "earth", "col": "#FFD23F",
              "items": [{"text": "4 parten: crust, mantle, bahari core, andar ka core", "at": "chaar", "col": MANTLE},
                        {"text": "Chalti plates: Himalaya, bhookamp, jwalamukhi", "at": "chalti", "col": PLATE},
                        {"text": "Ghoomta pighla loha = magnetic kavach", "at": "ghoomta", "col": MAG}]},
    "end": {"tpl": "end", "at": "subscribe", "bg_photo": "earth"},       # S.end (earth_inside.js) adds the LIKE tap
}


def music_hits(tl, kw):
    """Riser + soft boom under the biggest reveals: the centre of the Earth and the magnet."""
    return [kw(tl, "inner", "pahunch"), kw(tl, "magnet", "magnet")]


def sfx(put, tl, kw, M):
    """the like tap on the end card (the subscribe tap comes from the end template's own sound)"""
    t = kw(tl, "end", "like")
    put(M.pop(0.15), t - 0.2)
    put(M.click(0.4), t + 0.45)
