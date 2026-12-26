"""Short: "Samundar neela kyun dikhta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- The ocean is blue because water absorbs colours in the red part of the light spectrum and leaves the blue part
  for us to see. NOAA National Ocean Service, "Why is the ocean blue?" (oceanservice.noaa.gov/facts/oceanblue.html,
  updated 23 Sep 2026): "The ocean is blue because water absorbs colors in the red part of the light spectrum. Like a
  filter, this leaves behind colors in the blue part of the light spectrum for us to see."
- A few metres underwater most red and orange light has vanished; blue light goes deepest and is scattered back by
  particles in the water, so the water itself looks blue. Woods Hole Oceanographic Institution, Ocean Learning Hub,
  "Why is the ocean blue?". NOAA Ocean Exploration, "Why are so many deep-sea animals red in color?" (updated
  18 Dec 2020): blue light penetrates water best, followed by green, yellow, orange and red.
  (So the voice says water "drinks" red, orange and yellow, and blue goes deepest and comes back to our eyes.)
- White sunlight holds all the colours (NOAA: "the light spectrum"; NASA Space Place, "Why is the sky blue?": sunlight
  is made of all the colours of the rainbow).
- A glass of water looks colourless; a lot of water looks blue. USGS Water Science School, "Water Color": "if you fill a
  glass from your faucet the water will look colorless to you", "An indoor swimming pool appears blue from above",
  "The same water in a smaller bucket appears colorless."
- Red light is the first colour to disappear with depth (about 100 m down no red light is left), so red deep-sea
  animals look black there. NOAA Ocean Exploration, "Why are so many deep-sea animals red in color?": "Red light does not
  reach ocean depths", "deep-sea animals that are red actually appear black". The red fish clip is NOAA Ocean
  Exploration footage from the deep (2017 Mountains in the Deep: Exploring the Central Pacific Basin), lit by the robot
  vehicle's own lamps (video on NOAA Ocean Exploration's page "Why are so many deep-sea animals red in color?"); the
  "lamps off" view is drawn (DIAGRAM), and so is the "depth" filter laid over a photo of a red soldierfish on a reef.
- The surface also reflects the sky, so the sea looks grey on a stormy, cloudy day (WHOI: "Or gray when it's stormy").
- Water can look green where there are many phytoplankton, tiny plant-like living things (NASA Earth Observatory, "What
  are Phytoplankton?", updated 8 Dec 2025: microscopic, most are single-celled plants, have chlorophyll; blooms can turn
  the water greenish; USGS: "Water rich in phytoplankton and other algae usually appears green"); near river mouths mud
  and sediment make it brown (WHOI: sediments turn the water "shades of brown"; USGS: "Sediment and organics color natural
  water shades of brown or green"). The green photo is NASA's natural-colour satellite view of a phytoplankton bloom
  in the Arabian Sea next to India (cropped); the brown one is NASA's Aqua MODIS view of river mud from the Atchafalaya
  and Mississippi rivers spreading into the Gulf of Mexico (7 April 2009).
- Not claimed: exact depths in the voice, why the sky is blue (an earlier Short), or that the sky's reflection is the main
  reason the sea is blue (WHOI and USGS say it is not).

Photos and clips: Wikimedia Commons (CC BY 4.0, public domain) and the NOAA Photo Library / NOAA Ocean Exploration
(public domain), each licence checked; full credits in episodes/sea_blue_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Samundar neela kyun dikhta hai?"
OUT_NAME = "samundar_neela_kyun_dikhta_hai.mp4"
SLUG = "sea_blue"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Samundar neela kyun dikhta hai?",
     "समुंदर नीला क्यों दिखता है?"),
    ("tease", "Raaz sooraj ki roshni mein hai! End mein quiz bhi hai!",
     "राज सूरज की रोशनी में है! एंड में क्विज भी है!"),
    ("sun", "Sooraj ki safed roshni mein saare rang hote hain!",
     "सूरज की सफेद रोशनी में सारे रंग होते हैं!"),
    ("absorb", "Samundar ka paani laal, naarangi aur peela rang pee jaata hai!",
     "समुंदर का पानी लाल, नारंगी और पीला रंग पी जाता है!"),
    ("deep", "Neela rang sabse gehra jaata hai, aur wapas aankhon tak aata hai!",
     "नीला रंग सबसे गहरा जाता है, और वापस आंखों तक आता है!"),
    ("glass", "Glass mein thoda paani saaf dikhta hai, bahut saara paani neela!",
     "गिलास में थोड़ा पानी साफ दिखता है, बहुत सारा पानी नीला!"),
    ("twist", "Kya aap jaante ho? Gehraai mein laal rang sabse pehle gayab hota hai!",
     "क्या आप जानते हो? गहराई में लाल रंग सबसे पहले गायब होता है!"),
    ("redfish", "Isliye gehre samundar ki laal machhliyan kaali si dikhti hain!",
     "इसलिए गहरे समुंदर की लाल मछलियां काली सी दिखती हैं!"),
    ("sky", "Samundar mein aasmaan ki jhalak bhi hai, baadal hon toh grey!",
     "समुंदर में आसमान की झलक भी है, बादल हों तो ग्रे!"),
    ("colors", "Nanhe paudhe paani ko hara karte hain, nadi ki mitti bhoora!",
     "नन्हे पौधे पानी को हरा करते हैं, नदी की मिट्टी भूरा!"),
    ("home", "Badon ke saath, glass aur samundar ka rang dekho! Gehre paani se door rehna!",
     "बड़ों के साथ, गिलास और समुंदर का रंग देखो! गहरे पानी से दूर रहना!"),
    ("quiz", "Quiz time! Samundar kaun sa rang sabse zyada wapas bhejta hai?",
     "क्विज टाइम! समुंदर कौन सा रंग सबसे ज्यादा वापस भेजता है?"),
    ("answer", "Bilkul sahi, neela rang! Shaabaash!",
     "बिल्कुल सही, नीला रंग! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"samundar", "neela", "kyun", "raaz", "sooraj", "roshni", "quiz", "safed", "saare", "rang", "laal",
             "naarangi", "peela", "pee", "gehra", "wapas", "aankhon", "glass", "thoda", "saaf", "bahut", "gehraai",
             "gayab", "machhliyan", "kaali", "aasmaan", "jhalak", "baadal", "grey", "nanhe", "paudhe", "hara", "nadi",
             "mitti", "bhoora", "badon", "door", "sahi", "shaabaash"}
ASSETS = {
    "andsea": ("File:Andaman Sea, Andaman Islands.jpg", "CC BY 4.0", "Vyacheslav Argenberg"),
    "lagoon": ("File:Havelock Island, Sandy lagoon, Andaman Islands.jpg", "CC BY 4.0", "Vyacheslav Argenberg"),
    "before": ("File:Havelock Island, Radhanagar Beach before sunset, Andaman Islands.jpg", "CC BY 4.0", "Vyacheslav Argenberg"),
    "glass": ("File:Glass-of-water.jpg", "Public domain", "Derek Jensen (Tysto)"),
    "green": ("File:Phytoplankton Bloom in the Arabian Sea.jpg", "Public domain", "Norman Kuring, NASA"),
    "brown": ("File:Sediment in the Gulf of Mexico.jpg", "Public domain", "Norman Kuring, NASA Earth Observatory"),
    "rfish": ("File:Myripristis murdjan 245355353.jpg", "CC BY 4.0", "Juraj Ahel"),
}
# NOAA Photo Library (public domain): sun = wea04134, reef = reef2184, grey = wea04672
NOAA = {
    "sun": ("wea04134", "Sunlight sparkling on a tropic sea", "Allen Shimada, NOAA"),
    "reef": ("reef2184", "Sunlight filtering down through water onto the reef", "LCDR Eric Johnson, NOAA Corps"),
    "grey": ("wea04672", "Clouds and a cloud-obscured sun over a grey ocean, Bradfield Canal, Alaska",
             "Crew and Officers of NOAA Ship FAIRWEATHER"),
}
# NOAA Ocean Exploration video (public domain): "A Dark World of Color", 2017 Mountains in the Deep: Exploring the
# Central Pacific Basin; frame sequences dfish_* (98.8-102.9 s, a red fish in the robot's lamps) and surf_*
# (103.1-108.1 s, looking up at the surface from below)
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 11, 7: 11, 11: 11}     # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {12: 0.9}                 # per-line speeds (a short line at 1.05 drops its opening words)
HOLD = {"hook": 0.1, "tease": 0.1, "sun": 0.15, "absorb": 0.25, "deep": 0.15, "glass": 0.2, "twist": 0.15,
        "redfish": 0.3, "sky": 0.15, "colors": 0.3, "home": 0.15, "quiz": 1.4, "answer": 0.25}


def music_hits(tl, kw):
    return [kw(tl, "absorb", "laal"), kw(tl, "twist", "laal")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)               # the "?" card pulls out
    put(M.pop(), kw(tl, "tease", "roshni"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.14), kw(tl, "sun", "safed"))                      # the white beam splits
    put(M.ding(0.12), kw(tl, "sun", "saare"))
    put(M.pop(), kw(tl, "absorb", "laal"), pan=-0.3)
    put(M.pop(), kw(tl, "absorb", "naarangi"))
    put(M.pop(), kw(tl, "absorb", "peela"), pan=0.3)
    put(M.whoosh(0.12), kw(tl, "absorb", "jaata"))
    put(M.whoosh(0.14), kw(tl, "deep", "gehra"))                     # the blue arrow dives
    put(M.ding(0.12), kw(tl, "deep", "wapas"))
    put(M.pop(), kw(tl, "glass", "saaf"))
    put(M.whoosh(0.12), kw(tl, "glass", "bahut") - 0.1)
    put(M.ding(0.12), kw(tl, "glass", "neela"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "jaante"))
    put(M.whoosh(0.12), kw(tl, "twist", "gehraai") - 0.25)
    put(M.scan(0.5, 0.05), kw(tl, "redfish", "laal"))
    put(M.whoosh(0.14), kw(tl, "redfish", "kaali") - 0.1)            # lamps off
    put(M.pop(), kw(tl, "sky", "aasmaan"))
    put(M.whoosh(0.12), kw(tl, "sky", "baadal"))
    put(M.pop(), kw(tl, "colors", "hara"), pan=-0.3)
    put(M.pop(), kw(tl, "colors", "bhoora"), pan=0.3)
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.ding(0.12), kw(tl, "home", "rang"))
    put(M.pop(), kw(tl, "home", "door"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(3):
        put(M.pop(0.12), kw(tl, "quiz", "kaun") + 0.15 + i * 0.15, pan=-0.3 + 0.3 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "neela") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
