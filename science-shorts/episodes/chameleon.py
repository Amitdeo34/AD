"""Short: "Girgit rang kaise badalta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - chameleons do not change colour mainly to hide: "It is a common misconception that chameleons change color to
    blend in with their surroundings ... changing color indicates stress or can be used as a communication tool"
    (Smithsonian's National Zoo and Conservation Biology Institute, "Meller's chameleon"); "they don't really change
    color to match their surroundings ... The chameleon's changing skin color plays an important role in
    communication among individuals" (San Diego Zoo Wildlife Alliance, "Veiled chameleon")
    -> "Girgit hamesha chhupne ke liye rang nahi badalta" (it is already camouflaged by its natural colour)
  - colour change shows mood and sends signals: "Chameleons change colors to attract mates, regulate body
    temperature, or tell intruders to stay away" (National Geographic Kids, "Chameleon"); colour "changes under
    the influence of the lizard's mood, such as fear or anger, the amount of light, and the temperature"
    (San Diego Zoo Wildlife Alliance) -> "main shaant hoon, ya door raho"
  - temperature: "They often change color to warm up or cool down" (National Geographic Kids, "Chameleon")
  - how: under the outer skin, cells called iridophores hold a lattice of tiny guanine nanocrystals; the chameleon
    actively changes the spacing between the crystals, so a different colour of light is reflected; in calm skin
    the crystals are closer together (on average 30% closer than in excited skin) and the panther chameleon looks
    green; in excited skin they move apart and the skin shifts towards yellow and orange (Teyssier J, Saenko SV,
    van der Marel D, Milinkovitch MC (2015), "Photonic crystals cause active colour change in chameleons",
    Nature Communications 6: 6368, University of Geneva; University of Geneva press release, 10 March 2015)
  - eyes: "The chameleon can rotate and focus its eyes separately to look at two different objects at the same
    time" (San Diego Zoo Wildlife Alliance); "Their peepers can move in two different directions at once"
    (National Geographic Kids); "they can move each eye independently" (Smithsonian's National Zoo)
  - India link: the Indian chameleon (Chamaeleo zeylanicus) lives in much of India (and Sri Lanka, Pakistan), in
    scrub and dry forests; it is protected in India (Schedule II, Wild Life (Protection) Act, 1972) (Sharma and
    Koli (2018), "Distribution of Asian Chameleons (Chamaeleo zeylanicus) in different forest types of Rajasthan,
    India", Reptiles & Amphibians 25(2), University of Kansas; The Reptile Database, "Chamaeleo zeylanicus")
  - ghar par dekho: an old CD tilted in light shows rainbow colours although it has no paint: its closely spaced
    tiny tracks (about 1.6 micrometres apart) split white light into colours (HyperPhysics, Georgia State
    University, "Diffraction Grating" / "Compact Disc Audio"; University of Colorado Boulder physics demo
    "CD Rainbow"). Like the chameleon's crystals, it is colour made by tiny structures, not paint (the physics is
    not identical: a CD diffracts, the chameleon's crystal lattice reflects one colour band). Safe, no tools
  - left out: tongue length and speed numbers, the insect it eats (no prey shown), the near-infrared deep layer

Photos: panther chameleons (hook, the "rang hara / peela naarangi" stills, the answer), a green Indian
chameleon among leaves (the hiding myth), a panther chameleon in daylight (temperature), a close-up of a chameleon's
head and its eye, an Indian chameleon in Andhra Pradesh, light on a CD. Clips: two of the 2015 study's own videos
(an adult male panther chameleon changing colour when another male comes into view, sped up 8 times in the study
and a little more here; a skin sample changing colour under the microscope; Teyssier et al. 2015, CC BY 4.0; the
corner insets of the study videos are cropped out) and a two-horned chameleon walking on a leaf. The "calm" and
"excited" stills are two frames of the same study video. Clips are saved as frame sequences
assets/chameleon/<key>_000.jpg ... (see CLIPS). Clean graphics on top: crystal grids, light arrows, labels, rings,
a thermometer, direction arrows, ticks. No faces drawn, no insects, nothing scary.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Girgit rang kaise badalta hai?"
OUT_NAME = "girgit_rang_kaise_badalta_hai.mp4"
SLUG = "chameleon"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Girgit rang kaise badalta hai?",
     "गिरगिट रंग कैसे बदलता है?"),
    ("tease", "Ye jaadu nahi, science hai! End mein quiz bhi hai!",
     "ये जादू नहीं, साइंस है! एंड में क्विज भी है!"),
    ("myth", "Kya aap jaante ho? Girgit hamesha chhupne ke liye rang nahi badalta!",
     "क्या आप जानते हो? गिरगिट हमेशा छुपने के लिए रंग नहीं बदलता!"),
    ("signal", "Zyaadatar wo rang se signal deta hai, main shaant hoon, ya door raho!",
     "ज्यादातर वो रंग से सिग्नल देता है, मैं शांत हूं, या दूर रहो!"),
    ("temp", "Rang badal kar wo khud ko garam ya thanda bhi karta hai!",
     "रंग बदल कर वो खुद को गरम या ठंडा भी करता है!"),
    ("skin", "Girgit ki khaal mein chhupa hai raaz, chhote chhote crystal!",
     "गिरगिट की खाल में छुपा है राज, छोटे छोटे क्रिस्टल!"),
    ("calm", "Shaant girgit mein crystal paas paas hote hain, to rang hara!",
     "शांत गिरगिट में क्रिस्टल पास पास होते हैं, तो रंग हरा!"),
    ("excite", "Josh mein crystal door door ho jaate hain, to rang peela naarangi!",
     "जोश में क्रिस्टल दूर दूर हो जाते हैं, तो रंग पीला नारंगी!"),
    ("eyes", "Girgit ki dono aankhen alag alag ghoomti hain, ek saath do taraf dekhti hain!",
     "गिरगिट की दोनों आंखें अलग अलग घूमती हैं, एक साथ दो तरफ देखती हैं!"),
    ("india", "Bharat mein bhi girgit rehta hai, Indian chameleon!",
     "भारत में भी गिरगिट रहता है, इंडियन कैमेलियन!"),
    ("home", "Ghar par dekho! Purani CD ko roshni mein ghumao, chhote khaanche rang banaate hain!",
     "घर पर देखो! पुरानी सीडी को रोशनी में घुमाओ, छोटे खांचे रंग बनाते हैं!"),
    ("quiz", "Quiz time! Girgit zyaadatar rang kyun badalta hai?",
     "क्विज टाइम! गिरगिट ज्यादातर रंग क्यों बदलता है?"),
    ("answer", "Signal dene ke liye! Mood dikhaane ke liye!",
     "सिग्नल देने के लिए! मूड दिखाने के लिए!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"girgit", "rang", "kaise", "badalta", "jaadu", "science", "quiz", "hamesha", "chhupne", "nahi", "signal",
             "shaant", "door", "raho", "garam", "thanda", "khaal", "raaz", "crystal", "paas", "hara", "josh",
             "peela", "naarangi", "aankhen", "alag", "do", "taraf", "bharat", "indian", "chameleon", "cd",
             "roshni", "khaanche", "mood"}
ASSETS = {
    "pan": ("File:Furcifer pardalis 26452107.jpg", "CC BY 4.0", "Lennart Hudel"),
    "hide": ("File:Chamaeleo zeylanicus 170850308.jpg", "CC BY 4.0", "Hopeland"),
    "warm": ("File:Furcifer pardalis Réunion 2018.jpg", "CC0", "Neko974"),
    "skin": ("File:Furcifer pardalis 188575163.jpg", "CC0", "Marius Burger"),
    "eye": ("File:Chameleon's eye.jpg", "CC BY 2.0", "Umberto Salvagnin"),
    "india": ("File:An Indian chameleon wildlife in Andhra Pradesh India 2016.jpg", "CC BY 2.0", "arian.suresh"),
    "cd": ("File:Difracción de la luz.jpg", "CC BY 4.0", "Amfeli"),
    "red": ("File:The modern pet.jpg", "CC BY 2.0", "steffen (fRedi); andreas (andi.vs.zf)"),
}
# real clips: frame sequences assets/chameleon/<key>_000.jpg (12 frames a second), cut from these Commons videos
CLIPS = {
    "Photonic-crystals-cause-active-colour-change-in-chameleons-ncomms7368-s2.ogv": (
        "CC BY 4.0", "Teyssier J, Saenko SV, van der Marel D, Milinkovitch MC (Nature Communications 2015)"),
    "Photonic-crystals-cause-active-colour-change-in-chameleons-ncomms7368-s5.ogv": (
        "CC BY 4.0", "Teyssier J, Saenko SV, van der Marel D, Milinkovitch MC (Nature Communications 2015)"),
    "Two-Horned Chameleon.webm": ("CC BY 3.0", "Raoul Kopacka"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {3: 11, 6: 3, 8: 11, 9: 3, 10: 11, 11: 11}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"hook": 0.3, "myth": 0.3, "signal": 0.3, "temp": 0.2, "skin": 0.2, "calm": 0.2, "excite": 0.3, "eyes": 0.3,
        "india": 0.3, "home": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "myth", "girgit"), kw(tl, "skin", "crystal")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "rang"))
    put(M.boom(0.18), kw(tl, "hook", "badalta"))                     # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "jaadu") + 0.3)              # the "?" card pulls out
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "myth", "kya"))
    put(M.pop(0.14), kw(tl, "myth", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "myth", "girgit"))
    put(M.scan(0.4, 0.05), kw(tl, "myth", "chhupne"))                # ring on the hidden chameleon
    put(M.boom(0.18), kw(tl, "myth", "nahi"))                        # cross + stamp
    put(M.pop(), kw(tl, "signal", "shaant"))
    put(M.ding(0.12), kw(tl, "signal", "door"))
    put(M.pop(), kw(tl, "temp", "garam"))
    put(M.pop(), kw(tl, "temp", "thanda"))
    put(M.scan(0.4, 0.05), kw(tl, "skin", "khaal"))                  # ring on the skin
    put(M.whoosh(0.12), kw(tl, "skin", "raaz"))                      # the lens opens
    put(M.ding(0.12), kw(tl, "skin", "crystal"))
    put(M.pop(), kw(tl, "calm", "paas"))
    put(M.ding(0.12), kw(tl, "calm", "hara"))
    put(M.scan(0.5, 0.05), kw(tl, "excite", "door"))                 # the crystals move apart
    put(M.ding(0.12), kw(tl, "excite", "peela"))
    put(M.scan(0.4, 0.05), kw(tl, "eyes", "aankhen"))
    put(M.whoosh(0.1), kw(tl, "eyes", "ghoomti"))
    put(M.pop(), kw(tl, "eyes", "do", 1), pan=-0.3)
    put(M.pop(0.12), kw(tl, "eyes", "do", 1) + 0.1, pan=0.3)
    put(M.whoosh(0.12), kw(tl, "india", "bharat"))
    put(M.ding(0.12), kw(tl, "india", "indian"))
    put(M.pop(), kw(tl, "home", "purani"))
    put(M.whoosh(0.1), kw(tl, "home", "ghumao"))
    put(M.ding(0.12), kw(tl, "home", "khaanche"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "kyun"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "kyun") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "signal"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
