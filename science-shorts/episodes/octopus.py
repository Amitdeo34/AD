"""Short: "Octopus ke 3 dil aur neela khoon!" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (kept simple; no shaky numbers):
  - an octopus has three hearts: two pump blood to the gills, where it takes up oxygen, and the third
    circulates the oxygen-rich blood through the rest of the body (NOAA Ocean Service, "Heartless or
    hopelessly romantic?", 2026; PBS Nature, "Octopus")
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
ASSETS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {11: 23}                   # per-line seeds, chosen by speech-recognition checks (11: the series end line)
F5_SPEEDS = {}
HOLD = {}                             # extra seconds after a scene's last line
