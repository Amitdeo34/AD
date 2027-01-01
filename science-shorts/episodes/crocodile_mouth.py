"""Short: "Magarmachh muh khol kar kyun baithta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- In India the mugger crocodile and the gharial bask on sandy river banks. IUCN SSC Crocodile Specialist Group, species
  page "Mugger Crocodile (Crocodylus palustris)": "Widely distributed across the Indian subcontinent, key populations
  are in India and Sri Lanka"; it "thrives in slow-moving waters with abundant basking sites of high, broad sandy
  banks". Smithsonian's National Zoo and Conservation Biology Institute, "Gharial": "only fragmented populations
  remain in Nepal and northern India"; gharials "typically only leave the water to bask and nest on sandbanks".
- Crocodiles are ectotherms: their body heat comes from their surroundings; they bask in the sun to warm up and move
  into shade or water to cool down. Smithsonian's National Zoo, "The Croc and Gator Blog" (Lauren Augustine, 18 Jun
  2015): "Crocodiles are ectothermic, meaning their body temperature is derived from the external environment";
  "When a crocodile is basking, or laying in the sun, it is raising its body temperature"; "When it wants to cool back
  down it can move out of the sun into the shade or a body or water."
- Opening the mouth (gaping) lets heat go, like panting: Smithsonian's National Zoo (above): "Another option for the
  crocodile is to open its mouth. This behavior is a way for the crocodile to release the heat from its body. It's
  similar to a dog panting to cool down"; "If you ... see the crocs sitting with their mouths open, they're just trying
  to cool down a little bit."
  Carl NJ, Stewart HA and Paul JS (2020), "Unprovoked Mouth Gaping Behavior in Extant Crocodylia", Journal of
  Herpetology 54(4): 418-426 (Reptile Department, St. Augustine Alligator Farm Zoological Park): gaping is seen in all
  24 living crocodilians; "Biologists have long assumed crocodilians utilized ... mouth gaping, to regulate body
  temperature ... and head temperature ... by dissipating excess heat", though the study's results were mixed. So the
  Short says "vaigyanik maante hain" (scientists think).
- Twist: crocodiles cannot sweat, so they cool down through the open mouth. Smithsonian's National Zoo (above):
  "Basically, they can't sweat like we do to cool down. They evolved other methods of cooling, by opening their mouths
  and essentially sweating through their mouths."
- Not said: that gaping is "not a sign it is about to bite" (no source says it in those words), and the "three kinds of
  crocodiles in India" twist (the Indian source pages could not be reached from here).
- Safety: watch crocodiles at a zoo or a crocodile park from behind the railing, with a grown-up; never go near a river
  bank where crocodiles may live; never feed them. No numbers are used in this Short.

PHOTOS: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS / CLIPS and in
crocodile_mouth_credits.txt. None of them is used in an earlier Short (the dog and sweat photos of dog_pant and
sweat_cool are not reused). No attacks, no prey, no blood, no people near crocodiles, no biting close-ups. The
heat drawings are labelled DIAGRAM.
"""
TITLE = "Magarmachh muh khol kar kyun baithta hai?"
OUT_NAME = "magarmachh_muh_khol_kar_kyun_baithta_hai.mp4"
SLUG = "crocodile_mouth"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Magarmachh muh khol kar kyun baithta hai?",
     "मगरमच्छ मुंह खोल कर क्यों बैठता है?"),
    ("tease", "Jawaab hai bada cool! End mein quiz bhi hai!",
     "जवाब है बड़ा कूल! एंड में क्विज भी है!"),
    ("india", "Bharat mein mugger aur gharial, nadi kinaare ret par dhoop sekte hain!",
     "भारत में मगर और घड़ियाल, नदी किनारे रेत पर धूप सेकते हैं!"),
    ("ecto", "Magarmachh ke sharir ki garmi, bahar ke mausam se aati hai!",
     "मगरमच्छ के शरीर की गर्मी, बाहर के मौसम से आती है!"),
    ("bask", "Isliye woh dhoop mein let kar garam hota hai!",
     "इसलिए वह धूप में लेट कर गरम होता है!"),
    ("open", "Garmi badhne par, woh apna muh bada sa khol deta hai!",
     "गर्मी बढ़ने पर, वह अपना मुंह बड़ा सा खोल देता है!"),
    ("cool", "Vaigyanik maante hain, khule muh se sharir ki garmi bahar nikalti hai!",
     "वैज्ञानिक मानते हैं, खुले मुंह से शरीर की गर्मी बाहर निकलती है!"),
    ("twist", "Kya aap jaante ho? Magarmachh ko pasina nahi aata, isliye woh muh khol kar thanda hota hai!",
     "क्या आप जानते हो? मगरमच्छ को पसीना नहीं आता, इसलिए वह मुंह खोल कर ठंडा होता है!"),
    ("shade", "Bahut garmi ho, toh woh chhaaon ya paani mein chala jaata hai!",
     "बहुत गर्मी हो, तो वह छांव या पानी में चला जाता है!"),
    ("home", "Zoo mein dekho! Badon ke saath, railing ke peeche se dekho, kiska muh khula hai!",
     "जू में देखो! बड़ों के साथ, रेलिंग के पीछे से देखो, किसका मुंह खुला है!"),
    ("safe", "Nadi kinaare magarmachh ke paas kabhi mat jaana, unhein khaana bhi mat do!",
     "नदी किनारे मगरमच्छ के पास कभी मत जाना, उन्हें खाना भी मत दो!"),
    ("quiz", "Quiz time! Magarmachh muh kyun kholta hai, thanda hone ke liye, ya gaana gaane ke liye?",
     "क्विज टाइम! मगरमच्छ मुंह क्यों खोलता है, ठंडा होने के लिए, या गाना गाने के लिए?"),
    ("answer", "Bilkul sahi! Thanda hone ke liye muh kholta hai! Shaabaash!",
     "बिल्कुल सही! ठंडा होने के लिए मुंह खोलता है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'magarmachh', 'muh', 'khol', 'kyun', 'cool', 'quiz', 'bharat', 'mugger', 'gharial', 'nadi', 'ret',
             'dhoop', 'sekte', 'sharir', 'garmi', 'bahar', 'mausam', 'garam', 'badhne', 'bada', 'vaigyanik',
             'khule', 'nikalti', 'pasina', 'nahi', 'thanda', 'chhaaon', 'paani', 'zoo', 'badon', 'railing', 'khula',
             'kabhi', 'mat', 'khaana', 'gaana', 'bilkul', 'sahi', 'shaabaash', 'kholta', 'let'}
ASSETS = {
    "siesta": ("File:Afternoon Siesta (30724653073).jpg", "CC BY 2.0", "Karunakar Rayker"),
    "gape1": ("File:Mugger crocodile basking at mid-day in the Chambal river (51912398305).jpg", "CC BY 2.0", "Kandukuru Nagarjun"),
    "bhadra": ("File:Mugger crocodile at Bhadra (51100912759).jpg", "CC BY 2.0", "Kandukuru Nagarjun"),
    "ghariyal": ("File:Female ghariyal (51912398345).jpg", "CC BY 2.0", "Kandukuru Nagarjun"),
    "chitwan": ("File:Mugger Chitwan.jpg", "CC BY 2.0", "Chris Hartford"),
    "gharial2": ("File:Gharial (29572915727).jpg", "CC BY 2.0", "Mike Prince"),
    "rocks": ("File:Basking in the sun (2120341021).jpg", "CC BY 2.0", "Karunakar Rayker"),
    "water": ("File:Mugger crocodile in muddy water (51910813327).jpg", "CC BY 2.0", "Kandukuru Nagarjun"),
    "zoo": ("File:Gharial (Gavialis gangeticus) enclosure ar Rasikbeel Mini Zoo, Tufanganj, Cooch Behar, West Bengal 01.jpg", "CC BY 4.0", "Kingshuk Mondal"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 3, 1: 11, 11: 11}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {}   # per-line speeds
HOLD = {'hook': 0.1, 'tease': 0.1, 'india': 0.1, 'ecto': 0.1, 'bask': 0.1, 'open': 0.1, 'cool': 0.1,
        'twist': 0.15, 'shade': 0.1, 'home': 0.1, 'safe': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "open", "muh"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "bada") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "india", "mugger"))
    put(M.pop(), kw(tl, "india", "gharial"))
    put(M.ding(0.12), kw(tl, "india", "dhoop"))
    put(M.pop(), kw(tl, "ecto", "garmi"))
    put(M.whoosh(0.12), kw(tl, "ecto", "mausam"))
    put(M.pop(), kw(tl, "bask", "dhoop"))
    put(M.ding(0.12), kw(tl, "bask", "garam"))
    put(M.pop(), kw(tl, "open", "garmi"))
    put(M.boom(0.14), kw(tl, "open", "khol"))
    put(M.pop(), kw(tl, "cool", "vaigyanik"))
    put(M.whoosh(0.12), kw(tl, "cool", "garmi"))
    put(M.ding(0.12), kw(tl, "cool", "bahar"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.12), kw(tl, "twist", "pasina"))
    put(M.boom(0.14), kw(tl, "twist", "thanda"))
    put(M.pop(), kw(tl, "shade", "chhaaon"))
    put(M.whoosh(0.12), kw(tl, "shade", "paani"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.pop(0.12), kw(tl, "home", "railing"))
    put(M.ding(0.12), kw(tl, "home", "khula"))
    put(M.pop(), kw(tl, "safe", "kabhi"))
    put(M.pop(0.12), kw(tl, "safe", "khaana"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "thanda"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "gaana"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
