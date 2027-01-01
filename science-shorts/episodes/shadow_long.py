"""Short: "Shaam ko parchhai lambi kyun hoti hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- Light travels in straight lines; a shadow forms wherever an opaque object is in the path of light.
  UCAR Center for Science Education, "Sunshine and Shadows" (scied.ucar.edu/activity/sunshine-shadows):
  "A shadow will form wherever an opaque object is in the path of light."
- When the Sun is high in the sky (around midday) shadows are short; when it is low (morning, evening) they are long.
  UCAR, "Sunshine and Shadows": "When the Sun is low in the sky, a student's shadow will look longer." "When the Sun is
  higher in the sky, a student's shadow will be shorter." University of Chicago eCUIP Digital Library, Cultural
  Astronomy lesson "The Sun" (ecuip.lib.uchicago.edu/classroom/science/cultural_astronomy/lessons_sun-04.html): "the
  higher the Sun, the shorter the shadow, the lower ... the Sun is in the sky, the longer the shadow."
- A shadow points away from the Sun: eCUIP: "If the Sun is in the eastern sky, then the shadow falls west, if the Sun
  is in the western sky, the shadow falls east." (The evening Sun is in the west, so evening shadows point east.)
- People told the time from shadows long ago (sundials). NASA Science, "Create a Sundial Activity": "For thousands of
  years, people have watched the Sun to tell time." Royal Museums Greenwich, "Sundials" (rmg.co.uk/stories/time/
  sundials): the first sundial was a stick in the ground, and the changing length of its shadow could be used to tell
  the time.
- Jantar Mantar, Jaipur: an observatory built by Maharaja Sawai Jai Singh II (1728-1734), a UNESCO World Heritage Site;
  its Samrat Yantra is a huge stone sundial. Ministry of Tourism, Government of India, "Jantar Mantar, Jaipur"
  (incredibleindia.gov.in/en/rajasthan/jaipur/jantar-mantar): "a colossal sundial", "a UNESCO World Heritage Site".
  The page also gives a height and an accuracy; the voice gives no numbers, and the on-screen text says only
  "BAHUT BADI DHOOP GHADI" (a very big sundial).
- Safety: never look straight at the Sun. UCAR, "Sunshine and Shadows": "Instruct students to never look directly at
  the Sun. The light can cause eye damage."
- The ray drawings (high Sun, low Sun, Sun in the west, chalk marks) are DIAGRAMS, not photos.
- The answer card shows a real photo of a box at the "zero shadow" moment at solar noon in Howrah (West Bengal), when the
  Sun was straight overhead there and the shadow all but vanished (file name and category "Zero-shadow day" on Commons).
- Not claimed: shadow lengths in numbers, exact times, the Samrat Yantra's size or accuracy, or that the noon Sun is
  straight overhead everywhere (the voice says "bahut upar", very high).

Photos: Wikimedia Commons (public domain, CC0, CC BY 2.0 / 3.0 / 4.0), each licence checked; full credits in
episodes/shadow_long_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Shaam ko parchhai lambi kyun hoti hai?"
OUT_NAME = "shaam_ko_parchhai_lambi_kyun_hoti_hai.mp4"
SLUG = "shadow_long"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Shaam ko parchhai lambi kyun hoti hai?",
     "शाम को परछाई लंबी क्यों होती है?"),
    ("tease", "Raaz sooraj ki oonchaai mein hai! End mein quiz bhi hai!",
     "राज सूरज की ऊंचाई में है! एंड में क्विज भी है!"),
    ("block", "Jahan koi cheez roshni rokti hai, wahan parchhai banti hai!",
     "जहां कोई चीज रोशनी रोकती है, वहां परछाई बनती है!"),
    ("noon", "Dopahar ko sooraj bahut upar hota hai, toh parchhai chhoti!",
     "दोपहर को सूरज बहुत ऊपर होता है, तो परछाई छोटी!"),
    ("low", "Subah aur shaam sooraj neeche hota hai, toh parchhai lambi, bahut lambi!",
     "सुबह और शाम सूरज नीचे होता है, तो परछाई लंबी, बहुत लंबी!"),
    ("away", "Parchhai hamesha sooraj se ulti taraf banti hai!",
     "परछाई हमेशा सूरज से उल्टी तरफ बनती है!"),
    ("west", "Shaam ko sooraj pashchim mein, toh parchhai poorab mein!",
     "शाम को सूरज पश्चिम में, तो परछाई पूरब में!"),
    ("twist", "Kya aap jaante ho? Purane zamaane mein log parchhai dekh kar samay batate the!",
     "क्या आप जानते हो? पुराने जमाने में लोग परछाई देख कर समय बताते थे!"),
    ("sundial", "Ise dhoop ghadi kehte hain, jaise Jaipur ke Jantar Mantar mein!",
     "इसे धूप घड़ी कहते हैं, जैसे जयपुर के जंतर मंतर में!"),
    ("home", "Badon ke saath, subah, dopahar aur shaam parchhai ka sira chalk se maark karo!",
     "बड़ों के साथ, सुबह, दोपहर और शाम परछाई का सिरा चॉक से मार्क करो!"),
    ("safe", "Sooraj ki taraf seedha kabhi mat dekhna!",
     "सूरज की तरफ सीधा कभी मत देखना!"),
    ("quiz", "Quiz time! Parchhai sabse chhoti kab hoti hai?",
     "क्विज टाइम! परछाई सबसे छोटी कब होती है?"),
    ("answer", "Bilkul sahi, dopahar ko! Shaabaash!",
     "बिल्कुल सही, दोपहर को! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"shaam", "parchhai", "lambi", "kyun", "raaz", "sooraj", "oonchaai", "quiz", "roshni", "rokti",
             "dopahar", "upar", "chhoti", "subah", "neeche", "bahut", "ulti", "pashchim", "poorab", "samay",
             "dhoop", "ghadi", "jaipur", "jantar", "mantar", "badon", "chalk", "sira", "maark", "seedha", "mat",
             "sahi", "shaabaash"}
ASSETS = {
    "sand": ("File:People Shadow.JPG", "Public domain", "Purityofspirit"),
    "walk": ("File:Cienie - 2025.03.02.jpg", "CC BY 4.0", "Aw58"),
    "crowd": ("File:Anonymous walking shadows (866440233).jpg", "CC BY 2.0", "Feliciano Guimarães"),
    "bike": ("File:-Тень.jpg", "CC BY 4.0", "Mikhail Kapychka"),
    "noon": ("File:Zero Shadow Moment At Solar Noon - Howrah 20230707 114434.jpg", "CC BY 3.0", "Biswarup Ganguly"),
    "yantra": ("File:Jaipur, Jantar Mantar, Brihat Samrat Yantra (9713595658).jpg", "CC BY 2.0", "Arian Zwegers"),
    "scale": ("File:Accuracy of 2 seconds Samrat Yantra Jantar Mantar Jaipur India - panoramio.jpg", "CC BY 3.0",
              "Hiroki Ogawa"),
    "path": ("File:09371jfVigna unguiculata Fields Bustos Bulacanfvf 06.jpg", "CC0", "Judgefloro"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 3: 11, 9: 11, 11: 11}   # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {10: 0.95, 12: 0.9}                 # per-line speeds (a short line at 1.05 drops its opening words)
HOLD = {"hook": 0.1, "tease": 0.1, "block": 0.2, "noon": 0.3, "low": 0.3, "away": 0.2, "west": 0.3,
        "twist": 0.15, "sundial": 0.25, "home": 0.2, "safe": 0.25, "quiz": 1.4, "answer": 0.25}


def music_hits(tl, kw):
    return [kw(tl, "low", "lambi"), kw(tl, "twist", "samay")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)
    put(M.pop(), kw(tl, "tease", "oonchaai"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "block", "rokti"))                           # the rays stop at the object
    put(M.ding(0.12), kw(tl, "block", "parchhai"))
    put(M.whoosh(0.12), kw(tl, "noon", "upar"))                      # the sun climbs
    put(M.pop(), kw(tl, "noon", "chhoti"))
    put(M.whoosh(0.12), kw(tl, "low", "neeche"))                     # the sun sinks
    put(M.whoosh(0.14), kw(tl, "low", "lambi"))                      # the shadow stretches
    put(M.ding(0.12), kw(tl, "low", "bahut"))
    put(M.pop(), kw(tl, "away", "sooraj"))
    put(M.whoosh(0.12), kw(tl, "away", "ulti"))
    put(M.pop(), kw(tl, "west", "pashchim"), pan=-0.3)
    put(M.pop(), kw(tl, "west", "poorab"), pan=0.3)
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "jaante"))
    put(M.ding(0.12), kw(tl, "twist", "samay"))
    put(M.boom(0.18), kw(tl, "sundial", "dhoop"))
    put(M.pop(), kw(tl, "sundial", "jaipur"))
    put(M.pop(), kw(tl, "home", "badon"))
    for i, w in enumerate(["subah", "dopahar", "shaam"]):
        put(M.pop(0.14), kw(tl, "home", w), pan=-0.3 + 0.3 * i)
    put(M.whoosh(0.12), kw(tl, "safe", "mat"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(3):
        put(M.pop(0.12), kw(tl, "quiz", "kab") + 0.15 + i * 0.15, pan=-0.3 + 0.3 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "dopahar") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
