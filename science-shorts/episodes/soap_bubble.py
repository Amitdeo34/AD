"""Short: "Bulbule hamesha gol kyun hote hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - "A bubble is a thin film of soapy water filled with air" (NIH, National Institute of Environmental Health
    Sciences, NIEHS Kids, "Blow the Biggest Bubbles")
  - the skin pulls itself tight: "This 'stretchy skin' effect is called surface tension" (Exploratorium, Ron
    Hipschman, "Bubbles: Sticky Water"); the bubble's tension "tries to shrink the bubble into a shape with the
    smallest possible surface area. That shape happens to be a sphere" (Exploratorium, "The Shape of Bubbles");
    "The geometric form with the least surface area for any given volume is always a sphere"; "Bubbles are round
    when they float free through air" (Exploratorium, Exploratopia, "Why are bubbles round?")
  - twist: "no matter what your wand looks like, a bubble will always take on the shape of a sphere. The sphere
    shape minimizes the surface area of the bubble" (NIEHS Kids, same page) -> "chaukor chhalle se bhi bulbula
    gol hi banta hai"
  - colours: light "reflects off both the front (outside) and rear (inside) surfaces of the bubble"; the two
    reflections interfere and the film's thickness decides the colour (Exploratorium, "Bubble Colors")
  - popping: "The water in bubbles evaporates quickly, which makes them more fragile" (NIEHS Kids); a bubble can pop
    "without touching anything because the water in it gradually evaporates, making the film weaker"; materials
    that absorb water, such as paper, pop bubbles because they "quickly soaked up the water in the bubble", while a
    wet surface keeps the bubble from touching the solid (Science Buddies, Ben Finio, "Can You Catch a Bubble?",
    Scientific American, 2018) -> "khaal ka paani sookh jaaye, ya koi sookhi cheez chhoo le"
  - ghar par karke dekho: bubble solution of water and a little dishwashing soap (Exploratorium; NIEHS Kids);
    "This activity is best done outside" (NIEHS Kids) -> with a grown-up, soap water and a bent-wire wand; keep
    soap away from the eyes and mouth; outside or over a sink
  - left out: numbers (film thickness), glycerin recipes

Photos and clips (Wikimedia Commons, licences checked through the Commons API; see soap_bubble_credits.txt):
floating soap bubbles, rainbow colours on a bubble film, a bubble wand. No identifiable children's faces.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Bulbule hamesha gol kyun hote hain?"
OUT_NAME = "bulbule_hamesha_gol_kyun_hote_hain.mp4"
SLUG = "soap_bubble"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Bulbule hamesha gol kyun hote hain?",
     "बुलबुले हमेशा गोल क्यों होते हैं?"),
    ("tease", "Jawaab bulbule ki patli khaal mein hai! End mein quiz bhi hai!",
     "जवाब बुलबुले की पतली खाल में है! एंड में क्विज भी है!"),
    ("skin", "Bulbula saabun waale paani ki patli khaal hai, andar hawa bhari hai!",
     "बुलबुला साबुन वाले पानी की पतली खाल है, अंदर हवा भरी है!"),
    ("tight", "Ye khaal khud ko kas kar kheenchti hai, ise surface tension kehte hain!",
     "ये खाल खुद को कसकर खींचती है, इसे सरफेस टेंशन कहते हैं!"),
    ("ball", "Sabse chhoti khaal waali shakal hai gol, isliye bulbula gol banta hai!",
     "सबसे छोटी खाल वाली शकल है गोल, इसलिए बुलबुला गोल बनता है!"),
    ("twist", "Kya aap jaante ho? Chaukor chhalle se bhi bulbula gol hi banta hai!",
     "क्या आप जानते हो? चौकोर छल्ले से भी बुलबुला गोल ही बनता है!"),
    ("colour", "Bulbule ke rang, patli khaal ke andar aur bahar se lautti roshni se aate hain!",
     "बुलबुले के रंग, पतली खाल के अंदर और बाहर से लौटती रोशनी से आते हैं!"),
    ("pop", "Khaal ka paani sookh jaaye, ya koi sookhi cheez chhoo le, to bulbula phoot jaata hai!",
     "खाल का पानी सूख जाए, या कोई सूखी चीज छू ले, तो बुलबुला फूट जाता है!"),
    ("home", "Ghar par karke dekho! Kisi bade ke saath, saabun ke paani aur taar ke chhalle se bulbule banao!",
     "घर पर करके देखो! किसी बड़े के साथ, साबुन के पानी और तार के छल्ले से बुलबुले बनाओ!"),
    ("safe", "Saabun aankh aur munh se door rakho, bahar ya sink ke upar khelo!",
     "साबुन आंख और मुंह से दूर रखो, बाहर या सिंक के ऊपर खेलो!"),
    ("quiz", "Quiz time! Bulbule mein rang kahaan se aate hain?",
     "क्विज टाइम! बुलबुले में रंग कहां से आते हैं?"),
    ("answer", "Roshni se! Patli khaal se lautti roshni!",
     "रोशनी से! पतली खाल से लौटती रोशनी!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"bulbule", "bulbula", "hamesha", "gol", "kyun", "patli", "khaal", "quiz", "saabun", "paani", "hawa",
             "kas", "kheenchti", "surface", "tension", "chhoti", "shakal", "chaukor", "chhalle", "rang", "andar",
             "bahar", "lautti", "roshni", "sookh", "sookhi", "phoot", "bade", "taar", "aankh", "munh", "door",
             "sink", "chhoo"}
ASSETS = {
    "big": ("File:Colorful Bubble.jpg", "CC BY 2.0", "Tobias Brixen"),
    "trees": ("File:Bubble against trees and sky.JPG", "CC BY 3.0", "Al2"),
    "grass": ("File:Soap bubble reflection (Unsplash).jpg", "CC0", "Sebastian Pichler"),
    "sun": ("File:Soap bubble floating in the air. (50295587587).jpg", "CC BY 2.0", "Nenad Stojkovic"),
    "many": ("File:Soap bubbles in front of Acer 01.jpg", "CC0", "Leonhard Lenz"),
    "rainbow": ("File:Rainbow Bubbles -1 (4454715628).jpg", "CC BY 2.0", "Domenico Salvagnin"),
}
CLIPS = {
    "Soap bubbles being formed by a bubble wand - slow motion - 2022 July 28.webm": ("CC BY 4.0", "Nesnad"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {8: 3}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {11: 0.9}                        # per-line speeds
HOLD = {"hook": 0.3, "skin": 0.3, "tight": 0.3, "ball": 0.4, "twist": 0.4, "colour": 0.3, "pop": 0.3,
        "home": 0.2, "safe": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "tease", "patli"), kw(tl, "twist", "gol")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "gol"))
    put(M.boom(0.18), kw(tl, "hook", "kyun"))                        # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "patli") - 0.3)              # reveal
    put(M.scan(0.5, 0.05), kw(tl, "tease", "khaal"))                 # ring on the skin
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "skin", "saabun"))
    put(M.scan(0.6, 0.05), kw(tl, "skin", "patli"))                  # ring drawn round the bubble
    put(M.pop(0.14), kw(tl, "skin", "hawa"))
    put(M.whoosh(0.12), kw(tl, "tight", "kas"))                      # arrows squeeze in
    put(M.ding(0.12), kw(tl, "tight", "surface"))
    put(M.pop(), 0.1 + tl["scenes"]["ball"]["t0"], pan=-0.3)
    put(M.pop(), 0.3 + tl["scenes"]["ball"]["t0"])
    put(M.pop(), 0.5 + tl["scenes"]["ball"]["t0"], pan=0.3)
    put(M.whoosh(0.1), kw(tl, "ball", "chhoti"))                     # skin bars grow
    put(M.boom(0.2), kw(tl, "ball", "gol"))                          # GOL stamp
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "chaukor"))
    put(M.boom(0.2), kw(tl, "twist", "gol"))                         # PHIR BHI GOL stamp
    put(M.pop(), kw(tl, "colour", "rang"))
    put(M.whoosh(0.1), kw(tl, "colour", "andar"))                    # light ray in
    put(M.whoosh(0.1), kw(tl, "colour", "bahar"))
    put(M.ding(0.12), kw(tl, "colour", "roshni"))
    put(M.pop(), kw(tl, "pop", "sookh"), pan=-0.3)
    put(M.pop(), kw(tl, "pop", "sookhi"), pan=0.3)
    put(M.boom(0.22), kw(tl, "pop", "phoot"))                        # POP
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.pop(), kw(tl, "home", "saabun"))
    put(M.ding(0.12), kw(tl, "home", "taar"))
    put(M.pop(), kw(tl, "safe", "aankh"))
    put(M.boom(0.12), kw(tl, "safe", "door"))
    put(M.ding(0.12), kw(tl, "safe", "bahar"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "aate"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "aate") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on the wrong card
    put(M.whoosh(0.12), kw(tl, "answer", "patli"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
