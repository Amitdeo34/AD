"""Short: "Batakh ke pankh geele kyun nahi hote?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts and sources (checked 2026-12-27):
- The outer (contour) feathers overlap one another, like shingles or tiles on a roof: U.S. Fish and Wildlife Service,
  Feather Atlas glossary ("Contour feathers: the feathers forming the bird's outer body covering, including the flight
  feathers and the overlapping body feathers"); Cornell Lab of Ornithology, Bird Academy, "Everything You Need To Know
  About Feathers" (contour feathers are arranged in an overlapping pattern like shingles, the waterproof tips facing
  out and the fluffy bases close to the body).
- A duck has a preen (uropygial) gland near its tail with a wax-like, oily substance; it dips its bill into it and
  spreads it over its feathers, so water rolls off its back: Missouri Department of Conservation, "Water Off a Duck's
  Back" (Peg Craft, 28 March 2021): "A gland near their tail, known as the uropygial or preen gland, has a wax-like,
  oily substance. Ducks dip their bills into it and spread it over their feathers from head to tail. This makes water
  literally roll off their backs, keeping them dry, warm, and afloat." Also Texas Parks and Wildlife Department,
  "Feathers" (from I. Hiller, Introducing Birds to Young Naturalists, Texas A&M University Press): "An oil gland located
  above the base of the tail provides the waterproofing substance"; "The bird transfers the oil to its beak by massaging
  the gland and then rubs its beak through the feathers to dress and waterproof them."
- It is the oil and the tight feather structure together that keep the water out: KQED Deep Look, "What Actually
  Makes Water Roll Off a Duck's Back?" (Annie Roth, 18 August 2020), with Jack Dumbacher, curator of ornithology,
  California Academy of Sciences: "The oil from their preen gland coats the interlocking barbules of their feathers,
  rendering them waterproof"; dense feathers alone do not make them waterproof, it is "really the combination of the
  two". The video says "tel aur kase hue pankh milkar".
- Down feathers next to the skin trap a layer of air and keep the duck warm: same KQED page (down feathers "keep birds
  warm by trapping a layer of air next to their skin"; water-shedding is done by the outer feathers); Missouri
  Department of Conservation, same page ("Down feathers next to the skin keep ducks warm").
- Twist: the oil gland itself ("Batakh ki poonchh ke paas ek chhoti si tel ki thaili hoti hai").
Left out: ducklings getting oil from the mother (not claimed), how much oil, floating, flight, anything about oil
spills or hunting.
"""

TITLE = "Batakh ke pankh geele kyun nahi hote?"
OUT_NAME = "batakh_ke_pankh_geele_kyun_nahi_hote.mp4"
SLUG = "duck_water"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Batakh ke pankh geele kyun nahi hote?",
     "बतख के पंख गीले क्यों नहीं होते?"),
    ("tease", "Din bhar paani mein, phir bhi sookhi! End mein quiz bhi hai!",
     "दिन भर पानी में, फिर भी सूखी! एंड में क्विज भी है!"),
    ("tiles", "Bahar wale pankh chhat ki tiles jaise, ek ke upar ek lage hote hain!",
     "बाहर वाले पंख छत की टाइल्स जैसे, एक के ऊपर एक लगे होते हैं!"),
    ("drops", "Paani andar nahi ghusta, boondein bankar phisal jaata hai!",
     "पानी अंदर नहीं घुसता, बूंदें बनकर फिसल जाता है!"),
    ("twist", "Kya aap jaante ho? Batakh ki poonchh ke paas ek chhoti si tel ki thaili hoti hai!",
     "क्या आप जानते हो? बतख की पूंछ के पास एक छोटी सी तेल की थैली होती है!"),
    ("preen", "Batakh chonch se tel lekar, apne pankhon par malti hai!",
     "बतख चोंच से तेल लेकर, अपने पंखों पर मलती है!"),
    ("oil", "Tel aur kase hue pankh milkar, paani ko andar jaane hi nahi dete!",
     "तेल और कसे हुए पंख मिलकर, पानी को अंदर जाने ही नहीं देते!"),
    ("down", "Andar ke naram pankh garam hawa pakadkar, sookhe aur garam rehte hain!",
     "अंदर के नरम पंख गरम हवा पकड़कर, सूखे और गरम रहते हैं!"),
    ("home", "Ghar ke paas talaab par, badon ke saath batakh ko pankh saaf karte dekho!",
     "घर के पास तालाब पर, बड़ों के साथ बतख को पंख साफ करते देखो!"),
    ("safe", "Door se dekho, aur paani ke paas kabhi akele mat jao!",
     "दूर से देखो, और पानी के पास कभी अकेले मत जाओ!"),
    ("rules", "Batakh ko na daudao, na pakdo, bas pyaar se dekho!",
     "बतख को न दौड़ाओ, न पकड़ो, बस प्यार से देखो!"),
    ("quiz", "Quiz time! Batakh ke pankh sookhe kyun rehte hain, tel ki wajah se ya dhoop ki wajah se?",
     "क्विज टाइम! बतख के पंख सूखे क्यों रहते हैं, तेल की वजह से या धूप की वजह से?"),
    ("answer", "Bilkul sahi! Tel ki wajah se pankh sookhe rehte hain! Shaabaash!",
     "बिल्कुल सही! तेल की वजह से पंख सूखे रहते हैं! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"batakh", "pankh", "geele", "nahi", "paani", "sookhi", "quiz", "bahar", "chhat", "tiles", "upar",
             "andar", "ghusta", "boondein", "phisal", "poonchh", "chhoti", "tel", "thaili", "chonch", "malti",
             "kase", "milkar", "naram", "garam", "hawa", "sookhe", "talaab", "badon", "saaf", "door", "akele", "mat",
             "na", "daudao", "pakdo", "pyaar", "dhoop", "wajah", "bilkul", "sahi", "shaabaash"}
ASSETS = {
    "sblak": ("File:Indian spot-billed duck - Lakhota Lake, Jamnagar 2022-02-19.jpg", "CC BY 4.0", "Mahmadanesh"),
    "sbattr": ("File:Attractive indian spot-billed ducks (32171664305).jpg", "CC BY 2.0", "Eric Gropp"),
    "mos3": ("File:Moscow, Anas platyrhynchos in water, preening, Novinki Bay, Sept 2026 03.jpg", "CC0", "Retired electrician"),
    "wob": ("File:Like Water Off a Duck's Back (27596453171).jpg", "CC BY 2.0", "USFWS Mountain-Prairie"),
    "sbstump": ("File:Indian spot-billed duck (Anas poecilorhyncha) on wetland stump, Lucknow 02.jpg", "CC0", "Gkm563"),
    "feath": ("File:Duck Feathers (6088980374).jpg", "CC BY 2.0", "Tony Hisgett"),
    "preen1": ("File:Mallard Hen Preening Seedskadee NWR (16872935288).jpg", "Public domain", "Tom Koerner, USFWS"),
    "lwd7": ("File:Lesser whistling duck 7 ചൂളൻ എരണ്ട( Dendrocygna javanica ) .jpg", "CC BY 3.0", "Afsarnayakkan"),
    "sbswim": ("File:Indian spot-billed ducks swimming at CG City Urban Wetland, Lucknow.jpg", "CC0", "Gkm563"),
    "lwdsat": ("File:Lesser whistling ducks in Satpura National Park.jpg", "CC BY 4.0", "Bernard Gagnon"),
    "sbduckie": ("File:Duckie! (49870675481).jpg", "CC0", "lensnmatter"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 11, 3: 11, 7: 13, 11: 3}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "tiles": 0.15, "drops": 0.15, "twist": 0.15, "preen": 0.15, "oil": 0.15,
        "down": 0.15, "home": 0.1, "safe": 0.1, "rules": 0.1, "quiz": 1.25, "answer": 0.15}


def music_hits(tl, kw):
    return [kw(tl, "drops", "boondein"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "geele"))
    put(M.whoosh(0.12), kw(tl, "tease", "phir") - 0.2)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "tiles", "chhat"))
    put(M.pop(0.12), kw(tl, "tiles", "upar"))
    put(M.whoosh(0.12), kw(tl, "drops", "andar"))
    put(M.pop(0.12), kw(tl, "drops", "phisal"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.12), kw(tl, "twist", "poonchh"))
    put(M.ding(0.12), kw(tl, "twist", "thaili"))
    put(M.pop(), kw(tl, "preen", "chonch"))
    put(M.pop(0.12), kw(tl, "preen", "malti"))
    put(M.pop(), kw(tl, "oil", "milkar"))
    put(M.boom(0.12), kw(tl, "oil", "nahi"))
    put(M.pop(), kw(tl, "down", "naram"))
    put(M.ding(0.12), kw(tl, "down", "sookhe"))
    put(M.pop(), kw(tl, "home", "talaab"))
    put(M.pop(), kw(tl, "home", "saaf"))
    put(M.pop(0.12), kw(tl, "safe", "door"))
    put(M.boom(0.12), kw(tl, "safe", "mat"))
    put(M.pop(), kw(tl, "rules", "daudao"))
    put(M.pop(), kw(tl, "rules", "pakdo"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "tel"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "dhoop"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
