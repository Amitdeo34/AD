"""Long video (16:9): "Samundar ki gehraai mein kya hai?" -- a dive from the sunny surface to the deepest trench: the
sunlight, twilight and midnight zones, the sea floor and the Challenger Deep, hydrothermal vents, how people explore
the deep (submersibles and robot vehicles), India's Matsya 6000, one line on keeping plastic out of the sea and a
three-holes-in-a-bottle task at home, for kids 5-10 and their parents.

FORMAT = "long" (1920x1080, 30 fps, scene templates from engine/long.js), built like episodes/airplane.py.
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari, numbers written as words).
Chapter cards, the quizzes and the recap are templates (SCENES below); everything else is drawn in
episodes/ocean_deep.js: real photos and clips of reef and open-ocean life and of deep-sea animals filmed by NOAA's
robot vehicle Deep Discoverer (public domain), the robot vehicle itself, a vent, the sea floor, a world map with the
Mariana Trench, plus a few simple diagrams (a depth meter on the right that counts metres as we go down, a side
view of the ocean zones, Everest standing in the trench, and the bottle task). Before each zone a curiosity beat, then
the reveal, each in a different style. Kid-safe: no sharks, no shipwrecks with people, no animals eating each other,
no scary stings; deep-sea animals are "ajeeb par mazedaar", never monsters. No company or brand is named.

Facts used (checked Dec 2026; kept simple, "lagbhag" where rounded):
  - the ocean is split into zones by light: the sunlight (epipelagic) zone from the surface to about 200 m, where
    almost all visible light is; the twilight (mesopelagic) zone from 200 to 1,000 m, where only very faint light
    reaches; the midnight (bathypelagic) zone from 1,000 m down, where the only light is from animals; below 200 m
    the water is on average only about 4 degC (NOAA National Weather Service JetStream, "Layers of the Ocean";
    NOAA Ocean Exploration, "How is light distributed in the ocean?" and "What conditions exist for life in the deep
    ocean?"; Woods Hole Oceanographic Institution, Ocean Twilight Zone, "Ocean zones")
  - plants and algae grow only where there is sunlight; reef-building corals hold tiny algae that need sunlight,
    so coral reefs grow in shallow, clear water (NOAA Ocean Service, Corals tutorial, "Zooxanthellae... What's
    that?"); dolphins, sea turtles and many fish swim in the sunlit water (NOAA Fisheries species pages)
  - in the twilight zone a little blue light is left (blue travels farthest in water); bioluminescence is light
    made by a living thing through a chemical reaction, and about 80 percent of the animals living between 200 and
    1,000 m make light (NOAA Ocean Exploration, "What is bioluminescence?")
  - comb jellies caught in a robot vehicle's lights shine with rainbow colours; this is light scattered by their
    moving rows of combs (cilia), sometimes mistaken for bioluminescence (NOAA Ocean Exploration, "Comb Jelly",
    Gulf of Mexico 2018)
  - the viperfish has light organs (photophores) along its belly; NOAA's robot vehicle saw this Sloane's viperfish at
    about 701 m (NOAA Ocean Exploration, "Sloane's Viperfish", 2025 Beyond the Blue: "known for its photophores
    on its ventral surface"); many animals swim up to the food-rich surface at night and go back down before
    sunrise, the largest daily movement of animals on the planet (NOAA Ocean Exploration, "What is vertical
    migration of zooplankton and why does it matter?")
  - pressure: for every 10 m of depth the water pressure goes up by about one atmosphere, so below 1,000 m it is
    more than 100 times the pressure at the surface (NOAA Ocean Service, "How does pressure change with ocean
    depth?"; NOAA Ocean Exploration, "What conditions exist for life in the deep ocean?")
  - anglerfish have a small lure on a short stalk between their eyes that they wiggle to attract prey (NOAA Ocean
    Exploration, "Anglerfish", genus Chaunacops, Windows to the Deep 2018; the voice does not say that this one
    glows: no free photo of a glowing deep-sea anglerfish lure could be found)
  - dumbo octopuses are named for the ear-like fins above their eyes and swim mainly with those fins; NOAA's robot
    vehicle has filmed them at about 2,500 m and deeper (NOAA Ocean Exploration, "Dumbo Octopus" and "A Dumbo Dive",
    2021 North Atlantic Stepping Stones)
  - the average depth of the ocean is about 3,700 m; the deepest known point, the Challenger Deep at the southern end
    of the Mariana Trench in the western Pacific, is about 10,935 m deep (NOAA Ocean Service, "How deep is the
    ocean?"); Mount Everest is about 8,849 m high (NASA Earth Observatory), so with Everest standing in the trench
    more than 2 km of water would still be over its top (NOAA Fisheries, Mariana Trench Marine National Monument:
    the trench is about 7,000 feet deeper than Mount Everest is tall)
  - sea cucumbers on the deep sea floor eat the mud, taking out the bits of food that slowly sank from the sunlit
    water above (NOAA Ocean Exploration, "Sea Cucumber", 2026 Cook Islands ROV Exploration)
  - hydrothermal vents are openings in the sea floor where very hot, mineral-rich water comes out, often building
    chimneys ("black smokers"); bacteria there make food from chemicals without sunlight (chemosynthesis) and are
    the base of the food chain for tubeworms, shrimp, crabs and clams (NOAA Ocean Exploration, "What is the
    difference between cold seeps and hydrothermal vents?"; NOAA Ocean Exploration, "Small Black Smoker
    Hydrothermal Vent", Voyage to the Ridge 2022)
  - people explore the deep in human-occupied submersibles, and with remotely operated vehicles (ROVs) that are
    tethered to a ship and driven by pilots on board; they carry lights and cameras (NOAA Ocean Exploration,
    "Submersibles and Remotely Operated Vehicles"; NOAA Ocean Exploration, Deep Discoverer pages)
  - India: MATSYA 6000 is India's first crewed submersible, being developed by the National Institute of Ocean
    Technology (NIOT), Chennai, under the Samudrayaan project of the Deep Ocean Mission of the Ministry of Earth
    Sciences; it is designed to take three people to a depth of 6,000 m (Press Information Bureau, Government of
    India, Ministry of Earth Sciences releases and backgrounder, August 2025)
  - plastic and other trash harm sea animals; keeping trash out of the ocean is the best way to help (NOAA Marine
    Debris Program)
  - water pressure grows with depth: in a bottle with three holes one above the other, the lowest stream shoots
    farthest (Idaho State University physics demos, "Pressure Dependent on Depth"; Science Friday, "High Pressure In
    The Deep Ocean"); the holes are made by a grown-up and the task is done outside or over a sink. The drawing
    stands the bottle on a block, so the streams have room to fall: then the lowest one really lands farthest
"""

TITLE = "Samundar ki gehraai mein kya hai?"
OUT_NAME = "samundar_ki_gehraai_mein_kya_hai_deep_sea_for_kids.mp4"
SLUG = "ocean_deep"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Samundar mein neeche jaate jaate, roshni gayab ho jaati hai... phir bhi yahan koi chamak raha hai! Ye kaun hai?",
     "समुंदर में नीचे जाते जाते, रोशनी गायब हो जाती है, फिर भी यहाँ कोई चमक रहा है! ये कौन है?"),
    ("hook", "End mein mazedaar quiz hai, dekhte hain tum kitne jawab de paate ho!",
     "एंड में मजेदार क्विज है, देखते हैं तुम कितने जवाब दे पाते हो!"),
    ("title", "Chalo, ek pandubbi mein baith kar, samundar mein neeche, aur neeche chalte hain!",
     "चलो, एक पनडुब्बी में बैठ कर, समुंदर में नीचे, और नीचे चलते हैं!"),
    ("title", "Screen par ye meter dekho! Ye batayega, hum kitne metre neeche hain.",
     "स्क्रीन पर ये मीटर देखो! ये बताएगा, हम कितने मीटर नीचे हैं।"),
    # ---- chapter 1: the sunlight zone
    ("ch1", "Sabse pehle, samundar ka upar wala hissa! Yahan kaun kaun rehta hai?",
     "सबसे पहले, समुंदर का ऊपर वाला हिस्सा! यहाँ कौन कौन रहता है?"),
    ("sun", "Ye hai sunlight zone, upar se lekar lagbhag 200 metre tak.",
     "ये है सनलाइट जोन, ऊपर से लेकर, लगभग दो सौ मीटर तक।"),
    ("sun", "Yahan khoob dhoop aati hai, isliye samundari paudhe aur algae ugte hain.",
     "यहाँ खूब धूप आती है, इसलिए समुंदरी पौधे और एल्गी उगते हैं।"),
    ("sun", "Dolphin, kachhue aur dher saari machhliyaan, yahin tairti hain!",
     "डॉल्फिन, कछुए और ढेर सारी मछलियाँ, यहीं तैरती हैं!"),
    ("sun", "Rang birangi coral reef bhi yahin hoti hai, kyunki coral ko dhoop chahiye!",
     "रंग बिरंगी कोरल रीफ भी यहीं होती है, क्योंकि कोरल को धूप चाहिए!"),
    # ---- chapter 2: the twilight zone
    ("ch2", "Neeche chalo, aur neeche! Arre, roshni kam kyun ho rahi hai?",
     "नीचे चलो, और नीचे! अरे, रोशनी कम क्यों हो रही है?"),
    ("twi", "Ye hai twilight zone, 200 se 1000 metre tak.",
     "ये है ट्वाइलाइट जोन, दो सौ से एक हजार मीटर तक।"),
    ("twi", "Yahan bas thodi si neeli roshni pahunchti hai, aur paani thanda hai.",
     "यहाँ बस थोड़ी सी नीली रोशनी पहुँचती है, और पानी ठंडा है।"),
    ("comb", "Shuru wala chamakta jeev yaad hai? Ye hai comb jelly!",
     "शुरू वाला चमकता जीव याद है? ये है कॉम्ब जेली!"),
    ("comb", "Light padne par, iski kanghi jaisi kataarein, rang birangi chamakti hain!",
     "लाइट पड़ने पर, इसकी कंघी जैसी कतारें, रंग बिरंगी चमकती हैं!"),
    ("glow", "Yahan ke zyaadatar jeev, apni khud ki roshni bhi banaate hain!",
     "यहाँ के ज्यादातर जीव, अपनी खुद की रोशनी भी बनाते हैं!"),
    ("glow", "Is chamak ko kehte hain bioluminescence!",
     "इस चमक को कहते हैं, बायोल्यूमिनेसेंस!"),
    ("glow", "Viperfish ke pet par, chhoti chhoti chamakti bindiyaan hoti hain.",
     "वाइपरफिश के पेट पर, छोटी छोटी चमकती बिंदियाँ होती हैं।"),
    ("migrate", "Raat hote hi, bahut se jeev khaana dhoondhne upar aate hain, aur subah se pehle wapas neeche!",
     "रात होते ही, बहुत से जीव खाना ढूँढने ऊपर आते हैं, और सुबह से पहले वापस नीचे!"),
    # ---- chapter 3: the midnight zone
    ("ch3", "Hazaar metre se bhi neeche! Yahan kitna andhera hai?",
     "हजार मीटर से भी नीचे! यहाँ कितना अंधेरा है?"),
    ("mid", "Ye hai midnight zone. Yahan suraj ki roshni bilkul nahi pahunchti.",
     "ये है मिडनाइट जोन, यहाँ सूरज की रोशनी बिल्कुल नहीं पहुँचती।"),
    ("mid", "Yahan paani bahut thanda hai, lagbhag 4 degree, fridge jitna!",
     "यहाँ पानी बहुत ठंडा है, लगभग चार डिग्री, फ्रिज जितना!"),
    ("press", "Jitna neeche, utna zyada paani upar se dabata hai!",
     "जितना नीचे, उतना ज्यादा पानी, ऊपर से दबाता है!"),
    ("press", "Ise kehte hain pressure. Yahan ye, upar se sau guna se bhi zyada hai!",
     "इसे कहते हैं प्रेशर, यहाँ ये, ऊपर से सौ गुना से भी ज्यादा है!"),
    ("angler", "Ye hai anglerfish! Iske sar par ek chhoti si dandi hoti hai.",
     "ये है एंगलरफिश! इसके सिर पर एक छोटी सी डंडी होती है।"),
    ("angler", "Ye is dandi ko hilaakar, chhote jeevon ko apne paas bulaati hai!",
     "ये इस डंडी को हिलाकर, छोटे जीवों को अपने पास बुलाती है!"),
    ("dumbo", "Dumbo octopus bhi yahan milta hai! Ye kaan jaise pankh hilaakar tairta hai.",
     "डंबो ऑक्टोपस भी यहाँ मिलता है! ये कान जैसे पंख हिलाकर तैरता है।"),
    ("dumbo", "Ajeeb dikhte hain na? Par ye monster nahi, gehre samundar ke mazedaar jeev hain!",
     "अजीब दिखते हैं ना? पर ये मॉन्स्टर नहीं, गहरे समुंदर के मजेदार जीव हैं!"),
    # ---- chapter 4: the sea floor and the deepest place
    ("ch4", "Samundar ki tali aa gayi! Sabse gehri jagah kahan hai?",
     "समुंदर की तली आ गई! सबसे गहरी जगह कहाँ है?"),
    ("floor", "Samundar aam taur par, lagbhag 4 kilometre gehra hai.",
     "समुंदर आम तौर पर, लगभग चार किलोमीटर गहरा है।"),
    ("floor", "Yahan sea cucumber, dheere dheere chalkar, upar se gire khaane ke kan khaata hai.",
     "यहाँ सी कुकुंबर, धीरे धीरे चलकर, ऊपर से गिरे खाने के कण खाता है।"),
    ("trench", "Sabse gehri jagah hai, Mariana Trench ka Challenger Deep!",
     "सबसे गहरी जगह है, मरियाना ट्रेंच का चैलेंजर डीप!"),
    ("trench", "Ye lagbhag 11 kilometre gehra hai!",
     "ये लगभग ग्यारह किलोमीटर गहरा है!"),
    ("everest", "Mount Everest ko yahan rakh do, toh bhi uske upar, 2 kilometre se zyada paani hoga!",
     "माउंट एवरेस्ट को यहाँ रख दो, तो भी उसके ऊपर, दो किलोमीटर से ज्यादा पानी होगा!"),
    # ---- chapter 5: hydrothermal vents
    ("ch5", "Jahan dhoop kabhi nahi pahunchti, wahan khaana kahan se aata hai?",
     "जहाँ धूप कभी नहीं पहुँचती, वहाँ खाना कहाँ से आता है?"),
    ("vent", "Samundar ki tali par, kuch jagahon se bahut garam paani nikalta hai.",
     "समुंदर की तली पर, कुछ जगहों से बहुत गरम पानी निकलता है।"),
    ("vent", "Inhe kehte hain hydrothermal vents. Kuch toh kaale dhuen jaise dikhte hain!",
     "इन्हें कहते हैं हाइड्रोथर्मल वेंट्स, कुछ तो काले धुएँ जैसे दिखते हैं!"),
    ("vlife", "Yahan bacteria, dhoop ke bina, paani ke chemicals se khaana banaate hain.",
     "यहाँ बैक्टीरिया, धूप के बिना, पानी के केमिकल्स से खाना बनाते हैं।"),
    ("vlife", "Unke sahaare, tube worms, kekde aur jheenge bhi jeete hain!",
     "उनके सहारे, ट्यूब वर्म्स, केकड़े और झींगे भी जीते हैं!"),
    # ---- chapter 6: how we explore
    ("ch6", "Itni gehraai mein, hum dekhte kaise hain?",
     "इतनी गहराई में, हम देखते कैसे हैं?"),
    ("explore", "Wahan khaas mazboot pandubbiyaan jaati hain, jinhe submersible kehte hain.",
     "वहाँ खास मजबूत पनडुब्बियाँ जाती हैं, जिन्हें सबमर्सिबल कहते हैं।"),
    ("rov", "Robot gaadiyaan bhi jaati hain! Inhe jahaaz se, lambi taar ke saath chalaate hain.",
     "रोबोट गाड़ियाँ भी जाती हैं! इन्हें जहाज से, लंबी तार के साथ चलाते हैं।"),
    ("rov", "Inme tez lights aur camere hote hain, jo andhere mein sab dikha dete hain!",
     "इनमें तेज लाइटें और कैमरे होते हैं, जो अंधेरे में सब दिखा देते हैं!"),
    # ---- chapter 7: India's Matsya 6000, and ocean care
    ("ch7", "Bharat ki apni pandubbi kaisi hogi?",
     "भारत की अपनी पनडुब्बी कैसी होगी?"),
    ("india", "Iska naam hai Matsya 6000! Ye Chennai mein ban rahi hai.",
     "इसका नाम है मत्स्य छह हजार! ये चेन्नई में बन रही है।"),
    ("india", "Ye Samudrayaan mission ki pandubbi hai, jo teen logon ko le jaayegi.",
     "ये समुद्रयान मिशन की पनडुब्बी है, जो तीन लोगों को ले जाएगी।"),
    ("india", "Ise 6000 metre ki gehraai tak jaane ke liye banaya ja raha hai!",
     "इसे छह हजार मीटर की गहराई तक जाने के लिए बनाया जा रहा है!"),
    ("care", "Samundar ke jeevon ke liye, plastic samundar mein mat phenko, kachra dabbe mein daalo!",
     "समुंदर के जीवों के लिए, प्लास्टिक समुंदर में मत फेंको, कचरा डब्बे में डालो!"),
    # ---- chapter 8: the bottle task at home
    ("ch8", "Ghar par karke dekho! Paani ka dabaav, apni aankhon se!",
     "घर पर करके देखो! पानी का दबाव, अपनी आँखों से!"),
    ("task", "Kisi bade se kaho, plastic ki botal mein, upar se neeche, teen chhed kar dein.",
     "किसी बड़े से कहो, प्लास्टिक की बोतल में, ऊपर से नीचे, तीन छेद कर दें।"),
    ("task", "Botal mein paani bharo. Ye bahar, ya sink ke upar karna!",
     "बोतल में पानी भरो, ये बाहर, या सिंक के ऊपर करना!"),
    ("task", "Dekho! Sabse neeche wale chhed ki dhaar, sabse door jaati hai!",
     "देखो! सबसे नीचे वाले छेद की धार, सबसे दूर जाती है!"),
    ("task", "Kyunki neeche, upar ke paani ka dabaav sabse zyada hai. Samundar mein bhi yahi hota hai!",
     "क्योंकि नीचे, ऊपर के पानी का दबाव सबसे ज्यादा है, समुंदर में भी यही होता है!"),
    # ---- quiz, recap, end
    ("quiz", "Quiz time! Batao, sabse zyada dhoop kahan aati hai? Sunlight zone, ya midnight zone?",
     "क्विज टाइम! बताओ, सबसे ज्यादा धूप कहाँ आती है? सनलाइट जोन, या मिडनाइट जोन?"),
    ("quiz", "Sahi jawab, sunlight zone! Sabse upar wala hissa.",
     "सही जवाब, सनलाइट जोन! सबसे ऊपर वाला हिस्सा।"),
    ("quiz2", "Agla sawaal! Neeche jaane par, paani ka dabaav badhta hai, ya ghatta hai?",
     "अगला सवाल! नीचे जाने पर, पानी का दबाव बढ़ता है, या घटता है?"),
    ("quiz2", "Sahi jawab, badhta hai! Tabhi neeche wali dhaar sabse door gayi.",
     "सही जवाब, बढ़ता है! तभी नीचे वाली धार सबसे दूर गई।"),
    ("quiz3", "Teesra sawaal! Jeevon ki apni chamak ko kya kehte hain? Bioluminescence, ya rainbow?",
     "तीसरा सवाल! जीवों की अपनी चमक को क्या कहते हैं? बायोल्यूमिनेसेंस, या रेनबो?"),
    ("quiz3", "Sahi jawab, bioluminescence! Gehre samundar ki apni roshni.",
     "सही जवाब, बायोल्यूमिनेसेंस! गहरे समुंदर की अपनी रोशनी।"),
    ("score", "Teeno jawab sahi? Shaabaash, tum toh asli ocean explorer ho!",
     "तीनों जवाब सही? शाबाश, तुम तो असली ओशन एक्सप्लोरर हो!"),
    ("recap", "Toh yaad rakho! Upar dhoop wala sunlight zone, phir twilight, phir andhera midnight zone.",
     "तो याद रखो! ऊपर धूप वाला सनलाइट जोन, फिर ट्वाइलाइट, फिर अंधेरा मिडनाइट जोन।"),
    ("recap", "Jitna neeche, utni thand, utna andhera, aur utna zyada dabaav!",
     "जितना नीचे, उतनी ठंड, उतना अंधेरा, और उतना ज्यादा दबाव!"),
    ("recap", "Gehre samundar ke kai jeev, apni roshni khud banaate hain!",
     "गहरे समुंदर के कई जीव, अपनी रोशनी खुद बनाते हैं!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"samundar", "chamak", "quiz", "pandubbi", "meter", "sunlight", "zone", "200", "dhoop", "algae",
             "dolphin", "kachhue", "coral", "twilight", "1000", "neeli", "comb", "jelly", "rang", "birangi",
             "roshni", "bioluminescence", "viperfish", "raat", "upar", "neeche", "hazaar", "midnight", "bilkul",
             "4", "degree", "fridge", "pressure", "sau", "anglerfish", "dandi", "dumbo", "octopus", "mazedaar",
             "tali", "gehri", "4", "kilometre", "sea", "cucumber", "mariana", "challenger", "deep", "11", "everest",
             "2", "garam", "hydrothermal", "vents", "bacteria", "chemicals", "submersible", "robot", "lights",
             "camere", "bharat", "matsya", "6000", "chennai", "samudrayaan", "teen", "plastic", "kachra", "dabbe",
             "botal", "chhed", "door", "dabaav", "badhta", "like", "subscribe"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
ASSETS = {
    'reef': ('File:FKNMS - Reef (34136062951).jpg', 'Public domain', 'National Marine Sanctuaries (NOAA Florida Keys National Marine Sanctuary)'),
    'dolphin': ('File:FKNMS -- Dolphin (35991152816).jpg', 'Public domain', 'National Marine Sanctuaries (NOAA Florida Keys National Marine Sanctuary)'),
    'staghorn': ('File:FKNMS staghorn coral (48770939486).jpg', 'Public domain', 'National Marine Sanctuaries; photo Greg McFall/NOAA'),
    'whitecrab': ('File:Large white crab.jpg', 'Public domain', 'Submarine Ring of Fire 2006 Exploration, NOAA Vents Program'),
    'sub': ('File:Alvin (DSV-2) and Atlantis II(1).jpg', 'Public domain', 'NOAA Office of Ocean Exploration'),
    'world': ('File:Whole world - land and oceans.jpg', 'Public domain', 'NASA Earth Observatory (NASA Goddard Space Flight Center)'),
    'everest': ('File:Everest Qomolangma.jpg', 'Public domain', 'W. Mason Fuller'),
}
# photos and clips from NOAA Ocean Exploration (public domain, U.S. government work; the multimedia page credits
# only NOAA Ocean Exploration): key -> (page URL, title, credit). Downloaded by hand into assets/ocean_deep/.
NOAA_ASSETS = {
    'ctn': ('https://oceanexplorer.noaa.gov/multimedia/daily-image-media-20210803/', 'Ctenophore', 'NOAA Ocean Exploration, Windows to the Deep 2019'),
    'angler': ('https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-ex1907-logs-nov1-media-anglerfish/', 'Anglerfish', 'NOAA Ocean Exploration, Windows to the Deep 2018'),
    'cucumber': ('https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-seascape-alaska-ex2306-gallery-media-dive07-sea-cucumber/', 'Sea Cucumber', 'NOAA Ocean Exploration, Seascape Alaska'),
    'dumbo2': ('https://oceanexplorer.noaa.gov/multimedia/daily-image-media-20201016/', 'Dumbo Octopus', 'NOAA Ocean Exploration, 2019 Southeastern U.S. Deep-sea Exploration'),
    'fish': ('https://oceanexplorer.noaa.gov/multimedia/daily-image-media-20201213/', 'School of Fish', 'NOAA Ocean Exploration, Gulf of Mexico 2014 Expedition'),
    'glowshrimp': ('https://oceanexplorer.noaa.gov/multimedia/edu-themes-bioluminescence-media-multimedia-spewing/', 'Bioluminescent Material', 'Bioluminescence 2009 Expedition, NOAA Ocean Exploration'),
    'jelly_plate': ('https://oceanexplorer.noaa.gov/multimedia/dinner-plate-jellyfish/', 'Dinner Plate Jellyfish', 'NOAA Ocean Exploration, Seascape Alaska'),
    'jelly_red': ('https://oceanexplorer.noaa.gov/multimedia/jellyfish/', 'Jellyfish', 'NOAA Ocean Exploration, 2023 Shakedown + EXPRESS West Coast Exploration'),
    'midwater': ('https://oceanexplorer.noaa.gov/multimedia/facts-media-critters/', 'Midwater Organisms', 'NOAA Ocean Exploration'),
    'nodules': ('https://oceanexplorer.noaa.gov/multimedia/polymetallic-nodules-3/', 'Polymetallic Nodules', 'NOAA Ocean Exploration, 2026 Cook Islands ROV Exploration'),
    'rov_deep': ('https://oceanexplorer.noaa.gov/multimedia/rov-deep-discoverer-ex2606/', 'ROV Deep Discoverer', 'NOAA Ocean Exploration, 2026 American Samoa ROV + Mapping Exploration'),
    'rov_launch': ('https://oceanexplorer.noaa.gov/multimedia/deep-discoverer-deployed/', 'Deep Discoverer Deployed', 'NOAA Ocean Exploration, 2026 Cook Islands ROV Exploration'),
    'rov_launch2': ('https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-ex1907-dailyupdates-nov2-media-rov-launch/', 'ROV Launch', 'NOAA Ocean Exploration, 2019 Southeastern U.S. Deep-sea Exploration'),
    'smoker': ('https://oceanexplorer.noaa.gov/multimedia/explorations-ex2405-ex2406-learning-at-sea-1605activevent/', 'Active Hydrothermal Vent', 'NOAA Ocean Exploration, 2016 Deepwater Exploration of the Marianas'),
    'smoker2': ('https://oceanexplorer.noaa.gov/multimedia/black-smoker/', '"Black Smoker"', 'NOAA Ocean Exploration, 2016 Deepwater Exploration of the Marianas'),
    'squid_dana': ('https://oceanexplorer.noaa.gov/multimedia/daily-image-media-20210218/', 'Dana Octopus Squid', 'NOAA Ocean Exploration, Mountains in the Deep: Exploring the Central Pacific Basin'),
    'squids': ('https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-ex1905-dailyupdates-aug31-media-shortfin-squid/', 'Swarms of Shortfin Squid', 'NOAA Ocean Exploration, Deep Connections 2019'),
    'tubeworms': ('https://oceanexplorer.noaa.gov/multimedia/daily-image-media-20200714/', 'Vent Field', 'NOAA Ocean Exploration, Galápagos Rift Expedition 2011'),
    'turtle': ('https://oceanexplorer.noaa.gov/multimedia/daily-image-media-20210126/', 'Sea Turtle', 'NOAA Ocean Exploration, Galápagos Rift Expedition 2011'),
    'ventshrimp': ('https://oceanexplorer.noaa.gov/multimedia/daily-image-media-20210928/', 'Vent Shrimp', 'NOAA Ocean Exploration, Mid-Cayman Rise Expedition 2011'),
    'viper': ('https://oceanexplorer.noaa.gov/multimedia/sloanes-viperfish/', "Sloane's Viperfish", 'NOAA Ocean Exploration, 2025 Beyond the Blue'),
}
# Short pieces of NOAA Ocean Exploration videos (public domain), used as 15 fps frames assets/ocean_deep/<key>_000.jpg ...
# (ocean_deep.js plays them): key -> (page URL, title, credit, part used).
VIDEO_ASSETS = {
    'vcomb': ('https://oceanexplorer.noaa.gov/multimedia/video-playlist-ex2103-ctenophore/', 'Comb Jelly', 'NOAA Ocean Exploration, 2021 ROV Shakedown', 'frames from 7-17 s'),
    'vjelly': ('https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-express-ex2301-gallery-media-ex2301-dive08-redjelly/', 'Big Jellyfish', 'NOAA Ocean Exploration, 2023 Shakedown + EXPRESS West Coast Exploration', 'frames from 36.8-41.3 s, cropped'),
    'vdumbo': ('https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-ex2104-features-squid-octopod-media-dive07-dumbo/', 'A Dumbo Dive', 'NOAA Ocean Exploration, 2021 North Atlantic Stepping Stones', 'frames from 40-52 s'),
    'vsmoker': ('https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-22voyage-to-the-ridge-gallery-media-ex2205-dive02-smoker/', 'Small Black Smoker Hydrothermal Vent', 'NOAA Ocean Exploration, Voyage to the Ridge 2022', 'frames from 8-20 s'),
    'vsarg': ('https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-22voyage-to-the-ridge-gallery-media-ex2206-sargassum/', 'Sargassum', 'NOAA Ocean Exploration, Voyage to the Ridge 2022', 'frames from 8-14 s'),
}

F5_VOICE = "m1"                       # the series narrator
# per-line seeds and speeds, chosen by faster-whisper checks of every line (others: seed 7, speed 1.05).
# Voice text avoids ':' (F5 voices it as a breathy 'h'); commas instead. Line 1 is the checked take of the same
# line in airplane, the end line the checked take of earth_inside (both copied, never regenerated).
F5_SEEDS = {4: 11}
F5_SPEEDS = {5: 0.9, 9: 0.9, 20: 0.9, 28: 0.9, 31: 0.9, 47: 0.9, 50: 0.9, 53: 0.9, 55: 0.9, 57: 0.9, 59: 0.9, 60: 0.9}   # lagbhag (drops "lag"), karke, sahi jawab, to yaad rakho
PAUSE = {[l[0] for l in LINES].index(q): 3.4 for q in ("quiz", "quiz2", "quiz3")}   # quiz: thinking time after the question
PAUSE.update({15: 0.5, 29: 0.3, 31: 0.5, 32: 0.4})   # time to see a reveal that lands on the last word
GAP, SCENE_GAP = 0.26, 0.42           # a little more air between lines than longform.TIMING (kids 5-10)
HOLD = {"sun": 0.4, "twi": 0.3, "comb": 0.4, "glow": 0.5, "migrate": 0.5, "mid": 0.3, "press": 0.5, "angler": 0.4,
        "dumbo": 0.4, "floor": 0.3, "trench": 0.3, "everest": 0.6, "vent": 0.3, "vlife": 0.4, "explore": 0.3,
        "rov": 0.4, "india": 0.5, "care": 0.5, "task": 0.5, "score": 0.5}   # time to see a graphic

CYAN, AQUA, INDIGO, VIOLET, CORAL, GOLD = "#4FD8FF", "#3BFFD0", "#7C8CFF", "#B794FF", "#FF7E8A", "#FFD45E"
SCENES = {
    "hook": {"chapter": "Intro"},                                         # drawn in ocean_deep.js (S.hook)
    "title": {},
    "ch1": {"tpl": "chapter", "num": 1, "title": "SUNLIGHT ZONE", "sub": "0 se 200 metre",
            "photo": "reef", "obj_fit": "photo", "z": 1.05, "cx": 0.5, "cy": 0.5, "col": GOLD,
            "chapter": "Sunlight zone (0-200 m)", "short": "Sunlight"},
    "sun": {},
    "ch2": {"tpl": "chapter", "num": 2, "title": "TWILIGHT ZONE", "sub": "200 se 1000 metre",
            "photo": "jelly_plate", "obj_fit": "photo", "z": 1.15, "cx": 0.55, "cy": 0.33, "col": CYAN,
            "chapter": "Twilight zone (200-1000 m)", "short": "Twilight"},
    "twi": {},
    "comb": {},
    "glow": {},
    "migrate": {},
    "ch3": {"tpl": "chapter", "num": 3, "title": "MIDNIGHT ZONE", "sub": "1000 metre se neeche",
            "photo": "jelly_red", "obj_fit": "photo", "z": 1.3, "cx": 0.37, "cy": 0.42, "col": VIOLET,
            "chapter": "Midnight zone (1000 m se neeche)", "short": "Midnight"},
    "mid": {},
    "press": {},
    "angler": {},
    "dumbo": {},
    "ch4": {"tpl": "chapter", "num": 4, "title": "SAMUNDAR KI TALI", "sub": "Aur sabse gehri jagah",
            "photo": "nodules", "obj_fit": "photo", "z": 1.05, "cx": 0.5, "cy": 0.5, "col": AQUA,
            "chapter": "Samundar ki tali aur Challenger Deep", "short": "Tali"},
    "floor": {},
    "trench": {},
    "everest": {},
    "ch5": {"tpl": "chapter", "num": 5, "title": "GARAM PAANI KE JHARNE", "sub": "Hydrothermal vents",
            "photo": "smoker", "obj_fit": "photo", "z": 1.05, "cx": 0.5, "cy": 0.45, "col": CORAL,
            "chapter": "Hydrothermal vents", "short": "Vents"},
    "vent": {},
    "vlife": {},
    "ch6": {"tpl": "chapter", "num": 6, "title": "HUM KAISE DEKHTE HAIN?", "sub": "Submersible aur robot",
            "photo": "rov_deep", "obj_fit": "photo", "z": 1.05, "cx": 0.5, "cy": 0.5, "col": CYAN,
            "chapter": "Gehraai mein kaise dekhte hain?", "short": "Explore"},
    "explore": {},
    "rov": {},
    "ch7": {"tpl": "chapter", "num": 7, "title": "BHARAT KI PANDUBBI", "sub": "Matsya 6000",
            "photo": "world", "obj_fit": "photo", "z": 3.0, "cx": 0.722, "cy": 0.42, "col": GOLD,
            "chapter": "Bharat ki Matsya 6000", "short": "Matsya"},
    "india": {},
    "care": {},
    "ch8": {"tpl": "chapter", "num": 8, "title": "GHAR PAR PRAYOG", "sub": "Botal mein dabaav",
            "photo": "reef", "obj_fit": "photo", "z": 1.2, "cx": 0.5, "cy": 0.5, "col": AQUA,
            "chapter": "Ghar par karke dekho", "short": "Prayog"},
    "task": {},
    "quiz": {"tpl": "quiz", "q": "SABSE ZYADA DHOOP KAHAN?",
             "options": ["SUNLIGHT ZONE", "MIDNIGHT ZONE"], "answer": 0, "ask": "sunlight",
             "reveal": "line2", "count": 3, "bg_photo": "reef", "chapter": "Quiz time",
             "explain": {"text": "SABSE UPAR WALA HISSA", "at": "sabse"}},
    "quiz2": {"tpl": "quiz", "q": "NEECHE JAANE PAR DABAAV?",
              "options": ["BADHTA HAI", "GHATTA HAI"], "answer": 0, "ask": "badhta",
              "reveal": "line2", "count": 3, "bg_photo": "jelly_red",
              "explain": {"text": "NEECHE WALI DHAAR SABSE DOOR", "at": "tabhi"}},
    "quiz3": {"tpl": "quiz", "q": "JEEVON KI APNI CHAMAK?",
              "options": ["BIOLUMINESCENCE", "RAINBOW"], "answer": 0, "ask": "bioluminescence",
              "reveal": "line2", "count": 3, "bg_photo": "jelly_plate",
              "explain": {"text": "GEHRE SAMUNDAR KI APNI ROSHNI", "at": "gehre"}},
    "score": {},
    "recap": {"tpl": "list", "title": "YAAD RAKHO!", "chapter": "Yaad rakho", "bg_photo": "jelly_plate", "col": CYAN,
              "items": [{"text": "Sunlight, twilight, phir midnight zone", "at": "sunlight", "col": GOLD},
                        {"text": "Jitna neeche, utni thand, andhera aur dabaav", "at": "line2", "col": CYAN},
                        {"text": "Kai jeev apni roshni khud banaate hain", "at": "line3", "col": AQUA}]},
    "end": {"tpl": "end", "at": "subscribe", "bg_photo": "reef"},          # S.end (ocean_deep.js) adds the LIKE tap
}


def music_hits(tl, kw):
    """Riser + soft boom under the two biggest reveals: bioluminescence and Everest in the trench."""
    return [kw(tl, "glow", "bioluminescence"), kw(tl, "everest", "kilometre")]


def sfx(put, tl, kw, M):
    """a few sounds for the drawn scenes, and the like tap on the end card (the subscribe tap comes from the end
    template's own sound)"""
    put(M.whoosh(0.14), kw(tl, "title", "neeche") - 0.2)                 # the dive starts
    put(M.pop(0.12), kw(tl, "sun", "sunlight"))
    put(M.pop(0.12), kw(tl, "twi", "twilight"))
    put(M.pop(0.13), kw(tl, "comb", "comb"))
    put(M.pop(0.13), kw(tl, "glow", "bioluminescence"))
    put(M.pop(0.12), kw(tl, "mid", "midnight"))
    put(M.pop(0.12), kw(tl, "trench", "challenger"))
    put(M.whoosh(0.12), kw(tl, "everest", "everest") - 0.2)
    put(M.pop(0.12), kw(tl, "india", "matsya"))
    put(M.pop(0.12), kw(tl, "task", "dekho"), pan=0.2)
    t = kw(tl, "end", "like")
    put(M.pop(0.15), t - 0.2)
    put(M.click(0.4), t + 0.45)
