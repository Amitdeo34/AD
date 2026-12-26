"""Short: "Billi ki moonchh kis kaam aati hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- Whiskers are special hairs: thicker and stiffer (coarser) than the cat's ordinary fur, with roots set much deeper in
  the skin. VCA Animal Hospitals, "Why Do Cats Have Whiskers?" (veterinarians C. Barnes, A. Dagner, T. Hunter,
  L. Buzhardt; updated 30 January 2026): whiskers are "coarser and thicker than regular hair and have roots that are
  three times deeper". Cats Protection (UK cat welfare charity), "Why do cats have whiskers?" (18 April 2024):
  whiskers are more deeply embedded than other hairs.
- The root (follicle) is packed with nerves, so a tiny touch or a little movement of the whisker is felt.
  VCA, "Why Do Cats Have Whiskers?": the follicles are "packed with blood vessels and nerves"; when a whisker is
  brushed it vibrates and stimulates the nerves in the follicle. VCA, "What are the functions of dog and cat
  whiskers?": the vibration sparks the nerves in the hair follicle.
- Whiskers help a cat move about in dim light without bumping into things, and help it judge whether it can get
  through a narrow space. VCA (above): whiskers help "prevent them from bumping into walls in the dark" and help them
  "determine if they can fit through" a space; VCA, "What are the functions...": especially in low light, and to gauge
  tight spaces. Cats Protection (above): they help cats navigate at night. (The video does NOT say that whiskers are
  exactly as wide as the cat's body.)
- Twist: whiskers can feel even a slight movement of the air. VCA (above): whiskers "detect subtle changes in air
  currents"; Cats Protection (above): whiskers detect vibrations in the air.
- Where whiskers grow: on the cheeks (muzzle), above the eyes, and on the back of the front legs. Cats Protection
  (above): "many cats also have whiskers above their eyes, jawline and on the back of their front legs"; VCA (above):
  above the eyes, on the chin, on the forelegs, near the ears and above the upper lip.
- When something touches the whiskers above the eye, the cat blinks, which protects the eye. VCA (above): dust on a
  whisker above the eye makes the cat blink, which "protects the eye"; VCA, "What are the functions...": whiskers
  "trigger reflexive actions, like blinking, to protect pets' eyes".
- Whiskers fall out by themselves and grow back; never cut, trim or pull them. Cats Protection (above): it is normal
  for one or two to fall out; they "grow back as long as the follicle ... isn't damaged"; "never trim, pluck or cut"
  and "never pull" a cat's whiskers. VCA (above): avoid cutting the whiskers.
- Home activity: with a grown-up, look closely at a pet cat's whiskers without touching them.
- The whisker-root cross-section (skin, deep root, nerves), the coloured dots marking where whiskers grow, the air
  lines and the scissors icon are DIAGRAMS / drawings, not photos. No hunting is shown.

Photos and clips: Wikimedia Commons (public domain, CC0, CC BY 2.0 / 3.0 / 4.0), each licence checked; full credits in
episodes/cat_whiskers_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Billi ki moonchh kis kaam aati hai?"
OUT_NAME = "billi_ki_moonchh_kis_kaam_aati_hai.mp4"
SLUG = "cat_whiskers"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Billi ki moonchh kis kaam aati hai?",
     "बिल्ली की मूंछ किस काम आती है?"),
    ("tease", "Iska jawaab chhoone mein chhupa hai! End mein quiz bhi hai!",
     "इसका जवाब छूने में छुपा है! एंड में क्विज भी है!"),
    ("thick", "Billi ki moonchh aam baalon se moti aur sakht hoti hai!",
     "बिल्ली की मूंछ आम बालों से मोटी और सख्त होती है!"),
    ("root", "Iski gehri jad mein dher saari nasein hoti hain, zara si chhuan bhi pata chalti hai!",
     "इसकी गहरी जड़ में ढेर सारी नसें होती हैं, जरा सी छुअन भी पता चलती है!"),
    ("dark", "Andhere mein bhi billi bina takraaye chal leti hai!",
     "अंधेरे में भी बिल्ली बिना टकराए चल लेती है!"),
    ("gap", "Patli jagah mein ghus paayegi ya nahi, yeh bhi moonchh bataati hai!",
     "पतली जगह में घुस पाएगी या नहीं, ये भी मूंछ बताती है!"),
    ("twist", "Kya aap jaante ho? Billi ki moonchh hawa ki halki si halchal bhi mehsoos kar leti hai!",
     "क्या आप जानते हो? बिल्ली की मूंछ हवा की हल्की सी हलचल भी महसूस कर लेती है!"),
    ("spots", "Moonchh aankhon ke upar, aur agle pairon ke peeche bhi hoti hai!",
     "मूंछ आंखों के ऊपर, और अगले पैरों के पीछे भी होती है!"),
    ("blink", "Aankh ke upar ki moonchh chhoo jaaye, toh billi palak jhapka kar aankh bacha leti hai!",
     "आंख के ऊपर की मूंछ छू जाए, तो बिल्ली पलक झपकाकर आंख बचा लेती है!"),
    ("care", "Moonchh apne aap gir kar phir ugti hai, par ise kabhi kaatna ya kheenchna nahi!",
     "मूंछ अपने आप गिरकर फिर उगती है, पर इसे कभी काटना या खींचना नहीं!"),
    ("home", "Ghar par dekho! Badon ke saath paaltu billi ki moonchh dekho, bina chhuye!",
     "घर पर देखो! बड़ों के साथ पालतू बिल्ली की मूंछ देखो, बिना छुए!"),
    ("quiz", "Quiz time! Billi ki moonchh kis kaam aati hai?",
     "क्विज टाइम! बिल्ली की मूंछ किस काम आती है?"),
    ("answer", "Bilkul sahi! Moonchh mehsoos karne ke kaam aati hai! Shaabaash!",
     "बिल्कुल सही! मूंछ महसूस करने के काम आती है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"billi", "moonchh", "kaam", "jawaab", "chhoone", "quiz", "aam", "baalon", "moti", "sakht", "gehri",
             "jad", "nasein", "zara", "chhuan", "andhere", "bina", "takraaye", "patli", "jagah", "ghus", "nahi",
             "hawa", "halchal", "mehsoos", "aankhon", "upar", "agle", "pairon", "peeche", "aankh", "palak", "jhapka",
             "bacha", "gir", "ugti", "kaatna", "kheenchna", "badon", "paaltu", "chhuye", "bilkul", "sahi",
             "shaabaash"}
ASSETS = {
    "q_tabby": ("File:Brown tabby cat portrait close up 01.jpg", "CC BY 4.0", "Catzyofficial"),
    "q_blackw": ("File:Black cat with white whiskers.jpg", "CC BY 4.0", "SWT666"),
    "q_ginger2": ("File:Cat whiskers closeup.jpg", "CC BY 3.0", "Sleddog116"),
    "q_pd2": ("File:Cat public domain dedication image 0002.jpg", "Public domain", "Dlls"),
    "q_pd11": ("File:Cat public domain dedication image 0011.jpg", "Public domain", "Dlls"),
    "q_pd10": ("File:Cat public domain dedication image 0010.jpg", "Public domain", "Dlls"),
    "q_blackeye2": ("File:Cats eyes furry whiskers black.jpg", "Public domain", "Jon Sullivan"),
    "q_worli": ("File:Beautiful Worli Fishmarket cat.jpg", "CC0", "Rudolph.A.furtado"),
    "q_mayodia": ("File:Mayodia Cat (30663586238).jpg", "CC BY 2.0", "Mike Prince"),
}
CLIPS = {
    "Katze isst Katzengras 20250531 C1387.webm": ("CC BY 4.0", "PantheraLeo1359531"),
    "2022-10-18 LJUBLJANA Doma CARNIVORA Felis catus DOMAČA MAČKA 2.webm": ("CC BY 3.0", "NaIzletuSi ™"),
    "2022-10-18 LJUBLJANA Doma CARNIVORA Felis catus DOMAČA MAČKA 4.webm": ("CC BY 3.0", "NaIzletuSi ™"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 10: 11, 12: 3}   # per-line seeds, chosen by speech-recognition checks (small + medium)
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "thick": 0.25, "root": 0.3, "dark": 0.25, "gap": 0.3, "twist": 0.3,
        "spots": 0.3, "blink": 0.3, "care": 0.3, "home": 0.25, "quiz": 1.4, "answer": 0.25}


def music_hits(tl, kw):
    return [kw(tl, "root", "nasein"), kw(tl, "twist", "hawa")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "kaam"))
    put(M.whoosh(0.12), kw(tl, "tease", "jawaab") - 0.3)
    put(M.pop(), kw(tl, "tease", "chhoone"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.12), kw(tl, "thick", "billi"))
    put(M.pop(), kw(tl, "thick", "moti"))
    put(M.pop(0.12), kw(tl, "thick", "sakht"))
    put(M.whoosh(0.1), kw(tl, "root", "gehri"))
    put(M.ding(0.12), kw(tl, "root", "nasein"))
    put(M.pop(), kw(tl, "root", "chhuan"))
    put(M.whoosh(0.12), kw(tl, "dark", "andhere"))
    put(M.ding(0.12), kw(tl, "dark", "takraaye"))
    put(M.pop(), kw(tl, "gap", "patli"))
    put(M.pop(0.12), kw(tl, "gap", "ghus"))
    put(M.ding(0.12), kw(tl, "gap", "bataati"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.14), kw(tl, "twist", "hawa"))
    put(M.ding(0.14), kw(tl, "twist", "mehsoos"))
    put(M.pop(), kw(tl, "spots", "aankhon"))
    put(M.pop(), kw(tl, "spots", "pairon"))
    put(M.pop(), kw(tl, "blink", "aankh"))
    put(M.whoosh(0.1), kw(tl, "blink", "palak"))
    put(M.ding(0.12), kw(tl, "blink", "bacha"))
    put(M.pop(), kw(tl, "care", "gir"))
    put(M.pop(), kw(tl, "care", "ugti"))
    put(M.boom(0.14), kw(tl, "care", "nahi"))
    put(M.pop(), kw(tl, "home", "ghar"))
    put(M.pop(), kw(tl, "home", "bina"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(2):
        put(M.pop(0.12), kw(tl, "quiz", "kaam") + 0.2 + i * 0.2, pan=-0.3 + 0.6 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
