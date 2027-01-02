"""Short: "Kabootar ghar ka raasta kaise dhoondh leta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

FACTS (kept simple for kids; checked against these sources):
- Homing pigeons find their way back to their home loft even when they are let go very far away.
  Smithsonian Science Education Center, "How Do Birds Navigate?" (4 Jan 2018): homing pigeons "can navigate
  long distances"; Tim Guilford (Professor of Animal Behaviour, University of Oxford), The Conversation, "Explainer:
  how do homing pigeons navigate?" (23 Apr 2014): pigeons "return home from distant release sites".
- Scientists think they put several clues together, and are still not fully sure how.
  Smithsonian Magazine, Laura Helmuth, "How Do Birds Find Their Way Home?" (May 2012): it is "still a mystery"
  (Charles Walcott) and pigeons seem to use every clue they can. Guilford (above): navigation uses several cues.
- Clue 1, the sun: a pigeon uses the sun as a compass (and its body clock to allow for the time of day).
  Guilford (above): a sun compass is one of the pigeon's cues. Stanford (Ehrlich, Dobkin, Wheye), "Navigation and Orientation":
  homing pigeons use the sun as a compass on sunny days.
- Clue 2, the Earth's magnetic field: pigeons probably sense it (said with "shayad").
  Smithsonian Science Education Center (above): studies indicate pigeons use magnetism. Guilford (above): a magnetic
  compass is among their cues; how they sense it is still studied.
- Clue 3, near home they follow landmarks they know, such as roads and rivers.
  Mann, Armstrong, Meade, Freeman, Biro, Guilford (2014), "Landscape complexity influences route-memory formation in
  navigating pigeons", Biology Letters 10(1): 20130885, University of Oxford: pigeons learn habitual routes home,
  possibly by recognising remembered landmarks, and are drawn to linear features such as roads and rivers. Guilford (above): pigeons follow linear
  features such as roads and field edges, and use visual cues near home.
- Clue 4, smell in the air may help too (said with "shayad").
  Guilford (above): smell is one of the strongest ideas, still being tested.
- Twist: long ago people sent letters with pigeons.
  Smithsonian Magazine (above): homing pigeons have been used for long-distance communication for thousands of years.
  Guilford (above): pigeons carried messages in the past. (Kept peaceful: an 1873 engraving of message pigeons and a
  1926 photo of a greeting carried by pigeon; no war pictures.)
- Home activity (with a grown-up): watch a group of pigeons from a balcony and see them circle and land back on the
  same roof; watch from far, never chase, catch or touch them, and wash hands afterwards.

PHOTOS: real Wikimedia Commons files, licences PD / CC0 / CC BY only, listed in ASSETS and in pigeon_home_credits.txt.
None of them is used in an earlier Short (the photos of birds, birds_v, parrot_talk and bee_dance are not reused).
Watermarks cropped off; two tiny car number plates in the rooftop photo blurred. No racing, no cages, no hurt birds,
no birds of prey, no war scenes. The long-way-home map, the sun compass, the Earth's magnetic field lines and the map
with a road and a river are labelled drawings (DIAGRAM); the pigeon marker on them is a real photo.
"""
TITLE = "Kabootar ghar ka raasta kaise dhoondh leta hai?"
OUT_NAME = "kabootar_ghar_ka_raasta_kaise_dhoondh_leta_hai.mp4"
SLUG = "pigeon_home"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Kabootar ghar ka raasta kaise dhoondh leta hai?",
     "कबूतर घर का रास्ता कैसे ढूंढ लेता है?"),
    ("tease", "Woh kai suraag ek saath jodta hai! End mein quiz bhi hai!",
     "वो कई सुराग एक साथ जोड़ता है! एंड में क्विज भी है!"),
    ("far", "Homing kabootar ko bahut door chhodo, tab bhi woh ghar laut aata hai!",
     "होमिंग कबूतर को बहुत दूर छोड़ो, तब भी वो घर लौट आता है!"),
    ("sun", "Sooraj hai pehla suraag! Woh sooraj ko compass ki tarah istemaal karta hai!",
     "सूरज है पहला सुराग! वो सूरज को कंपास की तरह इस्तेमाल करता है!"),
    ("magnet", "Dharti ki chumbak shakti doosra suraag hai, shayad woh ise mehsoos karta hai!",
     "धरती की चुंबक शक्ति दूसरा सुराग है, शायद वो इसे महसूस करता है!"),
    ("land", "Ghar ke paas, woh jaani pehchaani sadak aur nadi dekh kar raasta pakadta hai!",
     "घर के पास, वो जानी पहचानी सड़क और नदी देख कर रास्ता पकड़ता है!"),
    ("smell", "Hawa ki mehak bhi shayad uski madad karti hai!",
     "हवा की महक भी शायद उसकी मदद करती है!"),
    ("twist", "Kya aap jaante ho? Pehle zamaane mein kabootar chitthi pahunchaate the!",
     "क्या आप जानते हो? पहले जमाने में कबूतर चिट्ठी पहुंचाते थे!"),
    ("home", "Ghar par dekho! Badon ke saath, balcony se kabootaron ka jhund dekho!",
     "घर पर देखो! बड़ों के साथ, बालकनी से कबूतरों का झुंड देखो!"),
    ("home", "Woh chakkar lagaakar usi chhat par laut aate hain! Door se hi dekhna, aur haath dho lena!",
     "वो चक्कर लगाकर उसी छत पर लौट आते हैं! दूर से ही देखना, और हाथ धो लेना!"),
    ("quiz", "Quiz time! Kabootar raasta kaise dhoondhta hai, sooraj aur chumbak shakti se, ya phone ke map se?",
     "क्विज टाइम! कबूतर रास्ता कैसे ढूंढता है, सूरज और चुंबक शक्ति से, या फोन के मैप से?"),
    ("answer", "Bilkul sahi, sooraj aur dharti ki chumbak shakti se! Shaabaash!",
     "बिल्कुल सही, सूरज और धरती की चुंबक शक्ति से! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {'bilkul', 'chakkar', 'chhat', 'chitthi', 'chumbak', 'compass', 'dharti', 'door', 'ghar', 'haath',
             'homing', 'jhund', 'mehak', 'nadi', 'quiz', 'raasta', 'sadak', 'sahi', 'shaabaash', 'sooraj', 'suraag',
             'badon'}
ASSETS = {
    "town": ("File:Dehradun pic.jpg", "CC BY 4.0", "GymPediaWarrior"),
    "sky": ("File:Birds flying 2023.jpg", "CC0", "Ranveer Suthar"),
    "flock": ("File:Birds of a feather... - Mumbai, India.jpg", "CC0", "Mustang Joe"),
    "homer": ("File:Homing Pigeon.jpg", "CC BY 4.0", "Sundaramoorthy K"),
    "loft": ("File:PikiWiki Israel 18900 Homing pigeons in Talmei-Yosef.JPG", "CC BY 2.5", "ד\"ר אביש טייכר"),
    "flight": ("File:A Feral Pigeon in Flight (49801073261).jpg", "CC BY 2.0", "Hari K Patibanda"),
    "ledge": ("File:A Feral Pigeon landing on a building ledge (49824608837).jpg", "CC BY 2.0", "Hari K Patibanda"),
    "wall": ("File:A Pigeon in India (9240455882).jpg", "CC BY 2.0", "Vikramdeep Sidhu from Jhajjar, India"),
    "engrave": ("File:Pigeon Messengers (Harper's Engraving).png", "Public domain", "Unknown author (Harper's, 1873)"),
    "mayor": ("File:Greetings fly to Portland- Mayor Brown and pigeon, May 26, 1926 (MOHAI 5224).jpg", "Public domain",
              "Webster & Stevens"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {5: 13, 7: 3, 10: 11}      # 5: no extra word at the start; 7: "kabootar" clear; 10: "kabootar" clear
F5_SPEEDS = {0: 0.9, 9: 0.9, 11: 0.9}  # 0: "ghar" kept; 9: "chakkar" kept; 11: "bilkul sahi" kept
HOLD = {'hook': 0.1, 'tease': 0.1, 'far': 0.1, 'sun': 0.1, 'magnet': 0.1, 'land': 0.1, 'smell': 0.1, 'twist': 0.1, 'home': 0.1, 'quiz': 1.25, 'answer': 0.1}


def music_hits(tl, kw):
    return [kw(tl, "sun", "compass"), kw(tl, "twist", "kya")]


def kw2(tl, scene, n, word):
    """Time of a caption word in the n-th line after a scene's first line (build.kw looks only at the first)."""
    l = tl["lines"][tl["scenes"][scene]["line"] + n]
    for w in l["words"]:
        if "".join(c for c in w["w"].lower() if c.isalnum()).startswith(word):
            return w["s"]
    return l["s"]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kaise"))
    put(M.whoosh(0.12), kw(tl, "tease", "suraag") - 0.1)
    for i in range(4):                                               # the four clue tiles pop
        put(M.pop(0.1), kw(tl, "tease", "suraag") + 0.18 * i, pan=-0.3 + 0.2 * i)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "far", "homing"))
    put(M.pop(0.12), kw(tl, "far", "door"))
    put(M.whoosh(0.12), kw(tl, "far", "laut"))
    put(M.ding(0.12), kw(tl, "far", "laut") + 1.4)
    put(M.pop(), kw(tl, "sun", "sooraj"))
    put(M.ding(0.12), kw(tl, "sun", "compass"))
    put(M.pop(), kw(tl, "magnet", "dharti"))
    put(M.whoosh(0.1), kw(tl, "magnet", "chumbak"))
    put(M.pop(0.12), kw(tl, "magnet", "shayad"))
    put(M.pop(), kw(tl, "land", "paas"))
    put(M.pop(0.12), kw(tl, "land", "sadak"))
    put(M.pop(0.12), kw(tl, "land", "nadi"))
    put(M.ding(0.12), kw(tl, "land", "raasta"))
    put(M.whoosh(0.1), kw(tl, "smell", "mehak"))
    put(M.pop(0.12), kw(tl, "smell", "madad"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.whoosh(0.12), kw(tl, "twist", "chitthi"))
    put(M.ding(0.12), kw(tl, "twist", "pahunchaate"))
    put(M.pop(), kw(tl, "home", "badon"))
    put(M.pop(0.12), kw(tl, "home", "jhund"))
    put(M.whoosh(0.12), kw2(tl, "home", 1, "chakkar"))
    put(M.ding(0.12), kw2(tl, "home", 1, "laut"))
    put(M.pop(0.12), kw2(tl, "home", 1, "door"))
    put(M.pop(0.12), kw2(tl, "home", 1, "haath"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "sooraj"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "phone"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.pop(0.12), kw(tl, "answer", "sooraj"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
