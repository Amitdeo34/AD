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
ASSETS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {11: 23}                   # per-line seeds, chosen by speech-recognition checks (11: the series end line)
F5_SPEEDS = {}
HOLD = {}                             # extra seconds after a scene's last line
