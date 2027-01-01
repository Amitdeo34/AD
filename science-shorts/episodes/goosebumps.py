"""Short: "Rongte khade kyun hote hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - a tiny muscle at each hair: each hair connects to "a tiny, little smooth muscle called an arrector pili";
    "When we get cold, sometimes that little muscle contracts, or pulls on the hair follicle" (Ask Dr. Universe,
    Washington State University, "Why do we get goosebumps?", with WSU assistant professor Ryan Driskell);
    the cold sets off sympathetic nerves and "the muscle reacts by contracting and causing the hair to stand on
    end" (Harvard Department of Stem Cell and Regenerative Biology news, "The real reason behind goosebumps",
    20 July 2020, on Shwartz Y et al. (2020), "Cell types promoting goosebumps form a niche to regulate hair
    follicle stem cells", Cell, doi 10.1016/j.cell.2020.06.031, lab of Ya-Chieh Hsu)
    -> "har baal ki jadd mein ek nanhi maanspeshi sikud jaati hai", the hair stands up and the skin bumps
  - animals with fur: raised, angled hairs "help trap the air close to the body, which can help you to warm up";
    a puffed-up cat looks "bigger and stronger" (Ask Dr. Universe, WSU); "Goosebumps might protect animals with
    thick fur from the cold" (Harvard HSCRB news)
  - people: "we humans don't seem to benefit from the reaction much" (Harvard HSCRB news) -> "hamare baal bahut
    kam hain, isliye hamein isse zyaada garmi nahi milti"; goosebumps "may be a kind of leftover reflex from the
    days when your more hairy ancestors" had that response (Ask Dr. Universe, WSU) -> "ye shaayad ... nishaani hai"
  - strong feelings: hairs can stand on end "when you sense some kind of danger" (Ask Dr. Universe, WSU);
    unexpected moments in music give chills and goosebumps, "Research suggests that these chills occur when music
    breaks our expectations" (Radboud University, Donders Institute, "Why do we get goosebumps when we listen to
    music?") -> twist "pasandida gaana sunkar bhi rongte khade ho sakte hain", no percentages
  - ghar par dekho: next time you feel cold, look closely at the small hairs on your arm (safe)
  - left out: porcupine quills (no room), adrenaline, hair-growth stem cell details

Photos (Wikimedia Commons, licences checked through the Commons API; see goosebumps_credits.txt): an adult's
forearm with goose bumps and raised hairs (an arm only, no face), a fluffy cat in snow, a long-haired cat with its
fur puffed up and back arched (mouth closed), a chimpanzee, a pair of headphones. The skin, hair root and tiny
muscle are a clean drawn diagram (no microscope photos). Nothing scary, nothing gross.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Rongte khade kyun hote hain?"
OUT_NAME = "rongte_khade_kyun_hote_hain.mp4"
SLUG = "goosebumps"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Rongte khade kyun hote hain?",
     "रोंगटे खड़े क्यों होते हैं?"),
    ("tease", "Raaz hamari khaal mein chhupa hai! End mein quiz bhi hai!",
     "राज हमारी खाल में छुपा है! एंड में क्विज भी है!"),
    ("muscle", "Thand lagte hi, har baal ki jadd mein nanhi maanspeshi sikudti hai!",
     "ठंड लगते ही, हर बाल की जड़ में नन्ही मांसपेशी सिकुड़ती है!"),
    ("bump", "Baal khada ho jaata hai, aur khaal par daana ubhar aata hai!",
     "बाल खड़ा हो जाता है, और खाल पर दाना उभर आता है!"),
    ("fur", "Ghane baalon waale jaanwaron mein, khade baal garam hawa rok lete hain!",
     "घने बालों वाले जानवरों में, खड़े बाल गरम हवा रोक लेते हैं!"),
    ("big", "Darr lagne par billi baal khade karke badi dikhti hai!",
     "डर लगने पर बिल्ली बाल खड़े करके बड़ी दिखती है!"),
    ("us", "Hamare baal bahut kam hain, isliye hamein isse zyaada garmi nahi milti!",
     "हमारे बाल बहुत कम हैं, इसलिए हमें इससे ज्यादा गर्मी नहीं मिलती!"),
    ("ancestor", "Ye shaayad baalon waale purvajon ki nishaani hai!",
     "ये शायद बालों वाले पूर्वजों की निशानी है!"),
    ("feel", "Achanak surprise mein bhi rongte khade ho jaate hain!",
     "अचानक सरप्राइज में भी रोंगटे खड़े हो जाते हैं!"),
    ("twist", "Kya aap jaante ho? Pasandida gaana sunkar bhi rongte khade ho sakte hain!",
     "क्या आप जानते हो? पसंदीदा गाना सुनकर भी रोंगटे खड़े हो सकते हैं!"),
    ("home", "Ghar par dekho! Thand lage, to baanh ke chhote baal dhyaan se dekho!",
     "घर पर देखो! ठंड लगे, तो बांह के छोटे बाल ध्यान से देखो!"),
    ("quiz", "Quiz time! Rongte khade kaun karta hai?",
     "क्विज टाइम! रोंगटे खड़े कौन करता है?"),
    ("answer", "Baal ki jadd ki nanhi maanspeshi!",
     "बाल की जड़ की नन्ही मांसपेशी!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"raaz", "ghane", "shaayad", "rongte", "khade", "kyun", "khaal", "quiz", "thand", "baal", "jadd", "nanhi", "maanspeshi", "sikud",
             "khada", "daana", "ubhar", "billi", "garam", "hawa", "darr", "badi", "kam", "garmi", "nahi",
             "purvajon", "nishaani", "achanak", "surprise", "gaana", "pasandida", "baanh", "chhote"}
ASSETS = {
    "arm": ("File:Goose bumps.jpg", "CC BY 2.0", "EverJean"),
    "fluffy": ("File:Le chat des neiges (51858575885).jpg", "CC BY 2.0", "Bernard Fidel"),
    "arched": ("File:Don't bother me - Flickr - Stiller Beobachter (1).jpg", "CC BY 2.0", "Stiller Beobachter"),
    "chimp": ("File:Chimpanzee (13968481823).jpg", "CC BY 2.0", "Chi King"),
    "phones": ("File:Black brown headphones wired.jpg", "CC BY 4.0", "Marcus-richardson"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 2: 11, 5: 3}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"hook": 0.3, "muscle": 0.3, "bump": 0.4, "fur": 0.3, "big": 0.3, "us": 0.3, "ancestor": 0.3, "feel": 0.3,
        "twist": 0.4, "home": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "muscle", "sikudti"), kw(tl, "twist", "gaana")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "khade"))                        # sparkles on the hairs
    put(M.boom(0.18), kw(tl, "hook", "kyun"))                        # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "khaal") - 0.3)              # the "?" card pulls out
    put(M.pop(), kw(tl, "tease", "khaal"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(0.14), 0.05 + tl["scenes"]["muscle"]["t0"])            # the diagram pops in
    put(M.whoosh(0.1), kw(tl, "muscle", "thand"))                    # snow
    put(M.pop(), kw(tl, "muscle", "baal"), pan=0.3)
    put(M.pop(), kw(tl, "muscle", "jadd"), pan=-0.3)
    put(M.ding(0.12), kw(tl, "muscle", "maanspeshi"))
    put(M.scan(0.6, 0.05), kw(tl, "muscle", "sikudti"))              # the muscle pulls
    put(M.whoosh(0.1), kw(tl, "bump", "khada"))                      # the hair stands up
    put(M.pop(), kw(tl, "bump", "daana"))
    put(M.whoosh(0.12), kw(tl, "bump", "ubhar") + 0.2)               # the real photo
    put(M.pop(), kw(tl, "fur", "ghane"), pan=-0.3)
    put(M.ding(0.12), kw(tl, "fur", "garam"), pan=0.3)
    put(M.pop(), kw(tl, "fur", "rok"))
    put(M.pop(), kw(tl, "big", "khade"), pan=-0.3)
    put(M.boom(0.15), kw(tl, "big", "badi"))
    put(M.pop(), kw(tl, "us", "hamare"), pan=-0.3)
    put(M.pop(), kw(tl, "us", "kam"), pan=0.3)
    put(M.boom(0.12), kw(tl, "us", "garmi"))                         # cross
    put(M.scan(0.5, 0.05), kw(tl, "ancestor", "purvajon"))           # rings on the fur
    put(M.ding(0.12), kw(tl, "ancestor", "nishaani"))
    put(M.boom(0.15), kw(tl, "feel", "surprise"))                    # the burst
    put(M.ding(0.12), kw(tl, "feel", "rongte"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "pasandida"))                # the headphones card
    put(M.ding(0.14), kw(tl, "twist", "rongte"))
    put(M.pop(), kw(tl, "home", "thand"), pan=-0.3)
    put(M.pop(), kw(tl, "home", "baanh"), pan=0.3)
    put(M.ding(0.12), kw(tl, "home", "dhyaan"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "kaun"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "kaun") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on HADDI?
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
