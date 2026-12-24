"""Short: "Patte hare kyun hote hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - sunlight looks white but holds all the colours of the rainbow; a prism spreads them out (NASA Science,
    "Visible Light": "As the full spectrum of visible light travels through a prism, the wavelengths separate
    into the colors of the rainbow")
  - leaves have a green pigment, chlorophyll, which uses light to make food (sugars) from carbon dioxide and
    water (SUNY College of Environmental Science and Forestry, "Why Leaves Change Color"); photosynthesis is kept
    to one line ("usse khana banata hai")
  - chlorophyll absorbs mostly red and blue light and less green; it looks green because it reflects green
    light more than blue and red (NASA news release "NASA Predicts Non-Green Plants on Other Planets": "The
    chlorophyll in plants absorbs more blue and red light from sunlight, and less green light. Chlorophyll is
    green, because it reflects green light more than blue and red light."; NASA Science, "Visible Light":
    "Vegetation reflects more in the green ... than in the blue and red")
  - twist: in autumn the chlorophyll breaks down and the green goes; yellow and orange pigments (carotenoids)
    that were in the leaf all along show through ("Most of the year these colors are masked by great amounts of
    green coloring", SUNY ESF; Clemson Cooperative Extension HGIC 1029, "Color Changes in Autumn Leaves")
  - some leaves look red or purple because red pigments (anthocyanins) cover the green: purplish new growth and
    red-leaved plants (Clemson HGIC 1029); "optical masking of chlorophyll by anthocyanins" (Feild, Lee and
    Holbrook 2001, Plant Physiology 127: 566-574, "Why Leaves Turn Red in Autumn")
  - ghar par dekho: hold a leaf up to window light and its veins show clearly (safe, no tools)

Photos: a backlit leaf, a glass prism splitting a white beam into a rainbow, a green leaf macro, a backlit leaf on
black, yellow autumn leaves (pawpaw), purple-red coleus leaves with green centres, a betel leaf with its veins
(India); two real Commons clips (green leaves moving in summer light; yellow and orange autumn leaves), saved
as frame sequences assets/green_leaf/<key>_000.jpg ... (see CLIPS). Clean graphics on top: red, green and blue
light arrows, labels, a layer diagram, a magnifier with a simple cell sketch, ticks. No faces drawn.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Patte hare kyun hote hain?"
OUT_NAME = "patte_hare_kyun_hote_hain.mp4"
SLUG = "green_leaf"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Patte hare kyun hote hain?",
     "पत्ते हरे क्यों होते हैं?"),
    ("tease", "Roshni ka chhupa jaadu! End mein quiz bhi hai!",
     "रोशनी का छुपा जादू! एंड में क्विज भी है!"),
    ("white", "Sooraj ki roshni safed dikhti hai, par usmein saare rang chhupe hain!",
     "सूरज की रोशनी सफेद दिखती है, पर उसमें सारे रंग छुपे हैं!"),
    ("pigment", "Patton mein chlorophyll naam ka ek hara rang hota hai!",
     "पत्तों में क्लोरोफिल नाम का एक हरा रंग होता है!"),
    ("absorb", "Chlorophyll zyaadatar laal aur neeli roshni sokh leta hai, aur usse khana banata hai!",
     "क्लोरोफिल ज्यादातर लाल और नीली रोशनी सोख लेता है, और उससे खाना बनाता है!"),
    ("reflect", "Hari roshni wo wapas bhej deta hai, isliye patta humein hara dikhta hai!",
     "हरी रोशनी वो वापस भेज देता है, इसलिए पत्ता हमें हरा दिखता है!"),
    ("twist", "Kya aap jaante ho? Patjhad mein chlorophyll toot jaata hai, aur patta peela naarangi ho jaata hai!",
     "क्या आप जानते हो? पतझड़ में क्लोरोफिल टूट जाता है, और पत्ता पीला नारंगी हो जाता है!"),
    ("hidden", "Ye rang patte mein pehle se the, bas hare ke neeche chhupe the!",
     "ये रंग पत्ते में पहले से थे, बस हरे के नीचे छुपे थे!"),
    ("red", "Kuch patte laal ya baingani hote hain, kyunki ek doosra rang hare ko dhak leta hai!",
     "कुछ पत्ते लाल या बैंगनी होते हैं, क्योंकि एक दूसरा रंग हरे को ढक लेता है!"),
    ("home", "Ghar par dekho! Ek patta khidki ki roshni ke saamne pakdo, uski nasein saaf dikhengi!",
     "घर पर देखो! एक पत्ता खिड़की की रोशनी के सामने पकड़ो, उसकी नसें साफ दिखेंगी!"),
    ("quiz", "Quiz time! Patte ka hara rang kis cheez se aata hai?",
     "क्विज टाइम! पत्ते का हरा रंग किस चीज से आता है?"),
    ("answer", "Chlorophyll se! Wo hari roshni wapas bhejta hai!",
     "क्लोरोफिल से! वो हरी रोशनी वापस भेजता है!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"patte", "hare", "kyun", "roshni", "jaadu", "quiz", "safed", "saare", "rang", "chlorophyll", "hara",
             "laal", "neeli", "sokh", "khana", "hari", "wapas", "patjhad", "toot", "peela", "naarangi", "pehle",
             "chhupe", "baingani", "dhak", "khidki", "nasein", "cheez"}
ASSETS = {
    "ficus": ("File:Backlit ficus elastica leaf texture 2014 01.jpg", "CC BY 4.0", "Julian Herzog"),
    "prism": ("File:Prism flat rainbow.jpg", "CC0", "Kelvinsong"),
    "macro": ("File:Background green leave macro.jpg", "Public domain", "Unknown author"),
    "dark": ("File:Backlit ficus elastica leaf 2016 01.jpg", "CC BY 4.0", "Julian Herzog"),
    "yellow": ("File:Asimina triloba (L.) Dunal JdP.jpg", "CC0", "Jebulon"),
    "coleus": ("File:Coleus scutellarioides - Flickr - Swami Stream.jpg", "CC BY 2.0", "Swaminathan from Gurgaon, India"),
    "betel": ("File:Betel leaf close-up with vein patterns - India.jpg", "CC BY 4.0", "Ksheera Piraati"),
}
# real clips: frame sequences assets/green_leaf/<key>_000.jpg (12 frames a second), cut from these Commons videos
CLIPS = {
    "Leaves in summer.webm": ("CC BY 4.0", "Joaquim Baeta"),
    "Autumn Leaf Colors in Europe.webm": ("CC BY 3.0", "epSos.de"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {5: 11, 11: 3}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"hook": 0.3, "white": 0.3, "pigment": 0.2, "absorb": 0.3, "reflect": 0.4, "twist": 0.4, "hidden": 0.3,
        "red": 0.4, "home": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "white", "saare"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "kyun"))
    put(M.boom(0.18), kw(tl, "hook", "kyun"))                        # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "jaadu"))                    # the "?" card pulls out
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "white", "safed"))
    put(M.whoosh(0.1), kw(tl, "white", "usmein"))                    # pan to the rainbow
    for i in range(7):
        put(M.pop(0.07), kw(tl, "white", "chhupe") + 0.07 * i, pan=(-0.6 + 0.2 * i))
    put(M.scan(0.4, 0.05), kw(tl, "pigment", "chlorophyll"))         # the lens
    put(M.pop(), kw(tl, "pigment", "hara"))
    put(M.whoosh(0.1), kw(tl, "absorb", "chlorophyll") + 0.1)        # the rays
    put(M.pop(), kw(tl, "absorb", "laal"), pan=-0.3)
    put(M.pop(), kw(tl, "absorb", "neeli"), pan=0.3)
    put(M.scan(0.45, 0.05), kw(tl, "absorb", "sokh"))                # soaked up
    put(M.ding(0.12), kw(tl, "absorb", "khana"))
    put(M.whoosh(0.12), kw(tl, "reflect", "wapas"))                  # the green bounce
    put(M.ding(0.12), kw(tl, "reflect", "isliye"))
    put(M.boom(0.2), kw(tl, "reflect", "hara"))                      # stamp
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "patjhad"))
    put(M.boom(0.18), kw(tl, "twist", "toot"))
    put(M.pop(), kw(tl, "twist", "peela"), pan=-0.3)
    put(M.pop(), kw(tl, "twist", "naarangi"), pan=0.3)
    put(M.pop(0.12), kw(tl, "hidden", "pehle"))
    put(M.whoosh(0.12), kw(tl, "hidden", "hare"))                    # the green layer peels off
    put(M.ding(0.12), kw(tl, "hidden", "chhupe"))
    put(M.pop(), kw(tl, "red", "laal"), pan=-0.3)
    put(M.pop(), kw(tl, "red", "baingani"), pan=0.3)
    put(M.whoosh(0.1), kw(tl, "red", "dhak"))
    put(M.pop(), kw(tl, "home", "khidki"))
    put(M.scan(0.35, 0.05), kw(tl, "home", "roshni"))                # the light comes on
    put(M.ding(0.12), kw(tl, "home", "nasein"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "cheez"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "cheez") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "chlorophyll"))
    put(M.whoosh(0.1), kw(tl, "answer", "wapas"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
