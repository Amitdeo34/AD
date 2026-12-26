"""Short: "Sardi mein kohra kyun padta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- On clear, calm nights the ground gives off the day's heat into space and cools; the cold ground cools the air
  just above it. NOAA National Weather Service, Louisville, "Fog tutorial" (weather.gov/lmk/fog_tutorial): radiation
  fog forms on clear, calm nights; NWS "Radiation Fog" (weather.gov/safety/fog-radiation): it forms overnight as the
  air near the ground cools, and is most common in fall and winter.
- Cold air cannot hold as much water vapour as warm air, so the extra vapour turns into tiny water droplets that
  float in the air. NASA Science for kids, "How Do Clouds Form?" (science.nasa.gov/kids/earth/how-do-clouds-form/);
  UCAR Center for Science Education, "Humidity" (warmer air holds more water vapour).
- Fog is a cloud at ground level (twist line). NASA kids (above): fog is a cloud on the ground; UCAR, "Clouds and
  How They Form": clouds are made of tiny water droplets.
- Satellite view: NASA Earth Observatory, "Fog Blankets the Indo-Gangetic Plain" (image of 15 January 2024, MODIS on
  Terra; earthobservatory.nasa.gov/images/152337): a white blanket of fog over northern India; fog caused widespread
  flight and train delays and cancellations.
- In fog you cannot see far; drivers slow down and use low-beam headlights (NWS Louisville fog tutorial). Trains
  run late (NASA Earth Observatory, above).
- In the morning the sun warms the air and the droplets evaporate, so the fog goes away (NWS Louisville: fog
  dissipates once the sun evaporates it; NWS "Radiation Fog": it burns off under the sun's rays).
- Home activity: with a grown-up, from home, see how far a tree is visible in fog, then look again after the sun
  comes out. Safety line: never go on a road alone in fog.
- The night sky, heat arrows, air cooling, vapour dots and droplets are DIAGRAMS, not photos. Not claimed: any
  temperature number or visibility distance.

Photos and clip: Wikimedia Commons (public domain, CC0, CC BY 2.0 / 3.0 / 4.0), each licence checked, plus one NASA
satellite image (public domain): a foggy road in a Kashmir village, fog over hills and a countryside, a winter
morning with fog over a mustard field in West Bengal, trees fading into fog behind a ploughed field in India, car
headlights in evening fog, a diesel locomotive in mist, sun rays through morning fog, a house in winter fog, trees
in fog, and a drone clip flying over a foggy village; full credits in episodes/fog_winter_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Sardi mein kohra kyun padta hai?"
OUT_NAME = "sardi_mein_kohra_kyun_padta_hai.mp4"
SLUG = "fog_winter"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Sardi mein kohra kyun padta hai?",
     "सर्दी में कोहरा क्यों पड़ता है?"),
    ("tease", "Iska jawaab baadalon mein chhupa hai! End mein quiz bhi hai!",
     "इसका जवाब बादलों में छुपा है! एंड में क्विज भी है!"),
    ("night", "Saaf raat mein zameen apni garmi aasmaan mein kho deti hai!",
     "साफ रात में जमीन अपनी गर्मी आसमान में खो देती है!"),
    ("cool", "Thandi zameen upar ki hawa ko bhi thanda kar deti hai!",
     "ठंडी जमीन ऊपर की हवा को भी ठंडा कर देती है!"),
    ("drops", "Thandi hawa zyada bhaap nahi sambhaal paati, toh bhaap boondein ban jaati hai!",
     "ठंडी हवा ज्यादा भाप नहीं संभाल पाती, तो भाप बूंदें बन जाती है!"),
    ("twist", "Kya aap jaante ho? Kohra asal mein zameen par utra hua baadal hai!",
     "क्या आप जानते हो? कोहरा असल में जमीन पर उतरा हुआ बादल है!"),
    ("space", "Satellite se dekho! Uttar Bharat par kohre ki safed chaadar!",
     "सैटेलाइट से देखो! उत्तर भारत पर कोहरे की सफेद चादर!"),
    ("delay", "Kohre mein door tak dikhta nahi, gaadiyaan dheere chalti hain, trainein late hoti hain!",
     "कोहरे में दूर तक दिखता नहीं, गाड़ियां धीरे चलती हैं, ट्रेनें लेट होती हैं!"),
    ("sun", "Subah dhoop aati hai, boondein phir bhaap ban jaati hain, aur kohra gayab!",
     "सुबह धूप आती है, बूंदें फिर भाप बन जाती हैं, और कोहरा गायब!"),
    ("home", "Badon ke saath ghar se dekho, kohre mein ped kitni door tak dikhta hai!",
     "बड़ों के साथ घर से देखो, कोहरे में पेड़ कितनी दूर तक दिखता है!"),
    ("safe", "Dhoop ke baad phir dekho! Kohre mein akele sadak par mat jaana!",
     "धूप के बाद फिर देखो! कोहरे में अकेले सड़क पर मत जाना!"),
    ("quiz", "Quiz time! Kohra kis cheez se banta hai?",
     "क्विज टाइम! कोहरा किस चीज से बनता है?"),
    ("answer", "Bilkul sahi, hawa mein tairti paani ki nanhi boondon se! Shaabaash!",
     "बिल्कुल सही, हवा में तैरती पानी की नन्ही बूंदों से! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"kohra", "kohre", "kyun", "jawaab", "baadalon", "quiz", "saaf", "raat", "garmi", "aasmaan", "thandi",
             "zameen", "hawa", "bhaap", "boondein", "baadal", "satellite", "safed", "chaadar", "dheere", "trainein",
             "late", "dhoop", "gayab", "badon", "ped", "door", "akele", "sadak", "mat", "nanhi", "boondon", "sahi",
             "shaabaash"}
ASSETS = {
    "road": ("File:Fog in Koil Pulwama.jpg", "CC BY 4.0", "Samee0313"),
    "country": ("File:Fog over the countryside (Unsplash).jpg", "CC0", "Ricardo Gomez Angel"),
    "field": ("File:A winter morning in my village (25733868476).jpg", "CC BY 2.0", "Abhijit Kar Gupta"),
    "plough": ("File:Ploughed field in India.jpg", "CC BY 2.0", "Ninara"),
    "lights": ("File:07 Driving in fog - car in low visibility dangerous weather conditions.jpg", "CC BY 3.0", "Marek Ślusarczyk (Tupungato)"),
    "train": ("File:Maine Eastern 764 in the mist at Wiscasset, September 2011.jpg", "CC BY 2.0", "Tony Hisgett"),
    "sunrays": ("File:Sun rays through the fog (Unsplash).jpg", "CC0", "Jonas Verstuyft"),
    "house": ("File:A house in winter fog (Unsplash).jpg", "CC0", "Lukas Neasi"),
    "trees": ("File:Fog-wreathed trees (Unsplash).jpg", "CC0", "adrian aows"),
}
CLIPS = {
    "Drone video of foggy Vetla village in Estonia.ogv": ("CC0", "Sillerkiil"),
}
# not from Commons (added to the credits file by hand): nasa.jpg = NASA Earth Observatory image by Wanmei Liang,
# using MODIS data from NASA EOSDIS LANCE and GIBS/Worldview, 15 January 2024 (public domain)

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {11: 11}   # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                 # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "night": 0.25, "cool": 0.25, "drops": 0.3, "twist": 0.3, "space": 0.3,
        "delay": 0.25, "sun": 0.3, "home": 0.25, "safe": 0.25, "quiz": 1.4, "answer": 0.25}


def music_hits(tl, kw):
    return [kw(tl, "drops", "boondein"), kw(tl, "twist", "baadal")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "jawaab") - 0.3)
    put(M.pop(), kw(tl, "tease", "baadalon"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.1), kw(tl, "night", "garmi"))                     # heat leaves
    put(M.pop(0.14), kw(tl, "night", "aasmaan"))
    put(M.whoosh(0.1), kw(tl, "cool", "hawa"))
    put(M.pop(), kw(tl, "cool", "thanda"))
    put(M.pop(), kw(tl, "drops", "zyada"))
    put(M.ding(0.12), kw(tl, "drops", "boondein"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kohra"))
    put(M.boom(0.18), kw(tl, "twist", "baadal"))
    put(M.whoosh(0.14), kw(tl, "space", "satellite") - 0.2)          # zoom from space
    put(M.ding(0.12), kw(tl, "space", "safed"))
    put(M.pop(), kw(tl, "delay", "gaadiyaan"), pan=-0.2)
    put(M.pop(), kw(tl, "delay", "trainein"), pan=0.2)
    put(M.whoosh(0.1), kw(tl, "sun", "dhoop"))
    put(M.ding(0.12), kw(tl, "sun", "gayab"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.pop(), kw(tl, "home", "ped"))
    put(M.pop(), kw(tl, "safe", "dhoop"))
    put(M.pop(0.14), kw(tl, "safe", "akele"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(2):
        put(M.pop(0.12), kw(tl, "quiz", "banta") + 0.2 + i * 0.2, pan=-0.3 + 0.6 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "paani") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
