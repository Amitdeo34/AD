"""Short: "Titli pehle ek keeda thi!" (a butterfly's life cycle), made for kids.

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (all the photos show the monarch butterfly, Danaus plexippus):
  - four stages: egg, caterpillar (larva), chrysalis (pupa), adult butterfly
  - monarch eggs are glued onto milkweed leaves
  - a caterpillar's main job is eating; a monarch caterpillar grows to roughly 2,000 times
    its hatching weight in about two weeks, and sheds its skin several times as it grows
  - it hangs upside down (the "J") and turns into the chrysalis
  - inside the chrysalis most of the body breaks down into a "soup" of cells; special groups
    of cells build the new wings, legs and eyes; for a monarch this takes about 10-14 days
  - butterfly wings are covered in thousands of tiny scales, which give the colours
  - butterflies taste with their feet
"""

TITLE = "Titli pehle ek keeda thi!"
OUT_NAME = "titli_pehle_keeda_thi.mp4"
SLUG = "butterfly"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # kids audience: YouTube hides the bell, so the end card shows no bell

LINES = [
    ("hook", "Ye sundar titli pehle ek keeda thi! Yakeen nahi hota? Chalo dekhte hain!",
     "ये सुंदर तितली पहले एक कीड़ा थी! यकीन नहीं होता? चलो देखते हैं!"),
    ("egg", "Shuruaat hoti hai ek nanhe se ande se, jo patti par chipka hota hai.",
     "शुरुआत होती है एक नन्हे से अंडे से, जो पत्ती पर चिपका होता है।"),
    ("eat", "Ande se nikalti hai illi, yaani caterpillar. Iska bas ek kaam hai: khaana, khaana aur khaana!",
     "अंडे से निकलती है इल्ली, यानी कैटरपिलर। इसका बस एक काम है: खाना, खाना और खाना!"),
    ("grow", "Monarch ki illi sirf do hafte mein lagbhag do hazaar guna bhaari ho jaati hai! Badhte hue wo kai baar purani skin utaar deti hai.",
     "मोनार्क की इल्ली सिर्फ़ दो हफ़्ते में लगभग दो हज़ार गुना भारी हो जाती है! बढ़ते हुए वो कई बार पुरानी स्किन उतार देती है।"),
    ("chrysalis", "Phir ye ulti latak kar ek khol ban jaati hai, jise chrysalis kehte hain.",
     "फिर ये उल्टी लटक कर एक खोल बन जाती है, जिसे क्रिसलिस कहते हैं।"),
    ("soup", "Iske andar illi ka zyaadatar sharir ek soup jaisa ban jaata hai, aur khaas cells usse pankh, pair aur aankhen banaate hain!",
     "इसके अंदर इल्ली का ज़्यादातर शरीर एक सूप जैसा बन जाता है, और ख़ास सेल्स उससे पंख, पैर और आँखें बनाते हैं!"),
    ("emerge", "Das se chaudah din baad khol khulta hai, aur bahar aati hai ek rang-birangi titli!",
     "दस से चौदह दिन बाद खोल खुलता है, और बाहर आती है एक रंग-बिरंगी तितली!"),
    ("scales", "Iske pankhon par hazaaron nanhe scales hote hain, jinse ye sundar rang aate hain.",
     "इसके पंखों पर हज़ारों नन्हे स्केल्स होते हैं, जिनसे ये सुंदर रंग आते हैं।"),
    ("feet", "Aur mazedaar baat: titli apne pairon se swaad leti hai!",
     "और मज़ेदार बात: तितली अपने पैरों से स्वाद लेती है!"),
    ("cta", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"titli", "keeda", "ande", "illi", "caterpillar", "khaana", "hazaar", "guna", "skin", "khol",
             "chrysalis", "soup", "cells", "pankh", "pair", "aankhen", "das", "chaudah", "rangbirangi", "hazaaron",
             "scales", "rang", "pairon", "swaad", "subscribe"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
ASSETS = {
    "hook": ("File:20191008-NRCS-RAM-001 Monarch on Conoclinium greggii PayneCountyOklahoma 045 (51000471693).jpg",
             "Public domain", "U.S. Department of Agriculture (NRCS)"),
    "egg": ("File:Tiny monarch egg close-up! (18307354870).jpg", "Public domain", "U.S. Fish and Wildlife Service, Midwest Region"),
    "eat": ("File:Monarch caterpillar eating swan plant leaf.jpg", "Public domain", "Pseudopanax at English Wikipedia"),
    "tiny": ("File:Monarch caterpillar on common milkweed (50188532526).jpg", "Public domain", "U.S. Fish and Wildlife Service, Midwest Region"),
    "big": ("File:Monarch caterpillar (11221488975).jpg", "Public domain", "U.S. Fish and Wildlife Service, Midwest Region"),
    "jhang": ("File:Monarch caterpillar hanging off leaf in a J-shape.jpg", "Public domain", "Pseudopanax at English Wikipedia"),
    "chrys": ("File:Monarch Butterfly Chrysalis (45553422001).jpg", "Public domain", "Shenandoah National Park (NPS)"),
    "inside": ("File:Monarch Chrysalis (48671250082).jpg", "Public domain", "U.S. Fish and Wildlife Service, Northeast Region"),
    "ready": ("File:Monarch butterfly chrysalis (53138332352).jpg", "Public domain", "U.S. Fish and Wildlife Service, Midwest Region"),
    "emerge": ("File:Monarch emerges from chrysalis (48716467887).jpg", "Public domain", "U.S. Fish and Wildlife Service, Northeast Region"),
    "wing": ("File:Monarch Wing Up Close (19005967111).jpg", "Public domain", "U.S. Fish and Wildlife Service, Midwest Region"),
    "scales": ("File:Scaled Butterfly Wing.jpg", "CC BY 4.0", "Fedaro"),
    "feet": ("File:Monarch butterfly drying out it's wings after emerging from chrysalis in Wisconsin (28027169922).jpg",
             "Public domain", "U.S. Fish and Wildlife Service, Midwest Region"),
    "end": ("File:Monarch Butterfly.(Danaus plexippus) (14256022010).jpg", "CC0", "Bernard Spragg"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 23, 2: 3, 5: 23, 6: 23, 9: 23}   # per-line seeds, chosen by speech-recognition checks of each line
HOLD = {}                             # extra seconds after a scene's last line


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "grow", "hazaar"), kw(tl, "emerge", "bahar")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                           # title slam
    put(M.pop(), kw(tl, "hook", "yakeen") + 0.05)
    put(M.pop(), kw(tl, "egg", "nanhe"))
    for k in range(3):                                              # khaana, khaana, khaana
        put(M.pop(0.22), kw(tl, "eat", "khaana", k), pan=(-0.4, 0.4, 0.0)[k])
    put(M.scan(0.7, 0.08), kw(tl, "grow", "do", 1) - 0.1)           # the counter runs up
    put(M.whoosh(0.18), kw(tl, "grow", "purani"), pan=-0.4)
    put(M.pop(), kw(tl, "chrysalis", "chrysalis"))
    put(M.scan(), kw(tl, "soup", "soup") - 0.3)                     # x-ray look inside
    put(M.pop(), kw(tl, "soup", "pankh"), pan=-0.4)
    put(M.pop(), kw(tl, "soup", "pair"), pan=0.4)
    put(M.pop(), kw(tl, "soup", "aankhen"))
    put(M.pop(), kw(tl, "scales", "hazaaron"))
    put(M.whoosh(0.15), kw(tl, "scales", "rang"), pan=0.4)
    put(M.pop(), kw(tl, "feet", "pairon"))
    put(M.click(), kw(tl, "cta", "subscribe") + 0.55)
    put(M.pop(0.15), kw(tl, "cta", "subscribe") + 0.75)
