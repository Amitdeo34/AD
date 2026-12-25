"""Short: "Chheenk kyun aati hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - a sneeze is "a sudden, forceful, uncontrolled burst of air through the nose and mouth", caused by irritation of
    the inside of the nose: pollen, dust, colds and flu, spicy foods, powders (NIH MedlinePlus, "Sneezing");
    "Common causes include dust, cold air, or pepper", pollen in allergies, or a cold virus (KidsHealth from
    Nemours, "What Makes Me Sneeze?"); the nose's trigeminal nerve "is wired to pick up any irritation inside the
    nose, such as pepper, pollen, dust" (University of Nebraska Medical Center news, "The science behind sneezing")
  - nerves to brain to muscles: "a message is sent to a special part of your brain called the sneeze center. The
    sneeze center then sends a message to all the muscles that have to work together" (belly and chest muscles,
    the diaphragm, the throat and vocal cords, the eyelids) (KidsHealth from Nemours) -> "chhoti chhoti nasen
    dimaag ko message bhejti hain", "dimaag chhaati, gale aur palkon ko ek saath kaam par laga deta hai"
  - air and tiny droplets shoot out of the nose and mouth very fast (MedlinePlus: "forceful ... burst of air";
    KidsHealth); said as "bahut tez", no speed number
  - the eyes close on their own: "you always close your eyes when you sneeze" (KidsHealth from Nemours)
    (the myth about eyes popping out is left out)
  - twist: some people sneeze when they step into bright light, the photic sneeze reflex (KidsHealth: about 1 in 3
    people; University of Nebraska Medical Center: "Nearly one in four people sneeze when looking directly at the
    sun or any bright light"; NIH National Library of Medicine, MedGen, "ACHOO syndrome") -> "kuch log", no number
  - health line: "Cover your mouth and nose with a tissue when you cough or sneeze", or sneeze "into your elbow,
    not your hands", then wash hands (CDC, "Coughing and Sneezing"); sneeze droplets can carry germs (CDC)
  - ghar par dekho: next time you sneeze, notice that your eyes close on their own (safe)

Photos and clips (Wikimedia Commons, licences checked through the Commons API; see sneeze_credits.txt):
  a CDC photo of a sneeze lit from the side (droplets visible), a dust ball, pollen grains under an electron
  microscope, black peppercorns, a flu virus particle under an electron microscope (CDC), a woman with a tissue in a
  field of yellow flowers, a woman coughing into her elbow, hands washed with soap, sun through trees, and two old
  press photos of men sneezing (1932 and 1967). Clips: the 1894 film of a sneeze by W. K. L. Dickson (public domain), started
  after the opening pinch so only the sneeze is shown, and a 2011 shadowgraph lab video of an uncovered sneeze
  (Tang et al., PLoS ONE), contrast raised and played slower (said on screen).

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Chheenk kyun aati hai?"
OUT_NAME = "chheenk_kyun_aati_hai.mp4"
SLUG = "sneeze"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Chheenk aakhir kyun aati hai?",
     "छींक आखिर क्यों आती है?"),
    ("tease", "Jawaab naak mein chhupa hai! End mein quiz bhi hai!",
     "जवाब नाक में छुपा है! एंड में क्विज भी है!"),
    ("dust", "Dhool, pollen ya kaali mirch naak mein jaati hai, to naak mein gudgudi hoti hai!",
     "धूल, पोलन या काली मिर्च नाक में जाती है, तो नाक में गुदगुदी होती है!"),
    ("nerve", "Chhoti chhoti nasen dimaag ko fauran message bhejti hain!",
     "छोटी छोटी नसें दिमाग को फौरन मैसेज भेजती हैं!"),
    ("brain", "Dimaag chhaati, gale aur palkon ko ek saath kaam par laga deta hai!",
     "दिमाग छाती, गले और पलकों को एक साथ काम पर लगा देता है!"),
    ("blast", "Phir hawa aur nanhi boondein naak aur munh se bahut tez bahar nikalti hain!",
     "फिर हवा और नन्ही बूंदें नाक और मुंह से बहुत तेज बाहर निकलती हैं!"),
    ("twist", "Kya aap jaante ho? Kuch log tez dhoop mein aate hi chheenk dete hain!",
     "क्या आप जानते हो? कुछ लोग तेज धूप में आते ही छींक देते हैं!"),
    ("germs", "Chheenk ki boondon mein keetanu bhi ho sakte hain!",
     "छींक की बूंदों में कीटाणु भी हो सकते हैं!"),
    ("cover", "Isliye tissue ya kohni mein chheenko, phir haath dho lo!",
     "इसलिए टिशू या कोहनी में छींको, फिर हाथ धो लो!"),
    ("home", "Ghar par dekho! Agli baar chheenk aaye, to aankhen apne aap band ho jaayengi!",
     "घर पर देखो! अगली बार छींक आए, तो आंखें अपने आप बंद हो जाएंगी!"),
    ("quiz", "Quiz time! Chheenkte waqt munh kahaan dhakna chahiye?",
     "क्विज टाइम! छींकते वक्त मुंह कहां ढकना चाहिए?"),
    ("answer", "Tissue ya kohni mein! Haath mein nahi!",
     "टिशू या कोहनी में! हाथ में नहीं!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"chheenk", "kyun", "naak", "quiz", "dhool", "pollen", "kaali", "mirch", "gudgudi", "nasen", "dimaag",
             "message", "chhaati", "gale", "palkon", "saath", "hawa", "boondein", "tez", "dhoop", "keetanu",
             "tissue", "kohni", "haath", "dho", "aankhen", "band", "munh", "nahi"}
ASSETS = {
    "cdc": ("File:Sneeze.JPG", "Public domain", "James Gathany, CDC"),
    "dust": ("File:Ball of Dust.jpg", "CC BY 4.0", "Gnu-Bricoleur"),
    "pollen": ("File:Misc pollen.jpg", "Public domain", "Dartmouth College Electron Microscope Facility"),
    "pepper": ("File:Black pepper (By R.Boroujerdi).JPG", "Public domain", "Ram!n"),
    "flu": ("File:Influenza virus particle color.jpg", "Public domain", "CDC / Cynthia Goldsmith, Erskine L. Palmer, M. L. Martin"),
    "tissue": ("File:Allergy-1738191 1280.jpg", "CC0", "cenzi7"),
    "elbow": ("File:Woman coughing.png", "CC BY 4.0", "MelConfidentiel"),
    "wash": ("File:Hand washing man.jpg", "CC0", "MarkBuckawicki"),
    "sun": ("File:Sun in the woods - Public Domain.jpg", "CC0", "Lisafern"),
    "eyes": ("File:Niezende man, Bestanddeelnr 920-2119.jpg", "CC0", "Joost Evers / Anefo (Nationaal Archief)"),
    "man32": ("File:Een man niest, Bestanddeelnr 189-0203.jpg", "CC0", "Willem van de Poll (Nationaal Archief)"),
}
# real clips: frame sequences assets/sneeze/<key>_000.jpg, cut from these Commons videos
# (ott: 48 frames from 0.6 s at 24 fps; shadow: 40 frames from 11.0 s at 12 fps, cropped, contrast raised)
CLIPS = {
    "Fred Ott's Sneeze (1894).webm": ("Public domain", "William Kennedy Dickson (1894)"),
    "Qualitative-Real-Time-Schlieren-and-Shadowgraph-Imaging-of-Human-Exhaled-Airflows-An-Aid-to-Aerosol-pone.0021392.s002.ogv":
        ("CC BY 2.5", "Tang J, Nicolle A, Pantelic J, Jiang M, Sekhr C, Cheong D, Tham K (PLoS ONE 2011)"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 11, 1: 11, 3: 11, 7: 11, 9: 3, 11: 5}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"hook": 0.3, "dust": 0.3, "nerve": 0.3, "brain": 0.3, "blast": 0.3, "twist": 0.4, "germs": 0.2, "cover": 0.3,
        "home": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "dust", "dhool"), kw(tl, "blast", "phir")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "kyun"))
    put(M.boom(0.18), kw(tl, "hook", "aati"))                        # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "jawaab") + 0.25)            # the "?" card pulls out
    put(M.pop(), kw(tl, "tease", "naak"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "dust", "dhool"), pan=-0.3)
    put(M.pop(), kw(tl, "dust", "pollen"))
    put(M.pop(), kw(tl, "dust", "kaali"), pan=0.3)
    put(M.whoosh(0.1), kw(tl, "dust", "naak") - 0.2)                 # the nose strip
    put(M.ding(0.12), kw(tl, "dust", "gudgudi"))
    put(M.scan(0.5, 0.05), kw(tl, "nerve", "nasen"))                 # the nerve path lights up
    put(M.ding(0.12), kw(tl, "nerve", "dimaag"))
    put(M.pop(), kw(tl, "brain", "chhaati"))
    put(M.pop(), kw(tl, "brain", "gale"))
    put(M.pop(), kw(tl, "brain", "palkon"))
    put(M.ding(0.12), kw(tl, "brain", "saath"))
    put(M.whoosh(0.14), kw(tl, "blast", "hawa"))                     # the sneeze jet in the lab video
    put(M.pop(), kw(tl, "blast", "boondein"))
    put(M.boom(0.2), kw(tl, "blast", "tez"))                         # BAHUT TEZ stamp
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "kuch"))
    put(M.ding(0.12), kw(tl, "twist", "dhoop"))
    put(M.scan(0.4, 0.05), kw(tl, "germs", "boondon"))               # ring on the droplets
    put(M.whoosh(0.12), kw(tl, "germs", "keetanu"))                  # the lens opens
    put(M.pop(), kw(tl, "cover", "tissue"))
    put(M.pop(), kw(tl, "cover", "kohni"))
    put(M.ding(0.12), kw(tl, "cover", "haath"))
    put(M.pop(), kw(tl, "home", "agli"))
    put(M.scan(0.4, 0.05), kw(tl, "home", "aankhen"))
    put(M.ding(0.12), kw(tl, "home", "band"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "kahaan"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "kahaan") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])
    put(M.boom(0.15), kw(tl, "answer", "haath"))                     # cross on HAATH
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
