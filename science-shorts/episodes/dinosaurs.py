"""Long video (16:9): "Dinosaur kahan gaye?" — when dinosaurs lived, how we know (fossils), four famous kinds, the
dinosaurs of India, the asteroid, and why birds are living dinosaurs, for kids 5-10 and their parents.

FORMAT = "long" (1920x1080, 30 fps, scene templates from engine/long.js), built like episodes/moon_phases.py.
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari, numbers written as words).
Chapter cards, the quizzes and the recap are templates (SCENES below); everything else is drawn in
episodes/dinosaurs.js: real museum skeletons and fossils with camera moves, a curiosity close-up before each of the
four dinosaurs (each revealed in a different style), the time strip at the bottom (purana, beech ka, aakhri daur)
that fills as the video goes, the fossil diagram, the asteroid and crater, the bird-dinosaur comparison, the home
task and the end card with LIKE + SUBSCRIBE. Real photos and real video clips from Wikimedia Commons and NASA (see
ASSETS / VIDEO_ASSETS and dinosaurs_credits.txt). No drawn faces, no cartoon dinosaurs, nothing scary.

Facts used (checked Dec 2026; kept simple, "lagbhag" where rounded):
  - the first dinosaurs appeared about 230 million years ago (said "lagbhag 23 crore"); they dominated the land for
    over 170 million years (said "16 crore saal se bhi zyada", the safe side); the Mesozoic era is split into the
    Triassic (252-201 million years ago), Jurassic (201-145) and Cretaceous (145-66), said "purana daur, beech ka
    daur, aakhri daur"; the non-bird dinosaurs died out 66 million years ago ("lagbhag 6 crore 60 lakh")
    (Natural History Museum London, "How did dinosaurs evolve?", "What killed the dinosaurs?", "Mesozoic era")
  - our species Homo sapiens appeared about 300,000 years ago (Smithsonian National Museum of Natural History,
    Human Origins, "Homo sapiens"); so people and non-bird dinosaurs never lived at the same time
  - fossils: bones, teeth, footprints and eggs; an animal buried by mud and sand, minerals slowly replace the bone
    and turn it to stone over thousands to millions of years; footprints are trace fossils (NHM London, "How are
    fossils formed?")
  - Diplodocus: about 26 m long, a plant-eater, Late Jurassic (about 155-145 million years ago); a city bus is about
    12 m, so "do bus se bhi lamba" (NHM London Dino Directory "Diplodocus"; NHM "Dippy")
  - Tyrannosaurus rex: about 12 m long and about 7,000 kg, very short arms, lived about 68-66 million years ago
    (NHM London Dino Directory "Tyrannosaurus")
  - Triceratops: the name means "three-horned face"; a plant-eater; about 68-66 million years ago, the same time
    and place as T. rex (NHM London Dino Directory "Triceratops")
  - Velociraptor: small, about 1.8 m long and about 7 kg (about the size of a turkey), a big curved claw on each
    foot, and feathers (NHM London Dino Directory "Velociraptor"; quill knobs on its forearm bone show feathers)
  - Diplodocus (about 150 million years ago) and T. rex (about 67) are about 80 million years apart (said "lagbhag
    8 crore saal"), more than the 66 million years between T. rex and us (NHM London; Smithsonian)
  - India: dinosaur eggs, nests and bones have been found at Raiyoli (Rahioli) near Balasinor, Kheda/Mahisagar,
    Gujarat, now the Balasinor Dinosaur Fossil Park (Ministry of Tourism, Incredible India, "Balasinor Fossil
    Park"); Rajasaurus narmadensis ("the royal lizard of the Narmada", said "Narmada ka raja") was found at
    Rahioli, Gujarat (bones collected in the 1980s by the Geological Survey of India and Panjab University), about
    9 m long with a small horn-like crest on its head, described in 2003 (Wilson, Sereno, Srivastava et al. 2003,
    Contributions from the Museum of Paleontology, University of Michigan; Paul Sereno lab, University of Chicago)
  - an asteroid about 10-15 km wide hit near today's Yucatan Peninsula, Mexico, 66 million years ago; the Chicxulub
    crater is about 180-200 km wide and buried under the ground; dust, soot and sulfur haze blocked sunlight,
    plants could not grow, food chains collapsed and about three quarters of species, including all non-bird
    dinosaurs, died out (NHM London, "What killed the dinosaurs?"; NASA/JPL PIA03379 "Chicxulub Impact Crater";
    NASA Astrobiology); told gently, "dheere dheere khatam ho gaye"
  - birds are living dinosaurs: small feathered dinosaurs survived and evolved into today's birds; a pigeon and
    T. rex belong to the same dinosaur group (theropods); Archaeopteryx is a feathered dinosaur fossil (NHM London,
    "Birds are dinosaurs"); birds' feet have scales and (in pigeons and hens) three toes pointing
    forward, like a three-toed theropod footprint (NHM London; Dinosaur Ridge, Colorado, Magnoavipes track)
"""

TITLE = "Dinosaur kahan gaye?"
OUT_NAME = "dinosaur_kahan_gaye.mp4"
SLUG = "dinosaurs"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Ek zamaane mein ye poori duniya par raaj karte the... phir achaanak kahan gaye?",
     "एक जमाने में ये पूरी दुनिया पर राज करते थे, फिर अचानक कहाँ गए?"),
    ("hook", "End mein mazedaar quiz hai, dekhte hain tum kitne jawab de paate ho!",
     "एंड में मजेदार क्विज है, देखते हैं तुम कितने जवाब दे पाते हो!"),
    ("title", "Dinosaur! Aaj pata lagaate hain, ye kab the, kaise the, aur kahan gaye!",
     "डायनासोर! आज पता लगाते हैं, ये कब थे, कैसे थे, और कहाँ गए!"),
    # ---- chapter 1: when did they live?
    ("ch1", "Raaz number 1! Dinosaur kab rehte the?",
     "राज नंबर एक! डायनासोर कब रहते थे?"),
    ("when", "Lagbhag 23 crore saal pehle, Prithvi par pehle dinosaur aaye!",
     "लगभग तेईस करोड़ साल पहले, पृथ्वी पर पहले डायनासोर आए!"),
    ("when", "Inhone 16 crore saal se bhi zyada, zameen par raaj kiya!",
     "इन्होंने सोलह करोड़ साल से भी ज्यादा, जमीन पर राज किया!"),
    ("when", "Is lambe samay ke teen hisse hain. Purana daur, beech ka daur, aur aakhri daur!",
     "इस लंबे समय के तीन हिस्से हैं, पुराना दौर, बीच का दौर, और आखिरी दौर!"),
    ("when", "Aakhri daur, lagbhag 6 crore 60 lakh saal pehle khatam hua.",
     "आखिरी दौर, लगभग छह करोड़ साठ लाख साल पहले खत्म हुआ।"),
    ("human", "Insaan toh bahut baad mein aaye, sirf lagbhag 3 lakh saal pehle!",
     "इंसान तो बहुत बाद में आए, सिर्फ लगभग तीन लाख साल पहले!"),
    ("human", "Yaani dinosaur aur insaan, kabhi saath nahi rahe!",
     "यानी डायनासोर और इंसान, कभी साथ नहीं रहे!"),
    # ---- chapter 2: fossils
    ("ch2", "Raaz number 2! Jab kisi insaan ne dinosaur dekha hi nahi, toh hamein kaise pata?",
     "राज नंबर दो! जब किसी इंसान ने डायनासोर देखा ही नहीं, तो हमें कैसे पता?"),
    ("fossil", "Fossil se! Chattaanon mein dinosaur ki haddiyan, daant, pairon ke nishaan, aur ande milte hain.",
     "फॉसिल से! चट्टानों में डायनासोर की हड्डियाँ, दाँत, पैरों के निशान, और अंडे मिलते हैं।"),
    ("bury", "Jab koi dinosaur mara, toh uski haddiyan mitti aur ret ke neeche dab gayi.",
     "जब कोई डायनासोर मरा, तो उसकी हड्डियाँ मिट्टी और रेत के नीचे दब गईं।"),
    ("bury", "Laakhon saal mein, wo haddiyan dheere dheere patthar ban gayi!",
     "लाखों साल में, वो हड्डियाँ धीरे धीरे पत्थर बन गईं!"),
    ("dig", "Vaigyanik inhe dhyaan se khodte hain, aur museum mein jodkar poora dhaancha khada karte hain!",
     "वैज्ञानिक इन्हें ध्यान से खोदते हैं, और म्यूजियम में जोड़कर पूरा ढाँचा खड़ा करते हैं!"),
    # ---- chapter 3: meet four dinosaurs
    ("ch3", "Mashhoor dinosaurs se milne ka samay!",
     "मशहूर डायनासोरों से मिलने का समय!"),
    ("diplo", "Itni lambi gardan, aur itni lambi poonchh! Kaun hai ye?",
     "इतनी लंबी गर्दन, और इतनी लंबी पूँछ! कौन है ये?"),
    ("diplo", "Diplodocus! Ye lagbhag 26 metre lamba tha, do bus se bhi lamba!",
     "डिप्लोडोकस! ये लगभग छब्बीस मीटर लंबा था, दो बसों से भी लंबा!"),
    ("diplo", "Diplodocus sirf ped paudhe khaata tha, aur beech ke daur mein rehta tha.",
     "डिप्लोडोकस सिर्फ पेड़ पौधे खाता था, और बीच के दौर में रहता था।"),
    ("trex", "Bade bade, nukile daant! Ye kiske hain?",
     "बड़े बड़े, नुकीले दाँत! ये किसके हैं?"),
    ("trex", "T. rex! Ye lagbhag 12 metre lamba, aur lagbhag 7 hazaar kilo ka tha!",
     "टी रेक्स! ये लगभग बारह मीटर लंबा, और लगभग सात हजार किलो का था!"),
    ("trex", "Itna bada, lekin iske haath bahut chhote the!",
     "इतना बड़ा, लेकिन इसके हाथ बहुत छोटे थे!"),
    ("trice", "Teen nukile seeng! Ye kiske hain?",
     "तीन नुकीले सींग! ये किसके हैं?"),
    ("trice", "Triceratops! Iske naam ka matlab hi hai, teen seeng wala chehra!",
     "ट्राइसेराटॉप्स! इसके नाम का मतलब ही है, तीन सींग वाला चेहरा!"),
    ("trice", "Triceratops ped paudhe khaata tha, aur T. rex ke zamaane mein hi rehta tha.",
     "ट्राइसेराटॉप्स पेड़ पौधे खाता था, और टी रेक्स के जमाने में ही रहता था।"),
    ("raptor", "Chhota sa, patla sa sir, aur pair mein muda hua nakhoon! Kaun hai ye?",
     "छोटा सा, पतला सा सिर, और पैर में मुड़ा हुआ नाखून! कौन है ये?"),
    ("raptor", "Velociraptor! Asal mein ye chhota sa tha, sirf lagbhag 7 kilo ka!",
     "वेलोसिरैप्टर! असल में ये छोटा सा था, सिर्फ लगभग सात किलो का!"),
    ("raptor", "Iske shareer par pankh bhi the! Ye baat yaad rakhna!",
     "इसके शरीर पर पंख भी थे! ये बात याद रखना!"),
    ("gap", "Mazedaar baat! T. rex aur Diplodocus kabhi nahi mile!",
     "मजेदार बात! टी रेक्स और डिप्लोडोकस कभी नहीं मिले!"),
    ("gap", "Unke beech, lagbhag 8 crore saal ka farak tha!",
     "उनके बीच, लगभग आठ करोड़ साल का फर्क था!"),
    ("gap", "Yaani T. rex, Diplodocus se zyada, hamaare zamaane ke paas tha!",
     "यानी टी रेक्स, डिप्लोडोकस से ज्यादा, हमारे जमाने के पास था!"),
    # ---- chapter 4: dinosaurs of India
    ("ch4", "Kya Bharat mein bhi dinosaur the?",
     "क्या भारत में भी डायनासोर थे?"),
    ("india", "Bilkul the! Gujarat ke Raiyoli gaon mein, dinosaur ke bahut saare ande aur haddiyan mili hain.",
     "बिल्कुल थे! गुजरात के रैयोली गाँव में, डायनासोर के बहुत सारे अंडे और हड्डियाँ मिली हैं।"),
    ("india", "Wahan ab ek dinosaur fossil park hai, jahan tum ye fossil dekh sakte ho!",
     "वहाँ अब एक डायनासोर फॉसिल पार्क है, जहाँ तुम ये फॉसिल देख सकते हो!"),
    ("raja", "Gujarat mein hi mila tha, Rajasaurus! Yaani Narmada ka raja!",
     "गुजरात में ही मिला था, राजासौरस! यानी नर्मदा का राजा!"),
    ("raja", "Rajasaurus lagbhag 9 metre lamba tha, aur iske sir par ek chhota sa seeng tha.",
     "राजासौरस लगभग नौ मीटर लंबा था, और इसके सिर पर एक छोटा सा सींग था।"),
    # ---- chapter 5: where did they go?
    ("ch5", "Sabse bada sawaal! Dinosaur kahan gaye?",
     "सबसे बड़ा सवाल! डायनासोर कहाँ गए?"),
    ("ast", "Lagbhag 6 crore 60 lakh saal pehle, antariksh se ek bahut bada patthar aaya.",
     "लगभग छह करोड़ साठ लाख साल पहले, अंतरिक्ष से एक बहुत बड़ा पत्थर आया।"),
    ("ast", "Ise asteroid kehte hain. Ye 10 kilometre se bhi bada tha!",
     "इसे एस्टेरॉयड कहते हैं, ये दस किलोमीटर से भी बड़ा था!"),
    ("crater", "Asteroid aaj ke Mexico ke paas, Prithvi se takraaya.",
     "एस्टेरॉयड आज के मेक्सिको के पास, पृथ्वी से टकराया।"),
    ("crater", "Wahan zameen ke neeche, aaj bhi lagbhag 200 kilometre bada gaddha chhupa hai!",
     "वहाँ जमीन के नीचे, आज भी लगभग दो सौ किलोमीटर बड़ा गड्ढा छिपा है!"),
    ("dust", "Takkar se itni dhool aur dhuaan utha, ki Suraj ki roshni chhup gayi.",
     "टक्कर से इतनी धूल और धुआँ उठा, कि सूरज की रोशनी छिप गई।"),
    ("dust", "Roshni ke bina ped paudhe sookhne lage, aur khaana kam ho gaya.",
     "रोशनी के बिना पेड़ पौधे सूखने लगे, और खाना कम हो गया।"),
    ("dust", "Isliye zyaadatar dinosaur, dheere dheere khatam ho gaye.",
     "इसलिए ज्यादातर डायनासोर, धीरे धीरे खत्म हो गए।"),
    # ---- chapter 6: birds are living dinosaurs
    ("ch6", "Lekin ruko! Saare dinosaur khatam nahi hue!",
     "लेकिन रुको! सारे डायनासोर खत्म नहीं हुए!"),
    ("birds", "Kuch chhote, pankh wale dinosaur bach gaye.",
     "कुछ छोटे, पंख वाले डायनासोर बच गए।"),
    ("birds", "Unhe aaj hum kehte hain, pakshi!",
     "उन्हें आज हम कहते हैं, पक्षी!"),
    ("birds", "Murgi, kabootar, gauraiya, ye sab, aaj ke dinosaur hain!",
     "मुर्गी, कबूतर, गौरैया, ये सब, आज के डायनासोर हैं!"),
    ("birds", "Kabootar aur T. rex, ek hi dinosaur parivaar ke hain!",
     "कबूतर और टी रेक्स, एक ही डायनासोर परिवार के हैं!"),
    ("birds", "Velociraptor ke pankh yaad hain? Pakshiyon ke pankh bhi, dinosaur se hi aaye hain!",
     "वेलोसिरैप्टर के पंख याद हैं? पक्षियों के पंख भी, डायनासोर से ही आए हैं!"),
    ("feet", "Kabootar ka pair dekho, aur dinosaur ke pair ka nishaan!",
     "कबूतर का पैर देखो, और डायनासोर के पैर का निशान!"),
    ("feet", "Dono mein teen ungliyan aage ki taraf! Kitne milte julte hain na?",
     "दोनों में तीन उंगलियाँ आगे की तरफ! कितने मिलते जुलते हैं ना?"),
    # ---- chapter 7: look at home
    ("ch7", "Ghar par dekho! Ek kabootar ya murgi ko chalte hue, door se dhyaan se dekho.",
     "घर पर देखो! एक कबूतर या मुर्गी को चलते हुए, दूर से ध्यान से देखो।"),
    ("task", "Uske pairon par chhote chhote scales, aur aage teen ungliyan dhoondo!",
     "उसके पैरों पर छोटे छोटे स्केल्स, और आगे तीन उंगलियाँ ढूँढो!"),
    ("task", "Tumhe apne ghar ke paas hi, ek chhota sa dinosaur dikh jaayega!",
     "तुम्हें अपने घर के पास ही, एक छोटा सा डायनासोर दिख जाएगा!"),
    # ---- quiz, recap, end
    ("quiz", "Quiz time! Batao, kya dinosaur aur insaan kabhi saath rehte the? Haan, ya nahi?",
     "क्विज टाइम! बताओ, क्या डायनासोर और इंसान कभी साथ रहते थे? हाँ, या नहीं?"),
    ("quiz", "Sahi jawab, nahi! Dinosaur, insaanon se karodon saal pehle the.",
     "सही जवाब, नहीं! डायनासोर, इंसानों से करोड़ों साल पहले थे।"),
    ("quiz2", "Agla sawaal! Laakhon saal mein, dinosaur ki haddiyan kya ban jaati hain? Lakdi, patthar, ya plastic?",
     "अगला सवाल! लाखों साल में, डायनासोर की हड्डियाँ क्या बन जाती हैं? लकड़ी, पत्थर, या प्लास्टिक?"),
    ("quiz2", "Sahi jawab, patthar! Inhe kehte hain fossil.",
     "सही जवाब, पत्थर! इन्हें कहते हैं फॉसिल।"),
    ("quiz3", "Teesra sawaal! Aaj ke zamaane mein, dinosaur ke parivaar mein kaun hain? Machhli, billi, ya pakshi?",
     "तीसरा सवाल! आज के जमाने में, डायनासोर के परिवार में कौन हैं? मछली, बिल्ली, या पक्षी?"),
    ("quiz3", "Sahi jawab, pakshi! Pakshi, aaj ke dinosaur hain.",
     "सही जवाब, पक्षी! पक्षी, आज के डायनासोर हैं।"),
    ("score", "Teeno jawab sahi? Shaabaash, tum toh dinosaur expert ho!",
     "तीनों जवाब सही? शाबाश, तुम तो डायनासोर एक्सपर्ट हो!"),
    ("recap", "Toh yaad rakho! Dinosaur lagbhag 23 crore saal pehle aaye, aur insaan bahut baad mein.",
     "तो याद रखो! डायनासोर लगभग तेईस करोड़ साल पहले आए, और इंसान बहुत बाद में।"),
    ("recap", "Lagbhag 6 crore 60 lakh saal pehle, asteroid ki takkar ke baad, zyaadatar dinosaur khatam ho gaye.",
     "लगभग छह करोड़ साठ लाख साल पहले, एस्टेरॉयड की टक्कर के बाद, ज्यादातर डायनासोर खत्म हो गए।"),
    ("recap", "Lekin pakshi bach gaye. Pakshi, aaj ke dinosaur hain!",
     "लेकिन पक्षी बच गए, पक्षी आज के डायनासोर हैं!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"dinosaur", "dinosaurs", "raaj", "quiz", "23", "16", "crore", "lakh", "insaan", "fossil", "chattaanon",
             "haddiyan", "daant", "nishaan", "ande", "patthar", "museum", "dhaancha", "gardan", "poonchh",
             "diplodocus", "26", "rex", "haath", "seeng", "triceratops", "chehra", "velociraptor", "pankh", "nakhoon",
             "bharat", "gujarat", "raiyoli", "rajasaurus", "narmada", "raja", "asteroid", "mexico", "gaddha", "dhool",
             "roshni", "suraj", "pakshi", "murgi", "kabootar", "gauraiya", "parivaar", "ungliyan", "scales", "like",
             "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "trexm": ("File:Tyrannosaurus rex RTMP.jpg", "CC BY 4.0", "IJReid"),
    "hall": ("File:Dinosaur Hall (10436523194).jpg", "CC0", "Gary Todd"),
    "trexs": ("File:Tyrannosaurus Rex Skeleton (9974258606).jpg", "CC0", "Gary Todd"),
    "skull": ("File:150411-A-RO090-001 Skull of Montana's T. Rex.JPG", "Public domain", "U.S. Army Corps of Engineers"),
    "trex": ("File:Tyrannosaurus Rex skeleton is on display in the Dinosaurs hall at the Smithsonian's National Museum of Natural History in Washington, D.C..jpg", "Public domain", "U.S. Department of Agriculture"),
    "horns": ("File:Museum of Science, Boston, MA - IMG 3206.JPG", "Public domain", "Daderot"),
    "trice": ("File:Fossil Triceratops.jpg", "CC0", "TheUltimateGrass"),
    "dippy": ("File:Dippy in Cardiff.jpg", "CC BY 2.0", "Ben Salter"),
    "dhall": ("File:Dinosaurier Diploducus (31519830493).jpg", "CC BY 2.0", "dronepicr"),
    "rskull": ("File:Velociraptor Skull Front Lateral (50669160442).jpg", "Public domain", "YVC Biology Department"),
    "raptor": ("File:Velociraptor Wyoming Dinosaur Center.jpg", "CC BY 2.0", "Ben Townsend"),
    "eggs": ("File:Dinosaur Egg Nest.jpg", "CC0", "Gary Todd"),
    "track": ("File:Magnoavipes dinosaur track (Dakota Sandstone, Lower Cretaceous; Dinosaur Ridge, Colorado, USA) 2 (22022361868).jpg", "CC BY 2.0", "James St. John"),
    "bones": ("File:Spinophorosaurus digsite.jpg", "CC BY 2.0", "UNED (Universidad Nacional de Educacion a Distancia)"),
    "dig": ("File:Sauropod excavation in Utah.jpg", "CC BY 2.0", "UNED (Universidad Nacional de Educacion a Distancia)"),
    "india": ("File:India vegetation, natural and cultivated, favorable weather boosts Indian agriculture, April 2008.jpg", "Public domain", "NASA Earth Observatory"),
    "egg": ("File:Egg Replica of Dinosaur 01.jpg", "CC0", "Dev Jadiya"),
    "raja": ("File:Skull Replica of Rajasaurus narmadensis 01.jpg", "CC0", "Dev Jadiya"),
    "bennu": ("File:Bennu mosaic OSIRIS-REx.jpg", "Public domain", "NASA/Goddard/University of Arizona"),
    "earth": ("File:The Earth seen from Apollo 17.jpg", "Public domain", "NASA/Apollo 17 crew"),
    "chx": ("File:Chicxulub.jpg", "Public domain", "NASA/JPL-Caltech (Shuttle Radar Topography Mission)"),
    "archae": ("File:Archaeopteryx lithographica paris.JPG", "Public domain", "LadyofHats"),
    "pigeon": ("File:Feral pigeon walking on cobblestone or paved surface.jpg", "CC0", "Salwa Farwaneh Dameh"),
    "dove": ("File:Rock dove (Columba livia) standing on place de la Bourse, Brussels, Belgium (DSCF4424-cropped).jpg", "CC BY 4.0", "Trougnouf"),
    "sparrow": ("File:House sparrow - Jamnagar 2022-05-25.jpg", "CC BY 4.0", "Mahmadanesh"),
    "hen": ("File:Schwedisches Blumenhuhn, Henne.JPG", "CC0", "Nobody75"),
}
# Short pieces of videos, used as frames assets/dinosaurs/<key>_000.jpg ... (dinosaurs.js plays them; without them it
# shows a photo). Kept out of ASSETS because fetch_assets.py reads only photos. To remake them, download the video
# from Commons and run:  ffmpeg -ss A -t D -i video -vf fps=15,scale=1280:-2 -q:v 4 -start_number 0 <key>_%03d.jpg
VIDEO_ASSETS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
# per-line seeds and speeds, chosen by faster-whisper checks of every line (others: seed 7, speed 1.05).
# Voice text avoids ':' (F5 voices it as a breathy 'h'); commas instead.
F5_SEEDS = {7: 11, 58: 11, 60: 11}   # chosen by faster-whisper (small, then medium) checks
F5_SPEEDS = {0: 0.9, 3: 0.9, 7: 0.9, 17: 0.9, 20: 0.9, 29: 0.9, 42: 0.9, 45: 0.9, 47: 0.9, 56: 0.9, 60: 0.9, 62: 0.9}   # slower for a short word at a line start (एक, तो) or a dropped word
PAUSE = {[l[0] for l in LINES].index(q): 3.4 for q in ("quiz", "quiz2", "quiz3")}   # quiz: thinking time after the question
GAP, SCENE_GAP = 0.26, 0.42           # a little more air between lines than longform.TIMING (kids 5-10)
HOLD = {"when": 0.4, "human": 0.4, "bury": 0.4, "gap": 0.5, "crater": 0.3, "feet": 0.4, "task": 0.4}   # time to see a diagram

ERA1, ERA2, ERA3 = "#FF8A65", "#8BD66B", "#4FC3F7"      # purana, beech ka, aakhri daur (Triassic, Jurassic, Cretaceous)
STONE, GREEN, INDIA, SKY, BIRD, HOME = "#D9B98C", "#8BD66B", "#FF9933", "#FF7A5C", "#4FC3F7", "#CE93D8"
SCENES = {
    "hook": {"chapter": "Intro"},                                         # drawn in dinosaurs.js (S.hook)
    "title": {},                                                          # S.title: the busy museum hall + title
    "ch1": {"tpl": "chapter", "num": 1, "title": "DINOSAUR KAB THE?", "sub": "Purana, beech ka aur aakhri daur",
            "photo": "trexm", "obj_fit": "photo", "z": 2.4, "cx": 0.8, "cy": 0.25, "col": "#FFB74D",
            "chapter": "Dinosaur kab the?", "short": "Kab the?"},
    "when": {},
    "human": {},
    "ch2": {"tpl": "chapter", "num": 2, "title": "FOSSIL", "sub": "Hamein kaise pata chala?",
            "photo": "bones", "obj_fit": "photo", "z": 1.5, "cx": 0.55, "cy": 0.55, "col": STONE,
            "chapter": "Fossil: hamein kaise pata?", "short": "Fossil"},
    "fossil": {},
    "bury": {},
    "dig": {},
    "ch3": {"tpl": "chapter", "num": 3, "title": "MILO DINOSAURS SE", "sub": "Kaun hai ye? Pehchano!",
            "photo": "dhall", "obj_fit": "photo", "z": 1.6, "cx": 0.3, "cy": 0.38, "col": GREEN,
            "chapter": "Mashhoor dinosaurs se milo", "short": "Mashhoor dinosaurs"},
    "diplo": {},
    "trex": {},
    "trice": {},
    "raptor": {},
    "gap": {},
    "ch4": {"tpl": "chapter", "num": 4, "title": "BHARAT KE DINOSAUR", "sub": "Gujarat ke ande aur Rajasaurus",
            "photo": "raja", "obj_fit": "photo", "z": 1.0, "cx": 0.47, "cy": 0.55, "col": INDIA,
            "chapter": "Bharat ke dinosaur", "short": "Bharat"},
    "india": {},
    "raja": {},
    "ch5": {"tpl": "chapter", "num": 5, "title": "DINOSAUR KAHAN GAYE?", "sub": "Antariksh se aaya ek patthar",
            "photo": "bennu", "obj_fit": "photo", "z": 1.5, "cx": 0.5, "cy": 0.5, "col": SKY,
            "chapter": "Dinosaur kahan gaye?", "short": "Kahan gaye?"},
    "ast": {},
    "crater": {},
    "dust": {},
    "ch6": {"tpl": "chapter", "num": 6, "title": "AAJ KE DINOSAUR", "sub": "Saare khatam nahi hue!",
            "photo": "dove", "obj_fit": "photo", "z": 1.5, "cx": 0.6, "cy": 0.42, "col": BIRD,
            "chapter": "Pakshi: aaj ke dinosaur", "short": "Pakshi"},
    "birds": {},
    "feet": {},
    "ch7": {"tpl": "chapter", "num": 7, "title": "GHAR PAR DEKHO", "sub": "Door se, dhyaan se",
            "photo": "pigeon", "obj_fit": "photo", "z": 1.0, "cx": 0.53, "cy": 0.5, "col": HOME,
            "chapter": "Ghar par dekho", "short": "Ghar par"},
    "task": {},
    "quiz": {"tpl": "quiz", "q": "DINOSAUR AUR INSAAN KABHI SAATH THE?",
             "options": ["HAAN", "NAHI"], "answer": 1, "ask": "haan",
             "reveal": "line2", "count": 3, "bg_photo": "hall", "chapter": "Quiz time",
             "explain": {"text": "DINOSAUR KARODON SAAL PEHLE THE", "at": "karodon"}},
    "quiz2": {"tpl": "quiz", "q": "LAAKHON SAAL MEIN HADDIYAN KYA BANTI HAIN?",
              "options": ["LAKDI", "PATTHAR", "PLASTIC"], "answer": 1, "ask": "lakdi",
              "reveal": "line2", "count": 3, "bg_photo": "dhall",
              "explain": {"text": "PATTHAR BANI HADDI = FOSSIL", "at": "fossil"}},
    "quiz3": {"tpl": "quiz", "q": "AAJ DINOSAUR KE PARIVAAR MEIN KAUN?",
              "options": ["MACHHLI", "BILLI", "PAKSHI"], "answer": 2, "ask": "machhli",
              "reveal": "line2", "count": 3, "bg_photo": "trexs",
              "explain": {"text": "PAKSHI = AAJ KE DINOSAUR", "at": "pakshi#3"}},
    "score": {},
    "recap": {"tpl": "list", "title": "YAAD RAKHO!", "chapter": "Yaad rakho", "bg_photo": "hall", "col": "#FFD23F",
              "items": [{"text": "Dinosaur lagbhag 23 crore saal pehle aaye, insaan bahut baad mein", "at": "dinosaur", "col": ERA2},
                        {"text": "6.6 crore saal pehle asteroid ki takkar, zyaadatar dinosaur khatam", "at": "line2", "col": SKY},
                        {"text": "Pakshi bach gaye: pakshi aaj ke dinosaur hain!", "at": "line3", "col": BIRD}]},
    "end": {"tpl": "end", "at": "subscribe", "bg_photo": "hall"},        # S.end (dinosaurs.js) adds the LIKE tap
}


def music_hits(tl, kw):
    """Riser + soft boom under the biggest reveals: T. rex and the birds (never under the asteroid)."""
    return [kw(tl, "trex", "rex"), kw(tl, "birds", "pakshi")]


def sfx(put, tl, kw, M):
    """the like tap on the end card (the subscribe tap comes from the end template's own sound)"""
    t = kw(tl, "end", "like")
    put(M.pop(0.15), t - 0.2)
    put(M.click(0.4), t + 0.45)
