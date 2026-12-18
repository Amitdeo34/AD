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

# every 4th letter, the kids say it too: "Ab tum bolo!", a short wait, then the voice says it again
BOLO = "dhlptx"
# every 5th letter (and Z): confetti and "Shabaash! E tak pahunch gaye!" (said, and on screen)
CHEER = {"e": "E TAK PAHUNCH GAYE!", "j": "J TAK PAHUNCH GAYE!", "o": "O TAK PAHUNCH GAYE!",
         "t": "T TAK PAHUNCH GAYE!", "y": "Y TAK PAHUNCH GAYE!", "z": "POORI ABCD HO GAYI!"}
_CHEER_LINE = {k: (f"Shabaash! {k.upper()} tak pahunch gaye!", f"शाबाश! {{}} तक पहुँच गए!") for k in CHEER}
_CHEER_LINE["z"] = ("Shabaash! Z tak, poori ABCD ho gayi!", "शाबाश! जेड तक, पूरी ए बी सी डी हो गई!")
LINES = [
    ("hook", "Aaj hum A se Z tak masti karenge, aur end mein ek mazedaar quiz hai!",
     "आज हम ए से जेड तक मस्ती करेंगे, और एंड में एक मजेदार क्विज है!"),
    ("hook", "Dekhte hain, tum kitne jawab de paate ho!",
     "देखते हैं, तुम कितने जवाब दे पाते हो!"),
    ("title", "Chalo, seekhte hain ABCD!",
     "चलो, सीखते हैं ए बी सी डी!"),
]
_BOLO_IDX, _CHEER_IDX = {}, {}
for _k, _n, _w, _wv, _g, _gv in LETTERS:
    _L = _k.upper()
    LINES.append((_k, f"{_L}, {_L}! {_L} for {_w}!", f"{_n}, {_n}! {_n} फॉर {_wv}!"))
    if _k in BOLO:
        _BOLO_IDX[_k] = len(LINES)
        LINES.append((_k, "Ab tum bolo!", "अब तुम बोलो!"))
        LINES.append((_k, f"{_L} for {_w}!", f"{_n} फॉर {_wv}!"))
    LINES.append((_k, _g, _gv))
    if _k in CHEER:
        _CHEER_IDX[_k] = len(LINES)
        LINES.append((_k, _CHEER_LINE[_k][0], _CHEER_LINE[_k][1].format(_n)))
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
    ("q4", "Ye kaun bol raha hai, meow meow?",
     "ये कौन बोल रहा है, म्याऊँ म्याऊँ?"),
    ("q4", "Billi! C for Cat! Wah wah!",
     "बिल्ली! सी फॉर कैट! वाह वाह!"),
    ("q5", "Aakhri sawaal, thoda mushkil! Ye kaun hai?",
     "आखिरी सवाल, थोड़ा मुश्किल! ये कौन है?"),
    ("q5", "Z for Zebra! Tum toh champion ho!",
     "जेड फॉर जेबरा! तुम तो चैंपियन हो!"),
    ("az", "Ab sab ek saath bolo, A se Z tak, fatafat!",
     "अब सब एक साथ बोलो, ए से जेड तक, फटाफट!"),
]
# "A to Z ek saath": the whole alphabet as a quick chant, "A for Apple, B for Ball, ..." (each letter's photo pops up)
_AZ = [LETTERS[0:5], LETTERS[5:10], LETTERS[10:15], LETTERS[15:20], LETTERS[20:23], LETTERS[23:26]]
for _grp in _AZ:
    _cap = [f"{_k.upper()} for {_w}" for _k, _n, _w, _wv, _g, _gv in _grp]
    _dev = [f"{_n} फॉर {_wv}" for _k, _n, _w, _wv, _g, _gv in _grp]
    if _grp is _AZ[-1]:
        _cap[-1], _dev[-1] = "aur " + _cap[-1], "और " + _dev[-1]
    LINES.append(("az", ", ".join(_cap) + "!", ", ".join(_dev) + "!"))
LINES += [
    ("end", "Shabaash! Tumne poori ABCD seekh li!",
     "शाबाश! तुमने पूरी ए बी सी डी सीख ली!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar padhai ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार पढ़ाई के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {w.lower().split()[0] for _, _, w, _, _, _ in LETTERS} | {"abcd", "subscribe", "like", "shabaash", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
ASSETS = {
    "apple": ("File:Honeycrisp-Apple.jpg", "CC0", "Evan-Amos"),
    "ball": ("File:Football on fall ground (Unsplash).jpg", "CC0", "C MA chancema"),
    "cat": ("File:Sleeping cat on her back.jpg", "CC BY 2.0", "Umberto Salvagnin"),
    "dog": ("File:An Indian Pariah Dog.jpg", "CC0", "Amogh Tripathi"),
    "elephant": ("File:Take a shower (7039503877).jpg", "CC BY 2.0", "Alias 0591 from the Netherlands"),
    "fish": ("File:Bicolored goldfish (Carassius auratus) swimming in Lucknow Zoo Aquarium 01.jpg", "CC0", "Gkm563"),
    "hen": ("File:Just a barnyard hen. (Gallus gallus domesticus) (11177385473).jpg", "CC0", "Bernard Spragg. NZ"),
    "icecream": ("File:Ice cream cone with spoon.jpg", "CC0", "Thegreatmutata"),
    "icecream2": ("File:Es krim cone rasa taro.jpg", "CC BY 4.0", "Skylar.ire"),
    "jug3": ("File:Geëmailleerde waterkan - INDUS V01647.JPG", "CC0", "INDUS collection"),
    "kite": ("File:Multicolored kite.jpg", "CC BY 4.0", "Hindustanilanguage"),
    "lion": ("File:Lion, Mid-Roar.jpg", "CC BY 2.0", "Justin Hall"),
    "lion2": ("File:Asiatic Lion Gir Forest India.jpg", "CC BY 3.0", "Nikunj vasoya"),
    "mango": ("File:Irwin Mango 20110726.jpg", "Public domain", "Evo101469"),
    "nest2": ("File:Cardinal nest with eggs.jpg", "CC0", "Narasimhamurthy Gannavarapu"),
    "orange": ("File:Oranges blood vs regular.jpg", "Public domain", "Shadiac"),
    "orange2": ("File:Ambersweet oranges.jpg", "Public domain", "USDA ARS"),
    "parrot2": ("File:A Parakeet Portrait - Flickr - VinothChandar.jpg", "CC BY 2.0", "Vinoth Chandar"),
    "queen2": ("File:Reina (8196553200).jpg", "CC BY 2.0", "Juanedc"),
    "rabbit": ("File:Rabbit resting.jpg", "CC0", "Wilfredo Rodríguez"),
    "tomato": ("File:Solanum lycopersicum 'Kentucky Beefsteak' (tomato), fruit (SaatPilot).jpg", "CC BY 4.0", "Steffen Bauer SaatPilot"),
    "umbrella2": ("File:Red umbrella1.jpg", "CC BY 4.0", "Mary and Andrew"),
    "van": ("File:School Van - Sargachi - Murshidabad 2014-11-11 8884.JPG", "CC BY 3.0", "Biswarup Ganguly"),
    "watch": ("File:Admes wristwatch.jpg", "CC BY 3.0", "Kanderstegen"),
    "xylophone3": ("File:Toy xylophone.jpg", "CC BY 2.0", "Frédérique Voisin-Demery"),
    "yak": ("File:Saddled yak at Pangong Lake Ladakh.jpg", "CC BY 4.0", "Lianguanlun"),
    "zebra": ("File:Zebra Allwetterzoo Münster.jpg", "CC BY 3.0", "Pro2"),
    "egg": ("File:Egg upright.jpg", "Public domain", "Paolo Neo"),
    "earth": ("File:The Earth seen from Apollo 17.jpg", "Public domain", "NASA / Apollo 17 crew"),
}
# not fetched by ASSETS: sun.jpg (copied from assets/photosynthesis) and goat.jpg / vgoat_*.jpg (frames of a Commons video)
EXTRA_CREDITS = [
    "Goats mowing Sunnyvale landfill.webm (video, frames used for the G scene) | CC BY 4.0 | Kat Walsh | https://commons.wikimedia.org/wiki/File:Goats_mowing_Sunnyvale_landfill.webm",
    "The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819.jpg | Public domain | NASA/SDO (AIA) | https://commons.wikimedia.org/wiki/File:The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg",
]

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
_IDX = {s: i for i, (s, _, _) in reversed(list(enumerate(LINES)))}      # first line of each scene
# per-line seeds and speeds, chosen by faster-whisper checks of every line (others: seed 7, speed 1.05).
F5_SEEDS = {0: 11, 16: 23, 29: 23, 37: 11, 67: 11, 22: 11, 75: 11, 81: 11}   # hook, F, K, N, Y, the H repeat, Lion and Cat answers
# F5 sets a line's length from its text length, so the short "A, A! A for Apple!" lines came out rushed (about 1.3 s,
# a letter dropped): each gets a slower speed for about 2.5 s, so small kids hear the letter twice and can join in.
# Much slower makes F5 leak the end of its reference clip ("...ka tha") before the line.
_LSPEED = {'a': 0.45, 'b': 0.48, 'c': 0.48, 'd': 0.48, 'e': 0.52, 'f': 0.5, 'g': 0.48, 'h': 0.45, 'i': 0.65, 'j': 0.45,
           'k': 0.52, 'l': 0.48, 'm': 0.55, 'n': 0.55, 'o': 0.45, 'p': 0.52, 'q': 0.76, 'r': 0.55, 's': 0.45, 't': 0.59,
           'u': 0.69, 'v': 0.48, 'w': 0.8, 'x': 0.8, 'y': 0.59, 'z': 0.65}
F5_SPEEDS = {**{_IDX[k]: _LSPEED[k] for k, *_ in LETTERS},
             **{_BOLO_IDX[k]: 0.5 for k in BOLO},                                   # "Ab tum bolo!" (0.8 s at 1.05: "ab" got lost)
             **{_BOLO_IDX[k] + 1: {"d": 0.42, "h": 0.42, "l": 0.45, "p": 0.45, "t": 0.6, "x": 0.75}[k] for k in BOLO},  # "D for Dog!"
             **{_CHEER_IDX[k]: (0.6 if k == "e" else 0.7) for k in CHEER},             # "Shabaash! E tak pahunch gaye!"
             _IDX["q3"]: 0.75, _IDX["az"]: 0.8,
             _IDX["title"]: 0.85, _IDX["hook"]: 0.95,
             _IDX["q1"] + 1: 0.55, _IDX["q2"] + 1: 0.62, _IDX["q3"] + 1: 0.65, _IDX["q4"] + 1: 0.6, _IDX["q5"] + 1: 0.71,
             **{_IDX["az"] + k: 0.85 for k in range(1, 7)},
             _IDX["end"]: 0.85}
PAUSE = {**{_IDX[q]: 3.3 for q in ("q1", "q2", "q3", "q4", "q5")},   # quiz: thinking time (a 3-2-1 countdown)
         **{_BOLO_IDX[k]: 1.5 for k in BOLO}}                        # "Ab tum bolo!": time for the kids to say it
GAP, SCENE_GAP = 0.28, 0.4
HOLD = {**{k: 0.7 for k, *_ in LETTERS}, **{k: 1.0 for k in CHEER}, "az": 0.6,   # the funny moment lands; confetti
        "title": 0.8}   # so the Intro chapter lasts at least 10 s (a YouTube rule)
TAIL = 3.4

GROUPS = {"a": "A se E", "f": "F se J", "k": "K se O", "p": "P se T", "u": "U se Z"}
# each letter: colour, photo (kind 'obj' = cut out of a white background, 'photo' = a panel, 'black' = cut out of
# black), camera move, the funny moment (act), its small sound word and the fact in a few words
VIS = {
    "a": dict(col="#FF3B3B", kind="obj", act="bob", snd=("CHHAPAK!", "tairta"), fact="PAANI MEIN TAIRTA HAI!"),
    "b": dict(col="#FF7A00", kind="obj", act="bounce", snd=("BOING!", "uchhal"), fact="UCHHAL KAR WAPAS!"),
    "c": dict(col="#FFB300", act="push", fx="zzz", snd=("ZZZ...", "soti"), fact="DIN BHAR NEEND!"),
    "d": dict(col="#2ECC40", act="push", snd=("WOOF WOOF!", "poonchh"), fact="KHUSH HAI, TOH POONCHH HILAO!"),
    "e": dict(col="#00B8D4", act="push", snd=("SPLASH!", "nahata"), fact="SOOND SE SHOWER!"),
    "f": dict(col="#1E88E5", fx="bubbles", act="push", snd=("BLUB BLUB!", "aankhein"), fact="AANKHEIN KHOL KAR NEEND!"),
    "g": dict(col="#7C4DFF", act="push", snd=("CHOMP!", "kaagaz"), fact="KAAGAZ BHI?!"),
    "h": dict(col="#D500F9", act="push", snd=("CLUCK!", "anda"), fact="ROZ LAGBHAG EK ANDA!", inset=("egg", "anda")),
    "i": dict(col="#F50057", act="push", snd=("DRIP DRIP!", "pighal"), fact="JALDI KHAO!"),
    "j": dict(col="#FF5252", act="push", snd=("GLUG GLUG!", "gat"), fact="THANDA THANDA PAANI!"),
    "k": dict(col="#FF9100", act="sway", snd=("WHOOSH!", "udi"), fact="AASMAAN MEIN OONCHI!"),
    "l": dict(col="#FFC400", act="shake", snd=("ROAR!", "dahaadta"), fact="DOOR TAK JAATI HAI AWAAZ!"),
    "m": dict(col="#00C853", act="push", snd=("YUMMY!", "phalon"), fact="PHALON KA RAJA!"),
    "n": dict(col="#00BFA5", act="push", snd=("TWEET TWEET!", "chidiya"), fact="CHIDIYA KA GHAR!"),
    "o": dict(col="#FF6D00", act="push", snd=("SLURP!", "rasili"), fact="RASILI PHAANKEIN!"),
    "p": dict(col="#2979FF", act="push", snd=("HELLO HELLO!", "hello"), fact="BAATEIN DOHRATA HAI!"),
    "q": dict(col="#AA00FF", act="push", snd=("CHECK!", "taakatwar"), fact="SABSE TAAKATWAR MOHRA!"),
    "r": dict(col="#F50057", act="hop", snd=("HOP HOP!", "hop"), fact="BAHUT TEZ!"),
    "s": dict(col="#FFAB00", kind="black", act="pulse", snd=("WOW!", "laakhon"), fact="LAAKHON PRITHVI SAMAA JAAYEIN!", inset=("earth", "prithvi")),
    "t": dict(col="#FF1744", act="push", snd=("SURPRISE!", "phal"), fact="TOMATO EK PHAL HAI!"),
    "u": dict(col="#00B0FF", fx="rain", act="push", snd=("TIP TIP!", "baarish"), fact="BAARISH MEIN SOOKHE!"),
    "v": dict(col="#64DD17", act="drive", snd=("PEEP PEEP!", "peep"), fact="CHALO SCHOOL!"),
    "w": dict(col="#651FFF", act="push", snd=("TICK TOCK!", "tick"), fact="SUIYAAN CHALTI RAHEIN!"),
    "x": dict(col="#FF4081", act="push", snd=("TING TING!", "sur"), fact="PYAARE PYAARE SUR!"),
    "y": dict(col="#FF6E40", act="push", snd=("BRRR!", "barf"), fact="GHANE BAAL, GARAM GARAM!"),
    "z": dict(col="#00C853", act="push", snd=("WOW!", "fingerprint"), fact="HAR ZEBRA ALAG!"),
}
PHOTO = {"i": "icecream", "o": "orange2", "n": "nest2", "j": "jug3", "p": "parrot2", "q": "queen2", "u": "umbrella2",
         "x": "xylophone3"}   # asset keys that are not simply the word
CAM = {                                     # per-letter camera moves [[cx, cy, zoom], [cx, cy, zoom]] (photo kinds)
    "c": [[0.55, 0.5, 1.0], [0.6, 0.56, 1.15]],
    "d": [[0.5, 0.36, 1.0], [0.44, 0.3, 1.15]],
    "e": [[0.55, 0.5, 1.0], [0.58, 0.5, 1.12]],
    "f": [[0.5, 0.55, 1.0], [0.5, 0.58, 1.15]],
    "h": [[0.6, 0.45, 1.0], [0.64, 0.42, 1.15]],
    "i": [[0.45, 0.32, 1.05], [0.45, 0.3, 1.2]],
    "l": [[0.52, 0.55, 1.6], [0.5, 0.55, 1.9]],
    "m": [[0.42, 0.45, 1.15], [0.38, 0.45, 1.3]],
    "n": [[0.5, 0.45, 1.0], [0.5, 0.45, 1.2]],
    "o": [[0.5, 0.5, 1.0], [0.5, 0.55, 1.12]],
    "q": [[0.5, 0.55, 1.05], [0.5, 0.5, 1.3]],
    "r": [[0.42, 0.55, 1.05], [0.45, 0.55, 1.2]],
    "j": [[0.48, 0.5, 1.0], [0.48, 0.46, 1.12]],
    "k": [[0.5, 0.5, 1.0], [0.5, 0.48, 1.1]],
    "p": [[0.6, 0.4, 1.0], [0.62, 0.34, 1.2]],
    "u": [[0.5, 0.45, 1.0], [0.5, 0.42, 1.12]],
    "w": [[0.6, 0.47, 1.0], [0.6, 0.45, 1.25]],
    "x": [[0.55, 0.5, 1.0], [0.5, 0.5, 1.15]],
}
# peek-a-boo: the photo is first hidden (a "?" card that flips, or shutters that open) or shown as a tight close-up
# that pulls out, at "A for ...". The three take turns, so no two letters in a row reveal the same way.
REVEALS = ["flip", "shutter", "zoom"]
PEEK = {"c": [0.5, 0.62, 3.0], "f": [0.47, 0.75, 2.6], "i": [0.45, 0.25, 3.0], "l": [0.5, 0.52, 3.6], "o": [0.5, 0.5, 3.0],
        "r": [0.42, 0.5, 2.8], "u": [0.5, 0.5, 3.0], "x": [0.5, 0.55, 2.8]}   # close-ups for the "zoom" reveal
SWAP = {                                    # a second photo that fades in at a word: the funny moment
    "i": {"photo": "icecream2", "at": "pighal-0.1", "cam": [[0.55, 0.42, 1.0], [0.55, 0.45, 1.12]]},
    "o": {"photo": "orange", "at": "rasili-0.1", "cam": [[0.55, 0.45, 1.0], [0.55, 0.45, 1.12]]},
}
CLIPS = {"g": {"key": "vgoat", "n": 108, "fps": 12, "loop": False}}   # real Commons video, frames 12-21 s of "Goats mowing Sunnyvale landfill"
OBJ_SIZE = {}                               # per-letter size of a cut-out object (px, larger side)
TH = {}                                     # per-letter white threshold for the cut-out
DISC = {"b": [0.697, 0.611, 0.124]}         # a round object cut out along a circle [cx, cy, r] (fractions of w, h, w)


def _letter_spec(k, word):
    v = VIS[k]
    sp = {"brand": False, "col": v["col"], "word": word, "photo": PHOTO.get(k, word.lower().replace(" ", "")),
          "kind": v.get("kind", "photo"), "act": v.get("act", ""), "fx": v.get("fx"),
          "snd": {"text": v["snd"][0], "at": v["snd"][1] + "-0.05"}, "fact": {"text": v["fact"], "at": "line2"}}
    if k in CAM:
        sp["cam"] = CAM[k]
    if k in CLIPS:
        sp["clip"] = {**CLIPS[k], "at": 0}
    if k in OBJ_SIZE:
        sp["size"] = OBJ_SIZE[k]
    if k in TH:
        sp["th"] = TH[k]
    if k in DISC:
        sp["disc"] = DISC[k]
    if k in SWAP:
        sp["swap"] = SWAP[k]
    if "inset" in v:
        sp["inset"] = {"photo": v["inset"][0], "at": v["inset"][1], **v.get("inset_opt", {})}
    if k in GROUPS:
        sp["chapter"] = GROUPS[k]
    i = [x[0] for x in LETTERS].index(k)
    kind = REVEALS[i % 3]
    if kind == "zoom" and (sp["kind"] != "photo" or k not in PEEK):
        kind = "flip"
    sp["peekab"] = {"kind": kind, "at": "for-0.08", **({"peek": PEEK[k]} if kind == "zoom" else {})}
    gag = 4 if k in BOLO else 2
    sp["fact"]["at"] = f"line{gag}"
    if k in BOLO:
        sp["bolo"] = {"at": "line2-0.1", "until": "line3"}
    if k in CHEER:
        sp["cheer"] = {"text": CHEER[k], "at": "shabaash-0.15"}
    sp["idx"] = i
    return sp


# the quiz: (letter, word, question chip, photo, camera, close-up before the answer)
QUIZ = {"q1": ("l", "Lion", "YE KAUN HAI?", "lion2", [[0.5, 0.42, 1.0], [0.5, 0.4, 1.12]], None),
        "q2": ("m", "Mango", "YE KYA HAI?", "mango", CAM["m"], None),
        "q3": ("u", "Umbrella", "SOCHO SOCHO!", "umbrella2", CAM["u"], None),
        "q4": ("c", "Cat", "MEOW MEOW?", "cat", CAM["c"], None),
        "q5": ("z", "Zebra", "THODA MUSHKIL!", "zebra", [[0.5, 0.5, 1.0], [0.5, 0.5, 1.1]], [0.42, 0.42, 4.2])}
SCENES = {"hook": {"chapter": "Intro", "brand": False}, "title": {"brand": False},
          **{k: _letter_spec(k, w) for k, _, w, _, _, _ in LETTERS},
          "guess": {"chapter": "Guess karo!", "brand": False},
          "az": {"chapter": "A to Z ek saath!", "brand": False},
          "end": {"chapter": "Shabaash! Bye bye", "brand": False}}
for _q, (_k, _w, _ask, _ph, _cam, _peek) in QUIZ.items():
    SCENES[_q] = {"brand": False, "photo": _ph, "ans": _k.upper(), "word": _w, "q": _ask, "col": VIS[_k]["col"],
                  "cam": _cam, "n": int(_q[1]), **({"peek": _peek} if _peek else {})}


# ---------------------------------------------------------------- sound effects (synthesised, original)
def _syn(M):
    import numpy as np
    SR = M.SR

    def env(n, a=0.005, tau=0.2):
        t = np.arange(n) / SR
        return np.minimum(1, t / a) * np.exp(-t / tau)

    def boing(f0=180, dur=0.55):
        t = np.arange(int(dur * SR)) / SR
        f = f0 * (1 + 0.9 * np.exp(-t * 7)) * (1 + 0.25 * np.sin(2 * np.pi * 14 * t) * np.exp(-t * 4))
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), tau=0.22)

    def chirp(f0=2600, f1=4300, dur=0.09):
        t = np.arange(int(dur * SR)) / SR
        f = f0 + (f1 - f0) * t / dur
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / dur)

    def noise(dur, lo, hi, seed, tau):
        x = M.band_noise(dur, lo, hi, seed)
        return x * env(len(x), 0.01, tau)

    def horn(dur=0.2):
        t = np.arange(int(dur * SR)) / SR
        x = sum(np.sign(np.sin(2 * np.pi * f * t)) * 0.5 for f in (523, 659))
        return x * np.minimum(1, t / 0.01) * np.minimum(1, (dur - t) / 0.02) * 0.5

    def note(m, dur=0.7):
        t = np.arange(int(dur * SR)) / SR
        f = M.hz(m)
        return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 3.9 * t) * np.exp(-t / 0.05)) * env(len(t), 0.002, 0.25)

    return dict(boing=boing, chirp=chirp, noise=noise, horn=horn, note=note)


def sfx(put, tl, kw, M):
    X = _syn(M)
    sp_all, sc = tl["spec"], tl["scenes"]

    def line_start(scene, n):
        return tl["lines"][sc[scene]["line"] + n - 1]["s"]
    for k, *_ in LETTERS:
        t0, sp = sc[k]["t0"], sp_all[k]
        put(M.riser(0.75, 0.3) * 0.07, t0 + 0.12, pan=-0.2)    # the big letter draws itself (abcd.js TRACE)
        put(M.pop(0.16), t0 + 0.12 + 0.75)                      # ... and lands with a bounce
        rv = sp["peekab"]["at"]                                 # the peek-a-boo reveal
        kind = sp["peekab"]["kind"]
        if kind == "shutter":
            for i in range(3):
                put(M.click(0.16), t0 + rv - 0.12 + i * 0.05, pan=-0.3 + 0.3 * i)
        else:
            put(M.whoosh(0.13), t0 + rv - 0.22, pan=0.2)
        put(M.pop(0.2), t0 + rv + 0.02, pan=0.1)
        put(M.ding(0.07), t0 + rv + 0.1, pan=0.2)
        if "bolo" in sp:                                        # "Ab tum bolo!": a two-note call, then quiet
            b0 = t0 + sp["bolo"]["at"] + 0.1
            put(X["note"](79, 0.3) * 0.1, b0, pan=-0.2)
            put(X["note"](84, 0.4) * 0.1, b0 + 0.16, pan=0.2)
        if "cheer" in sp:                                       # every 5th letter: confetti and a small fanfare
            c0 = t0 + sp["cheer"]["at"]
            for i, m in enumerate((72, 76, 79, 84)):
                put(X["note"](m, 0.6) * 0.1, c0 + i * 0.09, pan=-0.3 + 0.2 * i)
            for i in range(7):
                put(M.pop(0.08), c0 + 0.05 + i * 0.07, pan=-0.6 + 0.2 * i)
        a = t0 + sp["snd"]["at"]
        if k in "ae":
            put(X["noise"](0.6, 400, 7000, 3, 0.16) * 0.22, a, pan=0.3)
        elif k == "b":
            for i in range(4):
                put(X["boing"](200 + 30 * i) * 0.2 * 0.6 ** i, a + i * 0.62, pan=0.3)     # each bounce (abcd.js: every 0.62 s)
        elif k == "c":
            put(X["note"](55, 1.2) * 0.08, a)
        elif k in "dpz":
            put(M.pop(0.14), a, pan=0.3)
            put(M.pop(0.12), a + 0.25, pan=0.3)
        elif k == "f":
            for i in range(6):
                put(M.pop(0.07), a + i * 0.17, pan=0.4 - 0.15 * i)
        elif k == "g":
            for i in range(3):
                put(X["noise"](0.08, 300, 5000, 10 + i, 0.03) * 0.25, a + i * 0.22, pan=0.3)
        elif k == "h":
            put(X["chirp"](900, 700, 0.07) * 0.12, a, pan=0.3)
            put(X["chirp"](900, 650, 0.09) * 0.12, a + 0.16, pan=0.3)
        elif k == "i":
            put(X["note"](88, 0.4) * 0.1, a, pan=0.3)
            put(X["note"](84, 0.4) * 0.1, a + 0.35, pan=0.3)
        elif k == "j":
            for i in range(3):
                put(X["boing"](120, 0.18) * 0.16, a + i * 0.2, pan=0.2)
        elif k in "ko":
            put(M.whoosh(0.2), a - 0.2, pan=0.3)
        elif k == "l":
            put(X["noise"](1.1, 60, 700, 7, 0.4) * 0.25, a, pan=0.0)
        elif k in "mqt":
            put(M.ding(0.12), a, pan=0.3)
        elif k == "n":
            for i in range(2):
                put(X["chirp"]() * 0.1, a + i * 0.22, pan=0.4)
        elif k == "r":
            for i in range(4):
                put(M.pop(0.13), a + i * 0.42 + 0.21, pan=0.3)
        elif k == "s":
            put(M.riser(1.0, 0.4) * 0.15, a - 1.0)
            put(M.boom(0.5) * 0.18, a)
        elif k == "u":
            put(X["noise"](2.0, 2000, 9000, 4, 1.2) * 0.06, a - 0.3)
        elif k == "v":
            put(X["horn"]() * 0.18, a, pan=0.3)
            put(X["horn"]() * 0.18, a + 0.32, pan=0.3)
        elif k == "w":
            for i in range(6):
                put(M.click(0.25 if i % 2 == 0 else 0.18), a + i * 0.5, pan=0.3 * (-1) ** i)
        elif k == "x":
            for i, m in enumerate((72, 74, 76, 79, 81, 84)):
                put(X["note"](m) * 0.13, a + i * 0.17, pan=-0.4 + 0.16 * i)
        elif k == "y":
            put(M.whoosh(0.14), a, pan=-0.3)
    for q in QUIZ:                                              # quiz: tick-tock 3-2-1, then a ding
        rv = line_start(q, 2) - 0.05
        put(M.pop(0.13), sc[q]["t0"] + 0.3)
        if "peek" in sp_all[q]:
            put(M.whoosh(0.15), rv - 0.15, pan=0.2)
        for i in range(3):
            put(M.click(0.3 if i % 2 == 0 else 0.22), rv - 3 + i, pan=0.3 * (-1) ** i)
        put(M.ding(0.15), rv)
    t0 = sc["title"]["t0"]
    for i in range(4):
        put(M.pop(0.15), t0 + 0.35 + i * 0.16, pan=-0.45 + 0.3 * i)
    put(M.boom(0.25), kw(tl, "title", "abcd"))
    t0, i0 = sc["az"]["t0"], sc["az"]["line"]
    for n in range(1, 7):                                       # a soft pop on every letter of the A to Z run
        for w in tl["lines"][i0 + n]["words"]:
            if len("".join(ch for ch in w["w"] if ch.isalpha())) == 1:
                put(M.pop(0.09), w["s"] - 0.06, pan=0.2)
    lk, sb = kw(tl, "end", "like") - 0.2, kw(tl, "end", "subscribe") - 0.25
    put(M.pop(0.15), lk)
    put(M.click(0.4), lk + 0.75)
    put(M.pop(0.15), sb)
    put(M.click(0.4), sb + 0.7)
