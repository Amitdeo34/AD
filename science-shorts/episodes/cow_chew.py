"""Short: "Gaay din bhar jugaali kyun karti hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- Cows are ruminants: their stomach has four compartments, the rumen, reticulum, omasum and abomasum, and the rumen
  is the largest. Tiny microbes in the rumen break down (ferment) tough plant feed such as grass. University of
  Minnesota Extension, "The ruminant digestive system" (Linn et al., reviewed 2021, extension.umn.edu): four
  compartments; the rumen is the largest; rumen microbes ferment the feed.
- While eating, cows chew very little and swallow quickly; later, while resting, they bring the feed back up as cud,
  chew it again and swallow it again. This is rumination (jugaali). UMN Extension (same page): little chewing while
  eating; during rest the cud is regurgitated, re-chewed and re-swallowed.
- How long: UMN Extension says cattle spend about 35-40 percent of each day ruminating; Mississippi State University
  Extension says about one third of the time; Texas A&M College of Veterinary Medicine & Biomedical Sciences, "The
  Remarkable Ruminant Digestive System" (8 Aug 2019, vetmed.tamu.edu): ruminating "even up to eight hours a day in
  healthy animals". The line says "lagbhag 8 ghante" (about 8 hours).
- The four-part stomach is shown only as a labelled, simplified DIAGRAM (not to scale), with the names RUMEN,
  RETICULUM, OMASUM, ABOMASUM. The microbes in the rumen zoom, the path of the swallowed grass and the cud coming back
  up are drawn diagrams over real photos, each tagged "DIAGRAM".
- Safety: watch cows only with a grown-up and from a distance, and never stand behind a cow (cattle can kick
  backwards). General farm-safety advice, given as a safety tip, not as a science fact.

Photos and clip: Wikimedia Commons, each licence checked on its file page (CC0, CC BY 2.0, CC BY 4.0);
full credits in episodes/cow_chew_credits.txt. The chewing clip is 4 seconds (12 frames a second) cut from
"Cattle ruminating.webm" (CC BY 2.0, Karen Roe), a cow chewing its cud.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
Line 1 ("End mein quiz bhi hai") is misheard by speech recognition in every take: a human should listen once.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Gaay din bhar jugaali kyun karti hai?"
OUT_NAME = "gaay_jugaali_kyun_karti_hai.mp4"
SLUG = "cow_chew"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Gaay din bhar jugaali kyun karti hai?",
     "गाय दिन भर जुगाली क्यों करती है?"),
    ("tease", "Iska raaz uske pet mein hai! End mein quiz bhi hai!",
     "इसका राज उसके पेट में है! एंड में क्विज भी है!"),
    ("rumi", "Gaay ek ruminant hai, yaani jugaali karne wala jaanwar!",
     "गाय एक रूमिनेंट है, यानी जुगाली करने वाला जानवर!"),
    ("swallow", "Charte waqt gaay ghaas ko jaldi jaldi nigal leti hai!",
     "चरते वक्त गाय घास को जल्दी जल्दी निगल लेती है!"),
    ("stomach", "Gaay ke pet ke chaar hisse hote hain!",
     "गाय के पेट के चार हिस्से होते हैं!"),
    ("rumen", "Sabse bade pehle hisse mein, nanhe microbes sakht ghaas ko todte hain!",
     "सबसे बड़े पहले हिस्से में, नन्हे माइक्रोब्स सख्त घास को तोड़ते हैं!"),
    ("cud", "Phir aaraam karte samay, ghaas ke chhote gole wapas munh mein aate hain!",
     "फिर आराम करते समय, घास के छोटे गोले वापस मुंह में आते हैं!"),
    ("chew", "Gaay unhe dobaara chabaati hai, isi ko jugaali kehte hain!",
     "गाय उन्हें दोबारा चबाती है, इसी को जुगाली कहते हैं!"),
    ("twist", "Kya aap jaante ho? Gaay din mein lagbhag 8 ghante sirf jugaali karti hai!",
     "क्या आप जानते हो? गाय दिन में लगभग आठ घंटे सिर्फ जुगाली करती है!"),
    ("home", "Ghar par dekho! Kisi bade ke saath gaushala jao, aur door se gaay ki jugaali dekho!",
     "घर पर देखो! किसी बड़े के साथ गौशाला जाओ, और दूर से गाय की जुगाली देखो!"),
    ("home", "Gaay ke peeche kabhi khade mat hona!",
     "गाय के पीछे कभी खड़े मत होना!"),
    ("quiz", "Quiz time! Gaay ke pet ke kitne hisse hote hain?",
     "क्विज टाइम! गाय के पेट के कितने हिस्से होते हैं?"),
    ("answer", "Chaar hisse! Sahi jawaab dene walon ko shabaash!",
     "चार हिस्से! सही जवाब देने वालों को शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"gaay", "jugaali", "kyun", "raaz", "pet", "quiz", "ruminant", "ghaas", "jaldi", "nigal", "chaar",
             "hisse", "microbes", "sakht", "gole", "munh", "dobaara", "chabaati", "8", "ghante", "gaushala", "door",
             "peeche", "shabaash"}
ASSETS = {
    "zen": ("File:Zen (5581511232).jpg", "CC BY 2.0", "Nico Crisafulli"),
    "jaipur": ("File:Cow in Jaipur bazaar.jpg", "CC0", "Dudva"),
    "vag2": ("File:Vagator, Goa, India, Sacred Cows.jpg", "CC BY 4.0", "Vyacheslav Argenberg"),
    "g150": ("File:P1380150 - Flickr - gailhampshire.jpg", "CC BY 2.0", "gailhampshire"),
    "anj1": ("File:Anjuna, Goa, India, Holy Hindu cow.jpg", "CC BY 4.0", "Vyacheslav Argenberg"),
    "lidder": ("File:Cow in Meadow, Lidder Valley (14598306153).jpg", "CC BY 2.0", "Mike Prince"),
    "love": ("File:Love in animal.jpg", "CC BY 4.0", "Aishhire"),
    "g673": ("File:P1370673 - Flickr - gailhampshire.jpg", "CC BY 2.0", "gailhampshire"),
}
CLIPS = {
    "Cattle ruminating.webm": ("CC BY 2.0", "Karen Roe"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 11, 5: 3, 11: 3}       # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"hook": 0.3, "tease": 0.3, "rumi": 0.3, "swallow": 0.3, "stomach": 0.4, "rumen": 0.4, "cud": 0.3,
        "chew": 0.4, "twist": 0.4, "home": 0.3, "quiz": 1.6, "answer": 0.3}


def kwl(tl, scene, li, word, which=0):
    """Like kw(), for the li-th line of a scene (kw() only reads the scene's first line)."""
    l = tl["lines"][tl["scenes"][scene]["line"] + li]
    n = 0
    for w in l["words"]:
        if "".join(c for c in w["w"].lower() if c.isalnum()).startswith(word):
            if n == which:
                return w["s"]
            n += 1
    return l["s"]


def music_hits(tl, kw):
    return [kw(tl, "stomach", "chaar"), kw(tl, "twist", "ghante")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    j = kw(tl, "hook", "jugaali")
    for i in range(3):                                               # chewing
        put(M.click(0.3), j + i * 0.22, pan=-0.2)
    put(M.boom(0.18), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)               # the "?" card pulls out
    put(M.pop(), kw(tl, "tease", "pet"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.boom(0.15), kw(tl, "rumi", "ruminant"))
    put(M.pop(), kw(tl, "rumi", "yaani"))
    for i in range(4):                                               # ticks on the resting cows
        put(M.pop(0.12), kw(tl, "rumi", "jugaali") + i * 0.15, pan=-0.3 + 0.2 * i)
    put(M.pop(), kw(tl, "swallow", "ghaas"))
    put(M.scan(0.7, 0.05), kw(tl, "swallow", "jaldi"))               # the dotted path draws
    put(M.ding(0.12), kw(tl, "swallow", "nigal"))
    c = kw(tl, "stomach", "chaar")
    for i in range(4):                                               # the four parts pop in
        put(M.pop(0.16), c + i * 0.22, pan=-0.3 + 0.2 * i)
    put(M.ding(0.12), kw(tl, "stomach", "hisse") + 0.2)
    put(M.whoosh(0.12), kw(tl, "rumen", "sabse") + 0.3)              # zoom into the rumen
    put(M.scan(0.8, 0.05), kw(tl, "rumen", "microbes"))
    put(M.ding(0.12), kw(tl, "rumen", "todte"))
    put(M.pop(), kw(tl, "cud", "aaraam"))
    put(M.scan(0.7, 0.05), kw(tl, "cud", "wapas"))                   # the cud comes back up
    put(M.ding(0.12), kw(tl, "cud", "munh"))
    b = kw(tl, "chew", "chabaati")
    for i in range(3):                                               # CHAP! CHAP! CHAP!
        put(M.click(0.4), b + i * 0.55, pan=0.2)
    put(M.boom(0.15), kw(tl, "chew", "jugaali"))                     # the stamp
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "jaante"))
    put(M.whoosh(0.12), kw(tl, "twist", "gaay") - 0.25)
    la, gh = kw(tl, "twist", "lagbhag"), kw(tl, "twist", "ghante")
    span = max(0.6, gh - la + 0.4)
    for i in range(8):                                               # the clock counts to 8
        put(M.click(0.16), la + (i + 1) * span / 8)
    put(M.boom(0.15), gh)
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.pop(), kw(tl, "home", "gaushala"))
    put(M.ding(0.12), kw(tl, "home", "door"))
    put(M.boom(0.12), kwl(tl, "home", 1, "peeche"))                  # the danger zone
    put(M.pop(), kwl(tl, "home", 1, "mat"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(3):
        put(M.pop(0.12), kw(tl, "quiz", "kitne") + 0.15 + i * 0.15, pan=-0.3 + 0.3 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.16), kw(tl, "answer", "chaar") + 0.2)
    put(M.ding(0.12), kw(tl, "answer", "shabaash"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
