"""Short: "Sabse chhoti chidiya ke pankh kitne tez?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - wingbeats: ruby-throated hummingbirds "beat their wings around 53 times per second" (Smithsonian National
    Museum of Natural History, "Four Reasons Why There Is More to Hummingbirds Than Meets the Eye", 2022); the
    ruby-throated hummingbird's "wings beat about 70 times per second in direct flight and more than 200 times per
    second while diving" (Smithsonian's National Zoo and Conservation Biology Institute, Migratory Bird Center,
    "Hummingbirds"); the bee hummingbird's "tiny wings beat 80 times a second" (National Audubon Society, "Get to Know
    the Bee Hummingbird, the World's Smallest Bird") -> "lagbhag pachaas baar, ya usse bhi zyaada" (about 50-80
    beats a second in direct flight for these species)
  - hovering and backwards: "hummingbirds are the only vertebrates capable of sustained hovering (staying in one
    place during flight)"; "they can fly backward and upside-down as well" (Smithsonian's National Zoo);
    hummingbirds "can fly sideways, backward, and directly upwards like a drone" (Smithsonian NMNH)
  - the hum comes from the wings: the hum's timbre and loudness come from the oscillating aerodynamic forces of the
    flapping wings (Hightower BJ, Wijnings PWA, ... Lentink D (2021), "How oscillating aerodynamic forces explain
    the timbre of the hummingbird's hum and other animals in flapping flight", eLife 10: e63107, Stanford University)
  - smallest bird: "The bee hummingbird of Cuba weighs only 1.95 grams" (Smithsonian's National Zoo); "found only in
    Cuba", "less than two grams", "two and a quarter inches long" (Audubon) -> "wazan sirf lagbhag do gram"
  - nectar: hummingbirds "rely on a long, tube-like tongue to draw nectar into their mouths" (Smithsonian's National
    Zoo)
  - India: "The almost 340 species of hummingbirds are entirely restricted to the New World" (Smithsonian's National
    Zoo); sunbirds are "the African and Asian counterparts of the nectar-sipping hummingbirds of the Americas", with
    "similar morphology, coloration, behavior and ecological niches" (UC Berkeley News, 13 April 2026); "hummingbirds
    are more closely related to swifts and sunbirds are more closely related to crows", the similarities "evolved
    through convergent evolution" (UC Berkeley, Understanding Evolution, "Convergent evolution: It's for the
    birds"); the purple sunbird is found "through the Indian subcontinent", feeds "mainly on nectar" and "can take
    nectar by hovering like a hummingbird" but often perches (LUMS Biodiversity, Lahore University of Management
    Sciences, "Purple Sunbird") -> "Bharat mein hummingbird nahi hoti, par hamari shakkar khora chidiya bhi phoolon
    ka ras peeti hai"
  - ghar par dekho: watch a sunbird or a bee visit flowers, from a distance
  - left out: heart rate, the 200-beats dive figure, migration

Photos and clips (Wikimedia Commons, licences checked through the Commons API; see hummingbird_credits.txt):
hovering hummingbirds at flowers, a bee hummingbird, a purple sunbird in India, a bee on a flower.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Sabse chhoti chidiya ke pankh kitne tez?"
OUT_NAME = "sabse_chhoti_chidiya_ke_pankh_kitne_tez.mp4"
SLUG = "hummingbird"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Sabse chhoti chidiya ke pankh kitne tez?",
     "सबसे छोटी चिड़िया के पंख कितने तेज?"),
    ("tease", "Ye chidiya hawa mein ruk jaati hai! End mein quiz bhi hai!",
     "ये चिड़िया हवा में रुक जाती है! एंड में क्विज भी है!"),
    ("beat", "Hummingbird ek second mein lagbhag 50 baar, ya usse bhi zyaada pankh maarti hai!",
     "हमिंगबर्ड एक सेकंड में लगभग पचास बार, या उससे भी ज्यादा पंख मारती है!"),
    ("hover", "Itne tez pankhon se wo hawa mein ek hi jagah ruk jaati hai!",
     "इतने तेज पंखों से वो हवा में एक ही जगह रुक जाती है!"),
    ("hum", "Inhi tez pankhon se hummm jaisi awaaz aati hai!",
     "इन्हीं तेज पंखों से हम्म जैसी आवाज आती है!"),
    ("tiny", "Cuba ki bee hummingbird duniya ki sabse chhoti chidiya hai, wazan sirf lagbhag 2 gram!",
     "क्यूबा की बी हमिंगबर्ड दुनिया की सबसे छोटी चिड़िया है, वजन सिर्फ लगभग दो ग्राम!"),
    ("nectar", "Ye lambi jeebh se phoolon ka meetha ras peeti hai!",
     "ये लंबी जीभ से फूलों का मीठा रस पीती है!"),
    ("twist", "Kya aap jaante ho? Ye chidiya peeche ki taraf bhi ud sakti hai!",
     "क्या आप जानते हो? ये चिड़िया पीछे की तरफ भी उड़ सकती है!"),
    ("india", "Bharat mein hummingbird nahi hoti, par hamari shakkar khora chidiya bhi phoolon ka ras peeti hai!",
     "भारत में हमिंगबर्ड नहीं होती, पर हमारी शक्करखोरा चिड़िया भी फूलों का रस पीती है!"),
    ("home", "Ghar par dekho! Bageeche mein, door se, phoolon par aati shakkar khora ya madhumakkhi dhoondho!",
     "घर पर देखो! बगीचे में, दूर से, फूलों पर आती शक्करखोरा या मधुमक्खी ढूंढो!"),
    ("quiz", "Quiz time! Hummingbird ki hummm awaaz kahaan se aati hai?",
     "क्विज टाइम! हमिंगबर्ड की हम्म आवाज कहां से आती है?"),
    ("answer", "Uske tez pankhon se!",
     "उसके तेज पंखों से!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"sabse", "chhoti", "chidiya", "pankh", "tez", "hawa", "ruk", "quiz", "hummingbird", "second", "50",
             "zyaada", "jagah", "hummm", "awaaz", "cuba", "bee", "duniya", "2", "gram", "lambi", "jeebh", "phoolon",
             "meetha", "ras", "peeche", "ud", "bharat", "nahi", "shakkar", "khora", "bageeche", "door",
             "madhumakkhi", "dhoondho", "pankhon"}
ASSETS = {
    "rufous": ("File:Rufous Hummingbird 1.jpg", "CC BY 2.0", "Ed Dunens"),
    "balanced": ("File:Balanced diet.jpg", "CC BY 4.0", "overlandflyer"),
    "joy": ("File:Hummingbird Joy.jpg", "CC BY 4.0", "Ryedogaz"),
    "sword": ("File:Sword-billed hummingbird (male) at Guango Lodge, Ecuador (21310837273).jpg", "CC BY 2.0", "Andy Morffew"),
    "beeek2": ("File:Mellisuga helenae (16626749138).jpg", "CC BY 2.0", "Ekaterina Chernetsova (Papchinskaya) from Saint-Petersburg, Russia"),
    "beegail2": ("File:Bee Hummingbird Mellisuga helenae. male - Flickr - gailhampshire (2).jpg", "CC BY 2.0", "gailhampshire from Cradley, Malvern, U.K"),
    "dawn": ("File:Hummingbird at dawn (1340053167).jpg", "CC BY 2.0", "Patty O'Hearn Kickham"),
    "sunhari2": ("File:Purple Sunbird, eclipse plumage male, Chincholi, Telangana (50133808342).jpg", "CC BY 2.0", "Hari K Patibanda"),
    "sunhari1": ("File:A Purple Sunbird enjoying the sweetness of the flowers (49639862006).jpg", "CC BY 2.0", "Hari K Patibanda"),
    "docker": ("File:Pollinationn.jpg", "CC BY 2.0", "Louise Docker"),
}
CLIPS = {
    "Hummingbird feeding closeup 2000fps.webm": ("Public domain", "HopefullyUsefulContribution"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 11, 6: 11, 9: 11, 10: 3, 11: 3}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {9: 0.9, 11: 0.9}                        # per-line speeds
HOLD = {"hook": 0.3, "beat": 0.3, "hover": 0.3, "hum": 0.4, "tiny": 0.3, "nectar": 0.3, "twist": 0.4,
        "india": 0.3, "home": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "beat", "lagbhag"), kw(tl, "twist", "peeche")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "pankh"))
    put(M.whoosh(0.12), kw(tl, "hook", "pankh") + 0.05)              # wing streaks
    put(M.boom(0.18), kw(tl, "hook", "tez"))                         # the shake
    put(M.scan(0.5, 0.05), kw(tl, "tease", "ruk"))                   # lock ring
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "beat", "second"))                           # timer
    put(M.pop(0.14), kw(tl, "beat", "lagbhag"))
    put(M.ding(0.12), kw(tl, "beat", "zyaada"))
    put(M.pop(), kw(tl, "hover", "hawa"))
    put(M.scan(0.5, 0.05), kw(tl, "hover", "jagah"))                 # lock ring
    put(M.pop(), kw(tl, "hum", "tez"))
    put(M.boom(0.16), kw(tl, "hum", "hummm"))                        # HUMMM
    put(M.pop(), kw(tl, "tiny", "cuba"))
    put(M.scan(0.5, 0.05), kw(tl, "tiny", "sabse"))                  # ring on the bird
    put(M.boom(0.2), kw(tl, "tiny", "wazan"))                        # 2 GRAM stamp
    put(M.pop(), kw(tl, "nectar", "jeebh"), pan=-0.3)
    put(M.scan(0.4, 0.05), kw(tl, "nectar", "phoolon"))
    put(M.ding(0.12), kw(tl, "nectar", "meetha"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.14), kw(tl, "twist", "peeche") + 0.2)             # backward arrow
    put(M.ding(0.12), kw(tl, "twist", "ud"))
    put(M.pop(), kw(tl, "india", "bharat"))
    put(M.boom(0.14), kw(tl, "india", "nahi"))                       # cross
    put(M.whoosh(0.12), kw(tl, "india", "shakkar") - 0.25)           # sunbird card
    put(M.ding(0.12), kw(tl, "india", "phoolon"))
    put(M.pop(), kw(tl, "home", "bageeche"), pan=-0.3)
    put(M.pop(), kw(tl, "home", "door"), pan=0.3)
    put(M.whoosh(0.1), kw(tl, "home", "madhumakkhi") - 0.1)
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "aati"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "aati") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on the wrong card
    put(M.whoosh(0.12), kw(tl, "answer", "pankhon"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
