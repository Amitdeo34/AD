"""Short: "Billi gurgur kyun karti hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts and sources (checked 2026-12-27):
- The purr is made in the cat's voice box (larynx): University of Vienna with the University of Veterinary Medicine
  Vienna and others, "Cats purr differently than previously thought" (news release, 4 Oct 2023, Herbst et al.,
  Current Biology): "Their sound is generated in the cat's larynx", by the vocal folds, at about 20-30 cycles per
  second (25-30 Hz in their lab tests). Leslie A. Lyons, School of Veterinary Medicine, University of California,
  Davis, "Why do cats purr?" (Scientific American, Ask the Experts, 2006): the purr comes from "intermittent signaling
  of the laryngeal and diaphragmatic muscles". The video says the folds (parde) in the voice box open and close very
  fast, "lagbhag 25 baar" a second.
- Cats purr both while breathing in and while breathing out: Lyons (UC Davis): "Cats purr during both inhalation and
  exhalation".
- Cats usually purr when calm and content: Smithsonian Magazine, "How Do Cats Purr? Scientists May Now Have an Answer"
  (11 Oct 2023); Washington State University, Ask Dr. Universe, "Why do cats purr?" (21 Sep 2023, with veterinarian
  Dr. Sarah Guess: cats purr when content and when stressed).
- Cats also purr under stress, at the vet, or when recovering from an injury (the video says "dar ya dard mein"):
  Lyons (UC Davis): "purr while under duress, such as during a visit to the veterinarian or when recovering from
  injury".
- Mother cats purr while nursing their kittens: Lyons (UC Davis): "In domestic cats, purring is most noticeable when
  an animal is nursing her kittens."
- Twist: cheetahs purr but do not roar; lions cannot purr, and the same throat feature lets them roar: Smithsonian's
  National Zoo, "Why Do Cheetahs Have Spots? And Other Cheetah Facts" (2 May 2018): "Cheetahs don't roar, but they do
  make other noise. They purr, bark, stutter, growl, hiss and chirp!"; Smithsonian's National Zoo, "Do Lions Actually
  Purr? And Other Questions, Answered" (19 Jan 2024): big cats like lions and tigers cannot purr; the same feature
  "allows lions and tigers to roar".
Left out: "maybe to calm themselves" (no vet school or museum page found that says it), kittens purring back (no
source found), the healing-vibration idea, any exact Hz claim beyond "lagbhag 25 baar".
"""

TITLE = "Billi gurgur kyun karti hai?"
OUT_NAME = "billi_gurgur_kyun_karti_hai.mp4"
SLUG = "cat_purr"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Billi gurgur kyun karti hai?",
     "बिल्ली गुरगुर क्यों करती है?"),
    ("tease", "Iska raaz gale mein hai! End mein quiz bhi hai!",
     "इसका राज गले में है! एंड में क्विज भी है!"),
    ("box", "Billi ke gale mein bhi ek voice box hota hai!",
     "बिल्ली के गले में भी एक वॉइस बॉक्स होता है!"),
    ("folds", "Wahan ke parde bahut tez khulte band hote hain, second mein lagbhag 25 baar!",
     "वहां के परदे बहुत तेज खुलते बंद होते हैं, सेकंड में लगभग पच्चीस बार!"),
    ("breath", "Saans andar ho ya bahar, gurgur dono waqt chalti hai!",
     "सांस अंदर हो या बाहर, गुरगुर दोनों वक्त चलती है!"),
    ("happy", "Aksar billi shaant aur khush ho, tab gurgur karti hai!",
     "अक्सर बिल्ली शांत और खुश हो, तब गुरगुर करती है!"),
    ("vet", "Kabhi kabhi billi dar ya dard mein bhi gurgur karti hai!",
     "कभी कभी बिल्ली डर या दर्द में भी गुरगुर करती है!"),
    ("mother", "Maa billi bachchon ko doodh pilaate waqt khoob gurgur karti hai!",
     "मां बिल्ली बच्चों को दूध पिलाते वक्त खूब गुरगुर करती है!"),
    ("twist", "Kya aap jaante ho? Cheetah bhi gurgur karta hai, par sher nahi, sher dahaadta hai!",
     "क्या आप जानते हो? चीता भी गुरगुर करता है, पर शेर नहीं, शेर दहाड़ता है!"),
    ("home", "Ghar par dekho! Badon ke saath, apni paaltu billi ke paas chupchaap baithkar suno!",
     "घर पर देखो! बड़ों के साथ, अपनी पालतू बिल्ली के पास चुपचाप बैठकर सुनो!"),
    ("safe", "Anjaan billi se door raho! Billi ko na daudao, na pakdo, na dabao, aur haath dho lo!",
     "अनजान बिल्ली से दूर रहो! बिल्ली को न दौड़ाओ, न पकड़ो, न दबाओ, और हाथ धो लो!"),
    ("quiz", "Quiz time! Billi ki gurgur kahan se banti hai, gale se ya poonchh se?",
     "क्विज टाइम! बिल्ली की गुरगुर कहां से बनती है, गले से या पूंछ से?"),
    ("answer", "Bilkul sahi! Gurgur gale ke voice box se banti hai! Shaabaash!",
     "बिल्कुल सही! गुरगुर गले के वॉइस बॉक्स से बनती है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"billi", "gurgur", "raaz", "gale", "quiz", "voice", "box", "parde", "tez", "khulte", "band", "second",
             "lagbhag", "25", "saans", "andar", "bahar", "dono", "shaant", "khush", "dar", "dard", "maa", "bachchon",
             "doodh", "cheetah", "sher", "dahaadta", "ghar", "badon", "paaltu", "chupchaap", "suno", "anjaan", "door",
             "daudao", "pakdo", "dabao", "haath", "poonchh", "bilkul", "sahi", "shaabaash"}
ASSETS = {
    "tabby": ("File:Tabby cat with blue eyes-3336579.jpg", "CC0", "AdinaVoicu"),
    "ulysses": ("File:Ulysses in Profile, A Contemplative Maine Coon Mix Portrait - Flickr - dalecruse.jpg", "CC BY 4.0", "Dale Cruse"),
    "napping": ("File:Cat and Kitten Napping (51353572050).jpg", "CC BY 2.0", "Jennifer C."),
    "sleepback": ("File:Sleeping cat on her back.jpg", "CC BY 2.0", "Umberto Salvagnin"),
    "westpt": ("File:Stray mom cat gets a veterinary exam at West Point.jpg", "Public domain", "Kathy Eastwood (U.S. Army); name tags blurred"),
    "meitei07": ("File:A mother cat of Meitei domestic cat breed (Meitei house cat variety) suckling her only little newborn baby kitten 07.jpg", "CC0", "Haoreima"),
    "lounge": ("File:Lounging Cheetah (14910066777).jpg", "CC BY 2.0", "Charles Barilleaux"),
    "lionmid": ("File:Lion, Mid-Roar.jpg", "CC BY 2.0", "Justin Hall"),
    "ck9158": ("File:Cat and Kitten (9158646457).jpg", "CC BY 2.0", "Jennifer C."),
    "wall": ("File:Cat is sitting on the wall.jpg", "CC0", "Vyshnavi medicharla"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 7: 3, 10: 11}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "box": 0.15, "folds": 0.2, "breath": 0.15, "happy": 0.1, "vet": 0.1,
        "mother": 0.15, "twist": 0.2, "home": 0.1, "safe": 0.1, "quiz": 1.4, "answer": 0.15}


def music_hits(tl, kw):
    return [kw(tl, "folds", "parde"), kw(tl, "twist", "cheetah")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "gurgur"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)
    put(M.pop(), kw(tl, "tease", "gale"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "box", "gale"))
    put(M.ding(0.12), kw(tl, "box", "voice"))
    put(M.whoosh(0.12), kw(tl, "folds", "parde"))
    put(M.click(0.3), kw(tl, "folds", "khulte"))
    put(M.pop(0.12), kw(tl, "folds", "25"))
    put(M.whoosh(0.1), kw(tl, "breath", "andar"), pan=-0.3)
    put(M.whoosh(0.1), kw(tl, "breath", "bahar"), pan=0.3)
    put(M.ding(0.12), kw(tl, "breath", "dono"))
    put(M.pop(), kw(tl, "happy", "shaant"))
    put(M.pop(0.12), kw(tl, "happy", "khush"))
    put(M.pop(), kw(tl, "vet", "dar"))
    put(M.pop(0.12), kw(tl, "vet", "dard"))
    put(M.pop(), kw(tl, "mother", "maa"))
    put(M.ding(0.12), kw(tl, "mother", "khoob"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.12), kw(tl, "twist", "cheetah"))
    put(M.boom(0.16), kw(tl, "twist", "dahaadta"))
    put(M.pop(), kw(tl, "home", "ghar"))
    put(M.pop(), kw(tl, "home", "suno"))
    put(M.pop(), kw(tl, "safe", "anjaan"))
    put(M.boom(0.12), kw(tl, "safe", "daudao"))
    put(M.pop(0.12), kw(tl, "safe", "haath"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "gale"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "poonchh"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
