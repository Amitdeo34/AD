"""Short: "Machhli paani mein saans kaise leti hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used (kept simple; no numbers):
  - fish need oxygen just like we do, but they breathe the oxygen that is dissolved in water (Center for
    Limnology, University of Wisconsin-Madison, "At Home in the Water, 'Condemned' to Life on Land", 2016:
    "A fish depends on oxygen just like we do except fish breathe oxygen that is dissolved in water")
  - a small amount of oxygen is dissolved in water; the oxygen atom inside the water molecule is not the
    oxygen water animals use (USGS Water Science School, "Dissolved Oxygen and Water": "Although water
    molecules contain an oxygen atom, this oxygen is not what is needed by aquatic organisms living in
    natural waters. A small amount of oxygen, up to about ten molecules of oxygen per million of water, is
    actually dissolved in water"). The "chai mein cheeni" (sugar in tea) picture is only a comparison for
    "dissolved"
  - water goes in through the mouth, over the gills and out under the gill cover (University of Hawai'i at
    Manoa, Exploring Our Fluid Earth, "Structure and Function - Fish": "As water passes through a fish's
    mouth, over the gills, and back into the environment"; "The Operculum is the bony plate that covers
    fishes' gills")
  - the gills are made of many small red threads, the gill filaments, full of blood vessels (Ask Dr.
    Universe, Washington State University, "How do fish breathe?", 2018, biologist Michael Berger: "the
    gills are made of tons of small, red threads"; University of Hawai'i: "The gill filaments are soft with
    lots of blood vessels to absorb oxygen from the water")
  - dissolved oxygen passes from the water into the blood in the filaments (University of Hawai'i: "The same
    gill filaments allow dissolved oxygen from the water to pass into the blood"; WSU: "As it flows over the
    gill filaments, oxygen in the water moves into the blood-filled capillaries")
  - an aquarium air pump and air stone put oxygen into the water for the fish (University of Maryland
    Extension, "How to Build a Low-Cost, Small-Scale Aquaponic System", EM-2023-0698: "An Air Pump pushes
    oxygen into the system and the Air Stone helps to circulate the oxygen and improves its availability to
    the fish")
  - out of water the delicate gills collapse (UW-Madison Center for Limnology: "very delicate, almost
    paper-like structures that depend on the buoyancy of water to remain open"; "The fragile gills will
    collapse if the fish is taken out of the water"). Said as "dhaage aapas mein chipak jaate hain"
  - the climbing perch (Anabas testudineus), native to India, has an extra air-breathing organ and can live
    for days out of water if it stays moist (U.S. Fish and Wildlife Service, Ecological Risk Screening
    Summary "Climbing Perch (Anabas testudineus)": native to India; "Posses an accessory air-breathing
    organ"; "Able to survive for several days or weeks out of water if the air breathing organs can be kept
    moist")
  - kind message: keep fish in water; change aquarium water only with a grown-up
  - left out: counter-current flow, the exact share of oxygen taken out, and catfish examples

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Machhli paani mein saans kaise leti hai?"
OUT_NAME = "machhli_saans_kaise_leti_hai.mp4"
SLUG = "fish_breath"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Machhli paani ke andar, saans kaise leti hai?",
     "मछली पानी के अंदर, साँस कैसे लेती है?"),
    ("need", "Hamari tarah machhli ko bhi oxygen chahiye.",
     "हमारी तरह मछली को भी ऑक्सीजन चाहिए।"),
    ("dissolve", "Paani mein thodi si oxygen ghuli hoti hai, jaise chai mein cheeni!",
     "पानी में थोड़ी सी ऑक्सीजन घुली होती है, जैसे चाय में चीनी!"),
    ("flow", "Machhli munh se paani andar leti hai, aur galphadon se bahar nikaalti hai.",
     "मछली मुँह से पानी अंदर लेती है, और गलफड़ों से बाहर निकालती है।"),
    ("gills", "Ye hain galphade, yaani gills! Inmein bahut saare patle laal dhaage hote hain.",
     "ये हैं गलफड़े, यानी गिल्स! इनमें बहुत सारे पतले लाल धागे होते हैं।"),
    ("blood", "Inke paas se guzarte paani ki ghuli hui oxygen, seedhe khoon mein chali jaati hai!",
     "इनके पास से गुजरते पानी की घुली हुई ऑक्सीजन, सीधे खून में चली जाती है!"),
    ("twist", "Kya aap jaante ho? Machhli paani ko todkar oxygen nahi banati, sirf ghuli hui oxygen leti hai!",
     "क्या आप जानते हो? मछली पानी को तोड़कर ऑक्सीजन नहीं बनाती, सिर्फ घुली हुई ऑक्सीजन लेती है!"),
    ("pump", "Isiliye aquarium mein bulbule wala pump lagate hain, wo paani mein oxygen milata hai.",
     "इसीलिए एक्वेरियम में बुलबुले वाला पंप लगाते हैं, वो पानी में ऑक्सीजन मिलाता है।"),
    ("quiz", "Quiz time! Paani se bahar machhli saans kyun nahi le paati?",
     "क्विज टाइम! पानी से बाहर मछली साँस क्यों नहीं ले पाती?"),
    ("air", "Hawa mein galphadon ke patle dhaage aapas mein chipak jaate hain, aur oxygen nahi le paate!",
     "हवा में गलफड़ों के पतले धागे आपस में चिपक जाते हैं, और ऑक्सीजन नहीं ले पाते!"),
    ("perch", "Kuch khaas machhliyan, jaise climbing perch, hawa se bhi saans le leti hain!",
     "कुछ खास मछलियाँ, जैसे क्लाइम्बिंग पर्च, हवा से भी साँस ले लेती हैं!"),
    ("care", "Machhli ko paani mein hi rakho, aur aquarium ka paani kisi bade ke saath badlo!",
     "मछली को पानी में ही रखो, और एक्वेरियम का पानी किसी बड़े के साथ बदलो!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"machhli", "paani", "saans", "oxygen", "ghuli", "chai", "cheeni", "munh", "galphadon", "galphade",
             "gills", "laal", "dhaage", "khoon", "todkar", "aquarium", "bulbule", "pump", "quiz", "bahar",
             "hawa", "chipak", "climbing", "perch", "hamesha", "bade", "like", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "beg": ("File:Begging Carp.jpg", "CC BY 4.0", "Douglas Perkins"),
    "koi": ("File:Carpe Koï Citadelle Besançon 06072016 07.jpg", "CC0", "Vassil"),
    "gold": ("File:Carassius auratus auratus (goldfish) 2.jpg", "CC BY 2.0", "James St. John"),
    "tank": ("File:Goldfish community.JPG", "CC BY 3.0", "Humanfeather / Michelle Jo"),
    "cave": ("File:Goldfish in the Cave.jpg", "CC0", "US Nessie"),
    "perch": ("File:Anabas Testudineus.jpg", "CC0", "Renno Sumarsono"),
    "land": ("File:Anabas testudineus 297569567.jpg", "CC BY 4.0", "renjus box"),
    "swirl": ("File:A swirl of Koi; March 2009.jpg", "CC0", "Bernard Spragg. NZ"),
    "lion": ("File:Aquarium tropical de Pierrefitte-Nestalas 03082018 Carassius auratus Lionhead goldfish 2.jpg",
             "CC0", "Vassil"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {2: 11, 10: 11}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"quiz": 1.6}                  # extra seconds after a scene's last line (the quiz countdown)


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "gills", "ye"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(), kw(tl, "hook", "saans"))
    put(M.pop(0.14), kw(tl, "hook", "kaise"), pan=0.3)               # the question pill
    put(M.pop(), kw(tl, "need", "oxygen"), pan=-0.3)                 # O2 badge
    put(M.ding(0.12), kw(tl, "need", "chahiye"))
    put(M.scan(1.0, 0.05), kw(tl, "dissolve", "ghuli"))              # dots dissolve
    put(M.pop(0.14), kw(tl, "dissolve", "chai"), pan=0.4)
    put(M.ding(0.12), kw(tl, "dissolve", "cheeni"), pan=0.4)
    put(M.whoosh(0.14), kw(tl, "flow", "munh"))                      # water flows in
    put(M.whoosh(0.14), kw(tl, "flow", "galphadon"), pan=0.4)        # and out
    put(M.pop(), kw(tl, "flow", "bahar"), pan=0.4)
    put(M.boom(0.22), kw(tl, "gills", "ye"))                         # the reveal
    put(M.scan(0.6, 0.06), kw(tl, "gills", "galphade"))
    put(M.ding(0.14), kw(tl, "gills", "laal"))
    put(M.scan(1.2, 0.05), kw(tl, "blood", "paani"))                 # dots hop into the blood
    put(M.ding(0.14), kw(tl, "blood", "khoon"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.click(0.5), kw(tl, "twist", "todkar"))                     # the cross
    put(M.ding(0.14), kw(tl, "twist", "ghuli"))                      # the tick
    put(M.pop(), kw(tl, "pump", "aquarium"), pan=-0.3)
    put(M.scan(1.2, 0.05), kw(tl, "pump", "bulbule"), pan=0.3)       # bubbles rise
    put(M.ding(0.12), kw(tl, "pump", "oxygen"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "paani"))
    put(M.pop(0.12), kw(tl, "quiz", "kyun"))
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.whoosh(0.12), kw(tl, "air", "hawa"))
    put(M.click(0.5), kw(tl, "air", "chipak"))                       # the threads stick
    put(M.ding(0.12), kw(tl, "air", "oxygen"))
    put(M.pop(), kw(tl, "perch", "climbing"))
    put(M.whoosh(0.14), kw(tl, "perch", "hawa"))
    put(M.ding(0.14), kw(tl, "perch", "saans"))
    put(M.pop(), kw(tl, "care", "paani"), pan=-0.3)
    put(M.pop(), kw(tl, "care", "bade"), pan=0.3)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
