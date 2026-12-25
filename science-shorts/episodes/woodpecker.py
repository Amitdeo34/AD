"""Short: "Kathfodwa ped par thak-thak kyun karta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (checked against reliable sources):
- Woodpeckers peck to find insects under the bark, to chip out nest holes, and they drum to warn others off their
  territory and to attract a mate. Texas Parks and Wildlife Department, "Woodpeckers - Introducing Birds to Young
  Naturalists" (tpwd.texas.gov): insect pests "living beneath the tree bark"; "all woodpeckers use their beaks to
  chip out a nesting cavity"; "This drumming serves as a warning to territorial trespassers and is used to attract
  a mate."
- Drumming is fast: "They can drum 20 times per second with most pecking between 8,000-12,000 times per day"
  (Missouri Department of Conservation, "Woodpecker Superpowers", mdc.mo.gov). Said with "lagbhag": the rate is
  different for each species.
- Strong neck muscles drive the beak, and stiff tail feathers prop the bird against the trunk (TPWD: "Strong neck
  muscles provide the force behind the blow"; "Stiff tail feathers act as a prop to brace and steady the bird as
  it works"; National Park Service, Lava Beds National Monument, "Woodpeckers": "The tail feathers curve and
  stiffen which flex when the tail presses against a tree").
- Most woodpeckers have two toes pointing forward and two back (TPWD: "two point to the front and two to the
  back"; MDC: "Their specialized zygodactyl feet have two toes pointing forward and two pointing backward").
  Three-toed species have only one toe pointed back (TPWD), so the line says "zyadatar".
- The long tongue wraps around the back of the skull: NPS Lava Beds National Monument: "The tongue of a woodpecker
  is so long it coils around the back of the bird's skull"; MDC: "When retracted, their tongues will wrap around
  their skulls."
- A see-through third eyelid (nictitating membrane) protects the eye: MDC: "This nictitating membrane is translucent
  and closes just before a woodpecker hits wood with its beak"; Bay Nature (quoting UC Davis ophthalmologist Ivan
  Schwab): it guards the eye from flying wood chips.
- Flameback woodpeckers live in India: Birds of the World (Cornell Lab of Ornithology), "Black-rumped Flameback -
  Dinopium benghalense": its subspecies live in "N and NC India E to Assam", "Pakistan and NW India", "SW India
  (Western Ghats)" and "SC and S India". The photo shown is one from Thattekkad, Kerala. Its back is golden yellow
  (visible in the photo; the species was long called the lesser golden-backed woodpecker).
- The feet shown are a red-bellied woodpecker's (four toes, two forward and two back); the toe arrows are drawn on
  the photo. The tongue's path around the skull and the third eyelid are drawn as labelled diagrams over real photos.
- Not claimed: anything about headaches or the skull being a shock absorber (still being studied).

Photos: Wikimedia Commons and US government (public domain), each licence checked on its file page;
full credits in episodes/woodpecker_credits.txt.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Kathfodwa ped par thak-thak kyun karta hai?"
OUT_NAME = "kathfodwa_thak_thak_kyun.mp4"
SLUG = "woodpecker"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Kathfodwa ped par thak thak kyun karta hai?",
     "कठफोड़वा पेड़ पर ठक ठक क्यों करता है?"),
    ("tease", "Teen bade kaaran hain! End mein quiz bhi hai!",
     "तीन बड़े कारण हैं! एंड में क्विज भी है!"),
    ("food", "Khaana! Chhaal ke neeche chhupe keede dhoondhta hai!",
     "खाना! छाल के नीचे छुपे कीड़े ढूंढता है!"),
    ("nest", "Ghar! Ped mein chhed karke ghonsla banaata hai!",
     "घर! पेड़ में छेद करके घोंसला बनाता है!"),
    ("drum", "Drumming! Zor ki thak thak se kehta hai, ye meri jagah hai!",
     "ड्रमिंग! जोर की ठक ठक से कहता है, ये मेरी जगह है!"),
    ("speed", "Drumming mein ek second mein, lagbhag bees baar thak thak!",
     "ड्रमिंग में एक सेकंड में, लगभग बीस बार ठक ठक!"),
    ("body", "Mazboot gardan zor lagaati hai, aur sakht poonch tek banti hai!",
     "मजबूत गर्दन जोर लगाती है, और सख्त पूंछ टेक बनती है!"),
    ("feet", "Zyadatar kathfodwon ki do ungliyan aage, do peeche hoti hain!",
     "ज्यादातर कठफोड़वों की दो उंगलियां आगे, दो पीछे होती हैं!"),
    ("twist", "Kya aap jaante ho? Kathfodwa ki jeebh uske sar ke peeche tak lipti rehti hai!",
     "क्या आप जानते हो? कठफोड़वा की जीभ उसके सर के पीछे तक लिपटी रहती है!"),
    ("eye", "Teesri patli palak, lakdi ke tukdon se aankh bachaati hai!",
     "तीसरी पतली पलक, लकड़ी के टुकड़ों से आंख बचाती है!"),
    ("india", "Bharat mein sunehre flameback kathfodwe bhi rehte hain!",
     "भारत में सुनहरे फ्लेमबैक कठफोड़वे भी रहते हैं!"),
    ("home", "Ghar par dekho! Kisi bade ke saath park mein, thak thak suno!",
     "घर पर देखो! किसी बड़े के साथ पार्क में, ठक ठक सुनो!"),
    ("quiz", "Quiz time! Kathfodwa ped par thak thak kyun karta hai?",
     "क्विज टाइम! कठफोड़वा पेड़ पर ठक ठक क्यों करता है?"),
    ("answer", "Khaane ke liye, ghar ke liye, aur apni jagah batane ke liye!",
     "खाने के लिए, घर के लिए, और अपनी जगह बताने के लिए!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"kathfodwa", "thak", "kyun", "teen", "kaaran", "quiz", "khaana", "khaane", "keede", "ghar", "ghonsla",
             "drumming", "jagah", "lagbhag", "bees", "mazboot", "gardan", "sakht", "poonch", "ungliyan", "aage",
             "peeche", "jeebh", "sar", "teesri", "palak", "aankh", "bharat", "flameback", "park", "suno"}
ASSETS = {
    "nara": ("File:Meeting of the Great Rivers Scenic Route - Woodpecker at Work - NARA - 7720348.jpg", "Public domain",
             "U.S. National Archives and Records Administration"),
    "insects": ("File:A Red-bellied Woodpecker searches for insects (f43f5021-089c-40aa-a3fe-cdd7cf6c15bd).jpg", "Public domain",
                "National Park Service"),
    "rcw": ("File:Red-cockaded woodpecker feeding young (5806270700).jpg", "Public domain", "U.S. Fish and Wildlife Service"),
    "p239": ("File:Pileated woodpecker (23987056231).jpg", "Public domain", "U.S. Fish and Wildlife Service"),
    "p234": ("File:Pileated woodpecker (23442858813).jpg", "Public domain", "U.S. Fish and Wildlife Service"),
    "r317": ("File:Red-bellied Woodpecker (31747430128).jpg", "Public domain", "Shenandoah National Park (NPS)"),
    "bigred": ("File:Big Red (22587958832).jpg", "Public domain", "Shenandoah National Park (NPS)"),
    "ptongue": ("File:Pileated Woodpecker - what tongue!.jpg", "CC BY 2.0", "Wildreturn"),
    "p448": ("File:Pileated Woodpecker (44895399094).jpg", "Public domain", "Shenandoah National Park (NPS)"),
    "fdigs": ("File:Flameback digs in (52059470169).jpg", "CC BY 2.0", "Kandukuru Nagarjun"),
    "pnps": ("File:Pileated woodpecker (Dryocopus pileatus) (f007a1b5-e97d-4a55-b009-caee2d8c5441).JPG", "Public domain",
             "National Park Service"),
    "p506": ("File:Pileated Woodpecker (50691364107).jpg", "Public domain", "U.S. Fish and Wildlife Service"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 12: 3, 13: 3}               # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"hook": 0.3, "food": 0.3, "nest": 0.3, "drum": 0.3, "speed": 0.4, "body": 0.3, "feet": 0.3, "twist": 0.4,
        "eye": 0.3, "india": 0.3, "home": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "drum", "drumming"), kw(tl, "twist", "peeche")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.click(0.5), kw(tl, "hook", "thak", 0))                     # beak hits
    put(M.click(0.5), kw(tl, "hook", "thak", 1))
    put(M.boom(0.18), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "teen") - 0.3)               # the "?" card pulls out
    put(M.pop(), kw(tl, "tease", "teen") + 0.15, pan=-0.3)
    put(M.pop(), kw(tl, "tease", "teen") + 0.3)
    put(M.pop(), kw(tl, "tease", "teen") + 0.45, pan=0.3)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "food", "khaana"))
    put(M.scan(0.5, 0.05), kw(tl, "food", "chhaal"))
    put(M.ding(0.12), kw(tl, "food", "keede"))
    put(M.pop(), kw(tl, "nest", "ghar"))
    put(M.scan(0.5, 0.05), kw(tl, "nest", "chhed"))
    put(M.ding(0.12), kw(tl, "nest", "ghonsla"))
    put(M.pop(), kw(tl, "drum", "drumming"))
    put(M.click(0.5), kw(tl, "drum", "thak", 0))
    put(M.click(0.5), kw(tl, "drum", "thak", 1))
    put(M.ding(0.12), kw(tl, "drum", "jagah"))
    put(M.pop(), kw(tl, "speed", "second"))
    b = kw(tl, "speed", "bees")
    for i in range(10):                                              # the counter runs 0 -> 20 in 1 second
        put(M.click(0.18), b + i * 0.1)
    put(M.boom(0.15), b + 1.0)
    put(M.scan(0.5, 0.05), kw(tl, "body", "gardan"))
    put(M.scan(0.5, 0.05), kw(tl, "body", "poonch"))
    put(M.whoosh(0.1), kw(tl, "feet", "ungliyan"))                   # zoom to the foot
    put(M.pop(), kw(tl, "feet", "aage"), pan=-0.3)
    put(M.pop(), kw(tl, "feet", "peeche"), pan=0.3)
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "jaante"))
    put(M.whoosh(0.12), kw(tl, "twist", "jeebh") - 0.25)
    put(M.scan(0.8, 0.05), kw(tl, "twist", "peeche"))                # the dotted path draws
    put(M.whoosh(0.1), kw(tl, "eye", "palak"))                       # the eyelid slides
    put(M.pop(), kw(tl, "eye", "tukdon"))
    put(M.ding(0.12), kw(tl, "eye", "aankh"))
    put(M.pop(), kw(tl, "india", "flameback"))
    put(M.boom(0.15), kw(tl, "india", "sunehre") + 0.15)             # the stamp
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.click(0.4), kw(tl, "home", "park") + 0.3)
    put(M.click(0.4), kw(tl, "home", "park") + 0.8)
    put(M.ding(0.12), kw(tl, "home", "suno"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    for i in range(3):
        put(M.pop(0.12), kw(tl, "quiz", "kyun") + 0.15 + i * 0.15, pan=-0.3 + 0.3 * i)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "khaane") + 0.3)
    put(M.ding(0.14), kw(tl, "answer", "ghar") + 0.3)
    put(M.ding(0.14), kw(tl, "answer", "jagah") + 0.3)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
