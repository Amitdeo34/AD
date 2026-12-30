"""Short: "Seb kaatne ke baad bhoora kyun ho jaata hai?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
Facts used (checked against reliable sources):
- Cutting breaks the apple's cells, and the browning comes from the cut flesh meeting the air. USDA Agricultural
  Research Service, AgLab, "Keep Your Apples from Browning": browning is due to "the breaking of the apple's cell
  wall and its exposure to air". Yuan et al. 2025, Frontiers in Nutrition 12:1534594: polyphenol oxidase (PPO) is
  "primarily located in chloroplasts" and the phenolic compounds are "stored in vacuoles"; "Fresh-cut operations,
  such as peeling or cutting, compromise cell integrity and disrupt compartmentalization". Tilley et al. 2023,
  Current Research in Food Science 7:100623: "PPO only interacts with phenolic compounds where cells are ruptured".
- An enzyme in the apple meets oxygen from the air and makes the brown colour. University of Wisconsin-Madison
  Division of Extension, "Carry Out Science: Apple Browning": "Polyphenol Oxidase (enzyme in the apple) + Oxygen
  (in the air) -> Melanin (brown color)". Scientific American, "Why do apple slices turn brown after being cut?"
  (Lynne McLandsborough, food science, University of Massachusetts Amherst, 30 Jul 2007): when the tissue is cut
  or bruised, oxygen gets in and PPO enzymes rapidly oxidize the phenolic compounds, which form brown compounds.
- The brown colour is called melanin (shown as a label only). UW Extension (above); Tilley et al. 2023: the products
  polymerise "into dark pigments called melanins".
- Twist: bananas, potatoes and pears also turn brown when cut. UW Extension: "Pears, bananas, and eggplants have
  this reaction". Yuan et al. 2025: "browning in most fruit or vegetable species, such as pear, apple, and potato,
  is enzymatic".
- Lemon juice slows the browning, because it is sour (acidic). Scientific American: lemon and pineapple juice are
  acidic, and the lower pH makes PPO less active. UW Extension: lemon or pineapple juice on the apple slows it.
- Brown slices are still safe to eat, they just do not look as nice. USDA ARS AgLab: the slices "are still safe to
  eat, but not very appealing looking and could have an off taste".
- Try at home: a grown-up cuts the apple ("ask an adult for assistance with cutting", USDA ARS AgLab); dab lemon
  juice on one slice and compare later (UW Extension experiment: lemon juice dabbed on one slice, results observed
  after about 6 hours, so the Short says "after a few hours").
Visuals: real photos (apples on a tree in an orchard in Himachal Pradesh, an apple cut in half, a red apple halved,
two yellow apple halves, apples and oranges at a market in Bengaluru, a lemon cut in half, cut bananas, cut
potatoes, a pear cut in half) as camera moves or framed cards, with clean drawn graphics: DIAGRAMs of tiny cells
breaking, the enzyme meeting oxygen, a DRAWING of a slice slowly turning brown (Commons had no browned-apple photo
under PD, CC0 or CC BY), lemon juice slowing the enzyme, a before/after DRAWING of the lemon test, labels, ticks,
crosses and quiz cards. Only grown-ups use the knife.
Photos: Wikimedia Commons (public domain / CC0, CC BY), each licence checked through the Commons API; full credits in
episodes/apple_brown_credits.txt.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Seb kaatne ke baad bhoora kyun ho jaata hai?"
OUT_NAME = "seb_kaatne_ke_baad_bhoora_kyun_ho_jaata_hai.mp4"
SLUG = "apple_brown"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Seb kaatne par bhoora kyun ho jaata hai?",
     "सेब काटने पर भूरा क्यों हो जाता है?"),
    ("tease", "Seb mein chhupa hai ek raaz! End mein quiz bhi hai!",
     "सेब में छुपा है एक राज! एंड में क्विज भी है!"),
    ("cells", "Kaatne se seb ke nanhe cells toot jaate hain!",
     "काटने से सेब के नन्हे सेल्स टूट जाते हैं!"),
    ("enzyme", "Tab unka ek khaas enzyme, hawa ki oxygen se milta hai!",
     "तब उनका एक खास एंजाइम, हवा की ऑक्सीजन से मिलता है!"),
    ("brown", "Isse seb ka safed hissa bhoora ho jaata hai!",
     "इससे सेब का सफेद हिस्सा भूरा हो जाता है!"),
    ("twist", "Kya aap jaante ho? Kela, aaloo aur naashpaati bhi kaatne par bhoore hote hain!",
     "क्या आप जानते हो? केला, आलू और नाशपाती भी काटने पर भूरे होते हैं!"),
    ("lemon", "Nimbu ka ras lagao, toh seb der se bhoora hota hai!",
     "नींबू का रस लगाओ, तो सेब देर से भूरा होता है!"),
    ("sour", "Nimbu ka khatta ras us enzyme ko dheema kar deta hai!",
     "नींबू का खट्टा रस उस एंजाइम को धीमा कर देता है!"),
    ("safe", "Bhoore tukde bhi khaane mein safe hain, bas utne achhe nahi dikhte!",
     "भूरे टुकड़े भी खाने में सेफ हैं, बस उतने अच्छे नहीं दिखते!"),
    ("home", "Ghar par dekho! Badon se seb ke do tukde katwao, chaaku khud mat chhoona!",
     "घर पर देखो! बड़ों से सेब के दो टुकड़े कटवाओ, चाकू खुद मत छूना!"),
    ("test", "Phir ek tukde par nimbu ka ras lagao, kuch ghante baad dono dekho!",
     "फिर एक टुकड़े पर नींबू का रस लगाओ, कुछ घंटे बाद दोनों देखो!"),
    ("quiz", "Quiz time! Seb bhoora kyun hota hai, hawa ki oxygen se, ya dhoop se?",
     "क्विज टाइम! सेब भूरा क्यों होता है, हवा की ऑक्सीजन से, या धूप से?"),
    ("answer", "Bilkul sahi! Hawa ki oxygen se seb bhoora hota hai! Shaabaash!",
     "बिल्कुल सही! हवा की ऑक्सीजन से सेब भूरा होता है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"seb", "kaatne", "bhoora", "kyun", "chhupa", "raaz", "quiz", "nanhe", "cells", "toot", "khaas",
             "enzyme", "hawa", "oxygen", "safed", "hissa", "bhoore", "kela", "aaloo",
             "naashpaati", "nimbu", "ras", "der", "khatta", "dheema", "safe", "achhe", "nahi", "badon",
             "katwao", "chaaku", "mat", "chhoona", "ghante", "dono", "dhoop", "bilkul", "shaabaash"}

ASSETS = {
    "orchard": ("File:Apple orchards in Kotgarh (21487239943).jpg", "CC BY 2.0", "Ashish Gupta"),
    "kullu": ("File:Kullu Valley, Vashisht, Manali, Apples, India.jpg", "CC BY 4.0", "Vyacheslav Argenberg"),
    "half": ("File:An apple a day by LD Cross.jpg", "CC BY 2.0", "LD Cross"),
    "red": ("File:Red Delicious Apples Raju C Reddy - 53081930749.jpg", "CC0", "rajucreddy"),
    "halves": ("File:Sliced apple.jpg", "Public domain", "Marius Iordache"),
    "halfb": ("File:Half an apple (9273513050).jpg", "CC BY 2.0", "David Whelan"),
    "market": ("File:OrangesandApples 01.jpg", "CC BY 4.0", "Annapoornima koppad"),
    "lemon": ("File:Ripe lemon, sliced in half, on a marble table.jpg", "CC0", "GiftedGirI"),
    "banana": ("File:Cut Bananas.jpg", "CC0", "Alabama Extension"),
    "potato": ("File:Cut Potatoes.jpg", "CC0", "Alabama Extension"),
    "pear": ("File:Rozkrojená hruška.jpg", "CC BY 3.0", "Dezidor"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {9: 11}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {9: 0.9}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "cells": 0.1, "enzyme": 0.1, "brown": 0.1, "twist": 0.1,
        "lemon": 0.1, "sour": 0.1, "safe": 0.1, "home": 0.1, "test": 0.1, "quiz": 1.25, "answer": 0.1}


def music_hits(tl, kw):
    return [kw(tl, "brown", "bhoora"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "chhupa") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.12), kw(tl, "cells", "kaatne"))
    put(M.pop(), kw(tl, "cells", "toot"))
    put(M.pop(), kw(tl, "enzyme", "enzyme"))
    put(M.ding(0.12), kw(tl, "enzyme", "oxygen"))
    put(M.whoosh(0.12), kw(tl, "brown", "safed"))
    put(M.boom(0.12), kw(tl, "brown", "bhoora"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.12), kw(tl, "twist", "kela"))
    put(M.pop(0.12), kw(tl, "twist", "aaloo"))
    put(M.pop(0.12), kw(tl, "twist", "naashpaati"))
    put(M.whoosh(0.12), kw(tl, "lemon", "nimbu"))
    put(M.ding(0.12), kw(tl, "lemon", "der"))
    put(M.pop(), kw(tl, "sour", "khatta"))
    put(M.ding(0.12), kw(tl, "sour", "dheema"))
    put(M.ding(0.12), kw(tl, "safe", "safe"))
    put(M.pop(), kw(tl, "home", "ghar"))
    put(M.boom(0.12), kw(tl, "home", "chhoona"))
    put(M.pop(), kw(tl, "test", "nimbu"))
    put(M.ding(0.12), kw(tl, "test", "dono"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "hawa"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "dhoop"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
