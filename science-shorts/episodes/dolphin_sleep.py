"""Short: "Dolphin sote kaise hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- Dolphins are mammals that breathe air with lungs, through a blowhole on top of the head that works like a nose,
  and they must come to the surface often to breathe. NOAA Ocean Service, "Are dolphins fish?"
  (oceanservice.noaa.gov/facts/dolphin.html): "Dolphins are mammals, not fish"; "dolphins breathe air using
  lungs"; "Dolphins must make frequent trips to the surface of the water to catch a breath."
- Dolphins sleep with half the brain at a time; the awake half watches for danger and knows when to come up for air;
  dolphins control each breath even while they sleep. University of Texas Marine Science Institute, "Science and
  the Sea: Sleeping Dolphins" (utmsi.utexas.edu): they "consciously control each breath, even while they sleep" and
  "sleep with half a brain at a time".
- Often one eye stays open, and they swim slowly or rest at the surface while sleeping. Mascetti GG (2016),
  "Unihemispheric sleep and asymmetrical sleep: behavioral, neurophysiological, and functional perspectives",
  Nature and Science of Sleep 8:221-238 (PMC4948738): "dolphins sleep with one eye closed and one eye open";
  "dolphins slowly swim or hover on the water surface when they are in USWS"; "Cetaceans need to surface
  regularly for breathing".
- The Ganges river dolphin is India's National Aquatic Animal, nearly blind, and finds its way by echolocation
  (sound). Press Information Bureau, Ministry of Environment, Forest and Climate Change, 18 Dec 2024, "India
  Conducts First-ever Ganges River Dolphin Tagging in Assam": "The Ganges River Dolphin, India's National Aquatic
  Animal, is unique in its ecology, being nearly blind and relying on echolocation for its biological needs."
- People breathe without thinking: National Heart, Lung, and Blood Institute (NIH), "How the Lungs Work - How Your
  Body Controls Breathing": "Your breathing usually does not require any thought".

Photos: Wikimedia Commons and US government (public domain), each licence checked on its file page;
full credits in episodes/dolphin_sleep_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Dolphin sote kaise hain?"
OUT_NAME = "dolphin_sote_kaise_hain.mp4"
SLUG = "dolphin_sleep"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Dolphin sote kaise hain? Wo toh paani mein rehte hain!",
     "डॉल्फिन सोते कैसे हैं? वो तो पानी में रहते हैं!"),
    ("tease", "Jawaab bada mazedaar hai! End mein quiz bhi hai!",
     "जवाब बड़ा मजेदार है! एंड में क्विज भी है!"),
    ("blowhole", "Dolphin sar ke upar ke blowhole se, hawa mein saans lete hain!",
     "डॉल्फिन सर के ऊपर के ब्लोहोल से, हवा में सांस लेते हैं!"),
    ("surface", "Isliye unhe baar baar upar aakar saans leni padti hai!",
     "इसलिए उन्हें बार बार ऊपर आकर सांस लेनी पड़ती है!"),
    ("problem", "Agar dolphin poori tarah so jaaye, toh saans kaun lega?",
     "अगर डॉल्फिन पूरी तरह सो जाए, तो सांस कौन लेगा?"),
    ("twist", "Kya aap jaante ho? Dolphin aadha dimaag sula kar soti hai!",
     "क्या आप जानते हो? डॉल्फिन आधा दिमाग सुलाकर सोती है!"),
    ("eye", "Baaki aadha jaagta hai, aur ek aankh aksar khuli rehti hai!",
     "बाकी आधा जागता है, और एक आंख अक्सर खुली रहती है!"),
    ("guard", "Jaagta aadha, saans aur khatre ka dhyaan rakhta hai!",
     "जागता आधा, सांस और खतरे का ध्यान रखता है!"),
    ("rest", "Sote hue wo satah par rehti hai, ya dheere tairti hai!",
     "सोते हुए वो सतह पर रहती है, या धीरे तैरती है!"),
    ("ganga", "Ganga river dolphin, Bharat ka rashtriya jaliya jeev hai!",
     "गंगा रिवर डॉल्फिन, भारत का राष्ट्रीय जलीय जीव है!"),
    ("blind", "Wo lagbhag dekh nahi paati, aur aawaaz se raasta dhoondhti hai!",
     "वो लगभग देख नहीं पाती, और आवाज से रास्ता ढूंढती है!"),
    ("home", "Ghar par dekho! Chupchaap baitho, saans apne aap chalti hai!",
     "घर पर देखो! चुपचाप बैठो, सांस अपने आप चलती है!"),
    ("quiz", "Quiz time! Dolphin saans kahan se leti hai?",
     "क्विज टाइम! डॉल्फिन सांस कहां से लेती है?"),
    ("answer", "Sar ke upar wale blowhole se! Bilkul sahi!",
     "सर के ऊपर वाले ब्लोहोल से! बिल्कुल सही!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"dolphin", "sote", "paani", "quiz", "blowhole", "sar", "upar", "hawa", "saans", "baar", "kaun",
             "aadha", "dimaag", "sula", "aankh", "khuli", "khatre", "satah", "dheere", "ganga", "bharat",
             "rashtriya", "jaliya", "jeev", "lagbhag", "nahi", "aawaaz", "raasta", "apne", "aap", "bilkul", "sahi"}
ASSETS = {
    "nasa01": ("File:Tursiops truncatus 01.jpg", "Public domain", "NASA"),
    "ksc": ("File:Bottlenose Dolphin KSC04pd0178 (cropped).jpg", "Public domain", "NASA (Kennedy Space Center)"),
    "blowhole": ("File:Bottlenose Dolphin Blowhole.jpg", "Public domain", "BabyNuke at English Wikipedia"),
    "pine4": ("File:Tursiops truncatus (Atlantic bottlenose dolphins) (Pine Island Sound, Florida, USA) 4 (24181206149).jpg",
              "CC BY 2.0", "James St. John"),
    "noaa1072": ("File:Anim1072 - Flickr - NOAA Photo Library.jpg", "Public domain", "NOAA Photo Library"),
    "nps2": ("File:Dolphin- Bottlenose, NPSPhoto, 2001 (2) (9257850196).jpg", "Public domain",
             "Everglades National Park (NPS)"),
    "maui": ("File:HIHWNMS Bottlenose Dolphins Off Lahaina Maui (49639194288).jpg", "CC BY 2.0",
             "NOAA National Marine Sanctuaries"),
    "five": ("File:Five Atlantic bottlenose dolphins swimming in shallow water. (5afd2388-d648-41bb-ac85-512214bd5cf4).jpg",
             "Public domain", "National Park Service"),
    "olmos": ("File:Platanista gangetica - F\u00e1bio Olmos - 73811782.jpeg", "CC BY 4.0", "F\u00e1bio Olmos"),
    "koshi": ("File:Ganges River Dolphin sighted in Koshi Barrage (cropped).jpg", "CC BY 4.0", "Anant.wildlife"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 7: 11, 9: 3, 11: 3, 12: 3}  # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {11: 0.9}                  # per-line speeds
HOLD = {"hook": 0.3, "blowhole": 0.3, "surface": 0.3, "problem": 0.4, "twist": 0.4, "eye": 0.3, "guard": 0.3,
        "rest": 0.3, "ganga": 0.3, "blind": 0.3, "home": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "twist", "aadha"), kw(tl, "ganga", "rashtriya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "sote"))                        # the shake
    put(M.pop(0.14), kw(tl, "hook", "paani"))
    put(M.whoosh(0.12), kw(tl, "tease", "mazedaar") - 0.3)           # the "?" card pulls out
    put(M.ding(0.12), kw(tl, "tease", "mazedaar"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.1), kw(tl, "blowhole", "sar"))                    # arrow to the head
    put(M.scan(0.5, 0.05), kw(tl, "blowhole", "blowhole"))           # zoom + ring on the blowhole
    put(M.whoosh(0.12), kw(tl, "blowhole", "hawa"))                  # air puffs
    put(M.pop(), kw(tl, "surface", "baar"))
    put(M.whoosh(0.12), kw(tl, "surface", "upar"))
    put(M.pop(), kw(tl, "problem", "so"))
    put(M.boom(0.15), kw(tl, "problem", "kaun"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "jaante"))
    put(M.whoosh(0.12), kw(tl, "twist", "aadha"))
    put(M.ding(0.14), kw(tl, "twist", "sula"))
    put(M.pop(), kw(tl, "eye", "jaagta"))
    put(M.scan(0.5, 0.05), kw(tl, "eye", "aankh"))                   # ring on the eye
    put(M.pop(), kw(tl, "guard", "saans"), pan=-0.3)
    put(M.pop(), kw(tl, "guard", "khatre"), pan=0.3)
    put(M.ding(0.12), kw(tl, "guard", "dhyaan"))
    put(M.pop(), kw(tl, "rest", "satah"))
    put(M.pop(), kw(tl, "rest", "dheere"))
    put(M.pop(), kw(tl, "ganga", "ganga"))
    put(M.boom(0.15), kw(tl, "ganga", "rashtriya"))                  # the stamp
    put(M.pop(), kw(tl, "blind", "dekh"))
    put(M.scan(0.6, 0.05), kw(tl, "blind", "aawaaz"))                # sonar
    put(M.pop(), kw(tl, "home", "chupchaap"))
    put(M.ding(0.12), kw(tl, "home", "saans"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "kahan"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "kahan") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])           # tick on BLOWHOLE
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on MUNH?
    put(M.ding(0.12), kw(tl, "answer", "bilkul"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
