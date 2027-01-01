"""Long video (16:9): "Hawaai jahaaz hawa mein kaise udta hai?" — how a big plane flies: the four forces, how the
wing makes lift by turning the air downwards, how the engines push air backwards, the take-off run, the moving parts
that turn, climb and land the plane, why planes fly so high, landing, birds and planes, an India view (landing over
Kolkata) and a paper-plane task at home, for kids 5-10 and their parents.

FORMAT = "long" (1920x1080, 30 fps, scene templates from engine/long.js), built like episodes/eye.py.
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari, numbers written as words).
Chapter cards, the quizzes and the recap are templates (SCENES below); everything else is drawn in
episodes/airplane.js: real photos and clips of a big jet taking off, flying, banking and landing (NASA's 747SP
"SOFIA", public domain), a wing with its flaps out, a jet engine, a cockpit without people, birds, a paper plane and
a landing over Kolkata, plus one simple four-forces diagram that fills in part by part (a dashed arrow until the line
that names it, then coloured) and comes back later in the video. Before each part a curiosity beat (a "?", a tight
close-up or a question), then the reveal, each in a different style. No crashes, no emergencies, no military jets,
no drawn faces; no airline is named in the voice, the title or the tags.

Facts used (checked Dec 2026; kept simple, "lagbhag" where rounded):
  - four forces act on a plane in flight: weight (always toward the centre of the Earth), lift (mostly from the
    wings, holding the plane up), thrust (from the engines, forward) and drag (the air resisting the motion,
    backward); when they are unbalanced the plane speeds up in the direction of the bigger force, so it climbs when
    lift is more than weight (NASA Glenn Research Center, Beginner's Guide to Aeronautics, "Four Forces on an
    Airplane")
  - lift comes from turning the moving air: the wing's shape and its tilt to the air (angle of attack) deflect the
    air downward, and in reaction the wing is pushed upward (Newton's third law); the "equal transit time" idea is
    wrong and is NOT used (NASA Glenn, "Lift", "Lift from Flow Turning", "Incorrect Lift Theory", "Newton's Third
    Law of Motion"); lift grows with the speed of the air over the wing (NASA Glenn, "The Lift Equation")
  - a jet engine takes in air and sends hot exhaust gas out of the back fast; in reaction a thrust force pushes the
    plane forward, like a balloon that flies forward when its air rushes out backwards (NASA Glenn, "Newton's Third
    Law of Motion"; NASA STEMonstrations, "Newton's Third Law: Rocket Races", balloon rocket)
  - on take-off the plane must go fast enough for the wings to make enough lift to overcome its weight; a big jet
    such as a 747 needs about 296 km/h, smaller airliners about 250 km/h (said "lagbhag 250 se 300 kilometre prati
    ghanta") (Smithsonian National Air and Space Museum, How Things Fly, "What is the minimum speed needed for an
    airplane on a runway to take off?")
  - the moving parts: flaps go down on take-off and landing to give the wing more lift at low speed; ailerons on
    the outer wing roll the plane to turn; the elevator on the tail moves the nose up and down (pitch: climb and
    descend); the rudder on the tail turns the nose left and right (yaw); spoilers and brakes slow the plane after
    landing (NASA Glenn, Beginner's Guide to Aeronautics, "Airplane Parts and Function"; FAA, Pilot's Handbook of
    Aeronautical Knowledge, chapter 6 "Flight Controls")
  - the average passenger jet cruises at about 30,000 to 40,000 feet (about 9 to 12 km, said "lagbhag 10
    kilometre"); the air there is very thin, which is why the cabin is pressurized (Smithsonian NASM, How Things
    Fly, "Why are airplanes pressurized?"); as density goes down with height, the drag on the plane goes down too
    (NASA Glenn, "Altitude Effects"); Mount Everest is about 8,848 m high (NASA Earth Observatory, "Mt. Everest"),
    so the plane flies higher than Everest; most clouds and weather are in the lowest layer of the air (NOAA
    National Weather Service JetStream, "Layers of the Atmosphere")
  - birds use the same four forces; their wings are shaped like an airfoil and make lift, and flapping pushes on the
    air so the air pushes them forward and up (thrust and lift); a plane's wings stay still and the engines give the
    thrust (Smithsonian NASM, How Things Fly, "How do birds fly?"; NASA Glenn, "Airplane Parts and Function")
  - paper plane: bending the back edges of the wings up points the plane upward, bending them down makes it dive,
    like an elevator; throw it where nobody is in its path (University of Colorado Boulder, TeachEngineering,
    "Paper Airplanes" activity); the task is done with a grown-up, on the ground, in an open space
"""

TITLE = "Hawaai jahaaz hawa mein kaise udta hai?"
OUT_NAME = "hawaai_jahaaz_kaise_udta_hai.mp4"
SLUG = "airplane"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Itna bhaari jahaaz... hawa mein kaise udta hai?",
     "इतना भारी जहाज, हवा में कैसे उड़ता है?"),
    ("hook", "End mein mazedaar quiz hai, dekhte hain tum kitne jawab de paate ho!",
     "एंड में मजेदार क्विज है, देखते हैं तुम कितने जवाब दे पाते हो!"),
    ("title", "Hawaai jahaaz! Aaj jaante hain, ye hawa mein kaise udta hai!",
     "हवाई जहाज! आज जानते हैं, ये हवा में कैसे उड़ता है!"),
    # ---- chapter 1: the four forces
    ("ch1", "Udte jahaaz par, kitni taaqatein kaam karti hain?",
     "उड़ते जहाज पर, कितनी ताकतें काम करती हैं?"),
    ("forces", "Poori chaar! Dharti jahaaz ko neeche kheenchti hai. Ye hai weight.",
     "पूरी चार! धरती जहाज को नीचे खींचती है, ये है वेट।"),
    ("forces", "Pankh jahaaz ko upar uthaate hain. Ye hai lift!",
     "पंख जहाज को ऊपर उठाते हैं, ये है लिफ्ट!"),
    ("forces", "Engine jahaaz ko aage dhakelte hain. Ye hai thrust!",
     "इंजन जहाज को आगे धकेलते हैं, ये है थ्रस्ट!"),
    ("forces", "Hawa jahaaz ko peeche ki taraf rokti hai. Ye hai drag!",
     "हवा जहाज को पीछे की तरफ रोकती है, ये है ड्रैग!"),
    ("forces", "Jab lift weight se zyada hoti hai, tab jahaaz upar uthta hai!",
     "जब लिफ्ट वेट से ज्यादा होती है, तब जहाज ऊपर उठता है!"),
    # ---- chapter 2: how the wing makes lift
    ("ch2", "Jahaaz ke pankh toh hilte hi nahi! Phir ye lift kaise banaate hain?",
     "जहाज के पंख तो हिलते ही नहीं! फिर ये लिफ्ट कैसे बनाते हैं?"),
    ("wing", "Pankh ka aakaar khaas hota hai, aur ye thoda tircha laga hota hai.",
     "पंख का आकार खास होता है, और ये थोड़ा तिरछा लगा होता है।"),
    ("wing", "Jahaaz tez chalta hai, toh pankh hawa ko neeche ki taraf mod dete hain.",
     "जहाज तेज चलता है, तो पंख हवा को नीचे की तरफ मोड़ देते हैं।"),
    ("wing", "Pankh hawa ko neeche dhakelta hai, aur hawa pankh ko upar dhakelti hai! Yahi hai lift!",
     "पंख हवा को नीचे धकेलता है, और हवा पंख को ऊपर धकेलती है! यही है लिफ्ट!"),
    ("wing", "Jahaaz jitna tez chalta hai, pankh utni zyada lift banaate hain.",
     "जहाज जितना तेज चलता है, पंख उतनी ज्यादा लिफ्ट बनाते हैं।"),
    # ---- chapter 3: engines and thrust
    ("ch3", "Engine ka kaam kya hai? Ye jahaaz ko aage kaise le jaata hai?",
     "इंजन का काम क्या है? ये जहाज को आगे कैसे ले जाता है?"),
    ("engine", "Engine saamne se dher saari hawa kheenchta hai.",
     "इंजन सामने से ढेर सारी हवा खींचता है।"),
    ("engine", "Hawa ko engine, bahut tez raftaar se peeche phenk deta hai!",
     "हवा को इंजन, बहुत तेज रफ्तार से पीछे फेंक देता है!"),
    ("engine", "Hawa peeche jaati hai, toh jahaaz aage jaata hai! Ise kehte hain thrust.",
     "हवा पीछे जाती है, तो जहाज आगे जाता है! इसे कहते हैं थ्रस्ट।"),
    ("balloon", "Gubbaara phulaakar chhodo, toh wo bhi aise hi aage bhaagta hai!",
     "गुब्बारा फुलाकर छोड़ो, तो वो भी ऐसे ही आगे भागता है!"),
    # ---- chapter 4: the take-off run
    ("ch4", "Jahaaz ko udne se pehle, itna lamba runway kyun chahiye?",
     "जहाज को उड़ने से पहले, इतना लंबा रनवे क्यों चाहिए?"),
    ("runway", "Runway par jahaaz tez, aur tez, aur tez daudta hai!",
     "रनवे पर जहाज तेज, और तेज, और तेज दौड़ता है!"),
    ("runway", "Bade jahaaz lagbhag 250 se 300 kilometre prati ghanta ki raftaar pakadte hain.",
     "बड़े जहाज लगभग ढाई सौ से तीन सौ किलोमीटर प्रति घंटा की रफ्तार पकड़ते हैं।"),
    ("liftoff", "Itni raftaar par, pankh itni lift banaate hain, ki jahaaz zameen chhod deta hai!",
     "इतनी रफ्तार पर, पंख इतनी लिफ्ट बनाते हैं, कि जहाज जमीन छोड़ देता है!"),
    ("liftoff", "Pahiye andar, aur jahaaz chala aasmaan ki ore!",
     "पहिए अंदर, और जहाज चला आसमान की ओर!"),
    # ---- chapter 5: turning, climbing, flaps
    ("ch5", "Aasmaan mein na sadak hai, na mod. Phir jahaaz mudta kaise hai?",
     "आसमान में न सड़क है, न मोड़, फिर जहाज मुड़ता कैसे है?"),
    ("cockpit", "Cockpit mein baithe pilot, pankh aur poonchh ke chhote hisse hilaate hain.",
     "कॉकपिट में बैठे पायलट, पंख और पूँछ के छोटे हिस्से हिलाते हैं।"),
    ("tail", "Poonchh ka ye khada hissa, rudder, jahaaz ki naak ko daayein baayein ghumaata hai.",
     "पूँछ का ये खड़ा हिस्सा, रडर, जहाज की नाक को दाएँ बाएँ घुमाता है।"),
    ("tail", "Poonchh ke chhote pankh, elevator, naak ko upar neeche karte hain.",
     "पूँछ के छोटे पंख, एलिवेटर, नाक को ऊपर नीचे करते हैं।"),
    ("bank", "Pankhon ke kinaare par ailerons hote hain. Inse jahaaz ek taraf jhukkar mudta hai!",
     "पंखों के किनारे पर एलेरॉन होते हैं, इनसे जहाज एक तरफ झुककर मुड़ता है!"),
    ("flaps", "Pankh ke peeche flaps hote hain. Ye bahar nikalkar, zyada lift dete hain.",
     "पंख के पीछे फ्लैप्स होते हैं, ये बाहर निकलकर, ज्यादा लिफ्ट देते हैं।"),
    ("flaps", "Isliye udaan aur landing ke samay, flaps khule hote hain!",
     "इसलिए उड़ान और लैंडिंग के समय, फ्लैप्स खुले होते हैं!"),
    # ---- chapter 6: why so high
    ("ch6", "Jahaaz itni oonchai par kyun udte hain?",
     "जहाज इतनी ऊँचाई पर क्यों उड़ते हैं?"),
    ("high", "Bade jahaaz lagbhag 10 kilometre ki oonchai par udte hain!",
     "बड़े जहाज लगभग दस किलोमीटर की ऊँचाई पर उड़ते हैं!"),
    ("high", "Ye Mount Everest se bhi ooncha hai! Zyaadatar baadal neeche reh jaate hain.",
     "ये माउंट एवरेस्ट से भी ऊँचा है! ज्यादातर बादल नीचे रह जाते हैं।"),
    ("thin", "Itni oonchai par, hawa bahut patli hoti hai.",
     "इतनी ऊँचाई पर, हवा बहुत पतली होती है।"),
    ("thin", "Patli hawa jahaaz ko kam rokti hai. Yaani drag kam!",
     "पतली हवा जहाज को कम रोकती है, यानी ड्रैग कम!"),
    ("thin", "Wahan saans lena mushkil hai, isliye jahaaz ke andar zyada hawa bharkar rakhi jaati hai.",
     "वहाँ साँस लेना मुश्किल है, इसलिए जहाज के अंदर ज्यादा हवा भरकर रखी जाती है।"),
    # ---- chapter 7: landing (and the India view)
    ("ch7", "Utarne ki baari! Itna tez jahaaz, dheere kaise hota hai?",
     "उतरने की बारी! इतना तेज जहाज, धीरे कैसे होता है?"),
    ("land", "Utarte samay, pilot flaps poore bahar nikaal dete hain.",
     "उतरते समय, पायलट फ्लैप्स पूरे बाहर निकाल देते हैं।"),
    ("land", "Flaps se jahaaz, dheemi raftaar par bhi hawa mein tika rehta hai.",
     "फ्लैप्स से जहाज, धीमी रफ्तार पर भी हवा में टिका रहता है।"),
    ("india", "Ye dekho! Kolkata shehar ke upar, neeche utarta jahaaz.",
     "ये देखो! कोलकाता शहर के ऊपर, नीचे उतरता जहाज।"),
    ("india", "Ghar aur sadkein, dheere dheere bade dikhne lage!",
     "घर और सड़कें, धीरे धीरे बड़े दिखने लगे!"),
    ("gear", "Jahaaz ke pet se, bade bade pahiye neeche aate hain.",
     "जहाज के पेट से, बड़े बड़े पहिए नीचे आते हैं।"),
    ("gear", "Pahiye zameen ko chhoote hi, brake lagte hain, aur jahaaz dheere dheere ruk jaata hai!",
     "पहिए जमीन को छूते ही, ब्रेक लगते हैं, और जहाज धीरे धीरे रुक जाता है!"),
    # ---- chapter 8: birds and a paper plane
    ("ch8", "Panchhi bhi udte hain, aur jahaaz bhi. Dono mein kya farak hai?",
     "पंछी भी उड़ते हैं, और जहाज भी, दोनों में क्या फर्क है?"),
    ("birds", "Dono ke pankh hawa ko neeche modkar, lift banaate hain.",
     "दोनों के पंख हवा को नीचे मोड़कर, लिफ्ट बनाते हैं।"),
    ("birds", "Panchhi pankh phadphadaakar, khud ko aage dhakelte hain.",
     "पंछी पंख फड़फड़ाकर, खुद को आगे धकेलते हैं।"),
    ("birds", "Jahaaz ke pankh nahi hilte. Aage dhakelne ka kaam, engine karte hain!",
     "जहाज के पंख नहीं हिलते, आगे धकेलने का काम, इंजन करते हैं!"),
    ("task", "Ghar par karke dekho! Kisi bade ke saath, kaagaz ka ek jahaaz banao.",
     "घर पर करके देखो! किसी बड़े के साथ, कागज का एक जहाज बनाओ।"),
    ("task", "Pankhon ke peeche ke kinaare, thoda sa upar mod do, aur udaao.",
     "पंखों के पीछे के किनारे, थोड़ा सा ऊपर मोड़ दो, और उड़ाओ।"),
    ("task", "Jahaaz ki naak upar uthegi! Ab kinaare neeche modkar dekho.",
     "जहाज की नाक ऊपर उठेगी! अब किनारे नीचे मोड़कर देखो।"),
    ("task", "Naak neeche jhuk jaayegi! Bilkul asli jahaaz ke elevator ki tarah.",
     "नाक नीचे झुक जाएगी! बिल्कुल असली जहाज के एलिवेटर की तरह।"),
    ("task", "Dhyaan rahe, kisi ki taraf mat phenkna. Khuli jagah mein udaao!",
     "ध्यान रहे, किसी की तरफ मत फेंकना, खुली जगह में उड़ाओ!"),
    # ---- quiz, recap, end
    ("quiz", "Quiz time! Batao, jahaaz ko upar kaun uthaata hai? Lift, ya drag?",
     "क्विज टाइम! बताओ, जहाज को ऊपर कौन उठाता है? लिफ्ट, या ड्रैग?"),
    ("quiz", "Sahi jawab, lift! Jo pankhon se banti hai.",
     "सही जवाब, लिफ्ट! जो पंखों से बनती है।"),
    ("quiz2", "Agla sawaal! Engine hawa ko kis taraf phenkta hai? Aage, ya peeche?",
     "अगला सवाल! इंजन हवा को किस तरफ फेंकता है? आगे, या पीछे?"),
    ("quiz2", "Sahi jawab, peeche! Tabhi jahaaz aage jaata hai.",
     "सही जवाब, पीछे! तभी जहाज आगे जाता है।"),
    ("quiz3", "Teesra sawaal! Oonchai par hawa kaisi hoti hai? Patli, ya ghani?",
     "तीसरा सवाल! ऊँचाई पर हवा कैसी होती है? पतली, या घनी?"),
    ("quiz3", "Sahi jawab, patli! Isliye wahan drag kam hota hai.",
     "सही जवाब, पतली! इसलिए वहाँ ड्रैग कम होता है।"),
    ("score", "Teeno jawab sahi? Shaabaash, tum toh asli pilot ho!",
     "तीनों जवाब सही? शाबाश, तुम तो असली पायलट हो!"),
    ("recap", "Toh yaad rakho! Pankh hawa ko neeche modte hain, aur hawa jahaaz ko upar uthaati hai.",
     "तो याद रखो! पंख हवा को नीचे मोड़ते हैं, और हवा जहाज को ऊपर उठाती है।"),
    ("recap", "Engine hawa ko peeche phenkte hain, aur jahaaz aage jaata hai.",
     "इंजन हवा को पीछे फेंकते हैं, और जहाज आगे जाता है।"),
    ("recap", "Poonchh aur pankhon ke hilte hisse, jahaaz ko modte, chadhaate aur utaarte hain!",
     "पूँछ और पंखों के हिलते हिस्से, जहाज को मोड़ते, चढ़ाते और उतारते हैं!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"jahaaz", "quiz", "chaar", "weight", "lift", "thrust", "drag", "pankh", "pankhon", "neeche", "upar",
             "aage", "peeche", "tircha", "engine", "hawa", "thrust", "gubbaara", "runway", "250", "300", "tez",
             "zameen", "pahiye", "cockpit", "rudder", "elevator", "ailerons", "flaps", "10", "kilometre", "everest",
             "patli", "baadal", "kolkata", "brake", "panchhi", "phadphadaakar", "kaagaz", "naak", "pilot", "like",
             "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "skyside": ("File:SOFIA ED10-0182-01 full.jpg", "Public domain", "NASA / Jim Ross"),
    "sofflight": ("File:SOFIA in flight.jpg", "Public domain", "NASA / Carla Thomas"),
    "takeoff": ("File:SOFIA deployment to French Polynesia (AFRC2021-0096-03).jpg", "Public domain",
                "NASA / Joshua Fisher"),
    "takeoff1": ("File:SOFIA deployment to French Polynesia (AFRC2021-0096-01).jpg", "Public domain",
                 "NASA / Carla Thomas"),
    "clouds": ("File:NASA's Boeing 747SP SOFIA airborne observatory soars over a bed of puffy clouds during its second "
               "checkout flight over the Texas countryside on May 10, 2007 (ED07-0100-09).jpg", "Public domain",
               "NASA / Jim Ross"),
    "banks": ("File:NASA's highly modified Boeing 747SP SOFIA observatory banks low over the Texas countryside as it "
              "heads for landing at Waco to conclude its second check flight (ED07-0100-13).jpg", "Public domain",
              "NASA / Jim Ross"),
    "landing": ("File:NASA's Stratospheric Observatory for Infrared Astronomy (SOFIA) Boeing 747SP flares for landing "
                "at Edwards AFB after a ferry flight from Waco, Texas (ED07-0118-11).jpg", "Public domain",
                "NASA / Carla Thomas"),
    "touch": ("File:NASA's Stratospheric Observatory for Infrared Astronomy touches down at Moffett Field, Calif , "
              "for its first visit to NASA Ames Research Center, Jan 14, 2008 (ACD08-0005-003).jpg", "Public domain",
              "NASA / Bill Moede"),
    "tailview": ("File:NASA SOFIA retires (221213-F-PV484-1030).jpg", "Public domain",
                 "U.S. Air Force / Staff Sgt. Kristine Legate"),
    "flaps": ("File:Massive 747-400 wing with flaps deployed (7747239584) (2).jpg", "CC BY 2.0", "Angelo DeSantis"),
    "flaps2": ("File:Wingflaps.jpg", "Public domain", "L. Shyamal"),
    "gear": ("File:Undercarriage.b747.arp.jpg", "Public domain", "Adrian Pingstone"),
    "engine": ("File:KLM plane engine, Amsterdam airport 02.jpg", "CC0", "WhisperToMe; cropped"),
    "cockpit": ("File:B747-cockpit.jpg", "Public domain", "Snowdog"),
    "heron": ("File:Heron flying.jpg", "CC BY 4.0", "WikiMartinuss"),
    "geese": ("File:Canada Geese Branta canadensis in Flight 9777.jpg", "CC BY 4.0", "ImagePerson"),
    "paper": ("File:Paper plane (69010).jpg", "CC0", "Saosukham"),
    "everest": ("File:Everest Qomolangma.jpg", "Public domain", "W. Mason Fuller"),
}
# Short pieces of videos, used as frames assets/airplane/<key>_000.jpg ... (airplane.js plays them; without them it
# shows a photo). Kept out of ASSETS because fetch_assets.py reads only photos. To remake them, download the file
# from Commons and run:  ffmpeg -ss START -t LEN -i video -vf fps=15,scale=1280:-2 -q:v 4 -start_number 0 <key>_%03d.jpg
VIDEO_ASSETS = {
    "va380": ("File:A380 Taking off from YYZ.webm", "CC BY 4.0", "LeoTor"),
    "vcph": ("File:Taking off from CPH.webm", "CC BY 4.0", "Rose Abrams"),
    "vkol": ("File:Landing in Kolkata.webm", "CC0", "Shyamal"),
}
# The clips themselves could not be downloaded (upload.wikimedia.org answered 429 every time), so the scenes use
# Commons' own seek stills of them, one per second (thumb.wikimedia.org .../1280px-seek=N-...jpg), cross-faded:
# vkol_000..012 = seconds 4..16 of "Landing in Kolkata", vcph_000..013 = seconds 18..31 and vcpa_000..014 = 32..46 of
# "Taking off from CPH" (a passenger window). va380 is not used.

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
# per-line seeds and speeds, chosen by faster-whisper checks of every line (others: seed 7, speed 1.05).
# Voice text avoids ':' (F5 voices it as a breathy 'h'); commas instead. Line 1 is the checked take of the same
# line in eye/dinosaurs, the end line the checked take of earth_inside (copied, never regenerated).
F5_SEEDS = {10: 3, 20: 11, 28: 11, 29: 3, 48: 11}   # chosen by faster-whisper (small, then medium) checks
F5_SPEEDS = {4: 0.9, 12: 0.9, 20: 0.9, 21: 0.9, 23: 0.9, 32: 0.9, 40: 0.9, 48: 0.9, 55: 0.9, 56: 0.9, 60: 0.9}   # slower where m1 dropped a word at a line start at 1.05 (पूरी चार, पंख, पर, अंदर, ये देखो, इंजन, सही जवाब, करके, तो) and for लगभग (it drops 'lag')
PAUSE = {[l[0] for l in LINES].index(q): 3.4 for q in ("quiz", "quiz2", "quiz3")}   # quiz: thinking time after the question
PAUSE.update({4: 0.4, 5: 0.4, 6: 0.4, 7: 0.5, 12: 0.3, 17: 0.5, 21: 0.4})   # time to see a force arrow that lands on the last word
GAP, SCENE_GAP = 0.26, 0.42           # a little more air between lines than longform.TIMING (kids 5-10)
HOLD = {"forces": 0.5, "wing": 0.5, "engine": 0.3, "balloon": 0.5, "runway": 0.3, "liftoff": 0.4, "cockpit": 0.3,
        "tail": 0.4, "bank": 0.4, "flaps": 0.4, "high": 0.4, "thin": 0.4, "land": 0.3, "india": 0.3, "gear": 0.4,
        "birds": 0.4, "task": 0.5, "score": 0.5}   # time to see a graphic

YELLOW, SKY, ROSE, MINT, LILAC, ORANGE = "#FFD23F", "#6EC6FF", "#FF7A93", "#5EE6B0", "#B39DFF", "#FFA94D"
SCENES = {
    "hook": {"chapter": "Intro"},                                         # drawn in airplane.js (S.hook)
    "title": {},                                                          # S.title: the jet in the sky + title
    "ch1": {"tpl": "chapter", "num": 1, "title": "CHAAR TAAQATEIN", "sub": "Upar, neeche, aage, peeche",
            "photo": "sofflight", "obj_fit": "photo", "z": 1.0, "cx": 0.52, "cy": 0.45, "col": YELLOW,
            "chapter": "Chaar taaqatein", "short": "4 taaqatein"},
    "forces": {},
    "ch2": {"tpl": "chapter", "num": 2, "title": "PANKH KA JAADU", "sub": "Lift kaise banti hai?",
            "photo": "flaps", "obj_fit": "photo", "z": 1.15, "cx": 0.45, "cy": 0.62, "col": SKY,
            "chapter": "Pankh aur lift", "short": "Lift"},
    "wing": {},
    "ch3": {"tpl": "chapter", "num": 3, "title": "ENGINE KA DHAKKA", "sub": "Thrust kaise milta hai?",
            "photo": "engine", "obj_fit": "photo", "z": 1.2, "cx": 0.64, "cy": 0.48, "col": ORANGE,
            "chapter": "Engine aur thrust", "short": "Thrust"},
    "engine": {},
    "balloon": {},
    "ch4": {"tpl": "chapter", "num": 4, "title": "UDAAN!", "sub": "Runway par tez daud",
            "photo": "takeoff1", "obj_fit": "photo", "z": 1.15, "cx": 0.52, "cy": 0.5, "col": MINT,
            "chapter": "Runway se udaan", "short": "Udaan"},
    "runway": {},
    "liftoff": {},
    "ch5": {"tpl": "chapter", "num": 5, "title": "JAHAAZ KAISE MUDTA?", "sub": "Rudder, elevator, ailerons, flaps",
            "photo": "banks", "obj_fit": "photo", "z": 1.0, "cx": 0.5, "cy": 0.52, "col": LILAC,
            "chapter": "Jahaaz kaise mudta hai?", "short": "Mudna"},
    "cockpit": {},
    "tail": {},
    "bank": {},
    "flaps": {},
    "ch6": {"tpl": "chapter", "num": 6, "title": "ITNI OONCHAI KYUN?", "sub": "Patli hawa ka raaz",
            "photo": "clouds", "obj_fit": "photo", "z": 1.05, "cx": 0.5, "cy": 0.5, "col": SKY,
            "chapter": "Itni oonchai kyun?", "short": "Oonchai"},
    "high": {},
    "thin": {},
    "ch7": {"tpl": "chapter", "num": 7, "title": "UTARNA", "sub": "Flaps, pahiye aur brake",
            "photo": "landing", "obj_fit": "photo", "z": 1.0, "cx": 0.48, "cy": 0.5, "col": ORANGE,
            "chapter": "Utarna aur Kolkata ki jhalak", "short": "Landing"},
    "land": {},
    "india": {},
    "gear": {},
    "ch8": {"tpl": "chapter", "num": 8, "title": "PANCHHI AUR JAHAAZ", "sub": "Aur kaagaz ka jahaaz!",
            "photo": "heron", "obj_fit": "photo", "z": 1.3, "cx": 0.42, "cy": 0.5, "col": MINT,
            "chapter": "Panchhi aur kaagaz ka jahaaz", "short": "Panchhi"},
    "birds": {},
    "task": {},
    "quiz": {"tpl": "quiz", "q": "JAHAAZ KO UPAR KAUN UTHAATA HAI?",
             "options": ["LIFT", "DRAG"], "answer": 0, "ask": "lift",
             "reveal": "line2", "count": 3, "bg_photo": "skyside", "chapter": "Quiz time",
             "explain": {"text": "LIFT PANKHON SE BANTI HAI", "at": "pankhon"}},
    "quiz2": {"tpl": "quiz", "q": "ENGINE HAWA KO KIDHAR PHENKTA HAI?",
              "options": ["AAGE", "PEECHE"], "answer": 1, "ask": "aage",
              "reveal": "line2", "count": 3, "bg_photo": "engine",
              "explain": {"text": "HAWA PEECHE, JAHAAZ AAGE!", "at": "tabhi"}},
    "quiz3": {"tpl": "quiz", "q": "OONCHAI PAR HAWA KAISI HOTI HAI?",
              "options": ["PATLI", "GHANI"], "answer": 0, "ask": "patli",
              "reveal": "line2", "count": 3, "bg_photo": "clouds",
              "explain": {"text": "PATLI HAWA = KAM DRAG", "at": "isliye"}},
    "score": {},
    "recap": {"tpl": "list", "title": "YAAD RAKHO!", "chapter": "Yaad rakho", "bg_photo": "clouds", "col": YELLOW,
              "items": [{"text": "Pankh hawa neeche modte, hawa pankh ko upar",
                         "at": "pankh", "col": YELLOW},
                        {"text": "Engine hawa peeche phenke, jahaaz aage jaaye",
                         "at": "line2", "col": SKY},
                        {"text": "Poonchh aur pankh ke hisse modte, utaarte hain", "at": "line3",
                         "col": MINT}]},
    "end": {"tpl": "end", "at": "subscribe", "bg_photo": "clouds"},       # S.end (airplane.js) adds the LIKE tap
}


def music_hits(tl, kw):
    """Riser + soft boom under the two biggest reveals: the lift-off and 'higher than Everest'."""
    return [kw(tl, "liftoff", "zameen"), kw(tl, "high", "everest")]


def sfx(put, tl, kw, M):
    """a few sounds for the drawn scenes, and the like tap on the end card (the subscribe tap comes from the end
    template's own sound)"""
    put(M.whoosh(0.16), kw(tl, "hook", "hawa") - 0.3)                   # the jet roars past
    for w, pan in (("weight", 0.0), ("lift", 0.0), ("thrust", -0.3), ("drag", 0.3)):
        put(M.pop(0.13), kw(tl, "forces", w) - 0.05, pan=pan)            # each force arrow fills in
    put(M.whoosh(0.12), kw(tl, "wing", "neeche") - 0.2)                 # the air turns down
    put(M.whoosh(0.14), kw(tl, "engine", "peeche") - 0.2)               # the air blasts out
    put(M.whoosh(0.12), kw(tl, "balloon", "chhodo") - 0.1, pan=0.3)     # the balloon zips away
    put(M.whoosh(0.18), kw(tl, "liftoff", "zameen") - 0.25)             # lift-off
    put(M.click(0.3), kw(tl, "liftoff", "pahiye") - 0.05)               # the wheels fold up
    put(M.pop(0.12), kw(tl, "tail", "rudder"), pan=0.3)
    put(M.pop(0.12), kw(tl, "tail", "elevator"), pan=0.3)
    put(M.pop(0.12), kw(tl, "high", "everest"))
    put(M.click(0.3), kw(tl, "gear", "pahiye") - 0.1)                   # the gear comes down
    put(M.pop(0.12), kw(tl, "task", "upar"), pan=-0.2)
    put(M.pop(0.12), kw(tl, "task", "neeche"), pan=0.2)
    t = kw(tl, "end", "like")
    put(M.pop(0.15), t - 0.2)
    put(M.click(0.4), t + 0.45)
