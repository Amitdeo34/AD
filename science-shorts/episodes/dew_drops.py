"""Short: "Subah ghaas par os ki boondein kahan se aati hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- The air always holds invisible water vapour.
  USGS Water Science School, "Condensation and the Water Cycle" (8 Jun 2019): "The air is full of water vapor,
  although most of the time we can't see it."
- On clear, calm nights grass and other surfaces lose heat and get colder than the air.
  U.S. National Weather Service (NOAA), "Dew and frost development" (training page): "Clear skies allow for the
  maximum release of longwave radiation to space"; "Light wind prevents the mixing of air right at the surface with
  drier air aloft"; "Dew forms when the temperature becomes equal to the dewpoint."
  UW-Madison CIMSS, "Condensation: dew, fog and clouds": "At night, the surface and the air near the surface cools
  radiatively." "Air that comes in contact with the cold surface cools by conduction."
  Met Office, "Dew": "Dew forms when the temperature of a surface cools down to a temperature that is cooler than the
  dew point of the air next to it"; grass and car roofs are "some of the most frequently seen examples"; "It usually
  forms during the calm weather associated with high-pressure systems."
- The vapour touching the cold grass condenses into tiny drops: dew. It does not fall from the sky.
  National Geographic Education, "Dew" (encyclopedic entry): "Dew is the result of water changing from a vapor to a
  liquid"; "Dew is most likely to form at night, as temperatures drop and objects cool."
  UW-Madison SSEC, The Weather Guys, "Why is the grass wet in the morning, when it didn't rain?" (24 Apr 2017): "Dew
  is made of liquid water that has condensed from some of the water vapor in the air."
  NSF NEON, "What's all this dew doing?" (10 Jul 2019): "Dew forms when water vapor in the atmosphere condenses onto
  cool surfaces".
- The same happens on a glass of ice water.
  The Weather Guys (above): "A common example of dew formation is when drops of liquid form on the glass of an
  ice-cold drink." National Geographic Education, "Condensation": condensation "can also produce water droplets on the
  outside of soda cans or glasses of cold water."
- Twist: on cloudy nights less dew forms. NWS (above): "Cloudy skies will reflect and absorb while re-emitting
  longwave radiation back to the surface"; The Weather Guys (above): dew forms on calm nights with clear skies, while
  clouds and wind keep the ground from cooling.
- In the morning the rising temperature dries the dew back into vapour.
  Weatherzone, "How does the ground get wet without rain?" (15 May 2019): dew lasts "well into the morning until the
  rising temerature causes it to evaporate", "turning the liquid drops back into water vapour".
  USGS, "Evaporation and the Water Cycle" (8 Jun 2019): "Evaporation is the process that changes liquid water to
  gaseous water (water vapor)."
- Home activity (with a grown-up): pour ice water into a steel glass and watch drops form on the outside in a few
  minutes; in the early morning look for real dew on the grass in a garden or park.
- No numbers are used. Frost is not mentioned in the voice (kept out to stay short).

PHOTOS: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS and in dew_drops_credits.txt.
None of them is used in an earlier Short (the photos of fog_winter, breath_fog and rain_smell, and the dewy spider web
of spider_silk, are not reused). No faces, no people, no slippery falls, no roads with traffic.
"""
TITLE = "Subah ghaas par os ki boondein kahan se aati hain?"
OUT_NAME = "subah_ghaas_par_os_ki_boondein_kahan_se_aati_hain.mp4"
SLUG = "dew_drops"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Subah ghaas par os ki boondein kahan se aati hain?",
     "सुबह घास पर ओस की बूंदें कहां से आती हैं?"),
    ("tease", "Raat bhar mein hota hai kamaal! End mein quiz bhi hai!",
     "रात भर में होता है कमाल! एंड में क्विज भी है!"),
    ("vapour", "Hawa mein hamesha paani ki bhaap hoti hai, jo dikhti nahi!",
     "हवा में हमेशा पानी की भाप होती है, जो दिखती नहीं!"),
    ("night", "Saaf, shaant raat mein ghaas apni garmi kho kar, hawa se bhi thandi ho jaati hai!",
     "साफ, शांत रात में घास अपनी गर्मी खो कर, हवा से भी ठंडी हो जाती है!"),
    ("drops", "Bhaap thandi ghaas ko chhooti hai, aur paani ki nanhi boondein ban jaati hain!",
     "भाप ठंडी घास को छूती है, और पानी की नन्ही बूंदें बन जाती हैं!"),
    ("name", "Subah tak yeh boondein jama hoti hain, inhein os kehte hain!",
     "सुबह तक यह बूंदें जमा होती हैं, इन्हें ओस कहते हैं!"),
    ("twist", "Kya aap jaante ho? Baadal waali raat mein os kam banti hai, baadal garmi rok lete hain!",
     "क्या आप जानते हो? बादल वाली रात में ओस कम बनती है, बादल गर्मी रोक लेते हैं!"),
    ("sun", "Dhoop nikalne par os sookh kar, phir se bhaap ban jaati hai!",
     "धूप निकलने पर ओस सूख कर, फिर से भाप बन जाती है!"),
    ("home", "Ghar par dekho! Badon ke saath, steel ke glass mein barf waala paani daalo!",
     "घर पर देखो! बड़ों के साथ, स्टील के गिलास में बर्फ वाला पानी डालो!"),
    ("park", "Kuch minute mein glass par os jaisi boondein! Subah park mein asli os dhoondho!",
     "कुछ मिनट में गिलास पर ओस जैसी बूंदें! सुबह पार्क में असली ओस ढूंढो!"),
    ("quiz", "Quiz time! Os kahan se aati hai, aasmaan se girti hai, ya hawa ki bhaap se banti hai?",
     "क्विज टाइम! ओस कहां से आती है, आसमान से गिरती है, या हवा की भाप से बनती है?"),
    ("answer", "Bilkul sahi! Os hawa ki bhaap se banti hai! Shaabaash!",
     "बिल्कुल सही! ओस हवा की भाप से बनती है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'aasmaan', 'asli', 'baadal', 'badon', 'barf', 'bhaap', 'bilkul', 'boondein', 'chhooti', 'dhoondho', 'dhoop',
             'dikhti', 'garmi', 'ghaas', 'ghar', 'girti', 'glass', 'hamesha', 'hawa', 'kam', 'kamaal', 'minute', 'nanhi',
             'os', 'paani', 'park', 'quiz', 'raat', 'rok', 'saaf', 'sahi', 'shaabaash', 'shaant', 'sookh', 'steel', 'subah',
             'thandi'}
ASSETS = {
    "hook": ("File:Dewdrops (7356886464).jpg", "CC BY 2.0", "Moyan Brenn from Italy"),
    "blade": ("File:Dew on cat grass (3844878394).jpg", "CC BY 2.0", "Angelo DeSantis from Berkeley, US"),
    "meadow": ("File:Wiese mit Morgentau.jpg", "CC BY 4.0", "MrBenjo"),
    "rockstars": ("File:Rock Art under night sky.jpg", "CC0", "Tashi Ldawa"),
    "stars": ("File:Across the sky (32588500213).jpg", "CC0", "hannahisabelnic"),
    "cloudy": ("File:Felix Plakolb 2016 (Unsplash).jpg", "CC0", "Felix Plakolb"),
    "leaf": ("File:Minature climbing rose (14343518050).jpg", "CC BY 2.0", "Graham Wise from Brisbane, Australia"),
    "tuft": ("File:Dew on grass closeup.jpg", "CC BY 2.0", "Taro Taylor"),
    "web": ("File:Water drops on spider web.jpg", "Public domain", "unknown author"),
    "sunrise": ("File:Sunrise backlights grasses at McGregor Marsh Scientific and Natural Area.jpg", "CC BY 4.0", "Lorie Shaull"),
    "glass": ("File:川越 水 (5071234910).jpg", "CC BY 2.0", "ume-y"),
    "glass2": ("File:C150517 (34762372576).jpg", "CC0", "Jusotil_1943"),
    "lawn": ("File:Grass at a lawn with morning dew 01.jpg", "CC0", "Leonhard Lenz"),
    "garden": ("File:Flickr - Michael Gwyther-Jones - Early morning dew.jpg", "CC BY 2.0", "Michael Gwyther-Jones"),
    "clover": ("File:Trifolium subterraneum close-up.jpg", "CC0", "Hallo3800"),
}
CLIPS = {"Grass with dew time-lapse.webm": ("CC0", "Leonhard Lenz")}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {9: 3}                    # line 9: the default take added a "ko" at the start
F5_SPEEDS = {1: 0.9}   # per-line speeds (line 1 at 0.9 keeps every word)
HOLD = {'hook': 0.1, 'tease': 0.1, 'vapour': 0.1, 'night': 0.1, 'drops': 0.1, 'name': 0.1, 'twist': 0.1, 'sun': 0.1,
        'home': 0.1, 'park': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "drops", "boondein"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kahan"))
    put(M.whoosh(0.12), kw(tl, "tease", "raat") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.1), kw(tl, "vapour", "bhaap"))
    put(M.pop(0.12), kw(tl, "vapour", "dikhti"))
    put(M.pop(), kw(tl, "night", "saaf"))
    put(M.whoosh(0.1), kw(tl, "night", "garmi"))
    put(M.ding(0.12), kw(tl, "night", "thandi"))
    put(M.pop(), kw(tl, "drops", "chhooti"))
    put(M.pop(0.12), kw(tl, "drops", "nanhi"))
    put(M.ding(0.12), kw(tl, "drops", "boondein"))
    put(M.pop(), kw(tl, "name", "jama"))
    put(M.ding(0.12), kw(tl, "name", "os"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.12), kw(tl, "twist", "baadal"))
    put(M.boom(0.14), kw(tl, "twist", "kam"))
    put(M.pop(0.12), kw(tl, "twist", "rok"))
    put(M.whoosh(0.12), kw(tl, "sun", "dhoop"))
    put(M.ding(0.12), kw(tl, "sun", "bhaap"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.pop(0.12), kw(tl, "home", "steel"))
    put(M.pop(0.12), kw(tl, "home", "barf"))
    put(M.ding(0.12), kw(tl, "park", "boondein"))
    put(M.whoosh(0.12), kw(tl, "park", "park"))
    put(M.pop(0.12), kw(tl, "park", "dhoondho"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "aasmaan"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "hawa"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
