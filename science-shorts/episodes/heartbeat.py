"""Short: "Dil ek din mein kitni baar dhadakta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used:
  - the heart is a muscle about the size of your fist, and it moves blood all through the body (Cleveland Clinic,
    "Heart": "Your muscular heart, the main organ in your cardiovascular system, is vital for life."; "Generally,
    your heart is about the same size as your fist."; "Your heart's main function is to move blood throughout your
    body."; Cleveland Clinic Health Essentials, "Facts About the Heart": "A child's heart is about the size of a
    single fist."); said as "lagbhag aapki mutthi jitna"
  - the heart is a pump that moves blood in blood vessels throughout the body (Nemours KidsHealth, "Heart and
    Circulatory System": "The heart is an organ that's a pump"; "The system moves blood in these blood vessels
    throughout the body.")
  - an adult's resting heart rate is about 60 to 100 beats a minute (American Heart Association, "Target Heart
    Rates Chart": "For most adults, a resting heart rate between 60 and 100 beats per minute is normal."; Nemours
    KidsHealth: "usually beating about 60 to 100 times per minute"); said with "lagbhag"
  - the heart beats about 100,000 times a day (Cleveland Clinic Health Essentials, "Facts About the Heart": "Your
    heart beats about 100,000 times per day."); said as "lagbhag 1 lakh"
  - children's hearts beat faster than adults' (Cleveland Clinic, "Heart Rate": normal resting heart rate "5 to
    12 years (school age): 75 to 118 bpm", "18 and above (adult): 60 to 100 bpm"); on screen as "lagbhag 75-118"
  - the heart beats faster when we run or play, so the muscles get more oxygen, and slower in sleep (Nemours
    KidsHealth: "when you're exercising, the heart pumps faster so that your muscles get more oxygen and can work
    harder"; Cleveland Clinic, "Heart Rate": "They may be lower when you're asleep. They may be faster when you're
    active."; Children's Health (Dallas), "Is your child's heart rate healthy?": "from a slow, steady beat while
    resting or sleeping to a higher rate during exercise")
  - ghar par dekho: feel the pulse on the inside of the wrist, thumb side, with the tips of two fingers, not the
    thumb (American Heart Association: "Take your pulse on the inside of your wrist, on the thumb side." "Use the
    tips of your first two fingers (not your thumb) and press lightly over the artery."); count for 15 seconds and
    multiply by 4 (Children's Health: "Count how many beats you feel in 15 seconds." "Then multiply that number by 4
    to determine your child's beats per minute."); then jump for 30 seconds with a grown-up and count again
  - left out: chambers and valves, heart disease, blood pressure, lifetime totals

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Dil ek din mein kitni baar dhadakta hai?"
OUT_NAME = "dil_kitni_baar_dhadakta_hai.mp4"
SLUG = "heartbeat"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Dil ek din mein kitni baar dhadakta hai?",
     "दिल एक दिन में कितनी बार धड़कता है?"),
    ("tease", "Andaaza lagao! Jawab chaunka dega, end mein quiz bhi hai!",
     "अंदाजा लगाओ! जवाब चौंका देगा, एंड में क्विज भी है!"),
    ("fist", "Dil ek muscle hai, lagbhag aapki mutthi jitna bada!",
     "दिल एक मसल है, लगभग आपकी मुट्ठी जितना बड़ा!"),
    ("pump", "Har dhadkan par, ye khoon ko naliyon se poore shareer mein bhejta hai!",
     "हर धड़कन पर, ये खून को नलियों से पूरे शरीर में भेजता है!"),
    ("minute", "Bado ka dil har minute, lagbhag 60 se 100 baar dhadakta hai.",
     "बड़ों का दिल हर मिनट, लगभग साठ से सौ बार धड़कता है।"),
    ("day", "Poore din mein, lagbhag 1 lakh baar! Dhak dhak dhak!",
     "पूरे दिन में, लगभग एक लाख बार! धक धक धक!"),
    ("twist", "Kya aap jaante ho? Bachchon ka dil, bado se bhi tez dhadakta hai!",
     "क्या आप जानते हो? बच्चों का दिल, बड़ों से भी तेज धड़कता है!"),
    ("run", "Daudne aur khelne par dil aur tez dhadakta hai, taaki muscles ko zyada oxygen mile!",
     "दौड़ने और खेलने पर दिल और तेज धड़कता है, ताकि मसल्स को ज्यादा ऑक्सीजन मिले!"),
    ("home", "Ghar par dekho! Kalaai par do ungliyan rakho, angootha nahi!",
     "घर पर देखो! कलाई पर दो उंगलियाँ रखो, अंगूठा नहीं!"),
    ("count", "15 second dhadkan gino, aur 4 se guna karo! Phir kisi bade ke saath, 30 second kood kar dobara gino!",
     "पंद्रह सेकंड धड़कन गिनो, और चार से गुणा करो! फिर किसी बड़े के साथ, तीस सेकंड कूदकर दोबारा गिनो!"),
    ("quiz", "Quiz time! Sote samay dil tez dhadakta hai, ya dheere?",
     "क्विज टाइम! सोते समय दिल तेज धड़कता है, या धीरे?"),
    ("answer", "Dheere! Neend mein shareer aaram karta hai, toh dil bhi aaram se dhadakta hai!",
     "धीरे! नींद में शरीर आराम करता है, तो दिल भी आराम से धड़कता है!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"dil", "din", "dhadakta", "andaaza", "quiz", "muscle", "mutthi", "dhadkan", "khoon", "naliyon",
             "shareer", "minute", "60", "100", "1", "lakh", "dhak", "bachchon", "tez", "daudne", "khelne",
             "oxygen", "kalaai", "ungliyan", "angootha", "15", "second", "4", "guna", "30", "kood", "sote",
             "dheere", "neend", "aaram", "like", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "steth": ("File:Health Health - Stethoscope - 50191694581.jpg", "CC BY 2.0", "formulatehealth"),
    "model": ("File:Dresden, Deutsches Hygiene-Museum, anatomisches Modell, Herz.jpg", "CC BY 4.0", "Dguendel"),
    "heartart": ("File:Heart anterior exterior view.jpg", "CC BY 2.5", "Patrick J. Lynch, medical illustrator"),
    "circ": ("File:Circulatory System no tags.svg", "Public domain", "LadyofHats (Mariana Ruiz Villarreal)"),
    "fist": ("File:Baby's closed fist.jpg", "CC0", "Wilfredo Rodríguez (Wilfredor)"),
    "pool": ("File:Jumping (20036718725).jpg", "CC BY 2.0", "Evan Delshaw"),
    "rope": ("File:Children play jump rope outside a rustic building during a sunny afternoon in a friendly neighborhood gathering.jpg",
             "CC BY 2.0", "Shixart1985"),
    "hop": ("File:Hopscotch in California.jpg", "CC BY 2.0", "Dave Parker"),
    "pulse": ("File:Radial pulse.jpg", "Public domain", "U.S. Air Force Staff Sgt. Jeanette Copeland"),
    "sleep": ("File:A child sleeping.jpg", "Public domain", "Alessandro Zangrilli"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {2: 3, 8: 3, 11: 3}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {5: 0.9, 10: 0.9}                        # per-line speeds
HOLD = {"day": 0.5, "twist": 0.3, "count": 0.5, "quiz": 1.6, "answer": 0.3}                  # extra seconds after a scene's last line (the quiz countdown)


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "day", "1"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "kitni"), pan=0.3)               # the question
    put(M.pop(), kw(tl, "tease", "andaaza"), pan=-0.3)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "fist", "muscle"), pan=-0.2)
    put(M.ding(0.12), kw(tl, "fist", "mutthi"))
    put(M.whoosh(0.12), kw(tl, "pump", "khoon"))
    put(M.ding(0.12), kw(tl, "pump", "shareer"))
    put(M.scan(1.0, 0.05), kw(tl, "minute", "har"))                  # the counter runs
    put(M.ding(0.12), kw(tl, "minute", "60"))
    put(M.boom(0.22), kw(tl, "day", "1"))                            # 1 lakh
    put(M.pop(), kw(tl, "day", "dhak"))
    put(M.pop(), kw(tl, "day", "dhak", 1))
    put(M.pop(), kw(tl, "day", "dhak", 2))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.ding(0.14), kw(tl, "twist", "tez"))
    put(M.whoosh(0.12), kw(tl, "run", "daudne"))
    put(M.ding(0.12), kw(tl, "run", "oxygen"))
    put(M.pop(), kw(tl, "home", "kalaai"))
    put(M.pop(), kw(tl, "home", "ungliyan"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "home", "angootha"), pan=0.3)
    put(M.ding(0.12), kw(tl, "count", "4"))
    put(M.whoosh(0.1), kw(tl, "count", "kood"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "tez"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "dheere"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "dheere"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
