"""Short: "Gubbara baalon se ragdo toh chipakta kyun hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- Rubbing a balloon on hair moves tiny charged particles (electrons) from the hair to the balloon; the balloon becomes
  negatively charged and the hair positively charged. UCSB Physics Circus (University of California, Santa Barbara
  physics outreach), "Balloons and Static Electricity": "when we rub the balloon against our hair, we transfer
  negative charge to the balloon in the form of electrons", so "the balloon is now negatively charged, and our hair
  is positively charged". Science Learning Hub (University of Waikato), "Static electricity and electrical charge"
  (2 April 2019): electrons move from the hair to the balloon. NSTA, "Q: What Is 'Static Electricity,' and How Can I
  See Its Effects?" (M. Bobrowsky, Science and Children, October 2018): rubbing "causes electrons to move from the
  hair to the balloon"; the hair then "has a net positive charge".
- Opposite charges pull on each other, so the balloon and the hair attract (the hair lifts towards the balloon and
  the balloon clings). UCSB Physics Circus (above): "they attract because they are oppositely charged". NSTA (above):
  "opposite electric charges will attract each other, and like charges will repel each other".
- Like charges push apart, so hairs that all carry the same charge spread away from each other and stand up.
  University of Maryland Physics Lecture Demonstrations, "J1-24 Electrostatic hair raising": the hair stands on end
  because of "the repulsion between charges of the same sign" that collect on the hair. NSTA (above).
- It works best when the air is dry, as in winter. UMBC News (University of Maryland, Baltimore County; physicists
  S. Deffner and B. Ibrahim, 9 January 2017): "Drier air is the culprit for increased static in the winter".
  NSTA (above): static effects work best when the humidity is low.
- Twist: the small zap from a door handle in winter is the same static electricity. NSTA (above): the charges
  "suddenly jumped to the metal, creating the feeling of getting shocked"; UMBC News (above): the doorknob shock is
  electrons moving.
- Home activity: with a grown-up, rub a blown-up balloon on hair and hold it near small bits of paper. NSTA (above):
  a charged object picks up bits of tissue paper. The demonstration clip shows a charged plastic strip lifting
  small light bits.
- Safety: a grown-up blows up the balloon, and pieces of a burst balloon go straight in the dustbin, away from small
  children. U.S. Consumer Product Safety Commission, "CPSC Warns Consumers of Suffocation Danger Associated with
  Children's Balloons" (Pub. 5087): do not let children under eight play with uninflated balloons without
  supervision; "Discard broken balloons at once"; collect the pieces and dispose of them out of the reach of young
  children. (Said kindly; the video never calls static electricity dangerous and never mentions sockets or wires.)
- The balloon-and-hair pictures with + and - signs, the arrows and the icons are DIAGRAMS / drawings, not photos.
  No identifiable children's faces are shown (the museum photo of a child is taken from behind).

Photos and clips: Wikimedia Commons (public domain, CC0, CC BY), each licence checked; full credits in
episodes/balloon_static_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Gubbara baalon se ragdo toh chipakta kyun hai?"
OUT_NAME = "gubbara_baalon_se_ragdo_toh_chipakta_kyun_hai.mp4"
SLUG = "balloon_static"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Gubbara baalon se ragdo toh chipakta kyun hai?",
     "गुब्बारा बालों से रगड़ो तो चिपकता क्यों है?"),
    ("tease", "Iska raaz bijli mein hai! End mein quiz bhi hai!",
     "इसका राज बिजली में है! एंड में क्विज भी है!"),
    ("rub", "Ragadne par bijli ke nanhe nanhe kan baalon se gubbaare par jaate hain!",
     "रगड़ने पर बिजली के नन्हे नन्हे कण बालों से गुब्बारे पर जाते हैं!"),
    ("charge", "Gubbaare par minus charge, baalon par plus charge!",
     "गुब्बारे पर माइनस चार्ज, बालों पर प्लस चार्ज!"),
    ("pull", "Ulte charge ek doosre ko kheenchte hain, isliye gubbara chipakta hai!",
     "उल्टे चार्ज एक दूसरे को खींचते हैं, इसलिए गुब्बारा चिपकता है!"),
    ("push", "Baal ek doosre ko dhakelte hain, kyunki sab par ek jaisa charge hai!",
     "बाल एक दूसरे को धकेलते हैं, क्योंकि सब पर एक जैसा चार्ज है!"),
    ("dry", "Sardi ki sookhi hawa mein yeh sabse achha hota hai!",
     "सर्दी की सूखी हवा में ये सबसे अच्छा होता है!"),
    ("twist", "Kya aap jaante ho? Yeh wahi bijli hai jo sardi mein darwaze ka handle chhoone par chhota sa jhatka deti hai!",
     "क्या आप जानते हो? ये वही बिजली है जो सर्दी में दरवाजे का हैंडल छूने पर छोटा सा झटका देती है!"),
    ("home", "Ghar par dekho! Badon ke saath gubbara ragadkar kaagaz ke tukdon ke paas laao!",
     "घर पर देखो! बड़ों के साथ गुब्बारा रगड़कर कागज के टुकड़ों के पास लाओ!"),
    ("safe", "Gubbara bade hi phulaayen, aur phoote tukde seedhe koodedaan mein, chhote bachchon se door!",
     "गुब्बारा बड़े ही फुलाएं, और फूटे टुकड़े सीधे कूड़ेदान में, छोटे बच्चों से दूर!"),
    ("quiz", "Quiz time! Ulte charge kya karte hain, kheenchte hain ya dhakelte hain?",
     "क्विज टाइम! उल्टे चार्ज क्या करते हैं, खींचते हैं या धकेलते हैं?"),
    ("answer", "Bilkul sahi! Ulte charge kheenchte hain! Shaabaash!",
     "बिल्कुल सही! उल्टे चार्ज खींचते हैं! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"gubbara", "baalon", "ragdo", "chipakta", "raaz", "bijli", "quiz", "nanhe", "kan", "gubbaare",
             "minus", "plus", "charge", "ulte", "kheenchte", "baal", "dhakelte", "jaisa", "sardi", "sookhi",
             "hawa", "handle", "jhatka", "badon", "kaagaz", "tukdon", "bade", "phoote", "tukde", "koodedaan",
             "door", "bilkul", "sahi", "shaabaash"}
ASSETS = {
    "b_toy": ("File:Toy Balloon (10522129846).jpg", "CC BY 2.0", "John Hoey"),
    "b_cat": ("File:Cat and styrofoam – electrostatic charge (235112299).jpg", "CC BY 2.0", "Sean McGrath"),
    "b_doe": ("File:U.S. Department of Energy - Science - 271 031 001 (23897761873).jpg", "Public domain", "U.S. Department of Energy"),
    "b_knob2": ("File:Antique door handle in Quebec City.jpg", "CC0", "Wilfredo Rodríguez"),
}
CLIPS = {
    "Efektu triboelektrikoa.webm": ("CC BY 3.0", "Euskal Wikilarien Kultur Elkartea"),
    "Static electricity demonstration.webm": ("CC BY 4.0", "Phi6guy"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {2: 11, 9: 3, 11: 11}   # per-line seeds, chosen by speech-recognition checks (small + medium)
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "rub": 0.15, "charge": 0.15, "pull": 0.2, "push": 0.2, "dry": 0.1,
        "twist": 0.2, "home": 0.15, "safe": 0.15, "quiz": 1.4, "answer": 0.2}


def music_hits(tl, kw):
    return [kw(tl, "pull", "kheenchte"), kw(tl, "twist", "jhatka")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "chipakta"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)
    put(M.pop(), kw(tl, "tease", "bijli"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.12), kw(tl, "rub", "ragadne"))
    put(M.pop(), kw(tl, "rub", "kan"))
    put(M.whoosh(0.1), kw(tl, "rub", "gubbaare"))
    put(M.pop(), kw(tl, "charge", "minus"))
    put(M.pop(0.12), kw(tl, "charge", "plus"))
    put(M.whoosh(0.12), kw(tl, "pull", "ulte"))
    put(M.ding(0.12), kw(tl, "pull", "kheenchte"))
    put(M.pop(), kw(tl, "pull", "chipakta"))
    put(M.whoosh(0.12), kw(tl, "push", "dhakelte"))
    put(M.ding(0.12), kw(tl, "push", "jaisa"))
    put(M.pop(), kw(tl, "dry", "sookhi"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.12), kw(tl, "twist", "handle"))
    put(M.boom(0.16), kw(tl, "twist", "jhatka"))
    put(M.pop(), kw(tl, "home", "ghar"))
    put(M.pop(), kw(tl, "home", "kaagaz"))
    put(M.pop(), kw(tl, "safe", "bade"))
    put(M.whoosh(0.1), kw(tl, "safe", "koodedaan"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(2):
        put(M.pop(0.12), kw(tl, "quiz", "kheenchte") + 0.1 + i * 0.6, pan=-0.3 + 0.6 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
