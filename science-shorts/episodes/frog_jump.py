"""Short: "Mendhak itni lambi chhalaang kaise lagata hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are written as words.

Facts used (checked against reliable sources):
- Frogs have long, strong back legs and short front legs. Seneca Park Zoo, animal fact pages (frogs: short, stubby
  front legs and longer back legs for jumping); PBS Nature, "Frog Fact Sheet" (7 May 2021).
- American bullfrogs can jump more than ten times their own body length. National Geographic News (12 May 2010):
  bullfrogs of about 7 inches can jump about 7 feet, "up to more than ten times their length"; Smithsonian Magazine
  (16 Oct 2013), on the Calaveras County jumping-frog study by Henry Astley: bullfrog jumps of up to about 7.2 feet.
- The catapult: before a jump the leg muscle shortens and stretches its tendon (the plantaris tendon) like a rubber
  band while the leg is held still; then the tendon springs back and flings the frog forward, like a slingshot.
  Brown University News (15 Nov 2011), on Astley and Roberts, "Evidence for a vertebrate catapult: elastic energy
  storage in the plantaris tendon during frog jumping", Biology Letters (northern leopard frogs).
- The short front legs touch down first and help take the shock of the landing. Cox and Gillis, "Forelimb
  kinematics during hopping and landing in toads", Biology Open (2017); Gillis et al., Biology Letters (2010); the
  high-speed frames of Li et al. 2021 (Ecology and Evolution, doi 10.1002/ece3.7589) show the front legs landing first.
- Safety: CDC, "Reptiles and Amphibians | Healthy Pets, Healthy People" (page dated 13 Jan 2026): wash hands after
  handling amphibians or items in their environment; children under 5 should not touch amphibians. The tip says: look
  for frogs near puddles in the rain with a grown-up, do not pick them up, wash hands after touching wet things.
- The leg with the muscle and tendon, the slingshot, the body-length ruler are drawn DIAGRAMS (tagged on screen).
  The "slow-motion" is the real high-speed camera frames of one jump from the Li et al. study, shown one after
  another (tagged "ASLI HIGH-SPEED PHOTOS (LAB)"); no free slow-motion frog video was found on Wikimedia Commons.
  The frames carry the study's small tracking dots. Nothing is hurt or dissected.

Photos: Wikimedia Commons, each licence checked on its file page (public domain, CC0, CC BY 2.0, CC BY 4.0);
full credits in episodes/frog_jump_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Mendhak itni lambi chhalaang kaise lagata hai?"
OUT_NAME = "mendhak_lambi_chhalaang_kaise.mp4"
SLUG = "frog_jump"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Mendhak itni lambi chhalaang kaise lagata hai?",
     "मेंढक इतनी लंबी छलांग कैसे लगाता है?"),
    ("tease", "Raaz uske pairon mein chhupa hai! End mein quiz bhi hai!",
     "राज उसके पैरों में छुपा है! एंड में क्विज भी है!"),
    ("legs", "Mendhak ke peeche wale pair lambe aur mazboot hote hain, aage wale chhote!",
     "मेंढक के पीछे वाले पैर लंबे और मजबूत होते हैं, आगे वाले छोटे!"),
    ("far", "Bullfrog mendhak, apni lambai se 10 guna se bhi zyada door kood sakta hai!",
     "बुलफ्रॉग मेंढक, अपनी लंबाई से दस गुना से भी ज्यादा दूर कूद सकता है!"),
    ("twist", "Kya aap jaante ho? Mendhak ke pair mein rubber band jaisa ek tendon hota hai, jo ise gulel ki tarah uchhaalta hai!",
     "क्या आप जानते हो? मेंढक के पैर में रबर बैंड जैसा एक टेंडन होता है, जो इसे गुलेल की तरह उछालता है!"),
    ("stretch", "Koodne se pehle, maanspeshi tendon ko kheench kar kas deti hai!",
     "कूदने से पहले, मांसपेशी टेंडन को खींचकर कस देती है!"),
    ("snap", "Phir tendon jhatke se chhootta hai, aur mendhak hawa mein!",
     "फिर टेंडन झटके से छूटता है, और मेंढक हवा में!"),
    ("land", "Aage ke chhote pair, utarte waqt jhatka sambhaalne mein madad karte hain!",
     "आगे के छोटे पैर, उतरते वक्त झटका संभालने में मदद करते हैं!"),
    ("home", "Ghar par dekho! Baarish mein, kisi bade ke saath, gaddhon ke paas mendhak dhoondho!",
     "घर पर देखो! बारिश में, किसी बड़े के साथ, गड्ढों के पास मेंढक ढूंढो!"),
    ("home", "Mendhak ko pakadna mat, aur geeli cheez chhuo toh haath dho lena!",
     "मेंढक को पकड़ना मत, और गीली चीज छुओ तो हाथ धो लेना!"),
    ("quiz", "Quiz time! Mendhak ke kaun se pair lambe hote hain?",
     "क्विज टाइम! मेंढक के कौन से पैर लंबे होते हैं?"),
    ("answer", "Jawaab, peeche wale pair! Yahi lambi chhalaang lagaate hain!",
     "जवाब, पीछे वाले पैर! यही लंबी छलांग लगाते हैं!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"mendhak", "lambi", "chhalaang", "kaise", "raaz", "pairon", "quiz", "peeche", "pair", "lambe",
             "mazboot", "aage", "chhote", "bullfrog", "10", "guna", "tendon", "rubber", "band", "gulel",
             "kheench", "kas", "jhatke", "hawa", "jhatka", "baarish", "gaddhon", "dhoondho", "pakadna", "haath"}
ASSETS = {
    "jump": ("File:Colostethus flotator jumping.jpg", "CC BY 2.0", "Brian Gratwicke"),
    "leop": ("File:Lithobates pipiens.jpg", "CC BY 2.0", "Brian Gratwicke"),
    "bull": ("File:2011-05-01 Lithobates catesbeianus - Bullfrog.jpg", "CC BY 2.0", "Brian Gratwicke"),
    "ind6": ("File:Hoplobatrachus tigerinus 152726734.jpg", "CC BY 4.0", "Ansil B. R."),
    "ind8": ("File:Hoplobatrachus tigerinus 219630803.jpg", "CC BY 4.0", "Afsar Nayakkan"),
    "pond": ("File:Bullfrog 4.jpg", "Public domain", "U.S. National Park Service"),
    "rain": ("File:HardRain.JPG", "CC0", "Nareign"),
    "seq": ("File:Frame-Sequence-of-Rana-dybowskii-Jump.jpg", "CC BY 4.0", "Li et al."),   # cut into seq_a..seq_f
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {8: 3, 10: 3}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"hook": 0.3, "tease": 0.3, "legs": 0.3, "far": 0.4, "twist": 0.3, "stretch": 0.3, "snap": 0.6,
        "land": 0.5, "home": 0.3, "quiz": 1.6, "answer": 0.3}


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
    return [kw(tl, "twist", "gulel"), kw(tl, "snap", "jhatke")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.whoosh(0.14), kw(tl, "hook", "chhalaang") - 0.05)          # speed lines + leap arc
    put(M.boom(0.18), kw(tl, "hook", "kaise"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)               # the "?" card pulls out
    put(M.scan(0.5, 0.05), kw(tl, "tease", "pairon"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "legs", "peeche"))
    put(M.scan(0.5, 0.05), kw(tl, "legs", "lambe"))                  # long bracket
    put(M.pop(), kw(tl, "legs", "aage"))
    put(M.pop(), kw(tl, "far", "lambai"))
    put(M.whoosh(0.12), kw(tl, "far", "10"))                         # the hop along the ruler
    put(M.ding(0.14), kw(tl, "far", "zyada"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "jaante"))
    put(M.whoosh(0.12), kw(tl, "twist", "mendhak") - 0.25)
    put(M.pop(), kw(tl, "twist", "rubber"))
    put(M.boom(0.15), kw(tl, "twist", "gulel"))
    put(M.pop(), kw(tl, "stretch", "maanspeshi"))
    put(M.scan(0.7, 0.06), kw(tl, "stretch", "kheench"))             # the band stretches
    put(M.ding(0.12), kw(tl, "stretch", "kas"))
    put(M.whoosh(0.18), kw(tl, "snap", "jhatke"))                    # release!
    put(M.boom(0.2), kw(tl, "snap", "jhatke") + 0.1)
    put(M.click(0.25), kw(tl, "snap", "hawa") - 0.1)                 # camera frames
    put(M.pop(), kw(tl, "land", "aage"))
    put(M.boom(0.15), kw(tl, "land", "jhatka"))
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.pop(), kw(tl, "home", "gaddhon"))
    put(M.scan(0.5, 0.05), kw(tl, "home", "dhoondho"))
    put(M.boom(0.15), kwl(tl, "home", 1, "mat"))
    put(M.ding(0.12), kwl(tl, "home", 1, "haath"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "kaun"))
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.pop(), kw(tl, "answer", "peeche"))
    put(M.ding(0.16), kw(tl, "answer", "peeche") + 0.3)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
