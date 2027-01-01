"""Short: "Octopus ke 3 dil aur neela khoon!" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (kept simple; no shaky numbers):
  - an octopus has three hearts: two pump blood to the gills, where it takes up oxygen, and the third
    circulates the oxygen-rich blood through the rest of the body (NOAA Ocean Service, "Heartless or
    hopelessly romantic?"; PBS Nature, "Octopus")
  - its blood is blue because the oxygen carrier is hemocyanin, a copper-rich protein; our blood is red
    because its oxygen carrier, hemoglobin, contains iron (National Geographic, "In Animal Kingdom, Blood
    Comes in a Rainbow of Colors", 2015; McGill University Office for Science and Society, "Snails,
    Spiders, and Octopi all have Blue Blood", 2018; PBS Nature)
  - gills take oxygen out of the water (said as "paani se oxygen leta hai")
  - eight arms lined with suckers; the suckers carry touch and taste sensors, so an octopus tastes what
    it touches (Harvard Gazette, "Touch and taste? It's all in the suckers", 2020, on van Giesen et al.,
    Cell 2020, Harvard University; Monterey Bay Aquarium, giant Pacific octopus: suckers give "exquisite
    senses of taste and smell")
  - it can almost instantly match the colours, patterns and even textures of its surroundings (National
    Geographic, "Common Octopus"; colour cells: chromatophores, Monterey Bay Aquarium)
  - when threatened it releases a cloud of dark ink and escapes (National Geographic, "Common Octopus";
    Monterey Bay Aquarium; PBS Nature)
  - no bones: it can squeeze through any hole that is not smaller than its beak, the only hard part of
    its body (National Geographic, "Common Octopus")
"""

TITLE = "Octopus ke 3 dil aur neela khoon!"
OUT_NAME = "octopus_ke_teen_dil.mp4"
SLUG = "octopus"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Octopus ke teen dil? Neela khoon? Chalo dekhte hain!",
     "ऑक्टोपस के तीन दिल? नीला खून? चलो देखते हैं!"),
    ("hearts", "Sach mein, octopus ke teen dil hote hain!",
     "सच में, ऑक्टोपस के तीन दिल होते हैं!"),
    ("gills", "Inmein se do dil khoon ko gills mein bhejte hain, jahan khoon paani se oxygen leta hai.",
     "इनमें से दो दिल खून को गिल्स में भेजते हैं, जहाँ खून पानी से ऑक्सीजन लेता है।"),
    ("body", "Teesra dil wo khoon poore shareer mein pump karta hai!",
     "तीसरा दिल वो खून पूरे शरीर में पंप करता है!"),
    ("blue", "Sabse mazedaar baat, octopus ka khoon neela hota hai!",
     "सबसे मज़ेदार बात, ऑक्टोपस का खून नीला होता है!"),
    ("metal", "Iske khoon mein copper, yaani taambe wala hemocyanin hota hai. Isliye khoon neela!",
     "इसके खून में कॉपर, यानी ताँबे वाला हीमोसायनिन होता है। इसलिए खून नीला!"),
    ("metal", "Hamare khoon mein iron, yaani lohe wala hemoglobin hota hai. Isliye hamara khoon laal!",
     "हमारे खून में आयरन, यानी लोहे वाला हीमोग्लोबिन होता है। इसलिए हमारा खून लाल!"),
    ("suckers", "Octopus ke aath haathon par gol gol suckers hote hain. Inse ye chhookar swaad bhi le leta hai!",
     "ऑक्टोपस के आठ हाथों पर गोल गोल सकर्स होते हैं। इनसे ये छूकर स्वाद भी ले लेता है!"),
    ("hide", "Pal bhar mein ye rang aur chamdi badalkar, patthar jaisa dikhne lagta hai!",
     "पल भर में ये रंग और चमड़ी बदलकर, पत्थर जैसा दिखने लगता है!"),
    ("ink", "Khatra ho toh kaali syaahi chhodkar, jhat se bhaag jaata hai!",
     "ख़तरा हो तो काली स्याही छोड़कर, झट से भाग जाता है!"),
    ("squeeze", "Iske shareer mein haddi nahi hoti. Jahan iski chonch ghus jaaye, wahan se poora octopus nikal jaata hai!",
     "इसके शरीर में हड्डी नहीं होती। जहाँ इसकी चोंच घुस जाए, वहाँ से पूरा ऑक्टोपस निकल जाता है!"),
    ("cta", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"octopus", "teen", "dil", "neela", "khoon", "gills", "oxygen", "paani", "teesra", "shareer", "pump",
             "copper", "taambe", "hemocyanin", "iron", "lohe", "hemoglobin", "laal", "aath", "haathon", "suckers",
             "chhookar", "swaad", "rang", "chamdi", "patthar", "kaali", "syaahi", "bhaag", "haddi", "chonch",
             "poora", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "hook": ("File:Fish4028 - Flickr - NOAA Photo Library.jpg", "Public domain", "David Csepp, NOAA NMFS/AKFSC/ABL"),
    "arms": ("File:Octopus at Kelly Tarlton's.jpg", "Public domain", "Pseudopanax (English Wikipedia user)"),
    "suckers": ("File:Suckers of octopus by steve lodefink.jpg", "CC BY 2.0", "steve lodefink"),
    "reef": ("File:Reef2063 - Flickr - NOAA Photo Library.jpg", "Public domain", "Mohammed Al Momany, NOAA Photo Library"),
    "hide": ("File:Babyoctopus.jpg", "Public domain", "Bart Braun"),
    "swim": ("File:Octo2.jpg", "Public domain", "Albert Kok (Dutch Wikipedia user)"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 23, 1: 23, 2: 23, 6: 11, 10: 11, 11: 23}   # per-line seeds, chosen by speech-recognition checks (11: the series end line)
F5_SPEEDS = {2: 0.9}                   # line 2 at 1.05 slurred "bhejte" with every seed tried; slower is clearer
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
    return [kw(tl, "blue", "neela"), kw(tl, "squeeze", "nikal")]


def sfx(put, tl, kw, M):
    put(M.boom(0.35), 0.3)                                           # title slam
    put(M.pop(), kw(tl, "hook", "teen"), pan=-0.3)                   # the three hearts
    put(M.pop(), kw(tl, "hook", "neela"), pan=0.3)                   # the blue drop
    put(M.whoosh(0.2), kw(tl, "hook", "chalo") - 0.1)                # zoom in
    put(M.ding(0.14), kw(tl, "hearts", "teen"))
    put(M.pop(0.14), kw(tl, "hearts", "dil"), pan=-0.3)
    put(M.pop(0.14), kw(tl, "hearts", "dil") + 0.12)
    put(M.pop(0.14), kw(tl, "hearts", "dil") + 0.24, pan=0.3)
    put(M.scan(0.8, 0.07), kw(tl, "gills", "gills") - 0.1)
    put(M.ding(0.12), kw(tl, "gills", "oxygen"))
    put(M.pop(), kw(tl, "body", "teesra"))
    put(M.whoosh(0.14), kw(tl, "body", "poore") - 0.1, pan=0.3)      # blood flows round the body
    put(M.ding(0.16), kw(tl, "blue", "neela") + 0.1)
    put(M.pop(), kw(tl, "metal", "copper"), pan=-0.4)
    put(M.ding(0.12), kw(tl, "metal", "neela"), pan=-0.4)
    put(M.pop(), kwl(tl, "metal", 1, "iron"), pan=0.4)
    put(M.ding(0.12), kwl(tl, "metal", 1, "laal"), pan=0.4)
    put(M.pop(), kw(tl, "suckers", "aath"))
    put(M.whoosh(0.16), kw(tl, "suckers", "suckers") - 0.25)         # to the close-up
    put(M.scan(0.7, 0.07), kw(tl, "suckers", "suckers"))
    put(M.ding(0.12), kw(tl, "suckers", "swaad"))
    put(M.scan(0.9, 0.07), kw(tl, "hide", "rang"))
    put(M.ding(0.14), kw(tl, "hide", "patthar"))
    put(M.whoosh(0.2), kw(tl, "ink", "kaali"), pan=-0.2)             # ink cloud
    put(M.whoosh(0.22), kw(tl, "ink", "jhat") - 0.05, pan=0.4)       # darts away
    put(M.click(), kw(tl, "squeeze", "haddi") + 0.3)                 # bone crossed out
    put(M.pop(), kw(tl, "squeeze", "chonch"))
    put(M.whoosh(0.16), kw(tl, "squeeze", "ghus"), pan=0.3)      # squeezes through
    put(M.ding(0.14), kw(tl, "squeeze", "nikal") + 0.2)
    put(M.click(), kw(tl, "cta", "subscribe") + 0.55)
