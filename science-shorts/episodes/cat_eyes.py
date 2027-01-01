"""Short: "Billi ki aankhen andhere mein kyun chamakti hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - a mirror-like layer behind the retina: "Light enters the eye, passes through the retina, and strikes a
    mirrorlike membrane called the tapetum"; animals with it "use the available light twice, once on the way in
    and again on the way out" (Texas Parks and Wildlife, Young Naturalist, "Eyeshine"); the tapetum lucidum gives
    the light-sensitive cells of the retina a second chance to be stimulated, which improves vision in dim light,
    and causes eye-shine (Ollivier FJ, Samuelson DA, Brooks DE et al. (2004), "Comparative morphology of the
    tapetum lucidum (among selected species)", Veterinary Ophthalmology 7(1): 11-22, University of Florida College
    of Veterinary Medicine; NIH National Library of Medicine, PubMed 14738502)
  - not in total darkness: cats see much better than people "in dim light (not complete darkness)" (Paul Miller,
    University of Wisconsin-Madison School of Veterinary Medicine, quoted in the pet health article "How Do Cats See the World?");
    eyes with eyeshine "actually do not glow - they reflect available light" (Texas Parks and Wildlife)
    -> twist "billi ki aankhen khud roshni nahi banaati, sirf roshni lautaati hain"; quiz answer "thodi roshni
    to chahiye"
  - other animals: pet dogs and cats and the deer family have eyeshine (Texas Parks and Wildlife); a tapetum is
    found in carnivores and in the cow, sheep, goat and horse (Ollivier et al. 2004) -> "kutte, gaay aur hiran"
  - people: "We have dark-colored cells behind our retinas, which absorb light rather than reflect it" (Texas Parks
    and Wildlife); primates have no tapetum (Ollivier et al. 2004); red eye in flash photos is light reflected from
    the choroid's red blood vessels at the back of the eye (Indiana University, A Moment of Science, "Why Red Eye?")
    -> said only as "insaanon ki aankhon mein ye parat nahi hoti"; red eye is left out to keep the Short short
  - ghar par dekho: eyeshine is seen "usually directly behind the light" (Texas Parks and Wildlife) -> at night,
    with a grown-up, look for shining eyes from far away; never shine a torch into an animal's eyes up close
  - slit pupil shown in a close-up photo (cats have vertical pupils: same article, Paul Miller), not said

Photos (Wikimedia Commons, licences checked through the Commons API; see cat_eyes_credits.txt): cats whose eyes
shine in a camera flash or at night, a cat's eye close-up with a slit pupil, a dog in a dark doorway, cattle at dusk
and a trail-camera deer with shining eyes, a close-up of an adult human eye (no face). The eye and its mirror layer
are a clean drawn diagram with a light ray going in and bouncing back. Nothing scary.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Billi ki aankhen andhere mein kyun chamakti hain?"
OUT_NAME = "billi_ki_aankhen_kyun_chamakti_hain.mp4"
SLUG = "cat_eyes"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Billi ki aankhen andhere mein kyun chamakti hain?",
     "बिल्ली की आंखें अंधेरे में क्यों चमकती हैं?"),
    ("tease", "Jawaab ek chhupe sheeshe mein hai! End mein quiz bhi hai!",
     "जवाब एक छुपे शीशे में है! एंड में क्विज भी है!"),
    ("layer", "Aankh ke peeche ek sheeshe jaisi parat hoti hai, tapetum lucidum!",
     "आंख के पीछे एक शीशे जैसी परत होती है, टैपीटम लूसिडम!"),
    ("bounce", "Roshni andar aati hai, aur ye parat use waapas lauta deti hai!",
     "रोशनी अंदर आती है, और ये परत उसे वापस लौटा देती है!"),
    ("chance", "Aankh ko doosra mauka milta hai, kam roshni mein bhi dikhta hai!",
     "आंख को दूसरा मौका मिलता है, कम रोशनी में भी दिखता है!"),
    ("twist", "Kya aap jaante ho? Billi ki aankhen khud roshni nahi banaati, sirf roshni lautaati hain!",
     "क्या आप जानते हो? बिल्ली की आंखें खुद रोशनी नहीं बनातीं, सिर्फ रोशनी लौटाती हैं!"),
    ("others", "Kutte, gaay aur hiran ki aankhen bhi aise hi chamakti hain!",
     "कुत्ते, गाय और हिरन की आंखें भी ऐसे ही चमकती हैं!"),
    ("human", "Insaanon ki aankhon mein ye parat nahi hoti!",
     "इंसानों की आंखों में ये परत नहीं होती!"),
    ("home", "Ghar par dekho! Raat mein kisi bade ke saath, door se chamakti aankhen dhoondho!",
     "घर पर देखो! रात में किसी बड़े के साथ, दूर से चमकती आंखें ढूंढो!"),
    ("safe", "Paas se kabhi kisi jaanwar ki aankhon par torch mat chamkao!",
     "पास से कभी किसी जानवर की आंखों पर टॉर्च मत चमकाओ!"),
    ("quiz", "Quiz time! Kya billi poore andhere mein dekh sakti hai?",
     "क्विज टाइम! क्या बिल्ली पूरे अंधेरे में देख सकती है?"),
    ("answer", "Bilkul nahi! Thodi roshni to chahiye!",
     "बिल्कुल नहीं! थोड़ी रोशनी तो चाहिए!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"billi", "aankhen", "andhere", "kyun", "chamakti", "sheeshe", "quiz", "parat", "tapetum", "lucidum",
             "roshni", "waapas", "lauta", "doosra", "mauka", "kam", "khud", "insaanon", "jaanwar", "dhoondho", "chahiye", "nahi", "lautaati", "kutte", "gaay",
             "hiran", "raat", "bade", "door", "torch", "paas", "bilkul"}
ASSETS = {
    "glow": ("File:Israel Batch 3 (143).JPG", "Public domain", "Mattes"),
    "eye": ("File:Cat's Eye.jpg", "CC0", "Drakonfly"),
    "dark": ("File:Tapetum lucidum effect of a cat in Israel.jpg", "Public domain", "Mattes"),
    "retro": ("File:Retroreflexion bei Katzenaugen.JPG", "Public domain", "Mattes"),
    "dog": ("File:Dog Peeper (2404536896).jpg", "CC BY 2.0", "Rennett Stowe"),
    "cows": ("File:Cattle on the road at sunset in Brazil.jpg", "CC BY 2.0", "DANIEL JULIE"),
    "deer": ("File:White-tailed deer (Odocoileus virginianus) (b68a433d-67aa-4c7a-afa5-cdf1b81e77f1).JPG",
             "Public domain", "National Park Service"),
    "human": ("File:Ambereye2.jpg", "CC0", "Brazilianboy94"),
    "night": ("File:12 قطة في مصر.jpg", "CC0", "دفيد عادل وهبة خليل"),
    "white": ("File:Duquesa - Cat - 03-11-2017.jpg", "CC BY 4.0", "LeonardoOG"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 13, 2: 3, 5: 11, 6: 3, 11: 11}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"hook": 0.3, "layer": 0.3, "bounce": 0.4, "chance": 0.3, "twist": 0.4, "others": 0.3, "human": 0.3,
        "home": 0.2, "safe": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "bounce", "waapas"), kw(tl, "twist", "sirf")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.12), kw(tl, "hook", "chamakti"))                    # the eyes glow up
    put(M.boom(0.18), kw(tl, "hook", "kyun"))                        # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "sheeshe") - 0.3)            # the "?" card pulls out
    put(M.ding(0.12), kw(tl, "tease", "sheeshe"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(0.14), 0.05 + tl["scenes"]["layer"]["t0"])             # the diagram pops in
    put(M.pop(), kw(tl, "layer", "peeche"))
    put(M.scan(0.6, 0.05), kw(tl, "layer", "parat"))                 # the mirror layer lights up
    put(M.ding(0.12), kw(tl, "layer", "tapetum"))
    put(M.whoosh(0.12), kw(tl, "bounce", "roshni"))                  # the light goes in
    put(M.whoosh(0.14), kw(tl, "bounce", "waapas"), pan=-0.3)        # and bounces back
    put(M.pop(), 0.15 + tl["scenes"]["chance"]["t0"], pan=-0.3)      # pass 1
    put(M.pop(), kw(tl, "chance", "doosra"), pan=0.3)                # pass 2
    put(M.whoosh(0.12), kw(tl, "chance", "kam"))                     # the real photo
    put(M.ding(0.12), kw(tl, "chance", "dikhta"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "billi"))
    put(M.boom(0.15), kw(tl, "twist", "nahi"))                       # cross
    put(M.whoosh(0.1), kw(tl, "twist", "sirf"))                      # light in
    put(M.ding(0.14), kw(tl, "twist", "lautaati"))                   # and back out
    put(M.pop(), kw(tl, "others", "kutte"), pan=-0.3)
    put(M.pop(), kw(tl, "others", "gaay"))
    put(M.pop(), kw(tl, "others", "hiran"), pan=0.3)
    put(M.ding(0.12), kw(tl, "others", "chamakti"))
    put(M.pop(), kw(tl, "human", "parat"))
    put(M.boom(0.15), kw(tl, "human", "nahi"))                       # cross
    put(M.pop(), kw(tl, "home", "raat"), pan=-0.3)
    put(M.pop(), kw(tl, "home", "bade"), pan=0.3)
    put(M.scan(0.5, 0.05), kw(tl, "home", "chamakti"))               # ring on the eyes
    put(M.pop(), kw(tl, "safe", "paas"), pan=-0.3)
    put(M.click(0.4), kw(tl, "safe", "torch") + 0.2)                 # the torch switches on
    put(M.boom(0.15), kw(tl, "safe", "mat"))                         # big cross
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "dekh"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "dekh") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on HAAN?
    put(M.ding(0.12), kw(tl, "answer", "roshni"))                    # the light comes up
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
