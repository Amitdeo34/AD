"""Short: "Surajmukhi sooraj ki taraf kyun ghoomta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - Atamian HS, Creux NM, Brown EA, Garner AG, Blackman BK, Harmer SL (2016), "Circadian regulation of sunflower
    heliotropism, floral orientation, and pollinator visits", Science 353(6299): 587-590 (UC Davis, UC Berkeley,
    University of Virginia)
  - young plants track the sun: "Growing sunflowers begin the day with their heads facing east, swing west through
    the day" and "turn back to the east at night" (UC Davis News, "Sunflowers Move by the Clock", 4 August 2016)
  - how: "the east side of the stem grew more rapidly than the west side" during the day, and the west side grows
    more at night (UC Davis News; the paper: "antiphasic patterns of elongation on the east and west sides of the
    stem")
  - inner clock: the night-time turn back east is "controlled by the circadian clock" (UC Davis News); "circadian
    regulation of directional growth pathways" (the paper's abstract) -> "paudhe ki apni andar ki ghadi"
  - twist: as the plants mature, "the plants stop moving during the day and settle down facing east" (UC Davis News)
  - bees: "the east-facing sunflowers heated up more quickly in the morning" and "attracted five times as many
    pollinating insects" as west-facing ones; "Bees like warm flowers" (Stacey Harmer, UC Davis News) ->
    "subah jaldi garam ... zyaada madhumakkhiyan" (the "five times" number is left out)
  - ghar par karke dekho: with a grown-up, sow a sunflower seed in a pot in a sunny spot and watch which way the young
    plant leans during the day
  - left out: the gene names, plant heights, the "five times" figure

Photos (Wikimedia Commons, licences checked through the Commons API; see sunflower_credits.txt):
sunflower fields, young sunflower plants, a honey bee on a sunflower, sunrise over a field; the sun-path drawing is a
DIAGRAM drawn in code. No faces.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Surajmukhi sooraj ki taraf kyun ghoomta hai?"
OUT_NAME = "surajmukhi_sooraj_ki_taraf_kyun_ghoomta_hai.mp4"
SLUG = "sunflower"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Surajmukhi sooraj ki taraf kyun ghoomta hai?",
     "सूरजमुखी सूरज की तरफ क्यों घूमता है?"),
    ("tease", "Iske andar ek ghadi chhupi hai! End mein quiz bhi hai!",
     "इसके अंदर एक घड़ी छुपी है! एंड में क्विज भी है!"),
    ("day", "Chhote surajmukhi subah poorab dekhte hain, aur din bhar sooraj ke saath paschim ghoomte hain!",
     "छोटे सूरजमुखी सुबह पूरब देखते हैं, और दिन भर सूरज के साथ पश्चिम घूमते हैं!"),
    ("night", "Raat mein ye phir se poorab ki taraf ghoom jaate hain!",
     "रात में ये फिर से पूरब की तरफ घूम जाते हैं!"),
    ("stem", "Din mein tane ka poorab waala hissa zyaada badhta hai, aur raat mein paschim waala!",
     "दिन में तने का पूरब वाला हिस्सा ज्यादा बढ़ता है, और रात में पश्चिम वाला!"),
    ("clock", "Ye sab paudhe ki apni andar ki ghadi chalaati hai!",
     "ये सब पौधे की अपनी अंदर की घड़ी चलाती है!"),
    ("twist", "Kya aap jaante ho? Bade khile surajmukhi ghoomna band kar dete hain, aur poorab hi dekhte rehte hain!",
     "क्या आप जानते हो? बड़े खिले सूरजमुखी घूमना बंद कर देते हैं, और पूरब ही देखते रहते हैं!"),
    ("bees", "Poorab waale phool subah jaldi garam hote hain, aur un par zyaada madhumakkhiyan aati hain!",
     "पूरब वाले फूल सुबह जल्दी गरम होते हैं, और उन पर ज्यादा मधुमक्खियां आती हैं!"),
    ("home", "Ghar par karke dekho! Kisi bade ke saath, gamle mein surajmukhi ka beej bo kar dhoop mein rakho!",
     "घर पर करके देखो! किसी बड़े के साथ, गमले में सूरजमुखी का बीज बोकर धूप में रखो!"),
    ("lean", "Dhyaan se dekho, din mein chhota paudha kis taraf jhukta hai!",
     "ध्यान से देखो, दिन में छोटा पौधा किस तरफ झुकता है!"),
    ("quiz", "Quiz time! Khile hue surajmukhi zyaadatar kis disha mein dekhte hain?",
     "क्विज टाइम! खिले हुए सूरजमुखी ज्यादातर किस दिशा में देखते हैं?"),
    ("answer", "Poorab ki taraf! Yaani East!",
     "पूरब की तरफ! यानी ईस्ट!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"surajmukhi", "sooraj", "taraf", "kyun", "ghoomta", "ghadi", "chhupi", "quiz", "chhote", "subah",
             "poorab", "paschim", "ghoomte", "raat", "tane", "hissa", "zyaada", "badhta", "paudhe", "andar",
             "khile", "band", "garam", "madhumakkhiyan", "gamle", "beej", "dhoop", "paudha", "jhukta", "disha",
             "east"}
ASSETS = {
    "hero": ("File:Sunflower Fields.jpg", "CC0", "Wenchieh Yang"),
    "young": ("File:Flickr - Per Ola Wiberg ~ mostly away - small sunflowers ~ 07-07-07 (6).jpg", "CC BY 2.0", "Per Ola Wiberg"),
    "rows": ("File:Sunflower fields in eastern North Dakota (10163667153).jpg", "CC BY 2.0", "Robert Ashworth"),
    "bee": ("File:Starr-180129-1679-Helianthus annuus-flower with bee Apis melifera covered in pollen-Waikapu-Maui (25436010527).jpg", "CC BY 3.0 US", "Forest and Kim Starr"),
    "sunrise": ("File:Prairie sunrise (54763671513).jpg", "Public domain", "U.S. Fish and Wildlife Service - Midwest Region"),
    "sprout": ("File:Helianthus annuus sprouting.jpg", "Public domain", "Amada44"),
    "seedling": ("File:Budding Vancouver Sunflower (8736598935).jpg", "CC BY 2.0", "cogdogblog"),
    "field": ("File:Sunflower Field (7848091146).jpg", "CC BY 2.0", "Audrey"),
    "misty": ("File:Misty Morning 2 (229893249).jpeg", "CC BY 3.0", "Mark Howanessian"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 11, 1: 3, 11: 3}       # per-line seeds, chosen by speech-recognition checks (0: "taraf" clear; 1: "End mein quiz" closest; 11: with speed 0.9)
F5_SPEEDS = {11: 0.9}                 # per-line speeds (11: at 1.05 every take dropped "taraf")
HOLD = {"hook": 0.3, "day": 0.3, "night": 0.3, "stem": 0.3, "clock": 0.3, "twist": 0.4, "bees": 0.3,
        "home": 0.2, "lean": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "tease", "ghadi"), kw(tl, "twist", "poorab")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "sooraj"))
    put(M.boom(0.18), kw(tl, "hook", "ghoomta"))                     # the shake
    put(M.ding(0.12), kw(tl, "tease", "ghadi"))                      # clock appears
    put(M.ding(0.1), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "day", "subah"))
    put(M.whoosh(0.1), kw(tl, "day", "din"))                         # the sun starts across the sky
    put(M.ding(0.12), kw(tl, "day", "paschim"))
    put(M.pop(), kw(tl, "night", "raat"))
    put(M.whoosh(0.12), kw(tl, "night", "poorab"))                   # the plant swings back
    put(M.pop(), kw(tl, "stem", "tane"))
    put(M.scan(0.5, 0.05), kw(tl, "stem", "badhta"))
    put(M.whoosh(0.1), kw(tl, "stem", "raat"))
    put(M.pop(), kw(tl, "clock", "andar"))
    put(M.ding(0.1), kw(tl, "clock", "ghadi"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "bade"))
    put(M.boom(0.15), kw(tl, "twist", "ghoomna"))
    put(M.boom(0.2), kw(tl, "twist", "poorab"))
    put(M.pop(), kw(tl, "bees", "garam"))
    put(M.scan(0.5, 0.05), kw(tl, "bees", "madhumakkhiyan"))         # reticle on the bee
    put(M.ding(0.12), kw(tl, "bees", "madhumakkhiyan") + 0.3)
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.pop(), kw(tl, "home", "beej"), pan=-0.2)
    put(M.pop(), kw(tl, "home", "dhoop"), pan=0.2)
    put(M.pop(), kw(tl, "lean", "chhota"))
    put(M.ding(0.1), kw(tl, "lean", "jhukta"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "dekhte"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "dekhte") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on the wrong card
    put(M.whoosh(0.12), kw(tl, "answer", "east"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
