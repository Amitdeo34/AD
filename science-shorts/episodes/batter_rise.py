"""Short: "Idli ka ghol raat bhar mein kaise phoolta hai?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
Facts used (checked against reliable sources):
- Idli batter is made from soaked rice and black gram (urad dal), ground, mixed and left to ferment overnight.
  National Centre for Cell Science (NCCS, Pune, Government of India), Mandhania et al., "Diversity and Succession of
  Microbiota during Fermentation of the Traditional Indian Food Idli", Applied and Environmental Microbiology 2019
  (on the NIH PubMed Central site, PMC6581174): "Constituents are soaked separately, pulverized, and mixed to obtain a
  coarse batter." "The batter is allowed to ferment overnight at ambient temperature, without any starter culture."
- Tiny living microbes, mostly lactic acid bacteria, do the work (too small to see: a microscope photo is shown,
  labelled). NCCS 2019: "the leavening is carried out by bacteria rather than yeast"; Weissella and Leuconostoc
  (lactic acid bacteria) lead. CSIR-Central Food Technological Research Institute (CFTRI, Mysuru), Sridevi, Halami
  and Vijayendra, J Food Sci Technol 2010 (PMC3551100): lactic acid bacteria "are essential for leavening of batter
  and for acid production in idli".
- They eat the sugars in the batter and give out gas (carbon dioxide). NCCS 2019: carbohydrates "are finally
  metabolized to acids and gas"; the sugars made from the starch "are metabolized further"; a glucose test showed
  the "carbon dioxide generation". Jadavpur University, Kolkata, J Food Sci Technol 2011 (PMC3551127): "These
  microorganisms produce lactic acid ... and carbon dioxide that make the batter anaerobic and leaven the product."
- The gas stays trapped in the thick batter as small pockets, so the batter rises. Jadavpur University 2011: the
  lower density came from "the entrapment of the air/in gas pockets"; "During fermentation the volume of idli batter
  increases from 1.62 to 3.2 times its original volume." CFTRI 2010: "The rise in CO2 production can be correlated
  with the increase in batter volume."
- Idli is soft and spongy, and a little sour from the acid. NCCS 2019: "soft and spongy texture"; "Lowering of batter
  pH due to acid production and leavening leading to dough rising are two major changes". CFTRI 2010: "Idli is a
  white, fermented acid (leavened), soft, spongy textured product".
- Warmth is needed; in fridge cold the batter does not rise. NCCS 2019: "No fermentation occurred in the sample kept
  at low temperature, i.e., 4°C"; "an ambient temperature (26 to 30°C) is a prerequisite for microbial metabolism".
  (Not claimed: that it rises faster in summer than in winter; no university or government page found that says so.)
- Twist: one small drop of batter can hold lakhs of these microbes. NCCS 2019, Table 2: about 77 million (7.7 crore)
  bacteria (CFU) per gram of batter after 24 hours on MRS agar; a drop weighs about one twentieth of a gram, so a
  drop holds lakhs (millions). The voice says "laakhon ... ho sakte hain", with no exact number.
- Home activity (only with a grown-up): mark the batter level at night with a rubber band on the outside of the
  vessel and look again in the morning; never taste raw batter; never use the grinder or the stove alone.
Visuals: real photos (two idlis with sambar and chutney, rice and urad batter in a steel vessel with a ladle, peeled
urad dal in a bowl, raw rice in a bowl, idlis in a
bowl of sambar with tea, an idli steamer plate, Leuconostoc mesenteroides lactic acid bacteria and Lactobacillus
reuteri bacteria under a microscope, labelled as microscope photos) with clean drawn graphics: a DIAGRAM of the
bacteria eating sugar and giving out CO2 bubbles, a DIAGRAM of a vessel where trapped bubbles push the batter level
up (night -> morning), warm vs fridge cold, a drop of batter with many microbes (DRAWING), the rubber-band level mark,
safety drawings (no faces), labels, ticks, crosses and quiz cards. No children near the steamer, grinder or stove.
Photos: Wikimedia Commons (public domain / CC0, CC BY 4.0), each licence checked through the Commons API; full
credits in episodes/batter_rise_credits.txt.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""
TITLE = "Idli ka ghol raat bhar mein kaise phoolta hai?"
OUT_NAME = "idli_ka_ghol_kaise_phoolta_hai.mp4"
SLUG = "batter_rise"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Idli ka ghol raat bhar mein kaise phoolta hai?",
     "इडली का घोल रात भर में कैसे फूलता है?"),
    ("tease", "Raaz hai nanhe jeevon mein! End mein quiz bhi hai!",
     "राज है नन्हे जीवों में! एंड में क्विज भी है!"),
    ("soak", "Bhige chawal aur urad daal peeskar, ghol raat bhar rakhte hain!",
     "भीगे चावल और उड़द दाल पीसकर, घोल रात भर रखते हैं!"),
    ("microbe", "Ghol mein hain nanhe bacteria, jo sirf microscope se dikhte hain!",
     "घोल में हैं नन्हे बैक्टीरिया, जो सिर्फ माइक्रोस्कोप से दिखते हैं!"),
    ("eat", "Cheeni khaakar bacteria gas chhodte hain, carbon dioxide!",
     "चीनी खाकर बैक्टीरिया गैस छोड़ते हैं, कार्बन डाइऑक्साइड!"),
    ("rise", "Gas ke bulbule gaadhe ghol mein phanste hain, aur ghol phool jaata hai!",
     "गैस के बुलबुले गाढ़े घोल में फंसते हैं, और घोल फूल जाता है!"),
    ("soft", "Isiliye idli naram, spongy aur thodi khatti banti hai!",
     "इसीलिए इडली नरम, स्पंजी और थोड़ी खट्टी बनती है!"),
    ("warm", "Garmi mein bacteria khoob kaam karte hain, fridge ki thand mein nahi!",
     "गर्मी में बैक्टीरिया खूब काम करते हैं, फ्रिज की ठंड में नहीं!"),
    ("twist", "Kya aap jaante ho? Ek boond ghol mein, laakhon jeev ho sakte hain!",
     "क्या आप जानते हो? एक बूंद घोल में, लाखों जीव हो सकते हैं!"),
    ("home", "Ghar par dekho! Badon ke saath, ghol ke level par rubber band lagao, subah dekho!",
     "घर पर देखो! बड़ों के साथ, घोल के लेवल पर रबर बैंड लगाओ, सुबह देखो!"),
    ("safe", "Kachcha ghol chakhna nahi, grinder aur chulha kabhi mat chhoona!",
     "कच्चा घोल चखना नहीं, ग्राइंडर और चूल्हा कभी मत छूना!"),
    ("quiz", "Quiz time! Ghol kisse phoola, nanhe jeevon ki gas se, ya hawa ke jhonke se?",
     "क्विज टाइम! घोल किससे फूला, नन्हे जीवों की गैस से, या हवा के झोंके से?"),
    ("answer", "Bilkul sahi! Nanhe jeevon ki gas se! Shaabaash!",
     "बिल्कुल सही! नन्हे जीवों की गैस से! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"idli", "ghol", "raat", "kaise", "phoolta", "raaz", "nanhe", "jeevon", "quiz", "chawal", "urad", "daal",
             "bacteria", "microscope", "cheeni", "gas", "carbon", "dioxide", "bulbule", "gaadhe", "phans", "phool",
             "naram", "spongy", "acid", "khatti", "garmi", "fridge", "thand", "nahi", "boond", "laakhon", "jeev",
             "badon", "rubber", "band", "subah", "kachcha", "chakhna", "grinder", "chulha", "mat", "hawa", "bilkul",
             "sahi", "shaabaash"}
ASSETS = {
    "idlibkk": ("File:Idli with Sambar - Tamil Nadu Restaurant, Bangkok (2025).jpg", "CC BY 4.0", "Chainwit."),
    "batter": ("File:Dosa batter.jpg", "Public domain", "Pamri"),
    "batter2": ("File:Dosa batter2.jpg", "Public domain", "Pamri"),
    "idlitea": ("File:Breakfast idli sambar.jpg", "CC0", "PrasanthR"),
    "idlipan": ("File:Idli coocker.JPG", "Public domain", "Bhaskaranaidu"),
    "leuco": ("File:Leuconostoc mesenteroides Gram Staining.jpg", "CC0", "Ajay Kumar Chaurasiya"),
    "lacto": ("File:L. reuteri.jpg", "CC BY 4.0", "Anastasiia Dmytriv"),
    "urad": ("File:Peeled urad beans.jpg", "CC0", "BaluBFA12"),
    "rice": ("File:Basmati Rice India, raw.jpg", "CC BY 2.0", "cookbookman17"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {2: 13, 9: 11, 10: 11, 11: 3}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {2: 0.9, 9: 0.9}   # per-line speeds
HOLD = {"hook": 0.08, "tease": 0.08, "soak": 0.08, "microbe": 0.08, "eat": 0.08, "rise": 0.08, "soft": 0.08,
        "warm": 0.08, "twist": 0.08, "home": 0.08, "safe": 0.08, "quiz": 1.25, "answer": 0.08}   # short holds keep it under 58 s


def music_hits(tl, kw):
    return [kw(tl, "rise", "phool"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kaise"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "soak", "bhige"))
    put(M.pop(0.12), kw(tl, "soak", "urad"))
    put(M.whoosh(0.12), kw(tl, "soak", "raat"))
    put(M.whoosh(0.14), kw(tl, "microbe", "nanhe"))
    put(M.ding(0.12), kw(tl, "microbe", "microscope"))
    put(M.pop(), kw(tl, "eat", "cheeni"))
    put(M.pop(0.12), kw(tl, "eat", "gas"))
    put(M.ding(0.1), kw(tl, "eat", "carbon"))
    put(M.pop(0.12), kw(tl, "rise", "bulbule"))
    put(M.whoosh(0.14), kw(tl, "rise", "phool"))
    put(M.pop(), kw(tl, "soft", "naram"))
    put(M.pop(0.12), kw(tl, "soft", "khatti"))
    put(M.pop(), kw(tl, "warm", "garmi"))
    put(M.whoosh(0.12), kw(tl, "warm", "fridge"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.ding(0.14), kw(tl, "twist", "laakhon"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.click(0.4), kw(tl, "home", "rubber"))
    put(M.ding(0.12), kw(tl, "home", "subah"))
    put(M.boom(0.12), kw(tl, "safe", "kachcha"))
    put(M.pop(0.12), kw(tl, "safe", "grinder"))
    put(M.pop(0.12), kw(tl, "safe", "chulha"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "nanhe"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "hawa"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
