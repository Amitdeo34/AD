"""Short: "Pyaaz kaatne par aansu kyun aate hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (kept simple; no numbers at all):
  - an onion is made of tiny cells; cutting it breaks the cells, and chemicals that were kept apart
    (by a cell membrane) mix: enzymes and sulfur-containing "amino acid sulfoxide" chemicals react
    and make a volatile sulfur gas (PBS NewsHour, "Just Ask: Why Do Onions Make Us Cry?", 2011;
    University of Bristol School of Chemistry, Molecule of the Month, "Propanethial S-oxide",
    P. Burnham, 2007: "Cells are broken open as the onion is cut")
  - the gas is syn-propanethial-S-oxide, the "lachrymatory factor"; an enzyme, lachrymatory-factor
    synthase, makes it (Smithsonian Magazine, "What's the best way to cut onions without crying?",
    2025; The Conversation, D. Mellor, Aston University, "Why onions make us cry - and why some
    don't", 2017). Said only as "ek khaas gas"; the name is shown on screen
  - the gas floats up through the air to the eyes; nerves of the cornea detect it, and the tear
    glands make tears that dilute and wash it away (PBS NewsHour 2011; Bristol Molecule of the
    Month 2007; Smithsonian 2025: "a chemical that stimulates the nerves responsible for
    producing tears")
  - it is the onion's defence against animals and pests that bite it (Bristol 2007: "to protect the
    plant from herbivores"; The Conversation 2017: "meant to stop the plant being consumed by pests";
    McGill University Office for Science and Society, J. Schwarcz, 2017: "When an insect attacks the
    bulb, tissue damage unleashes a sequence of chemical reactions")
  - tears are a defence too: they rinse the irritant out of the eyes (PBS NewsHour 2011, quoting the
    Monell Chemical Senses Center)
  - tips: a sharp knife damages fewer cells (Bristol 2007: "use a very sharp knife so as to minimise
    cell damage"); sharp blades and slow cuts make far fewer droplets (Wu et al., "Droplet
    outbursts from onion cutting", PNAS 122(42), 2025, Cornell University; Cornell Chronicle,
    7 Oct 2025); moving air from a cooker hood (kitchen chimney) draws the gas away from the eyes
    (The Conversation 2017: "drawing the volatile chemicals away from you ... using a cooker hood")
  - left out: chilling the onion first. PBS NewsHour 2011 and Purdue Extension say it helps, but the
    2025 Cornell study (PNAS) found chilled onions sprayed more droplets, so the tip is disputed
  - kid safety: only grown-ups use the knife (said and shown)
"""

TITLE = "Pyaaz kaatne par aansu kyun aate hain?"
OUT_NAME = "pyaaz_kaatne_par_aansu.mp4"
SLUG = "onion"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Pyaaz kaatne par aansu kyun aate hain? Chalo dekhte hain!",
     "प्याज़ काटने पर आँसू क्यों आते हैं? चलो देखते हैं!"),
    ("cells", "Pyaaz ke nanhe nanhe cells mein do cheezein alag alag band rehti hain.",
     "प्याज़ के नन्हे नन्हे सेल्स में दो चीज़ें अलग अलग बंद रहती हैं।"),
    ("cut", "Pyaaz katte hi cells toot jaate hain, aur dono cheezein mil jaati hain!",
     "प्याज़ कटते ही सेल्स टूट जाते हैं, और दोनों चीज़ें मिल जाती हैं!"),
    ("gas", "Milte hi ek enzyme jhat se ek khaas gas bana deta hai!",
     "मिलते ही एक एंज़ाइम झट से एक ख़ास गैस बना देता है!"),
    ("rise", "Ye gas hawa mein udkar seedhe hamari aankhon tak pahunchti hai.",
     "ये गैस हवा में उड़कर सीधे हमारी आँखों तक पहुँचती है।"),
    ("eyes", "Aankh ki nanhi nasein is gas ko pehchaan leti hain, aur alarm baja deti hain!",
     "आँख की नन्ही नसें इस गैस को पहचान लेती हैं, और अलार्म बजा देती हैं!"),
    ("tears", "Bachaav ke liye aankhein jhat se aansu bahaakar, gas ko dho deti hain!",
     "बचाव के लिए आँखें झट से आँसू बहाकर, गैस को धो देती हैं!"),
    ("why", "Pyaaz aisa kyun karta hai? Ye gas use kutarne wale keedon aur jaanwaron se bachaati hai!",
     "प्याज़ ऐसा क्यों करता है? ये गैस उसे कुतरने वाले कीड़ों और जानवरों से बचाती है!"),
    ("safe", "Chaaku sirf bade chalayenge, bachche nahi!",
     "चाकू सिर्फ़ बड़े चलाएँगे, बच्चे नहीं!"),
    ("sharp", "Tez dhaar wale chaaku se kam cells toot-te hain, toh gas bhi kam banti hai!",
     "तेज़ धार वाले चाकू से कम सेल्स टूटते हैं, तो गैस भी कम बनती है!"),
    ("air", "Rasoi ki chimney ki chalti hawa bhi gas ko aankhon se door le jaati hai!",
     "रसोई की चिमनी की चलती हवा भी गैस को आँखों से दूर ले जाती है!"),
    ("cta", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"pyaaz", "aansu", "cells", "alag", "band", "toot", "mil", "enzyme", "khaas", "gas", "hawa", "aankhon",
             "aankh", "nasein", "alarm", "aankhein", "dho", "jaanwaron", "bachaati", "chaaku", "bade", "tez",
             "dhaar", "kam", "chalti", "door", "bachaav", "keedon", "chimney", "rasoi", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "hook": ("File:Sliced purple onion from above.jpg", "CC BY 2.0", "Nenad Stojkovic"),
    "cells": ("File:Onion Cells Under the Microscope.jpg", "CC BY 4.0", "Syed Sajidul Islam"),
    "bowl": ("File:Sliced Onions.jpg", "CC0", "Alabama Extension"),
    "field": ("File:ARS red onion.jpg", "Public domain", "Stephen Ausmus, USDA ARS"),
    "chop": ("File:Chopped onions on a cutting board with knife.jpg", "CC BY 2.0", "HungryHuy"),
    "market": ("File:India - Koyambedu Market - Onions 06 (3987043646).jpg", "CC BY 2.0", "McKay Savage from London, UK"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 23, 7: 11, 10: 11, 11: 23}   # per-line seeds (others: 7), chosen by speech-recognition checks (11: the series end line)
F5_SPEEDS = {}
HOLD = {}                             # extra seconds after a scene's last line

def kwl(tl, scene, li, word, which=0):
    """Absolute time of a caption word in the scene's li-th line (kw only reads a scene's first line)."""
    l = tl["lines"][tl["scenes"][scene]["line"] + li]
    n = 0
    for w in l["words"]:
        if "".join(c for c in w["w"].lower() if c.isalnum()).startswith(word):
            if n == which:
                return w["s"]
            n += 1
    return l["s"]


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "gas", "khaas"), kw(tl, "tears", "dho")]


def sfx(put, tl, kw, M):
    put(M.boom(0.35), 0.3)                                           # title slam
    put(M.pop(), kw(tl, "hook", "aansu"), pan=0.3)                   # the "aansu kyun?" pill
    put(M.whoosh(0.2), kw(tl, "hook", "chalo") - 0.1)                # zoom in
    put(M.scan(0.8, 0.07), kw(tl, "cells", "nanhe") - 0.1)           # the microscope photo
    put(M.pop(0.14), kw(tl, "cells", "do"), pan=-0.3)
    put(M.pop(0.14), kw(tl, "cells", "do") + 0.14, pan=0.3)
    put(M.click(), kw(tl, "cells", "band"))                          # the lock clicks shut
    put(M.whoosh(0.2), kw(tl, "cut", "katte") - 0.1, pan=0.2)        # the knife comes down
    put(M.click(0.3), kw(tl, "cut", "toot"))                         # cell walls crack
    put(M.ding(0.14), kw(tl, "cut", "mil"))
    put(M.pop(), kw(tl, "gas", "enzyme"), pan=-0.3)
    put(M.pop(0.14), kw(tl, "gas", "jhat"), pan=0.3)
    put(M.whoosh(0.18), kw(tl, "gas", "khaas"))                      # the gas puffs out
    put(M.whoosh(0.16), kw(tl, "rise", "hawa") - 0.1, pan=-0.2)      # gas floats up
    put(M.ding(0.12), kw(tl, "rise", "aankhon"))
    put(M.scan(0.7, 0.07), kw(tl, "eyes", "nasein") - 0.1)
    put(M.ding(0.1), kw(tl, "eyes", "alarm"), pan=-0.3)              # the alarm beacons
    put(M.ding(0.1), kw(tl, "eyes", "alarm") + 0.22, pan=0.3)
    put(M.pop(), kw(tl, "tears", "aansu"), pan=-0.2)
    put(M.whoosh(0.18), kw(tl, "tears", "dho") - 0.1, pan=0.2)       # tears wash the gas away
    put(M.ding(0.14), kw(tl, "tears", "dho") + 0.4)
    put(M.pop(), kw(tl, "why", "kyun"))                              # the question mark
    put(M.whoosh(0.16), kw(tl, "why", "gas"), pan=-0.2)
    put(M.ding(0.14), kw(tl, "why", "bachaati"))                     # shield
    put(M.whoosh(0.2), kw(tl, "why", "bachaati") + 0.15, pan=0.4)    # the mouse runs off
    put(M.ding(0.12), kw(tl, "safe", "bade"), pan=-0.3)              # tick for grown-ups
    put(M.click(), kw(tl, "safe", "bachche"), pan=0.3)               # cross for children
    put(M.pop(), kw(tl, "sharp", "tez"), pan=-0.3)
    put(M.ding(0.12), kw(tl, "sharp", "kam"), pan=-0.3)
    put(M.ding(0.12), kw(tl, "sharp", "gas"), pan=0.3)
    put(M.whoosh(0.18), kw(tl, "air", "chalti") - 0.1, pan=0.3)     # chimney draws the gas away
    put(M.ding(0.14), kw(tl, "air", "door"))
    put(M.click(), kw(tl, "cta", "subscribe") + 0.55)

