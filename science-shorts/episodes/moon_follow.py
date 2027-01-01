"""Short: "Chaand hamare saath saath kyun chalta hai?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
Facts used (checked against reliable sources):
- The Moon is very far away, about 3,84,000 km on average. NASA Space Place, "How far away is the Moon?"
  (spaceplace.nasa.gov/moon-distance): the average distance is 238,855 miles (384,400 km). Exploratorium,
  "Seeing: the Moon follows you" (annex.exploratorium.edu/seeing/ideas/moon4.html): "about 384,000 km".
- From a moving car, nearby trees, poles and fences rush past, while the Moon seems to stay in the same place in the
  window. Exploratorium (above): fences and trees "whiz past" while the moon "stays in the same position".
  Vermont Public, "But Why" (4 Jan 2019, John O'Meara, chief scientist, W. M. Keck Observatory): poles fly past, and
  driving one mile is insignificant compared with the Moon's distance.
- The direction to near things changes fast, the direction to far things changes very slowly. Exploratorium:
  "the angle of your direction from distant objects changes much more slowly than the angle of nearby objects".
  NASA Goddard Space Flight Center, Cosmicopia, "Is the Moon following me?" (Dr. Eric Christian, September 2002):
  a closer object shifts to the side more than a farther one, and the Moon is so far away that it does not appear
  to shift. Caltech IPAC, Cool Cosmos, "Why does the Moon follow me when I move?": the Moon is very far away, and
  trees and houses are very close by comparison.
- So the brain feels the Moon is moving along with us. NASA Cosmicopia (above): because the Moon does not seem to
  shift while everything near you does, your brain takes it as moving along at the same speed as you.
- Twist: far mountains also seem to travel with us for a long time. Indiana University, "A Moment of Science",
  "Why does the Sun seem to follow us?" (3 Dec 2020): "if you watch the mountains in the distance, it seems to take
  hours before they move out of your vision". Exploratorium: "The farther away something is, the harder it seems
  to be to get past it".
- Try it safely on a night ride: only with a grown-up, seat belt on, compare a near pole, a far hill and the Moon;
  never put hands or head out of the window, and never look at the Sun (general safety advice, no number used).
Visuals: real photos and clips (the Moon over a tree-lined road at night in India, the Moon over a city at night,
a NASA photo of the full Moon rising behind a lit dome, a full Moon behind a Joshua tree, the Moon over a bridge in
a city, the Moon over the Ladakh mountains, the Moon setting over snowy mountains, clips filmed from a train window
with a fence and trees rushing past and with far hills staying put) as camera moves or framed cards, with clean
drawn graphics: a DIAGRAM of a car with sight lines to a near tree (the angle swings a lot) and to the Moon (the
lines stay almost parallel), a distance counter, a seat and seat-belt drawing (no people), safety signs, labels,
ticks, crosses and quiz cards. No accident images, no faces, no brands.
Photos and clips: Wikimedia Commons (public domain / CC0, CC BY), each licence checked through the Commons API; full
credits in episodes/moon_follow_credits.txt. No photo is reused from moon_day, moon_face, moon_phases or
moon_footprint.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Chaand hamare saath saath kyun chalta hai?"
OUT_NAME = "chaand_hamare_saath_saath_kyun_chalta_hai.mp4"
SLUG = "moon_follow"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Chaand hamare saath saath kyun chalta hai?",
     "चाँद हमारे साथ साथ क्यों चलता है?"),
    ("tease", "Gaadi chale toh chaand bhi chale! End mein quiz bhi hai!",
     "गाड़ी चले तो चाँद भी चले! एंड में क्विज भी है!"),
    ("near", "Gaadi se dekho, paas ke ped tezi se peeche bhaagte hain, par chaand wahin rehta hai!",
     "गाड़ी से देखो, पास के पेड़ तेजी से पीछे भागते हैं, पर चाँद वहीं रहता है!"),
    ("far", "Kyunki chaand bahut, bahut door hai, lagbhag 3,84,000 km!",
     "क्योंकि चाँद बहुत, बहुत दूर है, लगभग तीन लाख चौरासी हजार किलोमीटर!"),
    ("angle", "Paas ki cheezon ki disha jaldi badalti hai, door ki bahut dheere!",
     "पास की चीजों की दिशा जल्दी बदलती है, दूर की बहुत धीरे!"),
    ("brain", "Isliye dimaag ko lagta hai, chaand saath chal raha hai!",
     "इसलिए दिमाग को लगता है, चाँद साथ चल रहा है!"),
    ("twist", "Kya aap jaante ho? Door ke pahaad bhi der tak saath chalte lagte hain!",
     "क्या आप जानते हो? दूर के पहाड़ भी देर तक साथ चलते लगते हैं!"),
    ("ride", "Raat ke safar mein badon ke saath, belt lagakar baitho!",
     "रात के सफर में बड़ों के साथ, बेल्ट लगाकर बैठो!"),
    ("watch", "Phir khamba, pahaad aur chaand dekho, kaun kitna chalta hai?",
     "फिर खंभा, पहाड़ और चाँद देखो, कौन कितना चलता है?"),
    ("safety", "Khidki se haath ya sir bahar mat nikaalna, aur sooraj ko kabhi mat dekhna!",
     "खिड़की से हाथ या सिर बाहर मत निकालना, और सूरज को कभी मत देखना!"),
    ("quiz", "Quiz time! Chaand saath kyun lagta hai, bahut door hone se, ya peecha karne se?",
     "क्विज टाइम! चाँद साथ क्यों लगता है, बहुत दूर होने से, या पीछा करने से?"),
    ("answer", "Bilkul sahi! Chaand bahut door hai! Shaabaash!",
     "बिल्कुल सही! चाँद बहुत दूर है! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"chaand", "saath", "kyun", "chalta", "gaadi", "chale", "quiz", "paas", "ped", "tezi",
             "peeche", "bhaagte", "wahin", "khidki", "bahut", "door", "lagbhag", "3,84,000", "km", "disha",
             "jaldi", "dheere", "dimaag", "pahaad", "der", "safar", "badon", "belt", "khamba", "kaun", "kitna",
             "haath", "sir", "mat", "sooraj", "kabhi", "peecha", "bilkul", "shaabaash"}

ASSETS = {
    "road": ("File:Moonlight withe Road light.jpg", "CC0", "Anshika06"),
    "dome": ("File:Full Moon (201507310001HQ).jpg", "Public domain", "NASA / Bill Ingalls"),
    "city": ("File:Sweden - Stockholm 36 - full moon over the city (6943506838).jpg", "CC BY 2.0", "McKay Savage"),
    "ladakh": ("File:Ladakh (14687169333).jpg", "CC BY 2.0", "Christopher Michel"),
    "snowy": ("File:Supermoon setting in Centennial Mountains WSA (9120319115).jpg", "Public domain",
              "Bureau of Land Management"),
    "bridge": ("File:Super Blue Moon Rises Over City of New Orleans (MAF 20230830 SuperBlueMoon1).jpg", "Public domain",
               "NASA Michoud Assembly Facility / Michael DeMocker"),
    "tree": ("File:Supermoon rising over Queen Valley (20680082663).jpg", "Public domain",
             "Joshua Tree National Park (NPS)"),
}
# Short pieces of videos, used as frames assets/moon_follow/<key>_000.jpg ... (moon_follow.js plays them)
CLIPS = {
    "fence": ("File:View from my train 9 - 13.32.53.webm", "CC BY 4.0", "Rose Abrams"),
    "plain": ("File:Scottish plains and forests - train from Edinburgh to Inverness.webm", "CC0", "Rose Abrams"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 3: 11, 7: 11, 8: 3, 11: 11}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {8: 0.9, 11: 0.9}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "near": 0.1, "far": 0.1, "angle": 0.1, "brain": 0.1, "twist": 0.1,
        "ride": 0.1, "watch": 0.1, "safety": 0.1, "quiz": 1.25, "answer": 0.1}


def music_hits(tl, kw):
    return [kw(tl, "far", "door"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "gaadi") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.12), kw(tl, "near", "paas"))
    put(M.whoosh(0.12), kw(tl, "near", "bhaagte"))
    put(M.pop(), kw(tl, "near", "chaand"))
    put(M.ding(0.12), kw(tl, "near", "wahin"))
    put(M.whoosh(0.12), kw(tl, "far", "bahut"))
    put(M.boom(0.12), kw(tl, "far", "lagbhag"))
    put(M.pop(), kw(tl, "angle", "paas"))
    put(M.whoosh(0.1), kw(tl, "angle", "jaldi"))
    put(M.ding(0.12), kw(tl, "angle", "dheere"))
    put(M.pop(), kw(tl, "brain", "dimaag"))
    put(M.ding(0.12), kw(tl, "brain", "saath"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.boom(0.12), kw(tl, "twist", "pahaad"))
    put(M.pop(), kw(tl, "ride", "safar"))
    put(M.click(0.3), kw(tl, "ride", "belt") + 0.2)                  # belt clicks shut
    put(M.pop(0.12), kw(tl, "watch", "khamba"))
    put(M.pop(0.12), kw(tl, "watch", "pahaad"))
    put(M.pop(0.12), kw(tl, "watch", "chaand"))
    put(M.boom(0.12), kw(tl, "safety", "mat"))
    put(M.boom(0.12), kw(tl, "safety", "sooraj"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "bahut"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "peecha"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
