"""Short: "Bichhoo UV light mein chamakta hai!" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - in normal light a scorpion looks brown or black; under ultraviolet (UV) light, such as a UV torch, it glows a
    vivid blue-green (Museum of Science, Boston, "Why do scorpions glow under UV light?": "vivid blue-green
    fluorescence"; Arizona State University, Ask A Biologist, "Ultraviolet Scorpion")
  - the glow comes from the hyaline layer, a thin outer layer of the hard exoskeleton (cuticle), which holds
    compounds that absorb UV light and give off visible light (Museum of Science, Boston; Ask A Biologist)
  - why scorpions glow is still not known for sure; it "still puzzles scientists" (Museum of Science, Boston),
    said as "vaigyanik abhi bhi pata laga rahe hain"
  - one idea: the glow may help a scorpion sense light at night and find shelter (Kloock, Kubli and Reynolds
    2010, Journal of Arachnology 38: "Ultraviolet light detection: a function of scorpion fluorescence";
    National Geographic, Ed Yong, on Douglas Gaffin's work); said as "shayad ... ye ek soch hai"
  - twist: the old skin a scorpion sheds (its moult, exuviae) also glows under UV; a fresh new skin does not glow
    at first and gets its glow back over hours to days (Liu Y. et al. 2024, Spectrochimica Acta Part A 316:
    124309, "Differential fluorescence features and recovery speeds of different scorpion exoskeleton parts
    during the molting process", doi:10.1016/j.saa.2024.124309: whole exuviae fluoresce, peak about 475 nm,
    blue-green; Ask A Biologist: newly moulted scorpions do not glow right away)
  - scorpions live in many places in the world, India too; India has many scorpion species (Zoological Survey of
    India, checklist of Indian scorpions)
  - safety: never touch a scorpion; if you see one, stay away and tell a grown-up; no "go and look for scorpions"
    task, a quiz instead
  - not scary: no stings, no tail raised at the camera, no handling; calm photos of scorpions resting

Photos: scorpions under UV light (glowing blue-green) and the same kind (Hadogenes troglodytes, the flat rock
scorpion) in normal light, a UV torch (blacklight) in use, a NASA world map; clean graphics on top (a UV beam,
labels, a layer diagram, pins, ticks).

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Bichhoo UV light mein chamakta hai!"
OUT_NAME = "bichhoo_uv_light_mein_chamakta_hai.mp4"
SLUG = "scorpion_glow"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Bichhoo UV light mein chamakta hai!",
     "बिच्छू यूवी लाइट में चमकता है!"),
    ("tease", "Aisa kyun hota hai? Raaz jaano, end mein quiz bhi hai!",
     "ऐसा क्यों होता है? राज जानो, एंड में क्विज भी है!"),
    ("normal", "Bichhoo aam roshni mein bhoora ya kaala dikhta hai.",
     "बिच्छू आम रोशनी में भूरा या काला दिखता है।"),
    ("uv", "UV torch padte hi, ye neela hara chamakne lagta hai!",
     "यूवी टॉर्च पड़ते ही, ये नीला हरा चमकने लगता है!"),
    ("layer", "Bichhoo ki ye chamak, uske sakht kavach ki patli bahari parat se aati hai!",
     "बिच्छू की ये चमक, उसके सख्त कवच की पतली बाहरी परत से आती है!"),
    ("why", "Bichhoo kyun chamakta hai? Vaigyanik abhi bhi pata laga rahe hain!",
     "बिच्छू क्यों चमकता है? वैज्ञानिक, अभी भी पता लगा रहे हैं!"),
    ("idea", "Shayad isse bichhoo ko raat mein roshni ka pata chalta hai! Ye ek soch hai.",
     "शायद इससे बिच्छू को रात में रोशनी का पता चलता है! ये एक सोच है।"),
    ("twist", "Kya aap jaante ho? Bichhoo ki utri hui purani khaal bhi UV mein chamakti hai!",
     "क्या आप जानते हो? बिच्छू की उतरी हुई पुरानी खाल भी यूवी में चमकती है!"),
    ("india", "Bichhoo duniya mein kai jagah rehte hain, hamare Bharat mein bhi!",
     "बिच्छू दुनिया में कई जगह रहते हैं, हमारे भारत में भी!"),
    ("safety", "Bichhoo ko kabhi mat chhuo! Dikhe toh door raho, aur kisi bade ko batao!",
     "बिच्छू को कभी मत छुओ! दिखे तो दूर रहो, और किसी बड़े को बताओ!"),
    ("quiz", "Quiz time! UV light mein bichhoo kis rang mein chamakta hai?",
     "क्विज टाइम! यूवी लाइट में बिच्छू किस रंग में चमकता है?"),
    ("answer", "Neela hara! Uske kavach ki parat ki wajah se!",
     "नीला हरा! उसके कवच की परत की वजह से!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"bichhoo", "uv", "chamakta", "kyun", "raaz", "quiz", "bhoora", "kaala", "torch", "neela", "hara",
             "chamakne", "chamak", "sakht", "kavach", "patli", "bahari", "parat", "vaigyanik", "shayad", "raat", "roshni",
             "soch", "utri", "purani", "khaal", "chamakti", "duniya", "bharat", "chhuo", "door", "bade", "batao", "rang"}
ASSETS = {
    "uv": ("File:Hadogenes troglodytes under UV light.jpg", "CC BY 4.0", "Polina Razumova"),
    "normal": ("File:Hadogenes troglodytes.jpg", "Public domain", "TimVickers"),
    "uv2": ("File:Scorpion at Pinnacles (14721009905).jpg", "Public domain", "Lilian Carswell, U.S. Fish and Wildlife Service"),
    "l12": ("File:Hadogenes troglodytes l1-l2.jpg", "CC BY 4.0", "Polina Razumova"),
    "l12b": ("File:Hadogenes troglodytes L1-L2.jpg", "CC BY 4.0", "Polina Razumova"),
    "uv5": ("File:Hadogenes troglodytes 3.jpg", "CC BY 4.0", "Polina Razumova"),
    "world": ("File:Whole world - land and oceans.jpg", "Public domain", "NASA Earth Observatory, NASA Goddard Space Flight Center"),
    "torch2": ("File:NASA Contamination control engineers perform a blacklight inspection on the OSAM-1 Spacecraft Bus at Goddard Space Flight Center, Greenbelt Md (GSFC 20230930 OSAM1 036823).jpg", "Public domain", "NASA Goddard Space Flight Center, Michael Guinto"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {5: 3, 6: 21, 9: 3, 11: 3}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"normal": 0.5, "uv": 0.6, "layer": 0.7, "why": 0.5, "idea": 0.5, "twist": 0.8, "india": 0.5, "safety": 0.6, "quiz": 1.6, "answer": 0.5}


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "uv", "padte"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.scan(0.5, 0.06), kw(tl, "hook", "uv"))                     # the glow switches on
    put(M.boom(0.2), kw(tl, "hook", "chamakta"))                     # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "raaz"))                     # the "?" card pulls out
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "normal", "bhoora"), pan=-0.3)
    put(M.pop(), kw(tl, "normal", "kaala"), pan=0.3)
    put(M.pop(0.12), kw(tl, "uv", "torch"))
    put(M.scan(0.6, 0.06), kw(tl, "uv", "padte"))                    # the beam
    put(M.ding(0.14), kw(tl, "uv", "neela"))
    put(M.pop(), kw(tl, "layer", "sakht"))
    put(M.ding(0.12), kw(tl, "layer", "patli"))
    put(M.pop(0.12), kw(tl, "why", "vaigyanik"))
    put(M.boom(0.2), kw(tl, "why", "pata"))
    put(M.pop(), kw(tl, "idea", "shayad"))
    put(M.whoosh(0.1), kw(tl, "idea", "raat"))
    put(M.ding(0.12), kw(tl, "idea", "soch"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "bichhoo"))
    put(M.pop(0.12), kw(tl, "twist", "utri"))
    put(M.boom(0.22), kw(tl, "twist", "chamakti"))
    for i in range(6):
        put(M.pop(0.08), kw(tl, "india", "kai") + 0.12 * i, pan=(-0.3 if i % 2 == 0 else 0.3))
    put(M.whoosh(0.12), kw(tl, "india", "bharat"))
    put(M.ding(0.14), kw(tl, "india", "bharat") + 0.3)
    put(M.boom(0.2), kw(tl, "safety", "chhuo"))                      # the "no" sign
    put(M.pop(), kw(tl, "safety", "door"))
    put(M.pop(), kw(tl, "safety", "bade"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "rang"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "rang") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "neela"))
    put(M.pop(), kw(tl, "answer", "kavach"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
