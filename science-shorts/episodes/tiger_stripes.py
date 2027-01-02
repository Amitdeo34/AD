"""Short: "Baagh ki dhaariyan kyun hoti hain?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- Tigers live in tall grass and thick forest, and the stripes help them hide there.
  San Diego Zoo Animals & Plants, "Tiger": stripes camouflage tigers in long grass and forest shadows.
  San Diego Zoo Wildlife Alliance Story Hub, Ellie McMillan, "A Spotlight on Stripes" (29 Aug 2025).
- The dark stripes break up the tiger's body outline, so it blends into grass and light and shade.
  San Diego Zoo (above): the stripes break up the tiger's outline.
- A deer sees colours differently: to its eyes the tiger's orange looks green, like the plants around.
  University of Bristol press release (30 May 2019) on Fennell, Shanks, Hanley (2019), Journal of the Royal Society
  Interface: tigers' orange fur appears green to their dichromatic prey such as deer. (The deer's-eye picture in the
  video is an estimate, labelled DIAGRAM.)
- Twist: every tiger's stripe pattern is different, like our fingerprints.
  Smithsonian's National Zoo & Conservation Biology Institute, "Tiger": like fingerprints, no two tigers have the
  same stripes. San Diego Zoo (above): each tiger's stripes are unique.
- In India, scientists identify tigers by matching the stripes in camera-trap photos.
  National Tiger Conservation Authority (NTCA), "Monitoring Tigers" / All India Tiger Estimation: camera traps, and
  software that compares stripe patterns like fingerprints to tell tigers apart.
- Home activity: find the stripes above a tiger's eyes in a book photo; at a zoo, look from behind the railing with
  a grown-up; never go into a forest alone.
- Kept out of the voice: tigers' skin is striped too (National Geographic, Liz Langley, 4 Mar 2017), and anything
  about hunting.

PHOTOS: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS and in tiger_stripes_credits.txt.
None of them is used in an earlier Short (the photos of zebra_stripes, fingerprint, chameleon and animal_sounds are
not reused). Bengal tigers in Indian tiger reserves and one zoo (the zoo photo is cropped so no visitors show; a small
board is blurred). The two "PHOTO 1 / PHOTO 2" pictures are of the same Kanha tigress (T-27), so the stripe match is
true; the trail camera photo shows the kind of camera used (it is not from India). No hunting, no prey, no blood, no
snarling, no people near tigers. The outline break-up, the deer's-eye view and the stripe match are labelled DIAGRAM.
"""
TITLE = "Baagh ki dhaariyan kyun hoti hain?"
OUT_NAME = "baagh_ki_dhaariyan_kyun_hoti_hain.mp4"
SLUG = "tiger_stripes"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Baagh ki dhaariyan kyun hoti hain?",
     "बाघ की धारियां क्यों होती हैं?"),
    ("tease", "Chatak naarangi rang, phir bhi chhupa rehta hai! End mein quiz bhi hai!",
     "चटक नारंगी रंग, फिर भी छुपा रहता है! एंड में क्विज भी है!"),
    ("grass", "Baagh oonchi ghaas aur ghane jangal mein rehta hai!",
     "बाघ ऊंची घास और घने जंगल में रहता है!"),
    ("outline", "Kaali dhaariyan uske sharir ki shakal tod deti hain, aur baagh ghaas mein ghul mil jaata hai!",
     "काली धारियां उसके शरीर की शक्ल तोड़ देती हैं, और बाघ घास में घुल मिल जाता है!"),
    ("deer", "Hiran rang alag tarah dekhta hai, use naarangi bhi hara sa dikhta hai!",
     "हिरण रंग अलग तरह देखता है, उसे नारंगी भी हरा सा दिखता है!"),
    ("twist", "Kya aap jaante ho? Har baagh ki dhaariyan alag hoti hain, bilkul hamari ungliyon ke nishaan jaisi!",
     "क्या आप जानते हो? हर बाघ की धारियां अलग होती हैं, बिल्कुल हमारी उंगलियों के निशान जैसी!"),
    ("camera", "Bharat mein vaigyanik, camera ki photo mein dhaariyan milakar baaghon ko pehchaante hain!",
     "भारत में वैज्ञानिक, कैमरा की फोटो में धारियां मिलाकर बाघों को पहचानते हैं!"),
    ("home", "Ghar par dekho! Kitaab mein baagh ki photo lo, aur aankh ke upar dhaariyan dhoondho!",
     "घर पर देखो! किताब में बाघ की फोटो लो, और आंख के ऊपर धारियां ढूंढो!"),
    ("home", "Chidiyaghar mein badon ke saath, railing ke peeche se dekho! Jangal mein akele kabhi nahi jaana!",
     "चिड़ियाघर में बड़ों के साथ, रेलिंग के पीछे से देखो! जंगल में अकेले कभी नहीं जाना!"),
    ("quiz", "Quiz time! Baagh ki dhaariyan kisliye hoti hain, ghaas mein chhupne ke liye, ya sundar dikhne ke liye?",
     "क्विज टाइम! बाघ की धारियां किसलिए होती हैं, घास में छुपने के लिए, या सुंदर दिखने के लिए?"),
    ("answer", "Bilkul sahi, ghaas mein chhupne ke liye! Shaabaash!",
     "बिल्कुल सही, घास में छुपने के लिए! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'alag', 'badon', 'bilkul', 'camera', 'chhupa', 'chhupne', 'dhaariyan', 'ghaas', 'hara', 'jangal',
             'kaali', 'nahi', 'naarangi', 'nishaan', 'quiz', 'railing', 'sahi', 'shaabaash', 'shakal', 'upar',
             'akele'}
ASSETS = {
    "face": ("File:A Bengal tigress (Panthera tigris tigris), with all her raw beauty, at Pilibhit tiger reserve.jpg",
             "CC0", "Pixel009"),
    "hidden": ("File:Tadoba tiger.jpeg", "Public domain", "Rajjatray"),
    "monsoon": ("File:Tigress in the Monsoon.jpg", "CC BY 4.0", "Yajuvendraupadhyaya"),
    "cubs": ("File:India Tiger cubs.jpg", "CC BY 2.0", "Brian Gratwicke"),
    "deer": ("File:Spotted Deer (29777493373).jpg", "CC BY 2.0", "Mike Prince from Bangalore, India"),
    "rambha": ("File:Rambha, a regal tigress and mother of many cubs.jpg", "CC0", "Pixel009"),
    "orange": ("File:Ms Orange Eyes (47491413382).jpg", "CC BY 2.0", "Kandukuru Nagarjun from Bangalore, India"),
    "camtrap": ("File:Camera on cottonwood tree (6659381551).jpg", "Public domain",
                "U.S. Fish and Wildlife Service Headquarters"),
    "t27a": ("File:She disappears into the forest (40578085553).jpg", "CC BY 2.0",
             "Kandukuru Nagarjun from Bangalore, India"),
    "t27b": ("File:She emerges from her hideout (33667251318).jpg", "CC BY 2.0",
             "Kandukuru Nagarjun from Bangalore, India"),
    "karface": ("File:Bengal tiger's face, Karnataka, India (464049403).jpg", "CC BY 2.0", "Paul Mannix"),
    "zoo": ("File:Tiger (158528349).jpeg", "CC BY 3.0", "Pawan Dwivedi"),
    "woke": ("File:Who woke up from sleep.jpg", "CC BY 4.0", "Korrastar"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {2: 3, 9: 3}      # 2: "baagh oonchi ghaas" clearer; 9: "quiz time" heard right
F5_SPEEDS = {}   # per-line speeds
HOLD = {'hook': 0.1, 'tease': 0.1, 'grass': 0.1, 'outline': 0.1, 'deer': 0.1, 'twist': 0.1, 'camera': 0.1, 'home': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "outline", "shakal"), kw(tl, "twist", "kya")]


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
    put(M.pop(0.12), kw(tl, "tease", "chatak"))
    put(M.whoosh(0.12), kw(tl, "tease", "chhupa"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "grass", "oonchi"))
    put(M.whoosh(0.1), kw(tl, "grass", "ghane"))
    put(M.pop(), kw(tl, "outline", "kaali"))
    put(M.whoosh(0.12), kw(tl, "outline", "tod"))
    put(M.ding(0.12), kw(tl, "outline", "ghul"))
    put(M.pop(), kw(tl, "deer", "alag"))
    put(M.whoosh(0.12), kw(tl, "deer", "naarangi"))
    put(M.ding(0.12), kw(tl, "deer", "hara"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.12), kw(tl, "twist", "har"))
    put(M.boom(0.12), kw(tl, "twist", "alag"))
    put(M.ding(0.12), kw(tl, "twist", "ungliyon"))
    put(M.pop(), kw(tl, "camera", "camera"))
    put(M.pop(0.12), kw(tl, "camera", "photo"))
    put(M.whoosh(0.1), kw(tl, "camera", "milakar"))
    put(M.boom(0.14), kw(tl, "camera", "pehchaante"))
    put(M.pop(), kw(tl, "home", "kitaab"))
    put(M.ding(0.12), kw(tl, "home", "aankh"))
    put(M.pop(), kw2(tl, "home", 1, "badon"))
    put(M.pop(0.12), kw2(tl, "home", 1, "railing"))
    put(M.pop(0.12), kw2(tl, "home", 1, "jangal"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "ghaas"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "sundar"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.pop(0.12), kw(tl, "answer", "ghaas"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
