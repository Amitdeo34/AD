"""Short: "Indradhanush kaise banta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (kept simple; no numbers are said or shown):
  - sunlight looks white but is a mix of all the colours (National Geographic Education, "Rainbow":
    "White light is how our eyes perceive all the colors of the rainbow mixed together"; NOAA SciJinks /
    NESDIS, "What Causes a Rainbow?": "Sunlight is made up of many wavelengths, or colors, of light")
  - light bends (refraction) when it goes into a raindrop and splits into its colours, bounces off the
    back of the drop, and bends again as it comes out (NOAA SciJinks / NESDIS, "What Causes a Rainbow?":
    "slowing down and bending", "bounces off the back of the water droplet", "bending again as it speeds
    up when it exits"; National Weather Service Flagstaff (NOAA), "How Do Rainbows Form?"; University of
    Arizona Wyant College of Optical Sciences, "Rainbows" pamphlet: light "refracts ... and disperses"
    on entering, "reflects off the back side of the drop", and refracts and disperses again on leaving)
  - the rainbow we see is made by the light of very many drops together (Met Office, "Rainbows: optical
    wonders": "refraction and reflection of sunlight in water droplets"; NWS Flagstaff)
  - you see a rainbow only with the Sun behind you and the rain (drops) in front of you (Met Office: "the
    Sun must be behind you and water droplets in front"; NWS Flagstaff: "standing with the sun to your
    back and the rain in front of you"; NOAA SciJinks)
  - the Sun must be low in the sky, so rainbows are mostly seen in the morning or late afternoon
    (University of Arizona: "the sun has to be low in the sky"; NWS Flagstaff and Royal Meteorological
    Society, "How Are Rainbows Formed?", 2020: the Sun must be less than about 42 degrees above the
    horizon; that number is not said in the video)
  - colour order: red on the outside (top) of the bow, violet on the inside (bottom) (NOAA SciJinks /
    NESDIS: "Violet will be on the bottom and red on the top"; National Geographic Education: red "on the
    outer part", violet "on the inner arch"); the seven colours of school books, VIBGYOR, in Hindi:
    laal, naarangi, peela, hara, neela, jaamuni (indigo), baingani (violet) (NCERT Science, class 10,
    "The Human Eye and the Colourful World")
  - a rainbow is really a full circle; from the ground the Earth hides the lower part, but from an
    aeroplane or a mountain you can sometimes see the whole ring (Met Office: "From elevated viewpoints,
    like a mountain or airplane, you might see a full circle rainbow"; NOAA SciJinks: "A full rainbow is
    actually a complete circle"; National Geographic Education: "Viewers in aircraft can sometimes see
    these circular rainbows")
  - a double rainbow: the second, outer bow has its colours in reverse order (Met Office: "with its
    colours reversed"; NOAA SciJinks: "red on the bottom and violet on the top"; NWS Flagstaff)
  - home demo: a garden hose or sprinkler spray in sunshine, standing with the Sun behind you (USGS Water
    Science School, "Rainbows (Water and Light)": "use a garden hose or yard sprinkler", standing between
    the spray and the sun). The video never tells children to look at the Sun: the Sun is always behind
    them, and a safety sign says "Suraj ko kabhi seedha mat dekhna" whenever a Sun is drawn
"""

TITLE = "Indradhanush kaise banta hai?"
OUT_NAME = "indradhanush_kaise_banta_hai.mp4"
SLUG = "rainbow"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Indradhanush kaise banta hai? Chalo dekhte hain!",
     "इंद्रधनुष कैसे बनता है? चलो देखते हैं!"),
    ("white", "Suraj ki roshni safed dikhti hai, par wo saare rangon ka mel hai!",
     "सूरज की रोशनी सफेद दिखती है, पर वो सारे रंगों का मेल है!"),
    ("enter", "Baarish ki boond mein ghuste hi roshni mud jaati hai, aur rang alag alag ho jaate hain!",
     "बारिश की बूँद में घुसते ही रोशनी मुड़ जाती है, और रंग अलग अलग हो जाते हैं!"),
    ("bounce", "Boond ki pichhli deewar se takrakar roshni laut-ti hai, aur bahar nikalte hue phir se mud jaati hai!",
     "बूँद की पिछली दीवार से टकराकर रोशनी लौटती है, और बाहर निकलते हुए फिर से मुड़ जाती है!"),
    ("many", "Laakhon boondon se aaye ye rang milkar, aasmaan mein rangeen dhanush bana dete hain!",
     "लाखों बूँदों से आए ये रंग मिलकर, आसमान में रंगीन धनुष बना देते हैं!"),
    ("sun", "Indradhanush dekhne ke liye, suraj tumhare peeche ho, aur baarish saamne!",
     "इंद्रधनुष देखने के लिए, सूरज तुम्हारे पीछे हो, और बारिश सामने!"),
    ("time", "Suraj bhi neeche hona chahiye, isliye ye aksar subah ya shaam ko dikhta hai!",
     "सूरज भी नीचे होना चाहिए, इसलिए ये अक्सर सुबह या शाम को दिखता है!"),
    ("colours", "Sabse upar laal, aur sabse neeche baingani!",
     "सबसे ऊपर लाल, और सबसे नीचे बैंगनी!"),
    ("colours", "Beech mein naarangi, peela, hara, neela, jaamuni!",
     "बीच में नारंगी, पीला, हरा, नीला, जामुनी!"),
    ("circle", "Asal mein indradhanush poora gol hota hai! Hawaai jahaaz ya oonche pahaad se kabhi kabhi poora gol chhalla dikhta hai!",
     "असल में इंद्रधनुष पूरा गोल होता है! हवाई जहाज या ऊँचे पहाड़ से कभी कभी पूरा गोल छल्ला दिखता है!"),
    ("double", "Double indradhanush mein, upar wale dhanush ke rang ulte hote hain!",
     "डबल इंद्रधनुष में, ऊपर वाले धनुष के रंग उल्टे होते हैं!"),
    ("demo", "Ghar par bhi bana sakte ho! Dhoop mein suraj ko peeche rakhkar, paani ki phuhaar chhodo!",
     "घर पर भी बना सकते हो! धूप में सूरज को पीछे रखकर, पानी की फुहार छोड़ो!"),
    ("cta", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"indradhanush", "suraj", "roshni", "safed", "rangon", "rang", "mel", "baarish", "boond", "boondon",
             "mud", "alag", "pichhli", "deewar", "lautti", "phir", "laakhon", "rangeen", "dhanush", "peeche",
             "saamne", "neeche", "subah", "shaam", "laal", "baingani", "naarangi", "peela", "hara", "neela",
             "jaamuni", "gol", "chhalla", "hawaai", "jahaaz", "pahaad", "double", "ulte", "ghar", "dhoop",
             "phuhaar", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "hook": ("File:2014-08-03 20-51-01 arc-en-ciel-belfort.jpg", "CC BY 3.0", "Thomas Bresson"),
    "shower": ("File:DoubleRainbowOtagoNZ.JPG", "Public domain", "ComaVN (Wikimedia Commons user)"),
    "evening": ("File:Double Rainbow of the Upper Mokelumne Watershed (53126176410).jpg", "Public domain",
                "Bureau of Land Management California"),
    "colours": ("File:2014-08-03 20-47-12 arc-en-ciel-belfort.jpg", "CC BY 3.0", "Thomas Bresson"),
    "circle": ("File:Full Rainbow (Unsplash).jpg", "CC0", "Jakob Owens"),
    "double": ("File:Double Rainbow Beauty.jpg", "CC0", "Teacherjourney (Wikimedia Commons user)"),
    "spray": ("File:ArtificialRainbow.jpg", "CC BY 4.0", "Godambesagar (Wikimedia Commons user)"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {7: 3, 8: 11, 11: 11, 12: 23}   # per-line seeds (others: 7), chosen by speech-recognition checks:
                                            # 7: seeds 7/11 ran "sabse oopar" together; 8: seeds 7/23 dropped "hara";
                                            # 11: clearer "phuhaar"; 12: the series end line
F5_SPEEDS = {8: 0.9}                  # line 8 is a list of colour names: slower so no name is dropped
HOLD = {}                             # extra seconds after a scene's last line


def kwl(tl, scene, li, word, which=0):
    """Absolute time of a caption word in the scene's li-th line (kw only reads a scene's first line)."""
    l = tl["lines"][tl["scenes"][scene]["line"] + li]
    n = 0
    for w in l["words"]:
        if "".join(c for c in w["w"].lower() if c.isalnum()).startswith(word):
            if n == which:
                return w["s"]
            n += 1
    return l["s"]


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "enter", "alag"), kw(tl, "circle", "gol")]


def sfx(put, tl, kw, M):
    put(M.boom(0.35), 0.3)                                           # title slam
    put(M.pop(), kw(tl, "hook", "kaise"), pan=0.3)                   # the question pill
    put(M.whoosh(0.2), kw(tl, "hook", "chalo") - 0.1)                # zoom in
    put(M.ding(0.12), kw(tl, "white", "safed"), pan=-0.3)            # the sun
    put(M.pop(), kw(tl, "white", "par"), pan=0.3)
    put(M.scan(0.9, 0.07), kw(tl, "white", "saare") - 0.1)           # the white strand fans out
    for i in range(7):                                               # one pop per colour
        put(M.pop(0.09), kw(tl, "white", "saare") + 0.1 + 0.09 * i, pan=-0.45 + 0.15 * i)
    put(M.ding(0.14), kw(tl, "white", "mel"))
    put(M.pop(0.2), kw(tl, "enter", "boond"))                        # the big drop
    put(M.whoosh(0.16), kw(tl, "enter", "ghuste") - 0.1, pan=-0.4)   # the light ray goes in
    put(M.click(), kw(tl, "enter", "mud"))
    put(M.scan(0.8, 0.07), kw(tl, "enter", "alag") - 0.1)            # the colours spread
    put(M.pop(), kw(tl, "bounce", "deewar"), pan=0.3)
    put(M.click(), kw(tl, "bounce", "takrakar") + 0.1, pan=0.3)      # off the back wall
    put(M.whoosh(0.14), kw(tl, "bounce", "laut"), pan=-0.2)
    put(M.click(), kw(tl, "bounce", "mud"), pan=-0.4)
    put(M.ding(0.14), kw(tl, "bounce", "mud") + 0.35, pan=-0.4)
    for i in range(6):                                               # drops twinkle
        put(M.pop(0.08), kw(tl, "many", "laakhon") + 0.15 * i, pan=-0.4 + 0.16 * i)
    put(M.scan(1.0, 0.07), kw(tl, "many", "milkar") - 0.1)           # the arc draws itself
    put(M.ding(0.16), kw(tl, "many", "rangeen"))
    put(M.pop(), kw(tl, "sun", "suraj"), pan=-0.4)
    put(M.click(), kw(tl, "sun", "peeche"), pan=-0.4)
    put(M.pop(), kw(tl, "sun", "baarish"), pan=0.4)
    put(M.click(), kw(tl, "sun", "saamne"), pan=0.4)
    put(M.scan(0.8, 0.07), kw(tl, "sun", "saamne") + 0.2)            # the bow grows
    put(M.whoosh(0.14), kw(tl, "time", "neeche") - 0.1)              # the sun sinks
    put(M.ding(0.12), kw(tl, "time", "subah"), pan=-0.4)
    put(M.ding(0.12), kw(tl, "time", "shaam"), pan=0.4)
    put(M.pop(), kw(tl, "colours", "laal"), pan=0.3)
    put(M.pop(), kw(tl, "colours", "baingani"), pan=-0.3)
    put(M.whoosh(0.16), kwl(tl, "colours", 1, "beech") - 0.15)       # the big drawn bow
    for i, w in enumerate(("naarangi", "peela", "hara", "neela", "jaamuni")):
        put(M.pop(0.1), kwl(tl, "colours", 1, w), pan=0.4 - 0.2 * i)
    put(M.ding(0.14), kwl(tl, "colours", 1, "jaamuni") + 0.5)
    put(M.scan(0.9, 0.07), kw(tl, "circle", "poora") - 0.1)          # the ring closes
    put(M.ding(0.14), kw(tl, "circle", "gol"))
    put(M.whoosh(0.2), kw(tl, "circle", "hawaai") - 0.15, pan=-0.4)  # the plane
    put(M.pop(), kw(tl, "circle", "pahaad"), pan=0.3)
    put(M.scan(0.8, 0.07), kw(tl, "circle", "chhalla") - 0.1)        # trace round the ring
    put(M.ding(0.14), kw(tl, "circle", "chhalla") + 0.7)
    put(M.pop(), kw(tl, "double", "double"), pan=-0.3)
    put(M.pop(), kw(tl, "double", "upar"), pan=0.3)
    put(M.whoosh(0.14), kw(tl, "double", "ulte") - 0.1)
    put(M.ding(0.14), kw(tl, "double", "ulte") + 0.2)
    put(M.pop(), kw(tl, "demo", "ghar"))
    put(M.ding(0.12), kw(tl, "demo", "dhoop"), pan=-0.3)
    put(M.click(), kw(tl, "demo", "peeche"), pan=-0.3)
    for i in range(5):                                               # the spray
        put(M.pop(0.08), kw(tl, "demo", "phuhaar") + 0.1 * i, pan=0.1 + 0.08 * i)
    put(M.ding(0.16), kw(tl, "demo", "phuhaar") + 0.6, pan=0.3)
    put(M.click(), kw(tl, "cta", "subscribe") + 0.55)
