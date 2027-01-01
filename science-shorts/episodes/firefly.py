"""Short: "Jugnu kaise chamakta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (kept simple, no shaky numbers):
  - fireflies are beetles (order Coleoptera, family Lampyridae), like ladybugs (NPS, Great Smoky
    Mountains National Park: "fascinating beetles ... able to light up their abdomens")
  - the light is made in a light organ (the "lantern") in the last segments of the abdomen
  - inside it a chemical, luciferin, reacts with oxygen with the help of an enzyme, luciferase
    (ATP and magnesium also take part; left out for kids) -> light (bioluminescence)
  - "cold light": the reaction gives light with very little heat, unlike an incandescent bulb, which
    turns most of its energy into heat (NPS; Scientific American)
  - fireflies switch the light on and off to signal; each species has its own flash pattern, so males
    and females of the same species can recognise each other; in many species a flying male flashes
    and a female sitting in the grass or on the forest floor answers (NPS, Smithsonian)
  - Photinus carolinus in Great Smoky Mountains National Park (USA): thousands of fireflies flash
    in sync (NPS; National Geographic)
"""

TITLE = "Jugnu kaise chamakta hai?"
OUT_NAME = "jugnu_kaise_chamakta_hai.mp4"
SLUG = "firefly"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Na battery, na bulb! Phir bhi jugnu chamakta kaise hai? Chalo dekhte hain!",
     "ना बैटरी, ना बल्ब! फिर भी जुगनू चमकता कैसे है? चलो देखते हैं!"),
    ("beetle", "Pehle ye jaano ki jugnu asal mein ek beetle hai, ladybug ki tarah!",
     "पहले ये जानो कि जुगनू असल में एक बीटल है, लेडीबग की तरह!"),
    ("lantern", "Iske pet ke aakhri hisse mein ek chhoti si laaltain hoti hai.",
     "इसके पेट के आख़िरी हिस्से में एक छोटी सी लालटेन होती है।"),
    ("chem", "Wahan luciferin naam ka ek chemical hota hai, aur luciferase naam ka ek helper.",
     "वहाँ लूसिफ़ेरिन नाम का एक केमिकल होता है, और लूसिफ़ेरेज़ नाम का एक हेल्पर।"),
    ("chem", "Jab ye dono hawa ki oxygen se milte hain, toh roshni ban jaati hai!",
     "जब ये दोनों हवा की ऑक्सीजन से मिलते हैं, तो रोशनी बन जाती है!"),
    ("cold", "Bulb jalte-jalte garam ho jaata hai, par jugnu ki roshni mein garmi na ke barabar hoti hai.",
     "बल्ब जलते-जलते गरम हो जाता है, पर जुगनू की रोशनी में गर्मी न के बराबर होती है।"),
    ("cold", "Isliye ise thandi roshni, yaani cold light kehte hain!",
     "इसलिए इसे ठंडी रोशनी, यानी कोल्ड लाइट कहते हैं!"),
    ("code", "Jugnu apni roshni on-off karke baat karte hain. Har tarah ke jugnu ka apna flash code hota hai!",
     "जुगनू अपनी रोशनी ऑन-ऑफ़ करके बात करते हैं। हर तरह के जुगनू का अपना फ़्लैश कोड होता है!"),
    ("friends", "Ek jugnu udte hue flash karta hai, aur ghaas mein baitha doosra jugnu jawab deta hai.",
     "एक जुगनू उड़ते हुए फ़्लैश करता है, और घास में बैठा दूसरा जुगनू जवाब देता है।"),
    ("friends", "Aise wo apne saathi ko dhoondh lete hain!",
     "ऐसे वो अपने साथी को ढूँढ लेते हैं!"),
    ("sync", "Aur America ke Smoky Mountains mein toh hazaaron jugnu ek saath, ek hi taal par chamakte hain!",
     "और अमेरिका के स्मोकी माउंटेन्स में तो हज़ारों जुगनू एक साथ, एक ही ताल पर चमकते हैं!"),
    ("cta", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"jugnu", "chamakta", "beetle", "ladybug", "pet", "laaltain", "luciferin", "luciferase", "chemical",
             "helper", "oxygen", "roshni", "garam", "garmi", "thandi", "cold", "light", "onoff", "flash", "code",
             "jawab", "saathi", "hazaaron", "saath", "taal", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "night": ("File:-Светлячки.jpg", "CC BY 4.0", "Mikhail Kapychka"),
    "macro": ("File:Eastern Firefly (14430208997).jpg", "CC BY 2.0", "Katja Schulz"),
    "ladybug": ("File:Agriculture Research Service (ARS) (8411871215).jpg", "Public domain", "Jonathan Lundgren, USDA ARS"),
    "top": ("File:Photinus pyralis SERC 05-28-15 (18215657861).jpg", "CC BY 2.0",
            "Robert Aguilar, Smithsonian Environmental Research Center"),
    "belly": ("File:Firefly dorsal ventral (19885287870).jpg", "CC BY 2.0", "Aaron Pomerantz (The Next Gen Scientist)"),
    "streaks": ("File:Fireflies (35082682316).jpg", "CC BY 2.0", "Bernd Thaller"),
    "meadow": ("File:Photuris quadrifulgens - iNaturalist 135198142.jpeg", "CC BY 4.0", "John Abrams"),
    "forest": ("File:Photinus carolinus Great Smoky Mountains.jpg", "CC BY 2.0", "Niemand für Polyphemus (Flickr)"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 11, 2: 23, 3: 23, 6: 23, 7: 23, 8: 23, 11: 23}   # picked by faster-whisper checks (others: default 7)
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
    return [kwl(tl, "chem", 1, "roshni"), kw(tl, "sync", "ek")]


def sfx(put, tl, kw, M):
    put(M.boom(0.35), 0.3)                                           # title slam
    put(M.pop(), kw(tl, "hook", "battery") - 0.05, pan=-0.4)
    put(M.click(), kw(tl, "hook", "battery") + 0.2, pan=-0.4)        # crossed out
    put(M.pop(), kw(tl, "hook", "bulb") - 0.05, pan=0.4)
    put(M.click(), kw(tl, "hook", "bulb") + 0.2, pan=0.4)
    put(M.ding(0.14), kw(tl, "hook", "jugnu"))                        # the firefly lights up
    put(M.whoosh(0.2), kw(tl, "hook", "chalo") - 0.1)                # zoom in
    put(M.pop(), kw(tl, "beetle", "beetle"))
    put(M.pop(), kw(tl, "beetle", "ladybug"), pan=0.4)
    put(M.ding(0.1), kw(tl, "beetle", "tarah"))
    put(M.pop(0.12), kw(tl, "lantern", "pet"))
    put(M.scan(0.8, 0.08), kw(tl, "lantern", "aakhri") - 0.1)
    put(M.ding(0.14), kw(tl, "lantern", "laaltain"))
    put(M.pop(), kw(tl, "chem", "luciferin"), pan=-0.3)
    put(M.pop(), kw(tl, "chem", "luciferase"), pan=0.3)
    put(M.pop(), kwl(tl, "chem", 1, "oxygen"))
    put(M.whoosh(0.16), kwl(tl, "chem", 1, "milte"))
    put(M.ding(0.16), kwl(tl, "chem", 1, "roshni"))
    put(M.scan(0.9, 0.06), kw(tl, "cold", "garam") - 0.1, pan=-0.4)   # the bulb heats up
    put(M.pop(), kw(tl, "cold", "barabar"), pan=0.4)
    put(M.ding(0.12), kwl(tl, "cold", 1, "thandi"))
    put(M.pop(), kwl(tl, "cold", 1, "cold"))
    put(M.click(0.3), kw(tl, "code", "onoff"))                       # the switch
    put(M.pop(), kw(tl, "code", "flash"))
    put(M.pop(), kwl(tl, "friends", 0, "flash"), pan=-0.4)
    put(M.pop(), kwl(tl, "friends", 0, "jawab"), pan=0.4)
    put(M.ding(0.14), kwl(tl, "friends", 1, "saathi"))
    put(M.scan(1.0, 0.07), kw(tl, "sync", "america"))
    put(M.pop(), kw(tl, "sync", "hazaaron"))
    put(M.click(), kw(tl, "cta", "subscribe") + 0.55)
    put(M.pop(0.15), kw(tl, "cta", "subscribe") + 0.75)
