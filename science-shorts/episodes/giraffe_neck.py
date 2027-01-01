"""Short: "Giraffe ki lambi gardan mein kitni haddiyan?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used:
  - a giraffe's neck has seven vertebrae, just like ours (San Diego Zoo Wildlife Alliance, Animals and
    Plants, "Giraffe": "Just like humans, giraffes have seven neck vertebrae.")
  - almost all mammals have seven neck vertebrae, from mice to elephants (Gunji and Endo, "Functional
    cervicothoracic boundary modified by anatomical shifts in the neck of giraffes", Royal Society Open
    Science 3: 150604, 2016: "The number of cervical vertebrae has remained constant at seven for at least
    200 Myr" in mammals, and "The long neck of giraffes also follows the cervical constraint"; the voice
    says "lagbhag sabki" because a few mammals, such as sloths and manatees, differ)
  - each giraffe neck vertebra is very long: "each one can be over 10 inches (25.4 centimeters) long!"
    (San Diego Zoo); the voice says "can be more than 25 centimetres"
  - the whole neck is about 1.8 m (6 feet) long: "A giraffe's 6-foot (1.8-meter) neck weighs about 600
    pounds" (San Diego Zoo); an adult man is about that tall, so "lagbhag ek bade aadmi jitni"
  - giraffes eat leaves high up in trees, their favourite being acacia (San Diego Zoo: "Their favorite
    leaves are from acacia trees"; "Giraffes are the tallest land animals"); the voice only says the long
    neck lets the giraffe eat leaves from tall trees (not why the long neck evolved, which is debated)
  - ghar par dekho: gently feeling the bumps at the back of your own neck (the bony bumps are parts of
    the neck and upper back vertebrae; the voice only says "feel the bones")
  - left out: neck weight, heart size, sleep, the debated reason for the long neck

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""
TITLE = "Giraffe ki lambi gardan mein kitni haddiyan?"
OUT_NAME = "giraffe_gardan_mein_kitni_haddiyan.mp4"
SLUG = "giraffe_neck"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Giraffe ki itni lambi gardan mein, kitni haddiyan hain?",
     "जिराफ की इतनी लंबी गर्दन में, कितनी हड्डियाँ हैं?"),
    ("guess", "Andaaza lagao, 100 haddiyan, ya 50?",
     "अंदाजा लगाओ, सौ हड्डियाँ, या पचास?"),
    ("reveal", "Sirf 7! Haan, bas 7 haddiyan!",
     "सिर्फ सात! हाँ, बस सात हड्डियाँ!"),
    ("twist", "Kya aap jaante ho? Aapki gardan mein bhi, 7 hi haddiyan hain!",
     "क्या आप जानते हो? आपकी गर्दन में भी, सात ही हड्डियाँ हैं!"),
    ("mammals", "Chuha ho ya haathi, lagbhag sabki gardan mein 7 haddiyan hoti hain!",
     "चूहा हो या हाथी, लगभग सबकी गर्दन में सात हड्डियाँ होती हैं!"),
    ("big", "Phir giraffe ki gardan lambi kaise? Uski har haddi bahut lambi hai!",
     "फिर जिराफ की गर्दन लंबी कैसे? उसकी हर हड्डी बहुत लंबी है!"),
    ("ruler", "Giraffe ki ek haddi, 25 centimeter se bhi lambi ho sakti hai!",
     "जिराफ की एक हड्डी, पच्चीस सेंटीमीटर से भी लंबी हो सकती है!"),
    ("neck", "Poori gardan lagbhag 6 feet lambi, ek bade aadmi jitni!",
     "पूरी गर्दन लगभग छह फीट लंबी, एक बड़े आदमी जितनी!"),
    ("leaves", "Lambi gardan se giraffe, oonche pedon ki pattiyan bhi kha leta hai!",
     "लंबी गर्दन से जिराफ, ऊँचे पेड़ों की पत्तियाँ भी खा लेता है!"),
    ("quiz", "Quiz time! Haddiyan kiski gardan mein zyada hain, giraffe ki ya aapki?",
     "क्विज टाइम! हड्डियाँ किसकी गर्दन में ज्यादा हैं, जिराफ की या आपकी?"),
    ("answer", "Barabar! Dono mein 7 haddiyan hain!",
     "बराबर! दोनों में सात हड्डियाँ हैं!"),
    ("touch", "Ghar par dekho, gardan ke peeche halke se chhookar, haddiyan mehsoos karo!",
     "घर पर देखो, गर्दन के पीछे हल्के से छूकर, हड्डियाँ महसूस करो!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"giraffe", "gardan", "haddiyan", "100", "50", "7", "aapki", "chuha", "haathi", "sabki", "har",
             "lambi", "25", "centimeter", "6", "feet", "aadmi", "oonche", "pattiyan", "quiz", "zyada", "barabar",
             "peeche", "mehsoos", "like", "subscribe", "mazedaar"}

# Wikimedia Commons photos: key -> (file title, licence, author). Licences checked through the Commons API.
ASSETS = {
    "tall": ("File:Lascar Giraffe - Nairobi National Park (4525004734).jpg", "CC BY 2.0", "Jorge Láscar"),
    "head": ("File:Giraffe (2405304902).jpg", "CC BY 2.0", "William Warby"),
    "skel": ("File:Skeleton of a giraffe, National Museum of Bosnia and Herzegovina.jpg", "CC0", "Bdx"),
    "skel2": ("File:Giraffe skeleton (39921295781).jpg", "CC BY 2.0", "Thomas Quine"),
    "mouse": ("File:Mus musculus 2011.jpg", "CC0", "Андрей Перцев 1967 at Russian Wikipedia"),
    "elephant": ("File:Elephas maximus in Singapore Zoo, 20240206 0857 6202.jpg", "CC BY 4.0", "Jakub Hałun"),
    "tree": ("File:Giraffe at her breakfast table (52773174951).jpg", "CC BY 2.0", "Andy Morffew"),
    "browse": ("File:Giraffe Browsing in Murchison Falls National Park, Uganda00.jpg", "CC0", "BMKME"),
    "masai": ("File:Masai Giraffe (giraffa camelopardalis tippelskirchi).jpg", "CC BY 2.0", "Gregory Moine"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {7: 42}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {7: 0.95}                      # per-line speeds
HOLD = {"quiz": 1.6}                  # extra seconds after a scene's last line (the quiz countdown)


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "reveal", "sirf"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "kitni"), pan=0.3)               # the question
    put(M.pop(), kw(tl, "guess", "100"), pan=-0.3)
    put(M.pop(), kw(tl, "guess", "50"), pan=0.3)
    put(M.boom(0.22), kw(tl, "reveal", "sirf"))                      # the reveal
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.ding(0.14), kw(tl, "twist", "aapki"))
    put(M.pop(), kw(tl, "mammals", "chuha"), pan=-0.3)
    put(M.pop(), kw(tl, "mammals", "haathi"), pan=0.3)
    put(M.ding(0.12), kw(tl, "mammals", "7"))
    put(M.whoosh(0.12), kw(tl, "big", "uski"))
    put(M.scan(0.8, 0.05), kw(tl, "ruler", "25"))                    # the ruler draws on
    put(M.scan(1.0, 0.05), kw(tl, "neck", "poori"))                  # the neck bracket draws on
    put(M.pop(), kw(tl, "neck", "aadmi"))
    put(M.ding(0.12), kw(tl, "leaves", "oonche"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "giraffe"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "aapki"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "barabar"))
    put(M.pop(), kw(tl, "touch", "ghar"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
