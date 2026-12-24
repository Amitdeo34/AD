"""Short: "Jwalamukhi kaise phatta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used:
  - a volcano is an opening (a vent) in the Earth's crust where molten rock, gas and ash (tephra) come out onto
    the surface (USGS Volcano Hazards Program, "About Volcanoes": "Volcanoes are openings, or vents where lava,
    tephra (small rocks), and steam erupt onto the Earth's surface")
  - molten rock below the surface is called magma; once it erupts from a volcano it is called lava (USGS Volcano
    Hazards Program, "About Volcanoes")
  - gas dissolved in the magma builds pressure and pushes the magma up, like the gas in a shaken soda bottle
    (USGS Volcano Hazards Program, "About Volcanoes"; USGS and National Park Service teaching activity "Soda
    Bottle Volcano"); the soda bottle is used as an idea only, no experiment is shown
  - lava is about 700 to 1200 degrees Celsius: red lava about 600-800 C, orange about 800-1000 C, yellow about
    1000-1200 C; Kilauea's lava about 1170 C (USGS FAQ, "How hot is a Hawaiian volcano?"; USGS Hawaiian
    Volcano Observatory, Volcano Watch); said as "lagbhag 700 se 1200 degree Celsius"
  - lava cools into new black rock (said as "naya kaala patthar"); the Hawaiian Islands were built by volcanoes, and lava flowing into the sea
    still adds new land (USGS, "Hawaiian Volcanoes" (pubs.usgs.gov/gip/hawaii); USGS image caption, Kilauea ocean
    entry: lava had added about 100 hectares of new land to the Island of Hawai'i)
  - Barren Island in the Andaman Sea is India's only active volcano (Incredible India, Ministry of Tourism,
    Government of India, "Barren Island": South Asia's only active volcano; NASA Earth Observatory, "Barren
    Island Volcano": the only historically active volcano in the arc between Sumatra and Myanmar)
  - twist: Olympus Mons on Mars stands about 26 km above the plains around it, about three times as tall as
    Mount Everest, the tallest volcano in the solar system (NASA Jet Propulsion Laboratory, image caption
    "Olympus Mons", Mars Odyssey); said as "lagbhag 3 guna"
  - kid-safe: no victims, no houses, no damage; lava flows, fountains, a distant ash column and new black rock
  - left out: eruption deaths, volcano types, plate tectonics

Clips: short parts of the USGS video "Volcano Lava Sample" (public domain), only the shots of lava with no
people in them, saved as frame sequences assets/volcano/<key>_000.jpg ... (see CLIPS).

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Jwalamukhi kaise phatta hai?"
OUT_NAME = "jwalamukhi_kaise_phatta_hai.mp4"
SLUG = "volcano"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Jwalamukhi aakhir kaise phatta hai?",
     "ज्वालामुखी आखिर कैसे फटता है?"),
    ("tease", "Dharti ka garam raaz! Aur end mein quiz bhi hai!",
     "धरती का गरम राज! और एंड में क्विज भी है!"),
    ("what", "Jwalamukhi dharti mein ek raasta hai, jahan se pighli chattan, gas aur raakh bahar aate hain!",
     "ज्वालामुखी धरती में एक रास्ता है, जहाँ से पिघली चट्टान, गैस और राख बाहर आते हैं!"),
    ("magma", "Zameen ke neeche, ise magma kehte hain, aur bahar aakar lava!",
     "जमीन के नीचे, इसे मैग्मा कहते हैं, और बाहर आकर लावा!"),
    ("gas", "Magma mein bhari gas, soda ki bottle jaisa dabaav banakar, use upar dhakelti hai!",
     "मैग्मा में भरी गैस, सोडा की बोतल जैसा दबाव बनाकर, उसे ऊपर धकेलती है!"),
    ("hot", "Lava bahut garam hota hai, lagbhag 700 se 1200 degree Celsius!",
     "लावा बहुत गरम होता है, लगभग सात सौ से बारह सौ डिग्री सेल्सियस!"),
    ("rock", "Thanda hokar lava, naya kaala patthar banta hai! Hawaii ke dweep bhi aise hi bane!",
     "ठंडा होकर लावा, नया काला पत्थर बनता है! हवाई के द्वीप भी ऐसे ही बने!"),
    ("india", "Bharat ka ek hi jaagta jwalamukhi, Andaman ke paas Barren Island par hai!",
     "भारत का एक ही जागता ज्वालामुखी, अंडमान के पास बैरन आइलैंड पर है!"),
    ("twist", "Kya aap jaante ho? Mangal grah ka Olympus Mons, Everest se lagbhag 3 guna ooncha jwalamukhi hai!",
     "क्या आप जानते हो? मंगल ग्रह का ओलंपस मॉन्स, एवरेस्ट से लगभग तीन गुना ऊंचा ज्वालामुखी है!"),
    ("quiz", "Quiz time! Zameen ke neeche pighli chattan ko kya kehte hain, magma ya lava?",
     "क्विज टाइम! जमीन के नीचे पिघली चट्टान को क्या कहते हैं, मैग्मा या लावा?"),
    ("answer", "Magma! Bahar aate hi, wahi lava ban jaata hai!",
     "मैग्मा! बाहर आते ही, वही लावा बन जाता है!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"jwalamukhi", "phatta", "garam", "raaz", "quiz", "raasta", "pighli", "chattan", "gas", "raakh",
             "magma", "lava", "soda", "bottle", "dabaav", "upar", "700", "1200", "celsius", "thanda", "naya", "kaala", "patthar",
             "hawaii", "dweep", "bharat", "jaagta", "andaman", "barren", "island", "mangal", "olympus", "mons",
             "everest", "3", "guna"}
ASSETS = {
    # Wikimedia Commons photos: licence checked through the Commons API (PD, CC0 or CC BY only).
    "fountain": ("File:Lava fountain from Kīlauea's ongoing summit eruption (96758).jpg", "Public domain",
                 "U.S. Geological Survey, Hawaiian Volcano Observatory"),
    "pahoe": ("File:Pahoeoe fountain original.jpg", "Public domain", "Jim D. Griggs, U.S. Geological Survey"),
    "halema": ("File:Fountaining at a fissure within Halema‘uma‘u crater, January 2021.jpg", "Public domain",
               "M. Patrick, U.S. Geological Survey"),
    "dome": ("File:Lava fountain dome 2.jpg", "Public domain", "J.B. Judd, U.S. Geological Survey"),
    "ash": ("File:MSH80 eruption mount st helens 05-18-80.jpg", "Public domain", "Austin Post, U.S. Geological Survey"),
    "hawaii": ("File:Hawaje-NoRedLine.jpg", "Public domain", "Jacques Descloitres, MODIS Land Rapid Response Team, NASA GSFC"),
    "barren": ("File:Ile Barren, 1995.jpg", "Public domain", "NASA"),
    "sat": ("File:Barren Volcano, Barren Island, Andaman and Nicobar Islands, India.jpg", "CC BY 2.0", "Sentinel Hub (contains modified Copernicus Sentinel data, 2019)"),
    "olympus": ("File:Olympus Mons alt.jpg", "Public domain", "NASA (Viking orbiter image), modifications by Seddon"),
    "everest2": ("File:Everest.jpg", "CC BY 2.0", "r hyland"),
    "bubbles": ("File:2013-12-19 18-27-20 bulles.jpg", "CC BY 3.0", "Thomas Bresson"),
}
# Real clips (Wikimedia Commons, licence checked through the Commons API), saved as frame sequences
CLIPS = {
    "Volcano Lava Sample.webm": ("Public domain", "U.S. Geological Survey"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 3}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {10: 0.9}                        # per-line speeds
HOLD = {"what": 0.2, "magma": 0.3, "gas": 0.3, "hot": 0.4, "rock": 0.3, "twist": 0.4, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "magma", "bahar"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "kaise"), pan=0.3)
    put(M.boom(0.22), kw(tl, "hook", "phatta"))                      # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "garam"))                    # the "?" card pulls out
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "what", "raasta"))
    put(M.pop(0.12), kw(tl, "what", "pighli"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "what", "gas"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "what", "raakh"), pan=0.3)
    put(M.pop(), kw(tl, "magma", "magma"))
    put(M.whoosh(0.14), kw(tl, "magma", "bahar"))                    # the camera rises to the surface
    put(M.ding(0.14), kw(tl, "magma", "lava"))
    put(M.pop(0.12), kw(tl, "gas", "gas"), pan=-0.3)
    put(M.pop(), kw(tl, "gas", "soda"), pan=0.3)
    put(M.ding(0.12), kw(tl, "gas", "dabaav"))
    put(M.boom(0.22), kw(tl, "gas", "dhakelti"))
    put(M.pop(), kw(tl, "hot", "lagbhag"))
    put(M.scan(0.8, 0.05), kw(tl, "hot", "lagbhag") + 0.05)          # the counter runs
    put(M.ding(0.14), kw(tl, "hot", "1200"))
    put(M.pop(0.12), kw(tl, "rock", "kaala"))
    put(M.whoosh(0.12), kw(tl, "rock", "hawaii"))                    # the card slides to Hawaii
    put(M.boom(0.2), kw(tl, "rock", "bane"))
    put(M.pop(), kw(tl, "india", "jaagta"))
    put(M.whoosh(0.1), kw(tl, "india", "andaman"))
    put(M.ding(0.12), kw(tl, "india", "barren"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "mangal"))
    put(M.pop(0.12), kw(tl, "twist", "everest"), pan=-0.3)
    put(M.boom(0.22), kw(tl, "twist", "guna"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "magma"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "lava"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "magma"))
    put(M.pop(), kw(tl, "answer", "lava"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
