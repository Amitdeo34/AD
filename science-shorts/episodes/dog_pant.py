"""Short: "Kutta jeebh nikaal kar kyun haanfta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- Dogs don't sweat all over the body like people do; panting is their main way to cool down.
  Cornell University College of Veterinary Medicine, Riney Canine Health Center, "Summer heat safety tips for dogs"
  ("Dogs only have sweat glands on their paws ... their primary method of dissipating heat ... is through panting").
  Washington State University, Ask Dr. Universe, "Why do dogs have pads on their feet?" (4 Sep 2025):
  "Dogs don't sweat like you do" and "they mostly stay cool by panting".
- Panting = fast breathing with the mouth open and tongue out; air moves fast over the wet tongue and mouth, the
  water evaporates and takes heat with it. Christopher S. Baird, West Texas A&M University, "Why don't dogs sweat?"
  (9 Oct 2013): "The primary cooling mechanism for dogs is panting. By breathing air quickly over the wet surfaces
  of the inner mouth and lungs ..." and "When the water evaporates, it takes energy with it".
  Tufts University Cummings School of Veterinary Medicine, "Keeping Pets Cool in the Summer" (22 Jun 2023):
  "panting to evaporate heat is crucial".
- Dogs pant after exercise and play: Texas A&M College of Veterinary Medicine, Pet Talk, "Do You Have a Cool Pet?"
  (29 Sep 2011): "After exercise, your dog's temperature will rise. To cool itself, it will pant".
- Twist: a dog's sweat glands are mostly in its paw pads. Tufts (above): "dogs and cats only have sweat glands on
  their paw pads"; Texas A&M (above): "they only really sweat on their paw pads"; Cornell (above). WSU (above) also
  names the nose, so the line says "zyadatar" (mostly).
- Fresh water and shade: Cornell (above): "Provide access to shady areas" and bring water; Tufts (above): "always a
  source of water"; Texas A&M (above): plenty of clean water.
- Safety: watch a pet dog only with a grown-up, stay away from unknown and street dogs, never put a hand near a
  dog's mouth. No numbers are used in this Short.

PHOTOS / CLIP: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS / CLIPS and in
dog_pant_credits.txt. None of them is used in an earlier Short (sweat_cool and dog_nose photos are not reused).
"""
TITLE = "Kutta jeebh nikaal kar kyun haanfta hai?"
OUT_NAME = "kutta_jeebh_nikaal_kar_kyun_haanfta_hai.mp4"
SLUG = "dog_pant"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Kutta jeebh nikaal kar kyun haanfta hai?",
     "कुत्ता जीभ निकाल कर क्यों हांफता है?"),
    ("tease", "Haanfna hai kutte ka AC! End mein quiz bhi hai!",
     "हांफना है कुत्ते का एसी! एंड में क्विज भी है!"),
    ("nosweat", "Kutte ko hamari tarah poore sharir par pasina nahi aata!",
     "कुत्ते को हमारी तरह पूरे शरीर पर पसीना नहीं आता!"),
    ("pant", "Isliye woh muh khol kar, jeebh nikaal kar, tez tez saans leta hai!",
     "इसलिए वह मुंह खोल कर, जीभ निकाल कर, तेज तेज सांस लेता है!"),
    ("air", "Geeli jeebh ke upar se hawa tezi se aati jaati hai!",
     "गीली जीभ के ऊपर से हवा तेजी से आती जाती है!"),
    ("evap", "Geelapan sookh kar udta hai, aur saath mein garmi le jaata hai!",
     "गीलापन सूख कर उड़ता है, और साथ में गर्मी ले जाता है!"),
    ("play", "Khelne aur daudne ke baad bhi kutta khoob haanfta hai!",
     "खेलने और दौड़ने के बाद भी कुत्ता खूब हांफता है!"),
    ("twist", "Kya aap jaante ho? Kutte ke pasine ki granthiyan zyadatar panjon ke gaddon mein hoti hain!",
     "क्या आप जानते हो? कुत्ते के पसीने की ग्रंथियां ज्यादातर पंजों के गद्दों में होती हैं!"),
    ("home", "Ghar par dekho! Badon ke saath, khelkar haanfte kutte ko dekho, aur chhaaon mein paani rakho!",
     "घर पर देखो! बड़ों के साथ, खेलकर हांफते कुत्ते को देखो, और छांव में पानी रखो!"),
    ("safe", "Anjaan kutton se door raho, kutte ke muh ke paas haath mat lao!",
     "अनजान कुत्तों से दूर रहो, कुत्ते के मुंह के पास हाथ मत लाओ!"),
    ("quiz", "Quiz time! Kutta haanfkar kya karta hai, thanda hota hai, ya khaana pachaata hai?",
     "क्विज टाइम! कुत्ता हांफकर क्या करता है, ठंडा होता है, या खाना पचाता है?"),
    ("answer", "Bilkul sahi! Haanfkar kutta thanda hota hai! Shaabaash!",
     "बिल्कुल सही! हांफकर कुत्ता ठंडा होता है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'aata', 'aati', 'anjaan', 'baad', 'bilkul', 'chhaaon', 'daudne', 'door', 'gaddon', 'garmi', 'geelapan', 'geeli', 'ghar', 'granthiyan', 'haanfkar', 'haanfna', 'haanfta', 'haanfte', 'haath', 'hamari', 'hawa', 'jeebh', 'khaana', 'khelkar', 'khelne', 'khol', 'khoob', 'kutta', 'kutton', 'leta', 'nahi', 'nikaal', 'paani', 'paas', 'pachaata', 'panjon', 'pasina', 'pasine', 'poore', 'quiz', 'raho', 'rakho', 'saans', 'sahi', 'shaabaash', 'sharir', 'sookh', 'tarah', 'tezi', 'thanda', 'udta', 'upar', 'zyadatar'}
ASSETS = {
    "pant3": ("File:Panting-dog-No.3.jpg", "CC0", "Raffael Herrmann"),
    "keefer": ("File:Training humans to master their rescue dogs Department of Homeland Security trains at Camp "
               "Atterbury DVIDS265020.jpg", "Public domain", "Sgt. John Crosby"),
    "beagle": ("File:Beagle in Viroinval (DSC04556).jpg", "CC BY 4.0", "Trougnouf (Benoit Brummer)"),
    "tongue": ("File:Dog tongue - closeup (2208313008).jpg", "CC BY 2.0", "raphaelstrada"),
    "hippy": ("File:Hippy relaxing on the sand.jpg", "CC0", "Joselodos"),
    "pawf": ("File:Ballen der Vorderpfote eines Hundes (Yorkshire Terrier).jpg", "CC0", "Sciencia58"),
    "poodle": ("File:White dogs 2026-10-15 Philippines 02.jpg", "CC BY 4.0", "P1898"),
    "askal": ("File:209Askal drinking water in Bulacan and Sitting cats 05.jpg", "CC0", "Judgefloro"),
    "goldt": ("File:Golden Retriever with tongue out.jpg", "CC BY 2.0", "David Locke"),
    "star": ("File:Star the Dog.jpg", "CC BY 3.0", "Lkmatlak"),
}
CLIPS = {
    "Africanis Dogs Resting In Grass.ogv": ("CC0", "Umngeni"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 11, 1: 3, 3: 11, 5: 11}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {}   # per-line speeds
HOLD = {'hook': 0.1, 'tease': 0.1, 'nosweat': 0.1, 'pant': 0.1, 'air': 0.1, 'evap': 0.1, 'play': 0.1, 'twist': 0.1, 'home': 0.1, 'safe': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "evap", "garmi"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "ac") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "nosweat", "hamari"))
    put(M.pop(0.12), kw(tl, "nosweat", "poore"))
    put(M.ding(0.12), kw(tl, "nosweat", "nahi"))
    put(M.pop(), kw(tl, "pant", "muh"))
    put(M.pop(0.12), kw(tl, "pant", "jeebh"))
    put(M.whoosh(0.12), kw(tl, "pant", "tez"))
    put(M.pop(), kw(tl, "air", "geeli"))
    put(M.whoosh(0.14), kw(tl, "air", "aati"))
    put(M.whoosh(0.12), kw(tl, "air", "jaati"))
    put(M.whoosh(0.14), kw(tl, "evap", "udta"))
    put(M.ding(0.12), kw(tl, "evap", "garmi"))
    put(M.pop(), kw(tl, "play", "khelne"))
    put(M.pop(0.12), kw(tl, "play", "daudne"))
    put(M.ding(0.12), kw(tl, "play", "khoob"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.ding(0.14), kw(tl, "twist", "panjon"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.pop(0.12), kw(tl, "home", "khelkar"))
    put(M.ding(0.12), kw(tl, "home", "chhaaon"))
    put(M.boom(0.12), kw(tl, "safe", "door"))
    put(M.pop(0.12), kw(tl, "safe", "haath"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "thanda"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "khaana"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
