"""Short: "Sheeshe mein daayan-baayan ulta kyun dikhta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- A mirror does not really swap left and right: raise your right hand and the mirror hand that rises is on the same
  side. What a mirror reverses is front and back (depth). Christopher S. Baird, West Texas A&M University, "Why do
  mirrors flip left to right and not up to down?" (Science Questions with Surprising Answers, 5 Jan 2013): "Mirrors do
  not flip left to right. They flip front to back."; UC Riverside, Physics FAQ (math.ucr.edu/home/baez/physics),
  "Do Mirrors Reverse Left and Right?": a mirror reverses in-out (front-back); York University, "Looking at Objects
  Reflected from Mirrors" (yorku.ca/eye): the mirror hand moves on the same side as your right hand.
- Writing looks reversed in a mirror because we turn the paper around to face the mirror; the turning swaps left
  and right, not the mirror (Baird, same article).
- AMBULANCE is written in mirror writing on the front so that drivers ahead read it the right way round in their
  rear-view mirror, without turning their head (Baird, same article; York University, same page: ambulances write
  "Ambulance" backwards).
- The hand picture, the side view and the turning paper are drawn DIAGRAMS. The ambulance inside the rear-view
  mirror is a DEMO: the real ambulance photo flipped left-right and placed in the mirror glass, to show what a driver
  would see; it is tagged "DEMO" on screen.
- The saucer photo ("Reflection Reveals a Message", CC0): the word on the saucer is printed in mirror writing and
  reads the right way round in its reflection on the shiny cup, a real example of the same idea.
- No free photo of a child at a mirror without an identifiable face was found, so the child is a faceless drawn
  silhouette (with a grown-up silhouette in the try-at-home scene); the real mirror photo shows an adult.
- Vehicle makers' badges are blurred, and the ambulances are framed so that no company or hospital name shows; the
  number plate and tailgate decal of a pickup parked behind the ambulance are blurred too.

Photos: Wikimedia Commons, each licence checked on its file page (public domain, CC0, CC BY 4.0);
full credits in episodes/mirror_flip_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Sheeshe mein daayan-baayan ulta kyun dikhta hai?"
OUT_NAME = "sheeshe_mein_ulta_kyun_dikhta_hai.mp4"
SLUG = "mirror_flip"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Sheeshe mein daayan baayan ulta kyun dikhta hai?",
     "शीशे में दायां बायां उल्टा क्यों दिखता है?"),
    ("tease", "Sach jaan kar chaunk jaoge! End mein quiz bhi hai!",
     "सच जानकर चौंक जाओगे! एंड में क्विज भी है!"),
    ("hand", "Daayan haath uthao! Sheeshe wala haath bhi usi taraf hai!",
     "दायां हाथ उठाओ! शीशे वाला हाथ भी उसी तरफ है!"),
    ("truth", "Sheesha asal mein daayan baayan nahi badalta!",
     "शीशा असल में दायां बायां नहीं बदलता!"),
    ("depth", "Sheesha sirf aage aur peeche ko ulta karta hai!",
     "शीशा सिर्फ आगे और पीछे को उल्टा करता है!"),
    ("words", "Phir likhaai ulti kyun dikhti hai? Kyunki hum kaagaz ko ghuma kar sheeshe ki taraf karte hain!",
     "फिर लिखाई उल्टी क्यों दिखती है? क्योंकि हम कागज को घुमाकर शीशे की तरफ करते हैं!"),
    ("twist", "Kya aap jaante ho? Ambulance par naam ulta isliye likha hota hai, taaki aage wali gaadi ke sheeshe mein seedha padha jaa sake!",
     "क्या आप जानते हो? एंबुलेंस पर नाम उल्टा इसलिए लिखा होता है, ताकि आगे वाली गाड़ी के शीशे में सीधा पढ़ा जा सके!"),
    ("driver", "Aage wala driver, bina mude, apne sheeshe mein ambulance seedha padh leta hai!",
     "आगे वाला ड्राइवर, बिना मुड़े, अपने शीशे में एंबुलेंस सीधा पढ़ लेता है!"),
    ("home", "Ghar par karke dekho! Kisi bade ke saath, kaagaz par apna naam likho, aur sheeshe mein padho!",
     "घर पर करके देखो! किसी बड़े के साथ, कागज पर अपना नाम लिखो, और शीशे में पढ़ो!"),
    ("home", "Phir daayan haath hilao, aur dekho kaun sa haath hilta hai!",
     "फिर दायां हाथ हिलाओ, और देखो कौन सा हाथ हिलता है!"),
    ("quiz", "Quiz time! Ambulance par naam ulta kyun likha hota hai?",
     "क्विज टाइम! एंबुलेंस पर नाम उल्टा क्यों लिखा होता है?"),
    ("answer", "Aage wali gaadi ke sheeshe mein, seedha dikhne ke liye!",
     "आगे वाली गाड़ी के शीशे में, सीधा दिखने के लिए!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"sheeshe", "sheesha", "daayan", "baayan", "ulta", "ulti", "kyun", "sach", "quiz", "haath", "taraf",
             "nahi", "aage", "peeche", "likhaai", "kaagaz", "ghuma", "ambulance", "naam", "seedha", "gaadi",
             "driver", "mude", "padho", "hilao"}
ASSETS = {
    "pokh": ("File:Pokhara, Man in the mirror 2, Nepal.jpg", "CC BY 4.0", "Vyacheslav Argenberg"),
    "refl": ("File:- Reflection Reveals a Message (1577590818).jpg", "CC0", "cogdogblog"),
    "chiang": ("File:Toyota Hiace ambulance face Chiangmai.jpg", "Public domain", "Love Krittaya"),
    "rvm": ("File:Rear-view mirror.jpg", "Public domain", "Dcoetzee"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 11}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {8: 0.95}                        # per-line speeds
HOLD = {"hook": 0.3, "tease": 0.3, "hand": 0.3, "truth": 0.3, "depth": 0.3, "words": 0.3, "twist": 0.3,
        "driver": 0.3, "home": 0.3, "quiz": 1.6, "answer": 0.3}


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
    return [kw(tl, "truth", "nahi"), kw(tl, "twist", "ulta")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(), kw(tl, "hook", "daayan"), pan=-0.4)                 # DAAYAN / BAAYAN tags
    put(M.pop(), kw(tl, "hook", "daayan") + 0.1, pan=0.4)
    put(M.whoosh(0.14), kw(tl, "hook", "ulta") - 0.05)               # the picture flips
    put(M.boom(0.18), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "chaunk") - 0.3)             # the "?" card pulls out
    put(M.pop(), kw(tl, "tease", "chaunk") + 0.3)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.1), kw(tl, "hand", "uthao"))                      # the hand goes up
    put(M.scan(0.5, 0.05), kw(tl, "hand", "sheeshe"))
    put(M.ding(0.14), kw(tl, "hand", "usi") + 0.2)
    put(M.pop(), kw(tl, "truth", "daayan"))
    put(M.boom(0.15), kw(tl, "truth", "nahi"))                       # the cross-out
    put(M.boom(0.15), kw(tl, "truth", "badalta"))                    # the stamp
    put(M.pop(), kw(tl, "depth", "aage"), pan=-0.3)
    put(M.pop(), kw(tl, "depth", "aage") + 0.15, pan=0.3)
    put(M.ding(0.12), kw(tl, "depth", "ulta"))
    put(M.pop(), kw(tl, "words", "likhaai"))
    put(M.pop(), kw(tl, "words", "likhaai") + 0.4)
    put(M.whoosh(0.12), kw(tl, "words", "ghuma"))                    # the paper turns
    put(M.ding(0.12), kw(tl, "words", "sheeshe"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "jaante"))
    put(M.whoosh(0.12), kw(tl, "twist", "ambulance") - 0.25)
    put(M.scan(0.6, 0.05), kw(tl, "twist", "ulta"))
    put(M.pop(), kw(tl, "twist", "aage"))
    put(M.boom(0.15), kw(tl, "twist", "seedha"))
    put(M.pop(), kw(tl, "driver", "driver"))
    put(M.whoosh(0.1), kw(tl, "driver", "sheeshe"))                  # into the mirror
    put(M.ding(0.14), kw(tl, "driver", "seedha"))
    put(M.pop(), kw(tl, "home", "bade"))
    for i in range(4):                                               # writing NAAM
        put(M.click(0.2), kw(tl, "home", "likho") + i * 0.17)
    put(M.ding(0.12), kw(tl, "home", "padho"))
    put(M.whoosh(0.1), kwl(tl, "home", 1, "hilao"))
    put(M.pop(), kwl(tl, "home", 1, "kaun"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "ambulance"))
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.pop(), kw(tl, "answer", "aage"))
    put(M.ding(0.16), kw(tl, "answer", "seedha") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
