"""Short: "Magnet loha kaise kheenchta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - a magnet pulls iron, and also nickel and cobalt (National High Magnetic Field Laboratory (National MagLab),
    lesson "Magnet Exploration": magnets attract iron, nickel and cobalt; MagLab, "Magnets from Mini to Mighty")
  - wood, plastic, paper, glass and aluminium foil are not pulled (MagLab, "Magnet Exploration"; aluminium is not
    ferromagnetic: MagLab tutorial on paramagnetism and diamagnetism)
  - twist: not every metal sticks; many steel spoons do not, because the usual stainless steel for spoons
    (type 304, austenitic) is non-magnetic (Scientific American, "Why don't magnets work on some stainless
    steels?", answered by Thomas Devine, University of California, Berkeley)
  - every magnet has two poles, north and south; opposite poles pull, the same poles push away (MagLab,
    "Magnet Exploration"; MagLab, "Magnetic Hopping")
  - the Earth is like a giant magnet, so a compass needle points north (MagLab try-at-home activity "Make a
    compass": the Earth "is basically a giant magnet")
  - try at home with a grown-up: a fridge magnet on a paper clip, a key, a spoon, a pencil and paper; "Kaun
    chipka?" on screen only
  - safety: small magnets are dangerous if swallowed; never put them in the mouth (U.S. Consumer Product Safety
    Commission, magnet safety: keep small magnets away from children, never in the mouth or nose)
  - left out: electromagnets, how a magnet works inside (domains), strong magnets

Photos: a horseshoe magnet, iron filings and iron powder on magnets, a magnet holding paper clips, two hands feeling the pull
and the push of two magnets, the Earth from Apollo 17, a compass, fridge letters, a stainless steel spoon (the Apollo 11 spoon of Michael Collins, National Air and Space Museum);
clean graphics on top (field lines, N and S labels, arrows, ticks and crosses).

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Magnet loha kaise kheenchta hai?"
OUT_NAME = "magnet_loha_kaise_kheenchta_hai.mp4"
SLUG = "magnet"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Magnet loha kaise kheenchta hai?",
     "मैग्नेट लोहा कैसे खींचता है?"),
    ("tease", "Bina chhue kheench leta hai! End mein quiz bhi hai!",
     "बिना छुए खींच लेता है! एंड में क्विज भी है!"),
    ("metals", "Magnet loha kheenchta hai, aur nickel aur cobalt ko bhi!",
     "मैग्नेट लोहा खींचता है, और निकल और कोबाल्ट को भी!"),
    ("nonmetals", "Lakdi, plastic, kaagaz, kaanch aur aluminium foil, ye nahi chipakte!",
     "लकड़ी, प्लास्टिक, कागज, कांच और एल्युमिनियम फॉयल, ये नहीं चिपकते!"),
    ("twist", "Kya aap jaante ho? Har dhaatu nahi chipakti! Kai steel ke chammach bhi nahi!",
     "क्या आप जानते हो? हर धातु नहीं चिपकती! कई स्टील के चम्मच भी नहीं!"),
    ("poles", "Magnet ke do pole hote hain, North aur South!",
     "मैग्नेट के दो पोल होते हैं, नॉर्थ और साउथ!"),
    ("push", "Ulte pole ek doosre ko kheenchte hain, aur ek jaise pole dhakelte hain!",
     "उल्टे पोल एक दूसरे को खींचते हैं, और एक जैसे पोल धकेलते हैं!"),
    ("earth", "Hamari Dharti bhi ek bada magnet hai, isliye compass ki sui North dikhaati hai!",
     "हमारी धरती भी एक बड़ा मैग्नेट है, इसलिए कंपास की सुई नॉर्थ दिखाती है!"),
    ("home", "Ghar par, kisi bade ke saath, fridge magnet se paper clip, chaabi, chammach, pencil aur kaagaz test karo!",
     "घर पर, किसी बड़े के साथ, फ्रिज मैग्नेट से पेपर क्लिप, चाबी, चम्मच, पेंसिल और कागज टेस्ट करो!"),
    ("safety", "Chhote magnet kabhi munh mein mat daalna, ye khatarnaak hain!",
     "छोटे मैग्नेट कभी मुंह में मत डालना, ये खतरनाक हैं!"),
    ("quiz", "Quiz time! Do magnet ke North pole paas laao, toh wo chipkenge ya dhakelenge?",
     "क्विज टाइम! दो मैग्नेट के नॉर्थ पोल पास लाओ, तो वो चिपकेंगे या धकेलेंगे?"),
    ("answer", "Dhakelenge! Ek jaise pole hamesha door bhaagte hain!",
     "धकेलेंगे! एक जैसे पोल हमेशा दूर भागते हैं!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"magnet", "loha", "kheenchta", "chhue", "quiz", "nickel", "cobalt", "lakdi", "plastic", "kaagaz", "kaanch",
             "aluminium", "foil", "nahi", "dhaatu", "steel", "chammach", "pole", "north", "south", "ulte", "kheenchte",
             "jaise", "dhakelte", "dharti", "bada", "compass", "sui", "ghar", "bade", "fridge", "test", "munh", "khatarnaak",
             "chipkenge", "dhakelenge", "door"}
ASSETS = {
    "horse": ("File:Підковоподібний магніт.jpg", "CC BY 4.0", "Желуденко Павло"),
    "field": ("File:Магнітне поле.jpg", "CC BY 4.0", "Желуденко Павло"),
    "field2": ("File:Visualisation magnetic field.jpg", "CC BY 4.0", "Timovn"),
    "force": ("File:Magnetic Force (176575501).jpeg", "CC0", "Richard Hulsman"),
    "powder": ("File:Ironpowder on magnet.JPG", "CC BY 3.0", "JanDerChemiker"),
    "clip": ("File:Magnetic influence in paperclip.jpg", "CC BY 2.0", "Waifer X"),
    "attract": ("File:Feeling magnetic attraction.jpg", "Public domain", "Pieter Kuiper"),
    "repel": ("File:Feeling magnetic repulsion.JPG", "Public domain", "Pieter Kuiper"),
    "compass": ("File:A new direction (3018877771).jpg", "CC BY 2.0", "frankieleon"),
    "earth": ("File:The Earth seen from Apollo 17.jpg", "Public domain", "NASA, Apollo 17 crew"),
    "fridge": ("File:Magnetic letters scattered on a refrigerator door.jpg", "CC BY 2.0", "lylamerle"),
    "spoon2": ("File:Spoon, Command Module Pilot, Apollo 11 - DPLA - 9ea9d869ab9625c896b2cb3db8cbfc8b (page 1).jpg", "CC0", "Smithsonian National Air and Space Museum"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 3, 8: 3, 11: 3}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {8: 0.9, 11: 0.9}                        # per-line speeds
HOLD = {"metals": 0.2, "nonmetals": 0.3, "twist": 0.3, "push": 0.3, "earth": 0.2, "home": 0.5, "safety": 0.2, "quiz": 1.5, "answer": 0.3}


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "twist", "kya"), kw(tl, "push", "jaise")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "kaise"), pan=0.3)
    put(M.boom(0.2), kw(tl, "hook", "kheenchta"))                    # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "chhue"))                    # the "?" card pulls out
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "metals", "loha"), pan=-0.3)
    put(M.pop(), kw(tl, "metals", "nickel"))
    put(M.pop(), kw(tl, "metals", "cobalt"), pan=0.3)
    for i, w in enumerate(["lakdi", "plastic", "kaagaz", "kaanch", "aluminium"]):
        put(M.pop(0.12), kw(tl, "nonmetals", w), pan=(-0.3 if i % 2 == 0 else 0.3))
    put(M.boom(0.2), kw(tl, "nonmetals", "nahi"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.ding(0.12), kw(tl, "twist", "har"))
    put(M.whoosh(0.1), kw(tl, "twist", "kai"))
    put(M.boom(0.2), kw(tl, "twist", "chammach") + 0.3)              # the cross on the spoon
    put(M.pop(), kw(tl, "poles", "north"), pan=-0.3)
    put(M.pop(), kw(tl, "poles", "south"), pan=0.3)
    put(M.ding(0.12), kw(tl, "push", "kheenchte"))
    put(M.whoosh(0.12), kw(tl, "push", "jaise"))                     # the card slides to the push photo
    put(M.boom(0.2), kw(tl, "push", "dhakelte"))
    put(M.pop(), kw(tl, "earth", "bada"))
    put(M.whoosh(0.1), kw(tl, "earth", "compass"))
    put(M.ding(0.12), kw(tl, "earth", "north"))
    put(M.pop(), kw(tl, "home", "ghar"))
    for w in ["paper", "chaabi", "chammach", "pencil", "kaagaz"]:
        put(M.pop(0.1), kw(tl, "home", w))
    put(M.ding(0.14), kw(tl, "home", "test"))
    put(M.boom(0.2), kw(tl, "safety", "munh"))                       # the "no" sign
    put(M.pop(), kw(tl, "safety", "khatarnaak"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.whoosh(0.12), kw(tl, "quiz", "do"))                        # the two magnets slide in
    put(M.pop(), kw(tl, "quiz", "chipkenge"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "dhakelenge"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "dhakelenge"))
    put(M.pop(), kw(tl, "answer", "door"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
