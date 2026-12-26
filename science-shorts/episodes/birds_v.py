"""Short: "Panchhi V shape mein kyun udte hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- Big birds such as geese and cranes often fly in a V on long trips. Audubon magazine, "Why Do Birds Fly in a V
  Formation? Breaking Down a Brilliant Migration Hack" (K. Little, 1 May 2026): Canada geese are the best-known V
  flyers, and "cranes, cormorants, ducks, swans, and pelicans are also known to use this strategy".
- India link: bar-headed geese cross the Himalayas and spend the winter in India. University of Exeter news, "Study
  reveals why geese adopt a 'roller coaster strategy' to combat life's highs and lows" (16 January 2015): the geese
  fly across the Himalayas "from their breeding grounds in Mongolia to their wintering grounds in South-eastern Tibet
  or India". (The video says only that these geese come to India in winter over the Himalayas; it does not claim
  anything about their V.)
- Air coming off a flying bird's wingtip swirls and rises (upwash); a bird flying a little behind and to the side
  rides this rising air and saves energy. Audubon (above): "the upwash created by the bird in front provides lift to
  the bird directly behind, reducing how much it needs to flap"; studies suggest savings of up to 10-14 percent for
  trailing birds. National Geographic, Phenomena, "Birds That Fly in a V Formation Use An Amazing Trick" (E. Yong,
  15 January 2014): each wingtip sheds a swirling vortex; air rises off the top of it (upwash), and a bird that
  sits in that upwash gets free lift.
- 2014 study: northern bald ibises time their wing flaps to catch the rising air. S. J. Portugal et al., "Upwash
  exploitation and downwash avoidance by flap phasing in ibis formation flight", Nature 505, 399-402 (2014), Royal
  Veterinary College (RVC research repository record); National Geographic (above): the ibises fly where the theory
  predicts and time their flapping so their wingtips follow the path of the bird ahead.
- The bird at the front works hardest and gets tired, and the birds take turns at the front. Audubon (above): the
  lead goose "grows tired from forging the way for the others" and is replaced by a trailing bird; "researchers
  found that flocks of Northern Bald Ibis took turns frequently".
- Home activity: with a grown-up, on a winter morning, look up from an open place for birds flying in a V. Safety:
  never go near water alone (said simply; no hunters or injured birds are shown).
- The V of birds with swirling arrows, the wing-beat waves and the icons are DIAGRAMS / drawings, not photos.

Photos and clips: Wikimedia Commons (public domain, CC0, CC BY), each licence checked; full credits in
episodes/birds_v_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Panchhi V shape mein kyun udte hain?"
OUT_NAME = "panchhi_v_shape_mein_kyun_udte_hain.mp4"
SLUG = "birds_v"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Panchhi V shape mein kyun udte hain?",
     "पंछी वी शेप में क्यों उड़ते हैं?"),
    ("tease", "Iska raaz hawa mein hai! End mein quiz bhi hai!",
     "इसका राज हवा में है! एंड में क्विज भी है!"),
    ("who", "Hans aur saras jaise bade panchhi lambe safar par V mein udte hain!",
     "हंस और सारस जैसे बड़े पंछी लंबे सफर पर वी में उड़ते हैं!"),
    ("india", "Sir par dhaariyon waale hans sardi mein Himalaya paar karke Bharat aate hain!",
     "सिर पर धारियों वाले हंस सर्दी में हिमालय पार करके भारत आते हैं!"),
    ("wing", "Udte panchhi ke pankh ke sire se hawa ghoomkar upar uthti hai!",
     "उड़ते पंछी के पंख के सिरे से हवा घूमकर ऊपर उठती है!"),
    ("lift", "Bagal waala panchhi thoda peeche udkar isi hawa se kam thakta hai!",
     "बगल वाला पंछी थोड़ा पीछे उड़कर इसी हवा से कम थकता है!"),
    ("study", "Vaigyanikon ne dekha, ibis panchhi pankh bhi sahi pal par maarte hain!",
     "वैज्ञानिकों ने देखा, आइबिस पंछी पंख भी सही पल पर मारते हैं!"),
    ("front", "Sabse aage waala panchhi sabse zyada mehnat karta hai!",
     "सबसे आगे वाला पंछी सबसे ज्यादा मेहनत करता है!"),
    ("twist", "Kya aap jaante ho? Aage waala panchhi thak jaaye, toh woh peeche aa jaata hai aur doosra aage aata hai, baari baari!",
     "क्या आप जानते हो? आगे वाला पंछी थक जाए, तो वो पीछे आ जाता है और दूसरा आगे आता है, बारी बारी!"),
    ("home", "Ghar par dekho! Sardi ki subah, badon ke saath aasmaan mein V dhoondho!",
     "घर पर देखो! सर्दी की सुबह, बड़ों के साथ आसमान में वी ढूंढो!"),
    ("safe", "Dhyaan rakho, paani ke paas kabhi akele mat jaana!",
     "ध्यान रखो, पानी के पास कभी अकेले मत जाना!"),
    ("quiz", "Quiz time! Sabse zyada mehnat kaun karta hai, aage waala ya peeche waala?",
     "क्विज टाइम! सबसे ज्यादा मेहनत कौन करता है, आगे वाला या पीछे वाला?"),
    ("answer", "Bilkul sahi! Aage waala panchhi! Shaabaash!",
     "बिल्कुल सही! आगे वाला पंछी! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"panchhi", "v", "shape", "raaz", "hawa", "quiz", "hans", "saras", "bade", "lambe", "safar",
             "dhaariyon", "sardi", "himalaya", "bharat", "pankh", "sire", "ghoomkar", "upar", "uthti", "bagal",
             "peeche", "kam", "thakta", "vaigyanikon", "ibis", "sahi", "pal", "aage", "zyada", "mehnat", "thak",
             "doosra", "baari", "ghar", "subah", "badon", "aasmaan", "dhoondho", "paani", "akele", "bilkul",
             "shaabaash"}
ASSETS = {
    "v_sandhill": ("File:Large vees of sandhill cranes in flight (08ba3932-556a-403a-b745-477574135768).jpg", "Public domain", "NPS Photo / Tim Rains"),
    "v_snow": ("File:Flight of geese.jpg", "CC BY 2.0", "Gilles Gonthier from Canada"),
    "v_whoop": ("File:Whooping cranes in flight (6001743871).jpg", "Public domain", "USFWS Mountain-Prairie"),
    "v_bhpair": ("File:A Pair of Bar-Headed Geese in Flight (50900564713).jpg", "CC BY 2.0", "Hari K Patibanda"),
    "v_dhaul": ("File:Bar-headed Goose, in front of the Dhauladhar (40913459332).jpg", "CC BY 2.0", "Mike Prince"),
    "v_greylag": ("File:Greylag goose flying at lake Sieglarer See.jpg", "CC BY 4.0", "WikiMartinuss"),
    "v_ibis": ("File:Northern Bald Ibis in flight. Geronticus eremita - Flickr - gailhampshire.jpg", "CC BY 2.0", "gailhampshire from Cradley, Malvern, U.K"),
    "v_meyghan": ("File:Eurasian Cranes migrating to Meyghan Salt Lake.jpg", "CC BY 3.0", "Hamid Hajihusseini"),
    "v_heading": ("File:Heading Home (8045144903).jpg", "CC BY 2.0", "Tony Hisgett from Birmingham, UK"),
}
CLIPS = {
    "V-formation-2016-12-2-tokyoarea.webm": ("CC BY 4.0", "Nesnad"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {0: 0.95, 12: 0.92}   # per-line speeds: slower brings back the dropped "bilkul sahi" (line 12)
HOLD = {"hook": 0.1, "tease": 0.1, "who": 0.2, "india": 0.2, "wing": 0.2, "lift": 0.25, "study": 0.2,
        "front": 0.2, "twist": 0.2, "home": 0.15, "safe": 0.15, "quiz": 1.4, "answer": 0.2}


def music_hits(tl, kw):
    return [kw(tl, "wing", "uthti"), kw(tl, "twist", "baari")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "shape"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)
    put(M.pop(), kw(tl, "tease", "hawa"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "who", "hans"))
    put(M.pop(0.12), kw(tl, "who", "saras"))
    put(M.whoosh(0.12), kw(tl, "who", "v"))
    put(M.pop(), kw(tl, "india", "dhaariyon"))
    put(M.whoosh(0.12), kw(tl, "india", "himalaya"))
    put(M.ding(0.12), kw(tl, "india", "bharat"))
    put(M.whoosh(0.12), kw(tl, "wing", "sire"))
    put(M.ding(0.12), kw(tl, "wing", "uthti"))
    put(M.pop(), kw(tl, "lift", "bagal"))
    put(M.whoosh(0.1), kw(tl, "lift", "hawa"))
    put(M.ding(0.12), kw(tl, "lift", "kam"))
    put(M.pop(), kw(tl, "study", "ibis"))
    put(M.click(0.3), kw(tl, "study", "sahi"))
    put(M.pop(), kw(tl, "front", "aage"))
    put(M.boom(0.14), kw(tl, "front", "mehnat"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.12), kw(tl, "twist", "peeche"))
    put(M.whoosh(0.12), kw(tl, "twist", "doosra"))
    put(M.ding(0.14), kw(tl, "twist", "baari"))
    put(M.pop(), kw(tl, "home", "ghar"))
    put(M.pop(), kw(tl, "home", "dhoondho"))
    put(M.pop(), kw(tl, "safe", "paani"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(2):
        put(M.pop(0.12), kw(tl, "quiz", "aage") + 0.1 + i * 0.6, pan=-0.3 + 0.6 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
