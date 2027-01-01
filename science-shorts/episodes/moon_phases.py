"""Long video (16:9): "Chaand roz shakal kyun badalta hai?" — why the Moon changes its shape every night, for kids
5-10 and their parents.

FORMAT = "long" (1920x1080, 30 fps, scene templates from engine/long.js), built like episodes/earth_inside.py.
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari, numbers written as words).
Chapter cards, the quizzes and the recap are templates (SCENES below); everything else is drawn in
episodes/moon_phases.js: the Sun-Earth-Moon orbit diagram (top view, not to scale), the phase discs (the LRO photo
of the Moon with a drawn shadow), the phase strip at the bottom that fills as the Moon goes round, the five phase
reveals (each one a different style), the eclipse diagram, the home demo and the end card with LIKE + SUBSCRIBE.
Real photos and two real video clips (Wikimedia Commons, see ASSETS / VIDEO_ASSETS and moon_phases_credits.txt).

Facts used (checked Dec 2026; kept simple, few numbers, "lagbhag" where rounded):
  - the Moon does not make its own light; moonlight is sunlight reflected off its surface; the Sun always lights
    one half of the Moon; as the Moon orbits Earth we see more or less of the lit half; the phases in order are new,
    waxing crescent, first quarter, waxing gibbous, full, waning gibbous, third quarter, waning crescent; the cycle
    repeats about every 29.5 days (NASA Science, "Moon Phases"; NASA Space Place, "Moon phases": "it takes about
    29.5 days to go from one new moon to the next new moon"); said as "lagbhag saadhe untees din, lagbhag ek mahina"
  - at new moon the Moon is between the Sun and Earth and its lit side faces away from us; at full moon Earth is
    between the Sun and the Moon and we see the whole lit side (NASA Science, "Moon Phases"; NASA Space Place)
  - the Moon is on average 384,400 km away; the same hemisphere always faces Earth, because the Moon spins once in
    the same time it takes to go once around Earth (about 27.3 days) (NASA Science, "Moon Facts", "Moon Phases");
    said as "lagbhag teen lakh chauraasi hazaar kilometre"
  - Hindi names: Amavasya (new moon), Purnima (full moon); Shukla paksha is the bright half of the lunar month
    (from new to full, the Moon growing), Krishna paksha the dark half (from full to new) (Platts, "A Dictionary of
    Urdu, Classical Hindi and English", entries pakṣh, śukla, kr̤ishṇa)
  - "month" comes from Old English mōnath, akin to mōna "moon" (Merriam-Webster, "month"); "mahina" comes from
    Persian māh, "the moon; a month" (Platts, entries mahīnā, māh); said as "dono shabd chaand ke puraane naamon se
    bane hain"
  - a lunar eclipse happens at full moon, when Earth gets between the Sun and the Moon and Earth's shadow covers the
    Moon; it can look reddish because Earth's atmosphere bends some sunlight onto it; all phases of a lunar eclipse
    are safe to watch with the naked eye (NASA Space Place, "Eclipses"; NASA Science, "Eclipse types"; NASA SVS,
    total lunar eclipse of March 2025; Royal Museums Greenwich: "as safe as looking at the full Moon")
  - a solar eclipse happens when the Moon passes between the Sun and Earth; it is never safe to look directly at the
    Sun without special eye protection for solar viewing (NASA Science, "Eclipse types", "Eclipse safety"; NASA
    Space Place, "Eclipses"); the video only says "never look straight at the Sun"
  - Chandrayaan-3's lander Vikram soft-landed in the south polar region of the Moon on 23 August 2023 (ISRO monthly
    summary, August 2023; ISRO Chandrayaan-3 press release; NASA Science, Chandrayaan-3 mission page: "landed near
    the south pole of the Moon on Aug. 23, 2023"); India became the first country to land near the lunar south pole
    (Government of India, Azadi Ka Amrit Mahotsav; Space.com, Live Science)
  - home demo: a ball on a pencil is the Moon, a lamp in a darkened room is the Sun, your head is Earth; turn slowly
    and watch the phases on the ball (NASA JPL Education, "Moon Phases" activity; NASA STEMonstrations)

Sources: NASA Science (Moon Phases, Moon Facts, Eclipses, Chandrayaan-3), NASA Space Place, NASA SVS, NASA JPL
Education, Royal Museums Greenwich, ISRO, Merriam-Webster, Platts (Digital Dictionaries of South Asia).
"""

TITLE = "Chaand roz shakal kyun badalta hai?"
OUT_NAME = "chaand_roz_shakal_kyun_badalta_hai.mp4"
SLUG = "moon_phases"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Kal chaand gol tha, aaj aadha... kya koi use kaat raha hai?",
     "कल चाँद गोल था, आज आधा, क्या कोई उसे काट रहा है?"),
    ("hook", "End mein mazedaar quiz hai, dekhte hain tum kitne jawab de paate ho!",
     "एंड में मजेदार क्विज है, देखते हैं तुम कितने जवाब दे पाते हो!"),
    ("title", "Koi nahi kaat raha! Aaj pata lagaate hain, chaand roz apni shakal kyun badalta hai.",
     "कोई नहीं काट रहा! आज पता लगाते हैं, चाँद रोज अपनी शक्ल क्यों बदलता है।"),
    # ---- chapter 1: where does moonlight come from?
    ("ch1", "Raaz number 1! Chaand ki roshni kahaan se aati hai?",
     "राज नंबर एक! चाँद की रोशनी कहाँ से आती है?"),
    ("light", "Chaand ke paas apni koi roshni nahi hai!",
     "चाँद के पास अपनी कोई रोशनी नहीं है!"),
    ("light", "Suraj ki roshni chaand par padti hai, aur wahaan se uchhal kar hum tak aati hai.",
     "सूरज की रोशनी चाँद पर पड़ती है, और वहाँ से उछलकर हम तक आती है।"),
    ("light", "Yaani chaandni, asal mein Suraj ki hi roshni hai!",
     "यानी चाँदनी, असल में सूरज की ही रोशनी है!"),
    # ---- chapter 2: half of the Moon is always lit
    ("ch2", "Raaz number 2! Chaand ka aadha hissa, hamesha roshan rehta hai.",
     "राज नंबर दो! चाँद का आधा हिस्सा, हमेशा रोशन रहता है।"),
    ("half", "Suraj ki taraf wala aadha hissa chamakta hai, aur doosra aadha andhere mein rehta hai.",
     "सूरज की तरफ वाला आधा हिस्सा चमकता है, और दूसरा आधा अंधेरे में रहता है।"),
    ("orbit", "Chaand, Prithvi ke chaaron taraf ghoomta rehta hai.",
     "चाँद, पृथ्वी के चारों तरफ घूमता रहता है।"),
    ("orbit", "Chaand humse lagbhag 3,84,000 kilometre door hai!",
     "चाँद हमसे लगभग तीन लाख चौरासी हजार किलोमीटर दूर है!"),
    ("orbit", "Jaise jaise wo ghoomta hai, hamein uske roshan hisse ka, kabhi zyada, kabhi kam bhaag dikhta hai.",
     "जैसे जैसे वो घूमता है, हमें उसके रोशन हिस्से का, कभी ज्यादा, कभी कम भाग दिखता है।"),
    ("orbit", "Bas yahi hai chaand ki badalti shakal ka raaz!",
     "बस यही है चाँद की बदलती शक्ल का राज!"),
    # ---- chapter 3: the waxing Moon, Amavasya to Purnima
    ("ch3", "Chaand ke saath, ek poora chakkar lagaate hain!",
     "चाँद के साथ, एक पूरा चक्कर लगाते हैं!"),
    ("new", "Mahine mein ek raat aisi aati hai, jab chaand dikhta hi nahi!",
     "महीने में एक रात ऐसी आती है, जब चाँद दिखता ही नहीं!"),
    ("new", "Tab chaand, Suraj aur Prithvi ke beech mein hota hai.",
     "तब चाँद, सूरज और पृथ्वी के बीच में होता है।"),
    ("new", "Uska chamakta hissa Suraj ki taraf hota hai, aur hamaari taraf andhera.",
     "उसका चमकता हिस्सा सूरज की तरफ होता है, और हमारी तरफ अंधेरा।"),
    ("new", "Ise kehte hain, Amavasya!",
     "इसे कहते हैं, अमावस्या!"),
    ("cres", "Kuch din baad, shaam ke aasmaan mein, ek patli si chamakti lakeer dikhti hai!",
     "कुछ दिन बाद, शाम के आसमान में, एक पतली सी चमकती लकीर दिखती है!"),
    ("cres", "Badhta chaand! Har raat, ye thoda aur bada hota jaata hai.",
     "बढ़ता चाँद! हर रात, ये थोड़ा और बड़ा होता जाता है।"),
    ("half1", "Lagbhag ek hafte baad, chaand bilkul aadha dikhta hai!",
     "लगभग एक हफ्ते बाद, चाँद बिल्कुल आधा दिखता है!"),
    ("half1", "Ise kehte hain aadha chaand, aur ye abhi bhi badh raha hai!",
     "इसे कहते हैं आधा चाँद, और ये अभी भी बढ़ रहा है!"),
    ("full", "Lagbhag do hafte baad, kya dikhta hai?",
     "लगभग दो हफ्ते बाद, क्या दिखता है?"),
    ("full", "Poora gol, chamakta chaand! Ise kehte hain Purnima!",
     "पूरा गोल, चमकता चाँद! इसे कहते हैं पूर्णिमा!"),
    ("full", "Is samay Prithvi, Suraj aur chaand ke beech mein hoti hai.",
     "इस समय पृथ्वी, सूरज और चाँद के बीच में होती है।"),
    ("full", "Isliye chaand ka poora chamakta hissa, hamaari taraf hota hai!",
     "इसलिए चाँद का पूरा चमकता हिस्सा, हमारी तरफ होता है!"),
    # ---- chapter 4: the waning Moon and one month
    ("ch4", "Purnima ke baad kya hota hai?",
     "पूर्णिमा के बाद क्या होता है?"),
    ("wane", "Chaand roz thoda kam hone lagta hai. Ye hai ghatta chaand!",
     "चाँद रोज थोड़ा कम होने लगता है, ये है घटता चाँद!"),
    ("wane", "Dheere dheere aadha, phir patli lakeer, aur phir se Amavasya!",
     "धीरे धीरे आधा, फिर पतली लकीर, और फिर से अमावस्या!"),
    ("paksha", "Amavasya se Purnima tak ke din, Shukla paksha kehlaate hain, aur Purnima se Amavasya tak, Krishna paksha.",
     "अमावस्या से पूर्णिमा तक के दिन, शुक्ल पक्ष कहलाते हैं, और पूर्णिमा से अमावस्या तक, कृष्ण पक्ष।"),
    ("cycle", "Amavasya se agli Amavasya tak, lagbhag 29.5 din lagte hain!",
     "अमावस्या से अगली अमावस्या तक, लगभग साढ़े उनतीस दिन लगते हैं!"),
    ("cycle", "Yaani lagbhag ek mahina!",
     "यानी लगभग एक महीना!"),
    ("month", "Mazedaar baat! Mahina aur month, dono shabd chaand ke puraane naamon se bane hain!",
     "मजेदार बात! महीना और मंथ, दोनों शब्द, चाँद के पुराने नामों से बने हैं!"),
    # ---- chapter 5: one face, and Chandrayaan-3
    ("ch5", "Chaand ka ek aur raaz! Hamein hamesha uska ek hi chehra dikhta hai.",
     "चाँद का एक और राज! हमें हमेशा उसका एक ही चेहरा दिखता है।"),
    ("face", "Kyunki wo jitne samay mein ek chakkar lagaata hai, utne hi samay mein khud bhi ek baar ghoom jaata hai.",
     "क्योंकि वो जितने समय में एक चक्कर लगाता है, उतने ही समय में खुद भी एक बार घूम जाता है।"),
    ("india", "Bharat ka Chandrayaan-3, 23 August 2023 ko, chaand ke dakshini dhruv ke paas utra!",
     "भारत का चंद्रयान तीन, तेईस अगस्त, ट्वेंटी ट्वेंटी थ्री को, चाँद के दक्षिणी ध्रुव के पास उतरा!"),
    ("india", "Dakshini dhruv ke paas utarne wala, Bharat pehla desh bana!",
     "दक्षिणी ध्रुव के पास उतरने वाला, भारत पहला देश बना!"),
    # ---- chapter 6: eclipses
    ("ch6", "Kabhi kabhi Purnima ki raat, chaand laal sa ho jaata hai!",
     "कभी कभी पूर्णिमा की रात, चाँद लाल सा हो जाता है!"),
    ("eclipse", "Tab Prithvi, Suraj aur chaand ke bilkul beech mein aa jaati hai, aur uski parchhai chaand par padti hai.",
     "तब पृथ्वी, सूरज और चाँद के बिल्कुल बीच में आ जाती है, और उसकी परछाई चाँद पर पड़ती है।"),
    ("eclipse", "Ise kehte hain chandra grahan! Ise seedhe aankhon se dekhna, bilkul surakshit hai.",
     "इसे कहते हैं चंद्र ग्रहण! इसे सीधे आँखों से देखना, बिल्कुल सुरक्षित है।"),
    ("sunwarn", "Surya grahan mein, chaand Suraj ke aage aa jaata hai.",
     "सूर्य ग्रहण में, चाँद सूरज के आगे आ जाता है।"),
    ("sunwarn", "Lekin Suraj ko, kabhi bhi seedhe mat dekhna, grahan mein bhi nahi!",
     "लेकिन सूरज को, कभी भी सीधे मत देखना, ग्रहण में भी नहीं!"),
    # ---- chapter 7: a safe home demo and a week of Moon-watching
    ("ch7", "Ghar par khud, chaand ki shakalein banao!",
     "घर पर खुद, चाँद की शक्लें बनाओ!"),
    ("demo", "Bade logon ke saath, ek andhere kamre mein lamp jalao. Ye hai Suraj.",
     "बड़े लोगों के साथ, एक अंधेरे कमरे में लैंप जलाओ, ये है सूरज।"),
    ("demo", "Gend mein ek pencil lagao. Ye hai chaand, aur tumhara sir hai Prithvi!",
     "गेंद में एक पेंसिल लगाओ, ये है चाँद, और तुम्हारा सिर है पृथ्वी!"),
    ("demo", "Gend ko haath mein upar uthaakar, dheere dheere apni jagah par ghoomo.",
     "गेंद को हाथ में ऊपर उठाकर, धीरे धीरे अपनी जगह पर घूमो।"),
    ("demo", "Gend par chaand ki saari shakalein, ek ek karke dikhengi!",
     "गेंद पर चाँद की सारी शक्लें, एक एक करके दिखेंगी!"),
    ("task", "Ghar par dekho! Ek hafte tak, roz ek hi samay par chaand dekho, aur uski shakal banao.",
     "घर पर देखो! एक हफ्ते तक, रोज एक ही समय पर चाँद देखो, और उसकी शक्ल बनाओ।"),
    ("task", "Dekhna, wo har din kaise badalta hai!",
     "देखना, वो हर दिन कैसे बदलता है!"),
    # ---- quiz, recap, end
    ("quiz", "Quiz time! Batao, chaand chamakta kaise hai? Apni roshni se, Suraj ki roshni se, ya bijli se?",
     "क्विज टाइम! बताओ, चाँद चमकता कैसे है? अपनी रोशनी से, सूरज की रोशनी से, या बिजली से?"),
    ("quiz", "Sahi jawab, Suraj ki roshni se!",
     "सही जवाब, सूरज की रोशनी से!"),
    ("quiz2", "Agla sawaal! Poore gol chaand wali raat ko kya kehte hain? Amavasya, Purnima, ya aadha chaand?",
     "अगला सवाल! पूरे गोल चाँद वाली रात को क्या कहते हैं? अमावस्या, पूर्णिमा, या आधा चाँद?"),
    ("quiz2", "Sahi jawab, Purnima!",
     "सही जवाब, पूर्णिमा!"),
    ("quiz3", "Teesra sawaal! Amavasya se agli Amavasya tak, lagbhag kitne din lagte hain? 7, 29.5, ya 365?",
     "तीसरा सवाल! अमावस्या से अगली अमावस्या तक, लगभग कितने दिन लगते हैं? सात, साढ़े उनतीस, या तीन सौ पैंसठ?"),
    ("quiz3", "Sahi jawab, lagbhag 29.5 din! Yaani lagbhag ek mahina.",
     "सही जवाब, लगभग साढ़े उनतीस दिन! यानी लगभग एक महीना।"),
    ("score", "Teeno jawab sahi? Shaabaash, tum toh chaand expert ho!",
     "तीनों जवाब सही? शाबाश, तुम तो चाँद एक्सपर्ट हो!"),
    ("recap", "Toh yaad rakho! Chaand Suraj ki roshni se chamakta hai, aur uska aadha hissa hamesha roshan rehta hai.",
     "तो याद रखो! चाँद सूरज की रोशनी से चमकता है, और उसका आधा हिस्सा हमेशा रोशन रहता है।"),
    ("recap", "Chaand ghoomta hai, toh hamein chamakta hissa kabhi zyada, kabhi kam dikhta hai.",
     "चाँद घूमता है, तो हमें चमकता हिस्सा कभी ज्यादा, कभी कम दिखता है।"),
    ("recap", "Amavasya se Purnima, aur waapas Amavasya, lagbhag 29.5 din mein!",
     "अमावस्या से पूर्णिमा, और वापस अमावस्या, लगभग साढ़े उनतीस दिन में!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"chaand", "suraj", "roshni", "chaandni", "prithvi", "aadha", "roshan", "andhere", "andhera", "amavasya",
             "purnima", "badhta", "ghatta", "lakeer", "shukla", "krishna", "paksha", "mahina", "month", "chehra",
             "chandrayaan3", "dakshini", "dhruv", "bharat", "grahan", "chandra", "surya", "laal", "parchhai",
             "surakshit", "lamp", "gend", "pencil", "quiz", "raaz", "295", "384000", "like", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "moon": ("File:Moon nearside LRO.jpg", "Public domain", "NASA/GSFC/Arizona State University (Lunar Reconnaissance Orbiter)"),
    "earth": ("File:The Earth seen from Apollo 17.jpg", "Public domain", "NASA/Apollo 17 crew"),
    "sun": ("File:The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819.jpg", "Public domain", "NASA/SDO (AIA)"),
    "full": ("File:2019-01-20 21-58MEZ The moon in true colour.jpg", "CC BY 3.0", "Rolf Hempel"),
    "thin": ("File:4% Illuminated Crescent Moon with Earthshine (41490002672).jpg", "CC0", "Stephen Rahn"),
    "wax": ("File:2012-10-21 20-27-24-waxing-crescent-moon.jpg", "CC BY 3.0", "Thomas Bresson"),
    "half1": ("File:2020-03-31 21-45MESZ Mond LRGB.jpg", "CC BY 3.0", "Rolf Hempel"),
    "gib1": ("File:2020-04-04 22-14MESZ Mond LRGB.jpg", "CC BY 3.0", "Rolf Hempel"),
    "gib2": ("File:2013-01-02 00-00-55-Waning-gibbous-moon.jpg", "CC BY 3.0", "Thomas Bresson"),
    "half2": ("File:2020-09-11 04-51MESZ Mond LRGB.jpg", "CC BY 3.0", "Rolf Hempel"),
    "wan": ("File:2011-11-19-Waning crescent moon.jpg", "CC BY 3.0", "Thomas Bresson"),
    "vlti": ("File:A Crescent Moon over the VLTI.jpg", "CC BY 4.0", "ESO/G. Brammer"),
    "epic": ("File:Earth and the Moon 2016-07-05 0428Z.png", "Public domain", "NASA/NOAA DSCOVR EPIC team"),
    "edge": ("File:The Edge of Darkness (art002e010208).jpg", "Public domain", "NASA (Artemis II crew)"),
    "blood": ("File:Blood Moon (14240857645).jpg", "Public domain", "NPS Photo / Denali National Park and Preserve"),
    "nahar": ("File:Moon at Nahargarh (66084714).jpg", "CC BY 2.0", "Guilhem Vellut"),
    "andaman": ("File:Andaman Islands, Full moon night, Forest by the sea at night.jpg", "CC BY 4.0", "Vyacheslav Argenberg"),
    "telecast": ("File:People Observing Live Telecast Of The Chandrayaan-3 Mission Soft-landing Successfully On The Moon By The ISRO - BITM - Kolkata 20230823 162244.jpg", "CC BY 3.0", "Biswarup Ganguly"),
}
# Short pieces of videos, used as frames assets/moon_phases/<key>_000.jpg ... (moon_phases.js plays them; without them
# it shows a photo). Kept out of ASSETS because fetch_assets.py reads only photos. To remake them, download the video
# from Commons and run (see the note in moon_phases.js next to each clip for the exact -ss/-t):
#   ffmpeg -ss A -t D -i video.webm -vf fps=15,scale=1280:-2 -q:v 4 -start_number 0 <key>_%03d.jpg
VIDEO_ASSETS = {
    "vjsj": ("File:James St. John - Moon phases & libration over 1.5 months (video).webm", "CC BY 2.0", "James St. John (video provided by NASA)"),
    "vzoom": ("File:Full Moon Super Zoom.webm", "CC BY 3.0", "Vasco Marques"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
# per-line seeds and speeds, chosen by faster-whisper checks of every line (others: seed 7, speed 1.05).
# Voice text avoids ':' (F5 voices it as a breathy 'h'); commas instead.
F5_SEEDS = {0: 13, 31: 11, 32: 11, 36: 11, 44: 11, 53: 17, 58: 11}   # chosen by faster-whisper (small, then medium) checks
F5_SPEEDS = {0: 0.95, 15: 0.9, 31: 0.9, 38: 0.9, 42: 0.95, 47: 0.9, 48: 0.9, 50: 0.95, 52: 0.95, 53: 0.9, 54: 0.95, 56: 0.9}   # slower for a short word at a line start (तो, तब, यानी) or a dropped word
PAUSE = {[l[0] for l in LINES].index(q): 3.4 for q in ("quiz", "quiz2", "quiz3")}   # quiz: thinking time after the question
GAP, SCENE_GAP = 0.26, 0.42           # a little more air between lines than longform.TIMING (kids 5-10)
HOLD = {"orbit": 0.4, "new": 0.4, "full": 0.4, "wane": 0.3, "cycle": 0.3, "india": 0.4, "eclipse": 0.3, "task": 0.4}

SUN, MOON, NIGHT, RED, DEMO, INDIA = "#FFC94D", "#DDE6F0", "#7FA8FF", "#FF7A5C", "#CE93D8", "#FF9933"
SCENES = {
    "hook": {"chapter": "Intro"},                                         # drawn in moon_phases.js (S.hook)
    "title": {},                                                          # S.title: the real phase clip + title
    "ch1": {"tpl": "chapter", "num": 1, "title": "CHAAND KI ROSHNI", "sub": "Apni roshni, ya Suraj ki?",
            "photo": "full", "size": 460, "col": SUN,
            "chapter": "Chaand ki roshni kahaan se aati hai?", "short": "Roshni"},
    "light": {},
    "ch2": {"tpl": "chapter", "num": 2, "title": "AADHA HAMESHA ROSHAN", "sub": "Suraj ki taraf wala hissa",
            "photo": "edge", "obj_fit": "photo", "z": 1.0, "cx": 0.5, "cy": 0.56, "col": MOON,
            "chapter": "Aadha chaand hamesha roshan", "short": "Aadha roshan"},
    "half": {},
    "orbit": {},
    "ch3": {"tpl": "chapter", "num": 3, "title": "BADHTA CHAAND", "sub": "Amavasya se Purnima tak",
            "photo": "wax", "size": 460, "col": NIGHT,
            "chapter": "Badhta chaand: Amavasya se Purnima", "short": "Badhta chaand"},
    "new": {},
    "cres": {},
    "half1": {},
    "full": {},
    "ch4": {"tpl": "chapter", "num": 4, "title": "GHATTA CHAAND", "sub": "Purnima se Amavasya tak",
            "photo": "gib2", "size": 460, "col": NIGHT,
            "chapter": "Ghatta chaand aur ek mahina", "short": "Ghatta chaand"},
    "wane": {},
    "paksha": {},
    "cycle": {},
    "month": {},
    "ch5": {"tpl": "chapter", "num": 5, "title": "EK HI CHEHRA", "sub": "Aur Bharat ka Chandrayaan-3",
            "photo": "moon", "size": 460, "col": INDIA,
            "chapter": "Ek hi chehra aur Chandrayaan-3", "short": "Ek chehra"},
    "face": {},
    "india": {},
    "ch6": {"tpl": "chapter", "num": 6, "title": "GRAHAN", "sub": "Laal chaand ka raaz",
            "photo": "blood", "obj_fit": "photo", "z": 3.6, "cx": 0.356, "cy": 0.567, "col": RED,
            "chapter": "Chandra grahan aur Surya grahan", "short": "Grahan"},
    "eclipse": {},
    "sunwarn": {},
    "ch7": {"tpl": "chapter", "num": 7, "title": "GHAR PAR PRAYOG", "sub": "Lamp, gend aur pencil",
            "photo": "half1", "size": 460, "col": DEMO,
            "chapter": "Ghar par prayog", "short": "Prayog"},
    "demo": {},
    "task": {},
    "quiz": {"tpl": "quiz", "q": "CHAAND CHAMAKTA KAISE HAI?",
             "options": ["APNI ROSHNI SE", "SURAJ KI ROSHNI SE", "BIJLI SE"], "answer": 1, "ask": "apni",
             "reveal": "line2", "count": 3, "bg_photo": "full", "chapter": "Quiz time",
             "explain": {"text": "CHAANDNI = SURAJ KI ROSHNI", "at": "suraj#1"}},
    "quiz2": {"tpl": "quiz", "q": "POORE GOL CHAAND WALI RAAT?",
              "options": ["AMAVASYA", "PURNIMA", "AADHA CHAAND"], "answer": 1, "ask": "amavasya",
              "reveal": "line2", "count": 3, "bg_photo": "andaman",
              "explain": {"text": "PURNIMA = POORA GOL CHAAND", "at": "purnima#1"}},
    "quiz3": {"tpl": "quiz", "q": "AMAVASYA SE AGLI AMAVASYA TAK?",
              "options": ["7 DIN", "29.5 DIN", "365 DIN"], "answer": 1, "ask": "7",
              "reveal": "line2", "count": 3, "bg_photo": "nahar",
              "explain": {"text": "LAGBHAG EK MAHINA!", "at": "yaani"}},
    "score": {},
    "recap": {"tpl": "list", "title": "YAAD RAKHO!", "chapter": "Yaad rakho", "bg_photo": "full", "col": "#FFD23F",
              "items": [{"text": "Chaand Suraj ki roshni se chamakta hai", "at": "chaand", "col": SUN},
                        {"text": "Aadha hissa hamesha roshan: hum kabhi zyada, kabhi kam dekhte hain", "at": "ghoomta", "col": MOON},
                        {"text": "Amavasya se Purnima, phir Amavasya: lagbhag 29.5 din", "at": "amavasya", "col": NIGHT}]},
    "end": {"tpl": "end", "at": "subscribe", "bg_photo": "full"},        # S.end (moon_phases.js) adds the LIKE tap
}


def music_hits(tl, kw):
    """Riser + soft boom under the biggest reveals: Purnima and the red Moon of the eclipse."""
    return [kw(tl, "full", "poora"), kw(tl, "eclipse", "chandra")]


def sfx(put, tl, kw, M):
    """the like tap on the end card (the subscribe tap comes from the end template's own sound)"""
    t = kw(tl, "end", "like")
    put(M.pop(0.15), t - 0.2)
    put(M.click(0.4), t + 0.45)
