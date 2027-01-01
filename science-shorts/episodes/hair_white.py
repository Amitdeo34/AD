"""Short: "Baal safed kyun ho jaate hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- Hair colour comes from a pigment called melanin, made in the hair follicle; with ageing the follicles make less
  melanin, and this causes grey hair; greying is largely decided by genes; it often begins in the 30s.
  MedlinePlus (U.S. National Library of Medicine), "Aging changes in hair and nails" (reviewed 15 Jul 2024).
- The colour is made by pigment cells, melanocytes, in each hair follicle ("a little hair-making factory under your
  skin"); as people age these cells slowly make less pigment, and when they stop making melanin the hair turns white.
  Washington State University, Ask Dr. Universe, "Why does hair turn gray?" (2 Feb 2018); L. Meyer (dermatologist,
  University of Utah), Scientific American, "Why does hair turn gray?" (26 Mar 2001): melanocytes reside in the hair
  bulb; "white hair has no melanin at all"; genes control it.
- White hair has no pigment: "instead of being packed with melanin, the hair shaft is filled with air", which looks
  silver or white (National Geographic, E. Blakemore, "Why does your hair turn gray?", 20 Jun 2024). The twist says
  only that white hair has no colour (no melanin), which Scientific American and National Geographic both state; the
  "light" wording of the brief was not used, as no source checked here says it in those words.
- Grey hair is a normal part of growing older (MedlinePlus lists it under normal ageing changes): no products, no
  remedies, no stress claims.
- The hair root with its pigment cells is a drawn DIAGRAM (tagged on screen); the microscope image is a real
  stained tissue section of hair follicles.

Photos (Wikimedia Commons; licences checked on the Commons API; none used in earlier Shorts):
  delhi  "Gray hair new dehli.jpg" (CC BY 2.0, medapt): an older person in New Delhi seen from behind, combing their
         white hair (no face visible)
  m200   "Menschenhaar 200 fach.jpg" (public domain, Jan Homann): a human hair at 200x, with its pigment
  h40    "Human Hair 40x.JPG" (public domain, Edward Dowlman): a brown hair at 40x (Strathclyde University forensic lab)
  histo  "Histology of a hair follicle at two levels.jpg" (CC0, Mikael Häggström): hair follicles in a stained skin
         section, one cut across with the hair inside
Full credits in episodes/hair_white_credits.txt.

The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Baal safed kyun ho jaate hain?"
OUT_NAME = "baal_safed_kyun_ho_jaate_hain.mp4"
SLUG = "hair_white"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Baal safed kyun ho jaate hain?",
     "बाल सफेद क्यों हो जाते हैं?"),
    ("tease", "Raaz baal ki jad mein chhupa hai! End mein quiz bhi hai!",
     "राज बाल की जड़ में छुपा है! एंड में क्विज भी है!"),
    ("melanin", "Baal ko rang deta hai ek pigment, jiska naam hai melanin!",
     "बाल को रंग देता है एक पिगमेंट, जिसका नाम है मेलानिन!"),
    ("cells", "Har baal ki jad mein nanhi cells hoti hain, jo melanin banati hain!",
     "हर बाल की जड़ में नन्ही सेल्स होती हैं, जो मेलानिन बनाती हैं!"),
    ("age", "Umar badhne par, ye cells dheere dheere kam melanin banati hain!",
     "उम्र बढ़ने पर, ये सेल्स धीरे धीरे कम मेलानिन बनाती हैं!"),
    ("stop", "Phir wo melanin banana band kar deti hain, aur ab baal safed ugte hain!",
     "फिर वो मेलानिन बनाना बंद कर देती हैं, और अब बाल सफेद उगते हैं!"),
    ("twist", "Kya aap jaante ho? Safed baal asal mein bina rang ke hote hain, unmein melanin hota hi nahi!",
     "क्या आप जानते हो? सफेद बाल असल में बिना रंग के होते हैं, उनमें मेलानिन होता ही नहीं!"),
    ("genes", "Baal kab safed honge, ye zyaadatar family ke genes tay karte hain!",
     "बाल कब सफेद होंगे, ये ज्यादातर फैमिली के जीन्स तय करते हैं!"),
    ("normal", "Dadi nani ke safed baal bilkul normal hain, ye koi beemari nahi!",
     "दादी नानी के सफेद बाल बिलकुल नॉर्मल हैं, ये कोई बीमारी नहीं!"),
    ("home", "Ghar par dekho! Kisi bade se poochh kar, dhoop mein unke baal dekho!",
     "घर पर देखो! किसी बड़े से पूछकर, धूप में उनके बाल देखो!"),
    ("home", "Kaale aur safed baal dhoondho, kaun zyaada hain?",
     "काले और सफेद बाल ढूंढो, कौन ज्यादा हैं?"),
    ("quiz", "Quiz time! Baal ko rang kaun deta hai?",
     "क्विज टाइम! बाल को रंग कौन देता है?"),
    ("answer", "Melanin deta hai rang! Sahi jawaab walon ko shabaash!",
     "मेलानिन देता है रंग! सही जवाब वालों को शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"baal", "safed", "kyun", "raaz", "jad", "quiz", "rang", "pigment", "melanin", "nanhi", "cells",
             "umar", "dheere", "kam", "band", "ugte", "bina", "nahi", "genes", "family", "dadi", "nani",
             "normal", "beemari", "bade", "poochh", "dhoop", "kaale", "zyaada", "kaun", "shabaash"}
ASSETS = {
    "delhi": ("File:Gray hair new dehli.jpg", "CC BY 2.0", "medapt"),
    "m200": ("File:Menschenhaar 200 fach.jpg", "Public domain", "Jan Homann"),
    "h40": ("File:Human Hair 40x.JPG", "Public domain", "Edward Dowlman"),
    "histo": ("File:Histology of a hair follicle at two levels.jpg", "CC0", "Mikael Häggström"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 7: 11}                       # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"hook": 0.3, "tease": 0.3, "melanin": 0.3, "cells": 0.3, "age": 0.3, "stop": 0.3, "twist": 0.3,
        "genes": 0.3, "normal": 0.3, "home": 0.3, "quiz": 1.6, "answer": 0.3}


def kwl(tl, scene, li, word, which=0):
    """Like kw(), for the li-th line of a scene (kw() only reads the scene's first line)."""
    l = tl["lines"][tl["scenes"][scene]["line"] + li]
    n = 0
    for w in l["words"]:
        if "".join(c for c in w["w"].lower() if c.isalnum()).startswith(word):
            if n == which:
                return w["s"]
            n += 1
    return l["s"]


def music_hits(tl, kw):
    return [kw(tl, "stop", "safed"), kw(tl, "twist", "nahi")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.scan(0.5, 0.05), kw(tl, "hook", "safed"))
    put(M.boom(0.18), kw(tl, "hook", "kyun"))                        # pill shakes in
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)               # the "?" card pulls out
    put(M.scan(0.5, 0.05), kw(tl, "tease", "jad"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "melanin", "rang"))
    put(M.scan(0.6, 0.05), kw(tl, "melanin", "pigment"))
    put(M.ding(0.14), kw(tl, "melanin", "melanin"))
    put(M.pop(), kw(tl, "cells", "har"))
    put(M.pop(), kw(tl, "cells", "jad"))
    put(M.scan(0.6, 0.05), kw(tl, "cells", "nanhi"))
    put(M.pop(), kw(tl, "cells", "cells"))
    put(M.ding(0.12), kw(tl, "cells", "melanin"))
    put(M.pop(), kw(tl, "age", "umar"))
    put(M.scan(0.8, 0.05), kw(tl, "age", "dheere"))
    put(M.pop(), kw(tl, "age", "kam"))
    put(M.boom(0.18), kw(tl, "stop", "band"))
    put(M.ding(0.14), kw(tl, "stop", "safed"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "jaante"))
    put(M.whoosh(0.12), kw(tl, "twist", "safed") - 0.25)
    put(M.pop(), kw(tl, "twist", "bina"))
    put(M.boom(0.15), kw(tl, "twist", "nahi"))
    put(M.scan(0.6, 0.05), kw(tl, "genes", "family"))
    put(M.ding(0.12), kw(tl, "genes", "genes"))
    put(M.ding(0.14), kw(tl, "normal", "normal"))
    put(M.pop(), kw(tl, "normal", "beemari"))
    put(M.pop(), kw(tl, "home", "poochh"))
    put(M.pop(), kw(tl, "home", "dhoop"))
    put(M.scan(0.5, 0.05), kwl(tl, "home", 1, "kaale"))
    put(M.pop(), kwl(tl, "home", 1, "kaun"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "kaun"))
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.pop(), kw(tl, "answer", "melanin"))
    put(M.ding(0.16), kw(tl, "answer", "melanin") + 0.3)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
