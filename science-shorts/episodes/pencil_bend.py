"""Short: "Paani mein pencil tooti hui kyun dikhti hai?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
Facts used (checked against reliable sources):
- A pencil in a glass of water looks broken or bent at the water's surface. HyperPhysics (Georgia State
  University), "Refraction of Light by Water" (hyperphysics.gsu.edu/hbase/geoopt/refr2.html): "Light entering or
  exiting a water surface is bent by refraction"; "Refraction at the water surface gives the 'broken pencil'
  effect". Optical Society of America, "Exploring the Science of Light: Bent Pencil" activity
  (osa.magnet.fsu.edu/futurescientists/intermediate/bentpencil.html): look from above and from the side.
- Light travels a little slower in water than in air, and that is why it bends. HyperPhysics, "Refraction of
  light" (hyperphysics.gsu.edu/hbase/geoopt/refr.html): "The refraction of light when it passes from a fast medium
  to a slow medium bends the light ray toward the normal"; the index of refraction of water is about 4/3 (light in
  water goes at about 3/4 of its speed in vacuum; no number is said in the video). Arizona State University, ACEPT,
  "Refraction": "The change of direction of light as it passes from one medium to another is associated with a
  change in velocity".
- This bending is called refraction. NASA Science, "Basics of Space Flight, Chapter 6: Electromagnetics"
  (science.nasa.gov/learn/basics-of-space-flight/chapter6-1): "Refraction is the deflection or bending of
  electromagnetic waves"; waves going from air into glass at an angle bend toward the perpendicular and bend back the
  same amount when they come out.
- Our eyes take the light as coming in a straight line, so the part under water looks shifted. Jeremy Tatum
  (University of Victoria), "Geometric Optics", 1.4 "Real and Apparent Depth" (Physics LibreTexts): refracted rays
  from the object, "when produced backwards, appear to diverge from a single point", which is where we see it.
- Twist: a swimming pool looks less deep than it really is. Tatum (above): "When we look down into a pool of water
  from above, the pool looks less deep than it really is". HyperPhysics (refr2, above): "Submerged objects always
  appear to be shallower than they are". University of Colorado Boulder, Physics Lab Demos, "Refraction coin
  trick": Snell's law "causes objects to appear shallower than their actual depth".
- Try it safely: with a grown-up, a pencil in a clear plastic glass of water, look from the side and then from the
  top, try a spoon too (OSA activity above); never go near a pool or a pond without a grown-up (general safety
  advice, no number used).
Visuals: real photos (a rod standing in a glass of water that looks broken at the surface, a pen in a bowl of
water, a metal rod dipped into a clear lake that looks bent, a clear shallow shore where the stones look close, a
glass of water and a laser beam bending in clear blocks) as camera moves or framed cards, with clean drawn
graphics: a DIAGRAM of light going slower in water, a DIAGRAM of a ray from the pencil bending at the water surface
with a dotted line to where the eye thinks the pencil is, a DIAGRAM of real and seen pool depth, a DRAWING of a
plastic glass with a pencil and a spoon, safety signs, labels, ticks, crosses and quiz cards. No faces.
Photos: Wikimedia Commons (public domain / CC0, CC BY), each licence checked through the Commons API; full credits
in episodes/pencil_bend_credits.txt. Nothing is repeated from mirror_flip or rainbow, and no photo is reused.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Paani mein pencil tooti hui kyun dikhti hai?"
OUT_NAME = "paani_mein_pencil_tooti_hui_kyun_dikhti_hai.mp4"
SLUG = "pencil_bend"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Paani mein pencil tooti hui kyun dikhti hai?",
     "पानी में पेंसिल टूटी हुई क्यों दिखती है?"),
    ("tease", "Pencil poori hai, phir bhi tooti! End mein quiz bhi hai!",
     "पेंसिल पूरी है, फिर भी टूटी! एंड में क्विज भी है!"),
    ("look", "Paani ki sateh par pencil mudi hui dikhti hai!",
     "पानी की सतह पर पेंसिल मुड़ी हुई दिखती है!"),
    ("slow", "Kyunki paani mein roshni, hawa se thoda dheere chalti hai!",
     "क्योंकि पानी में रोशनी, हवा से थोड़ा धीरे चलती है!"),
    ("bend", "Paani se nikalte hi roshni mud jaati hai, ise refraction kehte hain!",
     "पानी से निकलते ही रोशनी मुड़ जाती है, इसे रिफ्रैक्शन कहते हैं!"),
    ("eye", "Aankh ko lagta hai roshni seedhi aayi, toh neeche ka hissa khiska dikhta hai!",
     "आँख को लगता है रोशनी सीधी आई, तो नीचे का हिस्सा खिसका दिखता है!"),
    ("twist", "Kya aap jaante ho? Isi wajah se swimming pool asal se kam gehra dikhta hai!",
     "क्या आप जानते हो? इसी वजह से स्विमिंग पूल असल से कम गहरा दिखता है!"),
    ("home", "Badon ke saath, plastic ke glass mein paani aur pencil daalo!",
     "बड़ों के साथ, प्लास्टिक के ग्लास में पानी और पेंसिल डालो!"),
    ("sides", "Side se dekho, phir upar se, aur chammach bhi daal kar dekho!",
     "साइड से देखो, फिर ऊपर से, और चम्मच भी डाल कर देखो!"),
    ("safety", "Pool ya taalaab ke paas, badon ke bina kabhi mat jaana!",
     "पूल या तालाब के पास, बड़ों के बिना कभी मत जाना!"),
    ("quiz", "Quiz time! Pencil tooti kyun dikhti, roshni mudne se, ya pencil mudne se?",
     "क्विज टाइम! पेंसिल टूटी क्यों दिखती, रोशनी मुड़ने से, या पेंसिल मुड़ने से?"),
    ("answer", "Bilkul sahi! Roshni mudne se! Shaabaash!",
     "बिल्कुल सही! रोशनी मुड़ने से! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]
HIGHLIGHT = {"paani", "pencil", "tooti", "kyun", "dikhti", "poori", "quiz", "glass", "sateh", "mudi",
             "roshni", "hawa", "dheere", "mud", "refraction", "aankh", "seedhi", "khiska", "swimming", "pool",
             "kam", "gehra", "badon", "plastic", "side", "upar", "chammach", "taalaab", "bina", "kabhi", "mat",
             "mudne", "bilkul", "shaabaash"}
ASSETS = {
    "glass": ("File:Snell water glass.jpg", "CC0", "Svebert"),
    "pen": ("File:Pen in water.jpg", "CC0", "Ulflund"),
    "rod": ("File:Angle of incidence Refraction example.jpg", "Public domain", "Delamaran"),
    "shore": ("File:Shallow shore in the Turku archipelago, Finland.jpg", "CC BY 4.0", "Dr Kimmo"),
    "laser": ("File:Refraction - bending of light.jpg", "CC BY 4.0", "Physicochemist"),
}
CLIPS = {}
AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 11, 2: 11, 4: 11, 9: 3, 10: 11}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "look": 0.1, "slow": 0.1, "bend": 0.1, "eye": 0.1, "twist": 0.1,
        "home": 0.1, "sides": 0.1, "safety": 0.1, "quiz": 1.25, "answer": 0.1}
def music_hits(tl, kw):
    return [kw(tl, "bend", "refraction"), kw(tl, "twist", "kya")]
def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.pop(), kw(tl, "tease", "poori"))
    put(M.whoosh(0.12), kw(tl, "tease", "tooti"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "look", "sateh"))
    put(M.ding(0.12), kw(tl, "look", "mudi"))
    put(M.whoosh(0.12), kw(tl, "slow", "roshni"))
    put(M.pop(), kw(tl, "slow", "dheere"))
    put(M.whoosh(0.12), kw(tl, "bend", "mud"))
    put(M.boom(0.12), kw(tl, "bend", "refraction"))
    put(M.pop(), kw(tl, "eye", "aankh"))
    put(M.ding(0.12), kw(tl, "eye", "khiska"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.boom(0.12), kw(tl, "twist", "kam"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.pop(0.12), kw(tl, "home", "pencil"))
    put(M.pop(0.12), kw(tl, "sides", "side"))
    put(M.pop(0.12), kw(tl, "sides", "upar"))
    put(M.ding(0.12), kw(tl, "sides", "chammach"))
    put(M.boom(0.12), kw(tl, "safety", "bina"))
    put(M.boom(0.12), kw(tl, "safety", "mat"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "roshni"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "pencil", 1), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
