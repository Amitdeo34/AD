"""Short: "Taarameen ka dimaag nahi, phir bhi kaise chalti hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - not a fish: "Sea stars, commonly called, "starfish," are not fish. They do not have gills, scales, or fins."
    (NOAA National Ocean Service, "Is a starfish a fish?")
  - no brain, a nerve ring round the mouth with a nerve along each arm: echinoderms have "a circumoral nerve ring at
    the center and five radial nerves extending outward along the arms"; "structures analogous to a brain or large
    ganglia are not present in these animals" (OpenStax Biology 2e, Rice University, 28.7 "Superphylum
    Deuterostomia")
  - tube feet and water pressure: "sea stars move by using tiny tube feet located on the underside of their bodies";
    "Sea water, instead of blood, is actually used to pump nutrients through their bodies via a 'water vascular
    system'" (NOAA); the water vascular system "provides a hydrostatic source for locomotion" (OpenStax); the groove
    under each arm "contains thousands of tube feet, which the animal uses to crawl about" (National Geographic,
    Ed Yong, "Starfish spot the way home with eyes on their arms", 2014) -> "saikdon nanhe pair"
  - regrowing an arm: "If one of these arms is lost, a sea star has the amazingly ability to regenerate it" (NOAA);
    sea stars can "regenerate body parts lost in trauma" (OpenStax) -> "kai taarameen ... phir se uga leti hain"
  - twist, eyes: "Most starfish have eyes on the tips of their arms"; the eye "sees the world only in shades of light
    and dark" (National Geographic, 2014, on the study by Anders Garm, University of Copenhagen, and Dan-Eric Nilsson,
    Lund University) -> "zyaadatar taarameen ki har baanh ke sire par ek chhoti si aankh"
  - ghar par dekho: watch sea stars at an aquarium or a rock pool with a grown-up, and leave them where they are
    ("Leave the animals, algae, rocks, and shells where you find them": NOAA Office of National Marine Sanctuaries,
    "Discover Life Between the Tides"; "Observe animals where they are and avoid picking them up": Seattle Aquarium,
    "Beach etiquette")
  - left out: numbers of arms, feeding (the stomach turning out to eat prey), "no blood" details

Photos (Wikimedia Commons, licences checked through the Commons API; see starfish_credits.txt):
sea stars on rocks and in rock pools, the underside with the mouth, tube feet close-ups, a sea star regrowing two
arms, an aquarium sea star; one CC0 video of a sand star turning itself over (frames 100-180 s, sped up about 17 times,
labelled "ASLI VIDEO: TEZ KIYA HUA"). No faces, no people.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Taarameen ka dimaag nahi, phir bhi kaise chalti hai?"
OUT_NAME = "taarameen_ka_dimaag_nahi_phir_bhi_kaise_chalti_hai.mp4"
SLUG = "starfish"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Taarameen ka dimaag nahi, phir bhi kaise chalti hai?",
     "तारामीन का दिमाग नहीं, फिर भी कैसे चलती है?"),
    ("tease", "Iska raaz nanhe pairon mein hai! End mein quiz bhi hai!",
     "इसका राज नन्हे पैरों में है! एंड में क्विज भी है!"),
    ("fish", "Taarameen asal mein machhli nahi hai, ise sea star bhi kehte hain!",
     "तारामीन असल में मछली नहीं है, इसे सी स्टार भी कहते हैं!"),
    ("brain", "Iska dimaag nahi hota, bas munh ke chaaron or nason ka ek chhalla hota hai!",
     "इसका दिमाग नहीं होता, बस मुंह के चारों ओर नसों का एक छल्ला होता है!"),
    ("nerve", "Chhalle se har baanh mein ek nas jaati hai!",
     "छल्ले से हर बांह में एक नस जाती है!"),
    ("feet", "Har baanh ke neeche saikdon nanhe pair hain, jinhe tube feet kehte hain!",
     "हर बांह के नीचे सैकड़ों नन्हे पैर हैं, जिन्हें ट्यूब फीट कहते हैं!"),
    ("water", "Andar ke paani ke dabaav se ye pair failte aur sikudte hain, aur taarameen chalti hai!",
     "अंदर के पानी के दबाव से ये पैर फैलते और सिकुड़ते हैं, और तारामीन चलती है!"),
    ("regrow", "Kai taarameen apni khoyi hui baanh phir se uga leti hain!",
     "कई तारामीन अपनी खोई हुई बांह फिर से उगा लेती हैं!"),
    ("twist", "Kya aap jaante ho? Zyaadatar taarameen ki har baanh ke sire par ek chhoti si aankh hoti hai!",
     "क्या आप जानते हो? ज्यादातर तारामीन की हर बांह के सिरे पर एक छोटी सी आंख होती है!"),
    ("home", "Ghar par dekho! Kisi bade ke saath aquarium ya samundar kinaare dekho, par taarameen ko uthaao mat!",
     "घर पर देखो! किसी बड़े के साथ एक्वेरियम या समुंदर किनारे देखो, पर तारामीन को उठाओ मत!"),
    ("quiz", "Quiz time! Taarameen kis cheez se chalti hai?",
     "क्विज टाइम! तारामीन किस चीज से चलती है?"),
    ("answer", "Nanhe nanhe tube feet se!",
     "नन्हे नन्हे ट्यूब फीट से!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"taarameen", "dimaag", "nahi", "kaise", "chalti", "raaz", "nanhe", "pairon", "quiz", "machhli", "sea",
             "star", "munh", "nason", "chhalla", "chhalle", "baanh", "nas", "saikdon", "pair", "tube", "feet",
             "paani", "dabaav", "failte", "sikudte", "khoyi", "uga", "sire", "aankh", "aquarium", "samundar",
             "uthaao", "mat"}
ASSETS = {
    "star": ("File:Sea star at low tide.jpg", "CC BY 2.0", "Peter Kaminski"),
    "group": ("File:Olympic Coast National Marine Sanctuary 2012 Colorful Starfish.jpg", "CC BY 2.0", "NOAA's National Ocean Service"),
    "under": ("File:Oreaster reticulatus (reticulated starfish) (San Salvador Island, Bahamas) 7.jpg", "CC BY 2.0", "James St. John"),
    "feet": ("File:Pycnopodiahelianthoides-tubefeet.jpg", "Public domain", "Stickpen"),
    "groove": ("File:Starfish (1).jpg", "CC BY 3.0", "Mokele"),
    "regen": ("File:Olympic Coast National Marine Sanctuary 2010 Asteroidea regenerating two arms.jpg", "Public domain", "Ed Bowlby, NOAA/Olympic Coast NMS; NOAA/OAR/Office of Ocean Exploration"),
    "pool": ("File:Sea Star Tide Pool (43857666465).jpg", "Public domain", "National Marine Sanctuaries (NOAA)"),
    "aquarium": ("File:Star Fish.Monterey Aquarium. (17665920531).jpg", "CC0", "Bernard Spragg. NZ"),
}
CLIPS = {
    "A starfish's flip.webm": ("CC0", "acagastya"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 2: 3, 5: 3, 6: 3, 10: 11}   # per-line seeds, chosen by speech-recognition checks (1: "End mein quiz"; 2: "ise sea star"; 5: "tube feet"; 6: "failte"; 10: "quiz time ... cheez")
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"hook": 0.3, "fish": 0.3, "brain": 0.3, "nerve": 0.3, "feet": 0.3, "water": 0.3, "regrow": 0.3,
        "twist": 0.4, "home": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "tease", "nanhe"), kw(tl, "twist", "aankh")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "dimaag"))
    put(M.boom(0.18), kw(tl, "hook", "chalti"))                      # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "nanhe") - 0.3)              # reveal
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "fish", "machhli"))
    put(M.boom(0.2), kw(tl, "fish", "nahi"))                         # MACHHLI NAHI stamp
    put(M.ding(0.12), kw(tl, "fish", "sea"))
    put(M.pop(), kw(tl, "brain", "dimaag"))
    put(M.scan(0.5, 0.05), kw(tl, "brain", "munh"))                  # reticle on the mouth
    put(M.whoosh(0.1), kw(tl, "brain", "nason"))                     # ring drawn
    put(M.ding(0.12), kw(tl, "brain", "chhalla"))
    for i in range(5):                                               # five arm nerves, numbered
        put(M.pop(0.1), kw(tl, "nerve", "har") + 0.6 + i * 0.12, pan=-0.4 + 0.2 * i)
    put(M.ding(0.1), kw(tl, "nerve", "baanh"))
    put(M.pop(), kw(tl, "feet", "neeche"))
    put(M.whoosh(0.1), kw(tl, "feet", "saikdon"))
    put(M.ding(0.12), kw(tl, "feet", "tube"))
    put(M.pop(), kw(tl, "water", "paani"))
    put(M.whoosh(0.1), kw(tl, "water", "failte"))
    put(M.whoosh(0.1), kw(tl, "water", "sikudte"))
    put(M.ding(0.12), kw(tl, "water", "chalti"))
    put(M.pop(), kw(tl, "regrow", "khoyi"))
    put(M.scan(0.5, 0.05), kw(tl, "regrow", "uga"))                  # reticles on the new arms
    put(M.ding(0.12), kw(tl, "regrow", "uga") + 0.3)
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "sire"))                     # zoom to the arm tip
    put(M.boom(0.2), kw(tl, "twist", "aankh"))
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.pop(), kw(tl, "home", "aquarium"), pan=-0.2)
    put(M.pop(), kw(tl, "home", "samundar"), pan=0.2)
    put(M.boom(0.12), kw(tl, "home", "uthaao"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "chalti"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "chalti") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on the wrong card
    put(M.whoosh(0.12), kw(tl, "answer", "tube"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
