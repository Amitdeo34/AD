"""Short: "Mor ke pankh itne chamkile kyun?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used (kept simple; the only number is "lagbhag dedh meter"):
  - only the male (peacock) has the long, colourful train; the peahen is a drab, mottled brown and has no
    train (San Diego Zoo Wildlife Alliance, Animals and Plants, "Peafowl": "The Indian peacock has very
    flashy plumage, with a bright blue head and neck, but the Indian peahen is a drab, mottled brown in
    comparison"; female length 90-110 cm, male 180-250 cm)
  - the long feathers are not the tail: "Actually, those long feathers are the male's tail coverts, or the
    feathers that cover the base of the tail" (San Diego Zoo, "Peafowl"); the short real tail is visible
    from behind (the "back" photo)
  - train length 140 to 160 cm (San Diego Zoo: "Train length: 55 to 63 inches (140 to 160 centimeters)"),
    said as "lagbhag dedh meter"
  - the train is covered in eyespots: "The train is covered in ocelli, which are round spots that look a lot
    like shining eyes" (San Diego Zoo)
  - the colours are structural, not pigment: "coloration in peacock feathers is caused by structural colors,
    instead of pigmentation" (Zi et al., "Coloration strategies in peacock feathers", PNAS 100(22):12576,
    2003, Fudan University); "The vivid colors of a peacock feather do not arise entirely from pigments - in
    fact, the role of pigments may be minimal" (HyperPhysics, Georgia State University, "Peacock Feather
    Colors"). The barbules hold a tiny lattice of melanin rods ("The melanin cylinders form a square array
    with a spacing of about 150 nm", Physics Today, "Light as a feather"), far too small to see by eye
  - light within the lattice's band gap is strongly reflected (PNAS abstract: "for frequencies within which
    light is strongly reflected"), said as "roshni ke kuch khaas rang hi zor se chamakte hain"
  - the colour changes with the viewing angle: "The visible color will be different at different angles of
    view" (HyperPhysics); the male quivers his train so the feathers "shimmy and flash" (San Diego Zoo)
  - soap-bubble colours are also made by light reflecting from a very thin layer (thin-film interference),
    not by dye: the same idea of colour from structure (HyperPhysics, "Thin Film Interference" / "Soap
    Bubble"; HyperPhysics peacock page: "reflections from the front and back of the structures acted like
    a Fabry-Perot interference device"). A safe "ghar par dekho" moment
  - the Indian peafowl is India's national bird and is protected: "The Indian peafowl is the national bird of
    India and is protected in that country" (San Diego Zoo); listed in Schedule I of the Wild Life
    (Protection) Act, 1972 (Ministry of Environment replies in Parliament). The year it became the
    national bird (1963 in most sources; formally re-notified in 2011) is left out of the voice
  - kind message: never disturb a peacock or pull its feathers
  - left out: the exact pigment colour of melanin in the feather (sources differ on how much the pigment
    itself adds), feather counts, and the year 1963

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Mor ke pankh itne chamkile kyun?"
OUT_NAME = "mor_ke_pankh.mp4"
SLUG = "peacock"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Mor ke pankh itne chamkile kyun hote hain? Raaz hai roshni ka khel!",
     "मोर के पंख इतने चमकीले क्यों होते हैं? राज है रोशनी का खेल!"),
    ("male", "Ye lambe rangeen pankh sirf nar mor ke hote hain.",
     "ये लंबे रंगीन पंख सिर्फ नर मोर के होते हैं।"),
    ("hen", "Morni zyaadatar bhoori hoti hai, uske lambe pankh nahi hote.",
     "मोरनी ज्यादातर भूरी होती है, उसके लंबे पंख नहीं होते।"),
    ("tail", "Kya aap jaante ho? Ye lambe pankh mor ki poonch hain hi nahi!",
     "क्या आप जानते हो? ये लंबे पंख मोर की पूँछ हैं ही नहीं!"),
    ("cover", "Asli poonch chhoti si hai, ye pankh usko dhakte hain, lagbhag dedh meter lambe!",
     "असली पूँछ छोटी सी है, ये पंख उसको ढकते हैं, लगभग डेढ़ मीटर लंबे!"),
    ("eyes", "In par chamakti aankhon jaise gol nishaan hote hain.",
     "इन पर चमकती आँखों जैसे गोल निशान होते हैं।"),
    ("ask", "Ab socho, kya in pankhon mein neela hara rang bhara hai?",
     "अब सोचो, क्या इन पंखों में नीला हरा रंग भरा है?"),
    ("tiny", "Nahi! Pankh mein bahut chhote chhote dhaanche hain, jo aankh se dikhte bhi nahi.",
     "नहीं! पंख में बहुत छोटे छोटे ढाँचे हैं, जो आँख से दिखते भी नहीं।"),
    ("light", "Inse takraakar roshni ke kuch khaas rang hi zor se chamakte hain!",
     "इनसे टकराकर रोशनी के कुछ खास रंग ही जोर से चमकते हैं!"),
    ("angle", "Isiliye mor ghoomta hai, toh pankhon ka rang bhi badalta hua dikhta hai!",
     "इसीलिए मोर घूमता है, तो पंखों का रंग भी बदलता हुआ दिखता है!"),
    ("bubble", "Ghar par dekho! Sabun ke bulbule ke rang bhi, aise hi roshni ke khel se bante hain.",
     "घर पर देखो! साबुन के बुलबुले के रंग भी, ऐसे ही रोशनी के खेल से बनते हैं।"),
    ("india", "Mor hamara rashtriya pakshi hai, aur kaanoon se surakshit hai.",
     "मोर हमारा राष्ट्रीय पक्षी है, और कानून से सुरक्षित है।"),
    ("kind", "Mor ko kabhi pareshaan mat karo, aur uske pankh mat kheencho!",
     "मोर को कभी परेशान मत करो, और उसके पंख मत खींचो!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"mor", "pankh", "chamkile", "roshni", "khel", "nar", "morni", "bhoori", "poonch", "asli",
             "dedh", "meter", "aankhon", "gol", "nishaan", "neela", "hara", "rang", "nahi", "dhaanche",
             "khaas", "chamakte", "ghoomta", "badalta", "sabun", "bulbule", "rashtriya", "pakshi",
             "surakshit", "kabhi", "like", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "bloom": ("File:An Indian Peacock in Full Bloom (in the Shade of a Tree) (47338306951).jpg", "CC BY 2.0",
              "Hari K Patibanda"),
    "pair": ("File:A Peafowl in a mating dance (50136809031).jpg", "CC BY 2.0", "Hari K Patibanda"),
    "hen": ("File:Another peahen in Namiseom.jpg", "CC BY 4.0", "Drcbrothephotographer"),
    "back": ("File:Peacockback.jpg", "Public domain", "Gosia88"),
    "front": ("File:Peacock (26409923420).jpg", "CC0", "Mathias Appel"),
    "eyes": ("File:Eyespots of peacock feathers.jpg", "CC0", "Wilfredo Rodríguez (Wilfredor)"),
    "macro": ("File:Eye drop - Flickr - sjoe.jpg", "CC BY 2.0", "sjoe from Kochi, Kerala"),
    "micro": ("File:Перо павлина под микроскопом.jpg", "CC BY 4.0", "Gribkov"),
    "bubble": ("File:Bubbles-7.jpg", "CC0", "MartinThoma"),
    "india": ("File:Peacock in full glory (46681787035).jpg", "CC BY 2.0", "Kandukuru Nagarjun from Bangalore, India"),
    "head": ("File:Peacock feathers (Unsplash).jpg", "CC0", "Andre Mouton"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 23, 12: 23}           # per-line seeds, chosen by speech-recognition checks (faster-whisper medium)
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"ask": 0.9}                   # a moment to think before the answer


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
    return [kw(tl, "tail", "poonch"), kw(tl, "tiny", "nahi")]


def sfx(put, tl, kw, M):
    put(M.boom(0.35), 0.3)                                           # title slam
    put(M.pop(), kw(tl, "hook", "kyun"))                             # the question pill
    put(M.scan(1.0, 0.05), kw(tl, "hook", "roshni"), pan=0.3)        # the shimmer
    put(M.ding(0.14), kw(tl, "hook", "khel"), pan=0.3)
    put(M.scan(0.6, 0.06), kw(tl, "male", "nar"))                    # reticle on the peacock
    put(M.pop(), kw(tl, "male", "nar") + 0.2)
    put(M.pop(), kw(tl, "hen", "morni"), pan=-0.3)
    put(M.scan(0.6, 0.05), kw(tl, "hen", "bhoori"))
    put(M.click(), kw(tl, "hen", "lambe") + 0.1, pan=0.4)            # crossed out
    put(M.pop(), kw(tl, "tail", "kya"))
    put(M.pop(0.14), kw(tl, "tail", "kya") + 0.35)
    put(M.whoosh(0.18), kw(tl, "tail", "ye") - 0.1)
    put(M.click(0.5), kw(tl, "tail", "nahi"))                        # the stamp
    put(M.boom(0.18), kw(tl, "tail", "nahi"))
    put(M.scan(0.8, 0.06), kw(tl, "cover", "asli"))                  # outline of the real tail
    put(M.whoosh(0.14), kw(tl, "cover", "dhakte"))
    put(M.scan(0.9, 0.06), kw(tl, "cover", "lagbhag"), pan=0.2)      # the ruler
    put(M.ding(0.14), kw(tl, "cover", "lagbhag") + 0.9, pan=0.2)
    put(M.scan(0.6, 0.06), kw(tl, "eyes", "gol"), pan=-0.3)          # reticles on the eyespots
    put(M.ding(0.12), kw(tl, "eyes", "gol") + 0.3, pan=0.3)
    put(M.pop(), kw(tl, "ask", "neela"), pan=-0.3)                   # paint pots
    put(M.pop(), kw(tl, "ask", "hara"), pan=0.3)
    put(M.pop(0.12), kw(tl, "ask", "rang"))
    put(M.click(0.5), kw(tl, "tiny", "nahi"))
    put(M.whoosh(0.2), kw(tl, "tiny", "chhote") - 0.2)               # into the microscope
    put(M.scan(1.0, 0.06), kw(tl, "tiny", "chhote") + 0.3)
    put(M.scan(0.8, 0.06), kw(tl, "light", "roshni"), pan=-0.4)      # white light in
    put(M.whoosh(0.14), kw(tl, "light", "khaas"), pan=0.4)           # one colour back
    put(M.ding(0.16), kw(tl, "light", "chamakte"), pan=0.4)
    put(M.whoosh(0.14), kw(tl, "angle", "ghoomta"))
    put(M.ding(0.14), kw(tl, "angle", "badalta"))
    put(M.pop(), kw(tl, "bubble", "ghar"))
    put(M.scan(0.6, 0.05), kw(tl, "bubble", "sabun"))
    put(M.ding(0.14), kw(tl, "bubble", "khel"))
    put(M.boom(0.2), kw(tl, "india", "rashtriya"))                   # the medal
    put(M.ding(0.16), kw(tl, "india", "rashtriya") + 0.2)
    put(M.pop(), kw(tl, "india", "kaanoon"), pan=0.4)                # the shield
    put(M.click(), kw(tl, "kind", "pareshaan"), pan=-0.4)
    put(M.click(), kw(tl, "kind", "kheencho"), pan=-0.4)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
