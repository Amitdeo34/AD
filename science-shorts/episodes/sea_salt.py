"""Short: "Samundar ka paani khaara kyun?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - rain falling on land is slightly acidic, so it slowly breaks down (erodes) rocks; the dissolved bits (ions,
    "salts") are carried by streams and rivers to the ocean (NOAA National Ocean Service, "Why is the ocean salty?":
    "Rainwater that falls on land is slightly acidic, so it erodes rocks"; USGS Water Science School, "Why is the
    ocean salty?")
  - hydrothermal vents on the sea floor also add salts / dissolved minerals to the ocean (NOAA National Ocean
    Service, "Why is the ocean salty?"; USGS Water Science School)
  - the sun evaporates water from the sea, but the salt stays behind (NASA Aquarius/SMAP "Salinity" overview:
    "Evaporation of water from this area leaves behind large amounts of salt"; USGS Water Science School)
  - sea water is about 3.5 percent salt, about 35 parts per thousand: about 35 grams in a kilogram, said as
    "ek litre mein lagbhag 35 gram" (NOAA "Why is the ocean salty?": average salinity about 35 parts per thousand;
    USGS: "about 35 of 1,000 (3.5%) of the weight of seawater comes from the dissolved salts"; NASA Salinity:
    "About 3.5% of seawater is dissolved salt"); never drink sea water (safety line)
  - river water does not taste salty because rain keeps refilling rivers with fresh water and they keep flowing,
    so the little salt they carry does not build up (NOAA National Ocean Service, "Why are rivers not salty?":
    "Rain replenishes freshwater in rivers and streams, so they don't taste salty")
  - twist: Gujarat makes most of India's salt (almost three quarters), from sea water and underground salty water
    dried in the sun in evaporation ponds (NASA Earth Observatory, "India's Largest Salt Producer", 2019; Indian
    Bureau of Mines, Indian Minerals Yearbook, "Salt": made mainly by solar evaporation of sea water and brine)
  - ghar par dekho, with a grown-up: salty water in a plate left in the sun dries and leaves salt crystals (safe,
    with an adult; no tasting of sea water)

Photos: a tropical beach in the Andaman Islands (hook), sea salt crystals close-up, a river fading into the ocean (photo from the International Space Station), a
black smoker hydrothermal vent (NOAA), sea water evaporating in salt pans, a salt farm in the Little Rann of
Kutch, Gujarat; three real Commons clips (Pacific Ocean waves; rain moving over the rocks of the Grand Canyon, a
time-lapse; a clear river flowing over stones), saved as frame sequences assets/sea_salt/<key>_000.jpg ...
(see CLIPS). Clean graphics on top: the sun, vapour lines, salt grains, arrows, labels, a bar chart, a plate
diagram, ticks. No faces drawn, nothing scary.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below. "35" is said as "पैंतीस".
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Samundar ka paani khaara kyun?"
OUT_NAME = "samundar_ka_paani_khaara_kyun.mp4"
SLUG = "sea_salt"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Samundar ka paani khaara kyun hota hai?",
     "समुंदर का पानी खारा क्यों होता है?"),
    ("tease", "Namak kahaan se aaya? End mein quiz bhi hai!",
     "नमक कहां से आया? एंड में क्विज भी है!"),
    ("rain", "Baarish ka paani halka sa acidic hota hai, wo chattaanon se namak ghol leta hai!",
     "बारिश का पानी हल्का सा एसिडिक होता है, वो चट्टानों से नमक घोल लेता है!"),
    ("river", "Nadiyan ye namak bahaa kar samundar tak le jaati hain!",
     "नदियां ये नमक बहा कर समुंदर तक ले जाती हैं!"),
    ("vents", "Samundar ke neeche garam paani ke jharne bhi namak milaate hain!",
     "समुंदर के नीचे गरम पानी के झरने भी नमक मिलाते हैं!"),
    ("sun", "Sooraj paani ko bhaap bana kar uda deta hai, par namak wahin reh jaata hai!",
     "सूरज पानी को भाप बना कर उड़ा देता है, पर नमक वहीं रह जाता है!"),
    ("amount", "Samundar ke ek litre paani mein lagbhag 35 gram namak hota hai, isliye ise kabhi mat piyo!",
     "समुंदर के एक लीटर पानी में लगभग पैंतीस ग्राम नमक होता है, इसलिए इसे कभी मत पियो!"),
    ("fresh", "Nadi ka paani meetha lagta hai, kyunki usmein bahut kam namak hota hai!",
     "नदी का पानी मीठा लगता है, क्योंकि उसमें बहुत कम नमक होता है!"),
    ("twist", "Kya aap jaante ho? Bharat ka sabse zyaada namak Gujarat mein banta hai, khaare paani ko dhoop mein sukha kar!",
     "क्या आप जानते हो? भारत का सबसे ज्यादा नमक गुजरात में बनता है, खारे पानी को धूप में सुखा कर!"),
    ("home", "Ghar par dekho, kisi bade ke saath! Plate mein namak ka paani dhoop mein rakho, namak ke daane ban jaayenge!",
     "घर पर देखो, किसी बड़े के साथ! प्लेट में नमक का पानी धूप में रखो, नमक के दाने बन जाएंगे!"),
    ("quiz", "Quiz time! Samundar ka paani ud jaata hai, to peeche kya bachta hai?",
     "क्विज टाइम! समुंदर का पानी उड़ जाता है, तो पीछे क्या बचता है?"),
    ("answer", "Namak! Paani udta hai, namak reh jaata hai!",
     "नमक! पानी उड़ता है, नमक रह जाता है!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"samundar", "paani", "khaara", "kyun", "namak", "quiz", "baarish", "acidic", "chattaanon", "nadiyan",
             "garam", "jharne", "sooraj", "bhaap", "wahin", "35", "gram", "mat", "meetha", "kam",
             "gujarat", "dhoop", "bade", "daane"}
ASSETS = {
    "beach": ("File:Havelock Island, Radhanagar Beach, tropical bliss, Andaman Islands.jpg", "CC BY 4.0",
              "Vyacheslav Argenberg"),
    "macro": ("File:Sea Salt - Macro (51840172425).jpg", "CC BY 2.0", "ajay_suresh"),
    "mouth": ("File:ISS-45 StoryOfWater, River Fades Into Ocean - Rio Soto La Marina, Mexico.jpg", "Public domain",
              "NASA/Kjell Lindgren"),
    "vent": ("File:Blacksmoker in Atlantic Ocean.jpg", "Public domain",
             "P. Rona / OAR/National Undersea Research Program (NURP); NOAA"),
    "evap": ("File:Evaporating Sea Water for Salt.jpg", "CC BY 4.0", "Boboswrench"),
    "rann": ("File:Salt farm inside Little Rann of Kutch.jpg", "CC0", "Fenomenon123"),
}
# real clips: frame sequences assets/sea_salt/<key>_000.jpg (12 frames a second), cut from these Commons videos
CLIPS = {
    "Pacific Ocean at Arena Cove - April 2023 - Sarah Stierch.webm": ("CC BY 4.0", "Missvain"),
    "Rain Moving Through Grand Canyon National Park (9281641242).webm": ("Public domain", "Grand Canyon NPS"),
    "Nerang River at Numinbah Valley, Queensland.webm": ("CC0", "Shiftchange"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 5: 11, 10: 3, 11: 3}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {11: 0.9}                        # per-line speeds
HOLD = {"hook": 0.3, "rain": 0.2, "river": 0.2, "vents": 0.2, "sun": 0.3, "amount": 0.3, "fresh": 0.2, "twist": 0.3,
        "home": 0.2, "quiz": 1.6, "answer": 0.2}


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "sun", "namak"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "khaara"))
    put(M.boom(0.18), kw(tl, "hook", "kyun"))                        # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "kahaan"))                   # the "?" card pulls out
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "rain", "acidic"))
    put(M.scan(0.4, 0.05), kw(tl, "rain", "chattaanon"))             # ring on the rocks
    put(M.ding(0.12), kw(tl, "rain", "namak"))
    put(M.whoosh(0.12), kw(tl, "river", "bahaa"))                    # the flow arrow
    put(M.pop(), kw(tl, "river", "samundar"))
    put(M.whoosh(0.12), kw(tl, "vents", "neeche"))                   # the "?" card pulls out
    put(M.pop(), kw(tl, "vents", "garam"))
    put(M.whoosh(0.1), kw(tl, "sun", "bhaap"))                       # vapour rises
    put(M.ding(0.12), kw(tl, "sun", "namak"))
    put(M.scan(0.5, 0.05), kw(tl, "amount", "35"))                   # the counter
    put(M.boom(0.18), kw(tl, "amount", "mat"))                       # cross
    put(M.pop(), kw(tl, "fresh", "meetha"))
    put(M.pop(), kw(tl, "fresh", "kam"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "bharat"))
    put(M.ding(0.12), kw(tl, "twist", "gujarat"))
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.scan(0.4, 0.05), kw(tl, "home", "dhoop"))                  # the water dries
    put(M.ding(0.12), kw(tl, "home", "daane"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "kya"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "kya") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "namak"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
