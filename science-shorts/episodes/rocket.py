"""Long video (16:9): "Rocket antariksh tak kaise pahunchta hai?" — how a rocket gets to space: thrust (hot gas thrown
down, the rocket goes up: Newton's third law, like a balloon let go), why a rocket carries its own oxygen (oxidizer)
and a jet engine cannot go to space, gravity and why most of a rocket's weight is propellant, stages that drop away,
why a rocket leans over to go fast sideways, orbit as falling around the Earth (a ball thrown from a mountain), an
India chapter (ISRO, Sriharikota, PSLV, GSLV, LVM3, Chandrayaan-3) and a safe balloon rocket on a string at home,
for kids 5-10 and their parents.

FORMAT = "long" (1920x1080, 30 fps, scene templates from engine/long.js), built like episodes/airplane.py.
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari, numbers written as words).
Chapter cards, the quizzes and the recap are templates (SCENES below); everything else is drawn in
episodes/rocket.js: real photos and clips of rockets lifting off with fire and smoke (NASA, public domain; ISRO,
GODL-India), stage separation, the Earth from orbit, the International Space Station, the Moon and the
Chandrayaan-3 lander and rover, plus simple diagrams only (arrows, a rocket cut-away with two tanks, ten weight
blocks, a stage stack, the climb-and-lean path, Newton's mountain with three throws, the balloon on a string).
Before each part a curiosity beat (a "?", a tight close-up or a question), then the reveal, each in a different
style. No explosions, failed launches, accidents or military rockets; no company or brand is named in the voice,
the title or the tags (agencies NASA and ISRO only).

Facts used (checked Dec 2026; kept simple, "lagbhag" where rounded):
  - thrust: a rocket burns propellant and pushes exhaust out of its engine down toward the ground; in response the
    rocket moves the opposite way and lifts off; "for every action, there is an equal and opposite reaction"
    (NASA Space Place, "How Do We Launch Things Into Space?"); the combustion makes hot exhaust gas at high
    pressure, the nozzle speeds it up, and thrust comes from Newton's third law (NASA Glenn Research Center,
    Beginner's Guide to Aeronautics/Rockets, "Liquid Rocket Engine", "Rocket Propulsion"); in space a rocket has
    nothing to push against: the exhaust goes one way and the rocket the other (Union University, The Science Guys,
    "How does a rocket work in space where there is no air to push against?"); "exhaust gases coming out of the
    engine nozzle at high speed push the rocket forward", like a balloon let go (ESA Kids, "How does a rocket work?")
  - balloon: a blown-up balloon let go moves opposite to the air rushing out; the balloon rocket on a string with
    a straw is NASA JPL's classroom demonstration of Newton's third law (NASA JPL Education, "Simple Rocket
    Science"; NASA Glenn, "Balloon propulsion activity")
  - oxidizer: in a rocket "fuel and a source of oxygen, called an oxidizer" are mixed and burned; "since the
    oxidizer is carried on board the rocket, rockets can generate thrust in a vacuum ... that's why a rocket will
    work in space, where there is no surrounding air"; turbine (jet) engines rely on the air of the atmosphere
    (NASA Glenn, "Rocket Propulsion", "Liquid Rocket Engine")
  - gravity pulls the rocket back; a rocket needs enough speed so it is not pulled back down (NASA Space Place);
    "90% of the weight of a rocket going to orbit is propellant weight; the remaining 10% includes structure,
    engines, and payload" (NASA Glenn, "Ideal Rocket Equation"): said as "lagbhag 9 hisse" out of 10, propellant
    being fuel plus oxidizer; "most of this weight is fuel, such as liquid hydrogen and liquid oxygen" (ESA Kids)
  - stages: "to lighten the weight of the vehicle to achieve orbital velocity, most launchers discard a portion of
    the vehicle"; as the propellant burns, the near-empty tanks become dead weight (NASA Glenn, "Booster Staging");
    "most rockets are made up of two or three stages. When a stage has used up all of its fuel, it is separated to
    get rid of the dead weight" and falls back, usually into the ocean, or burns up (ESA Kids)
  - leaning over: "leaving the pad, the rocket begins a powered vertical ascent ... as the rocket ascends, it also
    begins to pitch over"; "orbital flight is a combination of altitude and horizontal velocity" (NASA Glenn,
    "Flight to Orbit")
  - orbit: an orbiting object is always falling toward the planet, but because it moves sideways fast enough it
    never hits it; about 17,000 mph at 150 miles up (NASA STEM, "What Is an Orbit?"); a rocket must reach at least
    about 17,800 mph (NASA Space Place); 17,478 mph for a 100-mile orbit (NASA Glenn, "Flight to Orbit"); said as
    "lagbhag 28,000 kilometre prati ghanta" ("only when they reach a speed of 28 000 km/h are they travelling fast
    enough to enter orbit", ESA Kids); Newton's cannon on a mountain: more speed, farther, until the ball
    falls completely around the Earth (NASA Science, "Basics of Space Flight", chapter 3); the International Space
    Station orbits about 250 miles up at about 17,150 mph (NASA Space Place)
  - India: Satish Dhawan Space Centre SHAR, Sriharikota, on India's east coast (Andhra Pradesh), ISRO's spaceport;
    ISRO's launchers PSLV, GSLV and LVM3 (ISRO, "Launch Services"); Chandrayaan-3 was launched by LVM3-M4 on
    14 July 2023 from the Second Launch Pad, SDSC SHAR, and soft-landed on the Moon on 23 August 2023 (ISRO,
    Chandrayaan-3 mission page); the Vikram lander touched down near the Moon's south pole, the first spacecraft
    to land there, and the Pragyan rover rolled out to study the surface (ISRO; The Planetary Society,
    "Chandrayaan-3")
  - the balloon rocket at home uses only air: no fire, no fuel, no fireworks; done with a grown-up

Sources: NASA Space Place, NASA Glenn Research Center Beginner's Guide (Rockets), NASA STEM "What Is an Orbit?",
NASA Science "Basics of Space Flight", NASA JPL Education "Simple Rocket Science", ESA Kids "How does a rocket
work?" (kids.esa.int/how_does_a_rocket_work), Union University, The Science Guys ("How does a rocket work in space
where there is no air to push against?"), ISRO (Launch Services, Chandrayaan-3), The Planetary Society.
"""

TITLE = "Rocket antariksh tak kaise pahunchta hai?"
OUT_NAME = "rocket_antariksh_tak_kaise_pahunchta_hai.mp4"
SLUG = "rocket"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Itna bada rocket... antariksh tak kaise pahunchta hai?",
     "इतना बड़ा रॉकेट, अंतरिक्ष तक कैसे पहुँचता है?"),
    ("hook", "End mein mazedaar quiz hai, dekhte hain tum kitne jawab de paate ho!",
     "एंड में मजेदार क्विज है, देखते हैं तुम कितने जवाब दे पाते हो!"),
    ("title", "Rocket! Aaj jaante hain, ye antariksh tak kaise pahunchta hai!",
     "रॉकेट! आज जानते हैं, ये अंतरिक्ष तक कैसे पहुँचता है!"),
    # ---- chapter 1: thrust
    ("ch1", "Itne bhaari rocket ko, upar kaun dhakelta hai?",
     "इतने भारी रॉकेट को, ऊपर कौन धकेलता है?"),
    ("thrust", "Rocket ka engine eendhan jalaata hai. Isse bahut garam gas banti hai.",
     "रॉकेट का इंजन ईंधन जलाता है, इससे बहुत गरम गैस बनती है।"),
    ("thrust", "Engine is garam gas ko, bahut tez raftaar se neeche phenkta hai!",
     "इंजन इस गरम गैस को, बहुत तेज रफ्तार से नीचे फेंकता है!"),
    ("thrust", "Gas neeche jaati hai, toh rocket upar jaata hai! Ise kehte hain thrust.",
     "गैस नीचे जाती है, तो रॉकेट ऊपर जाता है! इसे कहते हैं थ्रस्ट।"),
    ("balloon", "Phula hua gubbaara chhodo. Hawa ek taraf nikalti hai, aur gubbaara ulti taraf bhaagta hai!",
     "फूला हुआ गुब्बारा छोड़ो, हवा एक तरफ निकलती है, और गुब्बारा उल्टी तरफ भागता है!"),
    ("balloon", "Ise kehte hain Newton ka teesra niyam. Har dhakke ka, ek ulta dhakka hota hai!",
     "इसे कहते हैं न्यूटन का तीसरा नियम, हर धक्के का, एक उल्टा धक्का होता है!"),
    # ---- chapter 2: its own oxygen
    ("ch2", "Kisi bhi aag ko jalne ke liye hawa chahiye. Par antariksh mein toh hawa hi nahi hai!",
     "किसी भी आग को जलने के लिए हवा चाहिए, पर अंतरिक्ष में तो हवा ही नहीं है!"),
    ("oxygen", "Rocket ka engine, phir wahan kaise jalta hai?",
     "रॉकेट का इंजन, फिर वहाँ कैसे जलता है?"),
    ("oxygen", "Rocket apni oxygen khud saath le jaata hai! Ise kehte hain oxidizer.",
     "रॉकेट अपनी ऑक्सीजन खुद साथ ले जाता है! इसे कहते हैं ऑक्सीडाइजर।"),
    ("oxygen", "Rocket ke ek tank mein eendhan hota hai, aur doosre mein oxidizer.",
     "रॉकेट के एक टैंक में ईंधन होता है, और दूसरे में ऑक्सीडाइजर।"),
    ("oxygen", "Engine mein dono milkar jalte hain, aur garam gas banti hai!",
     "इंजन में दोनों मिलकर जलते हैं, और गरम गैस बनती है!"),
    ("jet", "Hawaai jahaaz ka engine, bahar ki hawa se oxygen leta hai.",
     "हवाई जहाज का इंजन, बाहर की हवा से ऑक्सीजन लेता है।"),
    ("jet", "Antariksh mein hawa nahi, toh jahaaz ka engine wahan nahi chalega. Rocket chalega!",
     "अंतरिक्ष में हवा नहीं, तो जहाज का इंजन वहाँ नहीं चलेगा, रॉकेट चलेगा!"),
    # ---- chapter 3: gravity and fuel
    ("ch3", "Gend upar phenko, toh wo wapas neeche kyun aa jaati hai?",
     "गेंद ऊपर फेंको, तो वो वापस नीचे क्यों आ जाती है?"),
    ("gravity", "Kyunki Dharti ki gravity, har cheez ko apni taraf kheenchti hai. Rocket ko bhi!",
     "क्योंकि धरती की ग्रेविटी, हर चीज को अपनी तरफ खींचती है, रॉकेट को भी!"),
    ("gravity", "Gravity se jeetne ke liye, rocket ko bahut taaqat, aur dher saara eendhan chahiye.",
     "ग्रेविटी से जीतने के लिए, रॉकेट को बहुत ताकत, और ढेर सारा ईंधन चाहिए।"),
    ("fuel", "Rocket ke vajan ko 10 hisson mein baanto.",
     "रॉकेट के वजन को दस हिस्सों में बाँटो।"),
    ("fuel", "Inmein se lagbhag 9 hisse, sirf eendhan aur oxidizer hote hain!",
     "इनमें से लगभग नौ हिस्से, सिर्फ ईंधन और ऑक्सीडाइजर होते हैं!"),
    ("fuel", "Baaki ek hisse mein, engine, tank aur satellite.",
     "बाकी एक हिस्से में, इंजन, टैंक और सैटेलाइट।"),
    # ---- chapter 4: stages
    ("ch4", "Eendhan khatam hone par, khaali tank ka kya hota hai?",
     "ईंधन खत्म होने पर, खाली टैंक का क्या होता है?"),
    ("stages", "Bade rocket kai hisson se bane hote hain. Inhe stage kehte hain.",
     "बड़े रॉकेट कई हिस्सों से बने होते हैं, इन्हें स्टेज कहते हैं।"),
    ("stages", "Neeche wale stage ka eendhan khatam hote hi, wo alag ho jaata hai!",
     "नीचे वाले स्टेज का ईंधन खत्म होते ही, वो अलग हो जाता है!"),
    ("stages", "Khaali tank ka bojh gaya, rocket halka ho gaya! Ab agla stage jalta hai.",
     "खाली टैंक का बोझ गया, रॉकेट हल्का हो गया! अब अगला स्टेज जलता है।"),
    ("stages", "Halka rocket, aur bhi tez bhaagta hai!",
     "हल्का रॉकेट, और भी तेज भागता है!"),
    # ---- chapter 5: leaning over
    ("ch5", "Rocket seedha upar jaata hai... phir tircha kyun mud jaata hai?",
     "रॉकेट सीधा ऊपर जाता है, फिर तिरछा क्यों मुड़ जाता है?"),
    ("turn", "Antariksh mein tikne ke liye, sirf upar jaana kaafi nahi hai.",
     "अंतरिक्ष में टिकने के लिए, सिर्फ ऊपर जाना काफी नहीं है।"),
    ("turn", "Rocket ko bagal ki taraf, bahut bahut tez bhaagna padta hai!",
     "रॉकेट को बगल की तरफ, बहुत बहुत तेज भागना पड़ता है!"),
    ("turn", "Isliye upar jaate jaate, rocket dheere dheere tircha hota jaata hai.",
     "इसलिए ऊपर जाते जाते, रॉकेट धीरे धीरे तिरछा होता जाता है।"),
    # ---- chapter 6: orbit
    ("ch6", "Bagal mein itna tez kyun? Chalo, ek pahaad par chalte hain!",
     "बगल में इतना तेज क्यों? चलो, एक पहाड़ पर चलते हैं!"),
    ("orbit", "Pahaad ki choti se gend phenko. Wo thodi door jaakar gir jaati hai.",
     "पहाड़ की चोटी से गेंद फेंको, वो थोड़ी दूर जाकर गिर जाती है।"),
    ("orbit", "Zyada tez phenko, toh aur door girti hai.",
     "ज्यादा तेज फेंको, तो और दूर गिरती है।"),
    ("orbit", "Bahut bahut tez phenko, toh gend girti rehti hai, par Dharti ke chaaron taraf ghoom jaati hai!",
     "बहुत बहुत तेज फेंको, तो गेंद गिरती रहती है, पर धरती के चारों तरफ घूम जाती है!"),
    ("orbit", "Yahi hai orbit! Girte girte, Dharti ke chakkar lagaana.",
     "यही है ऑर्बिट! गिरते गिरते, धरती के चक्कर लगाना।"),
    ("speed", "Iske liye lagbhag 28,000 kilometre prati ghanta ki raftaar chahiye!",
     "इसके लिए लगभग अट्ठाईस हजार किलोमीटर प्रति घंटा की रफ्तार चाहिए!"),
    ("iss", "International Space Station bhi, isi tarah Dharti ke chakkar lagaata hai.",
     "इंटरनेशनल स्पेस स्टेशन भी, इसी तरह धरती के चक्कर लगाता है।"),
    # ---- chapter 7: India
    ("ch7", "Kya Bharat bhi apne rocket antariksh mein bhejta hai?",
     "क्या भारत भी अपने रॉकेट अंतरिक्ष में भेजता है?"),
    ("isro", "Bilkul! ISRO ke rocket, Andhra Pradesh mein Sriharikota se udte hain.",
     "बिल्कुल! इसरो के रॉकेट, आंध्र प्रदेश में श्रीहरिकोटा से उड़ते हैं।"),
    ("isro", "Is jagah ka naam hai, Satish Dhawan Space Centre.",
     "इस जगह का नाम है, सतीश धवन स्पेस सेंटर।"),
    ("rockets", "ISRO ke rocket hain, PSLV, GSLV aur LVM3.",
     "इसरो के रॉकेट हैं, पी एस एल वी, जी एस एल वी, और एल वी एम थ्री।"),
    ("chandra", "Chandrayaan-3 ko, 2023 mein LVM3 rocket ne Chaand ki taraf bheja.",
     "चंद्रयान तीन को, ट्वेंटी ट्वेंटी थ्री में, एल वी एम थ्री रॉकेट ने चाँद की तरफ भेजा।"),
    ("moon", "Iska lander Vikram, Chaand ke south pole ke paas utra!",
     "इसका लैंडर विक्रम, चाँद के साउथ पोल के पास उतरा!"),
    ("moon", "South pole ke paas utarne wala, Bharat duniya ka pehla desh bana!",
     "साउथ पोल के पास उतरने वाला, भारत दुनिया का पहला देश बना!"),
    ("moon", "Uske rover Pragyan ne, Chaand ki zameen par sair ki!",
     "उसके रोवर प्रज्ञान ने, चाँद की जमीन पर सैर की!"),
    # ---- chapter 8: a balloon rocket at home
    ("task", "Ghar par karke dekho! Kisi bade ke saath, gubbaare ka rocket banao.",
     "घर पर करके देखो! किसी बड़े के साथ, गुब्बारे का रॉकेट बनाओ।"),
    ("task", "Lambi dori mein ek straw piro do, aur dori ko do kursiyon se baandh do.",
     "लंबी डोरी में एक स्ट्रॉ पिरो दो, और डोरी को दो कुर्सियों से बाँध दो।"),
    ("task", "Gubbaara phulao, muh dabaakar pakdo, aur use straw par tape se chipkao.",
     "गुब्बारा फुलाओ, मुँह दबाकर पकड़ो, और उसे स्ट्रॉ पर टेप से चिपकाओ।"),
    ("task", "Gubbaare ka muh chhodo! Hawa peeche, aur gubbaara zoom se aage!",
     "गुब्बारे का मुँह छोड़ो! हवा पीछे, और गुब्बारा जूम से आगे!"),
    ("safe", "Bilkul rocket ki tarah! Isme na aag hai, na eendhan, sirf hawa!",
     "बिल्कुल रॉकेट की तरह! इसमें, ना आग है, ना ईंधन, सिर्फ हवा!"),
    ("safe", "Dhyaan rahe, aag se ya pataakhon se, kabhi rocket mat banana!",
     "ध्यान रहे, आग से या पटाखों से, कभी रॉकेट मत बनाना!"),
    # ---- quiz, recap, end
    ("quiz", "Quiz time! Rocket ka engine, garam gas ko kis taraf phenkta hai? Upar, ya neeche?",
     "क्विज टाइम! रॉकेट का इंजन, गरम गैस को किस तरफ फेंकता है? ऊपर, या नीचे?"),
    ("quiz", "Sahi jawab, neeche! Tabhi rocket upar jaata hai.",
     "सही जवाब, नीचे! तभी रॉकेट ऊपर जाता है।"),
    ("quiz2", "Agla sawaal! Rocket ko oxygen kahan se milti hai? Bahar ki hawa se, ya apne tank se?",
     "अगला सवाल! रॉकेट को ऑक्सीजन कहाँ से मिलती है? बाहर की हवा से, या अपने टैंक से?"),
    ("quiz2", "Sahi jawab, apne tank se! Antariksh mein hawa nahi hoti.",
     "सही जवाब, अपने टैंक से! अंतरिक्ष में हवा नहीं होती।"),
    ("quiz3", "Teesra sawaal! Khaali stage ka kya hota hai? Saath rehta hai, ya alag ho jaata hai?",
     "तीसरा सवाल! खाली स्टेज का क्या होता है? साथ रहता है, या अलग हो जाता है?"),
    ("quiz3", "Sahi jawab, alag ho jaata hai! Taaki rocket halka ho jaaye.",
     "सही जवाब, अलग हो जाता है! ताकि रॉकेट हल्का हो जाए।"),
    ("score", "Teeno jawab sahi? Shaabaash, tum toh asli rocket scientist ho!",
     "तीनों जवाब सही? शाबाश, तुम तो असली रॉकेट साइंटिस्ट हो!"),
    ("recap", "Toh yaad rakho! Rocket garam gas neeche phenkta hai, aur khud upar jaata hai.",
     "तो याद रखो! रॉकेट गरम गैस नीचे फेंकता है, और खुद ऊपर जाता है।"),
    ("recap", "Rocket apni oxygen saath le jaata hai, aur khaali stage chhodta jaata hai.",
     "रॉकेट अपनी ऑक्सीजन साथ ले जाता है, और खाली स्टेज छोड़ता जाता है।"),
    ("recap", "Bagal mein bahut tez bhaagkar, wo Dharti ke chakkar lagaata hai!",
     "बगल में बहुत तेज भागकर, वो धरती के चक्कर लगाता है!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"rocket", "antariksh", "quiz", "engine", "eendhan", "garam", "gas", "neeche", "upar", "thrust",
             "gubbaara", "newton", "teesra", "niyam", "hawa", "oxygen", "oxidizer", "tank", "jahaaz", "gravity",
             "dharti", "10", "9", "lagbhag", "stage", "alag", "halka", "tircha", "bagal", "tez", "pahaad", "gend",
             "orbit", "28000", "chakkar", "isro", "sriharikota", "pslv", "gslv", "lvm3", "chandrayaan3", "vikram",
             "pragyan", "south", "pole", "pehla", "straw", "dori", "tape", "aag", "pataakhon", "like", "subscribe",
             "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0, CC BY, GODL-India.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
_ISRO = "Indian Space Research Organisation (ISRO)"
ASSETS = {
    "liftw": ("File:Artemis I Launch (NHQ202211160029).jpg", "Public domain", "NASA/Joel Kowsky"),
    "liftsq": ("File:Artemis I Launch (NHQ202211160030).jpg", "Public domain", "NASA/Joel Kowsky"),
    "arc": ("File:Artemis I Launch (NHQ202211160032).jpg", "Public domain", "NASA/Joel Kowsky"),
    "pad": ("File:Artemis I Launch (NHQ202211160016).jpg", "Public domain", "NASA/Joel Kowsky"),
    "flame": ("File:Artemis I Launch (NHQ202211160025).jpg", "Public domain", "NASA/Joel Kowsky"),
    "flamew": ("File:Artemis I Launch (NHQ202211160023).jpg", "Public domain", "NASA/Joel Kowsky"),
    "apollo": ("File:Apollo 11 Launch - GPN-2000-000630.jpg", "Public domain", "NASA"),
    "sep": ("File:S81-33179.jpg", "Public domain", "NASA"),
    "earth": ("File:The Earth seen from Apollo 17.jpg", "Public domain", "NASA/Apollo 17 crew"),
    "orbitview": ("File:Sunset from the ISS.JPG", "Public domain", "NASA, ISS Expedition 23 crew"),
    "issx": ("File:International Space Station after undocking of STS-132.jpg", "Public domain", "NASA/crew of STS-132"),
    "moon": ("File:Full Moon (5836482263).jpg", "Public domain", "NASA Goddard Space Flight Center"),
    "plane": ("File:SOFIA in flight.jpg", "Public domain", "NASA/Carla Thomas"),
    "jet": ("File:KLM plane engine, Amsterdam airport 02.jpg", "CC0", "WhisperToMe; cropped"),
    "shar": ("File:PSLV-C55, TeLEOS-2 - Panaromic view of SDSC-SHAR, Sriharikota. Partial stack of first and second "
             "stage being transferred from PIF to MST-FLP.webp", "GODL-India", _ISRO),
    "lvm3": ("File:LVM3 M4, Chandrayaan-3 - Launch vehicle lifting off from the Second Launch Pad (SLP) of SDSC-SHAR, "
             "Sriharikota 01.webp", "GODL-India", _ISRO),
    "lvm3b": ("File:LVM3 M4, Chandrayaan-3 - Launch vehicle lifting off from the Second Launch Pad (SLP) of SDSC-SHAR, "
              "Sriharikota 02.webp", "GODL-India", _ISRO),
    "lvm3up": ("File:LVM3 M4, Chandrayaan-3 - Launch vehicle mid-flight after lift-off from the Second Launch Pad (SLP) "
               "of SDSC-SHAR, Sriharikota 02.webp", "GODL-India", _ISRO),
    "pslv": ("File:PSLV-C56, DS-SAR - Launch vehicle lifting off of from First Launch Pad (FLP) of SDSC-SHAR "
             "Sriharikota 09.webp", "GODL-India", _ISRO),
    "gslv": ("File:GSLV-F14, INSAT-3DS - Lift off from SLP 01.jpg", "GODL-India", _ISRO),
    "vikram2": ("File:Chandrayaan-3 – Image of Vikram lander on lunar surface taken by Pragyan rover navcam at 1104 IST, "
                "30 August 2023 from 15 meters away (without text).webp", "GODL-India", _ISRO),
    "ramp": ("File:Chandrayaan-3 – Pragyan rover rolling out of Vikram lander via ramp with Indian emblem and flag.webp",
             "GODL-India", _ISRO),
}
# Short pieces of videos, used as frames assets/rocket/<key>_000.jpg ... (rocket.js plays them; without them it shows
# a photo). Kept out of ASSETS because fetch_assets.py reads only photos.
# vlift_000..203 are the same frames as assets/hindi_ginti_1_10/rk_000..203 (made there from these two NASA /
# U.S. Space Force videos of the Artemis II lift-off, 15 fps): pad = one still (0), ign = the engines lighting,
# close-up (1-48, NASA video, cropped: no logo), lift = lift-off past the towers (49-122), climb = the climb (123-203).
VIDEO_ASSETS = {
    "vlift": ("File:Artemis II Launch - Kennedy Space Center (1001512).webm", "Public domain",
              "U.S. Space Force photo by Robert Mason"),
    "vlift_ign": ("File:Artemis II Launch 2026.webm", "Public domain", "NASA"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
# per-line seeds and speeds, chosen by faster-whisper checks of every line (others: seed 7, speed 1.05).
# Voice text avoids ':' (F5 voices it as a breathy 'h'); commas instead. Line 1 is the checked take of the same
# line in airplane/eye/dinosaurs, the end line the checked take of earth_inside (copied, never regenerated).
F5_SEEDS = {11: 3, 30: 11, 37: 11}   # seed 7 slurs "roke(t)", "dheere dheere tirchha" and "(l)agaata"
F5_SPEEDS = {20: 0.9, 26: 0.9, 30: 0.9, 36: 0.9, 41: 0.9, 42: 0.95, 46: 0.9, 50: 0.9, 51: 0.9, 52: 0.9, 53: 0.9, 55: 0.9, 57: 0.9, 59: 0.9}   # लगभग (m1 drops 'lag'), the ISRO list and the year, and lines that open with a short word (घर पर, सही जवाब, तो)
PAUSE = {[l[0] for l in LINES].index(q): 3.4 for q in ("quiz", "quiz2", "quiz3")}   # quiz: thinking time after the question
GAP, SCENE_GAP = 0.26, 0.42           # a little more air between lines than longform.TIMING (kids 5-10)
HOLD = {}

YELLOW, SKY, ROSE, MINT, LILAC, ORANGE = "#FFD23F", "#6EC6FF", "#FF7A93", "#5EE6B0", "#B39DFF", "#FFA94D"
SCENES = {
    "hook": {"chapter": "Intro"},                                         # drawn in rocket.js (S.hook)
    "title": {},                                                          # S.title: a night lift-off + title
    "ch1": {"tpl": "chapter", "num": 1, "title": "ROCKET KA DHAKKA", "sub": "Upar kaun dhakelta hai?",
            "photo": "flamew", "obj_fit": "photo", "z": 1.2, "cx": 0.4, "cy": 0.45, "col": ORANGE,
            "chapter": "Thrust: rocket ka dhakka", "short": "Thrust"},
    "thrust": {},
    "balloon": {},
    "ch2": {"tpl": "chapter", "num": 2, "title": "APNI OXYGEN", "sub": "Antariksh mein hawa nahi!",
            "photo": "orbitview", "obj_fit": "photo", "z": 1.1, "cx": 0.5, "cy": 0.55, "col": SKY,
            "chapter": "Rocket ki apni oxygen", "short": "Oxygen"},
    "oxygen": {},
    "jet": {},
    "ch3": {"tpl": "chapter", "num": 3, "title": "GRAVITY SE LADAAI", "sub": "Kitna eendhan chahiye?",
            "photo": "pad", "obj_fit": "photo", "z": 1.3, "cx": 0.52, "cy": 0.5, "col": ROSE,
            "chapter": "Gravity aur eendhan", "short": "Gravity"},
    "gravity": {},
    "fuel": {},
    "ch4": {"tpl": "chapter", "num": 4, "title": "STAGES", "sub": "Khaali tank ka kya hota hai?",
            "photo": "apollo", "obj_fit": "photo", "z": 1.4, "cx": 0.5, "cy": 0.45, "col": MINT,
            "chapter": "Stages: khaali tank alag", "short": "Stages"},
    "stages": {},
    "ch5": {"tpl": "chapter", "num": 5, "title": "TIRCHA KYUN?", "sub": "Seedha upar, phir bagal mein",
            "photo": "arc", "obj_fit": "photo", "z": 1.15, "cx": 0.45, "cy": 0.5, "col": LILAC,
            "chapter": "Rocket tircha kyun mudta hai?", "short": "Tircha"},
    "turn": {},
    "ch6": {"tpl": "chapter", "num": 6, "title": "ORBIT KA JAADU", "sub": "Girte girte chakkar",
            "photo": "earth", "obj_fit": "photo", "z": 1.05, "cx": 0.5, "cy": 0.5, "col": SKY,
            "chapter": "Orbit kya hai?", "short": "Orbit"},
    "orbit": {},
    "speed": {},
    "iss": {},
    "ch7": {"tpl": "chapter", "num": 7, "title": "BHARAT KE ROCKET", "sub": "ISRO aur Chandrayaan-3",
            "photo": "lvm3", "obj_fit": "photo", "z": 1.3, "cx": 0.5, "cy": 0.45, "col": ORANGE,
            "chapter": "ISRO aur Chandrayaan-3", "short": "ISRO"},
    "isro": {},
    "rockets": {},
    "chandra": {},
    "moon": {},
    "task": {"chapter": "Ghar par karke dekho"},
    "safe": {},
    "quiz": {"tpl": "quiz", "q": "ENGINE GARAM GAS KO KIS TARAF PHENKTA HAI?",
             "options": ["UPAR", "NEECHE"], "answer": 1, "ask": "upar",
             "reveal": "line2", "count": 3, "bg_photo": "flame", "chapter": "Quiz time",
             "explain": {"text": "GAS NEECHE, ROCKET UPAR!", "at": "tabhi"}},
    "quiz2": {"tpl": "quiz", "q": "ROCKET KO OXYGEN KAHAN SE MILTI HAI?",
              "options": ["BAHAR KI HAWA", "APNA TANK"], "answer": 1, "ask": "bahar",
              "reveal": "line2", "count": 3, "bg_photo": "orbitview",
              "explain": {"text": "ANTARIKSH MEIN HAWA NAHI", "at": "antariksh"}},
    "quiz3": {"tpl": "quiz", "q": "KHAALI STAGE KA KYA HOTA HAI?",
              "options": ["SAATH RAHTA HAI", "ALAG HO JAATA HAI"], "answer": 1, "ask": "saath",
              "reveal": "line2", "count": 3, "bg_photo": "sep",
              "explain": {"text": "ROCKET HALKA HO JAATA HAI", "at": "taaki"}},
    "score": {},
    "recap": {"tpl": "list", "title": "YAAD RAKHO!", "chapter": "Yaad rakho", "bg_photo": "liftw", "col": YELLOW,
              "items": [{"text": "Garam gas neeche, rocket upar", "at": "rocket", "col": ORANGE},
                        {"text": "Apni oxygen saath, khaali stage alag", "at": "line2", "col": SKY},
                        {"text": "Bagal mein bahut tez, Dharti ke chakkar", "at": "line3", "col": MINT}]},
    "end": {"tpl": "end", "at": "subscribe", "bg_photo": "liftw"},        # S.end (rocket.js) adds the LIKE tap
}


def music_hits(tl, kw):
    """Riser + soft boom under the two biggest reveals: thrust and the full orbit."""
    return [kw(tl, "thrust", "thrust"), kw(tl, "orbit", "orbit")]


def sfx(put, tl, kw, M):
    """a few sounds for the drawn scenes, and the like tap on the end card (the subscribe tap comes from the end
    template's own sound)"""
    put(M.whoosh(0.18), kw(tl, "hook", "rocket") - 0.3)                 # the lift-off roars past
    put(M.pop(0.13), kw(tl, "thrust", "neeche") - 0.05)                 # gas down arrow
    put(M.whoosh(0.16), kw(tl, "thrust", "upar") - 0.2)                 # rocket up
    put(M.whoosh(0.12), kw(tl, "balloon", "chhodo") - 0.1, pan=-0.3)    # the balloon zips away
    put(M.pop(0.12), kw(tl, "oxygen", "oxidizer") - 0.05)               # the oxidizer stamp
    put(M.pop(0.12), kw(tl, "jet", "rocket", 1) - 0.05, pan=0.3)        # the rocket tick
    put(M.pop(0.12), kw(tl, "fuel", "lagbhag") - 0.05)                  # nine blocks fill
    put(M.whoosh(0.14), kw(tl, "stages", "alag") - 0.15)                # stage 1 drops away
    put(M.whoosh(0.12), kw(tl, "turn", "bagal") - 0.1, pan=0.3)         # fast sideways
    put(M.pop(0.12), kw(tl, "orbit", "phenko") - 0.05)                  # the throws
    put(M.pop(0.12), kw(tl, "orbit", "phenko", 1) - 0.05)
    put(M.whoosh(0.12), kw(tl, "orbit", "phenko", 2) - 0.05)
    put(M.pop(0.12), kw(tl, "isro", "sriharikota") - 0.1)               # the map pin drops
    for w in ("pslv", "gslv", "lvm3"):
        put(M.pop(0.12), kw(tl, "rockets", w) - 0.1)                    # each rocket card
    put(M.pop(0.14), kw(tl, "moon", "pehla") - 0.05)                    # the first-country stamp
    put(M.whoosh(0.12), kw(tl, "task", "chhodo") - 0.05, pan=0.3)       # the balloon rocket zooms
    t = kw(tl, "end", "like")
    put(M.pop(0.15), t - 0.2)
    put(M.click(0.4), t + 0.45)
