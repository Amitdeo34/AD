"""Short: "Sooraj ki roshni humein 8 minute purani milti hai!" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used:
  - the Sun is about 150 million km (15 crore km) from Earth (NASA Science, "Sun: Facts": "It's about 93 million
    miles (150 million kilometers) from Earth and it's our solar system's only star."); said as "lagbhag 15 crore"
  - light travels about 300,000 km (3 lakh km) every second (NASA Space Place, "What is a light-year?": "Light
    travels at a speed of 186,000 miles (or 300,000 km) per second."); said as "lagbhag 3 lakh"
  - sunlight takes about 8 minutes 20 seconds to reach Earth (Smithsonian National Air and Space Museum, "How
    Things Fly", Ask an Explainer, "How long does it take for light from the Sun to get to Earth?": "On average,
    the Sun is 150 million kilometers (93 million miles) away from Earth. This means that it takes a photon of
    light about 8 minutes and 20 seconds to travel from the Sun to Earth."; NASA Space Place, "What is a
    light-year?": "the Sun's light takes about 8.3 minutes to reach us"); said as "lagbhag 8 minute 20 second",
    so the sunshine we feel left the Sun about 8 minutes ago
  - light from the Moon takes about 1.3 seconds (NASA Science, Webb, "How does Webb see back in time?": "Despite
    our Moon's closeness, the light from it is still 1.3 seconds old by the time it reaches your eyes."); said as
    "1 second se thoda zyada"; moonlight is sunlight reflected by the Moon (NASA Science, "Moonlight": "The Moon
    does not make its own light." "'Moonlight' is actually reflected sunlight.")
  - the nearest star after the Sun, Proxima Centauri, is about 4.2-4.3 light-years away, so its light takes more
    than 4 years (NASA Space Place, "What is a light-year?": "The next closest star to us is about 4.3 light-years
    away."; NASA Webb explainer: "The nearest star is over four light-years away."); said as "4 saal se zyada"
  - safety: never look straight at the Sun, not even with sunglasses (NASA Science, "Sun: Facts": "never look
    directly at the Sun without protecting your eyes"; NASA Science, "Eclipses: Safety": "regular sunglasses, no
    matter how dark, are not safe for viewing the Sun"). Nobody is shown looking at the Sun.
  - left out: the Sun "switching off" (could frighten small children), light-years as a unit, 8.3 vs 8.33 detail

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Sooraj ki roshni humein 8 minute purani milti hai!"
OUT_NAME = "sooraj_ki_roshni_8_minute_purani.mp4"
SLUG = "sunlight_time"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Sooraj ki roshni, humein 8 minute purani kyun milti hai?",
     "सूरज की रोशनी, हमें आठ मिनट पुरानी क्यों मिलती है?"),
    ("tease", "Chalo raaz jaante hain, end mein quiz bhi hai!",
     "चलो राज जानते हैं, एंड में क्विज भी है!"),
    ("far", "Sooraj humse lagbhag 15 crore kilometer door hai!",
     "सूरज हमसे लगभग पंद्रह करोड़ किलोमीटर दूर है!"),
    ("speed", "Roshni sabse tez chalti hai, lagbhag 3 lakh kilometer har second!",
     "रोशनी सबसे तेज चलती है, लगभग तीन लाख किलोमीटर हर सेकंड!"),
    ("trip", "Phir bhi sooraj se Prithvi tak, roshni ko lagbhag 8 minute 20 second lagte hain!",
     "फिर भी सूरज से पृथ्वी तक, रोशनी को लगभग आठ मिनट बीस सेकंड लगते हैं!"),
    ("old", "Aapke haath par padi dhoop, 8 minute pehle sooraj se chali thi!",
     "आपके हाथ पर पड़ी धूप, आठ मिनट पहले सूरज से चली थी!"),
    ("twist", "Kya aap jaante ho? Chaand se roshni aane mein, bas 1 second se thoda zyada lagta hai!",
     "क्या आप जानते हो? चाँद से रोशनी आने में, बस एक सेकंड से थोड़ा ज्यादा लगता है!"),
    ("moon", "Chaand bahut paas hai! Uski chamak bhi, sooraj ki hi roshni hai!",
     "चाँद बहुत पास है! उसकी चमक भी, सूरज की ही रोशनी है!"),
    ("stars", "Baaki taaron ki roshni ko saalon lagte hain! Sabse paas wale se bhi, 4 saal se zyada!",
     "बाकी तारों की रोशनी को सालों लगते हैं! सबसे पास वाले से भी, चार साल से ज्यादा!"),
    ("quiz", "Quiz time! Kiski roshni jaldi milti hai, sooraj ki ya chaand ki?",
     "क्विज टाइम! किसकी रोशनी जल्दी मिलती है, सूरज की या चाँद की?"),
    ("answer", "Chaand ki! Chaand hamare paas hai, sooraj bahut door!",
     "चाँद की! चाँद हमारे पास है, सूरज बहुत दूर!"),
    ("safe", "Dhyaan rakhna! Sooraj ko kabhi seedha mat dekhna, dhoop ke chashme se bhi nahi!",
     "ध्यान रखना! सूरज को कभी सीधा मत देखना, धूप के चश्मे से भी नहीं!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"sooraj", "roshni", "8", "minute", "purani", "raaz", "quiz", "15", "crore", "kilometer", "tez", "3",
             "lakh", "second", "prithvi", "20", "dhoop", "pehle", "chaand", "1", "zyada", "paas", "chamak", "taaron",
             "saalon", "4", "saal", "jaldi", "door", "seedha", "chashme", "nahi", "like", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "sun": ("File:The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819.jpg",
            "Public domain", "NASA/SDO (AIA)"),
    "corona": ("File:Combined image from SOHO, Solar Dynamics Observatory and La Silla (eso1912aa).jpg", "CC BY 4.0",
               "ESO/P. Horálek/SOHO (NASA & ESA)/SDO (NASA)"),
    "earth": ("File:The Earth seen from Apollo 17.jpg", "Public domain", "NASA/Apollo 17 crew"),
    "moon": ("File:Full Moon (5836482263).jpg", "Public domain", "NASA Goddard Space Flight Center"),
    "earthrise": ("File:Earthrise over Compton crater -LRO full res.jpg", "Public domain",
                  "NASA/GSFC/Arizona State University"),
    "proxima": ("File:New shot of Proxima Centauri, our nearest neighbour (10581847073).jpg", "CC BY 2.0",
                "ESA/Hubble & NASA"),
    "rays": ("File:Sun's rays in a dense forest (Unsplash).jpg", "CC0", "Filip Varga"),
    "rays2": ("File:Sunrays in an autumn forest (Unsplash).jpg", "CC0", "Ricardo Gomez Angel"),
    "sky": ("File:My Space Ship Rock (216267149).jpeg", "CC BY 3.0", "Yosippavar"),
    "glasses": ("File:Brown shaded sunglasses.jpg", "CC BY 3.0", "Mibrahim74"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {3: 11, 4: 11, 10: 11, 11: 11}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {3: 0.9, 5: 0.9, 10: 0.9}                        # per-line speeds
HOLD = {"quiz": 1.6}                  # extra seconds after a scene's last line (the quiz countdown)


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "trip", "8"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "8"), pan=0.3)                   # the question
    put(M.pop(), kw(tl, "tease", "raaz"), pan=-0.3)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "far", "sooraj"), pan=-0.2)
    put(M.scan(1.0, 0.05), kw(tl, "far", "lagbhag"))                 # the distance line draws on
    put(M.ding(0.12), kw(tl, "far", "15"))
    put(M.whoosh(0.14), kw(tl, "speed", "tez"))
    put(M.ding(0.12), kw(tl, "speed", "3"))
    put(M.whoosh(0.12), kw(tl, "trip", "prithvi"))                      # the light pulse sets off
    put(M.boom(0.22), kw(tl, "trip", "8"))                           # 8 minute 20 second
    put(M.pop(), kw(tl, "old", "dhoop"))
    put(M.ding(0.12), kw(tl, "old", "pehle"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.ding(0.14), kw(tl, "twist", "1"))
    put(M.pop(), kw(tl, "moon", "paas"))
    put(M.whoosh(0.1), kw(tl, "moon", "chamak"))
    put(M.whoosh(0.12), kw(tl, "stars", "sabse"))
    put(M.ding(0.12), kw(tl, "stars", "4"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "sooraj"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "chaand"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "chaand"))
    put(M.pop(), kw(tl, "safe", "dhyaan"))
    put(M.pop(0.14), kw(tl, "safe", "chashme"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
