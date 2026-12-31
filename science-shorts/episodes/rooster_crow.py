"""Short: "Murga subah subah kyun bolta hai?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
Facts used (checked against reliable sources):
- A rooster has a body clock (circadian clock) inside, and it tells him when morning is coming. Shimmura and
  Yoshimura, "Circadian clock determines the timing of rooster crowing", Current Biology 23, R231-R233 (2013),
  doi 10.1016/j.cub.2013.02.015. Nagoya University ITbM research highlight "How a Rooster Knows to Crow at Dawn?"
  (13 Jun 2013): "a rooster's circadian clock drives their crowing at dawn".
- So he starts crowing in the dark, before the light comes. Nagoya University press release "Cock-a-doodle-doo: No
  Need for an Alarm Clock" (2013): in a 12 h light / 12 h dark room the roosters started crowing about two to three
  hours before the lights came on. Shimmura, Ohashi and Yoshimura, Scientific Reports 5:11683 (2015), PMC4512148:
  predawn crowing began about 1.83 h before light onset. (The Short only says "before the light".)
- Scientists kept roosters in dim light all the time, and they still crowed every morning. Cell Press / ScienceDaily
  (18 Mar 2013) on the Current Biology study: "Under round-the-clock dim lighting, the roosters kept right on crowing
  each morning just before dawn"; the Nagoya release gives a free-running period of about 23.7 h in constant dim
  light.
- Bright light or a sound can make a rooster crow at any time of day. Cell Press / ScienceDaily (2013): outside
  cues, "a car's headlights, for instance", will set a rooster off "at any time of day"; Scientific Reports 2015:
  light and the crowing of other roosters also make roosters crow.
- Twist: the top-ranking rooster of a group crows first, and the others wait for him. Scientific Reports 2015
  ("The highest-ranking rooster has priority to announce the break of dawn"): the top-ranking rooster always began
  the predawn crowing, and the subordinates followed in order of rank. Nagoya University ITbM news (24 Jul 2015):
  subordinate roosters "have the patience to wait every morning for the most dominant rooster".
- Not used: "hens do not crow" (no reliable source found for this build), any number of hours in the voice.
Safety: no cock fights, no birds kept for meat, no cramped cages; the Short says not to chase or catch roosters and to
watch from far away, and to go with grown-ups.
Visuals: real photos (roosters crowing, a rooster in a village in Punjab, a rooster in the Sundarbans, an Indian
country rooster close up, roosters with hens in open yards, dawn over a village in West Bengal) as camera moves or
framed cards, with clean drawn graphics: a DIAGRAM of a clock inside the bird, a DIAGRAM night-to-sunrise dial, a
DIAGRAM of the dim-light experiment, a DIAGRAM of the crowing order, sound rings, labels, ticks, crosses and quiz
cards. Real sound: a rooster crowing (public domain recording from Commons), played in a 1.3 s pause after "subah
suno" (HOLD home), a little quieter than the voice and never under it. No drawn faces.
Photos: Wikimedia Commons (public domain / CC0, CC BY), each licence checked through the Commons API; full credits in
episodes/rooster_crow_credits.txt.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Murga subah subah kyun bolta hai?"
OUT_NAME = "murga_subah_subah_kyun_bolta_hai.mp4"
SLUG = "rooster_crow"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Murga subah subah kyun bolta hai?",
     "मुर्गा सुबह सुबह क्यों बोलता है?"),
    ("tease", "Raaz murge ke andar chhupa hai! End mein quiz bhi hai!",
     "राज मुर्गे के अंदर छुपा है! एंड में क्विज भी है!"),
    ("clock", "Murge ke andar ek ghadi hoti hai, jise body clock kehte hain!",
     "मुर्गे के अंदर एक घड़ी होती है, जिसे बॉडी क्लॉक कहते हैं!"),
    ("dawn", "Yeh ghadi batati hai ki subah hone wali hai!",
     "ये घड़ी बताती है कि सुबह होने वाली है!"),
    ("dark", "Isliye murga roshni aane se pehle hi, andhere mein bolne lagta hai!",
     "इसलिए मुर्गा रोशनी आने से पहले ही, अंधेरे में बोलने लगता है!"),
    ("study", "Scientists ne murgon ko hamesha dheemi roshni mein rakha, phir bhi woh roz subah bole!",
     "साइंटिस्ट्स ने मुर्गों को हमेशा धीमी रोशनी में रखा, फिर भी वो रोज सुबह बोले!"),
    ("other", "Tez roshni ya awaaz se, murga din mein kabhi bhi bol sakta hai!",
     "तेज रोशनी या आवाज से, मुर्गा दिन में कभी भी बोल सकता है!"),
    ("twist", "Kya aap jaante ho? Jhund ka sabse taakatwar murga sabse pehle bolta hai!",
     "क्या आप जानते हो? झुंड का सबसे ताकतवर मुर्गा सबसे पहले बोलता है!"),
    ("wait", "Baaki murge uske bolne ka intezaar karte hain!",
     "बाकी मुर्गे उसके बोलने का इंतजार करते हैं!"),
    ("home", "Gaon jao toh badon ke saath, subah suno, murga kab bolta hai!",
     "गांव जाओ तो बड़ों के साथ, सुबह सुनो, मुर्गा कब बोलता है!"),
    ("safe", "Murgon ke peeche mat bhaago, mat pakdo, door se dekho!",
     "मुर्गों के पीछे मत भागो, मत पकड़ो, दूर से देखो!"),
    ("quiz", "Quiz time! Murga subah kaise jaanta hai, andar ki ghadi se, ya alarm clock se?",
     "क्विज टाइम! मुर्गा सुबह कैसे जानता है, अंदर की घड़ी से, या अलार्म क्लॉक से?"),
    ("answer", "Bilkul sahi! Murge ki andar ki ghadi se! Shaabaash!",
     "बिल्कुल सही! मुर्गे की अंदर की घड़ी से! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"murga", "subah", "kyun", "bolta", "raaz", "andar", "chhupa", "quiz", "ghadi", "body", "clock",
             "roshni", "pehle", "andhere", "scientists", "dheemi", "hamesha", "roz", "tez", "awaaz", "kabhi",
             "jhund", "taakatwar", "intezaar", "gaon", "badon", "suno", "peeche", "mat", "pakdo", "door",
             "dekho", "alarm", "bilkul", "shaabaash"}

ASSETS = {
    "crow1": ("File:2011-04-02 Viking Rooster.jpg", "CC BY 2.0", "Bernard McManus"),
    "crow2": ("File:Kukorékolás.jpg", "CC BY 2.0", "Máté Menyhárt"),
    "crow3": ("File:DSC 0429 (7190630180).jpg", "CC BY 2.0", "mustapha ennaimi from casablanca, maroc"),
    "faverolle": ("File:German Faverolle.jpg", "CC BY 3.0", "Dr lukanov"),
    "cockerel": ("File:Cockerel or rooster (10087278606).jpg", "CC BY 2.0", "grassrootsgroundswell"),
    "flock": ("File:La bunici (7280470926).jpg", "CC BY 2.0", "Cristian Bortes"),
    "hens2": ("File:Sachsenhahn mit Hennen.jpg", "CC0", "Pedalito"),
    "yard": ("File:Chickens of Riverlands (30466395892).jpg", "CC BY 2.0", "Andy Reago & Chrissy McClarren"),
    "village": ("File:The dawn breaks at my village... (8461326943).jpg", "CC BY 2.0", "Abhijit Kar Gupta"),
    "sunder": ("File:Satjelia Eco Village (Sunderbans) (37611028614).jpg", "CC BY 2.0", "Ankur P"),
    "country": ("File:A Countryside Hen sighted near some farms (51658983400).jpg", "CC BY 2.0", "Hari K Patibanda"),
    "brindpur": ("File:Brindpur Kapurthala Punjab India - panoramio (4).jpg", "CC BY 3.0", "sdjaspal"),
}
CLIPS = {}
SOUNDS = {
    "crow": ("File:Small rooster crowing.ogg", "Public domain", "alys"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 11, 2: 3, 11: 3}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "clock": 0.1, "dawn": 0.1, "dark": 0.1, "study": 0.1, "other": 0.1, "twist": 0.1, "wait": 0.1, "home": 1.3, "safe": 0.1, "quiz": 1.25, "answer": 0.1}


import os as _os
import wave as _wave
import numpy as _np

_SND = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "..", "assets", SLUG, "sounds")


def _crow(a=0.0, b=None, gain=1.0):
    """the real rooster crow (public domain recording), cut from a to b seconds, faded at both ends"""
    p = _os.path.join(_SND, "crow.wav")
    if not _os.path.exists(p):
        return None
    with _wave.open(p) as f:
        sr = f.getframerate()
        x = _np.frombuffer(f.readframes(f.getnframes()), _np.int16).astype(_np.float64) / 32768
    x = x[int(a * sr):int(b * sr) if b else None]
    n = min(len(x) // 4, int(0.06 * sr))
    if n > 0:
        x[:n] *= _np.linspace(0, 1, n)
        x[-n:] *= _np.linspace(1, 0, n)
    return x * gain


def music_hits(tl, kw):
    return [kw(tl, "dark", "andhere"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    sc = tl["scenes"]
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "clock", "ghadi"))
    put(M.ding(0.12), kw(tl, "clock", "body"))
    put(M.whoosh(0.12), kw(tl, "dawn", "subah"))
    put(M.pop(), kw(tl, "dark", "roshni"))
    put(M.boom(0.12), kw(tl, "dark", "andhere"))
    put(M.pop(), kw(tl, "study", "scientists"))
    put(M.ding(0.12), kw(tl, "study", "roz"))
    put(M.pop(0.12), kw(tl, "other", "tez"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "other", "awaaz"), pan=0.3)
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.ding(0.12), kw(tl, "twist", "taakatwar"))
    for i in range(4):
        put(M.pop(0.1), sc["wait"]["t0"] + 0.35 + i * 0.45, pan=-0.45 + 0.3 * i)
    put(M.pop(), kw(tl, "home", "gaon"))
    put(M.ding(0.12), kw(tl, "home", "suno"))
    he = tl["lines"][sc["home"]["line"]]["e"]
    c = _crow(2.62, 4.05, gain=0.5)                                # the crow itself is 2.6-4.15 s of the recording
    if c is not None:
        put(c, he + 0.05)                                            # the real crow, in the pause after "subah suno"
    put(M.pop(), kw(tl, "safe", "mat"))
    put(M.boom(0.12), kw(tl, "safe", "door"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "andar"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "alarm"), pan=0.3)
    end = tl["lines"][sc["quiz"]["line"]]["e"]
    t1 = sc["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
