"""Short: "Paani mein ungliyan jhurridar kyun ho jaati hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used (no numbers in the voice):
  - after more than a few minutes in water, the skin of the fingers and toes wrinkles; it is not just the skin
    soaking up water: nerves tell the blood vessels under the skin to narrow, and the skin pulls into wrinkles
    (Guy German, Binghamton University, The Conversation, "Why do fingers get wrinkly after a long bath or swim? A
    biomedical engineer explains", 28 Aug 2023: "When your hands and feet come into contact with water for more
    than a few minutes" ... "the autonomic nervous system responds by constricting the blood vessels"; Scientific
    American, "Why do our fingers and toes wrinkle during a bath?", 2013: "the distinctive wrinkling is caused by
    blood vessels constricting below the skin"); said as "kuch minute", no exact time
  - fingers whose nerves are damaged do not wrinkle (Scientific American 2013: "researchers have known since the
    1930s that the effect does not occur when there is nerve damage in the fingers"; German 2023: "With nerve
    damage, this constriction doesn't occur")
  - scientists think the wrinkles may help us grip wet things, like the treads on a tyre: in a Newcastle University
    study, people moved wet marbles faster with wrinkled fingers (Kareklas, Nettle and Smulders, "Water-induced
    finger wrinkles improve handling of wet objects", Biology Letters 9: 20120999, January 2013; Newcastle
    University press release, 9 Jan 2013; Smithsonian Magazine, "Proven: Pruney Fingers Give You a Better Grip",
    9 Jan 2013: wrinkled participants "moved wet marbles 12 percent more quickly"; the wrinkles work "like the
    tread on a tire"). Not every study agrees (Haseleu et al., "Water-induced finger wrinkles do not affect touch
    acuity or dexterity in handling wet objects", PLOS ONE, 2014), so the voice says "scientists sochte hain"
  - the wrinkles go away after drying off (German 2023: "your pruny digits will go back to normal once you've
    dried off"); said as "thodi der mein"
  - ghar par dekho: with a grown-up, pick up wet marbles with wrinkly and with dry fingers (on screen and in the
    description: keep marbles away from small children)
  - left out: sweat ducts and salt, the debate on evolution, minutes and percentages

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Paani mein ungliyan jhurridar kyun ho jaati hain?"
OUT_NAME = "paani_mein_ungliyan_jhurridar_kyun.mp4"
SLUG = "finger_wrinkle"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Der tak nahaane par, ungliyan jhurridar kyun ho jaati hain?",
     "देर तक नहाने पर, उंगलियाँ झुर्रीदार क्यों हो जाती हैं?"),
    ("tease", "Kya skin paani se phool jaati hai? Nahi! Raaz kuch aur hai, end mein quiz bhi!",
     "क्या स्किन पानी से फूल जाती है? नहीं! राज कुछ और है, एंड में क्विज भी!"),
    ("time", "Kuch minute paani mein rehne par, haath pair ki ungliyon par jhurriyan aa jaati hain.",
     "कुछ मिनट पानी में रहने पर, हाथ पैर की उंगलियों पर झुर्रियाँ आ जाती हैं।"),
    ("nerve", "Asli kaam karti hain hamari nasein!",
     "असली काम करती हैं हमारी नसें!"),
    ("vessel", "Nasein, skin ke neeche khoon ki naliyon ko, patla hone ka sandesh deti hain.",
     "नसें, स्किन के नीचे खून की नलियों को, पतला होने का संदेश देती हैं।"),
    ("pull", "Naliyan patli hoti hain, toh skin andar khinchkar jhurridar ho jaati hai!",
     "नलियाँ पतली होती हैं, तो स्किन अंदर खिंचकर झुर्रीदार हो जाती है!"),
    ("twist", "Kya aap jaante ho? Nasein kharab hon, toh jhurriyan nahi bantin!",
     "क्या आप जानते हो? नसें खराब हों, तो झुर्रियाँ नहीं बनतीं!"),
    ("why", "Jhurriyan kis kaam ki? Scientists sochte hain, ye geeli cheezein pakadne mein madad karti hain!",
     "झुर्रियाँ किस काम की? साइंटिस्ट्स सोचते हैं, ये गीली चीजें पकड़ने में मदद करती हैं!"),
    ("tyre", "Bilkul tyre ki dhaariyon jaise, jo geeli sadak par fisalne nahi deti!",
     "बिल्कुल टायर की धारियों जैसे, जो गीली सड़क पर फिसलने नहीं देतीं!"),
    ("home", "Ghar par dekho! Kisi bade ke saath, jhurridar aur sookhi ungliyon se, geele kanche uthao!",
     "घर पर देखो! किसी बड़े के साथ, झुर्रीदार और सूखी उंगलियों से, गीले कंचे उठाओ!"),
    ("quiz", "Quiz time! Haath sukhaane ke baad, jhurriyan rahengi, ya chali jaayengi?",
     "क्विज टाइम! हाथ सुखाने के बाद, झुर्रियाँ रहेंगी, या चली जाएँगी?"),
    ("answer", "Chali jaayengi! Thodi der mein ungliyan phir chikni ho jaati hain.",
     "चली जाएँगी! थोड़ी देर में उंगलियाँ फिर चिकनी हो जाती हैं।"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"ungliyan", "jhurridar", "skin", "paani", "phool", "raaz", "quiz", "minute", "haath", "pair",
             "jhurriyan", "nasein", "khoon", "naliyon", "patla", "sandesh", "patli", "khinchkar", "kharab", "geeli",
             "pakadne", "tyre", "dhaariyon", "fisalne", "bade", "sookhi", "kanche", "chali", "chikni", "like",
             "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "fingers": ("File:Wrinkly Fingers 001.JPG", "CC BY 3.0", "Sebastian Wallroth"),
    "sole": ("File:Adult sole showing water immersion wrinkling.JPG", "Public domain", "Lincanary"),
    "tap": ("File:Person rinsing a hand under a black faucet at a bathroom sink.jpg", "CC BY 2.0", "Shixart1985"),
    "kidwash": ("File:Child washing hands closeup.jpg", "CC BY 2.0", "Shixart1985"),
    "marblehand": ("File:Glass marble in hand (Unsplash).jpg", "CC0", "Dewang Gupta"),
    "marbles": ("File:Several marbles.jpg", "CC0", "Conrad 7"),
    "tyre": ("File:Close view of worn tire showing tread patterns and dirt in a garage setting.jpg", "CC BY 2.0",
             "Shixart1985"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {9: 11, 10: 11}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {9: 0.9}                        # per-line speeds
HOLD = {"quiz": 1.6}                  # extra seconds after a scene's last line (the quiz countdown)


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "nerve", "nasein"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "jhurridar"), pan=0.3)           # the question
    put(M.pop(), kw(tl, "tease", "phool"), pan=-0.3)
    put(M.boom(0.18), kw(tl, "tease", "nahi"))                       # the NAHI stamp
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "time", "haath"), pan=-0.3)
    put(M.pop(), kw(tl, "time", "pair"), pan=0.3)
    put(M.ding(0.12), kw(tl, "time", "jhurriyan"))
    put(M.scan(0.8, 0.05), kw(tl, "nerve", "asli"))                  # the nerve lights up
    put(M.boom(0.2), kw(tl, "nerve", "nasein"))
    put(M.pop(), kw(tl, "vessel", "khoon"))
    put(M.ding(0.12), kw(tl, "vessel", "sandesh"))
    put(M.whoosh(0.1), kw(tl, "pull", "andar"))
    put(M.ding(0.14), kw(tl, "pull", "jhurridar"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.pop(), kw(tl, "twist", "nahi"))
    put(M.pop(), kw(tl, "why", "kis"))
    put(M.ding(0.12), kw(tl, "why", "geeli"))
    put(M.pop(), kw(tl, "tyre", "dhaariyon"))
    put(M.ding(0.12), kw(tl, "tyre", "fisalne"))
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.pop(), kw(tl, "home", "jhurridar"), pan=-0.3)
    put(M.pop(), kw(tl, "home", "sookhi"), pan=0.3)
    put(M.ding(0.12), kw(tl, "home", "kanche"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "rahengi"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "chali"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "chali"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
