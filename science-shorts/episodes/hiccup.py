"""Short: "Hichki kyun aati hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- The diaphragm is a dome-shaped muscle under the lungs.
  MedlinePlus, Medical Encyclopedia, "Hiccups" (reviewed 1 Jan 2025): "the diaphragm, the muscle at the base of the
  lungs". Cleveland Clinic, "Hiccups" (updated 17 Apr 2024): the diaphragm is a "thin, dome-shaped muscle that separates
  your chest from your belly". Cleveland Clinic, "Diaphragm" (11 Jun 2021): it sits below the lungs and heart.
- When we breathe in, the diaphragm tightens, flattens and moves down, and air comes into the lungs.
  Cleveland Clinic, "Diaphragm" (above): when you inhale, the diaphragm contracts, flattens and moves downward, making
  room for the lungs to fill with air.
- A hiccup: the diaphragm suddenly pulls down by itself (a spasm), and air rushes in.
  MedlinePlus (above): "A hiccup is an unintentional movement (spasm) of the diaphragm". Cleveland Clinic, "Hiccups"
  (above): the diaphragm "pulls down suddenly between breaths, making you quickly suck in air".
- Twist: the "hic" sound comes from the throat (the vocal cords) closing suddenly.
  MedlinePlus (above): "The spasm is followed by quick closing of the vocal cords. This closing of vocal cords produces
  a distinctive sound." Cleveland Clinic (above): the glottis "suddenly closes"; "These actions make the 'hic' sound".
- Common triggers: eating too fast, eating too much, fizzy (carbonated) drinks.
  MedlinePlus, health topic "Hiccups" (updated 2 Sep 2025): eating too quickly or too much, carbonated drinks.
  Cleveland Clinic (above): "Eating too much or too fast", "Drinking carbonated beverages". NHS, "Hiccups" (reviewed
  23 Jun 2023): eating too quickly, fizzy drinks.
- Most hiccups stop by themselves within a few minutes.
  MedlinePlus (both pages above): they most often go away after a few minutes. NHS (above): hiccups usually stop on
  their own after a few minutes; see a GP if they last longer than 48 hours.
- Home activity and tips: eat slowly, take small bites; when hiccups come, sip cold water with a grown-up.
  Cleveland Clinic (above): "Sip cold water". NHS (above): sipping ice-cold water may help; avoid eating quickly.
  Safety lines: never scare someone to stop hiccups; if they go on for a long time, tell a grown-up.
- Left out: hiccup records, babies hiccuping in the womb, and cures that are not confirmed (holding the breath etc.).

PHOTOS: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS and in hiccup_credits.txt.
None of them is used in an earlier Short (the photos of sneeze, yawn and heartbeat are not reused). No children, no
choking, no hospitals, no pranks, no brands (the fizzy drink is plain carbonated water in a glass). The lungs,
diaphragm, windpipe and vocal cord pictures are labelled drawings (DIAGRAM).
"""
TITLE = "Hichki kyun aati hai?"
OUT_NAME = "hichki_kyun_aati_hai.mp4"
SLUG = "hiccup"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Hichki kyun aati hai?",
     "हिचकी क्यों आती है?"),
    ("tease", "Raaz hai ek chhupi hui maanspeshi mein! End mein quiz bhi hai!",
     "राज है एक छुपी हुई मांसपेशी में! एंड में क्विज भी है!"),
    ("dia", "Phephdon ke neeche ek gumbad jaisi maanspeshi hai, diaphragm!",
     "फेफड़ों के नीचे एक गुंबद जैसी मांसपेशी है, डायाफ्राम!"),
    ("breathe", "Saans lete waqt yeh neeche khisakti hai, aur hawa phephdon mein aati hai!",
     "सांस लेते वक्त ये नीचे खिसकती है, और हवा फेफड़ों में आती है!"),
    ("spasm", "Kabhi kabhi yeh achaanak apne aap khinch jaati hai, aur hawa jhat se andar jaati hai!",
     "कभी कभी ये अचानक अपने आप खिंच जाती है, और हवा झट से अंदर जाती है!"),
    ("twist", "Kya aap jaante ho? Hic ki aawaaz, gale ke achaanak band hone se aati hai!",
     "क्या आप जानते हो? हिक की आवाज, गले के अचानक बंद होने से आती है!"),
    ("causes", "Hichki aa sakti hai, jaldi khaane se, zyada khaane se, ya fizzy drink se!",
     "हिचकी आ सकती है, जल्दी खाने से, ज्यादा खाने से, या फिजी ड्रिंक से!"),
    ("stop", "Zyaadatar hichki kuch minute mein apne aap ruk jaati hai!",
     "ज्यादातर हिचकी कुछ मिनट में अपने आप रुक जाती है!"),
    ("home", "Ghar par dekho! Khaana dheere dheere khao, aur chhote kaur lo!",
     "घर पर देखो! खाना धीरे धीरे खाओ, और छोटे कौर लो!"),
    ("sip", "Hichki aaye, toh badon ke saath, thanda paani ghoont ghoont piyo!",
     "हिचकी आए, तो बड़ों के साथ, ठंडा पानी घूंट घूंट पियो!"),
    ("safe", "Kisi ko daraakar hichki mat rokna! Bahut der rahe, toh badon ko batao!",
     "किसी को डराकर हिचकी मत रोकना! बहुत देर रहे, तो बड़ों को बताओ!"),
    ("quiz", "Quiz time! Hichki kisse aati hai, diaphragm se, ya pet ke keede se?",
     "क्विज टाइम! हिचकी किससे आती है, डायाफ्राम से, या पेट के कीड़े से?"),
    ("answer", "Bilkul sahi, diaphragm naam ki maanspeshi se! Shaabaash!",
     "बिल्कुल सही, डायाफ्राम नाम की मांसपेशी से! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'hichki', 'raaz', 'quiz', 'maanspeshi', 'diaphragm', 'gumbad', 'neeche', 'hawa', 'achaanak', 'jhat',
             'hic', 'band', 'jaldi', 'zyada', 'fizzy', 'minute', 'ruk', 'dheere', 'chhote', 'badon', 'thanda', 'ghoont',
             'daraakar', 'mat', 'batao', 'bilkul', 'shaabaash'}
ASSETS = {
    "thali": ("File:Sumptuous thali (1861358421).jpg", "CC BY 2.0", "Upendra Kanda"),
    "thali2": ("File:Thalichapati.jpg", "CC BY 2.0", "sashafatcat"),
    "cold": ("File:Ice Water (5685106294).jpg", "CC BY 2.0", "Pink Sherbet Photography"),
    "fizz": ("File:Carbonated water from above.jpg", "CC BY 2.0", "BrunoBrunan"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 4: 3}
F5_SPEEDS = {8: 0.95}   # per-line speeds
HOLD = {'hook': 0.1, 'tease': 0.1, 'dia': 0.1, 'breathe': 0.1, 'spasm': 0.1, 'twist': 0.1, 'causes': 0.1, 'stop': 0.1, 'home': 0.1, 'sip': 0.1, 'safe': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "dia", "diaphragm"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "hichki"))
    put(M.pop(0.12), kw(tl, "hook", "aati"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.1), kw(tl, "dia", "phephdon"))
    put(M.ding(0.12), kw(tl, "dia", "diaphragm"))
    put(M.whoosh(0.1), kw(tl, "breathe", "neeche"))
    put(M.pop(0.12), kw(tl, "breathe", "hawa"))
    put(M.boom(0.14), kw(tl, "spasm", "achaanak"))
    put(M.whoosh(0.12), kw(tl, "spasm", "jhat"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.click(0.5), kw(tl, "twist", "band"))
    put(M.ding(0.12), kw(tl, "twist", "aati"))
    put(M.pop(), kw(tl, "causes", "jaldi"))
    put(M.pop(0.12), kw(tl, "causes", "zyada"))
    put(M.pop(0.12), kw(tl, "causes", "fizzy"))
    put(M.ding(0.12), kw(tl, "stop", "ruk"))
    put(M.pop(), kw(tl, "home", "dheere"))
    put(M.pop(0.12), kw(tl, "home", "chhote"))
    put(M.pop(), kw(tl, "sip", "badon"))
    put(M.ding(0.1), kw(tl, "sip", "ghoont"))
    put(M.pop(), kw(tl, "safe", "daraakar"))
    put(M.ding(0.12), kw(tl, "safe", "batao"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "diaphragm"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "pet"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
