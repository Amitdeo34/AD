"""Short: "Nakhoon kaatne par dard kyun nahi hota?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - nails are "made up of layers of a hardened protein called keratin, which is also in your hair and skin"
    (MedlinePlus, US National Library of Medicine, "Nail Diseases"); keratin is also in hair (Washington State
    University, Ask Dr. Universe, "What are fingernails made of?", 2016)
  - the part we trim is dead: "As the fingernails grow and poke up out of your skin, the cells actually die. That's
    why it doesn't hurt to trim your nails at the top." (Washington State University, Ask Dr. Universe, 2016);
    nail cells "become hard and die" (Nemours KidsHealth, "Nails", 2022)
  - the nail grows from its root under the skin: "The matrix is the area at the base of the nail that makes new
    cells" (Nemours KidsHealth); "nail root, at the base of the nail underneath the skin", over the actively growing
    matrix (James Madison University course on Medicine LibreTexts, "Nails")
  - the pink skin under the nail: "The nail bed contains the blood vessels, nerves..." (Medicine LibreTexts,
    "Nails"); the nail looks pink from tiny blood vessels beneath it (Nemours KidsHealth)
  - fingernails grow about 3 mm a month, toenails about 1.5 mm a month, so fingernails grow about two times
    faster (Cleveland Clinic, "Nail anatomy"); a lost fingernail takes about 6 months to grow back, a toenail
    12 to 18 months (American Academy of Dermatology, "Nail fungus: Diagnosis and treatment")
  - trimming: cut almost straight across with a clipper, leave the cuticles alone (American Academy of
    Dermatology, "How to trim your nails"); for children: always with a grown-up

Photos (Wikimedia Commons, all checked on their file pages: CC0, public domain or CC BY 2.0):
  cut      "People using nail cutters 01.jpg" (CC0, Mostafameraji): a grown-up's hands using a nail clipper
  tip      "Thumbnail1.jpg" (CC0, Kommissar): thumbnail close-up, white free edge, pink nail bed
  hand     "Fingernails1.JPG" (public domain, uploader Kommissar, own work): fingers and nails, from above
  hand0    "Fingernails.JPG" (public domain, uploader Kommissar, own work): fingers and nails, from the side
  toes     "Toenails.jpg" (public domain, Kommissar): toes and toenails
  bed      "Human Nails.jpg" (CC0, Nayan j Nath): a hand with short nails
  hair     "Brown hair detail.jpg" (public domain, Alex Neman): hair close-up
  kid      "Close-up of a kid's arms with heart bracelets and colorful nails. (51538858312).jpg" (CC BY 2.0,
           Nenad Stojkovic): two children's hands, no faces
  grasp    "Agrippement ou grasping.jpg" (CC0, Shara91): a baby's hand holding a grown-up's finger
  clipper  "Nail Clippers (48008082723).jpg" (CC BY 2.0, Brett Jordan): a nail clipper
"""

TITLE = 'Nakhoon kaatne par dard kyun nahi hota?'
OUT_NAME = 'nakhoon_kaatne_par_dard_kyun_nahi_hota.mp4'
SLUG = 'nails_grow'
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Nakhoon kaatne par dard kyun nahi hota?",
     "नाखून काटने पर दर्द क्यों नहीं होता?"),
    ("tease", "Raaz chhupa hai nakhoon ke safed hisse mein! End mein quiz bhi hai!",
     "राज छुपा है नाखून के सफेद हिस्से में! एंड में क्विज भी है!"),
    ("keratin", "Nakhoon keratin se bante hain, wahi mazboot protein jo hamare baalon mein hai!",
     "नाखून केराटिन से बनते हैं, वही मजबूत प्रोटीन जो हमारे बालों में है!"),
    ("dead", "Safed hissa, jo hum kaatte hain, mar chuka hai! Usmein nasein nahi, isliye dard nahi hota!",
     "सफेद हिस्सा, जो हम काटते हैं, मर चुका है! उसमें नसें नहीं, इसलिए दर्द नहीं होता!"),
    ("root", "Nakhoon chamdi ke neeche apni jad se badhta hai, ye jad zinda hai!",
     "नाखून चमड़ी के नीचे अपनी जड़ से बढ़ता है, ये जड़ जिंदा है!"),
    ("bed", "Nakhoon ke neeche ki gulaabi chamdi mein nasein aur khoon hain, bahut chhota kaatoge to dard hoga!",
     "नाखून के नीचे की गुलाबी चमड़ी में नसें और खून हैं, बहुत छोटा काटोगे तो दर्द होगा!"),
    ("twist", "Kya aap jaante ho? Haath ke nakhoon pairon ke nakhoon se lagbhag do guna tez badhte hain!",
     "क्या आप जानते हो? हाथ के नाखून पैरों के नाखून से लगभग दो गुना तेज बढ़ते हैं!"),
    ("safe", "Nakhoon hamesha kisi bade ke saath kaato, aur sirf safed hissa!",
     "नाखून हमेशा किसी बड़े के साथ काटो, और सिर्फ सफेद हिस्सा!"),
    ("home", "Ghar par dekho! Apne haath aur pair ke nakhoon milaao, aur bade se poochho, pichhli baar kab kaate the?",
     "घर पर देखो! अपने हाथ और पैर के नाखून मिलाओ, और बड़े से पूछो, पिछली बार कब काटे थे?"),
    ("quiz", "Quiz time! Nakhoon kis cheez se bante hain?",
     "क्विज टाइम! नाखून किस चीज से बनते हैं?"),
    ("answer", "Keratin se, jaise hamare baal!",
     "केराटिन से, जैसे हमारे बाल!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"nakhoon", "kaatne", "dard", "kyun", "nahi", "raaz", "safed", "hissa", "hisse", "quiz", "keratin",
             "mazboot", "protein", "baalon", "baal", "mara", "nasein", "chamdi", "neeche", "jad", "zinda", "badhta",
             "gulaabi", "khoon", "chhota", "haath", "pairon", "pair", "guna", "tez", "bade", "saath", "sirf",
             "milaao", "poochho", "cheez"}
ASSETS = {
    "cut": ("File:People using nail cutters 01.jpg", "CC0", "Mostafameraji"),
    "tip": ("File:Thumbnail1.jpg", "CC0", "Kommissar"),
    "hand": ("File:Fingernails1.JPG", "Public domain", "Kommissar (uploader, own work)"),
    "hand0": ("File:Fingernails.JPG", "Public domain", "Kommissar (uploader, own work)"),
    "toes": ("File:Toenails.jpg", "Public domain", "Kommissar"),
    "bed": ("File:Human Nails.jpg", "CC0", "Nayan j Nath"),
    "hair": ("File:Brown hair detail.jpg", "Public domain", "Alex Neman"),
    "kid": ("File:Close-up of a kid's arms with heart bracelets and colorful nails. (51538858312).jpg", "CC BY 2.0", "Nenad Stojkovic"),
    "grasp": ("File:Agrippement ou grasping.jpg", "CC0", "Shara91"),
    "clipper": ("File:Nail Clippers (48008082723).jpg", "CC BY 2.0", "Brett Jordan"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {7: 3, 8: 7}               # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {7: 0.9, 8: 0.9}           # per-line speeds
HOLD = {"hook": 0.3, "keratin": 0.3, "dead": 0.3, "root": 0.4, "bed": 0.3, "twist": 0.4, "safe": 0.4,
        "home": 0.3, "quiz": 1.6, "answer": 0.4}


def music_hits(tl, kw):
    return [kw(tl, "tease", "safed"), kw(tl, "twist", "do")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.click(0.45), kw(tl, "hook", "kaatne"))                     # the clip
    put(M.pop(0.14), kw(tl, "hook", "dard"))
    put(M.boom(0.18), kw(tl, "hook", "nahi"))                        # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "safed") - 0.3)              # reveal
    put(M.scan(0.5, 0.05), kw(tl, "tease", "safed") + 0.3)           # glow on the white edge
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.boom(0.2), kw(tl, "keratin", "keratin"))                   # KERATIN slam
    put(M.pop(), kw(tl, "keratin", "mazboot"))
    put(M.whoosh(0.1), kw(tl, "keratin", "baalon") - 0.15)           # split to nail + hair
    put(M.pop(0.14), kw(tl, "keratin", "baalon") + 0.35)
    put(M.scan(0.5, 0.05), kw(tl, "dead", "safed"))
    put(M.whoosh(0.1), kw(tl, "dead", "kaatte"))                     # cut line
    put(M.boom(0.2), kw(tl, "dead", "mar"))                         # stamp
    put(M.pop(), kw(tl, "dead", "nasein"))
    put(M.ding(0.12), kw(tl, "dead", "dard"))
    put(M.pop(), 0.02 + tl["scenes"]["root"]["t0"])                  # diagram
    put(M.scan(0.4, 0.05), kw(tl, "root", "chamdi"))
    put(M.pop(), kw(tl, "root", "jad"))
    put(M.whoosh(0.1), kw(tl, "root", "badhta"))                     # growth arrows
    put(M.ding(0.12), kw(tl, "root", "zinda"))
    put(M.scan(0.5, 0.05), kw(tl, "bed", "gulaabi"))                 # reticle
    put(M.pop(), kw(tl, "bed", "nasein"))
    put(M.whoosh(0.1), kw(tl, "bed", "chhota"))                      # too-deep cut line
    put(M.boom(0.15), kw(tl, "bed", "chhota") + 0.3)                 # cross
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "haath"))
    put(M.whoosh(0.12), kw(tl, "twist", "pairon"))
    put(M.boom(0.2), kw(tl, "twist", "do"))                          # 2 GUNA stamp
    put(M.pop(), kw(tl, "safe", "bade"))
    put(M.pop(0.14), kw(tl, "safe", "kaato"))
    put(M.ding(0.12), kw(tl, "safe", "sirf"))
    put(M.scan(0.5, 0.05), kw(tl, "home", "haath"))                  # reticles on the nails
    put(M.pop(), kw(tl, "home", "pair"))
    put(M.pop(0.14), kw(tl, "home", "milaao"))
    put(M.ding(0.12), kw(tl, "home", "poochho"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "bante"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "bante") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on the wrong card
    put(M.pop(0.14), kw(tl, "answer", "jaise") + 0.15)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
