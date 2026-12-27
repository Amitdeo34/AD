"""Short: "Din mein taare kahan chale jaate hain?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
Facts used (checked against reliable sources):
- The stars are still in the sky during the day; we cannot see them because the sky is too bright. NASA, "Why Can
  You See the Moon During the Day? We Asked a NASA Scientist: Episode 19": "unlike the stars which are also still up
  there during the day but we can't see them because the sky is too bright". UC Berkeley Space Sciences Laboratory,
  Space Weather Explorers, "Daily motion": "The stars are still up there, they are just too dim to see through the
  bright, sunlit sky."
- The day sky is bright because the air scatters sunlight all over the sky. NASA Space Place, "Why Is the Sky
  Blue?": "Sunlight reaches Earth's atmosphere and is scattered in all directions by all the gases and particles in
  the air." StarDate (The University of Texas McDonald Observatory), "Why aren't stars visible in the daytime?": the
  light-scattering properties of our atmosphere spread sunlight across the sky, so finding a faint star is like
  finding one snowflake in a snowstorm. The voice says "hawa chaaron taraf bikher deti hai" (the air spreads it
  everywhere) and "taaron ki halki roshni is chamak mein kho jaati hai" (the faint starlight is lost in the glare).
- Day and night: the Earth spins; at night our side of the Earth faces away from the Sun. NASA StarChild, "Why is
  there day and night?": "When where you are is pointed toward the Sun, it is day." "Then the Earth rotates you away
  from the Sun, and it is night." UC Berkeley SSL, "Daily motion": "The Earth always has a day and night side, and
  as the Earth spins once per day we move in and out of the sunlight."
- Twist: the Sun is a star, the closest one to us. NASA Space Place, "All About the Sun": "A star is a hot, glowing
  ball of gas." and "The light of daytime comes from our closest star: the Sun." NASA Science, "Sun: Facts": the Sun
  is a yellow dwarf star and the only star in our solar system.
- Safety: never look at the Sun, not even with dark sunglasses, binoculars or a telescope. NASA Science, "Eclipses:
  Safety": "regular sunglasses, no matter how dark, are not safe for viewing the Sun"; looking at the Sun through a
  camera lens, binoculars or a telescope without a special-purpose solar filter causes severe eye injury. The video
  never shows anyone looking at the Sun or pointing binoculars or a telescope at it; the sunglasses, binoculars and
  telescope are small drawings, each crossed out.
- Home activity (with a grown-up): after sunset, in a safe courtyard, park or a roof with a railing, watch the sky
  get darker and count the stars as they come out.
- Not claimed: exact numbers; that stars "go" anywhere (the quiz answer is that they stay where they are).
- NOAA SciJinks was not reachable from this build machine, so NASA Space Place, NASA StarChild, StarDate (UT
  McDonald Observatory) and UC Berkeley SSL are used for the sky facts.
Visuals: real photos and clips (a day sky over Mumbai, the Milky Way over Kashmir, a hazy Mumbai skyline, a starry
sky, the Milky Way over hills, a person far away as a dark outline under the Milky Way, a NASA photo from the space
station of Earth going from day into night, a NASA telescope photo of the Sun, an ESO night-sky time-lapse, and a
day-to-night sky time-lapse over houses) with clean drawn graphics: a DIAGRAM of sunlight being scattered by the air,
a DIAGRAM of the Earth with a day side facing the Sun and a night side facing the stars, drawn star markers (labelled
DRAWING), a sun drawing, an eye with a "no" sign, crossed-out sunglasses / binoculars / telescope drawings, labels,
ticks, crosses and quiz cards.
Photos and clips: Wikimedia Commons (public domain / CC0, CC BY 3.0, CC BY 4.0), each licence checked on its file
page; full credits in episodes/stars_day_credits.txt.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""
TITLE = "Din mein taare kahan chale jaate hain?"
OUT_NAME = "din_mein_taare_kahan_chale_jaate_hain.mp4"
SLUG = "stars_day"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Din mein taare kahan chale jaate hain?",
     "दिन में तारे कहां चले जाते हैं?"),
    ("tease", "Jawaab sunkar hairaan ho jaoge! End mein quiz bhi hai!",
     "जवाब सुनकर हैरान हो जाओगे! एंड में क्विज भी है!"),
    ("there", "Taare din mein bhi aasmaan mein wahin hote hain!",
     "तारे दिन में भी आसमान में वहीं होते हैं!"),
    ("scatter", "Sooraj ki roshni ko hawa chaaron taraf bikher deti hai, isliye aasmaan chamakta hai!",
     "सूरज की रोशनी को हवा चारों तरफ बिखेर देती है, इसलिए आसमान चमकता है!"),
    ("faint", "Taaron ki halki roshni is chamak mein kho jaati hai!",
     "तारों की हल्की रोशनी इस चमक में खो जाती है!"),
    ("night", "Dharti ghoomti hai, raat ko hamara hissa sooraj se ulti taraf hota hai!",
     "धरती घूमती है, रात को हमारा हिस्सा सूरज से उल्टी तरफ होता है!"),
    ("dark", "Aasmaan kaala ho jaata hai, aur taare chamakne lagte hain!",
     "आसमान काला हो जाता है, और तारे चमकने लगते हैं!"),
    ("twist", "Kya aap jaante ho? Sooraj bhi ek taara hai, hamara sabse paas wala taara!",
     "क्या आप जानते हो? सूरज भी एक तारा है, हमारा सबसे पास वाला तारा!"),
    ("home", "Ghar par dekho! Sooraj doobne ke baad, badon ke saath taare gino!",
     "घर पर देखो! सूरज डूबने के बाद, बड़ों के साथ तारे गिनो!"),
    ("safe", "Sooraj ko kabhi mat dekhna, kaala chashma, doorbeen ya telescope lagaakar bhi nahi!",
     "सूरज को कभी मत देखना, काला चश्मा, दूरबीन या टेलिस्कोप लगाकर भी नहीं!"),
    ("quiz", "Quiz time! Din mein taare kahan jaate hain, chhup jaate hain ya wahin rehte hain?",
     "क्विज टाइम! दिन में तारे कहां जाते हैं, छुप जाते हैं या वहीं रहते हैं?"),
    ("answer", "Bilkul sahi! Taare wahin rehte hain, bas din mein dikhte nahi! Shaabaash!",
     "बिल्कुल सही! तारे वहीं रहते हैं, बस दिन में दिखते नहीं! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"din", "taare", "kahan", "hairaan", "quiz", "wahin", "aasmaan", "sooraj", "roshni", "hawa", "chaaron",
             "bikher", "chamakta", "halki", "chamak", "kho", "dharti", "ghoomti", "raat", "ulti", "kaala",
             "chamakne", "taara", "sabse", "paas", "doobne", "badon", "gino", "kabhi", "mat", "chashma", "doorbeen",
             "telescope", "nahi", "chhup", "rehte", "bilkul", "sahi", "shaabaash"}
ASSETS = {
    "mumsea": ("File:Skyline of Mumbai from sea link.jpg", "CC0", "Creater903a"),
    "msat": ("File:Milky way as seen from Satsar camsite,Ganderbal district, Kashmir 02.jpg", "CC BY 4.0", "Rohit Sharma"),
    "mumbb": ("File:Mumbai, India, Back Bay, Mumbai city skyline.jpg", "CC BY 4.0", "Vyacheslav Argenberg"),
    "starry2": ("File:Starry sky2.jpg", "CC0", "TBOE PC Ohm"),
    "dayinto": ("File:From Day Into Night.jpg", "Public domain", "Christina Hammock Koch, NASA"),
    "ap2": ("File:Astrophotography 2 (33359501668).jpg", "Public domain", "ravi sehgal"),
    "sunsdo": ("File:The sun is an MHD system that is not well understood- 2013-04-9 14-29.jpg",
               "Public domain", "NASA/SDO"),
    "astro": ("File:Astro Spirituality.jpg", "CC BY 4.0", "Sujeet Singh"),
    "ourmw": ("File:Our milkay way.jpg", "CC BY 4.0", "Abhinavkumar12"),
}
CLIPS = {"ESO - Night-time time-lapse at Cerro Armazones (by).ogv": ("CC BY 4.0", "ESO/S. Brunier"),
         "Southern sky time-lapse.webm": ("CC BY 3.0", "Carlos Pena")}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {8: 3, 9: 3, 10: 11}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "there": 0.15, "scatter": 0.15, "faint": 0.15, "night": 0.15, "dark": 0.15,
        "twist": 0.15, "home": 0.1, "safe": 0.1, "quiz": 1.25, "answer": 0.15}


def music_hits(tl, kw):
    return [kw(tl, "scatter", "bikher"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.whoosh(0.16), kw(tl, "hook", "taare") - 0.15)              # day -> night wipe
    put(M.ding(0.1), kw(tl, "hook", "kahan"))
    put(M.whoosh(0.12), kw(tl, "tease", "hairaan") - 0.2)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "there", "din"))
    put(M.ding(0.12), kw(tl, "there", "wahin"))
    put(M.whoosh(0.12), kw(tl, "scatter", "roshni"))
    put(M.pop(0.12), kw(tl, "scatter", "bikher"))
    put(M.ding(0.1), kw(tl, "scatter", "chamakta"))
    put(M.pop(), kw(tl, "faint", "halki"))
    put(M.whoosh(0.1), kw(tl, "faint", "kho"))
    put(M.whoosh(0.12), kw(tl, "night", "ghoomti"))
    put(M.pop(), kw(tl, "night", "raat"))
    put(M.pop(0.12), kw(tl, "night", "ulti"))
    put(M.whoosh(0.12), kw(tl, "dark", "kaala"))
    put(M.ding(0.12), kw(tl, "dark", "taare"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.boom(0.12), kw(tl, "twist", "taara"))
    put(M.ding(0.12), kw(tl, "twist", "paas"))
    put(M.pop(), kw(tl, "home", "doobne"))
    put(M.pop(), kw(tl, "home", "badon"))
    for i in range(3):                                               # counting stars
        put(M.pop(0.1), kw(tl, "home", "gino") + 0.15 + i * 0.22)
    put(M.boom(0.12), kw(tl, "safe", "mat"))
    put(M.pop(0.12), kw(tl, "safe", "kaala"))
    put(M.pop(0.12), kw(tl, "safe", "doorbeen"))
    put(M.pop(0.12), kw(tl, "safe", "telescope"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "chhup"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "wahin"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
