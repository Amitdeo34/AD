"""Short: "Chaand par pairon ke nishaan lakhon saal tak kyun rahenge?"  (made for kids, 5-10 years)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used (and only these):
  - July 1969: Apollo 11, the first people walk on the Moon
  - Apollo 11 to Apollo 17 (1969-1972): 12 people in all walked on the Moon
  - Moon dust (regolith) is very fine and its grains are sharp-edged, so a boot leaves a crisp print
  - the Moon has almost no air (no atmosphere): no wind and no rain to wipe the prints away
  - NASA: the prints could last millions of years; tiny meteorite hits slowly wear them down
  - Moon gravity is about 1/6 of Earth's: a child of 30 kg on Earth would feel like about 5 kg,
    and could jump much higher
"""

TITLE = "Chaand par pairon ke nishaan lakhon saal tak kyun rahenge?"
OUT_NAME = "chaand_par_pairon_ke_nishaan.mp4"
SLUG = "moon_footprint"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: say and show subscribe only

LINES = [
    ("hook", "Chaand par pairon ke nishaan lakhon saal tak rahenge! Jaante ho kyun?",
     "चाँद पर पैरों के निशान लाखों साल तक रहेंगे! जानते हो क्यों?"),
    ("apollo", "Unnees sau unhattar mein, Apollo 11 ke saath insaan pehli baar Chaand par chala. Apollo 17 tak, kul 12 log wahan chale!",
     "उन्नीस सौ उनहत्तर में अपोलो ग्यारह के साथ इंसान पहली बार चाँद पर चला। अपोलो सत्रह तक, कुल बारह लोग वहाँ चले!"),
    ("dust", "Chaand ki mitti aate jaisi baarik aur nukeeli hai. Isliye joote ki chhaap ekdum saaf banti hai.",
     "चाँद की मिट्टी आटे जैसी बारीक और नुकीली है। इसलिए जूते की छाप एकदम साफ़ बनती है।"),
    ("noair", "Ab asli raaz suno: Chaand par hawa hai hi nahi!",
     "अब असली राज़ सुनो: चाँद पर हवा है ही नहीं!"),
    ("norain", "Isliye wahan na hawa chalti hai, na baarish hoti hai. Toh nishaan mitaayega kaun?",
     "इसलिए वहाँ ना हवा चलती है, ना बारिश होती है। तो निशान मिटाएगा कौन?"),
    ("meteor", "Bas antariksh se girte nanhe patthar unhe bahut dheere-dheere ghiste hain. Isliye ye nishaan lakhon saal tak rahenge!",
     "बस अंतरिक्ष से गिरते नन्हे पत्थर उन्हें बहुत धीरे-धीरे घिसते हैं। इसलिए ये निशान लाखों साल तक रहेंगे!"),
    ("gravity", "Aur suno! Chaand par gravity chhe guna kam hai. Dharti par 30 kilo wala bachcha wahan sirf 5 kilo jitna halka lagega!",
     "और सुनो! चाँद पर ग्रैविटी छह गुना कम है। धरती पर तीस किलो वाला बच्चा वहाँ सिर्फ़ पाँच किलो जितना हल्का लगेगा!"),
    ("jump", "Ab socho, tum wahan kitna ooncha kood paoge!",
     "अब सोचो, तुम वहाँ कितना ऊँचा कूद पाओगे!"),
    ("cta", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"lakhon", "saal", "unhattar", "apollo", "insaan", "12", "baarik", "nukeeli", "saaf", "chhaap",
             "raaz", "hawa", "baarish", "kaun", "patthar", "dheeredheere", "gravity", "chhe", "30", "5",
             "halka", "ooncha", "mazedaar", "subscribe"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (no key named "hand": fetch_assets.py makes a thermal copy of that one)
ASSETS = {
    "boot": ("File:Apollo 11 bootprint.jpg", "Public domain", "NASA / Buzz Aldrin (AS11-40-5878)"),
    "moon": ("File:Moon nearside LRO.jpg", "Public domain", "NASA/GSFC/Arizona State University"),
    "aldrin": ("File:Aldrin Apollo 11 original.jpg", "Public domain", "NASA / Neil Armstrong (AS11-40-5903)"),
    "print": ("File:Close-up view of astronauts foot and footprint in lunar soil (as11-40-5880).jpg",
              "Public domain", "NASA Johnson Space Center (AS11-40-5880)"),
    "earthrise": ("File:NASA-Apollo8-Dec24-Earthrise.jpg", "Public domain", "NASA / Bill Anders (Apollo 8)"),
    "jump": ("File:John W. Young on the Moon.jpg", "Public domain", "NASA / Charlie Duke (AS16-113-18339)"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator (deep male)
F5_SEEDS = {5: 23, 7: 11}             # seeds checked by speech recognition (seed 7 slurred "girte nanhe" in line 5, "tum" in line 7)
HOLD = {"jump": 0.4}                  # extra seconds after a scene's last line


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "noair", "hawa"), kw(tl, "meteor", "lakhon")]


def sfx(put, tl, kw, M):
    put(M.boom(0.35), 0.3)                                          # title slam
    put(M.whoosh(0.22), kw(tl, "hook", "jaante") - 0.3, pan=-0.3)   # cut to the full Moon
    put(M.pop(), kw(tl, "apollo", "unnees"))
    put(M.pop(), kw(tl, "apollo", "12"))
    put(M.scan(0.7, 0.08), kw(tl, "dust", "baarik") - 0.2)          # magnifier sweep
    put(M.pop(), kw(tl, "dust", "saaf"))
    put(M.whoosh(0.2), kw(tl, "norain", "hawa"), pan=0.6)           # wind... then cut
    put(M.pop(), kw(tl, "norain", "hawa") + 0.45)
    put(M.pop(), kw(tl, "norain", "baarish") + 0.35)
    put(M.boom(0.25), kw(tl, "norain", "kaun"))
    for k in range(6):                                              # tiny meteorite ticks
        put(M.click(0.18), kw(tl, "meteor", "antariksh") + 0.25 + k * 0.42, pan=(-0.5, 0.4, -0.1, 0.6, -0.6, 0.2)[k])
    put(M.pop(), kw(tl, "gravity", "30"))
    put(M.pop(), kw(tl, "gravity", "5"))
    put(M.whoosh(0.22), kw(tl, "jump", "kitna") - 0.1, pan=-0.2)    # the jump
    put(M.click(), kw(tl, "cta", "subscribe") + 0.55)
