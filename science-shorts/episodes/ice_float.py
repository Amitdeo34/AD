"""Short: "Barf paani par kyun tairti hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used (kept simple; shaky numbers said with "lagbhag"):
  - ice floats on water because it is less dense than liquid water; in most substances the solid is
    denser (USGS Water Science School, "Water Density": "Ice is less dense than liquid water which is why
    your ice cubes float in your glass"; "In most substances solids are more dense"). Said for kids as
    "zyadatar cheezein jamne par sikudti hain, par paani jamkar phail jaata hai"
  - when water freezes its molecules line up in a regular lattice that is more spread out than the
    liquid (USGS "Water Density": "Ice has a very different structure than liquid water in that the
    molecules align themselves in a regular lattice"; "The lattice arrangement allows water molecules to be
    more spread out than in a liquid"). Said as "nanhe kan ek jaali bana lete hain, jismein khaali jagah
    hoti hai". The snowflakes are Wilson Bentley's 1902 photographs, shown only as real ice crystals
  - ice is about 9 percent less dense than water (USGS "Water Density": "Upon freezing, the density of ice
    decreases by about 9 percent"; "The density of ice is about 90 percent that of water, but that can
    vary because ice can contain air"). Said with "lagbhag"
  - about nine tenths of an iceberg is below the waterline (USGS Water Science School image page,
    "Ninety percent of an iceberg is below the waterline", credit NOAA). Said as "das mein se lagbhag nau
    hissa". The photo (NOAA's National Ocean Service, Arctic mapping mission 2012) shows the part under water
  - a lake freezes at the top and the water stays liquid below; if water were densest at the freezing
    point, "the lake could freeze from the bottom up" (USGS "Water Density"); fish live through winter
    under the ice (Center for Limnology, University of Wisconsin-Madison, "Do You Ever Wonder What Happens
    to Fish in a Frozen Lake?", 2018: "Obscured from human eyes underneath the ice lies a healthy stock of
    fish"; "They survive just fine under the ice"). The lake photos are only examples of ice on a lake
    (Gurudongmar Lake, North Sikkim, March 2009, with ice floating on it; an ice-covered reservoir in
    Oregon, USA)
  - water expands when it freezes, so containers need headspace and glass jars can break in the freezer
    (National Center for Home Food Preservation, University of Georgia, "Containers for Freezing": "leave
    extra headspace to allow for expansion of foods during freezing"; "Expansion of the liquid could cause
    the jars to break at the neck"; "Regular glass jars break easily at freezer temperatures")
  - home activity, with a grown-up: mark the water level on a plastic cup, freeze it, the ice ends above
    the mark. Never glass in the freezer
  - left out: the 4 degree Celsius density maximum, heavy ice, salt water

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Barf paani par kyun tairti hai?"
OUT_NAME = "barf_paani_par_kyun_tairti_hai.mp4"
SLUG = "ice_float"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Barf bhi toh paani hai! Phir wo paani par kyun tairti hai?",
     "बर्फ भी तो पानी है! फिर वो पानी पर क्यों तैरती है?"),
    ("glass", "Glass mein barf daalo, wo doobti nahi, upar hi tairti hai!",
     "गिलास में बर्फ डालो, वो डूबती नहीं, ऊपर ही तैरती है!"),
    ("expand", "Zyadatar cheezein jamne par sikudti hain, par paani jamkar phail jaata hai!",
     "ज्यादातर चीजें जमने पर सिकुड़ती हैं, पर पानी जमकर फैल जाता है!"),
    ("lattice", "Jamte hi paani ke nanhe kan, ek jaali bana lete hain, jismein khaali jagah hoti hai.",
     "जमते ही पानी के नन्हे कण, एक जाली बना लेते हैं, जिसमें खाली जगह होती है।"),
    ("light", "Isliye barf, paani se lagbhag 9 pratishat halki hoti hai, aur upar tairti hai!",
     "इसलिए बर्फ, पानी से लगभग नौ प्रतिशत हल्की होती है, और ऊपर तैरती है!"),
    ("berg", "Kya aap jaante ho? Samudra mein tairte iceberg ka, das mein se lagbhag nau hissa paani ke neeche hota hai!",
     "क्या आप जानते हो? समुद्र में तैरते आइसबर्ग का, दस में से लगभग नौ हिस्सा पानी के नीचे होता है!"),
    ("lake", "Sardi mein jheel upar se jamti hai, aur machhliyan neeche ke paani mein aaram se rehti hain!",
     "सर्दी में झील ऊपर से जमती है, और मछलियाँ नीचे के पानी में आराम से रहती हैं!"),
    ("home", "Ghar par dekho! Kisi bade ke saath, plastic ke cup mein paani bharo, aur nishaan lagao.",
     "घर पर देखो! किसी बड़े के साथ, प्लास्टिक के कप में पानी भरो, और निशान लगाओ।"),
    ("quiz", "Quiz time! Freezer mein jamne ke baad, barf nishaan se upar hogi ya neeche?",
     "क्विज टाइम! फ्रीजर में जमने के बाद, बर्फ निशान से ऊपर होगी या नीचे?"),
    ("answer", "Upar! Paani jamkar phail gaya. Par kaanch ka bartan freezer mein kabhi mat rakhna!",
     "ऊपर! पानी जमकर फैल गया। पर काँच का बर्तन फ्रीजर में कभी मत रखना!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"barf", "paani", "tairti", "doobti", "upar", "sikudti", "phail", "jaali", "khaali", "jagah", "halki",
             "9", "pratishat", "iceberg", "nau", "neeche", "jheel", "machhliyan", "plastic", "cup", "nishaan",
             "quiz", "freezer", "kaanch", "bade", "like", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "glass": ("File:Ice cubes on water.jpg", "CC0", "Cleiton Andrade"),
    "cubes": ("File:Thrice (16875162129).jpg", "CC0", "Michael Pardo"),
    "cloudy": ("File:Cloudy ice cubes.jpg", "CC BY 2.0", "liz west"),
    "snow": ("File:SnowflakesWilsonBentley.jpg", "Public domain", "Wilson Bentley"),
    "peng": ("File:Chinstrap penguins on a striated iceberg, South Shetland Islands, Antarctica.jpg",
             "Public domain", "NOAA Photo Library"),
    "berg": ("File:Iceberg - NOAA.jpg", "CC BY 2.0", "NOAA's National Ocean Service"),
    "lake": ("File:Gurudongmar.jpg", "Public domain", "Snthakur"),
    "frozen": ("File:Ice fishing on Poison Creek (51872092914).jpg", "Public domain", "BLM Oregon & Washington"),
    "koi": ("File:A swirl of Koi; March 2009.jpg", "CC0", "Bernard Spragg. NZ"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 11, 8: 23, 9: 11}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {9: 0.9}                        # per-line speeds
HOLD = {"quiz": 1.6}                  # extra seconds after a scene's last line (the quiz countdown)


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "expand", "phail"), kw(tl, "berg", "das")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(), kw(tl, "hook", "phir"))
    put(M.pop(0.14), kw(tl, "hook", "tairti"), pan=0.3)              # the question
    put(M.whoosh(0.12), kw(tl, "glass", "barf"))                     # push in on the cube
    put(M.ding(0.12), kw(tl, "glass", "upar"))
    put(M.pop(), kw(tl, "expand", "zyadatar"), pan=-0.3)
    put(M.scan(0.8, 0.05), kw(tl, "expand", "sikudti"), pan=-0.3)    # block shrinks
    put(M.scan(0.8, 0.05), kw(tl, "expand", "phail"), pan=0.3)       # ice block grows
    put(M.pop(), kw(tl, "lattice", "nanhe"))
    put(M.scan(1.0, 0.05), kw(tl, "lattice", "jaali"))               # the lattice builds
    put(M.ding(0.14), kw(tl, "lattice", "khaali"))
    put(M.click(0.5), kw(tl, "light", "lagbhag"))                    # the balance tips
    put(M.ding(0.14), kw(tl, "light", "halki"))
    put(M.whoosh(0.12), kw(tl, "light", "upar"))
    put(M.pop(), kw(tl, "berg", "kya"))
    put(M.pop(0.14), kw(tl, "berg", "kya") + 0.35)
    put(M.whoosh(0.16), kw(tl, "berg", "das"))                       # pull down under the water
    put(M.ding(0.14), kw(tl, "berg", "neeche"))
    put(M.pop(), kw(tl, "lake", "jheel"), pan=-0.3)
    put(M.whoosh(0.12), kw(tl, "lake", "machhliyan"))
    put(M.ding(0.12), kw(tl, "lake", "aaram"))
    put(M.pop(), kw(tl, "home", "plastic"), pan=-0.3)
    put(M.click(0.5), kw(tl, "home", "nishaan"))                     # the marker line
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "upar"))
    put(M.pop(0.12), kw(tl, "quiz", "neeche"))
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.16), kw(tl, "answer", "upar"))
    put(M.scan(0.6, 0.05), kw(tl, "answer", "phail"))
    put(M.click(0.5), kw(tl, "answer", "kaanch"))                    # the cross on glass
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
