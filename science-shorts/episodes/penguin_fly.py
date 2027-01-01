"""Short: "Penguin ud kyun nahi sakte?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - penguins are birds that cannot fly: "Like all penguins, emperors are flightless birds"; "Penguins are flightless
    birds that are highly adapted for the marine environment" and "propel themselves with their flippers"
    (Australian Antarctic Division, "Penguins" and "Emperor penguin")
  - over a very long time their wings became stiff, flat flippers for swimming; the once flight-adapted wings
    became more and more efficient for swimming and lost the ability to lift the bird off the ground (Elliott KH
    et al. (2013), "High flight costs, but low dive costs, in auks support the biomechanical hypothesis for
    flightlessness in penguins", PNAS 110(23): 9380-9384, University of Manitoba: in larger wing-propelled diving
    seabirds, including penguins, "flying ceases to be an option"); "Their wings have evolved into flippers for
    swimming", and in the oldest fossil penguins "their upper wing bones were flat and wide like those of modern
    penguins" (Fordyce RE and Ksepka DT, "Fossil Finds Trace Penguin History", Scientific American)
    -> "dheere dheere penguin ke pankh sakht, chapte flipper ban gaye", they "fly" under water
  - bones: birds that fly have light bones, many of them hollow; penguin bones are "quite solid for birds", which
    reduces buoyancy and helps them stay under water (Stanford University, Birds of Stanford essays, "Swimming",
    from Ehrlich, Dobkin and Wheye, The Birder's Handbook; "Adaptations for Flight" in the same essays)
  - dive depth: "emperor penguins can dive to over 500 metres"; "the deepest dive recorded was to 565 metres"
    (Australian Antarctic Division) -> "paanch sau meter se bhi zyaada"
  - twist: penguins come from flying ancestors: "Penguins lost the ability to fly more than 60 million years ago"
    (Cole TL et al. (2022), "Genomic insights into the secondary aquatic transition of penguins", Nature
    Communications 13, summary page of the British Antarctic Survey); the oldest known penguin, Waimanu (about 58-62 million years old, New Zealand), was already
    flightless: "Neither seems likely to have been able to fly in the air", and fossil penguin "bones overall were
    denser than those of flying birds" (Fordyce and Ksepka, Scientific American) -> "karodon saal pehle", no
    exact number
  - the albatross is shown as a flying relative: penguins "share a volant common ancestor with Procellariiformes
    close to the Cretaceous-Paleogene boundary (66 million years ago)" and "subsequently lost the ability to fly but
    enhanced their diving capabilities" (Pan H, Cole TL et al. (2019), "High-coverage genomes to elucidate the
    evolution of penguins", GigaScience 8, British Antarctic Survey publication page); the black kite is "cheel"
  - ghar par dekho: make the arms straight and stiff and move them like flippers (safe, no water, no tools)
  - left out (no room): penguins live only in the Southern Hemisphere (Australian Antarctic Division), except the
    Galapagos penguin near the equator; swimming speeds

Photos (Wikimedia Commons, licences checked through the Commons API): two gentoo penguins and a Humboldt penguin
swimming, a black kite and an albatross in flight, a carved canoe paddle (museum photo), a king penguin skeleton and
a fossil of an early penguin (Sequiwaimanu). Clips: emperor penguins with a chick in the colony, and emperor
penguins sliding over the ice into the sea (a 2012 research video). Nothing scary, no prey shown.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Penguin ud kyun nahi sakte?"
OUT_NAME = "penguin_ud_kyun_nahi_sakte.mp4"
SLUG = "penguin_fly"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Penguin ud kyun nahi sakte?",
     "पेंगुइन उड़ क्यों नहीं सकते?"),
    ("tease", "Penguin bhi ek pakshi hai! End mein quiz bhi hai!",
     "पेंगुइन भी एक पक्षी है! एंड में क्विज भी है!"),
    ("flipper", "Dheere dheere penguin ke pankh sakht, chapte flipper ban gaye, chappu jaise!",
     "धीरे धीरे पेंगुइन के पंख सख्त, चपटे फ्लिपर बन गए, चप्पू जैसे!"),
    ("swim", "Isliye penguin hawa mein nahi, paani ke andar udta hai!",
     "इसलिए पेंगुइन हवा में नहीं, पानी के अंदर उड़ता है!"),
    ("light", "Udne waale pakshiyon ki kai haddiyan halki aur andar se khokhli hoti hain!",
     "उड़ने वाले पक्षियों की कई हड्डियां हल्की और अंदर से खोखली होती हैं!"),
    ("heavy", "Penguin ki haddiyan bhaari aur thos hoti hain, gota lagaane ke liye ekdum sahi!",
     "पेंगुइन की हड्डियां भारी और ठोस होती हैं, गोता लगाने के लिए एकदम सही!"),
    ("deep", "Emperor penguin 500 meter se bhi zyaada gehra gota laga sakta hai!",
     "एम्परर पेंगुइन पांच सौ मीटर से भी ज्यादा गहरा गोता लगा सकता है!"),
    ("twist", "Kya aap jaante ho? Penguin ke bahut puraane dada pardada ud sakte the, karodon saal pehle!",
     "क्या आप जानते हो? पेंगुइन के बहुत पुराने दादा परदादा उड़ सकते थे, करोड़ों साल पहले!"),
    ("home", "Ghar par dekho! Apne haath seedhe aur sakht karke chalao, aise hi penguin flipper chalaata hai!",
     "घर पर देखो! अपने हाथ सीधे और सख्त करके चलाओ, ऐसे ही पेंगुइन फ्लिपर चलाता है!"),
    ("quiz", "Quiz time! Penguin ke pankh kis kaam aate hain?",
     "क्विज टाइम! पेंगुइन के पंख किस काम आते हैं?"),
    ("answer", "Tairne ke liye! Wo paani mein udta hai!",
     "तैरने के लिए! वो पानी में उड़ता है!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"penguin", "ud", "kyun", "nahi", "pakshi", "quiz", "pankh", "sakht", "chapte", "flipper", "chappu",
             "hawa", "paani", "andar", "udta", "haddiyan", "halki", "khokhli", "bhaari", "thos", "gota", "emperor",
             "500", "meter", "gehra", "dada", "pardada", "karodon", "haath", "seedhe", "tairne"}
ASSETS = {
    "gent": ("File:Pygoscelis papua -Edinburgh Zoo, Scotland -swimming-8a.jpg", "CC BY 2.0", "Debs from England"),
    "under": ("File:Penguin under water.jpg", "Public domain", "Tor-Egil Farestveit"),
    "hum": ("File:Spheniscus humboldti -Chester Zoo -swimming-8a.jpg", "CC BY 2.0", "Jocelyn"),
    "kite": ("File:Black Kite (36920135553).jpg", "CC BY 2.0", "Mike Prince from Bangalore, India"),
    "alb": ("File:Albatross (36776066910).jpg", "CC BY 2.0", "Ed Dunens"),
    "paddle": ("File:Paddle, canoe (AM 1932.233-1).jpg", "CC BY 4.0", "Unknown maker, Auckland Museum collection"),
    "skel": ("File:Aptenodytes patagonicus (Skeletal specimen) by DaijuAzuma.jpg", "CC BY 4.0", "Daiju Azuma"),
    "fossil": ("File:Sequiwaimanu.jpg", "CC BY 4.0", "Skye McDavid"),
}
# real clips: frame sequences assets/penguin_fly/<key>_000.jpg, cut from these Commons videos
# (colony: 48 frames from 0.5 s at 12 fps; dive: 48 frames from 3.4 s at 8 fps, letterbox cropped)
CLIPS = {
    "Life in the Colony.ogv": ("CC BY 2.0", "Christopher Michel"),
    "Activity-Time-Budget-during-Foraging-Trips-of-Emperor-Penguins-pone.0050357.s001.ogv":
        ("CC BY 2.5", "Watanabe S, Sato K, Ponganis P (PLoS ONE 2012)"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 11, 1: 13, 2: 11, 6: 3, 7: 11, 9: 11}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"hook": 0.3, "flipper": 0.3, "swim": 0.3, "light": 0.2, "heavy": 0.3, "deep": 0.3, "twist": 0.4, "home": 0.3,
        "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "flipper", "flipper"), kw(tl, "deep", "500")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "ud"))
    put(M.boom(0.18), kw(tl, "hook", "nahi"))                        # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "pakshi") - 0.15)            # the "?" card pulls out
    put(M.ding(0.12), kw(tl, "tease", "pakshi") + 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.scan(0.5, 0.05), kw(tl, "flipper", "pankh"))               # glow along the flipper
    put(M.pop(), kw(tl, "flipper", "sakht"), pan=-0.3)
    put(M.pop(), kw(tl, "flipper", "chapte"), pan=0.3)
    put(M.ding(0.12), kw(tl, "flipper", "flipper"))
    put(M.whoosh(0.12), kw(tl, "flipper", "chappu") - 0.1)           # the paddle card
    put(M.boom(0.15), kw(tl, "swim", "nahi"))                        # cross on the sky
    put(M.whoosh(0.14), kw(tl, "swim", "paani"))                     # into the water
    put(M.ding(0.12), kw(tl, "swim", "udta"))
    put(M.pop(), kw(tl, "light", "haddiyan"))                        # the bone inset
    put(M.pop(), kw(tl, "light", "halki"), pan=-0.3)
    put(M.ding(0.12), kw(tl, "light", "khokhli"))
    put(M.pop(), kw(tl, "heavy", "bhaari"), pan=-0.3)
    put(M.boom(0.15), kw(tl, "heavy", "thos"))                       # the two bone sections
    put(M.whoosh(0.12), kw(tl, "heavy", "gota"))
    put(M.whoosh(0.1), kw(tl, "deep", "500") - 0.3)                  # the depth gauge
    put(M.scan(0.8, 0.05), kw(tl, "deep", "500"))
    put(M.ding(0.14), kw(tl, "deep", "zyaada"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "penguin"))                  # the fossil card
    put(M.whoosh(0.12), kw(tl, "twist", "ud"))                       # the albatross card
    put(M.boom(0.2), kw(tl, "twist", "karodon"))                     # stamp
    put(M.pop(), kw(tl, "home", "seedhe"), pan=-0.3)
    put(M.pop(), kw(tl, "home", "sakht"), pan=0.3)
    put(M.whoosh(0.1), kw(tl, "home", "chalao"))
    put(M.ding(0.12), kw(tl, "home", "flipper"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "kis"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "kis") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on UDNE?
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
