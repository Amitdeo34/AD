"""Short: "Makdi ka jaala itna mazboot kyun?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - silk is protein: different parts of the silk gland secrete different proteins (spidroins); dragline silk's
    "tensile strength is greater than that of mild steel and almost all artificial fibres (kevlar is the exception)"
    (Australian Museum, "Silk: the spider's success story"); "Spider silk is incredibly tough and is stronger by
    weight than steel" (University of Bristol, School of Chemistry, Molecule of the Month, "Spider Silk")
    -> said carefully: "apne wazan ke hisaab se steel se bhi mazboot"
  - made inside the body, pulled out at the back: silk "is produced as a liquid within the silk glands"; in modern
    spiders "the spinnerets have moved to the end of the abdomen", each with spigots (Australian Museum, same page);
    "The glands are located on the lower side of the abdomen" (University of Bristol, same page)
  - orb web: frame lines and radial lines (the "spokes") are dragline silk; the spiral line is stretchy silk with
    sticky droplets that "stick the prey onto the web" (Australian Museum, "Silk" and "Spider webs"); "Only the
    capture threads of the spider's web are sticky!" (Virginia Tech, Department of Entomology, "Orb Web Construction
    and Features"); orbweavers "still have many non-sticky threads in various parts of their webs" and spiders
    "tiptoe around the glue" (Burke Museum, University of Washington, Spider Myths, "Spiders have oil on their
    feet") -> "makdi zyaadatar seedhe, bina chipchipe dhaagon par chalti hai"
  - twist: some nocturnal orb weavers "destroy and eat (recycle) their webs toward dawn and must rebuild them each
    night"; recycling returns silk protein to the silk glands (Australian Museum, "Spider webs") -> "kai makdiyan"
  - ghar par dekho: a web is hard to see; "Only when the web is covered with dew is it clearly visible"
    (Australian Museum, "Spider webs") -> on a misty morning, with a grown-up, look for webs with dew; never touch
    a spider
  - left out: numbers (how many times stronger), venom, spiders catching or eating prey

Photos (Wikimedia Commons, licences checked through the Commons API; see spider_silk_credits.txt).
Calm photos only: orb webs with dew, a garden spider on its web from a distance, a gentle spinneret close-up.
No fangs, no spider eating prey, nothing creepy.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Makdi ka jaala itna mazboot kyun?"
OUT_NAME = "makdi_ka_jaala_itna_mazboot_kyun.mp4"
SLUG = "spider_silk"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Makdi ka jaala itna mazboot kyun?",
     "मकड़ी का जाला इतना मजबूत क्यों?"),
    ("tease", "Iska dhaaga steel ko takkar deta hai! End mein quiz bhi hai!",
     "इसका धागा स्टील को टक्कर देता है! एंड में क्विज भी है!"),
    ("strong", "Ye dhaaga protein se bana hai, aur apne wazan ke hisaab se steel se bhi mazboot hai!",
     "ये धागा प्रोटीन से बना है, और अपने वजन के हिसाब से स्टील से भी मजबूत है!"),
    ("spin", "Makdi ye dhaaga pet ke andar banati hai, aur peeche ke spinnerets se nikaalti hai!",
     "मकड़ी ये धागा पेट के अंदर बनाती है, और पीछे के स्पिनरेट्स से निकालती है!"),
    ("spokes", "Jaale ke seedhe dhaage chipchipe nahi hote!",
     "जाले के सीधे धागे चिपचिपे नहीं होते!"),
    ("spiral", "Gol ghoomta dhaaga chipchipa hota hai, usmein keede chipak jaate hain!",
     "गोल घूमता धागा चिपचिपा होता है, उसमें कीड़े चिपक जाते हैं!"),
    ("walk", "Makdi zyaadatar seedhe, bina chipchipe dhaagon par chalti hai!",
     "मकड़ी ज्यादातर सीधे, बिना चिपचिपे धागों पर चलती है!"),
    ("twist", "Kya aap jaante ho? Kai makdiyan apna purana jaala kha kar naya bana leti hain!",
     "क्या आप जानते हो? कई मकड़ियां अपना पुराना जाला खाकर नया बना लेती हैं!"),
    ("home", "Ghar par dekho! Kohre waali subah, kisi bade ke saath, os se chamakte jaale dhoondho!",
     "घर पर देखो! कोहरे वाली सुबह, किसी बड़े के साथ, ओस से चमकते जाले ढूंढो!"),
    ("safe", "Makdi ko kabhi haath mat lagana, bas door se dekho!",
     "मकड़ी को कभी हाथ मत लगाना, बस दूर से देखो!"),
    ("quiz", "Quiz time! Makdi apne jaale ke kis dhaage par chalti hai?",
     "क्विज टाइम! मकड़ी अपने जाले के किस धागे पर चलती है?"),
    ("answer", "Seedhe, bina chipchipe dhaagon par!",
     "सीधे, बिना चिपचिपे धागों पर!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"makdi", "jaala", "mazboot", "kyun", "dhaaga", "steel", "takkar", "quiz", "protein", "wazan", "pet",
             "andar", "spinnerets", "nikaalti", "seedhe", "chipchipe", "nahi", "gol", "chipchipa", "keede", "chipak",
             "chalti", "purana", "kha", "naya", "kohre", "subah", "bade", "os", "chamakte", "jaale", "dhoondho",
             "haath", "mat", "door", "dhaagon", "makdiyan"}
ASSETS = {
    "dewgold": ("File:Aaron Burden 2015-07-28 (Unsplash 0StIOMbSXfA).jpg", "CC0", "Aaron Burden"),
    "silk": ("File:Orb web (18702788659).jpg", "CC BY 2.0", "MATHIAS, M H from Guaratinguetá, Brasil"),
    "threads": ("File:100 7611spiderweb.JPG", "CC BY 3.0", "Hmbascom"),
    "spinner": ("File:Amaurobius fenestralis (25444290957).jpg", "CC BY 2.0", "Donald Hobern from Copenhagen, Denmark"),
    "fence": ("File:Amazing Architects! (2786813997).jpg", "CC BY 2.0", "Randy Robertson from Newbury Park, California, USA"),
    "garden": ("File:Araneus diadematus in a garden orb web.jpg", "Public domain", "CT Cooper"),
    "hub": ("File:Araneus diadematus - 20100823.jpg", "Public domain", "Speifensender"),
    "dewweb": ("File:A spider web covered in dew at Rice Lake NWR.jpg", "CC BY 4.0", "Lorie Shaull"),
    "far": ("File:Kreuzspinne im Netz bei Gegenlicht - 20140906 115722.jpg", "CC0", "Daniel Mietchen"),
    "webspider": ("File:Spiderinweb.jpg", "CC BY 2.0", "Benjamin Dobson"),
}
CLIPS = {
    "Spider building a web.webm": ("CC BY 2.0", "Ingrid Taylar"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 13, 8: 3, 9: 3, 10: 13}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {11: 0.9}                        # per-line speeds
HOLD = {"hook": 0.3, "strong": 0.3, "spin": 0.3, "spokes": 0.2, "spiral": 0.3, "walk": 0.3, "twist": 0.4,
        "home": 0.2, "safe": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "tease", "takkar"), kw(tl, "twist", "naya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "mazboot"))
    put(M.boom(0.18), kw(tl, "hook", "kyun"))                        # the shake
    put(M.pop(), kw(tl, "tease", "dhaaga"), pan=-0.3)
    put(M.pop(), kw(tl, "tease", "steel"), pan=0.3)
    put(M.boom(0.2), kw(tl, "tease", "takkar"))                      # TAKKAR stamp
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "strong", "protein"))
    put(M.whoosh(0.1), kw(tl, "strong", "wazan"))                    # the bars grow
    put(M.ding(0.12), kw(tl, "strong", "mazboot"))
    put(M.pop(), kw(tl, "spin", "andar"))
    put(M.whoosh(0.12), kw(tl, "spin", "peeche") - 0.1)              # to the microscope photo
    put(M.scan(0.5, 0.05), kw(tl, "spin", "spinnerets"))             # ring on the spinnerets
    put(M.whoosh(0.1), kw(tl, "spokes", "seedhe"))                   # spokes light up
    put(M.ding(0.12), kw(tl, "spokes", "nahi"))
    put(M.whoosh(0.12), kw(tl, "spiral", "gol"))                     # the spiral draws
    put(M.pop(), kw(tl, "spiral", "chipchipa"))
    put(M.pop(0.14), kw(tl, "spiral", "keede"))
    put(M.scan(0.6, 0.05), kw(tl, "walk", "seedhe"))                 # the path along the spokes
    put(M.ding(0.12), kw(tl, "walk", "chalti"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "kai"))                      # the spider card
    put(M.whoosh(0.1), kw(tl, "twist", "kha"))                       # old web shrinks
    put(M.ding(0.12), kw(tl, "twist", "naya"))
    put(M.pop(), kw(tl, "home", "kohre"), pan=-0.3)
    put(M.pop(), kw(tl, "home", "bade"), pan=0.3)
    put(M.ding(0.12), kw(tl, "home", "chamakte"))
    put(M.pop(), kw(tl, "safe", "haath"))
    put(M.boom(0.12), kw(tl, "safe", "mat"))
    put(M.scan(0.5, 0.05), kw(tl, "safe", "door"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "chalti"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "chalti") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on GOL WAALE?
    put(M.whoosh(0.12), kw(tl, "answer", "seedhe"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
