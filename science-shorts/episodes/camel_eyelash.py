"""Short: "Oont ki do qataar palkein kyun hoti hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- Camels have two rows of extra-long eyelashes that keep sand out of their eyes. San Diego Zoo Wildlife Alliance,
  Animals and Plants, "Camel" (animals.sandiegozoo.org): "Double rows of extra-long eyelashes also help keep sand out
  of the eyes." San Diego Zoo Wildlife Alliance Library, "Camels (Camelus dromedarius, C. bactrianus, C. ferus) Fact
  Sheet: Physical Characteristics": "Long eyelashes and ear hairs form a barrier against blowing sand."
- A thin third eyelid (nictitating membrane) wipes sand away and still lets the camel see a little.
  San Diego Zoo Wildlife Alliance, "Camel": "A thin nictitating membrane on each eye, like a clear inner eyelid,
  protects the eyes from sandstorms while still letting in enough light for camels to see."
  Natural History Museum, London, "How do camels survive in deserts?": camels have "a third eyelid that can sweep it
  out like a windscreen wiper. This thin structure is known as a nictitating membrane."
  So the voice says the camel can still see a little with the third eyelid closed (not with its eyes shut).
- Camels can close their nostrils to keep sand out of the nose (San Diego Zoo Wildlife Alliance, "Camel": "camels can
  close their nostrils to keep sand out of their nose"; Natural History Museum: "fully closing their nostrils"; the
  SDZWA fact sheet: nostrils are slit-like and "can be closed to protect against blowing sand").
- Hair in the ears keeps blowing sand out (SDZWA fact sheet: "Hairs protect ears from blowing sand.").
- Dromedary camels live in deserts, such as the Thar desert in Rajasthan (the photos are from Jaisalmer and the
  Pushkar camel fair, Rajasthan); the blowing sand photo is from the Kelso Dunes, California.
- Not repeated from the camel_hump Short (the hump stores fat, not water). Not claimed: that the lashes or the third
  eyelid move sideways, or how many lashes there are.
- The two rows of lashes, the third eyelid sliding over the eye, the flying sand and the "a little blurry" view are
  drawn as labelled diagrams over real photos.

Photos: Wikimedia Commons (public domain, CC BY 2.0, CC BY 4.0), each licence checked on its file page;
full credits in episodes/camel_eyelash_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Oont ki do qataar palkein kyun hoti hain?"
OUT_NAME = "oont_ki_do_qataar_palkein.mp4"
SLUG = "camel_eyelash"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Oont ki do qataar palkein kyun hoti hain?",
     "ऊंट की दो कतार पलकें क्यों होती हैं?"),
    ("tease", "Ret se bachne ka jugaad! End mein quiz bhi hai!",
     "रेत से बचने का जुगाड़! एंड में क्विज भी है!"),
    ("desert", "Oont registaan mein rehte hain, jahan tez hawa ret udaati hai!",
     "ऊंट रेगिस्तान में रहते हैं, जहां तेज हवा रेत उड़ाती है!"),
    ("rows", "Oont ki palkon ki do qataarein hoti hain, lambi lambi!",
     "ऊंट की पलकों की दो कतारें होती हैं, लंबी लंबी!"),
    ("block", "Lambi palkein ret ko aankh mein jaane se rokti hain!",
     "लंबी पलकें रेत को आंख में जाने से रोकती हैं!"),
    ("twist", "Kya aap jaante ho? Oont ki ek teesri palak bhi hoti hai!",
     "क्या आप जानते हो? ऊंट की एक तीसरी पलक भी होती है!"),
    ("wiper", "Patli si ye palak, wiper ki tarah aankh se ret saaf karti hai!",
     "पतली सी ये पलक, वाइपर की तरह आंख से रेत साफ करती है!"),
    ("see", "Itni patli, ki ise band karke bhi oont thoda dekh leta hai!",
     "इतनी पतली, कि इसे बंद करके भी ऊंट थोड़ा देख लेता है!"),
    ("nose", "Naak bhi band! Oont naak ke chhed band kar sakta hai!",
     "नाक भी बंद! ऊंट नाक के छेद बंद कर सकता है!"),
    ("ear", "Kaan mein bhi baal hain, jo ret ko andar jaane se rokte hain!",
     "कान में भी बाल हैं, जो रेत को अंदर जाने से रोकते हैं!"),
    ("home", "Oont mele ya chidiyaghar mein, kisi bade ke saath, door se palkein dekho! Chehre ke paas mat jaana!",
     "ऊंट मेले या चिड़ियाघर में, किसी बड़े के साथ, दूर से पलकें देखो! चेहरे के पास मत जाना!"),
    ("quiz", "Quiz time! Oont ki kitni qataar palkein hoti hain?",
     "क्विज टाइम! ऊंट की कितनी कतार पलकें होती हैं?"),
    ("answer", "Bilkul sahi, do qataar palkein! Shaabaash!",
     "बिल्कुल सही, दो कतार पलकें! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"oont", "do", "qataar", "qataarein", "palkein", "palkon", "kyun", "ret", "jugaad", "quiz", "registaan",
             "hawa", "lambi", "rokti", "teesri", "palak", "wiper", "saaf", "patli", "thoda", "dekh", "naak", "band",
             "chhed", "kaan", "baal", "mele", "chidiyaghar", "bade", "door", "chehre", "mat", "kitni", "sahi",
             "shaabaash"}
ASSETS = {
    "six": ("File:Camel (6319275933).jpg", "CC BY 2.0", "Sammy Six"),
    "inq": ("File:Inquisitive Camel (8625531251).jpg", "CC BY 2.0", "David Stanley"),
    "rj1": ("File:RJ19 01 Jaisalmer district Camel domesticated.jpg", "CC BY 4.0", "VasuVR"),
    "kelso": ("File:KelsoSand.JPG", "Public domain", "Mark A. Wilson (Wilson44691)"),
    "face": ("File:Camel face.jpg", "Public domain", "Sartaj beary"),
    "prince": ("File:Camel (4803945869).jpg", "CC BY 2.0", "Mike Prince"),
    "hface": ("File:Camelface.jpg", "Public domain", "Henryhbk"),
    "rj2": ("File:RJ19 02 Jaisalmer district Camel domesticated.jpg", "CC BY 4.0", "VasuVR"),
    "fair4": ("File:Pushkar Camel Fair-2026. 04.jpg", "CC BY 4.0", "Harvinder Chandigarh"),
    "saudi": ("File:Camelus dromedarius in Saudi Arabia (8400052348).jpg", "CC BY 2.0", "Peter Dowley"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 11}                    # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {12: 0.9}                 # per-line speeds
HOLD = {"hook": 0.3, "desert": 0.3, "rows": 0.3, "block": 0.3, "twist": 0.4, "wiper": 0.3, "see": 0.4, "nose": 0.3,
        "ear": 0.3, "home": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "desert", "hawa"), kw(tl, "twist", "teesri")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "ret") - 0.3)                # the "?" card pulls out
    put(M.pop(), kw(tl, "tease", "jugaad"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "desert", "registaan"))
    put(M.whoosh(0.16), kw(tl, "desert", "hawa") - 0.1)              # cut to the blowing sand
    put(M.whoosh(0.1), kw(tl, "desert", "ret") + 0.2)
    put(M.whoosh(0.1), kw(tl, "rows", "palkon"))                     # zoom to the eye
    put(M.pop(), kw(tl, "rows", "do"), pan=-0.3)
    put(M.pop(), kw(tl, "rows", "qataarein"), pan=0.3)
    put(M.scan(0.5, 0.05), kw(tl, "block", "ret"))
    put(M.ding(0.12), kw(tl, "block", "rokti"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "jaante"))
    put(M.whoosh(0.12), kw(tl, "twist", "teesri") - 0.25)
    put(M.whoosh(0.1), kw(tl, "wiper", "wiper"))                     # the third eyelid sweeps
    put(M.whoosh(0.1), kw(tl, "wiper", "wiper") + 0.9)
    put(M.ding(0.12), kw(tl, "wiper", "saaf"))
    put(M.whoosh(0.1), kw(tl, "see", "band"))
    put(M.ding(0.12), kw(tl, "see", "dekh"))
    put(M.pop(), kw(tl, "nose", "naak"))
    put(M.scan(0.5, 0.05), kw(tl, "nose", "chhed"))
    put(M.pop(), kw(tl, "ear", "kaan"))
    put(M.scan(0.5, 0.05), kw(tl, "ear", "baal"))
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.ding(0.12), kw(tl, "home", "door"))
    put(M.pop(), kw(tl, "home", "chehre"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(3):
        put(M.pop(0.12), kw(tl, "quiz", "kitni") + 0.15 + i * 0.15, pan=-0.3 + 0.3 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "do") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
