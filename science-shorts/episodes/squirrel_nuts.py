"""Short: "Gilahri khaana zameen mein kyun gaadti hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- Many tree squirrels of cold countries (grey, fox and red squirrels) store nuts and seeds for the winter; grey and fox
  squirrels do not hibernate and depend on these stores when food is hard to find. National Wildlife Federation,
  National Wildlife magazine, Les Line, "When Nature Goes Nuts" (1 October 1999); University of Illinois Extension,
  "Oaks, Acorns and Squirrels" (26 September 2014): squirrels collect and hide acorns in anticipation of winter.
- They bury them one at a time in many small, scattered spots ("scatter hoarding"), not all in one place.
  NWF, "When Nature Goes Nuts" (thousands of acorns buried one at a time); Penn State Center for Private Forests,
  "Go Nuts for Acorns!" (23 October 2023): grey squirrels are scatter-hoarders, making many small hoards.
- They find many of them again using memory and smell. NWF (above): squirrels rely on memory and on the nuts' odour;
  Berkeley News, "Fox squirrels use 'chunking' to organize their favorite nuts" (12 September 2017; Delgado and Jacobs,
  Royal Society Open Science): fox squirrels bury thousands of nuts a year in many places and organise them to remember.
- When someone is watching, grey squirrels sometimes dig a hole and cover it without leaving the nut (pretend
  burying). National Wildlife Federation, "Baffling the Bandits" (1 October 2008), on the study by Michael Steele
  (Wilkes University) and colleagues (Animal Behaviour, 2008). University source: University of Richmond, UR Now,
  "Secretive squirrels and cold-blooded turtles: A guide to UR critters" (21 June 2021), biology professor Peter
  Smallwood: squirrels "will pretend to bury an acorn in one spot but really leave the hole empty", which "often
  happens when other squirrels are in the area".
- Twist: seeds a squirrel forgets can sprout into new trees; this way squirrels help plant forests.
  Penn State (above): an animal that forgets where it buried food "may have inadvertently planted an oak tree";
  NWF, "When Nature Goes Nuts": oak seedlings sprout from forgotten caches.
- Our striped squirrel (the Indian palm squirrel, Funambulus palmarum) mostly eats fruits and seeds (also buds, shoots
  and nectar). Handbook of the Mammals of the World, vol. 6 (via Plazi treatment bank); Journal of the Bombay Natural
  History Society, 1995, note on the food of the three-striped palm squirrel. The video does NOT say that it buries
  nuts.
- Home activity: in a park, with a grown-up, watch a squirrel from far away; do not touch it or chase it.
- The map of many little hiding spots (with trees growing from forgotten spots), the "nose" smell waves, the falling
  snowflakes drawn over two autumn photos and the acorn icons are DIAGRAMS / drawings, not photos. No predators are shown.

Photos and clips: Wikimedia Commons (public domain, CC0, CC BY 2.0 / 3.0 / 4.0), each licence checked; full credits in
episodes/squirrel_nuts_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Gilahri khaana zameen mein kyun gaadti hai?"
OUT_NAME = "gilahri_khaana_zameen_mein_kyun_gaadti_hai.mp4"
SLUG = "squirrel_nuts"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Gilahri khaana zameen mein kyun gaadti hai?",
     "गिलहरी खाना जमीन में क्यों गाड़ती है?"),
    ("tease", "Iska jawaab sardi mein chhupa hai! End mein quiz bhi hai!",
     "इसका जवाब सर्दी में छुपा है! एंड में क्विज भी है!"),
    ("winter", "Thande deshon ki bahut si gilahriyan sardi ke liye khaana bachaati hain!",
     "ठंडे देशों की बहुत सी गिलहरियां सर्दी के लिए खाना बचाती हैं!"),
    ("bury", "Woh nuts aur beej mitti mein gaad deti hain, jaise khazana!",
     "वो नट्स और बीज मिट्टी में गाड़ देती हैं, जैसे खजाना!"),
    ("scatter", "Sab ek jagah nahi! Alag alag bahut si jagahon par, ek ek karke!",
     "सब एक जगह नहीं! अलग अलग बहुत सी जगहों पर, एक एक करके!"),
    ("find", "Baad mein yaad aur soongh kar woh khaana dhoondh leti hain!",
     "बाद में याद और सूंघ कर वो खाना ढूंढ लेती हैं!"),
    ("fake", "Koi dekh raha ho, toh grey gilahri kabhi kabhi gaadne ka naatak karti hai!",
     "कोई देख रहा हो, तो ग्रे गिलहरी कभी कभी गाड़ने का नाटक करती है!"),
    ("twist", "Kya aap jaante ho? Jo beej gilahri bhool jaati hai, woh ek din naya ped ban sakta hai!",
     "क्या आप जानते हो? जो बीज गिलहरी भूल जाती है, वो एक दिन नया पेड़ बन सकता है!"),
    ("forest", "Aise gilahriyan jungle ugaane mein madad karti hain!",
     "ऐसे गिलहरियां जंगल उगाने में मदद करती हैं!"),
    ("india", "Hamari dhaariyon waali gilahri zyaadatar phal aur beej khaati hai!",
     "हमारी धारियों वाली गिलहरी ज्यादातर फल और बीज खाती है!"),
    ("home", "Park mein badon ke saath door se dekho, chhoona ya peeche bhaagna nahi!",
     "पार्क में बड़ों के साथ दूर से देखो, छूना या पीछे भागना नहीं!"),
    ("quiz", "Quiz time! Gilahri apna khaana kahan chhupaati hai?",
     "क्विज टाइम! गिलहरी अपना खाना कहां छुपाती है?"),
    ("answer", "Bilkul sahi, mitti mein, zameen ke andar! Shaabaash!",
     "बिल्कुल सही, मिट्टी में, जमीन के अंदर! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"gilahri", "gilahriyan", "khaana", "zameen", "kyun", "gaadti", "jawaab", "sardi", "quiz", "thande",
             "deshon", "bachaati", "nuts", "beej", "mitti", "gaad", "khazana", "ek", "jagah", "nahi", "alag",
             "jagahon", "yaad", "soongh", "dhoondh", "dekh", "grey", "naatak", "bhool", "naya", "ped", "jungle",
             "ugaane", "madad", "dhaariyon", "phal", "badon", "door", "chhoona", "bhaagna", "kahan", "chhupaati",
             "bilkul", "sahi", "andar", "shaabaash"}
ASSETS = {
    "q_fall": ("File:Fall Squirrel.jpg", "CC BY 4.0", "Mfoelkl3"),
    "q_makeoff": ("File:Making off (8032317835).jpg", "CC BY 2.0", "Peter Trimming"),
    "q_red": ("File:Red Squirrel 9-2025.jpg", "CC BY 4.0", "cazalegg"),
    "q_bury": ("File:Burying a nut (10458497135).jpg", "CC BY 2.0", "Peter Trimming"),
    "q_graybury": ("File:Gray Squirrel 4308 (5509751943).jpg", "CC BY 2.0", "Robert Taylor"),
    "q_watch": ("File:Someone's Been Burying Nuts (10474255833).jpg", "CC BY 2.0", "Peter Trimming"),
    "q_sapling": ("File:Oak sapling.jpg", "CC0", "Thadguidry"),
    "q_npsacorn": ("File:Acorns are plentiful in the autumn in the forest at Fort Raleigh National Historic Site. (5db1d10f-1dd8-b71c-0785-a9f0d86bdbe3).jpg",
                   "Public domain", "U.S. National Park Service"),
    "q_palm1": ("File:An Indian Palm Squirrel nibbling a fruit (48444694771).jpg", "CC BY 2.0", "Hari K Patibanda"),
    "q_palm2": ("File:A squirrel on a banana flower (20186147790).jpg", "CC BY 2.0", "Rison Thumboor"),
    "q_rocky": ("File:Rocky loves his acorns (54030915774).jpg", "CC0", "Mustang Joe"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 5: 11, 6: 11, 9: 3}   # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "winter": 0.25, "bury": 0.3, "scatter": 0.3, "find": 0.25, "fake": 0.3,
        "twist": 0.3, "forest": 0.25, "india": 0.25, "home": 0.25, "quiz": 1.4, "answer": 0.25}


def music_hits(tl, kw):
    return [kw(tl, "bury", "khazana"), kw(tl, "twist", "naya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "jawaab") - 0.3)
    put(M.pop(), kw(tl, "tease", "sardi"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.12), kw(tl, "winter", "thande"))
    put(M.pop(), kw(tl, "winter", "bachaati"))
    put(M.pop(0.14), kw(tl, "bury", "gaad"))
    put(M.ding(0.14), kw(tl, "bury", "khazana"))
    put(M.boom(0.14), kw(tl, "scatter", "nahi"))
    for i in range(4):                                               # the hiding spots pop up one by one
        put(M.pop(0.1), kw(tl, "scatter", "alag") + i * 0.3, pan=-0.4 + 0.27 * i)
    put(M.pop(), kw(tl, "find", "yaad"))
    put(M.whoosh(0.1), kw(tl, "find", "soongh"))
    put(M.ding(0.12), kw(tl, "find", "dhoondh"))
    put(M.pop(), kw(tl, "fake", "dekh"))
    put(M.whoosh(0.1), kw(tl, "fake", "naatak"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.12), kw(tl, "twist", "bhool"))
    put(M.ding(0.14), kw(tl, "twist", "naya"))
    put(M.pop(), kw(tl, "forest", "jungle"))
    put(M.pop(), kw(tl, "india", "dhaariyon"))
    put(M.pop(0.12), kw(tl, "india", "phal"))
    put(M.pop(), kw(tl, "home", "park"))
    put(M.boom(0.14), kw(tl, "home", "nahi"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(3):
        put(M.pop(0.12), kw(tl, "quiz", "kahan") + 0.2 + i * 0.18, pan=-0.3 + 0.3 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
