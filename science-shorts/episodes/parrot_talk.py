"""Short: "Tota humari boli kaise bol leta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts and sources (checked 2026-12-26):
- We (mammals) make sounds with a voice box (larynx) in the throat; in birds the larynx does not make sound. Birds
  make sound with the syrinx, in the chest, at the bottom of the windpipe just above where it branches into the lungs.
  Field Museum, "Birds' voiceboxes are odd ducks" (press release, 24 Sep 2018); UT Austin Jackson School of
  Geosciences, "Birds Reinvent Voice Box in Novel Evolutionary Twist" (24 Sep 2018): "The syrinx sits at the base of
  the windpipe near the heart in birds."
- Parrots use their large tongues to change the sound coming from the syrinx; the tongue is likely part of how they
  imitate speech: Indiana University with Leiden University, "Imitative Parrots Just Might Tell You It's All In The
  Tongue" (7 Sep 2004, via ScienceDaily).
- In the wild, parrots use their calls to fit in with the flock and to match the local "dialect" of their group:
  Audubon, "Why Do Parrots Talk?" (Ashley P. Taylor, 2015, updated 2026); National Geographic, Scott Burkhard
  (1 Mar 2016): "When you sound like another, that means you are a member of their group."
- A pet parrot treats the people it lives with as its flock and copies them: Audubon (Irene Pepperberg); National
  Geographic ("in captivity they may try to re-create that connectedness by mimicking the humans around them").
  Words may have some associations but not complex meanings (Audubon, Tim Wright) -> the video says "copy".
- An African grey in a university lab (Griffin, Pepperberg lab) can identify five colours and six shapes and knows the
  names of about a dozen objects: Harvard Gazette, "Polly want a vocabulary" (Peter Reuell, 4 Dec 2013).
- The rose-ringed parakeet (the common green tota) lives in towns and forests in India: Patna Zoo (Sanjay Gandhi
  Biological Park, Govt of Bihar), rose-ringed parakeet page. All native Indian birds are protected and trading them
  is banned: TRAFFIC, "TRAFFIC helps to claw back illegal parrot trade in India" (15 Feb 2012). The video keeps the
  safe line simple: a tota is happiest free; never catch it or keep it in a cage.
Left out: a separate line on India (time), muscles/beak shape claims (no source found), any claim that parrots
understand what they say.
"""

TITLE = "Tota humari boli kaise bol leta hai?"
OUT_NAME = "tota_humari_boli_kaise_bol_leta_hai.mp4"
SLUG = "parrot_talk"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Tota humari boli kaise bol leta hai?",
     "तोता हमारी बोली कैसे बोल लेता है?"),
    ("tease", "Iska raaz uske seene mein hai! End mein quiz bhi hai!",
     "इसका राज उसके सीने में है! एंड में क्विज भी है!"),
    ("throat", "Hamari awaaz gale ke voice box se aati hai!",
     "हमारी आवाज गले के वॉइस बॉक्स से आती है!"),
    ("syrinx", "Tote ki awaaz seene ke andar, syrinx naam ke khaas hisse se aati hai!",
     "तोते की आवाज सीने के अंदर, सिरिंक्स नाम के खास हिस्से से आती है!"),
    ("tongue", "Tota apni badi si jeebh hilaakar awaaz ko shabdon jaisa bana leta hai!",
     "तोता अपनी बड़ी सी जीभ हिलाकर आवाज को शब्दों जैसा बना लेता है!"),
    ("twist", "Kya aap jaante ho? Jangal mein tota apne jhund ki awaaz copy karta hai, taaki sab saath rahein!",
     "क्या आप जानते हो? जंगल में तोता अपने झुंड की आवाज कॉपी करता है, ताकि सब साथ रहें!"),
    ("pet", "Paaltu tota ghar waalon ko apna jhund maankar unki boli copy karta hai!",
     "पालतू तोता घर वालों को अपना झुंड मानकर उनकी बोली कॉपी करता है!"),
    ("study", "Vaigyanikon ne dekha, African grey tota rangon ke naam bhi bata sakta hai!",
     "वैज्ञानिकों ने देखा, अफ्रीकन ग्रे तोता रंगों के नाम भी बता सकता है!"),
    ("home", "Ghar par dekho! Badon ke saath park mein pedon par tote ki awaaz suno!",
     "घर पर देखो! बड़ों के साथ पार्क में पेड़ों पर तोते की आवाज सुनो!"),
    ("safe", "Tota aazaad hi khush hai, use kabhi pakadna ya pinjre mein mat rakhna!",
     "तोता आजाद ही खुश है, उसे कभी पकड़ना या पिंजरे में मत रखना!"),
    ("quiz", "Quiz time! Jangal mein tota kiski awaaz copy karta hai, apne jhund ki ya sher ki?",
     "क्विज टाइम! जंगल में तोता किसकी आवाज कॉपी करता है, अपने झुंड की या शेर की?"),
    ("answer", "Bilkul sahi! Tota apne jhund ki awaaz copy karta hai! Shaabaash!",
     "बिल्कुल सही! तोता अपने झुंड की आवाज कॉपी करता है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"tota", "tote", "boli", "raaz", "seene", "quiz", "awaaz", "gale", "voice", "box", "syrinx", "khaas",
             "jeebh", "shabdon", "jangal", "jhund", "copy", "saath", "paaltu", "ghar", "vaigyanikon", "african",
             "grey", "rangon", "naam", "park", "pedon", "suno", "aazaad", "khush",
             "pinjre", "sher", "bilkul", "sahi", "shaabaash"}
ASSETS = {
    "vad": ("File:Rose-ringed parakeet - Vadodara 2024-02-03.jpg", "CC BY 4.0", "Mahmadanesh"),
    "mp1": ("File:Rose-ringed Parakeet (16410464568).jpg", "CC BY 2.0", "Mike Prince from Bangalore, India"),
    "crhead": ("File:Ara macao -Costa Rica -head-8a.jpg", "CC BY 2.0", "davebrenner"),
    "srilanka": ("File:Rose-ringed Parakeet flock, Sri Lanka (8470016892).jpg", "CC BY 2.0", "istolethetv"),
    "feast1": ("File:(1 8) - Rose Ringed Parakeets Feasting on Grain (50144556057).jpg", "CC BY 2.0", "Hari K Patibanda"),
    "gnice": ("File:Psittacus erithacus (Nice parrot).jpg", "CC BY 2.0", "Soggydan Dan Bennett"),
    "ravi": ("File:Indian Parakeets (60958868).jpeg", "CC BY 3.0", "Ravi Kumar"),
    "wait": ("File:A Rose Ringed Parakeet Waiting for her friends (50872842423).jpg", "CC BY 2.0", "Hari K Patibanda"),
    "lion": ("File:African lion hd.jpg", "Public domain", "Ken Stansell, U.S. Fish and Wildlife Service"),
    "mp3": ("File:Rose-ringed Parakeet (16597070362).jpg", "CC BY 2.0", "Mike Prince from Bangalore, India"),   # thumbnail
}
CLIPS = {"Talking Parrot - VOANews.webm": ("Public domain", "Voice of America")}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {6: 3}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "throat": 0.2, "syrinx": 0.25, "tongue": 0.2, "twist": 0.2, "pet": 0.2,
        "study": 0.2, "home": 0.15, "safe": 0.15, "quiz": 1.4, "answer": 0.2}


def music_hits(tl, kw):
    return [kw(tl, "syrinx", "syrinx"), kw(tl, "twist", "copy")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "boli"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)
    put(M.pop(), kw(tl, "tease", "seene"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "throat", "gale"))
    put(M.whoosh(0.12), kw(tl, "syrinx", "seene"))
    put(M.ding(0.12), kw(tl, "syrinx", "syrinx"))
    put(M.pop(), kw(tl, "tongue", "jeebh"))
    put(M.pop(0.12), kw(tl, "tongue", "shabdon"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.12), kw(tl, "twist", "copy"))
    put(M.ding(0.14), kw(tl, "twist", "saath"))
    put(M.pop(), kw(tl, "pet", "ghar"))
    put(M.whoosh(0.12), kw(tl, "pet", "boli"))
    put(M.pop(), kw(tl, "study", "african"))
    put(M.click(0.3), kw(tl, "study", "rangon"))
    put(M.pop(), kw(tl, "home", "ghar"))
    put(M.pop(), kw(tl, "home", "suno"))
    put(M.pop(), kw(tl, "safe", "khush"))
    put(M.boom(0.14), kw(tl, "safe", "pinjre"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "jhund"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "sher"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
