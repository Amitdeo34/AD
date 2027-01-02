"""Short: "Pahaad ya khaali kamre mein goonj kyun sunai deti hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- Sound travels through the air as vibrations passed from molecule to molecule: a sound wave.
  NASA, "Seeing Sound" educator guide (grades K-8): sound is "transmitted ... through vibration"; "when a sound is
  created it causes the molecule nearest the source to vibrate ... from molecule to molecule"; "A sound wave is the
  name given to the pattern a sound creates".
- When sound hits a big hard surface (a wall, the rock face of a hill or mountain), most of it bounces back.
  UNSW Sydney / The Conversation, "Curious Kids: what makes an echo?" (Noel Hanna, UNSW Global, physics educator,
  19 Mar 2019): "When sound travelling in air (we call this a sound wave) hits a hard flat surface ... most of it
  bounces back"; "the hard wall of rock on the other side of the valley".
  Northern Illinois University STEAM / WNIJ, "The Sound of Science: Why does sound reflect more in an empty room?"
  (6 May 2022): "harder surfaces like brick walls don't absorb as much of the sound energy"; "The sound waves will
  reflect off the surface as an echo."
- To hear an echo, the surface must be far enough away, because it takes time for the sound to come back.
  The Conversation / UNSW (above): "there has to be a lot of space between the sound source and the thing (wall or
  mountain) that it hits and bounces back"; "it takes time for the sound to come back as an echo."
- Twist: an empty room echoes more, a furnished room less; soft things (a sofa, curtains, a carpet) soak up sound.
  NIU STEAM (above): a softer surface such as a sofa "will absorb more" of the energy; acoustic panels work "by
  absorbing sound energy that would otherwise echo off the walls". Penn State University, Graduate Program in
  Acoustics, Daniel A. Russell, "Reverberation time of a small room" (updated 16 Jan 2024): in a bare room and the
  same room with carpet, "The carpet noticeably reduced the reverberation time" (about 2.6 s empty, 0.93 s with carpet).
  University of Illinois physics course (PHYS 406): porous materials such as curtains and carpets absorb sound.
- Gol Gumbaz (Vijayapura, Karnataka): sounds in its Whispering Gallery echo many times.
  Government of India, Ministry of Tourism, Incredible India, "Gol Gumbaz": sounds "reverberating 10-11 times due to
  its outstanding acoustic features"; "even whispers resonate loud and clear". (The number is not in the voice.)
- Home activity (with a grown-up): clap once in an empty room, then in a room with a sofa and curtains, and hear the
  difference. Safety line: stay away from cliff edges and wells.
- Left out: the speed of sound (already in the thunder_late Short) and bats/dolphins (bat_hang, dolphin_sleep).

PHOTOS: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS and in echo_goonj_credits.txt.
None of them is used in an earlier Short (the photos of shell_sound, thunder_late, bat_hang and dolphin_sleep are not
reused). No cliff edges, no wells, no one shouting at people or animals. The sound-wave pictures are labelled
drawings (DIAGRAM).
"""
TITLE = "Pahaad ya khaali kamre mein goonj kyun sunai deti hai?"
OUT_NAME = "pahaad_ya_khaali_kamre_mein_goonj_kyun.mp4"
SLUG = "echo_goonj"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Pahaad ya khaali kamre mein goonj kyun sunai deti hai?",
     "पहाड़ या खाली कमरे में गूंज क्यों सुनाई देती है?"),
    ("tease", "Raaz hai aawaaz ke ek khel mein! End mein quiz bhi hai!",
     "राज है आवाज के एक खेल में! एंड में क्विज भी है!"),
    ("waves", "Aawaaz hawa mein, lehron ki tarah chalti hai!",
     "आवाज हवा में, लहरों की तरह चलती है!"),
    ("bounce", "Pahaad ya pakki deewar se takra kar, aawaaz waapas laut aati hai!",
     "पहाड़ या पक्की दीवार से टकरा कर, आवाज वापस लौट आती है!"),
    ("late", "Deewar door ho, toh aawaaz der se lautti hai, aur hum apne shabd dobaara sunte hain!",
     "दीवार दूर हो, तो आवाज देर से लौटती है, और हम अपने शब्द दोबारा सुनते हैं!"),
    ("twist", "Kya aap jaante ho? Khaali kamre mein goonj zyada aati hai, saamaan waale kamre mein kam!",
     "क्या आप जानते हो? खाली कमरे में गूंज ज्यादा आती है, सामान वाले कमरे में कम!"),
    ("soft", "Kyunki sofa, parde aur kaaleen jaisi naram cheezein, aawaaz ko sokh leti hain!",
     "क्योंकि सोफा, पर्दे और कालीन जैसी नरम चीजें, आवाज को सोख लेती हैं!"),
    ("gumbaz", "Vijayapura ke Gol Gumbaz mein, halki aawaaz bhi kai baar goonjti hai!",
     "विजयपुरा के गोल गुंबज में, हल्की आवाज भी कई बार गूंजती है!"),
    ("home", "Ghar par dekho! Badon ke saath, khaali kamre mein taali bajao, phir sofe waale kamre mein!",
     "घर पर देखो! बड़ों के साथ, खाली कमरे में ताली बजाओ, फिर सोफे वाले कमरे में!"),
    ("safe", "Dhyaan rahe, pahaad ke kinaare aur kuen se hamesha door raho!",
     "ध्यान रहे, पहाड़ के किनारे और कुएं से हमेशा दूर रहो!"),
    ("quiz", "Quiz time! Goonj kyun aati hai, aawaaz takra kar lautti hai, ya koi chhupkar bolta hai?",
     "क्विज टाइम! गूंज क्यों आती है, आवाज टकरा कर लौटती है, या कोई छुपकर बोलता है?"),
    ("answer", "Bilkul sahi, aawaaz takra kar lautti hai! Shaabaash!",
     "बिल्कुल सही, आवाज टकरा कर लौटती है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'goonj', 'lehron', 'takra', 'waapas', 'door', 'der', 'dobaara', 'zyada', 'kam', 'naram', 'sokh', 'gumbaz',
             'kai', 'taali', 'badon', 'kinaare', 'kuen', 'hamesha', 'bilkul', 'shaabaash', 'quiz', 'raaz', 'khel'}
ASSETS = {
    "hill": ("File:Cold Desert of Spiti.jpg", "CC0", "Poojilsharma07"),
    "valley": ("File:Spiti, Himachal Pradesh, India.jpg", "CC0", "avalok"),
    "empty": ("File:Riverside Plaza 2014-08-26 - apartment interior 1.jpg", "CC BY 4.0", "August Schwerdfeger"),
    "sofa": ("File:Elmsley B & B Living Room, Natchez MS.jpg", "CC BY 2.0", "Larry Ehl"),
    "plush": ("File:Residential interior LCCN2015645968.tif", "Public domain", "Carol M. Highsmith (Library of Congress)"),
    "gumbaz": ("File:Gol Gumbaz, the mausoleum of Mohammed Adil Shah, in Vijaypura 01.jpg", "CC BY 4.0", "Pinakpani"),
    "dome": ("File:Interior of Gol Gumbaz building in Vijaypura, Karnataka 01.jpg", "CC BY 4.0", "Pinakpani"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {}
F5_SPEEDS = {}   # per-line speeds
HOLD = {'hook': 0.1, 'tease': 0.1, 'waves': 0.1, 'bounce': 0.1, 'late': 0.1, 'twist': 0.1, 'soft': 0.1,
        'gumbaz': 0.1, 'home': 0.1, 'safe': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "bounce", "takra"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "goonj"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.1), kw(tl, "waves", "lehron"))
    put(M.boom(0.12), kw(tl, "bounce", "takra"))
    put(M.whoosh(0.1), kw(tl, "bounce", "waapas"))
    put(M.pop(), kw(tl, "late", "door"))
    put(M.ding(0.12), kw(tl, "late", "dobaara"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.ding(0.12), kw(tl, "twist", "zyada"))
    put(M.pop(0.12), kw(tl, "twist", "kam"))
    put(M.pop(), kw(tl, "soft", "sofa"))
    put(M.pop(0.12), kw(tl, "soft", "parde"))
    put(M.pop(0.12), kw(tl, "soft", "kaaleen"))
    put(M.ding(0.12), kw(tl, "soft", "sokh"))
    put(M.whoosh(0.12), kw(tl, "gumbaz", "gol"))
    put(M.ding(0.12), kw(tl, "gumbaz", "kai"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.click(0.5), kw(tl, "home", "taali"))
    put(M.pop(0.12), kw(tl, "home", "sofe"))
    put(M.pop(), kw(tl, "safe", "kinaare"))
    put(M.pop(0.12), kw(tl, "safe", "kuen"))
    put(M.ding(0.12), kw(tl, "safe", "door"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "takra"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "chhupkar"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
