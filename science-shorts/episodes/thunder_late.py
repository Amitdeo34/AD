"""Short: "Bijli pehle dikhti hai, kadak baad mein kyun?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- Lightning is a giant spark of electricity in the sky (between clouds, the air or the ground). NOAA National Severe
  Storms Laboratory, "Severe Weather 101: Lightning Basics" (nssl.noaa.gov/education/svrwx101/lightning): "a giant
  spark of electricity in the atmosphere between clouds, the air, or the ground".
- The flash heats the air around it in a moment (to about 50,000 degrees F); the air expands suddenly and makes a
  shock wave we hear as thunder. NSSL (above); NWS, "Understanding Lightning: Thunder"
  (weather.gov/safety/lightning-science-thunder): the discharge heats the air rapidly and it expands, creating the
  sound wave we hear as thunder. No temperature is said in the video.
- Twist: the flash and the thunder are made at the same moment; light travels about a million times faster than
  sound, so we see the flash first. NSSL (above).
- Sound covers about 1 km in 3 seconds: count the seconds from the flash to the thunder and divide by 3 for
  kilometres (by 5 for miles). NSSL (above): "divide by 5 to get the distance in miles or divide by 3 to get the
  distance in kilometers"; NWS (above): sound travels about one mile in five seconds.
- Safety: "When Thunder Roars, Go Indoors"; there is no safe place outside in a thunderstorm. NWS Lightning Safety
  (weather.gov/safety/lightning). Never shelter under an isolated tree; get off high places; get out of and away from
  ponds, lakes and other water; go to a substantial building. NWS, "Lightning Safety Tips"
  (weather.gov/safety/lightning-tips). The voice says: never under a tree; keep away from water, rooftops and open
  fields.
- Home activity: from inside, with a grown-up, count the seconds between the flash and the thunder.
- The light-and-sound race to a house, the hot-air push rings and the counting clock are DIAGRAMS, not photos.
  Nothing scary is shown: no damage, fire or injury.

Photos and clips: Wikimedia Commons (public domain, CC0, CC BY 2.0 / 3.0 / 4.0), each licence checked; full credits in
episodes/thunder_late_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Bijli pehle dikhti hai, kadak baad mein kyun?"
OUT_NAME = "bijli_pehle_dikhti_hai_kadak_baad_mein_kyun.mp4"
SLUG = "thunder_late"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Bijli pehle dikhti hai, kadak baad mein kyun?",
     "बिजली पहले दिखती है, कड़क बाद में क्यों?"),
    ("tease", "Iska jawaab ek race mein chhupa hai! End mein quiz bhi hai!",
     "इसका जवाब एक रेस में छुपा है! एंड में क्विज भी है!"),
    ("spark", "Bijli aasmaan mein bani ek bahut badi chingaari hai!",
     "बिजली आसमान में बनी एक बहुत बड़ी चिंगारी है!"),
    ("heat", "Yeh pal bhar mein aaspaas ki hawa ko bahut garam kar deti hai!",
     "यह पल भर में आसपास की हवा को बहुत गरम कर देती है!"),
    ("boom", "Garam hawa achanak phailti hai, aur dhadaam! Yahi hai kadak!",
     "गरम हवा अचानक फैलती है, और धड़ाम! यही है कड़क!"),
    ("twist", "Kya aap jaante ho? Bijli aur kadak ek saath bante hain, bas roshni awaaz se bahut tez daudti hai!",
     "क्या आप जानते हो? बिजली और कड़क एक साथ बनते हैं, बस रोशनी आवाज से बहुत तेज दौड़ती है!"),
    ("light", "Roshni palak jhapakte hi hum tak pahunch jaati hai!",
     "रोशनी पलक झपकते ही हम तक पहुंच जाती है!"),
    ("sound", "Awaaz dheere chalti hai, ek kilometre mein lagbhag teen second!",
     "आवाज धीरे चलती है, एक किलोमीटर में लगभग तीन सेकंड!"),
    ("home", "Ghar par dekho! Andar se, badon ke saath, chamak ke baad second gino!",
     "घर पर देखो! अंदर से, बड़ों के साथ, चमक के बाद सेकंड गिनो!"),
    ("count", "Jitne zyada second, utni door hai bijli!",
     "जितने ज्यादा सेकंड, उतनी दूर है बिजली!"),
    ("indoors", "Kadak sunai de, toh ghar ke andar chalo!",
     "कड़क सुनाई दे, तो घर के अंदर चलो!"),
    ("safe", "Ped ke neeche kabhi nahi! Paani, chhat aur khule maidan se door raho!",
     "पेड़ के नीचे कभी नहीं! पानी, छत और खुले मैदान से दूर रहो!"),
    ("quiz", "Quiz time! Roshni aur awaaz mein kaun tez daudta hai?",
     "क्विज टाइम! रोशनी और आवाज में कौन तेज दौड़ता है?"),
    ("answer", "Bilkul sahi, roshni zyada tez hai! Shaabaash!",
     "बिल्कुल सही, रोशनी ज्यादा तेज है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"bijli", "pehle", "kadak", "baad", "kyun", "jawaab", "race", "quiz", "aasmaan", "badi", "chingaari",
             "pal", "hawa", "garam", "achanak", "phailti", "dhadaam", "saath", "roshni", "awaaz", "tez", "daudti",
             "palak", "jhapakte", "dheere", "kilometre", "teen", "second", "andar", "badon", "chamak", "gino",
             "zyada", "door", "sunai", "ghar", "ped", "neeche", "kabhi", "nahi", "paani", "chhat", "khule", "maidan",
             "kaun", "daudta", "bilkul", "sahi", "shaabaash"}
ASSETS = {
    "t_sanga": ("File:Lightning at Sangagiri, Tamil Nadu.jpg", "CC0", "Shanmugamp7"),
    "t_bolt": ("File:Lightning NOAA.jpg", "Public domain", "C. Clark, NOAA"),
    "t_kolkata": ("File:Lightning strikes on Calcutta! (37176166436).jpg", "CC BY 2.0", "Rajarshi MITRA"),
    "t_wall": ("File:Wall cloud with lightning - NOAA.jpg", "Public domain", "Brad Smull, NOAA/NSSL"),
}
CLIPS = {
    "Lightning strikes in slow motion (240fps) in Muurame, Finland.webm": ("CC BY 3.0", "MrNousia"),
    "Lightning Storm in Rolla.webm": ("CC BY 3.0", "sterwing"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {4: 3, 6: 3, 7: 11, 13: 11}   # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {4: 0.95, 8: 0.9}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "spark": 0.25, "heat": 0.25, "boom": 0.3, "twist": 0.3, "light": 0.25,
        "sound": 0.3, "home": 0.25, "count": 0.25, "indoors": 0.25, "safe": 0.25, "quiz": 1.4, "answer": 0.25}


def music_hits(tl, kw):
    return [kw(tl, "boom", "dhadaam"), kw(tl, "twist", "roshni")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.2), kw(tl, "hook", "kadak"))
    put(M.whoosh(0.12), kw(tl, "tease", "jawaab") - 0.3)
    put(M.pop(), kw(tl, "tease", "race"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(0.14), kw(tl, "spark", "chingaari"))
    put(M.whoosh(0.12), kw(tl, "heat", "hawa"))
    put(M.ding(0.1), kw(tl, "heat", "garam"))
    put(M.whoosh(0.14), kw(tl, "boom", "phailti"))
    put(M.boom(0.32), kw(tl, "boom", "dhadaam"))                     # the thunder
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "saath"))
    put(M.whoosh(0.12), kw(tl, "twist", "tez"))
    put(M.whoosh(0.1), kw(tl, "light", "palak"))                     # light arrives at once
    put(M.ding(0.1), kw(tl, "light", "pahunch"))
    for i in range(3):                                               # one, two, three seconds
        put(M.click(0.3), kw(tl, "sound", "kilometre") + 0.25 + i * 0.4)
    put(M.boom(0.16), kw(tl, "sound", "teen") + 0.2)
    put(M.pop(), kw(tl, "home", "andar"))
    put(M.pop(0.12), kw(tl, "home", "chamak"))
    put(M.click(0.3), kw(tl, "home", "gino"))
    put(M.pop(), kw(tl, "count", "zyada"))
    put(M.ding(0.1), kw(tl, "count", "door"))
    put(M.boom(0.16), kw(tl, "indoors", "kadak"))
    put(M.pop(0.14), kw(tl, "indoors", "andar"))
    put(M.boom(0.14), kw(tl, "safe", "kabhi"))
    put(M.pop(0.12), kw(tl, "safe", "paani"), pan=-0.25)
    put(M.pop(0.12), kw(tl, "safe", "chhat"))
    put(M.pop(0.12), kw(tl, "safe", "maidan"), pan=0.25)
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(2):
        put(M.pop(0.12), kw(tl, "quiz", "kaun") + 0.2 + i * 0.2, pan=-0.3 + 0.6 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
