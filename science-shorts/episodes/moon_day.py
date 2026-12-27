"""Short: "Din mein chaand kyun dikhta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (kept simple for kids, shaky numbers marked "lagbhag"):
- The Moon makes no light of its own. Sunlight falls on it and bounces off; that is the moonlight we see.
  (NASA Science, "Moon Phases"; NASA, "Why Can You See the Moon During the Day? We Asked a NASA Scientist", Episode 19)
- The Moon is bright enough to be seen in the blue daytime sky. The stars are still there in the day, but they are
  too faint to see in the bright daytime sky. (NASA, Episode 19; Washington State University, Ask Dr. Universe,
  "Why can we sometimes see the Moon during the day?", 25 Sep 2025)
- The Moon goes round the Earth about once a month (about 27.3 days; new moon to new moon about 29.5 days).
  The line says "lagbhag ek mahine". (NASA Science, "Moon Phases")
- The Moon rises about 50 minutes later each day, on average; the gap changes through the year, so the line says
  "lagbhag 50 minute". (NASA Science, "Skywatching FAQ")
- So on many days the Moon and the Sun are both up in the sky together. (NASA, Episode 19; Ask Dr. Universe 2025)
- Around new moon (amavasya) the Moon is between the Earth and the Sun: it is close to the Sun in the sky, its lit
  side faces away from us, and it is lost in the Sun's glare. (NASA Science, "Moon Phases")
- About a week after new moon the Moon is half lit (first quarter) and is up in the afternoon sky. The home line
  says "lagbhag ek hafte baad, dopahar mein". (Ask Dr. Universe 2025; NASA Science, "Moon Phases")
- Safety: never look at the Sun, not even for a moment; even a quick look can hurt the eyes. (NASA Science,
  "Eclipses: Safety")
- The clocks in the twist (6:00, 6:50, 7:40) are an example only, marked "MISAAL"; real moonrise times change.
- The Sun is only ever a drawn icon. There are no photos of the Sun, so nothing invites looking at it.

Sources:
- NASA, "Why Can You See the Moon During the Day? We Asked a NASA Scientist: Episode 19":
  https://www.nasa.gov/solar-system/why-can-you-see-the-moon-during-the-day-we-asked-a-nasa-scientist-episode-19/
- NASA Science, "Moon Phases": https://science.nasa.gov/moon/moon-phases/
- NASA Science, "Skywatching FAQ": https://science.nasa.gov/skywatching/faq/
- Washington State University, Ask Dr. Universe (2025):
  https://askdruniverse.wsu.edu/2025/09/25/can-sometimes-see-moon-day/
- NASA Science, "Eclipses: Safety": https://science.nasa.gov/eclipses/safety/

Left out on purpose: the exact orbit numbers (27.3 and 29.5 days), why the Moon looks bigger near the horizon,
eclipses, and anything that repeats moon_phases.py or moon_face.py.

Photos: Wikimedia Commons, Public domain / CC0 / CC BY only (see moon_day_credits.txt and ASSETS below).
"""

TITLE = "Din mein chaand kyun dikhta hai?"
OUT_NAME = "din_mein_chaand_kyun_dikhta_hai.mp4"
SLUG = "moon_day"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Din mein chaand kyun dikhta hai?",
     "दिन में चांद क्यों दिखता है?"),
    ("tease", "Iska raaz sooraj ki roshni mein hai! End mein quiz bhi hai!",
     "इसका राज सूरज की रोशनी में है! एंड में क्विज भी है!"),
    ("light", "Chaand ki apni roshni nahi hai, us par sooraj ki roshni padti hai!",
     "चांद की अपनी रोशनी नहीं है, उस पर सूरज की रोशनी पड़ती है!"),
    ("bright", "Chaand itna chamakdaar hai ki din mein bhi dikhta hai, par taare nahi dikhte!",
     "चांद इतना चमकदार है कि दिन में भी दिखता है, पर तारे नहीं दिखते!"),
    ("orbit", "Chaand lagbhag ek mahine mein Dharti ka chakkar lagaata hai!",
     "चांद लगभग एक महीने में धरती का चक्कर लगाता है!"),
    ("twist", "Kya aap jaante ho? Chaand roz lagbhag 50 minute der se nikalta hai!",
     "क्या आप जानते हो? चांद रोज लगभग पचास मिनट देर से निकलता है!"),
    ("same", "Isliye kai din chaand aur sooraj saath saath dikhte hain!",
     "इसलिए कई दिन चांद और सूरज साथ साथ दिखते हैं!"),
    ("newmoon", "Amavasya ke aas paas chaand sooraj ke paas hota hai, aur nahi dikhta!",
     "अमावस्या के आस पास चांद सूरज के पास होता है, और नहीं दिखता!"),
    ("home", "Ghar par dekho! Amavasya ke lagbhag ek hafte baad, dopahar mein aadha chaand dhoondho!",
     "घर पर देखो! अमावस्या के लगभग एक हफ्ते बाद, दोपहर में आधा चांद ढूंढो!"),
    ("safe", "Dhyaan rakho, sooraj ki taraf kabhi mat dekhna, ek pal ke liye bhi nahi!",
     "ध्यान रखो, सूरज की तरफ कभी मत देखना, एक पल के लिए भी नहीं!"),
    ("quiz", "Quiz time! Chaand ki roshni kahan se aati hai, apni ya sooraj ki?",
     "क्विज टाइम! चांद की रोशनी कहां से आती है, अपनी या सूरज की?"),
    ("answer", "Bilkul sahi! Chaand sooraj ki roshni se chamakta hai! Shaabaash!",
     "बिल्कुल सही! चांद सूरज की रोशनी से चमकता है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'apni', 'dharti', 'dhyaan', 'taare', 'dhoondho', 'chamakta', 'dopahar', 'lagbhag', 'chhup', 'chaand', 'din', 'dikhta', '50', 'hafte', 'aadha', 'raaz', 'der', 'saath', 'sahi', 'shaabaash', 'chakkar', 'roshni', 'mahine', 'roz', 'pal', 'minute', 'bilkul', 'chamakdaar', 'nahi', 'aasmaan', 'quiz', 'sooraj', 'amavasya', 'kabhi'}
ASSETS = {
    "ist": ("File:Moon Visible in Daylight 1230 am ist.jpg", "CC BY 4.0", "Dreamora96x"),
    "tele": ("File:Moon During Daylight.jpg", "CC0", "TheRockGraduate"),
    "cres": ("File:Crescent Moon, 2021-06-16.jpg", "CC0", "Cbaile19"),
    "palm": ("File:Moon... Palm... Horse... - panoramio.jpg", "CC BY 3.0", "Hadi Karimi"),
    "rise": ("File:Moon rising over trees at Lake Andes National Wildlife Refuge in South Dakota (53758168490).jpg",
             "Public domain", "USFWS Mountain Prairie"),
    "stars": ("File:Night Sky Over Chisos Mountains (de3b5b2d-7015-4ca5-871b-4da5a8858774).jpg", "Public domain",
              "NPS Photo"),
    "icres": ("File:A waning crescent moon hangs against the black of space (iss071e407666).jpg", "Public domain",
              "NASA Johnson Space Center"),
    "iwax": ("File:A waxing gibbous moon (iss071e092177).jpg", "Public domain", "NASA Johnson Space Center"),
    "iglow": ("File:A full Moon with Earth's blue glow beneath it (53253451849).jpg", "Public domain",
              "NASA Johnson Space Center"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {8: 0.9, 9: 0.9, 10: 0.9}   # per-line speeds
# 8 (home): at 1.05 "आधा चांद ढूंढो" came out slurred (medium: "आदा चान दून्डोंगो"); at 0.9 medium hears "आधा चांद ढूँडो"
# 9 (safe): at 1.05 the line-start "ध्यान रखो" was dropped (both models); at 0.9 medium hears every word, "कभी मत देखना" too
# 10 (quiz): at 0.9 medium hears "क्विज टाइम" (at 1.05: "Quidge Time")
HOLD = {'hook': 0.1, 'tease': 0.1, 'light': 0.2, 'bright': 0.2, 'orbit': 0.2, 'twist': 0.25, 'same': 0.2, 'newmoon': 0.2, 'home': 0.15, 'safe': 0.15, 'quiz': 1.4, 'answer': 0.2}


def music_hits(tl, kw):
    return [kw(tl, "light", "sooraj"), kw(tl, "twist", "50")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "dikhta"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)
    put(M.ding(0.12), kw(tl, "tease", "sooraj"))
    put(M.pop(), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "light", "apni"))
    put(M.whoosh(0.12), kw(tl, "light", "sooraj") - 0.1)
    put(M.ding(0.12), kw(tl, "light", "padti"))
    put(M.pop(), kw(tl, "bright", "chamakdaar"))
    put(M.whoosh(0.12), kw(tl, "bright", "taare") - 0.2)
    put(M.pop(0.12), kw(tl, "bright", "dikhte"))
    put(M.pop(), kw(tl, "orbit", "mahine"))
    put(M.whoosh(0.12), kw(tl, "orbit", "chakkar"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.click(0.3), kw(tl, "twist", "roz"))
    put(M.click(0.3), kw(tl, "twist", "roz") + 0.45)
    put(M.click(0.3), kw(tl, "twist", "roz") + 0.9)
    put(M.ding(0.14), kw(tl, "twist", "50"))
    put(M.pop(), kw(tl, "same", "kai"))
    put(M.pop(), kw(tl, "same", "sooraj"))
    put(M.ding(0.12), kw(tl, "same", "saath"))
    put(M.pop(), kw(tl, "newmoon", "amavasya"))
    put(M.whoosh(0.12), kw(tl, "newmoon", "hota"))
    put(M.boom(0.14), kw(tl, "newmoon", "nahi"))
    put(M.pop(), kw(tl, "home", "ghar"))
    put(M.pop(), kw(tl, "home", "hafte"))
    put(M.pop(), kw(tl, "home", "dhoondho"))
    put(M.pop(), kw(tl, "safe", "dhyaan"))
    put(M.boom(0.14), kw(tl, "safe", "sooraj") + 0.15)
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "apni"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "sooraj"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
