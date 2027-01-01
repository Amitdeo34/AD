"""Short: "Shankh mein samundar ki awaaz kyun aati hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (kept simple for kids):
- The "sea sound" in a shell is not the sea. It is the ordinary sound around us (a fan, the wind, people, traffic)
  going into the hollow shell and bouncing around inside it. (Washington State University, Ask Dr. Universe,
  "Why do seashells sound like the ocean?", 2016, with hearing scientist Allison Coffin)
- The hollow shell makes some of those sounds stronger: this is resonance (goonj). Different shapes boost different
  pitches; for shells and cups the boosted sounds are mostly low ones. (Vanderbilt University CSEO, "Sound and
  Resonance"; University of Iowa Physics lecture demo 3D30.14, "Open Tube Resonance - Ambient Noise Resonators")
- An empty cup or a cupped hand held over the ear does the same and also sounds like the sea. (Ask Dr. Universe 2016;
  University of Iowa demo 3D30.14)
- In a quiet room the "sea" gets softer; in a noisy room it gets louder. The home line asks kids to try a noisy room
  first, then a quiet room, with a grown-up. (Ask Dr. Universe 2016)
- Safety: hold the shell gently near the ear, never press hard, and never put anything inside the ear.
- The shankh is shown respectfully as a seashell; no religious claims are made.
- No real photo of a grown-up holding a shell to the ear with a clear licence was found, so the ear scenes show a
  photo of an ear with a drawn arrow from the shankh.

Sources:
- Washington State University, Ask Dr. Universe, "Why do seashells sound like the ocean?" (2016):
  https://askdruniverse.wsu.edu/2016/08/25/seashell/
- Vanderbilt University, Center for Science Outreach, "Sound and Resonance":
  https://www.vanderbilt.edu/cseo/wp-content/uploads/sites/97/2025/10/Sound-and-Resonance-2022.pdf
- University of Iowa, Physics and Astronomy lecture demonstrations, 3D30.14 "Open Tube Resonance - Ambient Noise
  Resonators": https://instructional-resources.physics.uiowa.edu/3d3014-open-tube-resonance-ambient-noise-resonators

Left out on purpose: the old idea that the sound is your own blood flowing (it is not the main cause), exact
frequency numbers, and any religious meaning of the shankh.

Photos: Wikimedia Commons, Public domain / CC0 / CC BY only (see shell_sound_credits.txt and ASSETS below).
"""

TITLE = "Shankh mein samundar ki awaaz kyun aati hai?"
OUT_NAME = "shankh_mein_samundar_ki_awaaz_kyun_aati_hai.mp4"
SLUG = "shell_sound"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Shankh mein samundar ki awaaz kyun aati hai?",
     "शंख में समुंदर की आवाज क्यों आती है?"),
    ("tease", "Iska raaz aas paas chhupa hai! End mein quiz bhi hai!",
     "इसका राज आस पास छुपा है! एंड में क्विज भी है!"),
    ("ear", "Shankh kaan se lagao, toh samundar jaisi halki awaaz aati hai!",
     "शंख कान से लगाओ, तो समुंदर जैसी हल्की आवाज आती है!"),
    ("reveal", "Sach yeh hai, yeh samundar hai hi nahi!",
     "सच यह है, यह समुंदर है ही नहीं!"),
    ("around", "Hamare aas paas hamesha halki awaazein hoti hain, pankhe ki, hawa ki!",
     "हमारे आस पास हमेशा हल्की आवाजें होती हैं, पंखे की, हवा की!"),
    ("bounce", "Aas paas ki awaaz shankh ke andar ghoomkar tez ho jaati hai!",
     "आस पास की आवाज शंख के अंदर घूमकर तेज हो जाती है!"),
    ("reso", "Ise kehte hain resonance, yaani goonj!",
     "इसे कहते हैं रेजोनेंस, यानी गूंज!"),
    ("twist", "Kya aap jaante ho? Khaali kap ya apni hatheli kaan par lagao, wahan bhi samundar jaisi awaaz aati hai!",
     "क्या आप जानते हो? खाली कप या अपनी हथेली कान पर लगाओ, वहां भी समुंदर जैसी आवाज आती है!"),
    ("home", "Ghar par dekho! Badon ke saath shankh kaan ke paas lagao, pehle shor mein, phir shaant kamre mein!",
     "घर पर देखो! बड़ों के साथ शंख कान के पास लगाओ, पहले शोर में, फिर शांत कमरे में!"),
    ("safe", "Zor se mat dabaana, aur kaan ke andar kabhi kuch mat daalna!",
     "जोर से मत दबाना, और कान के अंदर कभी कुछ मत डालना!"),
    ("quiz", "Quiz time! Shankh mein awaaz kahan se aati hai, samundar se ya aas paas ki awaaz se?",
     "क्विज टाइम! शंख में आवाज कहां से आती है, समुंदर से या आस पास की आवाज से?"),
    ("answer", "Bilkul sahi! Aas paas ki awaaz shankh mein goonjti hai! Shaabaash!",
     "बिल्कुल सही! आस पास की आवाज शंख में गूंजती है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'samundar', 'shankh', 'paas', 'resonance', 'zor', 'kamre', 'ghar', 'hatheli', 'sach', 'badon', 'pankhe', 'hamesha', 'raaz', 'goonjti', 'sahi', 'shaabaash', 'shor', 'awaaz', 'halki', 'aas', 'hawa', 'bilkul', 'logon', 'andar', 'ghoomkar', 'nahi', 'shaant', 'kap', 'khaali', 'quiz', 'tez', 'kaan', 'kabhi'}
ASSETS = {
    "shankh": ("File:Shankha with rosette.jpg", "Public domain", "Tangopaso"),
    "pile": ("File:Shankhas.jpeg", "Public domain", "Abha S Pradhan"),
    "opening": ("File:Naturalis Biodiversity Center - ZMA.MOLL.356462 - Turbinella pyrum (Linnaeus, 1758) - "
                "Turbinellidae - Mollusc shell.jpeg", "CC0", "Naturalis Biodiversity Center"),
    "sunrise": ("File:Kovalam Beach Sunrise.jpg", "CC0", "Dharma01313"),
    "beach": ("File:Kovalam beach view.JPG", "CC0", "Manu M G"),
    "palms": ("File:Kovalam Beach 2.jpg", "CC0", "Nandukrishna_t_ajith"),
    "fan": ("File:Ceeiling fan.JPG", "Public domain", "Wouter Hagens"),
    "hands": ("File:Cupped Hands monochrome photo.jpg", "CC BY 2.0", "Glen Bledsoe"),
    "ear": ("File:Closeup of a human ear.jpg", "Public domain", "אנדר-ויק at Hebrew Wikipedia"),
    "cups": ("File:Paper Cups - isolated.png", "CC0", "Alanthebox"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {6: 3}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {4: 0.9, 10: 0.9}   # per-line speeds
# 4 (around): at 1.05 "आस पास हमेशा" ran together (medium: "आस पमेशा"); at 0.9 medium hears "आस्पास हमेशा"
# 6 (reso): seed 3 is the clearest "रेजोनेंस यानी गूंज" (medium: "रजोनन्स यानी गूंज"; same length)
# 10 (quiz): at 0.9 both models hear "क्विज टाइम" (at 1.05 "टाइम" was lost)
HOLD = {'hook': 0.1, 'tease': 0.1, 'ear': 0.2, 'reveal': 0.3, 'around': 0.2, 'bounce': 0.25, 'reso': 0.2, 'twist': 0.2, 'home': 0.15, 'safe': 0.15, 'quiz': 1.4, 'answer': 0.2}


def music_hits(tl, kw):
    return [kw(tl, "reveal", "nahi"), kw(tl, "twist", "khaali")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.boom(0.18), kw(tl, "hook", "awaaz"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.3)
    put(M.ding(0.12), kw(tl, "tease", "aas"))
    put(M.pop(), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "ear", "kaan"))
    put(M.whoosh(0.1), kw(tl, "ear", "halki"))
    put(M.pop(), kw(tl, "reveal", "sach"))
    put(M.boom(0.16), kw(tl, "reveal", "nahi"))
    put(M.pop(), kw(tl, "around", "pankhe"))
    put(M.pop(0.12), kw(tl, "around", "hawa"))
    put(M.whoosh(0.12), kw(tl, "bounce", "andar"))
    put(M.ding(0.12), kw(tl, "bounce", "tez"))
    put(M.pop(), kw(tl, "reso", "resonance"))
    put(M.ding(0.12), kw(tl, "reso", "goonj"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(), kw(tl, "twist", "khaali"))
    put(M.pop(0.12), kw(tl, "twist", "hatheli"))
    put(M.ding(0.14), kw(tl, "twist", "wahan"))
    put(M.pop(), kw(tl, "home", "ghar"))
    put(M.pop(), kw(tl, "home", "shor"))
    put(M.pop(), kw(tl, "home", "shaant"))
    put(M.boom(0.14), kw(tl, "safe", "zor"))
    put(M.boom(0.14), kw(tl, "safe", "daalna"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "samundar"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "aas"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
