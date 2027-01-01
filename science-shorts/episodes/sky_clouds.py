"""Short: "Baadal hawa mein kaise tairte hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- Water vapour rises with the air, cools higher up and condenses on tiny bits of dust into droplets; a cloud is made of
  water drops or ice crystals. NASA STEM, "What Are Clouds? (Grades K-4)" (19 Dec 2017, updated 28 Mar 2025):
  "A cloud is made of water drops or ice crystals floating in the sky"; as vapour rises into cooler air, droplets start
  to stick "to things like bits of dust, ice or sea salt".
  UCAR Center for Science Education, "Clouds and How They Form": "Clouds form when the air cools below the dewpoint,
  and water vapor condenses to liquid water"; rising air "gets cooler and is under less pressure".
- The droplets are so small and light that they stay up: NASA (above): "The droplets are so light they float in the
  air." UCAR (above): clouds "are made of water droplets or ice crystals that are so small and light they are able to
  stay up in the air."
- Rising air inside the cloud (updrafts) holds the drops up: NOAA NESDIS, "What Makes It Rain?": droplets fall "when
  they get too heavy to stay suspended in the cloud, even with updrafts within the cloud".
- Drops join, grow heavy and fall as rain: NASA (above): "Sometimes those droplets join with other droplets" and then
  "gravity causes them to fall to Earth". NOAA NESDIS (above): "water droplets condense onto one another, causing the
  droplets to grow". NOAA JetStream, "Learning Lesson: Atmospheric Collisions": falling large droplets collide with
  small ones and "stick together and become one large drop (coalesce)".
- Twist: a big cloud holds about 500,000 kg (5 lakh kilo) of water. USGS Water Science School, "How Much Does a Cloud
  Weigh?" (7 Jul 2019): a 1 cubic km cumulus cloud at about 0.5 g of water per cubic metre holds "500,000 kilograms or
  1.1 million pounds" of droplets. Smithsonian National Air and Space Museum, How Things Fly, "How much does a cloud
  actually weigh?": "Estimates of a cumulus cloud puts its weight at 500,000 kg (1.1 million pounds) or about the
  weight of 100 elephants!" Said with "lagbhag" (about) in the Short; "100 HAATHI JITNA" is shown on screen.
- Safe activity: watch clouds with a grown-up from a window or a roof with a railing; never look straight at the sun.
- Not used: a droplet-versus-hair size comparison (no reliable source page found for it).

PHOTOS: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS / CLIPS and in
sky_clouds_credits.txt. None of them is used in an earlier Short (the cloud photos and the Belfort time-lapse of
breath_fog, the fog photos of fog_winter, the rain clips of rain_smell and the sunset photos of sunset_red are not
reused). No lightning, no storm damage, no floods. The droplet, rising-air and rain drawings are labelled DIAGRAM.
"""
TITLE = "Baadal hawa mein kaise tairte hain?"
OUT_NAME = "baadal_hawa_mein_kaise_tairte_hain.mp4"
SLUG = "sky_clouds"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Baadal hawa mein kaise tairte hain?",
     "बादल हवा में कैसे तैरते हैं?"),
    ("tease", "Dikhte halke hain, par hain bade bhaari! End mein quiz bhi hai!",
     "दिखते हल्के हैं, पर हैं बड़े भारी! एंड में क्विज भी है!"),
    ("rise", "Zameen se paani ki bhaap, hawa ke saath upar uthti hai!",
     "जमीन से पानी की भाप, हवा के साथ ऊपर उठती है!"),
    ("cool", "Upar thand mein bhaap, dhool ke nanhe kanon par boondein ban jaati hai!",
     "ऊपर ठंड में भाप, धूल के नन्हे कणों पर बूंदें बन जाती है!"),
    ("cloud", "Aisi karodon boondein milkar, ek baadal banati hain!",
     "ऐसी करोड़ों बूंदें मिलकर, एक बादल बनाती हैं!"),
    ("light", "Har boond itni chhoti aur halki hai, ki hawa mein tairti rehti hai!",
     "हर बूंद इतनी छोटी और हल्की है, कि हवा में तैरती रहती है!"),
    ("updraft", "Neeche se uthti hawa bhi, boondon ko upar thaame rakhti hai!",
     "नीचे से उठती हवा भी, बूंदों को ऊपर थामे रखती है!"),
    ("twist", "Kya aap jaante ho? Ek bada baadal lagbhag paanch laakh kilo paani pakde rehta hai!",
     "क्या आप जानते हो? एक बड़ा बादल लगभग पांच लाख किलो पानी पकड़े रहता है!"),
    ("rain", "Boondein judkar badi aur bhaari ho jaayein, toh baarish ban kar girti hain!",
     "बूंदें जुड़कर बड़ी और भारी हो जाएं, तो बारिश बन कर गिरती हैं!"),
    ("home", "Ghar par dekho! Badon ke saath, khidki se ya railing wali chhat se baadal dekho!",
     "घर पर देखो! बड़ों के साथ, खिड़की से या रेलिंग वाली छत से बादल देखो!"),
    ("shape", "Baadal dheere dheere chalte aur shakal badalte hain! Sooraj ko seedha mat dekhna!",
     "बादल धीरे धीरे चलते और शकल बदलते हैं! सूरज को सीधा मत देखना!"),
    ("quiz", "Quiz time! Baadal kisse bana hai, rui se, ya paani ki nanhi boondon se?",
     "क्विज टाइम! बादल किससे बना है, रुई से, या पानी की नन्ही बूंदों से?"),
    ("answer", "Bilkul sahi! Baadal nanhi boondon se bana hai! Shaabaash!",
     "बिल्कुल सही! बादल नन्ही बूंदों से बना है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'baadal', 'tairte', 'halke', 'bhaari', 'quiz', 'zameen', 'bhaap', 'upar', 'uthti', 'thand', 'dhool',
             'kanon', 'boondein', 'karodon', 'milkar', 'boond', 'chhoti', 'halki', 'tairti', 'neeche', 'thaame',
             'laakh', 'kilo', 'paani', 'judkar', 'badi', 'baarish', 'girti', 'ghar', 'badon', 'khidki', 'railing',
             'chhat', 'shakal', 'badalte', 'sooraj', 'seedha', 'mat', 'rui', 'nanhi', 'boondon', 'bilkul', 'sahi',
             'shaabaash', 'lagbhag', 'dheere'}
ASSETS = {
    "hook": ("File:Cloud like a mountain.jpg", "CC0", "02addicted"),
    "dawn": ("File:A dawn.jpg", "CC0", "Dileep Komalapuri"),
    "garur": ("File:A cloudy day in Garur, Bageshwar.jpg", "CC0", "Aplohumi"),
    "cu_india": ("File:A few moments after the rain in India.jpg", "CC BY 4.0", "Jagdisingh"),
    "bigsky": ("File:Big Sky (26372914655).jpg", "CC BY 2.0", "Sheila Sund"),
    "convect": ("File:Convection (9232396765).jpg", "CC BY 2.0", "Nicholas A. Tonelli"),
    "haathi": ("File:Asian elephant in Bandhavgarh National Park 02.jpg", "CC BY 4.0", "Bernard Gagnon"),
    "rainshaft": ("File:Cloudburst (6150615417).jpg", "CC BY 2.0", "Prateek Rungta"),
    "rui": ("File:COTTON open boll (48947824348).jpg", "CC0", "Alabama Extension"),
}
CLIPS = {
    "Cloud timelapse.webm": ("CC BY 2.0", "John Fowler"),
    "Chorla ghat sep 2020.ogv": ("CC0", "Vikram2784"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 11, 6: 3, 10: 3}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {10: 0.95}   # per-line speeds (line 10 slower so both "धीरे" are said)
HOLD = {'hook': 0.1, 'tease': 0.1, 'rise': 0.1, 'cool': 0.1, 'cloud': 0.1, 'light': 0.1, 'updraft': 0.1,
        'twist': 0.15, 'rain': 0.1, 'home': 0.1, 'shape': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "cloud", "baadal"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kaise"))
    put(M.whoosh(0.12), kw(tl, "tease", "halke") - 0.1)
    put(M.boom(0.12), kw(tl, "tease", "bhaari"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "rise", "bhaap"))
    put(M.whoosh(0.12), kw(tl, "rise", "upar"))
    put(M.pop(), kw(tl, "cool", "thand"))
    put(M.pop(0.12), kw(tl, "cool", "dhool"))
    put(M.ding(0.12), kw(tl, "cool", "boondein"))
    put(M.pop(), kw(tl, "cloud", "karodon"))
    put(M.whoosh(0.12), kw(tl, "cloud", "milkar"))
    put(M.ding(0.12), kw(tl, "cloud", "baadal"))
    put(M.pop(), kw(tl, "light", "chhoti"))
    put(M.pop(0.12), kw(tl, "light", "halki"))
    put(M.ding(0.12), kw(tl, "light", "tairti"))
    put(M.whoosh(0.12), kw(tl, "updraft", "uthti"))
    put(M.pop(), kw(tl, "updraft", "thaame"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.boom(0.16), kw(tl, "twist", "laakh"))
    put(M.ding(0.12), kw(tl, "twist", "paani"))
    put(M.pop(), kw(tl, "rain", "judkar"))
    put(M.pop(0.12), kw(tl, "rain", "bhaari"))
    put(M.whoosh(0.12), kw(tl, "rain", "baarish"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.pop(0.12), kw(tl, "home", "khidki"))
    put(M.ding(0.12), kw(tl, "home", "baadal"))
    put(M.pop(), kw(tl, "shape", "shakal"))
    put(M.ding(0.12), kw(tl, "shape", "sooraj"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "rui"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "paani"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
