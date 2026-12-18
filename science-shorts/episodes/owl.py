"""Short: "Ullu apna sir itna kaise ghuma leta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (kept simple, no shaky numbers):
  - an owl can turn its head through about 270 degrees in all (about 135 each way); a person about
    180 degrees in all (about 90 each way): both numbers compare the full left-to-right range
  - owl eyes are tube-shaped and fixed in the skull, not round balls: an owl cannot roll its eyes,
    so it turns its whole head instead
  - people have 7 neck bones (vertebrae), owls have 14: a very flexible neck
  - extra room around the neck arteries and small blood reservoirs keep blood flowing to the brain
    when the head is fully turned (de Kok-Mercado et al., Johns Hopkins University, Science, 2013)
  - many owls hunt at night; the round face (facial disc) collects sound like a dish, and a barn owl
    can find a mouse in complete darkness by hearing alone
"""

TITLE = "Ullu apna sir itna kaise ghuma leta hai?"
OUT_NAME = "ullu_sir_kaise_ghumata_hai.mp4"
SLUG = "owl"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Ullu apna sir peeche tak kaise ghuma leta hai? Chalo, raaz kholte hain!",
     "उल्लू अपना सिर पीछे तक कैसे घुमा लेता है? चलो, राज़ खोलते हैं!"),
    ("degrees", "Hum apna sir dono taraf milakar lagbhag ek sau assi degree ghuma paate hain. Par ullu? Poore do sau sattar degree!",
     "हम अपना सिर दोनों तरफ़ मिलाकर लगभग एक सौ अस्सी डिग्री घुमा पाते हैं। पर उल्लू? पूरे दो सौ सत्तर डिग्री!"),
    ("eyes", "Kyunki ullu ki aankhein gol nahi, tube jaisi hoti hain, aur khopdi mein fit rehti hain.",
     "क्योंकि उल्लू की आँखें गोल नहीं, ट्यूब जैसी होती हैं, और खोपड़ी में फ़िट रहती हैं।"),
    ("turn", "Wo aankhein ghuma hi nahi sakta. Isliye poora sir ghumata hai!",
     "वो आँखें घुमा ही नहीं सकता। इसलिए पूरा सिर घुमाता है!"),
    ("bones", "Raaz hai gardan mein. Hamari gardan mein saat haddiyan, ullu ki gardan mein chaudah!",
     "राज़ है गर्दन में। हमारी गर्दन में सात हड्डियाँ, उल्लू की गर्दन में चौदह!"),
    ("blood", "Uski khoon ki naliyon ke paas extra jagah hoti hai, aur chhote khoon ke tank bhi,",
     "उसकी खून की नलियों के पास एक्स्ट्रा जगह होती है, और छोटे खून के टैंक भी,"),
    ("blood", "taaki sir poora ghoome, tab bhi dimaag tak khoon pahunchta rahe.",
     "ताकि सिर पूरा घूमे, तब भी दिमाग़ तक खून पहुँचता रहे।"),
    ("night", "Bahut se ullu raat ko khana dhoondhte hain. Unka gol chehra dish antenna ki tarah aawaz pakadta hai.",
     "बहुत से उल्लू रात को खाना ढूँढते हैं। उनका गोल चेहरा डिश एंटीना की तरह आवाज़ पकड़ता है।"),
    ("dark", "Barn owl toh ghup andhere mein bhi sirf sunkar chuhe ko dhoondh leta hai!",
     "बार्न आउल तो घुप अँधेरे में भी सिर्फ़ सुनकर चूहे को ढूँढ लेता है!"),
    ("cta", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"ullu", "sir", "assi", "degree", "sattar", "tube", "khopdi", "fit", "poora", "gardan", "saat",
             "chaudah", "haddiyan", "khoon", "tank", "dimaag", "raat", "dish", "antenna", "aawaz", "andhere",
             "sunkar", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "hook": ("File:Great horned owl along lower Columbia River (51902502767).jpg", "Public domain", "Jake Bonello, USFWS"),
    "eyes": ("File:Great horned owl (6293628118).jpg", "Public domain", "Susan Rachlin, USFWS"),
    "turn": ("File:Great horned owl at Seedskadee National Wildlife Refuge (50380396766).jpg", "Public domain", "Tom Koerner, USFWS"),
    "barn": ("File:American Barn Owl, Bear River, Utah (9637780911).jpg", "Public domain", "Brian Ferguson, USFWS"),
    "flight": ("File:Front view of a barn owl - Tyto alba - in flight.jpg", "CC0", "Dannymoore1973 (Pixabay)"),
    "face": ("File:Barn owl - DPLA - 8a71b3f343d7911a1d3b463d623a718b.jpg", "Public domain", "Dr. Thomas G. Barnes, USFWS"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 4: 11, 6: 23, 7: 11, 8: 11, 9: 23}    # seeds checked by speech recognition (seed 7 slurred "raaz", "sir poora", "pakadta", "sirf", "aise"; for line 1 seed 3 said "ek sau assi" most clearly)
HOLD = {"degrees": 0.5, "bones": 0.5, "blood": 0.3}     # extra seconds after a scene's last line


def kwl(tl, scene, li, word):
    """Absolute time of a caption word in the scene's li-th line (kw only reads a scene's first line)."""
    l = tl["lines"][tl["scenes"][scene]["line"] + li]
    for w in l["words"]:
        if "".join(c for c in w["w"].lower() if c.isalnum()).startswith(word):
            return w["s"]
    return l["s"]


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "degrees", "sattar"), kw(tl, "bones", "chaudah")]


def sfx(put, tl, kw, M):
    put(M.boom(0.35), 0.3)                                           # title slam
    put(M.whoosh(0.22), kw(tl, "hook", "peeche") - 0.1, pan=-0.5)    # the head swings round
    put(M.pop(), kw(tl, "degrees", "assi"))
    put(M.scan(1.2, 0.10), kw(tl, "degrees", "do", 1) - 0.1)            # 270 degree sweep
    put(M.pop(), kw(tl, "eyes", "tube"))
    put(M.click(), kw(tl, "eyes", "fit") + 0.1)                      # "locked in"
    put(M.whoosh(0.2), kw(tl, "turn", "poora"), pan=0.4)
    put(M.pop(), kw(tl, "bones", "saat"))
    for k in range(4):                                               # bones clicking in
        put(M.pop(0.1), kw(tl, "bones", "chaudah") + 0.08 * k)
    put(M.pop(), kw(tl, "blood", "extra"))
    put(M.pop(), kw(tl, "blood", "tank"))
    put(M.whoosh(0.18), kwl(tl, "blood", 1, "ghoome") - 0.2, pan=-0.3)   # the head turns
    put(M.ding(0.12), kwl(tl, "blood", 1, "dimaag") + 0.1)
    put(M.scan(0.9, 0.08), kw(tl, "night", "dish"))
    put(M.pop(), kw(tl, "dark", "sunkar"))
    put(M.ding(0.1), kw(tl, "dark", "dhoondh"))
    put(M.click(), kw(tl, "cta", "subscribe") + 0.55)
