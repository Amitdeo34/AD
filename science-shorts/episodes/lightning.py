"""Short: "Bijli kaise chamakti hai aur baadal kyun garajta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (kept simple; the only numbers are said with "lagbhag" and cited):
  - inside a thundercloud, ice going down meets water drops coming up; the collisions knock
    electrons loose, and the cloud fills with electric charge (negative bottom, positive top)
    (NOAA NESDIS, "What Causes Lightning and Thunder?", K-12 education; National Weather Service,
    "Understanding Lightning: Science overview": "air movements and collisions between the various
    types of precipitation"; NOAA NSSL, Severe Weather 101: Lightning Basics: ice and graupel
    collisions, positive ice up top, negative graupel in the middle). Shown as + at the top and -
    at the bottom of the cloud (the small lower positive region is left out for kids)
  - lightning is "a giant spark of electricity in the atmosphere or between the atmosphere and the
    ground" (NWS, Science overview; NSSL Lightning Basics); it is the same idea as the small static
    spark you get from a doorknob after shuffling on a carpet, only far bigger (NOAA NESDIS; NWS
    Albuquerque, "gigantic spark of static electricity"). The crackle when a woollen sweater comes
    off in winter is the same kind of small static spark
  - the air in the lightning channel "may reach as high as 50,000 degrees Fahrenheit, 5 times hotter
    than the surface of the sun" (NWS, "Understanding Lightning: Thunder"); said as "lagbhag paanch
    guna"
  - the lightning heats the air rapidly and makes it expand (explosively), which makes the sound
    of thunder (NWS, Thunder; NSSL; NOAA NESDIS)
  - we see the flash before we hear the thunder because light travels much faster than sound
    (NOAA NESDIS). Light: about 3 lakh km per second (NASA); sound in air: about 1,200 km/h, one
    kilometre every 3 seconds (NOAA JetStream, "Learning Lesson: Determining Distance to
    Thunderstorm"): light is roughly 9 lakh times faster, said as "laakhon guna"
  - counting seconds from the flash to the thunder: about 3 seconds per kilometre (NOAA JetStream;
    Australian Bureau of Meteorology, "Explainer: what is thunder?": 6 seconds = about 2 km);
    said as "har teen second, lagbhag ek kilometre"
  - safety: "When thunder roars, go indoors" (NWS Lightning Safety; IMD Meteorological Centre Raipur,
    "Thunderstorm & Lightning: Dos and Don'ts": go to a pukka house or building; do not take shelter
    under trees, particularly isolated trees; get out of and away from ponds, lakes and other
    bodies of water)
"""

TITLE = "Bijli kaise chamakti hai aur baadal kyun garajta hai?"
OUT_NAME = "bijli_kaise_chamakti_hai.mp4"
SLUG = "lightning"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Bijli kaise chamakti hai? Baadal kyun garajta hai? Chalo dekhte hain!",
     "बिजली कैसे चमकती है? बादल क्यों गरजता है? चलो देखते हैं!"),
    ("cloud", "Toofani baadal mein barf ke nanhe tukde aur paani ki boondein upar neeche udti rehti hain.",
     "तूफ़ानी बादल में बर्फ़ के नन्हे टुकड़े और पानी की बूँदें ऊपर नीचे उड़ती रहती हैं।"),
    ("charge", "Inki takkar aur ragad se baadal mein electric charge jama ho jaata hai!",
     "इनकी टक्कर और रगड़ से बादल में इलेक्ट्रिक चार्ज जमा हो जाता है!"),
    ("spark", "Charge bahut zyada ho jaaye, toh zabardast spark nikalta hai. Yahi hai bijli!",
     "चार्ज बहुत ज़्यादा हो जाए, तो ज़बरदस्त स्पार्क निकलता है। यही है बिजली!"),
    ("sweater", "Sweater utaarte waqt chat chat hoti hai na? Wo nanha spark hai, aur bijli uska bahut bada bhai!",
     "स्वेटर उतारते वक़्त चट चट होती है ना? वो नन्हा स्पार्क है, और बिजली उसका बहुत बड़ा भाई!"),
    ("hot", "Bijli apne raaste ki hawa ko Suraj ki satah se bhi lagbhag paanch guna garam kar deti hai!",
     "बिजली अपने रास्ते की हवा को सूरज की सतह से भी लगभग पाँच गुना गरम कर देती है!"),
    ("boom", "Itni garmi se hawa achanak tezi se phailti hai, aur zordaar aawaz goonjti hai. Yahi hai garaj!",
     "इतनी गर्मी से हवा अचानक तेज़ी से फैलती है, और ज़ोरदार आवाज़ गूँजती है। यही है गरज!"),
    ("race", "Chamak pehle dikhti hai, garaj baad mein, kyunki roshni aawaz se laakhon guna tez chalti hai!",
     "चमक पहले दिखती है, गरज बाद में, क्योंकि रोशनी आवाज़ से लाखों गुना तेज़ चलती है!"),
    ("count", "Agli baar chamak dikhe, toh second gino! Har teen second, lagbhag ek kilometre ki doori.",
     "अगली बार चमक दिखे, तो सेकंड गिनो! हर तीन सेकंड, लगभग एक किलोमीटर की दूरी।"),
    ("safe", "Yaad rakhna, jab baadal garje, toh ghar ke andar chalo!",
     "याद रखना, जब बादल गरजे, तो घर के अंदर चलो!"),
    ("safe", "Akele khade oonche ped ke neeche mat ruko, aur paani se door raho.",
     "अकेले खड़े ऊँचे पेड़ के नीचे मत रुको, और पानी से दूर रहो।"),
    ("cta", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"bijli", "chamakti", "baadal", "garajta", "toofani", "barf", "tukde", "paani", "boondein", "upar",
             "neeche", "takkar", "ragad", "electric", "charge", "zabardast", "spark", "sweater", "chat", "nanha",
             "bhai", "suraj", "satah", "paanch", "guna", "garam", "garmi", "hawa", "phailti", "aawaz", "garaj",
             "chamak", "roshni", "laakhon", "tez", "second", "gino", "teen", "kilometre", "doori", "ghar", "andar",
             "ped", "door", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "hook": ("File:A great flash thunderstorm picture.jpg", "CC0", "FelixMittermeier (via Pixabay)"),
    "cloud": ("File:Lightning in Dallas 2015.jpg", "Public domain",
              "Mitchel Coombs, NOAA Weather in Focus Photo Contest 2015 (NOAA Photo Library con00033)"),
    "bolt": ("File:Multiple cloud-to-cloud and cloud-to-ground lightning strokes - NOAA.jpg", "Public domain",
             "NOAA Photo Library, OAR/ERL/National Severe Storms Laboratory (nssl0012)"),
    "city": ("File:FEMA - 2714 - Photograph by NOAA News Photo.jpg", "Public domain", "NOAA News Photo (FEMA Photo Library)"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 23, 3: 23, 6: 23, 7: 23, 8: 7, 9: 23, 10: 23, 11: 23}   # per-line seeds, chosen by speech-recognition checks (11: the series end line)
F5_SPEEDS = {1: 0.9, 8: 0.9, 9: 0.9}    # 1 dropped the "t" of udti, 8 merged "dikhe toh second", 9 lost "yaad rakhna" at 1.05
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
    return [kw(tl, "spark", "zabardast") + 0.15, kw(tl, "boom", "garaj")]


def sfx(put, tl, kw, M):
    put(M.boom(0.35), 0.3)                                           # title slam
    put(M.whoosh(0.2), kw(tl, "hook", "baadal") - 0.1, pan=-0.3)
    put(M.boom(0.25), kw(tl, "hook", "garajta"))                     # a soft rumble, not a crack
    put(M.whoosh(0.2), kw(tl, "hook", "chalo") - 0.1)                # zoom in
    put(M.scan(0.8, 0.08), kw(tl, "cloud", "barf") - 0.2)            # the lens opens
    put(M.pop(), kw(tl, "cloud", "boondein"), pan=0.4)
    put(M.whoosh(0.16), kw(tl, "cloud", "upar") - 0.1, pan=-0.3)
    put(M.pop(), kw(tl, "charge", "takkar"), pan=-0.3)
    put(M.pop(), kw(tl, "charge", "takkar") + 0.25, pan=0.3)
    put(M.pop(), kw(tl, "charge", "ragad"), pan=-0.2)
    put(M.scan(1.0, 0.08), kw(tl, "charge", "electric") - 0.1)       # the charges gather
    put(M.ding(0.12), kw(tl, "charge", "charge"))
    put(M.scan(0.9, 0.08), kw(tl, "spark", "bahut"))                 # the meter fills
    put(M.boom(0.3), kw(tl, "spark", "zabardast") + 0.15)            # the strike
    put(M.ding(0.14), kw(tl, "spark", "yahi"))
    put(M.click(), kw(tl, "sweater", "chat"), pan=-0.4)
    put(M.click(), kw(tl, "sweater", "chat") + 0.25, pan=0.4)
    put(M.pop(), kw(tl, "sweater", "nanha"), pan=0.4)
    put(M.whoosh(0.18), kw(tl, "sweater", "bijli") - 0.1)
    put(M.ding(0.14), kw(tl, "sweater", "bhai"))
    put(M.pop(), kw(tl, "hot", "suraj"), pan=0.4)
    for i in range(5):                                               # five little suns pop in
        put(M.pop(0.1), kw(tl, "hot", "paanch") + 0.12 * i, pan=-0.4 + 0.2 * i)
    put(M.ding(0.14), kw(tl, "hot", "garam"))
    put(M.whoosh(0.2), kw(tl, "boom", "phailti") - 0.1)              # the air pushes out
    put(M.boom(0.3), kw(tl, "boom", "aawaz"))
    put(M.ding(0.12), kw(tl, "race", "chamak") + 0.05, pan=0.4)       # the light arrives at once
    put(M.boom(0.18), kw(tl, "race", "garaj") + 0.2, pan=0.4)        # the sound arrives later
    put(M.scan(1.0, 0.08), kw(tl, "race", "laakhon") - 0.1)
    put(M.ding(0.1), kw(tl, "count", "chamak"))
    for i in range(3):                                               # one, two, three
        put(M.click(), kw(tl, "count", "gino") + 0.15 + 0.5 * i)
    put(M.ding(0.14), kw(tl, "count", "kilometre"))
    put(M.ding(0.14), kw(tl, "safe", "ghar"))
    put(M.click(), kwl(tl, "safe", 1, "ped") + 0.25, pan=-0.4)
    put(M.click(), kwl(tl, "safe", 1, "paani") + 0.25, pan=0.4)
    put(M.click(), kw(tl, "cta", "subscribe") + 0.55)
