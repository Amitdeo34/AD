"""Long video (16:9): "Bijli hamare ghar tak kaise aati hai?" — a journey with electricity, from the power plant to
the bulb in your room: the generator (a magnet spinning past coils of wire), what turns it (steam from coal or gas,
falling water at a dam, wind; solar panels need no spinning), India's electricity (mostly coal, solar and wind growing
fast; Bhadla solar park, Bhakra dam), the transformer and the tall towers, the substation and the pole transformer,
the meter, the hidden wires, copper and plastic, the circuit and the switch, electrical safety, saving electricity and
a safe balloon test at home, for kids 5-10 and their parents.

FORMAT = "long" (1920x1080, 30 fps, scene templates from engine/long.js), built like episodes/airplane.py.
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari, numbers written as words).
The quizzes and the recap list are templates (SCENES below); everything else is drawn in episodes/electricity.js:
real photos of power plants, cooling towers, a dam, wind turbines, solar panels, transmission towers, a substation,
a pole transformer, a meter, a switchboard, a cable cut open, a bulb and a kite, a NASA satellite photo of Bhadla, and
a few simple drawn diagrams (a generator with a spinning magnet, the steam-to-generator chain, the step-up and
step-down transformers, a wall with hidden wires, a circuit with a cell, wires, a switch and a bulb, a balloon with
charges). The chapter cards are one "Bijli ka safar" route map: eight stations with real photos, and a glowing
spark that travels one station further at every chapter. Before each part a curiosity beat (a question, a "?", a
dark frame or a close-up), then the reveal, each in a different style. No shocks, sparks from sockets, fires,
injuries or accidents are shown; no company or brand is named in the voice, the title or the tags.

Facts used (checked Dec 2026; kept simple, "lagbhag" where rounded):
  - a generator makes electricity when a magnet moves around a coil of wire, or a coil of wire moves around a magnet;
    this pushes the electrons in the wire (U.S. Energy Information Administration (EIA) Energy Kids, "Science of
    electricity"); Faraday found that moving a magnet inside a coil of wire induces an electric current (EIA, Energy
    Explained, "How electricity is generated")
  - most electricity comes from power plants that use a turbine to drive the generator: in steam turbines a fuel
    such as coal or natural gas is burned to heat water into steam that spins the turbine; hydroelectric turbines use
    the force of moving water; wind turbines use the power in the wind to move the rotor blades; solar photovoltaic
    cells convert sunlight directly into electricity, with no turbine (EIA, "How electricity is generated")
  - coal-based power plants make about 74% of India's electricity (Press Information Bureau (PIB), Ministry of Coal,
    March 2025; the 2025 year-end review gives about 72% for 2024-25): said "lagbhag teen chauthaai"
  - solar and wind are growing fast: India's solar capacity rose from 2.82 GW in March 2014 to 150.26 GW in March
    2026 (about 53 times), wind from 21.04 GW to 56.09 GW (PIB, Ministry of New and Renewable Energy (MNRE), 2026);
    the bars on screen are drawn to that scale, with no number in the voice
  - Bhadla Solar Park, near Phalodi in western Rajasthan (Thar desert), covers more than 5,700 hectares and is
    "among the largest solar parks in the world"; the photo is NASA's Landsat 8 image of 26 January 2022 (NASA Earth
    Observatory, "Soaking Up Sun in the Thar Desert", 2022)
  - Bhakra dam stands across the Sutlej river near Bhakra village, Bilaspur district, Himachal Pradesh; it was built
    from 1948 to 1963 for irrigation and power, and its water drives the turbines of two power houses (Bhakra Beas
    Management Board, "Bhakra"; BBMB tariff petition to the Central Electricity Regulatory Commission)
  - a transformer adjusts the voltage ("electrical pressure", said "bijli ka zor") of electricity in power lines;
    higher-voltage electricity makes long-distance transmission more efficient, so less is wasted on the way;
    high-voltage lines hang between tall metal towers; substations lower the voltage; lower-voltage electricity is
    safer to use in homes (EIA Energy Kids, "Science of electricity"; EIA, Energy Explained, "Delivery to
    consumers"); at the plant giant transformers step the voltage up for travel with minimal loss, substations step
    it down, and the smaller transformers on poles near homes ("metal buckets on electric poles") step it down one
    final time to household levels (Penn State Extension, "From Power Plant to Plug")
  - electric utilities use meters to measure how much electricity their customers use (EIA Energy Kids, "Science of
    electricity")
  - metals such as copper have loosely held electrons and carry electricity (EIA Energy Kids); copper is a conductor
    and plastic an insulator, so wires are copper with a plastic cover (Yale-New Haven Teachers Institute,
    "Conductors vs. Insulators"; University of Colorado Boulder, TeachEngineering, "Will It Conduct?")
  - electricity needs a complete path, a circuit; the on-off switch closes (on) or opens (off) the circuit, and
    opening it stops the flow (EIA Energy Kids, "Science of electricity")
  - safety: never put fingers or objects in sockets (U.S. Consumer Product Safety Commission, home safety checklist:
    children can be shocked when they play with uncovered outlets; University of Iowa Health Care, "Electrical safety
    tips"); never touch anything electrical with wet hands (Energy Safe Victoria, "Using electricity safely";
    Missouri Public Service Commission, "Always play it safe around electricity"); assume a fallen power line is live,
    stay far away and tell an adult; do not play around boxes that contain transformers (University of Illinois
    Extension, "Safety talks for children"); never fly a kite near power lines (NASA Glenn Research Center,
    Beginner's Guide to Aeronautics, "Kite Safety"; University of Illinois Extension: electricity can travel down
    kite strings)
  - saving: turning the lights off when leaving the room conserves energy (EIA Energy Kids, "Saving energy")
  - balloon test: rubbing a balloon on hair moves electrons from the hair to the balloon (NSTA, "What is static
    electricity and how can I see its effects?"); the charged balloon sticks to a wall (Scientific American, Bring
    Science Home, "Attraction with static electricity") and lifts small bits of paper (Michigan State University
    Extension, 4-H "Teaching science: static electricity"); it works best in dry weather (Utah Education Network
    lesson); the task is done with a grown-up, and home electricity is never used for experiments
"""

TITLE = "Bijli hamare ghar tak kaise aati hai?"
OUT_NAME = "bijli_hamare_ghar_tak_kaise_aati_hai.mp4"
SLUG = "electricity"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Switch dabaya... aur bulb jal gaya! Par ye bijli aayi kahan se?",
     "स्विच दबाया, और बल्ब जल गया! पर ये बिजली आई कहाँ से?"),
    ("hook", "End mein mazedaar quiz hai, dekhte hain tum kitne jawab de paate ho!",
     "एंड में मजेदार क्विज है, देखते हैं तुम कितने जवाब दे पाते हो!"),
    ("title", "Chalo, bijli ke saath safar karte hain, power plant se tumhare kamre ke bulb tak!",
     "चलो, बिजली के साथ सफर करते हैं, पावर प्लांट से तुम्हारे कमरे के बल्ब तक!"),
    # ---- chapter 1: the power plant and the generator
    ("st1", "Safar ka pehla station, power plant! Yahan bijli banti kaise hai?",
     "सफर का पहला स्टेशन, पावर प्लांट! यहाँ बिजली बनती कैसे है?"),
    ("plant", "Power plant ke andar hoti hai ek badi machine, generator!",
     "पावर प्लांट के अंदर होती है एक बड़ी मशीन, जनरेटर!"),
    ("gen", "Generator mein ek bada magnet hota hai, aur gol gol lipta taambe ka taar.",
     "जनरेटर में एक बड़ा मैग्नेट होता है, और गोल गोल लिपटा ताँबे का तार।"),
    ("gen", "Jab magnet taar ke paas tez ghoomta hai, toh taar mein bijli chal padti hai!",
     "जब मैग्नेट तार के पास तेज घूमता है, तो तार में बिजली चल पड़ती है!"),
    ("gen", "Yahi hai bijli banane ka raaz! Ghoomta magnet, aur taar.",
     "यही है बिजली बनाने का राज! घूमता मैग्नेट, और तार।"),
    # ---- chapter 2: what turns the generator
    ("st2", "Itne bade generator ko, ghumaata kaun hai?",
     "इतने बड़े जनरेटर को, घुमाता कौन है?"),
    ("steam", "Thermal power plant mein, koyla ya gas jalaakar, paani ko bhaap banaate hain.",
     "थर्मल पावर प्लांट में, कोयला या गैस जलाकर, पानी को भाप बनाते हैं।"),
    ("steam", "Tez bhaap ek pankhe jaisi turbine ko ghumaati hai, aur turbine ghumaati hai generator ko!",
     "तेज भाप एक पंखे जैसी टर्बाइन को घुमाती है, और टर्बाइन घुमाती है जनरेटर को!"),
    ("dam", "Dam se tezi se girta paani bhi, turbine ko ghuma deta hai.",
     "डैम से तेजी से गिरता पानी भी, टर्बाइन को घुमा देता है।"),
    ("wind", "Tez hawa bhi, bade bade pankhon wali wind turbine ko ghumaati hai!",
     "तेज हवा भी, बड़े बड़े पंखों वाली विंड टर्बाइन को घुमाती है!"),
    ("sun", "Solar panel sabse alag hain. Ye bina ghoome, seedhe dhoop se bijli banaate hain!",
     "सोलर पैनल सबसे अलग हैं, ये बिना घूमे, सीधे धूप से बिजली बनाते हैं!"),
    # ---- chapter 3: India's electricity
    ("st3", "Hamare Bharat mein, sabse zyada bijli kis cheez se banti hai?",
     "हमारे भारत में, सबसे ज्यादा बिजली किस चीज से बनती है?"),
    ("india", "Koyle se! Lagbhag teen chauthaai bijli, koyle wale power plant banaate hain.",
     "कोयले से! लगभग तीन चौथाई बिजली, कोयले वाले पावर प्लांट बनाते हैं।"),
    ("india", "Dhoop aur hawa wali bijli bhi, ab bahut tezi se badh rahi hai!",
     "धूप और हवा वाली बिजली भी, अब बहुत तेजी से बढ़ रही है!"),
    ("bhadla", "Rajasthan ke registaan mein hai Bhadla, duniya ke sabse bade solar parkon mein se ek!",
     "राजस्थान के रेगिस्तान में है भड़ला, दुनिया के सबसे बड़े सोलर पार्कों में से एक!"),
    ("bhadla", "Antariksh se li gayi is photo mein, neele hisse sab solar panel hain!",
     "अंतरिक्ष से ली गई इस फोटो में, नीले हिस्से सब सोलर पैनल हैं!"),
    ("bhakra", "Himachal mein, Satluj nadi par bana hai Bhakra dam.",
     "हिमाचल में, सतलुज नदी पर बना है भाखड़ा डैम।"),
    ("bhakra", "Iska paani bhi, turbine ghumaakar bijli banaata hai!",
     "इसका पानी भी, टर्बाइन घुमाकर बिजली बनाता है!"),
    # ---- chapter 4: the transformer, the towers, the substation and the pole
    ("st4", "Power plant toh bahut door hai. Bijli itni door tak kaise jaati hai?",
     "पावर प्लांट तो बहुत दूर है, बिजली इतनी दूर तक कैसे जाती है?"),
    ("stepup", "Plant ke paas, ek bada transformer, bijli ka zor bahut badha deta hai.",
     "प्लांट के पास, एक बड़ा ट्रांसफॉर्मर, बिजली का जोर बहुत बढ़ा देता है।"),
    ("stepup", "Bijli ke is zor ko kehte hain, voltage!",
     "बिजली के इस जोर को कहते हैं, वोल्टेज!"),
    ("towers", "Oonche oonche towers ki taarein, bijli ko bahut door tak le jaati hain.",
     "ऊँचे ऊँचे टावरों की तारें, बिजली को बहुत दूर तक ले जाती हैं।"),
    ("towers", "Zyada voltage par, raaste mein kam bijli bekaar jaati hai.",
     "ज्यादा वोल्टेज पर, रास्ते में कम बिजली बेकार जाती है।"),
    ("subst", "Shehar ke paas aata hai substation. Yahan voltage kam kiya jaata hai.",
     "शहर के पास आता है सबस्टेशन, यहाँ वोल्टेज कम किया जाता है।"),
    ("pole", "Gali ke khambe par laga ye dabba bhi, ek transformer hai.",
     "गली के खंभे पर लगा ये डब्बा भी, एक ट्रांसफॉर्मर है।"),
    ("pole", "Isse voltage aur kam hota hai. Ab bijli ghar ke liye taiyaar hai!",
     "इससे वोल्टेज और कम होता है, अब बिजली घर के लिए तैयार है!"),
    # ---- chapter 5: inside the home
    ("st5", "Ghar pahunchkar, bijli sabse pehle kahan jaati hai?",
     "घर पहुँचकर, बिजली सबसे पहले कहाँ जाती है?"),
    ("meter", "Meter mein! Meter ginta hai, ki humne kitni bijli kharch ki.",
     "मीटर में! मीटर गिनता है, कि हमने कितनी बिजली खर्च की।"),
    ("wires", "Deewaron ke andar chhupi taarein, bijli ko har kamre tak le jaati hain.",
     "दीवारों के अंदर छुपी तारें, बिजली को हर कमरे तक ले जाती हैं।"),
    ("wires", "Har kamre mein hota hai switchboard, jahan switch aur socket lage hote hain.",
     "हर कमरे में होता है स्विचबोर्ड, जहाँ स्विच और सॉकेट लगे होते हैं।"),
    ("copper", "Taar ke andar hota hai taamba. Taambe mein bijli aasaani se behti hai.",
     "तार के अंदर होता है ताँबा, ताँबे में बिजली आसानी से बहती है।"),
    ("copper", "Bahar ke plastic mein bijli nahi behti. Isse hum surakshit rehte hain!",
     "बाहर के प्लास्टिक में बिजली नहीं बहती, इससे हम सुरक्षित रहते हैं!"),
    # ---- chapter 6: the circuit
    ("st6", "Switch dabaate hi, bulb kaise jal jaata hai?",
     "स्विच दबाते ही, बल्ब कैसे जल जाता है?"),
    ("circuit", "Bijli sirf ek poore, gol raaste mein chalti hai. Ise kehte hain circuit!",
     "बिजली सिर्फ एक पूरे, गोल रास्ते में चलती है, इसे कहते हैं सर्किट!"),
    ("circuit", "Is chitra mein hai ek cell, taarein, ek switch, aur ek bulb.",
     "इस चित्र में है एक सेल, तारें, एक स्विच, और एक बल्ब।"),
    ("circuit", "Switch on kiya, raasta poora hua, aur bulb jal gaya!",
     "स्विच ऑन किया, रास्ता पूरा हुआ, और बल्ब जल गया!"),
    ("circuit", "Switch off kiya, raasta toot gaya, aur bulb bujh gaya!",
     "स्विच ऑफ किया, रास्ता टूट गया, और बल्ब बुझ गया!"),
    # ---- chapter 7: safety (calm and clear)
    ("st7", "Bijli bahut kaam ki hai, par khatarnaak bhi. Toh ye baatein yaad rakho!",
     "बिजली बहुत काम की है, पर खतरनाक भी, तो ये बातें याद रखो!"),
    ("safety", "Socket mein kabhi ungli, ya koi cheez mat daalna.",
     "सॉकेट में कभी उंगली, या कोई चीज मत डालना।"),
    ("safety", "Geele haathon se, switch ya taar kabhi mat chhoona.",
     "गीले हाथों से, स्विच या तार कभी मत छूना।"),
    ("safety", "Giri hui taar, aur transformer se hamesha door raho.",
     "गिरी हुई तार, और ट्रांसफॉर्मर से हमेशा दूर रहो।"),
    ("safety", "Bijli ki taaron ke paas, kabhi patang mat udaana.",
     "बिजली की तारों के पास, कभी पतंग मत उड़ाना।"),
    ("safety", "Kuch gadbad lage, toh turant kisi bade ko batao!",
     "कुछ गड़बड़ लगे, तो तुरंत किसी बड़े को बताओ!"),
    # ---- chapter 8: saving electricity and a safe test at home
    ("st8", "Itni mehnat se bani bijli, bekaar kyun jaane dein?",
     "इतनी मेहनत से बनी बिजली, बेकार क्यों जाने दें?"),
    ("save", "Kamre se bahar jaao, toh light aur pankha band karo!",
     "कमरे से बाहर जाओ, तो लाइट और पंखा बंद करो!"),
    ("static", "Ghar par karke dekho! Kisi bade ke saath, ek gubbaara phulaao.",
     "घर पर करके देखो! किसी बड़े के साथ, एक गुब्बारा फुलाओ।"),
    ("static", "Gubbaare ko apne sookhe baalon par ragdo.",
     "गुब्बारे को अपने सूखे बालों पर रगड़ो।"),
    ("static", "Gubbaare ko deewar se lagaao, wo chipak jaayega!",
     "गुब्बारे को दीवार से लगाओ, वो चिपक जाएगा!"),
    ("static", "Kaagaz ke chhote tukdon ke paas le jaao, wo uchhalkar chipak jaayenge!",
     "कागज के छोटे टुकड़ों के पास ले जाओ, वो उछलकर चिपक जाएँगे!"),
    ("static", "Ragadne se gubbaare par charge jama ho jaata hai. Ise kehte hain static bijli!",
     "रगड़ने से गुब्बारे पर चार्ज जमा हो जाता है, इसे कहते हैं स्टैटिक बिजली!"),
    ("static", "Dhyaan rahe, ghar ki bijli prayog ke liye nahi hai. Use kabhi mat chhoona!",
     "ध्यान रहे, घर की बिजली प्रयोग के लिए नहीं है, उसे कभी मत छूना!"),
    # ---- quiz, recap, end
    ("quiz", "Quiz time! Batao, generator mein kya ghoomta hai? Magnet, ya bulb?",
     "क्विज टाइम! बताओ, जनरेटर में क्या घूमता है? मैग्नेट, या बल्ब?"),
    ("quiz", "Sahi jawab, magnet! Jo taar mein bijli chalaata hai.",
     "सही जवाब, मैग्नेट! जो तार में बिजली चलाता है।"),
    ("quiz2", "Agla sawaal! Bijli kismein aasaani se behti hai? Taambe mein, ya plastic mein?",
     "अगला सवाल! बिजली किसमें आसानी से बहती है? ताँबे में, या प्लास्टिक में?"),
    ("quiz2", "Sahi jawab, taambe mein! Plastic toh bijli ko rokta hai.",
     "सही जवाब, ताँबे में! प्लास्टिक तो बिजली को रोकता है।"),
    ("quiz3", "Teesra sawaal! Kya geele haathon se switch chhoona chahiye? Haan, ya nahi?",
     "तीसरा सवाल! क्या गीले हाथों से स्विच छूना चाहिए? हाँ, या नहीं?"),
    ("quiz3", "Sahi jawab, bilkul nahi! Pehle haath achhe se sukhaao.",
     "सही जवाब, बिल्कुल नहीं! पहले हाथ अच्छे से सुखाओ।"),
    ("score", "Teeno jawab sahi? Shaabaash, tum toh bijli ke expert ho!",
     "तीनों जवाब सही? शाबाश, तुम तो बिजली के एक्सपर्ट हो!"),
    ("recap", "Toh yaad rakho! Power plant mein, ghoomta magnet bijli banaata hai.",
     "तो याद रखो! पावर प्लांट में, घूमता मैग्नेट बिजली बनाता है।"),
    ("recap", "Transformer aur oonche towers, bijli ko door door tak pahunchaate hain.",
     "ट्रांसफॉर्मर और ऊँचे टावर, बिजली को दूर दूर तक पहुँचाते हैं।"),
    ("recap", "Bijli sirf poore circuit mein chalti hai.",
     "बिजली सिर्फ पूरे सर्किट में चलती है।"),
    ("recap", "Socket aur taaron ko, kabhi mat chhoona!",
     "सॉकेट और तारों को, कभी मत छूना!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"switch", "bulb", "bijli", "quiz", "safar", "power", "plant", "generator", "magnet", "taar", "taamba",
             "taambe", "turbine", "bhaap", "koyla", "koyle", "gas", "dam", "paani", "hawa", "wind", "solar", "dhoop",
             "bharat", "teen", "chauthaai", "rajasthan", "bhadla", "antariksh", "neele", "himachal", "satluj",
             "bhakra", "transformer", "zor", "voltage", "towers", "door", "substation", "khambe", "meter",
             "switchboard", "socket", "plastic", "nahi", "circuit", "on", "off", "kabhi", "mat", "geele", "patang",
             "bade", "light", "pankha", "band", "gubbaara", "gubbaare", "deewar", "kaagaz", "static", "charge",
             "expert", "like", "subscribe", "mazedaar"}

# photos: key -> (file title, licence, author). Only public domain, CC0, CC BY and GODL-India, checked through the
# Commons API (and one NASA Earth Observatory image, public domain). Filled in below once picked.
ASSETS = {
    "switch": ("File:Hand reaching to turn on light switch on textured wall.jpg", "CC BY 2.0", "Shixart1985"),
    "bulb": ("File:Illuminated Incandescent Bulb.jpg", "CC0", "J. M. Pearson"),
    "indianight": ("File:India at night by VIIRS (cropped).jpg", "Public domain", "NASA Earth Observatory"),
    "plant": ("File:STPS.jpg", "CC BY 3.0", "Bhuvantoo"),
    "steamplant": ("File:Bathinda thermal plant.jpg", "CC BY 3.0", "Shemaroo (original uploader)"),
    "genhall": ("File:Inside the power station at the Kajaki Dam in 2012.jpg", "Public domain", "Mark Ray"),
    "rotor": ("File:Coo-Trois-Ponts, rotor.jpg", "CC BY 4.0", "Olivier Cleynen"),
    "turbine": ("File:Steam turbine from the power plant Altbach Universität Stuttgart 2015 01.jpg", "CC BY 4.0",
                "Julian Herzog"),
    "coal": ("File:Dark coal pieces are closely stacked.jpg", "CC BY 2.0", "Shixart1985"),
    "damwater": ("File:Hydro Power Generation (3998215316).jpg", "Public domain", "US Embassy Canada"),
    "wind": ("File:Wind mills.JPG", "Public domain", "Nikhil0000711"),
    "solar": ("File:Nellis AFB Solar panels.jpg", "Public domain", "U.S. Air Force"),
    "bhakra": ("File:Bhakra Dam Aug 15 2008.JPG", "Public domain", "KawalSingh (English Wikipedia)"),
    "plantlines": ("File:High-power lines coming from Koradi near Mahurzari - panoramio.jpg", "CC BY 3.0",
                   "Ganesh Dhamodkar"),
    "tower": ("File:Andiarpalayam - panoramio.jpg", "CC BY 3.0", "raguleo"),
    "towervillage": ("File:Andiarpalayam - panoramio (11).jpg", "CC BY 3.0", "raguleo"),
    "subst": ("File:33kVsubstationperunad.jpeg", "Public domain", "Subeesh Bose"),
    "pole": ("File:Trans - panoramio (1).jpg", "CC BY 3.0", "js sidhu"),
    "meter": ("File:Household utilities - Arlington, MA - DSC03191.jpg", "CC0", "Daderot"),
    "wires": ("File:Opened light switch.JPG", "Public domain", "Oleg Alexandrov"),
    "board": ("File:Antique Light Switch.jpg", "CC0", "Amitbalani"),
    "plainswitch": ("File:Light-switch.jpg", "CC0", "A bag of many boiled potatoes"),
    "kite": ("File:Multicolored kite.jpg", "CC BY 4.0", "Hindustanilanguage"),
    "fan": ("File:Celling fan.jpg", "CC0", "Shewagramji"),
    "balloons": ("File:Balloons Colorful Shooting Gallery Folk Festival.jpg", "CC0", "Hans Braxmeier"),
}
# Not on Commons: assets/electricity/bhadla.jpg is the NASA Earth Observatory image of Bhadla Solar Park (Landsat 8
# OLI, 26 January 2022; image by Lauren Dauphin, story "Soaking Up Sun in the Thar Desert" by Adam Voiland), public
# domain: https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords/149000/149442/
# bhadlasolarpark_oli_202226_lrg.jpg (scaled to 1920 px). fetch_assets.py does not fetch it.
NASA_ASSETS = {"bhadla": ("NASA Earth Observatory, Bhadla Solar Park, Landsat 8 OLI, 26 January 2022",
                          "Public domain", "NASA Earth Observatory / Lauren Dauphin")}
VIDEO_ASSETS = {
    "vwind": ("File:Aerogenerador abla.webm", "CC0", "MdeVicente"),
}
# vwind_000..119: seconds 1 to 9 of "Aerogenerador abla" (wind turbines in Abla, Spain), Commons' 720p transcode,
# 15 frames a second (ffmpeg fps=15), played by EL.clip in electricity.js.

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
# per-line seeds and speeds, chosen by faster-whisper checks of every line (others: seed 7, speed 1.05).
# Voice text avoids ':' (F5 voices it as a breathy 'h'); commas instead. Line 1 is the checked take of the same
# line in eye/airplane, the end line the checked take of earth_inside (copied, never regenerated).
F5_SEEDS = {2: 11, 39: 11, 45: 3, 54: 11, 58: 3, 64: 11}
F5_SPEEDS = {2: 0.9, 15: 0.9, 36: 0.9, 37: 0.9, 48: 0.9, 51: 0.9, 55: 0.9, 57: 0.9, 58: 0.9, 59: 0.9, 61: 0.9, 64: 0.9}
PAUSE = {[l[0] for l in LINES].index(q): 3.4 for q in ("quiz", "quiz2", "quiz3")}   # quiz: thinking time after the question
GAP, SCENE_GAP = 0.26, 0.42           # a little more air between lines than longform.TIMING (kids 5-10)
HOLD = {"gen": 0.5, "steam": 0.3, "dam": 0.3, "wind": 0.3, "sun": 0.4, "india": 0.4, "bhadla": 0.5, "bhakra": 0.4,
        "stepup": 0.4, "towers": 0.4, "subst": 0.3, "pole": 0.5, "meter": 0.3, "wires": 0.4, "copper": 0.5,
        "circuit": 0.6, "safety": 0.5, "save": 0.5, "static": 0.6, "score": 0.3,
        **{f"st{n}": 0.4 for n in range(1, 9)}}       # the chapter cards: the spark arrives, then the "?" sits a moment

YELLOW, CYAN, ROSE, MINT, LILAC, ORANGE = "#FFE14D", "#38E1FF", "#FF7A93", "#5EE6B0", "#B39DFF", "#FFA94D"
SCENES = {
    "hook": {"chapter": "Intro"},                                         # drawn in electricity.js (S.hook)
    "title": {},                                                          # S.title: the route from plant to bulb
    # the chapter cards: the "Bijli ka safar" route map (S.st1 .. S.st8), not the chapter template
    "st1": {"chapter": "Power plant aur generator", "num": 1, "short": "Generator", "col": YELLOW, "tag": False},
    "plant": {},
    "gen": {},
    "st2": {"chapter": "Generator ko kaun ghumaata hai?", "num": 2, "short": "Turbine", "col": CYAN, "tag": False},
    "steam": {},
    "dam": {},
    "wind": {},
    "sun": {},
    "st3": {"chapter": "Bharat ki bijli: Bhadla aur Bhakra", "num": 3, "short": "Bharat", "col": ORANGE,
            "tag": False},
    "india": {},
    "bhadla": {},
    "bhakra": {},
    "st4": {"chapter": "Transformer, towers aur khamba", "num": 4, "short": "Towers", "col": CYAN, "tag": False},
    "stepup": {},
    "towers": {},
    "subst": {},
    "pole": {},
    "st5": {"chapter": "Bijli ghar ke andar", "num": 5, "short": "Ghar", "col": MINT, "tag": False},
    "meter": {},
    "wires": {},
    "copper": {},
    "st6": {"chapter": "Circuit: switch aur bulb", "num": 6, "short": "Circuit", "col": YELLOW, "tag": False},
    "circuit": {},
    "st7": {"chapter": "Bijli se suraksha", "num": 7, "short": "Suraksha", "col": ROSE, "tag": False},
    "safety": {},
    "st8": {"chapter": "Bijli bachao aur ghar par prayog", "num": 8, "short": "Prayog", "col": MINT, "tag": False},
    "save": {},
    "static": {},
    "quiz": {"tpl": "quiz", "q": "GENERATOR MEIN KYA GHOOMTA HAI?",
             "options": ["MAGNET", "BULB"], "answer": 0, "ask": "magnet",
             "reveal": "line2", "count": 3, "bg_photo": "plant", "col": "#1E6FD9", "chapter": "Quiz time",
             "explain": {"text": "GHOOMTA MAGNET + TAAR = BIJLI", "at": "jo"}},
    "quiz2": {"tpl": "quiz", "q": "BIJLI KISMEIN AASAANI SE BEHTI HAI?",
              "options": ["TAAMBA", "PLASTIC"], "answer": 0, "ask": "taambe",
              "reveal": "line2", "count": 3, "bg_photo": "wires", "col": "#1E6FD9",
              "explain": {"text": "PLASTIC BIJLI KO ROKTA HAI", "at": "plastic#2"}},
    "quiz3": {"tpl": "quiz", "q": "GEELE HAATHON SE SWITCH CHHOONA CHAHIYE?",
              "options": ["HAAN", "NAHI"], "answer": 1, "ask": "haan",
              "reveal": "line2", "count": 3, "bg_photo": "board", "col": "#1E6FD9",
              "explain": {"text": "PEHLE HAATH SUKHAAO!", "at": "pehle"}},
    "score": {},
    "recap": {"tpl": "list", "title": "YAAD RAKHO!", "chapter": "Yaad rakho", "bg_photo": "tower", "col": YELLOW,
              "items": [{"text": "Ghoomta magnet aur taar, bijli banaate hain", "at": "power", "col": YELLOW},
                        {"text": "Transformer aur towers, bijli door tak le jaate", "at": "line2", "col": CYAN},
                        {"text": "Bijli sirf poore circuit mein chalti hai", "at": "line3", "col": MINT},
                        {"text": "Socket aur taar, kabhi mat chhoona!", "at": "line4", "col": ROSE}]},
    "end": {"tpl": "end", "at": "subscribe", "bg_photo": "tower"},        # S.end (electricity.js) adds the LIKE tap
}


def music_hits(tl, kw):
    """Riser + soft boom under the two biggest reveals: the bulb lighting in the circuit and Bhadla from space."""
    return [kw(tl, "circuit", "jal"), kw(tl, "bhadla", "neele")]


def sfx(put, tl, kw, M):
    """the route-map chapter cards (whoosh + boom, like the chapter template), a few sounds for the drawn scenes, and
    the like tap on the end card (the subscribe tap comes from the end template's own sound)"""
    for n in range(1, 9):
        t0 = tl["scenes"][f"st{n}"]["t0"]
        put(M.whoosh(0.2), t0 + 0.02, pan=-0.4)
        put(M.boom(0.2), t0 + 0.5)
        put(M.ding(0.08), t0 + 1.35, pan=0.3)                            # the spark reaches the station
    put(M.click(0.4), kw(tl, "hook", "switch") + 0.25)                  # the switch clicks
    put(M.pop(0.14), kw(tl, "hook", "jal") - 0.05)                      # the bulb lights
    put(M.whoosh(0.14), kw(tl, "gen", "ghoomta") - 0.2)                 # the magnet starts to spin
    put(M.ding(0.1), kw(tl, "gen", "bijli") - 0.05)                     # the bulb on the generator lights
    put(M.whoosh(0.12), kw(tl, "steam", "bhaap", 1) - 0.1)
    put(M.whoosh(0.12), kw(tl, "dam", "girta") - 0.1)
    put(M.whoosh(0.12), kw(tl, "wind", "hawa") - 0.1, pan=0.3)
    put(M.pop(0.13), kw(tl, "india", "teen") - 0.05)
    put(M.pop(0.12), kw(tl, "stepup", "voltage") - 0.05)
    put(M.whoosh(0.12), kw(tl, "towers", "door") - 0.2, pan=0.4)
    put(M.pop(0.12), kw(tl, "pole", "dabba") - 0.05, pan=0.2)
    put(M.pop(0.12), kw(tl, "meter", "meter") - 0.05)
    put(M.click(0.35), kw(tl, "circuit", "on") - 0.05)                  # the switch closes
    put(M.click(0.35), kw(tl, "circuit", "off") - 0.05)                 # the switch opens
    for w in ("socket", "geele", "giri", "patang", "kuch"):
        put(M.pop(0.1), kw(tl, "safety", w) - 0.05)
    put(M.click(0.3), kw(tl, "save", "band") - 0.05)                    # the switch goes off
    put(M.pop(0.12), kw(tl, "static", "chipak") - 0.05, pan=0.3)
    t = kw(tl, "end", "like")
    put(M.pop(0.15), t - 0.2)
    put(M.click(0.4), t + 0.45)
