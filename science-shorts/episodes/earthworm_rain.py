"""Short: "Baarish mein kenchua bahar kyun aa jaata hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- After heavy rain many earthworms come up onto paths, roads and lawns.
  Scientific American, "Why Do Earthworms Surface After Rain?" (Carly Porter, AccuWeather, 14 Apr 2011);
  The Nature Conservancy, "The Real Reason You See Earthworms After Rain" (Matthew L. Miller, 15 Apr 2019, updated
  10 Apr 2025): worms trapped on sidewalks, patios and roads after rain.
- Earthworms have no lungs; they breathe through their skin, and the skin must stay moist.
  Scientific American (above), Dr Chris Lowe, University of Central Lancashire: "earthworms breathe through their skins
  and actually require moisture in the soil to do so". The Nature Conservancy (above): worms lack lungs.
  Penn State Extension, "Earthworms" (Sjoerd Duiker and Richard Stehouwer, 2013): earthworms absorb and lose moisture
  through their skin.
- Why they come up: ideas, and scientists are not fully sure.
  (1) To get away from waterlogged soil (the old "drowning" idea; disputed, many worms survive under water for days).
  (2) Wet ground lets them travel much farther across the surface than through soil (Chris Lowe, above; The Nature
  Conservancy: many earthworm and soil experts favour migration).
  (3) Raindrops drumming on the soil may feel like the vibrations of a digging mole (Prof. Josef Gorres, University of
  Vermont, in Scientific American; The Nature Conservancy notes, with Prof. Thea Whitman, University of Wisconsin, that
  this has never been shown in laboratory tests). The voice says only "boondon ki thap thap", no predators.
  No single answer yet: The Nature Conservancy (above); the voice says "abhi koi pakka nahi jaanta".
- Above ground in the sun they dry out: The Nature Conservancy (above): "most of the time, they would dehydrate if
  they were above ground"; Penn State (above): in dry soil worms go deeper, or die.
- Good for the soil and for farmers: Penn State Extension (above): vertical burrows are points of entry for quick water
  infiltration, and better porosity improves the exchange of gases with the air; worms pull crop residue to their
  burrows; earthworm casts have more available nitrogen, phosphorus, potassium and calcium than the soil around;
  they "play a pivotal role in maintaining the productivity of our soils" (crop growth increased after earthworms came).
- Home activity (with a grown-up): after rain, look for earthworms on a path; if one is stuck on a dry path, lift it
  gently with a leaf onto soil; never squeeze or hurt it; wash hands afterwards.

PHOTOS: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS and in
earthworm_rain_credits.txt, plus one real video clip (CLIPS), saved as a frame sequence assets/earthworm_rain/wclip_000.jpg
... None of them is used in an earlier Short (the photos of rain_smell, snail_shell and ant_line are not reused).
No fishing bait, no worms cut, stepped on or eaten, no birds eating worms. The breathing-skin picture, the three ideas,
the soil tunnels and the leaf-lift are labelled drawings (DIAGRAM) over or beside real photos.
"""
TITLE = "Baarish mein kenchua bahar kyun aa jaata hai?"
OUT_NAME = "baarish_mein_kenchua_bahar_kyun_aa_jaata_hai.mp4"
SLUG = "earthworm_rain"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Baarish mein kenchua bahar kyun aa jaata hai?",
     "बारिश में केंचुआ बाहर क्यों आ जाता है?"),
    ("tease", "Vaigyanik bhi pata laga rahe hain! End mein quiz bhi hai!",
     "वैज्ञानिक भी पता लगा रहे हैं! एंड में क्विज भी है!"),
    ("rain", "Tez baarish ke baad, bahut saare kenchue raaston aur ghaas par aa jaate hain!",
     "तेज बारिश के बाद, बहुत सारे केंचुए रास्तों और घास पर आ जाते हैं!"),
    ("skin", "Kenchue ke phephde nahi hote! Woh apni geeli chamdi se saans leta hai!",
     "केंचुए के फेफड़े नहीं होते! वो अपनी गीली चमड़ी से सांस लेता है!"),
    ("ideas", "Kuch kehte hain, paani bhari mitti se bachne, ya geeli zameen par door ghoomne ke liye!",
     "कुछ कहते हैं, पानी भरी मिट्टी से बचने, या गीली जमीन पर दूर घूमने के लिए!"),
    ("drum", "Kuch kehte hain, boondon ki thap thap se! Abhi koi pakka nahi jaanta!",
     "कुछ कहते हैं, बूंदों की थप थप से! अभी कोई पक्का नहीं जानता!"),
    ("twist", "Kya aap jaante ho? Kenchua kisaan ka dost hai!",
     "क्या आप जानते हो? केंचुआ किसान का दोस्त है!"),
    ("soil", "Uski surangon se hawa paani andar jaata hai, aur patte khaad ban jaate hain!",
     "उसकी सुरंगों से हवा पानी अंदर जाता है, और पत्ते खाद बन जाते हैं!"),
    ("home", "Ghar par dekho! Baarish ke baad, badon ke saath raaste par kenchua dhoondho!",
     "घर पर देखो! बारिश के बाद, बड़ों के साथ रास्ते पर केंचुआ ढूंढो!"),
    ("home", "Dhoop mein woh sookh jaata hai, toh patte se use mitti par rakh do, aur haath dho lo!",
     "धूप में वो सूख जाता है, तो पत्ते से उसे मिट्टी पर रख दो, और हाथ धो लो!"),
    ("quiz", "Quiz time! Kenchua saans kaise leta hai, naak se, ya apni chamdi se?",
     "क्विज टाइम! केंचुआ सांस कैसे लेता है, नाक से, या अपनी चमड़ी से?"),
    ("answer", "Bilkul sahi, apni geeli chamdi se! Shaabaash!",
     "बिल्कुल सही, अपनी गीली चमड़ी से! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'baarish', 'badon', 'bilkul', 'chamdi', 'door', 'dost', 'dhoop', 'geeli', 'haath', 'hawa', 'kenchua',
             'kenchue', 'khaad', 'kisaan', 'mitti', 'pakka', 'patte', 'phephde', 'quiz', 'sahi', 'saans', 'shaabaash',
             'sookh', 'surangon', 'thap', 'vaigyanik', 'ghaas'}
ASSETS = {
    "wetpath": ("File:Lumbricidae earthworm on wet asphalt in Dnipro by baby-bear.org 01.jpg", "CC BY 4.0",
                "Natalka Ukraine (baby-bear.org)"),
    "rainfall": ("File:Nature image photo.jpg", "CC0", "Viveka Ravichandran V"),
    "road": ("File:Worm in Austria.jpg", "CC BY 4.0", "Tiia Monto"),
    "grassy": ("File:PikiWiki Israel 30660 Lumbricus terrestris.jpg", "CC BY 2.5", "Dror Feitelson"),
    "shiny": ("File:Lumbricus terrestris (26559560801).jpg", "CC BY 2.0", "Donald Hobern from Copenhagen, Denmark"),
    "closeup": ("File:Winterregenwurm.jpg", "CC0", "Rhetos"),
    "soilworm": ("File:Lumbricus terrestris 01 by-dpc.jpg", "CC BY 3.0", "David Perez"),
    "casts": ("File:Megascolecidae India.jpg", "Public domain", "Elapied (original uploader, French Wikipedia)"),
    "farm": ("File:Paddy fields with background of coconut tree.jpg", "CC0", "Karthika Manikandan"),
    "burrow": ("File:Earthworm - L. terrestris permanent vertical burrow.jpg", "Public domain",
               "North Appalachian Experimental Watershed, USDA-Agricultural Research Service, Coshocton, Ohio"),
}
CLIPS = {
    "Lumbricidae earthworm on wet asphalt in Dnipro by baby-bear.org 02.webm": ("CC BY 4.0",
                                                                               "Natalka Ukraine (baby-bear.org)"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {5: 3, 10: 3, 11: 3}      # 5: no extra word at the start; 10: "quiz time" / "kenchua" clear; 11: "apni" kept
F5_SPEEDS = {8: 0.9, 9: 0.9, 11: 0.9}  # 8: "ghar" kept; 9: "use" kept; 11: "apni" kept
HOLD = {'hook': 0.1, 'tease': 0.1, 'rain': 0.1, 'skin': 0.1, 'ideas': 0.1, 'drum': 0.1, 'twist': 0.1, 'soil': 0.1, 'home': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "skin", "phephde"), kw(tl, "twist", "kya")]


def kw2(tl, scene, n, word):
    """Time of a caption word in the n-th line after a scene's first line (build.kw looks only at the first)."""
    l = tl["lines"][tl["scenes"][scene]["line"] + n]
    for w in l["words"]:
        if "".join(c for c in w["w"].lower() if c.isalnum()).startswith(word):
            return w["s"]
    return l["s"]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.pop(0.12), kw(tl, "tease", "vaigyanik"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.1), kw(tl, "rain", "baarish"))
    put(M.pop(), kw(tl, "rain", "raaston"))
    put(M.pop(0.12), kw(tl, "rain", "ghaas"))
    put(M.boom(0.12), kw(tl, "skin", "phephde"))
    put(M.ding(0.12), kw(tl, "skin", "chamdi"))
    put(M.pop(), kw(tl, "ideas", "paani"), pan=-0.3)
    put(M.whoosh(0.12), kw(tl, "ideas", "door"), pan=0.3)
    put(M.pop(), kw(tl, "drum", "boondon"))
    put(M.pop(0.1), kw(tl, "drum", "thap"))
    put(M.ding(0.12), kw(tl, "drum", "pakka"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.boom(0.12), kw(tl, "twist", "kisaan"))
    put(M.pop(), kw(tl, "soil", "surangon"))
    put(M.whoosh(0.1), kw(tl, "soil", "hawa"))
    put(M.ding(0.12), kw(tl, "soil", "khaad"))
    put(M.pop(), kw(tl, "home", "baarish"))
    put(M.pop(0.12), kw(tl, "home", "badon"))
    put(M.pop(), kw2(tl, "home", 1, "dhoop"))
    put(M.whoosh(0.1), kw2(tl, "home", 1, "patte"))
    put(M.pop(0.12), kw2(tl, "home", 1, "haath"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "naak"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "chamdi"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.pop(0.12), kw(tl, "answer", "chamdi"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
