"""Short: "Cheenti apne wazan se kitna zyada utha sakti hai?" (made for kids, 5-10 years, and their parents)

Facts (each checked against the source named; numbers are said with "lagbhag"):
- Many ants can carry about 10 to 50 times their own body weight: Arizona State University, Ask A Biologist,
  "Ant Factoids" ("ants can carry 10 - 50 times their body weight"); University of Sydney news, 2 March 2023,
  Tanya Latty and Caitlyn Forster ("some workers being able to carry up to 50 times their own body weight").
- An Asian weaver ant held about 100 times its own body weight (a 500 mg weight in its jaws) while hanging upside
  down on a smooth surface: University of Cambridge news, 19 Feb 2010, on the weightlifting-ant photo that won the
  BBSRC science photo prize (photo by Dr Thomas Endlein, Department of Zoology). (The brief said Imperial College; the source
  is the University of Cambridge.)
- In the lab, the neck joint of the Allegheny mound ant (Formica exsectoides) withstood pulling forces of
  thousands of times the ant's body weight (it began to stretch at about 350 times and broke at about 3,400 to
  5,000 times): The Ohio State University News, 10 Feb 2014, "With their amazing necks, ants don't need high
  hopes to do heavy lifting" (Carlos Castro's group, centrifuge test). Said carefully as "hazaaron guna khinchaav
  seh gaya", not as a lifting record.
- Small light bodies and strong muscles are why ants seem so strong: Ohio State University News (same article:
  "Ants are super-strong on a small scale because their bodies are so light", so their muscles are free to lift).
- Ants team up to carry big food: PBS NewsHour, 28 Jul 2015, "How do ants synchronize to move really big stuff?"
  (Weizmann Institute of Science study of longhorn crazy ants carrying large food as a team).
- Do not touch: many ants can bite or sting: Arizona State University, Ask A Biologist, "Ant Factoids".
Not repeated from the earlier ant_line Short (scent trails).

Photos (Wikimedia Commons; licences checked through the Commons API):
- hitch: "Hitchiking leafcutter ant", Kathy & sam, CC BY 2.0
- rope: "Leaf cutting ant", William Warby, CC BY 2.0
- rope2: "Leaf cutter ants arp", Adrian Pingstone, public domain
- nut: "Formiga carregando noz", A.luizts, CC BY 4.0
- seed / seedtile: ants carrying seeds (Sevastopol 2013, photos 02 and 01), Мандрівниця, CC BY 4.0
- stronger: "The stronger of the two", Grey Wulf, CC BY 2.0
- weaver: "Green ant or Weaver ant (5189605068)", John Tann, CC BY 2.0
- weaver2: "Oecophylla smaragdina - Bangkok 2016", Anonimeco, CC BY 4.0
- spec: "Formica exsectoides casent0104768 profile 1", April Nobile, CC BY 4.0
- mound: "Formica exsectoides-lateral", peterwchen, CC BY 4.0
- team: "Ants carrying food", DKDEVS, CC0
"""

TITLE = 'Cheenti apne wazan se kitna zyada utha sakti hai?'
OUT_NAME = 'cheenti_apne_wazan_se_kitna_utha_sakti_hai.mp4'
SLUG = 'ant_strong'
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Cheenti apne wazan se kitna zyada utha sakti hai?",
     "चींटी अपने वजन से कितना ज्यादा उठा सकती है?"),
    ("tease", "Jawaab sunkar chaunk jaoge! End mein quiz bhi hai!",
     "जवाब सुनकर चौंक जाओगे! एंड में क्विज भी है!"),
    ("carry", "Kai cheentiyan apne wazan se lagbhag 10 se 50 guna bhaari cheez utha leti hain!",
     "कई चींटियां अपने वजन से लगभग दस से पचास गुना भारी चीज उठा लेती हैं!"),
    ("twist", "Kya aap jaante ho? Ek cheenti apne wazan se lagbhag 100 guna bhaari cheez ulta latak kar pakad sakti hai!",
     "क्या आप जानते हो? एक चींटी अपने वजन से लगभग सौ गुना भारी चीज उल्टा लटककर पकड़ सकती है!"),
    ("neck", "Prayogshala mein, cheenti ki gardan ka jod, uske wazan se hazaaron guna khinchaav seh gaya!",
     "प्रयोगशाला में, चींटी की गर्दन का जोड़, उसके वजन से हजारों गुना खिंचाव सह गया!"),
    ("small", "Chhota halka sharir aur mazboot maanspeshiyan, yahi hai unki taakat ka raaz!",
     "छोटा हल्का शरीर और मजबूत मांसपेशियां, यही है उनकी ताकत का राज!"),
    ("team", "Bada khaana ho, to kai cheentiyan milkar use utha le jaati hain!",
     "बड़ा खाना हो, तो कई चींटियां मिलकर उसे उठा ले जाती हैं!"),
    ("home", "Ghar par dekho! Kisi bade ke saath, bahar ek chhota sa tukda rakho, aur cheentiyon ko le jaate dekho!",
     "घर पर देखो! किसी बड़े के साथ, बाहर एक छोटा सा टुकड़ा रखो, और चींटियों को ले जाते देखो!"),
    ("safe", "Haath mat lagana, kuch cheentiyan kaat leti hain!",
     "हाथ मत लगाना, कुछ चींटियां काट लेती हैं!"),
    ("quiz", "Quiz time! Cheenti itni taakatwar kyun lagti hai?",
     "क्विज टाइम! चींटी इतनी ताकतवर क्यों लगती है?"),
    ("answer", "Chhota halka sharir, aur mazboot maanspeshiyan!",
     "छोटा हल्का शरीर, और मजबूत मांसपेशियां!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"cheenti", "cheentiyan", "cheentiyon", "wazan", "zyada", "utha", "chaunk", "quiz", "guna", "bhaari",
             "10", "50", "100", "ulta", "latak", "pakad", "prayogshala", "gardan", "jod", "hazaaron", "khinchaav",
             "chhota", "halka", "sharir", "mazboot", "maanspeshiyan", "taakat", "raaz", "khaana", "milkar", "bade",
             "tukda", "haath", "kaat", "taakatwar"}
ASSETS = {
    "hitch": ("File:Hitchiking leafcutter ant.jpg", "CC BY 2.0", "Kathy & sam"),
    "rope": ("File:Leaf cutting ant.jpg", "CC BY 2.0", "William Warby"),
    "rope2": ("File:Leaf cutter ants arp.jpg", "Public domain", "Adrian Pingstone"),
    "nut": ("File:Formiga carregando noz.jpg", "CC BY 4.0", "A.luizts"),
    "seedtile": ("File:Поширення мурахами насіння йошти. Севастополь 2013 року. 01.jpg", "CC BY 4.0", "Мандрівниця"),
    "seed": ("File:Поширення мурахами насіння йошти. Севастополь 2013 року. 02.jpg", "CC BY 4.0", "Мандрівниця"),
    "stronger": ("File:The stronger of the two.jpg", "CC BY 2.0", "Grey Wulf"),
    "weaver": ("File:Green ant or Weaver ant (5189605068).jpg", "CC BY 2.0", "John Tann"),
    "weaver2": ("File:Oecophylla smaragdina - Bangkok 2016.jpg", "CC BY 4.0", "Anonimeco"),
    "spec": ("File:Formica exsectoides casent0104768 profile 1.jpg", "CC BY 4.0", "April Nobile"),
    "mound": ("File:Formica exsectoides-lateral.jpg", "CC BY 4.0", "peterwchen"),
    "team": ("File:Ants carrying food.jpg", "CC0", "DKDEVS"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"hook": 0.3, "carry": 0.3, "twist": 0.4, "neck": 0.4, "small": 0.3, "team": 0.3, "home": 0.3,
        "safe": 0.3, "quiz": 1.6, "answer": 0.4}


def music_hits(tl, kw):
    return [kw(tl, "tease", "chaunk"), kw(tl, "twist", "100")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "zyada"))                       # BHAARI! impact
    put(M.scan(0.4, 0.05), kw(tl, "hook", "utha"))                   # reticle on the ant
    put(M.whoosh(0.12), kw(tl, "tease", "chaunk") - 0.3)             # pull-out reveal
    put(M.pop(0.14), kw(tl, "tease", "chaunk") + 0.4)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.scan(0.4, 0.05), kw(tl, "carry", "kai"))
    put(M.pop(), kw(tl, "carry", "10"))                              # counter badge
    put(M.ding(0.12), kw(tl, "carry", "50"))
    put(M.whoosh(0.1), kw(tl, "carry", "bhaari") - 0.15)             # split to two photos
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "ek"))
    put(M.boom(0.2), kw(tl, "twist", "100"))                         # 100 GUNA slam + grid
    put(M.scan(0.6, 0.05), kw(tl, "twist", "100") + 0.15)
    put(M.whoosh(0.12), kw(tl, "twist", "ulta"))                     # hanging diagram
    put(M.pop(0.14), kw(tl, "twist", "pakad"))
    put(M.scan(0.4, 0.05), kw(tl, "neck", "gardan"))                 # zoom to the neck
    put(M.pop(), kw(tl, "neck", "jod"))
    put(M.boom(0.18), kw(tl, "neck", "hazaaron"))
    put(M.whoosh(0.1), kw(tl, "neck", "khinchaav"))                  # pull arrows
    put(M.scan(0.4, 0.05), 0.25 + tl["scenes"]["small"]["t0"])       # bracket
    put(M.pop(), kw(tl, "small", "halka"))
    put(M.pop(0.14), kw(tl, "small", "mazboot"))
    put(M.ding(0.12), kw(tl, "small", "raaz"))
    put(M.scan(0.5, 0.05), kw(tl, "team", "khaana"))                 # glow on the food
    put(M.pop(0.12), kw(tl, "team", "kai"))
    put(M.pop(0.12), kw(tl, "team", "kai") + 0.36)
    put(M.ding(0.12), kw(tl, "team", "milkar"))
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.scan(0.4, 0.05), kw(tl, "home", "tukda"))
    put(M.pop(0.14), kw(tl, "home", "jaate"))
    put(M.boom(0.15), kw(tl, "safe", "mat"))                         # no-touch sign
    put(M.pop(), kw(tl, "safe", "kaat"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "lagti"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "lagti") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on the wrong card
    put(M.pop(0.14), kw(tl, "answer", "mazboot"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
