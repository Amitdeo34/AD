"""Long video (16:9): "Ped khana kaise banate hain?" — how plants make their food (photosynthesis), for kids 5-10
and their parents.

FORMAT = "long" (1920x1080, 30 fps, scene templates from engine/long.js), built like episodes/seasons.py.
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari, numbers written as words).
Most scenes are data in SCENES below; the diagrams (S.hook, S.needs, S.roots, S.stoma, S.chloro, S.kitchen,
S.breathe, S.ocean, S.store, S.chain, S.demo) are drawn by hand in episodes/photosynthesis.js, which also gives
this episode a leafy green background in place of the starry one.

Facts used (checked Dec 2026; kept simple, few numbers, "lagbhag" where rounded):
  - plants use sunlight, water and carbon dioxide to make sugar (glucose) and oxygen; they take in carbon dioxide
    and water from the air and soil; the plant releases the oxygen back into the air and stores energy in the
    glucose; chlorophyll absorbs blue and red light and reflects green light, so plants look green; herbivores get
    this energy by eating plants; most life on Earth depends on photosynthesis (National Geographic Education,
    "Photosynthesis")
  - water with dissolved nutrients goes into the roots and climbs up tiny tubes in the roots, stems and branches,
    all the way to the farthest and highest leaf (USGS Water Science School, "Plant Uptake")
  - leaves have tiny holes called stomata that open and close to let the leaves draw in carbon dioxide and
    release oxygen (National Geographic, "Did you know cherry trees can 'breathe'?", 2025)
  - we breathe out carbon dioxide (it is the gas the leaves take in; National Geographic Education, "Photosynthesis")
  - about half of Earth's oxygen comes from the ocean, an estimate that changes with time; most of it is made by
    ocean plankton (NOAA Ocean Service, "How much oxygen comes from the ocean?"). Said as "vaigyanikon ka andaaza
    hai ... lagbhag aadhi oxygen".
  - phytoplankton are microscopic organisms living in water, most of them single-celled plants (some are bacteria
    or protists); like land plants they have chlorophyll, use sunlight for photosynthesis and release oxygen
    (NASA Earth Observatory, "What are Phytoplankton?"). Said as "nanhe nanhe paudhon jaise jeev".
  - a potato is a tuber, a modified stem, full of storage cells loaded with starch; the plant sends sugar to this
    store (University of Arkansas Cooperative Extension Service, "Plant of the Week: Tubers")
  - sugarcane makes sucrose in its leaves and stores it in the stalk (Wang, Nayak, Koch and Ming, "Carbon partitioning
    in sugarcane (Saccharum species)", Frontiers in Plant Science 4:201, 2013, mini review); sugar and gur are made
    from the cane juice
  - producers (plants) make their own food from sunlight and are the first level of every food chain; animals
    that eat plants come next (National Geographic Education, "Food Chain")
  - a plant kept in the dark turns pale for lack of chlorophyll and its stem grows long and thin; in light the
    leaves turn green (J. W. Kimball, Biology, "Etiolation"); without light a plant cannot make its food
    (National Geographic Education, "Photosynthesis")
"""

TITLE = "Ped khana kaise banate hain?"
OUT_NAME = "ped_khana_kaise_banate_hain.mp4"
SLUG = "photosynthesis"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Hum khana khaate hain, tabhi toh hum bade hote hain!",
     "हम खाना खाते हैं, तभी तो हम बड़े होते हैं!"),
    ("hook", "Par kya tumne kabhi kisi ped ko khana khaate dekha hai?",
     "पर क्या तुमने कभी किसी पेड़ को खाना खाते देखा है?"),
    ("hook", "Phir ek chhota sa beej, itna bada ped kaise ban jaata hai?",
     "फिर एक छोटा सा बीज, इतना बड़ा पेड़ कैसे बन जाता है?"),
    ("title", "Chalo, aaj pata lagaate hain: ped apna khana kaise banate hain!",
     "चलो, आज पता लगाते हैं, पेड़ अपना खाना कैसे बनाते हैं!"),
    # ---- chapter 1: what a plant needs
    ("ch1", "Paudhe ki rasoi mein, teen cheezein chahiye!",
     "पौधे की रसोई में, तीन चीजें चाहिए!"),
    ("needs", "Sabse pehle chahiye dhoop, yaani Suraj ki roshni!",
     "सबसे पहले चाहिए धूप, यानी सूरज की रोशनी!"),
    ("needs", "Paani bhi chahiye, jo mitti mein hota hai.",
     "पानी भी चाहिए, जो मिट्टी में होता है।"),
    ("needs", "Teesri cheez hai hawa mein chhupi ek gas: carbon dioxide!",
     "तीसरी चीज है हवा में छुपी एक गैस, कार्बन डाइऑक्साइड!"),
    ("needs", "Hum saans chhodte hain, toh carbon dioxide bahar nikalti hai. Aur paudhe use andar lete hain!",
     "हम साँस छोड़ते हैं, तो कार्बन डाइऑक्साइड बाहर निकलती है। और पौधे उसे अंदर लेते हैं!"),
    # ---- chapter 2: roots drink, the stem carries water up
    ("ch2", "Paani patton tak kaise pahunchta hai?",
     "पानी पत्तों तक कैसे पहुँचता है?"),
    ("roots", "Paudhe ki jadein, mitti ke andar door door tak phaili hoti hain.",
     "पौधे की जड़ें, मिट्टी के अंदर दूर दूर तक फैली होती हैं।"),
    ("roots", "Jadein mitti se paani peeti hain, bilkul straw ki tarah!",
     "जड़ें मिट्टी से पानी पीती हैं, बिल्कुल स्ट्रॉ की तरह!"),
    ("roots", "Tane ki nanhi nanhi nalliyon se, ye paani upar patton tak pahunchta hai.",
     "तने की नन्ही नन्ही नलियों से, ये पानी ऊपर पत्तों तक पहुँचता है।"),
    ("tall", "Itne bade bargad ke ped mein bhi, paani sabse oonchi patti tak pahunch jaata hai!",
     "इतने बड़े बरगद के पेड़ में भी, पानी सबसे ऊँची पत्ती तक पहुँच जाता है!"),
    # ---- chapter 3: stomata
    ("ch3", "Patton par hoti hain nanhi nanhi khidkiyaan!",
     "पत्तों पर होती हैं नन्ही नन्ही खिड़कियाँ!"),
    ("stoma", "Patti par bahut saare nanhe chhed hote hain, itne chhote ki aankh se dikhte bhi nahi!",
     "पत्ती पर बहुत सारे नन्हे छेद होते हैं, इतने छोटे कि आँख से दिखते भी नहीं!"),
    ("stoma", "Inhe kehte hain stomata. Microscope se ye aise dikhte hain!",
     "इन्हें कहते हैं स्टोमेटा। माइक्रोस्कोप से ये ऐसे दिखते हैं!"),
    ("stoma", "Stomata khulte aur band hote hain. Inhi se carbon dioxide patti ke andar jaati hai.",
     "स्टोमेटा खुलते और बंद होते हैं। इन्हीं से कार्बन डाइऑक्साइड पत्ती के अंदर जाती है।"),
    # ---- chapter 4: chlorophyll
    ("ch4", "Patte hare kyun hote hain?",
     "पत्ते हरे क्यों होते हैं?"),
    ("chloro", "Patton mein ek hara rang hota hai, jiska naam hai chlorophyll.",
     "पत्तों में एक हरा रंग होता है, जिसका नाम है क्लोरोफिल।"),
    ("chloro", "Chlorophyll Suraj ki roshni ko pakad leta hai, jaise ek solar panel!",
     "क्लोरोफिल सूरज की रोशनी को पकड़ लेता है, जैसे एक सोलर पैनल!"),
    ("chloro", "Dhoop mein bahut saare rang chhupe hote hain. Chlorophyll laal aur neela rang le leta hai,",
     "धूप में बहुत सारे रंग छुपे होते हैं। क्लोरोफिल लाल और नीला रंग ले लेता है,"),
    ("chloro", "par hara rang lauta deta hai. Isliye patte humein hare dikhte hain!",
     "पर हरा रंग लौटा देता है। इसलिए पत्ते हमें हरे दिखते हैं!"),
    # ---- chapter 5: the leaf is a kitchen
    ("ch5", "Patti ki rasoi mein kya pakta hai?",
     "पत्ती की रसोई में क्या पकता है?"),
    ("kitchen", "Patti ek chhoti si rasoi hai, aur dhoop uska chulha!",
     "पत्ती एक छोटी सी रसोई है, और धूप उसका चूल्हा!"),
    ("kitchen", "Dhoop ki taakat se, patti paani aur carbon dioxide ko milaakar, cheeni banati hai.",
     "धूप की ताकत से, पत्ती पानी और कार्बन डाइऑक्साइड को मिलाकर, चीनी बनाती है।"),
    ("kitchen", "Yahi meetha khana, paudhe ko badhne ki taakat deta hai!",
     "यही मीठा खाना, पौधे को बढ़ने की ताकत देता है!"),
    ("kitchen", "Saath mein patti oxygen bhi banati hai, jo stomata se bahar hawa mein chali jaati hai.",
     "साथ में पत्ती ऑक्सीजन भी बनाती है, जो स्टोमेटा से बाहर हवा में चली जाती है।"),
    ("kitchen", "Patti ke is jaadu ko kehte hain photosynthesis, yaani prakash sanshleshan!",
     "पत्ती के इस जादू को कहते हैं फोटोसिंथेसिस, यानी प्रकाश संश्लेषण!"),
    # ---- chapter 6: oxygen
    ("ch6", "Patton ki banayi oxygen kahan jaati hai?",
     "पत्तों की बनाई ऑक्सीजन कहाँ जाती है?"),
    ("breathe", "Hum har saans mein oxygen lete hain. Ye oxygen, photosynthesis se hi banti hai!",
     "हम हर साँस में ऑक्सीजन लेते हैं। ये ऑक्सीजन, फोटोसिंथेसिस से ही बनती है!"),
    ("breathe", "Hum carbon dioxide chhodte hain, aur paudhe oxygen chhodte hain. Kitni achhi dosti hai!",
     "हम कार्बन डाइऑक्साइड छोड़ते हैं, और पौधे ऑक्सीजन छोड़ते हैं। कितनी अच्छी दोस्ती है!"),
    ("ocean", "Lekin oxygen sirf pedon se nahi aati! Samundar mein, nanhe nanhe paudhon jaise jeev rehte hain.",
     "लेकिन ऑक्सीजन सिर्फ पेड़ों से नहीं आती! समुंदर में, नन्हे नन्हे पौधों जैसे जीव रहते हैं।"),
    ("ocean", "Inhe kehte hain phytoplankton. Ye itne chhote hain, ki microscope se hi dikhte hain.",
     "इन्हें कहते हैं फाइटोप्लैंकटन। ये इतने छोटे हैं, कि माइक्रोस्कोप से ही दिखते हैं।"),
    ("ocean", "Vaigyanikon ka andaaza hai, ki Prithvi ki lagbhag aadhi oxygen, samundar se aati hai.",
     "वैज्ञानिकों का अंदाजा है, कि पृथ्वी की लगभग आधी ऑक्सीजन, समुंदर से आती है।"),
    ("ocean", "Iska zyaadatar hissa, yahi nanhe jeev banaate hain!",
     "इसका ज्यादातर हिस्सा, यही नन्हे जीव बनाते हैं!"),
    # ---- chapter 7: the food we eat
    ("ch7", "Hamara khana bhi, paudhon se hi aata hai!",
     "हमारा खाना भी, पौधों से ही आता है!"),
    ("store", "Paudhe apna bacha hua khana, sambhaal kar rakhte hain.",
     "पौधे अपना बचा हुआ खाना, संभाल कर रखते हैं।"),
    ("store", "Aalu mein paudha apna khana jama karta hai. Aalu asal mein, zameen ke neeche ugne wala tana hai!",
     "आलू में पौधा अपना खाना जमा करता है। आलू असल में, जमीन के नीचे उगने वाला तना है!"),
    ("store", "Ganne ke tane mein meetha ras bhara hota hai. Isi ras se cheeni aur gud bante hain!",
     "गन्ने के तने में मीठा रस भरा होता है। इसी रस से चीनी और गुड़ बनते हैं!"),
    ("store", "Phal, aur gehun aur chawal ke daane bhi, paudhon ka jama kiya hua khana hain!",
     "फल, और गेहूँ और चावल के दाने भी, पौधों का जमा किया हुआ खाना हैं!"),
    ("chain", "Doodh kahan se aata hai? Gaay se!",
     "दूध कहाँ से आता है? गाय से!"),
    ("chain", "Gaay ghaas khaati hai, aur ghaas apna khana dhoop se banati hai!",
     "गाय घास खाती है, और घास अपना खाना धूप से बनाती है!"),
    ("chain", "Har food chain ki shuruaat, hare paudhon se hi hoti hai!",
     "हर फूड चेन की शुरुआत, हरे पौधों से ही होती है!"),
    # ---- chapter 8: a safe home demo
    ("ch8", "Chalo, ghar par ek mazedaar prayog karte hain!",
     "चलो, घर पर एक मजेदार प्रयोग करते हैं!"),
    ("demo", "Bade logon ki madad se, do ek jaise chhote paudhe lo, alag alag gamlon mein.",
     "बड़े लोगों की मदद से, दो एक जैसे छोटे पौधे लो, अलग अलग गमलों में।"),
    ("demo", "Dhoop wali khidki par ek gamla rakho, aur doosra, andheri almaari mein.",
     "धूप वाली खिड़की पर एक गमला रखो, और दूसरा, अंधेरी अलमारी में।"),
    ("demo", "Dono ko thoda paani dete raho, aur kuch dinon baad dekho!",
     "दोनों को थोड़ा पानी देते रहो, और कुछ दिनों बाद देखो!"),
    ("demo", "Dhoop wala paudha hara bhara rahega. Andhere wala paudha peela padne lagega!",
     "धूप वाला पौधा हरा भरा रहेगा। अंधेरे वाला पौधा पीला पड़ने लगेगा!"),
    ("demo", "Kyunki bina dhoop ke, paudha apna khana nahi bana sakta.",
     "क्योंकि बिना धूप के, पौधा अपना खाना नहीं बना सकता।"),
    ("demo", "Prayog ke baad, us paudhe ko wapas dhoop mein rakh dena!",
     "प्रयोग के बाद, उस पौधे को वापस धूप में रख देना!"),
    # ---- quiz, recap, end
    ("quiz", "Quiz time! Batao, paudhe khana banane ke liye hawa se kaun si gas lete hain? Oxygen, carbon dioxide, ya nitrogen?",
     "क्विज़ टाइम! बताओ, पौधे खाना बनाने के लिए हवा से कौन सी गैस लेते हैं? ऑक्सीजन, कार्बन डाइऑक्साइड, या नाइट्रोजन?"),
    ("quiz", "Sahi jawab: carbon dioxide! Wo stomata se patti ke andar jaati hai.",
     "सही जवाब, कार्बन डाइऑक्साइड! वो स्टोमेटा से पत्ती के अंदर जाती है।"),
    ("quiz2", "Ek aur sawaal! Patton ko hara rang kaun deta hai? Paani, mitti, ya chlorophyll?",
     "एक और सवाल! पत्तों को हरा रंग कौन देता है? पानी, मिट्टी, या क्लोरोफिल?"),
    ("quiz2", "Sahi jawab: chlorophyll! Yahi hara rang, Suraj ki roshni pakadta hai.",
     "सही जवाब, क्लोरोफिल! यही हरा रंग, सूरज की रोशनी पकड़ता है।"),
    ("recap", "Toh yaad rakho! Patti ek rasoi hai. Dhoop, paani aur carbon dioxide se, wo khana banati hai.",
     "तो याद रखो! पत्ती एक रसोई है। धूप, पानी और कार्बन डाइऑक्साइड से, वो खाना बनाती है।"),
    ("recap", "Saath mein wo oxygen deti hai, jo hum saans mein lete hain.",
     "साथ में वो ऑक्सीजन देती है, जो हम साँस में लेते हैं।"),
    ("recap", "Har food chain hare paudhon se shuru hoti hai. Isliye ped paudhon ka khayal rakho!",
     "हर फूड चेन हरे पौधों से शुरू होती है। इसलिए पेड़ पौधों का ख्याल रखो!"),
    ("end", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"ped", "paudhe", "paudha", "paudhon", "beej", "khana", "rasoi", "dhoop", "suraj", "roshni", "paani",
             "hawa", "carbon", "dioxide", "jadein", "straw", "tane", "nalliyon", "bargad", "stomata", "khidkiyaan",
             "chhed", "microscope", "chlorophyll", "hara", "hare", "laal", "neela", "solar", "chulha", "cheeni",
             "meetha", "oxygen", "photosynthesis", "prakash", "sanshleshan", "saans", "dosti", "samundar",
             "phytoplankton", "aadhi", "aalu", "ganne", "gud", "gehun", "chawal", "doodh", "gaay", "ghaas", "chain",
             "prayog", "peela", "gamla", "almaari", "sawaal", "subscribe", "mazedaar", "jaadu"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "tree": ("File:Banyan tree, Paliem, Goa, India.jpg", "CC BY 4.0", "Vyacheslav Argenberg"),
    "sun": ("File:The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819.jpg", "Public domain", "NASA/SDO (AIA)"),
    "ocean": ("File:Sea sky and clouds, Ibiza, Spain.jpg", "CC0", "Joselodos"),
    "fields": ("File:(1) Agriculture and rural farms of India.jpg", "CC BY 2.0", "Rajarshi MITRA"),
    "stoma": ("File:Tomato leaf stomate 1-color.jpg", "Public domain", "Photohound"),
    "seedling": ("File:Young seedling of tomato emerging from soil - India.jpg", "CC BY 4.0", "Ksheera Piraati"),
    "leaf": ("File:Cherry leaf (27410599201).jpg", "CC0", "Fermion"),
    "plankton": ("File:Diatoms through the microscope.jpg", "Public domain", "Prof. Gordon T. Taylor, Stony Brook University"),
    "potato": ("File:Potato.JPG", "Public domain", "Bhaskaranaidu"),
    "cane": ("File:Sugarcane in 2021.01.jpg", "CC0", "CAPTAIN RAJU"),
    "banana": ("File:India - Chennai - banana vendors (2279204706).jpg", "CC BY 2.0", "McKay Savage from London, UK"),
    "wheat": ("File:Golden wheat field.jpg", "CC BY 2.0", "Nupur Dasgupta"),
    "cow": ("File:IndianCow&Calf.jpg", "CC BY 4.0", "Staraeditor"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
# per-line seeds and speeds, chosen by faster-whisper checks of every line (others: seed 7, speed 1.05).
# Voice text avoids ':' (F5 voices it as a breathy 'h'); commas instead. The last line is the series end line.
F5_SEEDS = {9: 11, 45: 11, 46: 23, 54: 23, 56: 23, 58: 23}   # per-line seeds: clearer takes (picked by the speech check); 58: the series end line (copied)
F5_SPEEDS = {40: 0.9, 41: 0.9, 53: 0.9, 55: 0.9}   # slower for a short word at a line start (फल, एक, तो) that can drop at 1.05
PAUSE = {[l[0] for l in LINES].index(q): 3.4 for q in ("quiz", "quiz2")}   # quiz: thinking time (a countdown) after the question
GAP, SCENE_GAP = 0.3, 0.5             # a little more air between lines than longform.TIMING (kids 5-10)
HOLD = {"kitchen": 0.8, "roots": 0.6, "demo": 0.6}   # a moment to see the leaf kitchen, the water's way up, the two pots

SUN, WATER, AIR, GREEN, SUGAR, OXY, FOOD, DEMO = "#FFB300", "#4FC3F7", "#B0BEC5", "#7CF29A", "#FFD54F", "#80DEEA", "#FF8A65", "#CE93D8"
SCENES = {
    "hook": {"chapter": "Intro"},                                         # drawn in photosynthesis.js (S.hook)
    "title": {"tpl": "title", "photo": "tree", "cam": [[0.5, 0.45, 1.05], [0.48, 0.42, 1.18]],
              "title": ["PED KHANA", "KAISE BANATE HAIN?"], "hl": [1], "at": "chalo", "size": 140,
              "kicker": "PHOTOSYNTHESIS", "kicker_bg": "#2E7D32", "sub": "PATTI KI RASOI KA RAAZ!", "sub_at": "ped"},
    "ch1": {"tpl": "chapter", "num": 1, "title": "KHANE KI 3 CHEEZEIN", "sub": "Dhoop, paani aur hawa",
            "photo": "sun", "size": 500, "col": SUN, "chapter": "Paudhe ko kya chahiye?", "short": "3 cheezein"},
    "needs": {},                                                          # S.needs: sun, water, CO2 around a plant
    "ch2": {"tpl": "chapter", "num": 2, "title": "JADON SE PATTON TAK", "sub": "Jadein paani peeti hain",
            "photo": "tree", "obj_fit": "photo", "z": 1.5, "cx": 0.45, "cy": 0.5, "col": WATER,
            "chapter": "Jadein aur tana: paani ka safar", "short": "Jadein"},
    "roots": {},                                                          # S.roots: root-to-leaf diagram
    "tall": {"tpl": "photo", "photo": "tree", "cam": [[0.42, 0.5, 1.0], [0.45, 0.38, 1.16]],
             "headline": {"text": "SABSE OONCHI PATTI TAK!", "at": "oonchi", "col": "#FFFFFF"},
             "label": {"text": "BARGAD KA PED", "sub": "GOA, BHARAT", "at": "bargad", "col": WATER}},
    "ch3": {"tpl": "chapter", "num": 3, "title": "PATTON KI KHIDKIYAAN", "sub": "Stomata: nanhe chhed",
            "photo": "stoma", "obj_fit": "photo", "z": 1.2, "col": AIR, "chapter": "Stomata: patton ki khidkiyaan",
            "short": "Stomata"},
    "stoma": {},                                                          # S.stoma: leaf, zoom, microscope photo, CO2 in
    "ch4": {"tpl": "chapter", "num": 4, "title": "PATTE HARE KYUN?", "sub": "Chlorophyll ka hara jaadu",
            "photo": "leaf", "obj_fit": "photo", "z": 1.3, "cx": 0.5, "cy": 0.5, "col": GREEN,
            "chapter": "Chlorophyll: patte hare kyun?", "short": "Chlorophyll"},
    "chloro": {},                                                         # S.chloro: cells, solar panel, colours
    "ch5": {"tpl": "chapter", "num": 5, "title": "PATTI KI RASOI", "sub": "Cheeni aur oxygen kaise banti hai",
            "photo": "sun", "size": 500, "col": SUGAR, "chapter": "Patti ki rasoi: photosynthesis",
            "short": "Patti ki rasoi"},
    "kitchen": {},                                                        # S.kitchen: the leaf-kitchen diagram
    "ch6": {"tpl": "chapter", "num": 6, "title": "OXYGEN KA TOHFA", "sub": "Pedon aur samundar se",
            "photo": "ocean", "obj_fit": "photo", "z": 1.3, "col": OXY, "chapter": "Oxygen: pedon aur samundar se",
            "short": "Oxygen"},
    "breathe": {},                                                        # S.breathe: us and plants, gas exchange
    "ocean": {},                                                          # S.ocean: phytoplankton, about half
    "ch7": {"tpl": "chapter", "num": 7, "title": "HAMARA KHANA", "sub": "Aalu, ganna, phal, anaaj aur doodh",
            "photo": "fields", "obj_fit": "photo", "z": 1.3, "col": FOOD, "chapter": "Hamara khana aur food chain",
            "short": "Khana"},
    "store": {},                                                          # S.store: potato, sugarcane, fruit, grain
    "chain": {},                                                          # S.chain: Sun -> grass -> cow -> milk -> us
    "ch8": {"tpl": "chapter", "num": 8, "title": "GHAR PAR PRAYOG", "sub": "Do gamle: dhoop aur andhera",
            "photo": "seedling", "obj_fit": "photo", "z": 1.5, "cx": 0.47, "cy": 0.5, "col": DEMO,
            "chapter": "Ghar par prayog", "short": "Prayog"},
    "demo": {},                                                           # S.demo: two pots, a few days later
    "quiz": {"tpl": "quiz", "q": "PAUDHE HAWA SE KAUN SI GAS LETE HAIN?",
             "options": ["OXYGEN", "CARBON DIOXIDE", "NITROGEN"], "answer": 1, "ask": "oxygen", "reveal": "line2",
             "count": 3, "bg_photo": "tree", "chapter": "Quiz time",
             "explain": {"text": "STOMATA SE PATTI KE ANDAR!", "at": "stomata"}},
    "quiz2": {"tpl": "quiz", "q": "PATTON KO HARA RANG KAUN DETA HAI?",
              "options": ["PAANI", "MITTI", "CHLOROPHYLL"], "answer": 2, "ask": "paani", "reveal": "line2",
              "count": 3, "bg_photo": "fields",
              "explain": {"text": "YAHI SURAJ KI ROSHNI PAKADTA HAI", "at": "yahi"}},
    "recap": {"tpl": "list", "title": "YAAD RAKHO!", "chapter": "Yaad rakho", "bg_photo": "tree", "col": "#FFD23F",
              "items": [{"text": "Patti = rasoi: dhoop + paani + carbon dioxide", "at": "patti", "col": GREEN},
                        {"text": "Bante hain cheeni (khana) aur oxygen", "at": "khana", "col": SUGAR},
                        {"text": "Oxygen se hum saans lete hain", "at": "saath", "col": OXY},
                        {"text": "Har food chain hare paudhon se", "at": "chain", "col": FOOD}]},
    "end": {"tpl": "end", "at": "subscribe", "bg_photo": "tree"},
}


def music_hits(tl, kw):
    """Riser + soft boom under the biggest reveals."""
    return [kw(tl, "kitchen", "cheeni"), kw(tl, "ocean", "aadhi")]
