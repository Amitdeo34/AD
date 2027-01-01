"""Long video (16:9): "Aankh kaise dekhti hai?" — how our eyes see: light bouncing off things into the eye, the parts of
the eye (cornea, iris, pupil, lens, retina), the upside-down picture the brain turns the right way, rods and cones,
blinking, why two eyes judge distance, two animal eyes, and eye safety, for kids 5-10 and their parents.

FORMAT = "long" (1920x1080, 30 fps, scene templates from engine/long.js), built like episodes/dinosaurs.py.
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari, numbers written as words).
Chapter cards, the quizzes and the recap are templates (SCENES below); everything else is drawn in episodes/eye.js:
real close-up photos of eyes (iris and pupil only, no faces), a real pupil pair (bright light / dim light), real
camera and animal photos with camera moves, and one simple side-view eye diagram that fills in part by part as the
video goes (cornea, iris, pupil, lens, retina, nerve, brain). Before each part a curiosity beat (a "?" or a tight
close-up), then the reveal, each in a different style. No drawn faces, no cartoon eyes, nothing medical or scary.

Facts used (checked Dec 2026; kept simple, "lagbhag" where rounded):
  - we see when light from the Sun or a lamp bounces off things and comes into our eyes through the cornea; the
    eye does not send out rays, it takes light in (Arizona State University, Ask A Biologist, "How do we see?";
    National Eye Institute (NIH), "How the Eyes Work")
  - the cornea is the clear dome at the front of the eye and bends light to help the eye focus; the iris is the
    coloured part and controls how much light the pupil lets in; the lens works with the cornea to focus light on
    the retina (NEI, "How the Eyes Work"; Nemours KidsHealth, "Your Child's Eyes")
  - the pupil gets smaller in bright light and wider when the light is gone (Nemours KidsHealth, "Your Child's
    Eyes"; ASU Ask A Biologist: the iris shrinks and grows to let different amounts of light in)
  - the image on the retina is upside down, like the image a camera lens makes; the brain makes us see it the right
    way up (ASU Ask A Biologist, "How do we see?"); the retina turns light into electrical signals that travel
    through the optic nerve to the brain (NEI)
  - about 120 million rods and 7 million cones in each eye (said "karodon cells"); rods work in very dim light,
    cones need more light and see colour; three kinds of cones, for red, green and blue, together give millions of
    colours (said "laakhon rang") (Nemours KidsHealth, "Your Child's Eyes"); so colours look faded at night
  - each blink spreads tears over the eye; tears keep the eye from drying out and wash away dust (Nemours
    KidsHealth; Cleveland Clinic, "Blinking"); adults blink about 14-17 times a minute, about once every 4 seconds
    (said "lagbhag har 4 second") (Cleveland Clinic, "Blinking"); people blink less while looking at screens
  - the two eyes see slightly different views; the brain combines them to judge how far away things are (depth
    perception, which generally needs two eyes) (American Academy of Ophthalmology, "Depth Perception")
  - domestic cats have vertical slit pupils that close to a narrow slit in bright light and open wide in dim light,
    which helps them see in dim light without being dazzled by the sun (UC Berkeley News, 2015, "Why do animal
    eyes have pupils of different shapes?", Banks et al., Science Advances)
  - chameleons can move their eyes independently: one can look up while the other looks down (Smithsonian's
    National Zoo, "Meller's chameleon")
  - never look straight at the Sun: sunlight can burn the retina, and sunglasses do not protect it (NEI, "How to
    watch an eclipse safely"); for screens, every 20 minutes look at something about 20 feet (6 m) away for
    20 seconds, and blink often (American Academy of Ophthalmology, "Screen use for kids", 20-20-20 rule)
"""

TITLE = "Aankh kaise dekhti hai?"
OUT_NAME = "aankh_kaise_dekhti_hai.mp4"
SLUG = "eye"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Ye do chhoti si cheezein, poori duniya ko rang se bhar deti hain... par kaise?",
     "ये दो छोटी सी चीजें, पूरी दुनिया को रंग से भर देती हैं, पर कैसे?"),
    ("hook", "End mein mazedaar quiz hai, dekhte hain tum kitne jawab de paate ho!",
     "एंड में मजेदार क्विज है, देखते हैं तुम कितने जवाब दे पाते हो!"),
    ("title", "Aankh! Aaj jaante hain, hamari aankhein kaise dekhti hain!",
     "आँख! आज जानते हैं, हमारी आँखें कैसे देखती हैं!"),
    # ---- chapter 1: light
    ("ch1", "Andhere kamre mein, kuch bhi dikhta kyun nahi?",
     "अंधेरे कमरे में, कुछ भी दिखता क्यों नहीं?"),
    ("light", "Kyunki dekhne ke liye, roshni chahiye!",
     "क्योंकि देखने के लिए, रोशनी चाहिए!"),
    ("light", "Suraj ya bulb ki roshni, cheezon par padti hai, aur unse takraakar uchhalti hai.",
     "सूरज या बल्ब की रोशनी, चीजों पर पड़ती है, और उनसे टकराकर उछलती है।"),
    ("light", "Wahi roshni hamari aankh mein aati hai, tab hum wo cheez dekh paate hain!",
     "वही रोशनी हमारी आँख में आती है, तब हम वो चीज देख पाते हैं!"),
    ("myth", "Aankh se koi kiran nahi nikalti! Aankh toh bas roshni ko pakadti hai.",
     "आँख से कोई किरण नहीं निकलती! आँख तो बस रोशनी को पकड़ती है।"),
    # ---- chapter 2: the parts of the eye
    ("ch2", "Aankh ke andar chalte hain! Sabse aage kya hai?",
     "आँख के अंदर चलते हैं! सबसे आगे क्या है?"),
    ("cornea", "Cornea! Ye ek saaf, chamakdaar parda hai, jaise khidki ka sheesha.",
     "कॉर्निया! ये एक साफ, चमकदार पर्दा है, जैसे खिड़की का शीशा।"),
    ("cornea", "Cornea roshni ko modkar, aankh ke andar bhejta hai.",
     "कॉर्निया रोशनी को मोड़कर, आँख के अंदर भेजता है।"),
    ("iris", "Ye rangeen, gol hissa kya hai? Iska naam hai iris!",
     "ये रंगीन, गोल हिस्सा क्या है? इसका नाम है आइरिस!"),
    ("iris", "Kisi ka iris bhura hota hai, kisi ka neela, kisi ka hara!",
     "किसी का आइरिस भूरा होता है, किसी का नीला, किसी का हरा!"),
    ("pupil", "Iris ke beech mein ye kaali gol khidki, pupil hai!",
     "आइरिस के बीच में ये काली गोल खिड़की, प्यूपिल है!"),
    ("pupil", "Roshni isi khidki se, aankh ke andar jaati hai.",
     "रोशनी इसी खिड़की से, आँख के अंदर जाती है।"),
    ("dark", "Zara socho! Andhere mein, pupil ka kya hota hai?",
     "जरा सोचो! अंधेरे में, प्यूपिल का क्या होता है?"),
    ("dark", "Tez roshni mein pupil chhoti ho jaati hai, taaki zyada roshni andar na jaaye.",
     "तेज रोशनी में प्यूपिल छोटी हो जाती है, ताकि ज्यादा रोशनी अंदर न जाए।"),
    ("dark", "Andhere mein pupil badi ho jaati hai, taaki zyada roshni andar aa sake!",
     "अंधेरे में प्यूपिल बड़ी हो जाती है, ताकि ज्यादा रोशनी अंदर आ सके!"),
    ("dark", "Ye kaam iris karta hai, apne aap!",
     "ये काम आइरिस करता है, अपने आप!"),
    ("lens", "Pupil ke theek peeche hai, lens!",
     "प्यूपिल के ठीक पीछे है, लेंस!"),
    ("lens", "Lens roshni ko focus karta hai, taaki tasveer saaf bane.",
     "लेंस रोशनी को फोकस करता है, ताकि तस्वीर साफ बने।"),
    # ---- chapter 3: the upside-down picture
    ("ch3", "Kya hamari aankh mein, duniya ulti dikhti hai?",
     "क्या हमारी आँख में, दुनिया उल्टी दिखती है?"),
    ("retina", "Aankh ke sabse peeche, ek parda hai, retina.",
     "आँख के सबसे पीछे, एक पर्दा है, रेटिना।"),
    ("retina", "Lens se aayi roshni, retina par ek chhoti si tasveer banaati hai.",
     "लेंस से आई रोशनी, रेटिना पर एक छोटी सी तस्वीर बनाती है।"),
    ("flip", "Mazedaar baat! Ye tasveer ulti hoti hai!",
     "मजेदार बात! ये तस्वीर उल्टी होती है!"),
    ("flip", "Lens se deewar par bhi, aisi hi ulti tasveer banti hai!",
     "लेंस से दीवार पर भी, ऐसी ही उल्टी तस्वीर बनती है!"),
    ("brain", "Retina roshni ko sandesh mein badalta hai, aur ek nas se dimaag ko bhejta hai.",
     "रेटिना रोशनी को संदेश में बदलता है, और एक नस से दिमाग को भेजता है।"),
    ("brain", "Dimaag ulti tasveer ko seedha kar deta hai! Isliye humein sab seedha dikhta hai.",
     "दिमाग उल्टी तस्वीर को सीधा कर देता है! इसलिए हमें सब सीधा दिखता है।"),
    ("brain", "Asal mein, hum aankh aur dimaag, dono se dekhte hain!",
     "असल में, हम आँख और दिमाग, दोनों से देखते हैं!"),
    # ---- chapter 4: rods and cones
    ("ch4", "Andheri raat mein, rang feeke kyun lagte hain?",
     "अंधेरी रात में, रंग फीके क्यों लगते हैं?"),
    ("rods", "Retina mein karodon chhote chhote cells hain. Unke naam hain, rods aur cones!",
     "रेटिना में करोड़ों छोटे छोटे सेल्स हैं, उनके नाम हैं, रॉड्स और कोन्स!"),
    ("rods", "Rods kam roshni mein bhi kaam karte hain, lekin ye rang nahi pehchaante.",
     "रॉड्स कम रोशनी में भी काम करते हैं, लेकिन ये रंग नहीं पहचानते।"),
    ("rods", "Isliye raat mein, sab kuch feeka sa dikhta hai!",
     "इसलिए रात में, सब कुछ फीका सा दिखता है!"),
    ("cones", "Cones ko achhi roshni chahiye. Ye rang pehchaante hain!",
     "कोन्स को अच्छी रोशनी चाहिए, ये रंग पहचानते हैं!"),
    ("cones", "Cones teen tarah ke hote hain. Laal, hara, aur neela!",
     "कोन्स तीन तरह के होते हैं, लाल, हरा, और नीला!"),
    ("cones", "In teeno ke mel se, hum laakhon rang dekh paate hain!",
     "इन तीनों के मेल से, हम लाखों रंग देख पाते हैं!"),
    # ---- chapter 5: blinking
    ("ch5", "Hum baar baar, palak kyun jhapakte hain?",
     "हम बार बार, पलक क्यों झपकते हैं?"),
    ("blink", "Har baar palak jhapakne par, aankh par aansuon ki patli parat fail jaati hai.",
     "हर बार पलक झपकने पर, आँख पर आँसुओं की पतली परत फैल जाती है।"),
    ("blink", "Ye aansu aankh ko geela rakhte hain, aur dhool ko saaf karte hain.",
     "ये आँसू आँख को गीला रखते हैं, और धूल को साफ करते हैं।"),
    ("blink", "Hum lagbhag har 4 second mein, ek baar palak jhapakte hain!",
     "हम लगभग हर चार सेकंड में, एक बार पलक झपकते हैं!"),
    # ---- chapter 6: two eyes
    ("ch6", "Hamari do aankhein kyun hain? Ek se kaam nahi chalega?",
     "हमारी दो आँखें क्यों हैं? एक से काम नहीं चलेगा?"),
    ("two", "Dono aankhein, ek hi cheez ko thoda alag alag jagah se dekhti hain.",
     "दोनों आँखें, एक ही चीज को थोड़ा अलग अलग जगह से देखती हैं।"),
    ("two", "Dimaag dono tasveeron ko jodkar, samajh leta hai ki cheez kitni door hai!",
     "दिमाग दोनों तस्वीरों को जोड़कर, समझ लेता है कि चीज कितनी दूर है!"),
    ("task", "Ghar par karke dekho! Do pencil lo, aur ek aankh band karo.",
     "घर पर करके देखो! दो पेंसिल लो, और एक आँख बंद करो।"),
    ("task", "Dono pencil ki nok ko, aapas mein milaane ki koshish karo.",
     "दोनों पेंसिल की नोक को, आपस में मिलाने की कोशिश करो।"),
    ("task", "Mushkil hai na? Ab dono aankhein kholkar karo. Ekdam aasaan!",
     "मुश्किल है ना? अब दोनों आँखें खोलकर करो, एकदम आसान!"),
    # ---- chapter 7: animal eyes
    ("ch7", "Kya janwaron ki aankhein bhi, hamaare jaisi hoti hain?",
     "क्या जानवरों की आँखें भी, हमारे जैसी होती हैं?"),
    ("cat", "Billi ki pupil dekho! Tez roshni mein, ye ek patli si khadi lakeer ban jaati hai.",
     "बिल्ली की प्यूपिल देखो! तेज रोशनी में, ये एक पतली सी खड़ी लकीर बन जाती है।"),
    ("cat", "Andhere mein yahi pupil, khoob badi aur gol ho jaati hai!",
     "अंधेरे में यही प्यूपिल, खूब बड़ी और गोल हो जाती है!"),
    ("cat", "Isliye billi, kam roshni mein bhi achha dekh leti hai.",
     "इसलिए बिल्ली, कम रोशनी में भी अच्छा देख लेती है।"),
    ("cham", "Ye hai girgit! Iski dono aankhein, alag alag ghoom sakti hain.",
     "ये है गिरगिट! इसकी दोनों आँखें, अलग अलग घूम सकती हैं।"),
    ("cham", "Iski ek aankh upar dekh sakti hai, aur doosri neeche! Kamaal hai na?",
     "इसकी एक आँख ऊपर देख सकती है, और दूसरी नीचे! कमाल है ना?"),
    # ---- chapter 8: eye care
    ("ch8", "Apni anmol aankhon ka khayal kaise rakhein?",
     "अपनी अनमोल आँखों का खयाल कैसे रखें?"),
    ("safe", "Suraj ko kabhi bhi seedha mat dekho! Isse aankhon ko nuksaan ho sakta hai.",
     "सूरज को कभी भी सीधा मत देखो! इससे आँखों को नुकसान हो सकता है।"),
    ("safe", "Padhte samay, achhi roshni mein padho.",
     "पढ़ते समय, अच्छी रोशनी में पढ़ो।"),
    ("safe", "Screen dekhte hue, har 20 minute mein, 20 second tak door dekho.",
     "स्क्रीन देखते हुए, हर बीस मिनट में, बीस सेकंड तक दूर देखो।"),
    ("safe", "Palkein jhapkaate raho, aankhein khush rahengi!",
     "पलकें झपकाते रहो, आँखें खुश रहेंगी!"),
    # ---- quiz, recap, end
    ("quiz", "Quiz time! Batao, andhere mein pupil ka kya hota hai? Chhoti, ya badi?",
     "क्विज टाइम! बताओ, अंधेरे में प्यूपिल का क्या होता है? छोटी, या बड़ी?"),
    ("quiz", "Sahi jawab, badi! Taaki zyada roshni andar aa sake.",
     "सही जवाब, बड़ी! ताकि ज्यादा रोशनी अंदर आ सके।"),
    ("quiz2", "Agla sawaal! Retina par bani tasveer kaisi hoti hai? Seedhi, ya ulti?",
     "अगला सवाल! रेटिना पर बनी तस्वीर कैसी होती है? सीधी, या उल्टी?"),
    ("quiz2", "Sahi jawab, ulti! Dimaag use seedha kar deta hai.",
     "सही जवाब, उल्टी! दिमाग उसे सीधा कर देता है।"),
    ("quiz3", "Teesra sawaal! Rang pehchaanne ka kaam kaun karta hai? Rods, ya cones?",
     "तीसरा सवाल! रंग पहचानने का काम कौन करता है? रॉड्स, या कोन्स?"),
    ("quiz3", "Sahi jawab, cones! Laal, hare aur neele cones.",
     "सही जवाब, कोन्स! लाल, हरे, और नीले कोन्स।"),
    ("score", "Teeno jawab sahi? Shaabaash, tum toh aankhon ke expert ho!",
     "तीनों जवाब सही? शाबाश, तुम तो आँखों के एक्सपर्ट हो!"),
    ("recap", "Toh yaad rakho! Hum roshni se dekhte hain. Roshni cheezon se takraakar, aankh mein aati hai.",
     "तो याद रखो! हम रोशनी से देखते हैं, रोशनी चीजों से टकराकर आँख में आती है।"),
    ("recap", "Lens retina par ulti tasveer banaata hai, aur dimaag use seedha kar deta hai.",
     "लेंस रेटिना पर उल्टी तस्वीर बनाता है, और दिमाग उसे सीधा कर देता है।"),
    ("recap", "Cones se rang dikhte hain, aur palak jhapakne se aankh saaf rehti hai!",
     "कोन्स से रंग दिखते हैं, और पलक झपकने से आँख साफ रहती है!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"aankh", "aankhein", "aankhon", "quiz", "roshni", "suraj", "bulb", "kiran", "cornea", "parda", "iris",
             "rangeen", "pupil", "khidki", "chhoti", "badi", "andhere", "lens", "focus", "retina", "ulti", "seedha",
             "camera", "dimaag", "nas", "rods", "cones", "rang", "feeke", "feeka", "laal", "hara", "neela", "palak",
             "aansu", "aansuon", "geela", "4", "door", "pencil", "nok", "billi", "lakeer", "gol", "girgit", "20",
             "laakhon", "karodon", "like", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "iris": ("File:Iris (49597764638).jpg", "CC BY 2.0", "Cristian Ibarra Santillan"),
    "brown": ("File:A human male brown eye.jpg", "CC0", "Bobbyphotographer"),
    "brown2": ("File:Asian eyelashes.jpg", "CC BY 4.0", "Rapidreflex"),
    "blue": ("File:Left Blue Eye.jpg", "Public domain", "Psychonaught"),
    "wide": ("File:Widening of eye pupils.jpg", "CC BY 4.0", "Vulegenda"),
    "eyeI": ("File:Eye I.jpg", "CC BY 2.0", "Thomas Tolkien"),
    "green": ("File:Green (3239426963).jpg", "CC BY 2.0", "Serge Melki"),
    "bulb": ("File:Illuminated Incandescent Bulb.jpg", "CC0", "J. M. Pearson"),
    "apple": ("File:Honeycrisp-Apple.jpg", "CC0", "Evan-Amos"),
    "sun": ("File:The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819.jpg",
            "Public domain", "NASA/SDO (AIA)"),
    "obscura": ("File:Camera obscura Prague.jpg", "CC BY 3.0", "Gampe"),
    "lens": ("File:Lente imagem.JPG", "Public domain", "JulioNather"),
    "kite": ("File:Multicolored kite.jpg", "CC BY 4.0", "Hindustanilanguage"),
    "closed": ("File:Eye Eye (4222642572).jpg", "CC BY 2.0", "xlibber"),
    "lashes": ("File:Close-up of human eyelashes.jpg", "CC BY 2.0", "Ivan Radic"),
    "pencils": ("File:Minimal pencils on yellow (Unsplash).jpg", "CC0", "Joanna Kosinska"),
    "book": ("File:Close-up of the two pencils between two book pages.jpg", "CC BY 2.0", "Shixart1985"),
    "laptop": ("File:Laptop and lamp on table (Unsplash).jpg", "CC0", "Tatiana Lapina"),
    "fields": ("File:(1) Agriculture and rural farms of India.jpg", "CC BY 2.0", "Rajarshi MITRA"),
    "cat": ("File:Green cat eyes in macro (Unsplash) (cropped).jpg", "CC0", "Antonio Lapa"),
    "catd": ("File:Cat dilated pupils.JPG", "Public domain", "Andreibanc"),
    "cham": ("File:BennyTrapp Chamaeleo chamaeleon Samos Griechenland.jpg", "CC BY 3.0", "Benny Trapp"),
}
# Short pieces of videos, used as frames assets/eye/<key>_000.jpg ... (eye.js plays them; without them it shows a
# photo). Kept out of ASSETS because fetch_assets.py reads only photos. To remake them, download the file from
# Commons and run:  ffmpeg -i video -vf fps=15,scale=1280:-2 -q:v 4 -start_number 0 <key>_%03d.jpg
VIDEO_ASSETS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
# per-line seeds and speeds, chosen by faster-whisper checks of every line (others: seed 7, speed 1.05).
# Voice text avoids ':' (F5 voices it as a breathy 'h'); commas instead. Line 1 is the checked take of the same
# line in dinosaurs, the end line the checked take of earth_inside (copied, never regenerated).
F5_SEEDS = {7: 11, 29: 11, 34: 3}
F5_SPEEDS = {9: 0.9, 19: 0.9, 20: 0.9, 22: 0.9, 34: 0.9, 39: 0.9, 62: 0.9, 64: 0.9}
PAUSE = {[l[0] for l in LINES].index(q): 3.4 for q in ("quiz", "quiz2", "quiz3")}   # quiz: thinking time after the question
PAUSE.update({11: 0.8, 19: 0.6, 24: 0.9})   # time to see a reveal that lands on the last word (iris, lens, ulti)
GAP, SCENE_GAP = 0.26, 0.42           # a little more air between lines than longform.TIMING (kids 5-10)
HOLD = {"light": 0.3, "iris": 0.4, "dark": 0.5, "score": 0.5, "brain": 0.3, "cones": 0.4, "blink": 0.3, "two": 0.4, "task": 0.4, "cat": 0.3, "cham": 0.3, "safe": 0.3}   # time to see a graphic

YELLOW, SKY, ROSE, MINT, LILAC, ORANGE = "#FFD23F", "#6EC6FF", "#FF7A93", "#5EE6B0", "#B39DFF", "#FFA94D"
SCENES = {
    "hook": {"chapter": "Intro"},                                         # drawn in eye.js (S.hook)
    "title": {},                                                          # S.title: the eye close-up + title
    "ch1": {"tpl": "chapter", "num": 1, "title": "ROSHNI KA KHEL", "sub": "Hum dekhte kaise hain?",
            "photo": "bulb", "obj_fit": "photo", "z": 1.3, "cx": 0.5, "cy": 0.3, "col": YELLOW,
            "chapter": "Roshni se dekhna", "short": "Roshni"},
    "light": {},
    "myth": {},
    "ch2": {"tpl": "chapter", "num": 2, "title": "AANKH KE HISSE", "sub": "Cornea, iris, pupil aur lens",
            "photo": "iris", "obj_fit": "photo", "z": 1.4, "cx": 0.5, "cy": 0.45, "col": ORANGE,
            "chapter": "Aankh ke hisse", "short": "Aankh ke hisse"},
    "cornea": {},
    "iris": {},
    "pupil": {},
    "dark": {},
    "lens": {},
    "ch3": {"tpl": "chapter", "num": 3, "title": "ULTI TASVEER", "sub": "Retina aur dimaag ka kamaal",
            "photo": "obscura", "obj_fit": "photo", "z": 1.2, "cx": 0.6, "cy": 0.35, "col": SKY,
            "chapter": "Ulti tasveer ka raaz", "short": "Ulti tasveer"},
    "retina": {},
    "flip": {},
    "brain": {},
    "ch4": {"tpl": "chapter", "num": 4, "title": "RANG KAISE DIKHTE?", "sub": "Rods aur cones",
            "photo": "kite", "obj_fit": "photo", "z": 1.2, "cx": 0.5, "cy": 0.45, "col": ROSE,
            "chapter": "Rang: rods aur cones", "short": "Rods aur cones"},
    "rods": {},
    "cones": {},
    "ch5": {"tpl": "chapter", "num": 5, "title": "PALAK JHAPKO!", "sub": "Aansuon ka kamaal",
            "photo": "closed", "obj_fit": "photo", "z": 1.1, "cx": 0.5, "cy": 0.5, "col": MINT,
            "chapter": "Palak kyun jhapakte hain?", "short": "Palak"},
    "blink": {},
    "ch6": {"tpl": "chapter", "num": 6, "title": "DO AANKHEIN", "sub": "Kitni door, kitni paas?",
            "photo": "pencils", "obj_fit": "photo", "z": 1.2, "cx": 0.2, "cy": 0.3, "col": LILAC,
            "chapter": "Do aankhein kyun?", "short": "Do aankhein"},
    "two": {},
    "task": {},
    "ch7": {"tpl": "chapter", "num": 7, "title": "JANWARON KI AANKHEIN", "sub": "Billi aur girgit",
            "photo": "cat", "obj_fit": "photo", "z": 1.3, "cx": 0.55, "cy": 0.5, "col": MINT,
            "chapter": "Janwaron ki aankhein", "short": "Janwar"},
    "cat": {},
    "cham": {},
    "ch8": {"tpl": "chapter", "num": 8, "title": "AANKHON KA KHAYAL", "sub": "Chaar zaroori baatein",
            "photo": "book", "obj_fit": "photo", "z": 1.2, "cx": 0.5, "cy": 0.5, "col": YELLOW,
            "chapter": "Aankhon ka khayal", "short": "Khayal"},
    "safe": {},
    "quiz": {"tpl": "quiz", "q": "ANDHERE MEIN PUPIL KAISI HO JAATI HAI?",
             "options": ["CHHOTI", "BADI"], "answer": 1, "ask": "chhoti",
             "reveal": "line2", "count": 3, "bg_photo": "wide", "chapter": "Quiz time",
             "explain": {"text": "BADI PUPIL = ZYADA ROSHNI ANDAR", "at": "zyada"}},
    "quiz2": {"tpl": "quiz", "q": "RETINA PAR TASVEER KAISI BANTI HAI?",
              "options": ["SEEDHI", "ULTI"], "answer": 1, "ask": "seedhi",
              "reveal": "line2", "count": 3, "bg_photo": "obscura",
              "explain": {"text": "DIMAAG USE SEEDHA KAR DETA HAI", "at": "dimaag"}},
    "quiz3": {"tpl": "quiz", "q": "RANG KAUN PEHCHAANTA HAI?",
              "options": ["RODS", "CONES"], "answer": 1, "ask": "rods",
              "reveal": "line2", "count": 3, "bg_photo": "kite",
              "explain": {"text": "LAAL, HARE AUR NEELE CONES", "at": "laal"}},
    "score": {},
    "recap": {"tpl": "list", "title": "YAAD RAKHO!", "chapter": "Yaad rakho", "bg_photo": "iris", "col": YELLOW,
              "items": [{"text": "Roshni cheezon se takraakar aankh mein aati hai",
                         "at": "roshni", "col": YELLOW},
                        {"text": "Retina par ulti tasveer, dimaag use seedha kare",
                         "at": "line2", "col": SKY},
                        {"text": "Cones se rang, palak jhapakne se saaf aankh!", "at": "line3",
                         "col": ROSE}]},
    "end": {"tpl": "end", "at": "subscribe", "bg_photo": "iris"},        # S.end (eye.js) adds the LIKE tap
}


def music_hits(tl, kw):
    """Riser + soft boom under the two biggest reveals: the upside-down picture and the millions of colours."""
    return [kw(tl, "flip", "ulti"), kw(tl, "cones", "laakhon")]


def sfx(put, tl, kw, M):
    """a few sounds for the drawn scenes, and the like tap on the end card (the subscribe tap comes from the end
    template's own sound)"""
    put(M.click(0.3), kw(tl, "light", "roshni") - 0.15)                 # the light switch
    put(M.whoosh(0.14), kw(tl, "flip", "ulti") - 0.2)                   # the picture flips
    put(M.whoosh(0.12), kw(tl, "brain", "seedha") - 0.2)                # the brain flips it back
    put(M.pop(0.12), kw(tl, "cones", "laal"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "cones", "hara"))
    put(M.pop(0.12), kw(tl, "cones", "neela"), pan=0.3)
    put(M.whoosh(0.1), kw(tl, "blink", "palak") - 0.1)                  # the eyelid wipe
    t = kw(tl, "end", "like")
    put(M.pop(0.15), t - 0.2)
    put(M.click(0.4), t + 0.45)
