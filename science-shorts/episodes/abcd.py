"""Long video (16:9): "A for Apple, B for Ball" — a funny A to Z alphabet video for kids 3-8 and their parents
(Hindi/Hinglish). Made for kids.

FORMAT = "long" (1920x1080, 30 fps), built like episodes/photosynthesis.py, but every scene is drawn by hand in
episodes/abcd.js (a bright sky background instead of the starry one, real Wikimedia Commons photos with gentle
camera moves, big "Aa" letters, "A for Apple" text, a small sound word per letter). No cartoons, no drawn faces.

Every letter follows the same pattern so small kids can join in: the letter bounces in, the voice says it twice,
then "A for Apple!", then one short line with a real, funny fact or behaviour of the thing, and a small sound word.

Facts used (kept simple; checked Dec 2026):
  - apples float in water: about a quarter of an apple's volume is air (common kitchen science; e.g. Library of
    Congress "Everyday Mysteries", Why do apples float?)
  - cats sleep a lot, often 12-16 hours a day, more than half the day (Cornell Feline Health Center)
  - dogs wag their tails when they are happy or excited (American Kennel Club)
  - elephants suck water into the trunk and spray it over themselves to bathe and cool down (San Diego Zoo)
  - most fish have no eyelids, so they rest with their eyes open (NOAA Fisheries / Smithsonian Ocean)
  - goats are curious and nibble and taste many things, paper too (they do not really eat tin cans) (Penn State
    Extension, goat behaviour)
  - a laying hen can lay about one egg a day (USDA / university poultry extension)
  - a lion's roar can be heard up to about 8 km away (Smithsonian's National Zoo)
  - mango is called the king of fruits and is India's national fruit (Government of India, National Portal)
  - chess: the queen is the most powerful piece (FIDE Laws of Chess, the queen moves any number of squares
    along a rank, file or diagonal)
  - rabbits move by hopping and can run very fast (Smithsonian's National Zoo)
  - about 1.3 million Earths could fit inside the Sun (NASA Space Place)
  - botanically the tomato is a fruit, used in cooking as a vegetable (Library of Congress "Everyday Mysteries")
  - yaks have long, thick shaggy hair that keeps them warm in the cold high mountains (San Diego Zoo)
  - every zebra's stripe pattern is different, like a fingerprint (San Diego Zoo / Smithsonian's National Zoo)
"""

TITLE = "A for Apple B for Ball"
OUT_NAME = "a_for_apple_abcd.mp4"
SLUG = "abcd"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # YouTube turns notifications off on made-for-kids videos: no bell anywhere

# key, letter name (Devanagari), word (caption), word (voice), funny line (caption), funny line (voice)
LETTERS = [
    ("a", "ए", "Apple", "एप्पल", "Apple paani mein daalo, toh doobta nahi, tairta hai!",
     "एप्पल पानी में डालो, तो डूबता नहीं, तैरता है!"),
    ("b", "बी", "Ball", "बॉल", "Ball ko zameen par patko, toh uchhal kar wapas aati hai!",
     "बॉल को जमीन पर पटको, तो उछल कर वापस आती है!"),
    ("c", "सी", "Cat", "कैट", "Cat din ke aadhe se bhi zyaada samay, soti rehti hai!",
     "कैट दिन के आधे से भी ज्यादा समय, सोती रहती है!"),
    ("d", "डी", "Dog", "डॉग", "Dog khush hota hai, toh poonchh hilata hai!",
     "डॉग खुश होता है, तो पूँछ हिलाता है!"),
    ("e", "ई", "Elephant", "एलिफेंट", "Elephant apni soond se, khud par paani daal kar nahata hai!",
     "एलिफेंट अपनी सूंड से, खुद पर पानी डाल कर नहाता है!"),
    ("f", "एफ", "Fish", "फिश", "Fish toh aankhein khol kar hi so jaati hai!",
     "फिश तो आँखें खोल कर ही सो जाती है!"),
    ("g", "जी", "Goat", "गोट", "Goat sab kuch khaane ki koshish karti hai, kaagaz bhi!",
     "गोट सब कुछ खाने की कोशिश करती है, कागज भी!"),
    ("h", "एच", "Hen", "हेन", "Hen lagbhag roz ek anda deti hai!",
     "हेन लगभग रोज एक अंडा देती है!"),
    ("i", "आई", "Ice cream", "आइसक्रीम", "Ice cream jaldi khao, warna pighal jaayegi!",
     "आइसक्रीम जल्दी खाओ, वरना पिघल जाएगी!"),
    ("j", "जे", "Jug", "जग", "Garmi mein jug bhar ke thanda paani, gat gat gat!",
     "गर्मी में जग भर के ठंडा पानी, गट गट गट!"),
    ("k", "के", "Kite", "काइट", "Hawa chali, aur kite udi aasmaan mein oonchi!",
     "हवा चली, और काइट उड़ी आसमान में ऊँची!"),
    ("l", "एल", "Lion", "लायन", "Lion jab dahaadta hai, toh awaaz bahut door tak jaati hai!",
     "लायन जब दहाड़ता है, तो आवाज बहुत दूर तक जाती है!"),
    ("m", "एम", "Mango", "मैंगो", "Mango ko kehte hain, phalon ka raja!",
     "मैंगो को कहते हैं, फलों का राजा!"),
    ("n", "एन", "Nest", "नेस्ट", "Nest chidiya ka ghar hai, tinke jod jod kar bana!",
     "नेस्ट चिड़िया का घर है, तिनके जोड़ जोड़ कर बना!"),
    ("o", "ओ", "Orange", "ऑरेंज", "Orange chheelo, toh andar nikalti hain rasili phaankein!",
     "ऑरेंज छीलो, तो अंदर निकलती हैं रसीली फाँकें!"),
    ("p", "पी", "Parrot", "पैरट", "Parrot hamari baatein dohra sakta hai, hello hello!",
     "पैरट हमारी बातें दोहरा सकता है, हेलो हेलो!"),
    ("q", "क्यू", "Queen", "क्वीन", "Chess mein Queen sabse taakatwar mohra hai!",
     "चेस में क्वीन सबसे ताकतवर मोहरा है!"),
    ("r", "आर", "Rabbit", "रैबिट", "Rabbit hop hop karke, bahut tez bhaagta hai!",
     "रैबिट हॉप हॉप करके, बहुत तेज भागता है!"),
    ("s", "एस", "Sun", "सन", "Sun itna bada hai, ki usme laakhon Prithvi samaa jaayein!",
     "सन इतना बड़ा है, कि उसमें लाखों पृथ्वी समा जाएँ!"),
    ("t", "टी", "Tomato", "टोमैटो", "Tomato asal mein ek phal hai, sabzi nahi!",
     "टोमैटो असल में एक फल है, सब्जी नहीं!"),
    ("u", "यू", "Umbrella", "अम्ब्रेला", "Baarish aayi toh umbrella kholo, aur sookhe raho!",
     "बारिश आई तो अम्ब्रेला खोलो, और सूखे रहो!"),
    ("v", "वी", "Van", "वैन", "School van aayi, peep peep! Chalo school!",
     "स्कूल वैन आई, पीप पीप! चलो स्कूल!"),
    ("w", "डब्ल्यू", "Watch", "वॉच", "Watch ki suiyaan chalti rehti hain, tick tock tick tock!",
     "वॉच की सुइयाँ चलती रहती हैं, टिक टॉक टिक टॉक!"),
    ("x", "एक्स", "Xylophone", "जाइलोफोन", "Xylophone par dandi maaro, toh nikalte hain pyaare sur!",
     "जाइलोफोन पर डंडी मारो, तो निकलते हैं प्यारे सुर!"),
    ("y", "वाई", "Yak", "याक", "Yak ke lambe ghane baal, use barf mein bhi garam rakhte hain!",
     "याक के लंबे घने बाल, उसे बर्फ में भी गरम रखते हैं!"),
    ("z", "जेड", "Zebra", "जेबरा", "Har zebra ki dhaariyan alag hoti hain, hamare fingerprint jaisi!",
     "हर जेबरा की धारियाँ अलग होती हैं, हमारे फिंगरप्रिंट जैसी!"),
]

LINES = [
    ("hook", "A se Z tak, har letter ke saath ek mazedaar surprise!",
     "ए से जेड तक, हर लेटर के साथ एक मजेदार सरप्राइज!"),
    ("hook", "Koi soond se nahata hai, koi kaagaz kha jaata hai!",
     "कोई सूंड से नहाता है, कोई कागज खा जाता है!"),
    ("title", "Taiyaar ho? Chalo, seekhte hain ABCD!",
     "तैयार हो? चलो, सीखते हैं ए बी सी डी!"),
]
for _k, _n, _w, _wv, _g, _gv in LETTERS:
    _L = _k.upper()
    LINES.append((_k, f"{_L}, {_L}! {_L} for {_w}!", f"{_n}, {_n}! {_n} फॉर {_wv}!"))
    LINES.append((_k, _g, _gv))
LINES += [
    ("guess", "Ab tumhari baari! Photo dekho, aur jaldi batao!",
     "अब तुम्हारी बारी! फोटो देखो, और जल्दी बताओ!"),
    ("q1", "Ye kaun hai? Kis letter se shuru hota hai?",
     "ये कौन है? किस लेटर से शुरू होता है?"),
    ("q1", "L for Lion! Shabaash!",
     "एल फॉर लायन! शाबाश!"),
    ("q2", "Ab ye kya hai? Batao batao!",
     "अब ये क्या है? बताओ बताओ!"),
    ("q2", "M for Mango! Bahut badhiya!",
     "एम फॉर मैंगो! बहुत बढ़िया!"),
    ("q3", "Ye kya hai? Socho socho!",
     "ये क्या है? सोचो सोचो!"),
    ("q3", "U for Umbrella! Ekdum sahi!",
     "यू फॉर अम्ब्रेला! एकदम सही!"),
    ("q4", "Aakhri sawaal! Ye kaun hai?",
     "आखिरी सवाल! ये कौन है?"),
    ("q4", "Z for Zebra! Tum toh champion ho!",
     "जेड फॉर जेबरा! तुम तो चैंपियन हो!"),
    ("az", "Ab sab ek saath bolo, A se Z tak, fatafat!",
     "अब सब एक साथ बोलो, ए से जेड तक, फटाफट!"),
    ("az", "A, B, C, D, E, F, G!",
     "ए, बी, सी, डी, ई, एफ, जी!"),
    ("az", "H, I, J, K, L, M, N, O, P!",
     "एच, आई, जे, के, एल, एम, एन, ओ, पी!"),
    ("az", "Q, R, S, T, U, V!",
     "क्यू, आर, एस, टी, यू, वी!"),
    ("az", "W, X, Y aur Z!",
     "डब्ल्यू, एक्स, वाई और जेड!"),
    ("end", "Shabaash! Tumne poori ABCD seekh li!",
     "शाबाश! तुमने पूरी ए बी सी डी सीख ली!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar padhai ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार पढ़ाई के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {w.lower().split()[0] for _, _, w, _, _, _ in LETTERS} | {"abcd", "subscribe", "like", "shabaash", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
ASSETS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
_IDX = {s: i for i, (s, _, _) in reversed(list(enumerate(LINES)))}      # first line of each scene
# per-line seeds and speeds, chosen by faster-whisper checks of every line (others: seed 7, speed 1.05).
F5_SEEDS = {}
# the "A, A! A for Apple!" lines, quiz answers and the letter lists: slower, so the short letter names at the
# line start are not dropped and small kids can join in
F5_SPEEDS = {**{_IDX[k]: 0.9 for k, *_ in LETTERS},
             **{_IDX[q] + 1: 0.9 for q in ("q1", "q2", "q3", "q4")},
             **{_IDX["az"] + k: 0.85 for k in (1, 2, 3, 4)}}
PAUSE = {_IDX[q]: 3.3 for q in ("q1", "q2", "q3", "q4")}   # quiz: thinking time (a 3-2-1 countdown) after the question
GAP, SCENE_GAP = 0.28, 0.4
HOLD = {**{k: 0.7 for k, *_ in LETTERS}, "az": 0.6}        # let each letter's funny moment land
TAIL = 3.4

GROUPS = {"a": "A se E", "f": "F se J", "k": "K se O", "p": "P se T", "u": "U se Z"}
SCENES = {"hook": {"chapter": "Intro", "brand": False}, "title": {"brand": False},
          **{k: {"brand": False, **({"chapter": GROUPS[k]} if k in GROUPS else {})} for k, *_ in LETTERS},
          "guess": {"chapter": "Guess karo!", "brand": False},
          "q1": {"brand": False}, "q2": {"brand": False}, "q3": {"brand": False}, "q4": {"brand": False},
          "az": {"chapter": "A to Z ek saath!", "brand": False},
          "end": {"chapter": "Shabaash! Bye bye", "brand": False}}
