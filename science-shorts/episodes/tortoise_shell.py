"""Short: "Kachhua apne khol mein kyun chhup jaata hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- When scared, a tortoise pulls its head and legs into its shell to stay safe from predators.
  San Diego Zoo Wildlife Alliance, "One Shell of a Reptile" (Karyl Carmignani, 8 Jul 2019): the shell is "a built-in
  panic room that the animal can retreat into at the first sign of danger".
  Washington State University, Ask Dr. Universe, "How do turtles get their shells?" (23 Jul 2025): "Some turtles can
  pull their head and legs into their shells."
  Ask Dr. Universe, "Why can't sea turtles pull back into their shell?" (19 Jul 2019): "the ability to retract their
  head offers them protection from more speedy predators".
- Twist: a tortoise can never come out of its shell, because the shell is joined to its backbone and ribs.
  San Diego Zoo Wildlife Alliance (above): "The spine and ribs are fused to the top shell, called a carapace."
  Ask Dr. Universe (23 Jul 2025): "The shell is the turtle's backbone and rib cage ..." and leaving the shell "could
  never happen in real life".
- The shell grows with the tortoise. Ask Dr. Universe (23 Jul 2025): "As the turtle grows, its shell grows along
  with it".
- The Indian star tortoise (Geochelone elegans) has star-like patterns on its shell and is protected by law in India
  (Wildlife (Protection) Act, 1972); international trade is banned since it was put in CITES Appendix I at CoP18 in
  2019. IUCN SSC Tortoise and Freshwater Turtle Specialist Group, Chelonian Research Monographs No. 5, species
  account "Geochelone elegans" (D'Cruze et al., 2018); CITES CoP18 decisions (2019). So the line says: do not bring
  one home.
- Safety: watch tortoises at a zoo with a grown-up; never pick one up, tap its shell or turn it over. No numbers are
  used in this Short.

PHOTOS: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS and in
tortoise_shell_credits.txt. None of them is used in an earlier Short. No tortoise on its back, no attacks, no pets in
small tanks.
"""
TITLE = "Kachhua apne khol mein kyun chhup jaata hai?"
OUT_NAME = "kachhua_khol_mein_kyun_chhup_jaata_hai.mp4"
SLUG = "tortoise_shell"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Kachhua apne khol mein kyun chhup jaata hai?",
     "कछुआ अपने खोल में क्यों छुप जाता है?"),
    ("tease", "Khol hai uska kila! End mein quiz bhi hai!",
     "खोल है उसका किला! एंड में क्विज भी है!"),
    ("star", "Bharat ka star kachhua, peeth par taaron jaisa design!",
     "भारत का स्टार कछुआ, पीठ पर तारों जैसा डिजाइन!"),
    ("scared", "Darr lagne par kachhua sir aur pair andar kheench leta hai!",
     "डर लगने पर कछुआ सिर और पैर अंदर खींच लेता है!"),
    ("safe", "Sakht khol mein woh kaatne wale jaanwaron se bacha rehta hai!",
     "सख्त खोल में वह काटने वाले जानवरों से बचा रहता है!"),
    ("twist", "Kya aap jaante ho? Kachhua kabhi apne khol se bahar nahi nikal sakta!",
     "क्या आप जानते हो? कछुआ कभी अपने खोल से बाहर नहीं निकल सकता!"),
    ("bones", "Khol uski reedh ki haddi aur pasliyon se juda hota hai!",
     "खोल उसकी रीढ़ की हड्डी और पसलियों से जुड़ा होता है!"),
    ("grow", "Kachhua bada hota hai, toh khol bhi saath mein badhta hai!",
     "कछुआ बड़ा होता है, तो खोल भी साथ में बढ़ता है!"),
    ("law", "Star kachhua kanoon se surakshit hai, use ghar mat laao!",
     "स्टार कछुआ कानून से सुरक्षित है, उसे घर मत लाओ!"),
    ("home", "Zoo mein dekho! Badon ke saath, kachhue ko chalte aur sir bahar nikaalte dekho!",
     "जू में देखो! बड़ों के साथ, कछुए को चलते और सिर बाहर निकालते देखो!"),
    ("rules", "Kachhue ko uthana, thapthapana, ya ulta karna mana hai!",
     "कछुए को उठाना, थपथपाना, या उल्टा करना मना है!"),
    ("quiz", "Quiz time! Kachhua khol mein kyun chhupta hai, bachaav ke liye, ya sone ke liye?",
     "क्विज टाइम! कछुआ खोल में क्यों छुपता है, बचाव के लिए, या सोने के लिए?"),
    ("answer", "Bilkul sahi! Kachhua bachaav ke liye khol mein chhupta hai! Shaabaash!",
     "बिल्कुल सही! कछुआ बचाव के लिए खोल में छुपता है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'andar', 'bacha', 'bachaav', 'bada', 'badhta', 'bahar', 'bharat', 'bilkul', 'chalte', 'chhup', 'chhupta', 'darr', 'design', 'ghar', 'haddi', 'jaanwaron', 'jaisa', 'juda', 'kaatne', 'kachhua', 'kachhue', 'kanoon', 'karna', 'kheench', 'khol', 'kila', 'laao', 'lagne', 'leta', 'liye', 'mana', 'nahi', 'nikaalte', 'nikal', 'pair', 'pasliyon', 'peeth', 'quiz', 'reedh', 'rehta', 'sahi', 'sakht', 'sakta', 'shaabaash', 'sone', 'star', 'surakshit', 'taaron', 'thapthapana', 'ulta', 'uthana', 'wale'}
ASSETS = {
    "hero": ("File:Geochelone elegans 430251002.jpg", "CC BY 4.0", "Siva Naturewild"),
    "walk": ("File:IndianStarTortoise.jpg", "CC0", "Deepugn"),
    "stars": ("File:Indian star tortoise - Geochelone elegans (23350637454).jpg", "CC BY 2.0", "Dhruvaraj S from India"),
    "hidehead": ("File:Tortoise 01.JPG", "CC BY 3.0", "Ajaykuyiloor"),
    "sandy": ("File:Geochelone elegans (Indian star tortoise) (15536373660).jpg", "CC BY 2.0", "James St. John"),
    "baby": ("File:Tortise with baby.JPG", "Public domain", "Nikhil0000711"),
    "temple": ("File:Indian star tartoise at Boorugadda temple.jpg", "CC BY 4.0", "Bathula Ganesh Goud"),
    "zoo": ("File:Geochelone elegans - Willowbank Wildlife Reserve - Christchurch, NZ - DSC01599.jpg", "CC0", "Daderot"),
    "zoo2": ("File:Indian Star Tortoises.JPG", "CC BY 3.0", "Jacob.jose"),
    "skel": ("File:印度星龜骨架標本.jpg", "CC0", "氏子"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {10: 3, 11: 11}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {}   # per-line speeds
HOLD = {'hook': 0.1, 'tease': 0.1, 'star': 0.1, 'scared': 0.1, 'safe': 0.1, 'twist': 0.1, 'bones': 0.1, 'grow': 0.1, 'law': 0.1, 'home': 0.1, 'rules': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "scared", "andar"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "kila") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "star", "bharat"))
    put(M.ding(0.12), kw(tl, "star", "taaron"))
    put(M.pop(), kw(tl, "scared", "darr"))
    put(M.pop(0.12), kw(tl, "scared", "sir"))
    put(M.whoosh(0.14), kw(tl, "scared", "andar"))
    put(M.pop(), kw(tl, "safe", "sakht"))
    put(M.pop(0.12), kw(tl, "safe", "kaatne"))
    put(M.ding(0.12), kw(tl, "safe", "bacha"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.boom(0.14), kw(tl, "twist", "nahi"))
    put(M.pop(), kw(tl, "bones", "reedh"))
    put(M.pop(0.12), kw(tl, "bones", "pasliyon"))
    put(M.ding(0.12), kw(tl, "bones", "juda"))
    put(M.pop(), kw(tl, "grow", "bada"))
    put(M.ding(0.12), kw(tl, "grow", "badhta"))
    put(M.pop(), kw(tl, "law", "kanoon"))
    put(M.ding(0.12), kw(tl, "law", "surakshit"))
    put(M.boom(0.12), kw(tl, "law", "mat"))
    put(M.pop(), kw(tl, "home", "zoo"))
    put(M.pop(0.12), kw(tl, "home", "badon"))
    put(M.ding(0.12), kw(tl, "home", "nikaalte"))
    put(M.pop(0.12), kw(tl, "rules", "uthana"))
    put(M.pop(0.12), kw(tl, "rules", "thapthapana"))
    put(M.pop(0.12), kw(tl, "rules", "ulta"))
    put(M.boom(0.12), kw(tl, "rules", "mana"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "bachaav"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "sone"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
