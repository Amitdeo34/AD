"""Short: "Patte peele kyun ho jaate hain?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
Facts used (checked against reliable sources):
- Chlorophyll gives leaves their green colour and uses sunlight to make the tree's food. SUNY College of
  Environmental Science and Forestry (SUNY ESF), "Why Leaves Change Color": "chlorophyll, which gives the leaf its
  green color" "absorbs from sunlight the energy that is used in transforming carbon dioxide and water to
  carbohydrates". US National Park Service (NPS), "Why Do Leaves Change Colors in the Fall?": chlorophyll gives
  leaves their green colour and turns sunlight into food.
- When the days get shorter and cooler, the tree stops making chlorophyll and the green breaks down. SUNY ESF:
  "because of changes in the length of daylight and changes in temperature, the leaves stop their food-making
  process"; "The chlorophyll breaks down, the green color disappears", and the yellow and orange colours show. NPS:
  less daylight and lower temperatures make the tree stop making chlorophyll. NOAA, "Cool autumn weather reveals
  nature's true hues": shorter days slow chlorophyll production and the green fades, showing the carotenoids.
- Twist: the yellow is already in the leaf, hidden by the green. SUNY ESF: the yellow and orange colours: "Most of
  the year these colors are masked by great amounts of green coloring." Clemson Cooperative Extension, Home &
  Garden Information Center (HGIC 1029, "Fall Color"): the yellows are already there, only masked by the green.
- Some trees make new red colours. SUNY ESF: some trees form additional colours "through the development of red
  anthocyanin pigments" in the autumn; NOAA: anthocyanins (reds) are made in the autumn in some trees.
- The leaf falls: SUNY ESF: "a special layer of cells develops and gradually severs the tissues that support the
  leaf", and "the tree seals the cut". Clemson HGIC: an abscission layer forms where the leaf stalk (petiole) joins
  the twig. The voice says "ped dandi ke paas ek parat banata hai, aur patta gir jaata hai".
- India (description only, not in the voice): many Indian trees, such as teak and sal, drop their leaves in the dry
  season. FAO, country forestry brief for India: moist teak forest has a leafless period in the dry season and dry
  sal forest stays leafless for several weeks. J. S. Singh and C. P. Kushwaha (2006), Annals of Botany (on PMC),
  on tropical deciduous forest in India: early dry-season leaf fall and new leaves after the first rains.
- Home activity (with a grown-up): in a park, pick up only leaves that have already fallen; never pluck leaves,
  never put a leaf in the mouth, do not touch unknown plants, wash hands afterwards; line up green, yellow and brown
  leaves.
- Not claimed: exact numbers or dates; that every tree turns yellow.
Visuals: real photos (a quaking aspen in autumn, a birch with one yellow branch, a wet green peepal leaf, light
through a bo (peepal) leaf, a garden in Kashmir in autumn, fallen maple leaves,
fallen zelkova leaves, a yellow birch leaf, a dry brown leaf) with clean drawn graphics: a DIAGRAM of a leaf with
green dots fading and yellow dots showing, a DIAGRAM of the green layer lifting off the yellow, a DIAGRAM of the
sealing layer at the leaf stalk and the leaf falling, a day-length drawing, small no-plucking / no-mouth /
hand-washing drawings (no faces), labels, ticks, crosses and quiz cards. No tree climbing, no cutting.
Photos: Wikimedia Commons (public domain / CC0, CC BY 2.0, CC BY 3.0, CC BY 4.0), each licence checked on its file
page; full credits in episodes/leaves_yellow_credits.txt.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""
TITLE = "Patte peele kyun ho jaate hain?"
OUT_NAME = "patte_peele_kyun_ho_jaate_hain.mp4"
SLUG = "leaves_yellow"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Patte peele kyun ho jaate hain?",
     "पत्ते पीले क्यों हो जाते हैं?"),
    ("tease", "Raaz patte mein chhupa hai! End mein quiz bhi hai!",
     "राज पत्ते में छुपा है! एंड में क्विज भी है!"),
    ("green", "Patton mein hara chlorophyll hota hai, jo dhoop se ped ka khaana banata hai!",
     "पत्तों में हरा क्लोरोफिल होता है, जो धूप से पेड़ का खाना बनाता है!"),
    ("change", "Din chhote aur thande hone par, ped chlorophyll banana band kar deta hai!",
     "दिन छोटे और ठंडे होने पर, पेड़ क्लोरोफिल बनाना बंद कर देता है!"),
    ("fade", "Hara rang toot jaata hai, aur peela rang dikhne lagta hai!",
     "हरा रंग टूट जाता है, और पीला रंग दिखने लगता है!"),
    ("twist", "Kya aap jaante ho? Peela rang patte mein pehle se chhupa hota hai, hara rang use dhak deta hai!",
     "क्या आप जानते हो? पीला रंग पत्ते में पहले से छुपा होता है, हरा रंग उसे ढक देता है!"),
    ("red", "Kuch ped naya laal rang bhi banate hain!",
     "कुछ पेड़ नया लाल रंग भी बनाते हैं!"),
    ("fall", "Phir ped dandi ke paas ek parat banata hai, aur patta gir jaata hai!",
     "फिर पेड़ डंडी के पास एक परत बनाता है, और पत्ता गिर जाता है!"),
    ("home", "Ghar par dekho! Badon ke saath park mein gire patte chuno, hare, peele, bhoore ki line banao!",
     "घर पर देखो! बड़ों के साथ पार्क में गिरे पत्ते चुनो, हरे, पीले, भूरे की लाइन बनाओ!"),
    ("safe", "Patte todna nahi, munh mein daalna nahi, phir haath dhona!",
     "पत्ते तोड़ना नहीं, मुंह में डालना नहीं, फिर हाथ धोना!"),
    ("quiz", "Quiz time! Patte ko hara rang kaun deta hai, chlorophyll ya paani?",
     "क्विज टाइम! पत्ते को हरा रंग कौन देता है, क्लोरोफिल या पानी?"),
    ("answer", "Bilkul sahi! Chlorophyll! Shaabaash!",
     "बिल्कुल सही! क्लोरोफिल! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"patte", "peele", "kyun", "raaz", "chhupa", "quiz", "hara", "chlorophyll", "dhoop", "khaana", "chhote",
             "thande", "band", "toot", "peela", "dikhne", "pehle", "dhak", "laal", "naya", "dandi", "parat", "gir",
             "badon", "gire", "chuno", "hare", "bhoore", "line", "todna", "nahi", "munh", "haath", "dhona",
             "paani", "bilkul", "sahi", "shaabaash"}
ASSETS = {
    "aspen": ("File:Aspen-PopulusTremuloides-2001-09-27.jpg", "Public domain", "Fairsing"),
    "halfleaf": ("File:Autumn 2015 (127915573).jpeg", "CC0", "A L E S S I O"),
    "birch": ("File:Birch with one yellow branch (6130395252).jpg", "CC BY 2.0", "Superior National Forest"),
    "peepal": ("File:Ficus religiosa 002.jpg", "CC BY 3.0", "Amada44"),
    "boleaf": ("File:Bo Leaf (5156257428).jpg", "CC BY 2.0", "Brisbane City Council"),
    "mughal": ("File:Mughal Garden during autumn.jpg", "CC BY 4.0", "Firdousparray546"),
    "quebec": ("File:Autumn leaves on the ground in Quebec City.jpg", "CC0", "Wilfredo Rodríguez (Wilfredor)"),
    "zelkova": ("File:Autumn Leaf 08Nov17.jpg", "Public domain", "Masaki Ikeda"),
    "yleaf": ("File:Yellow leaf of birch.jpg", "CC BY 3.0", "jansku136"),
    "dleaf": ("File:A Lone Dead Leaf on a Brick Sidewalk (44406882635).jpg", "CC BY 2.0", "John Brighenti"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 9: 3, 11: 3}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "green": 0.15, "change": 0.15, "fade": 0.15, "twist": 0.15, "red": 0.15,
        "fall": 0.15, "home": 0.1, "safe": 0.1, "quiz": 1.25, "answer": 0.15}


def music_hits(tl, kw):
    return [kw(tl, "fade", "peela"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.whoosh(0.16), kw(tl, "hook", "peele") - 0.15)              # green -> yellow wipe
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "green", "hara"))
    put(M.whoosh(0.1), kw(tl, "green", "dhoop"))
    put(M.ding(0.1), kw(tl, "green", "khaana"))
    put(M.pop(), kw(tl, "change", "chhote"))
    put(M.pop(), kw(tl, "change", "thande"))
    put(M.boom(0.12), kw(tl, "change", "band"))
    put(M.whoosh(0.12), kw(tl, "fade", "toot"))
    put(M.ding(0.12), kw(tl, "fade", "peela"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.14), kw(tl, "twist", "pehle"))
    put(M.ding(0.12), kw(tl, "twist", "dhak"))
    put(M.pop(), kw(tl, "red", "naya"))
    put(M.ding(0.12), kw(tl, "red", "laal"))
    put(M.pop(), kw(tl, "fall", "dandi"))
    put(M.pop(0.12), kw(tl, "fall", "parat"))
    put(M.whoosh(0.14), kw(tl, "fall", "gir"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.pop(), kw(tl, "home", "chuno"))
    for i in range(3):                                               # three leaves in a line
        put(M.pop(0.1), kw(tl, "home", "hare") + i * 0.3)
    put(M.boom(0.12), kw(tl, "safe", "todna"))
    put(M.pop(0.12), kw(tl, "safe", "munh"))
    put(M.ding(0.12), kw(tl, "safe", "haath"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "chlorophyll"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "paani"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
