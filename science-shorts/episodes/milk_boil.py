"""Short: "Doodh ubalkar bahar kyun aa jaata hai?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
Facts used (checked against reliable sources):
- When milk is heated, its proteins (and fat) gather at the top as a thin skin (malai). University of Illinois,
  Department of Physics, "Ask the Van" (answer by Mike W., 28 Aug 2008, "Why cry over spilt milk"): when milk is
  heated "a sort of sticky skin forms on the surface". Christophe Lavelle (CNRS, French National Centre for
  Scientific Research, and the National Museum of Natural History, Paris), The Conversation, republished 24 Sep 2024
  ("Why does milk always boil over but water never does?"): milk proteins coagulate into a solid layer, the skin,
  thickened by fat globules.
- On boiling, the water in the milk turns into steam bubbles that rise. Lavelle 2024: boiling makes bubbles of water
  vapour.
- The skin stops the bubbles from bursting; they stay trapped under it and push it up as foam, and the milk spills
  over. Lavelle 2024: the skin "prevents the bubbles from bursting and releasing their gas", so the trapped bubbles
  push the skin and the foam up and over the edge. University of Illinois 2008: bubbles break the skin and toss the
  liquid.
- Water makes no such skin, so its bubbles burst at the top and it does not foam over. Lavelle 2024: water never
  foams on its own.
- Twist: most of milk is water. University of Guelph, Dairy Science and Technology eBook, "Composition and
  structure: overview": water is about 87.3% of milk (on screen: "LAGBHAG 87% PAANI"). Lavelle 2024: milk is
  mostly water.
- What grown-ups do: do not put the heat on full, and take the pan off the heat in time. Lavelle 2024 (lower the
  heat; take the pan off in time). (Not claimed: stirring; no reliable page found that says stirring stops it.)
- Home activity, only watching: only a grown-up heats the milk; the child watches from a safe distance, never touches
  the pan, the stove or hot milk, and never leans over the pan.
Visuals: real photos (milk foaming up over a steel pan on a ceramic hob, milk boiling over with steam, milk foaming
in a pot on a stove, spilled milk on a gas stove, a pot of water boiling on a gas stove, a brass pot of milk on a gas
stove with an adult's hand, two glasses of milk) with clean drawn graphics: DIAGRAMs of a pan of milk where proteins
and fat make a skin, steam bubbles rise and get trapped under it and push the foam up; water whose bubbles burst
freely; a water meter for milk; safety drawings (no faces), labels, ticks, crosses and quiz cards. No children near
the stove.
Photos: Wikimedia Commons (public domain / CC0, CC BY), each licence checked through the Commons API; full credits in
episodes/milk_boil_credits.txt.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""
TITLE = "Doodh ubalkar bahar kyun aa jaata hai?"
OUT_NAME = "doodh_ubalkar_bahar_kyun_aata_hai.mp4"
SLUG = "milk_boil"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Doodh ubalkar bahar kyun aa jaata hai?",
     "दूध उबलकर बाहर क्यों आ जाता है?"),
    ("tease", "Raaz hai ek patli parat mein! End mein quiz bhi hai!",
     "राज है एक पतली परत में! एंड में क्विज भी है!"),
    ("skin", "Garam doodh par protein aur fat ki parat banti hai, malai!",
     "गरम दूध पर प्रोटीन और फैट की परत बनती है, मलाई!"),
    ("steam", "Ubalne par doodh ka paani bhaap banta hai, aur bulbule upar uthte hain!",
     "उबलने पर दूध का पानी भाप बनता है, और बुलबुले ऊपर उठते हैं!"),
    ("trap", "Malai ki parat bulbulon ko phootne nahi deti, bulbule phans jaate hain!",
     "मलाई की परत बुलबुलों को फूटने नहीं देती, बुलबुले फंस जाते हैं!"),
    ("foam", "Ye bulbule parat ko upar dhakelte hain, jhaag banta hai, aur doodh bahar!",
     "ये बुलबुले परत को ऊपर धकेलते हैं, झाग बनता है, और दूध बाहर!"),
    ("water", "Ubalte paani par koi parat nahi banti, isliye bulbule phoot jaate hain!",
     "उबलते पानी पर कोई परत नहीं बनती, इसलिए बुलबुले फूट जाते हैं!"),
    ("twist", "Kya aap jaante ho? Doodh ka zyadatar hissa paani hi hota hai!",
     "क्या आप जानते हो? दूध का ज्यादातर हिस्सा पानी ही होता है!"),
    ("tip", "Isiliye bade aanch dheemi rakhte hain, aur sahi samay par bartan hata lete hain!",
     "इसीलिए बड़े आंच धीमी रखते हैं, और सही समय पर बर्तन हटा लेते हैं!"),
    ("home", "Ghar par dekho! Jab bade doodh garam karein, door se jhaag uthta dekho!",
     "घर पर देखो! जब बड़े दूध गरम करें, दूर से झाग उठता देखो!"),
    ("safe", "Dhyaan rakho! Bartan, chulha, garam doodh mat chhoona, bartan ke upar mat jhukna!",
     "ध्यान रखो! बर्तन, चूल्हा, गरम दूध मत छूना, बर्तन के ऊपर मत झुकना!"),
    ("quiz", "Quiz time! Doodh bahar kyun aata hai, malai ki parat se, ya cheeni se?",
     "क्विज टाइम! दूध बाहर क्यों आता है, मलाई की परत से, या चीनी से?"),
    ("answer", "Bilkul sahi! Malai ki parat ki wajah se! Shaabaash!",
     "बिल्कुल सही! मलाई की परत की वजह से! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"doodh", "ubalkar", "bahar", "kyun", "raaz", "patli", "parat", "quiz", "garam", "protein", "fat", "malai",
             "ubalne", "paani", "bhaap", "bulbule", "upar", "bulbulon", "phootne", "nahi", "phans", "phanse",
             "dhakelte", "jhaag", "ubalte", "koi", "phoot", "zyadatar", "bade", "aanch", "dheemi", "sahi", "samay",
             "bartan", "hata", "door", "chulha", "mat", "chhoona", "jhukna", "cheeni", "bilkul", "wajah",
             "shaabaash"}
ASSETS = {
    "boil2": ("File:Boiling-over-of-milk-2474181 1920.jpg", "CC0", "Myriams-Fotos"),
    "oubli": ("File:Oubli Milk (133808189).jpeg", "CC BY 3.0", "Andrew Roberts"),
    "paneer": ("File:Making Paneer.jpg", "CC BY 2.0", "Ian Brown"),
    "spill": ("File:Boil over.jpg", "CC BY 2.0", "Joel Kramer"),
    "water": ("File:Boiling water.jpg", "CC BY 3.0", "GRAN"),
    "house": ("File:Milk boiling for house warming.jpg", "CC BY 2.0", "pranav"),
    "glass": ("File:Two Glasses of Milk (52633675811).jpg", "CC0", "Alabama Extension"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 11, 3: 3, 5: 3, 8: 11, 11: 11}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {2: 0.9, 10: 0.9}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "skin": 0.1, "steam": 0.1, "trap": 0.1, "foam": 0.1, "water": 0.1,
        "twist": 0.1, "tip": 0.1, "home": 0.1, "safe": 0.1, "quiz": 1.25, "answer": 0.1}


def music_hits(tl, kw):
    return [kw(tl, "foam", "jhaag"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "skin", "protein"))
    put(M.pop(0.12), kw(tl, "skin", "fat"))
    put(M.ding(0.12), kw(tl, "skin", "malai"))
    put(M.whoosh(0.12), kw(tl, "steam", "bhaap"))
    put(M.pop(0.12), kw(tl, "steam", "bulbule"))
    put(M.boom(0.12), kw(tl, "trap", "phootne"))
    put(M.pop(0.12), kw(tl, "trap", "phans"))
    put(M.whoosh(0.14), kw(tl, "foam", "upar"))
    put(M.pop(), kw(tl, "foam", "jhaag"))
    put(M.boom(0.14), kw(tl, "foam", "bahar"))
    put(M.pop(), kw(tl, "water", "koi"))
    put(M.pop(0.12), kw(tl, "water", "phoot"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.ding(0.14), kw(tl, "twist", "paani"))
    put(M.pop(), kw(tl, "tip", "aanch"))
    put(M.ding(0.12), kw(tl, "tip", "hata"))
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.whoosh(0.12), kw(tl, "home", "door"))
    put(M.boom(0.12), kw(tl, "safe", "bartan"))
    put(M.pop(0.12), kw(tl, "safe", "garam"))
    put(M.pop(0.12), kw(tl, "safe", "jhukna"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "malai"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "cheeni"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
