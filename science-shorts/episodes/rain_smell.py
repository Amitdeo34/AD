"""Short: "Baarish ki khushboo kahan se aati hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- The smell of rain on dry ground is called petrichor; the name was coined in 1964 by the Australian scientists
  Isabel Joy Bear and R. G. Thomas. Smithsonian Magazine, "What Makes Rain Smell So Good?"
  (smithsonianmag.com/smart-news/what-makes-rain-smell-so-good-13806085).
- The earthy part of the smell is geosmin, made by soil bacteria of the genus Streptomyces. John Innes Centre blog,
  "Meet the Molecules: Geosmin" (geosmin production in soil "has been attributed to ... Streptomyces"); Smithsonian
  Magazine, "What Causes the Smell After Rain?" (smithsonianmag.com/smart-news/what-causes-smell-after-rain-180974692):
  "the bacteria responsible ... the genus Streptomyces". Twist line: the "saundhi khushboo" comes from tiny germs.
- Our noses notice geosmin even in very, very tiny amounts. John Innes Centre (above): humans can detect it at about
  100 parts per trillion; Smithsonian (13806085): some people at 5 parts per trillion. No number is said in the video:
  the voice says only "bahut hi thodi si mehak bhi".
- When a raindrop hits dry, porous ground it traps tiny air bubbles at the point of contact; the bubbles shoot upward
  and burst out of the drop like champagne fizz, throwing tiny specks (aerosols) into the air; these can carry the
  smell, and this may explain petrichor. More specks in light rain than in heavy rain. MIT News, Jennifer Chu,
  "Rainfall can release aerosols, study finds" (14 January 2015; Joung and Buie, Nature Communications).
- Some plants give off oils during dry spells; the oils collect on dry ground and add to the smell when the rain comes.
  Smithsonian (13806085): petrichor is partly "a blend of oils secreted by some plants during arid periods".
- The smell is strongest when it rains for the first time in a while (Smithsonian 13806085).
- Home activity: with a grown-up, sprinkle a little water on dry soil (a pot or a bowl of garden soil) and smell it.
  Safety: smell the first rain from a window or verandah; never go out in a thunderstorm. NWS Lightning Safety
  (weather.gov/safety/lightning): "When Thunder Roars, Go Indoors".
- The drop / bubble / speck pictures, the "tiny smell" dots and the bowl of soil are DIAGRAMS, not photos.

Photos and clips: Wikimedia Commons (public domain, CC0, CC BY 2.0 / 3.0 / 4.0), each licence checked; full credits in
episodes/rain_smell_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Baarish ki khushboo kahan se aati hai?"
OUT_NAME = "baarish_ki_khushboo_kahan_se_aati_hai.mp4"
SLUG = "rain_smell"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Baarish ki khushboo kahan se aati hai?",
     "बारिश की खुशबू कहां से आती है?"),
    ("tease", "Iska raaz mitti mein chhupa hai! End mein quiz bhi hai!",
     "इसका राज मिट्टी में छुपा है! एंड में क्विज भी है!"),
    ("name", "Is khushboo ka naam hai, petrichor!",
     "इस खुशबू का नाम है, पेट्रिकोर!"),
    ("twist", "Kya aap jaante ho? Mitti ki yeh saundhi khushboo chhote chhote jeevanuon ki wajah se aati hai!",
     "क्या आप जानते हो? मिट्टी की यह सौंधी खुशबू छोटे छोटे जीवाणुओं की वजह से आती है!"),
    ("geosmin", "Ye jeevanu geosmin banate hain, usi mein yeh mehak hai!",
     "ये जीवाणु जियोस्मिन बनाते हैं, उसी में यह महक है!"),
    ("nose", "Hamari naak iski bahut hi thodi si mehak bhi pakad leti hai!",
     "हमारी नाक इसकी बहुत ही थोड़ी सी महक भी पकड़ लेती है!"),
    ("drop", "Boond sookhi mitti par girti hai, toh hawa ke nanhe bulbule phans jaate hain!",
     "बूंद सूखी मिट्टी पर गिरती है, तो हवा के नन्हे बुलबुले फंस जाते हैं!"),
    ("burst", "Bulbule upar aakar phootte hain, aur mehak waale nanhe kan hawa mein uchhal jaate hain!",
     "बुलबुले ऊपर आकर फूटते हैं, और महक वाले नन्हे कण हवा में उछल जाते हैं!"),
    ("oil", "Sookhe dinon mein zameen par jama paudhon ka tel bhi mehakta hai!",
     "सूखे दिनों में जमीन पर जमा पौधों का तेल भी महकता है!"),
    ("home", "Ghar par dekho! Badon ke saath sookhi mitti par paani chhidak kar soongho!",
     "घर पर देखो! बड़ों के साथ सूखी मिट्टी पर पानी छिड़क कर सूंघो!"),
    ("safe", "Pehli baarish ki khushboo khidki se lo, toofan mein bahar kabhi nahi!",
     "पहली बारिश की खुशबू खिड़की से लो, तूफान में बाहर कभी नहीं!"),
    ("quiz", "Quiz time! Mitti ki khushboo kaun banata hai?",
     "क्विज टाइम! मिट्टी की खुशबू कौन बनाता है?"),
    ("answer", "Bilkul sahi, mitti ke nanhe jeevanu! Shaabaash!",
     "बिल्कुल सही, मिट्टी के नन्हे जीवाणु! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"baarish", "khushboo", "kahan", "raaz", "mitti", "quiz", "petrichor", "saundhi", "chhote", "jeevanuon",
             "jeevanu", "geosmin", "mehak", "naak", "thodi", "pakad", "boond", "sookhi", "hawa", "nanhe", "bulbule",
             "phans", "upar", "phootte", "kan", "uchhal", "sookhe", "paudhon", "tel", "mehakta", "badon", "paani",
             "chhidak", "soongho", "pehli", "khidki", "toofan", "bahar", "kabhi", "nahi", "kaun", "bilkul", "sahi",
             "shaabaash"}
ASSETS = {
    "r_dry": ("File:Drought.jpg", "CC BY 3.0", "Tomas Castelazo"),
    "r_roof": ("File:Rain splashes on rooftop 2.jpg", "CC0", "W.carter"),
    "r_strep": ("File:Streptomyces griseus on chocolate agar (Espinoza 2022).jpg", "CC BY 4.0",
                "Carlos Espinoza, Pedro Morales, Brenda Perez, Alvaro Huaca, Alejandra Céspedes, Leonardo Chanqueo"),
    "r_strep2": ("File:Streptomyces aurantiacus NRRL ISP-5412 (Type Strain).jpg", "Public domain",
                 "Agricultural Research Service (NRRL) Culture Collection"),
    "r_plant": ("File:Surviving (195166335).jpeg", "CC0", "Harish Nair"),
    "r_drop": ("File:Water and soil splashed by the impact of a single raindrop.jpg", "Public domain", "USDA"),
}
CLIPS = {
    "Raindrops Videvo.webm": ("CC BY 3.0", "Beachfront"),
    "Rain drops - Japan -2016 July 20.webm": ("CC BY 4.0", "Nesnad"),
    "Sohra Monsoon Roads.webm": ("CC BY 4.0", "Wann Majaw"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {3: 11, 9: 11}   # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "name": 0.3, "twist": 0.3, "geosmin": 0.25, "nose": 0.25, "drop": 0.3,
        "burst": 0.3, "oil": 0.25, "home": 0.25, "safe": 0.25, "quiz": 1.4, "answer": 0.25}


def music_hits(tl, kw):
    return [kw(tl, "twist", "jeevanuon"), kw(tl, "burst", "uchhal")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "kahan"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)
    put(M.pop(), kw(tl, "tease", "mitti"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.boom(0.18), kw(tl, "name", "petrichor"))                   # the name stamp
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.12), kw(tl, "twist", "chhote"))                   # zoom into the soil
    put(M.ding(0.14), kw(tl, "twist", "jeevanuon"))
    put(M.pop(), kw(tl, "geosmin", "geosmin"))
    put(M.whoosh(0.1), kw(tl, "geosmin", "mehak"))
    put(M.pop(), kw(tl, "nose", "naak"))
    put(M.ding(0.12), kw(tl, "nose", "pakad"))
    put(M.whoosh(0.12), kw(tl, "drop", "boond") - 0.25)               # the drop falls
    put(M.pop(0.16), kw(tl, "drop", "girti"))
    put(M.pop(0.12), kw(tl, "drop", "bulbule"))
    for i in range(3):
        put(M.pop(0.1), kw(tl, "burst", "phootte") + i * 0.12, pan=-0.3 + 0.3 * i)
    put(M.whoosh(0.12), kw(tl, "burst", "uchhal"))
    put(M.pop(), kw(tl, "oil", "paudhon"))
    put(M.ding(0.1), kw(tl, "oil", "mehakta"))
    put(M.pop(), kw(tl, "home", "ghar"))
    put(M.pop(0.12), kw(tl, "home", "chhidak"))
    put(M.ding(0.1), kw(tl, "home", "soongho"))
    put(M.pop(), kw(tl, "safe", "khidki"))
    put(M.boom(0.16), kw(tl, "safe", "kabhi"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(3):
        put(M.pop(0.12), kw(tl, "quiz", "kaun") + 0.2 + i * 0.18, pan=-0.3 + 0.3 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
