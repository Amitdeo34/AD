"""Long video (16:9): "Janwaron ki awaaz" -- a guess-the-animal game with REAL animal recordings, for toddlers and
LKG kids (2-6) and their parents.

FORMAT = "long" (1920x1080, 30 fps, longform.py / engine/long.js), built like episodes/photosynthesis.py.
Every animal follows the same game: a short "suno!" line, the real recording over a heavily blurred photo with a
big "?", a 3-2-1 countdown (the child shouts the answer), the reveal (the photo turns sharp, the name comes in big
in Hindi and English, "ye hai gaay! gaay bolti hai, maa!"), the recording once more, and one short true fact.
All scenes are drawn in episodes/animal_sounds.js; the specs below carry the names, photos and sound lengths.

Sounds: only real recordings under CC0 or CC BY (Freesound; see SOUNDS and episodes/animal_sounds_credits.txt).
Nothing is synthesised or voiced by TTS. Each clip is cut from the recording, faded in and out and brought to about
the loudness of the voice (`python3 -m episodes.animal_sounds` rebuilds assets/animal_sounds/sounds/ from SOUNDS).
The music is ducked low under every animal sound: this module wraps longform.music at import time (runtime only,
no engine file changes; other episodes do not import this module, so they are not affected).

Facts used (checked Dec 2026, kept very simple for small children):
  - dog: a dog's sense of smell is 10,000 to 100,000 times as acute as ours (PBS NOVA, "Dogs' Dazzling Sense of
    Smell", 2012). Said as "kutte ki naak, bahut tez hoti hai".
  - cat: adult cats don't meow at each other, just at people (ASPCA, "Meowing and Yowling").
  - cow: a cow's young is a calf, "bachhda" in Hindi (Britannica, "cattle").
  - goat: goats are kept for milk as well as meat (Britannica, "goat").
  - horse: horses can doze standing up (a "stay apparatus" locks the legs) but lie down for deep sleep
    (Scientific American, "Horses Stand Up to Sleep but Lie Down, Perchance to Dream"). Said as "khade khade bhi
    so sakta hai".
  - donkey: donkeys are working animals that carry loads and pull carts in India and around the world
    (The Brooke, "Donkeys"; Britannica, "donkey": a beast of burden). Said as "bahut mehnati".
  - rooster: roosters crow before dawn, led by their body clock (Shimmura and Yoshimura, "Circadian clock
    determines the timing of rooster crowing", Current Biology 23, 2013).
  - lion: a lion's roar can be heard up to about 8 km (5 miles) away (National Geographic Kids, "Lion").
    Said as "bahut door tak".
  - elephant: elephants are the largest land animals (National Geographic Education, "Elephants 101").
  - monkey: macaques, the common monkeys of India, climb and leap in trees as well as walk on the ground
    (Britannica, "macaque"; "bonnet macaque"). Said as "pedon par uchhal kood".
  - tiger: the tiger is India's national animal (Government of India, Know India, "National Symbols").
  - crow: crows are among the most intelligent birds; they even remember human faces (University of Washington
    News, "Crows remember human faces", 2010; Audubon). Said as "bahut hoshiyaar".
  - peacock: the peacock is India's national bird (Government of India, Know India, "National Symbols").
  - frog: in India most frogs call most when the pre-monsoon and monsoon rains begin, their breeding season
    (field studies of Indian frogs, e.g. calling of Indian frogs in the Western Ghats tied to the monsoon rains).
  - bee: honeybees make honey from the nectar (ras) of flowers (Britannica, "honeybee").
"""
import json
import os
import subprocess
import wave

import numpy as np

import longform as _LF

TITLE = "Janwaron ki awaaz"
OUT_NAME = "janwaron_ki_awaaz.mp4"
SLUG = "animal_sounds"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SND_DIR = os.path.join(_ROOT, "assets", SLUG, "sounds")
SR = 44100

# ---------------------------------------------------------------- the animals
# key: (group, NAME (Roman Hindi), ENGLISH, call chip, fact chip,
#       cue line (caption, voice), reveal line (caption, voice), fact line (caption, voice))
ANIMALS = {
    "dog": ("ghar", "KUTTA", "DOG", "BHAU BHAU!", "NAAK BAHUT TEZ!",
            ("Suno! Ye kiski awaaz hai?", "सुनो! ये किसकी आवाज है?"),
            ("Ye hai kutta! Kutta bolta hai, bhau bhau!", "ये है कुत्ता! कुत्ता बोलता है, भौं भौं!"),
            ("Kutte ki naak, bahut tez hoti hai!", "कुत्ते की नाक, बहुत तेज होती है!")),
    "cat": ("ghar", "BILLI", "CAT", "MEOW!", "HUMSE BAAT KARTI HAI",
            ("Batao batao, ye kaun hai?", "बताओ बताओ, ये कौन है?"),
            ("Ye hai billi! Billi bolti hai, meow!", "ये है बिल्ली! बिल्ली बोलती है, म्याऊँ!"),
            ("Billi humse baat karne ke liye, meow karti hai!", "बिल्ली हमसे बात करने के लिए, म्याऊँ करती है!")),
    "cow": ("khet", "GAAY", "COW", "MAA!", "BACHCHA = BACHHDA",
            ("Dhyaan se suno!", "ध्यान से सुनो!"),
            ("Ye hai gaay! Gaay bolti hai, maa!", "ये है गाय! गाय बोलती है, माँ!"),
            ("Gaay ke bachche ko, bachhda kehte hain!", "गाय के बच्चे को, बछड़ा कहते हैं!")),
    "goat": ("khet", "BAKRI", "GOAT", "MEIN MEIN!", "DOODH DETI HAI",
             ("Batao, kaun bol raha hai?", "बताओ, कौन बोल रहा है?"),
             ("Ye hai bakri! Bakri bolti hai, mein mein!", "ये है बकरी! बकरी बोलती है, में में!"),
             ("Bakri bhi humein doodh deti hai!", "बकरी भी हमें दूध देती है!")),
    "horse": ("khet", "GHODA", "HORSE", "HIN HIN HIN!", "KHADE KHADE SOTA HAI",
              ("Kaan lagaakar suno!", "कान लगाकर सुनो!"),
              ("Ye hai ghoda! Ghoda hinhinaata hai!", "ये है घोड़ा! घोड़ा हिनहिनाता है!"),
              ("Ghoda khade khade bhi so sakta hai!", "घोड़ा खड़े खड़े भी सो सकता है!")),
    "donkey": ("khet", "GADHA", "DONKEY", "DHENCHU DHENCHU!", "BAHUT MEHNATI",
               ("Batao, ye kaun sa janwar hai?", "बताओ, ये कौन सा जानवर है?"),
               ("Ye hai gadha! Gadha bolta hai, dhenchu dhenchu!", "ये है गधा! गधा बोलता है, ढेंचू ढेंचू!"),
               ("Gadha bahut mehnati hota hai!", "गधा बहुत मेहनती होता है!")),
    "rooster": ("khet", "MURGA", "ROOSTER", "KUKDOO KOO!", "SUBAH SABKO JAGAATA HAI",
                ("Ye awaaz kiski hai?", "ये आवाज किसकी है?"),
                ("Ye hai murga! Murga bolta hai, kukdoo koo!", "ये है मुर्गा! मुर्गा बोलता है, कुकड़ूँ कूँ!"),
                ("Murga subah subah, sabko jagaata hai!", "मुर्गा सुबह सुबह, सबको जगाता है!")),
    "lion": ("jungle", "SHER", "LION", "DAHAAD!", "BAHUT DOOR TAK SUNAAI DETI HAI",
             ("Suno suno!", "सुनो सुनो!"),
             ("Ye hai sher! Sher zor se dahaadta hai!", "ये है शेर! शेर जोर से दहाड़ता है!"),
             ("Sher ki dahaad, bahut door tak sunaai deti hai!", "शेर की दहाड़, बहुत दूर तक सुनाई देती है!")),
    "elephant": ("jungle", "HAATHI", "ELEPHANT", "CHINGHAAD!", "SABSE BADA ZAMEENI JANWAR",
                 ("Batao batao, ye kaun hai?", "बताओ बताओ, ये कौन है?"),
                 ("Ye hai haathi! Haathi chinghaadta hai!", "ये है हाथी! हाथी चिंघाड़ता है!"),
                 ("Haathi, zameen ka sabse bada janwar hai!", "हाथी, जमीन का सबसे बड़ा जानवर है!")),
    "monkey": ("jungle", "BANDAR", "MONKEY", "KHEE KHEE!", "PEDON PAR UCHHAL KOOD",
               ("Dhyaan se suno!", "ध्यान से सुनो!"),
               ("Ye hai bandar! Bandar bolta hai, khee khee!", "ये है बंदर! बंदर बोलता है, खी खी!"),
               ("Bandar, pedon par uchhal kood karta hai!", "बंदर, पेड़ों पर उछल कूद करता है!")),
    "tiger": ("jungle", "BAAGH", "TIGER", "DAHAAD!", "RASHTRIYA PASHU",
              ("Batao, kaun bol raha hai?", "बताओ, कौन बोल रहा है?"),
              ("Ye hai baagh! Baagh bhi dahaadta hai!", "ये है बाघ! बाघ भी दहाड़ता है!"),
              ("Baagh hamara rashtriya pashu hai!", "बाघ हमारा राष्ट्रीय पशु है!")),
    "crow": ("pakshi", "KAUWA", "CROW", "KAANV KAANV!", "BAHUT HOSHIYAAR",
             ("Kaan lagaakar suno!", "कान लगाकर सुनो!"),
             ("Ye hai kauwa! Kauwa bolta hai, kaanv kaanv!", "ये है कौआ! कौआ बोलता है, काँव काँव!"),
             ("Kauwa bahut hoshiyaar pakshi hai!", "कौआ बहुत होशियार पक्षी है!")),
    "peacock": ("pakshi", "MOR", "PEACOCK", "PEEHU PEEHU!", "RASHTRIYA PAKSHI",
                ("Ye awaaz, tumne pehle bhi suni hai!", "ये आवाज, तुमने पहले भी सुनी है!"),
                ("Ye hai mor! Mor bolta hai, peehu peehu!", "ये है मोर! मोर बोलता है, पीहू पीहू!"),
                ("Shuru waali awaaz, mor ki thi! Mor hamara rashtriya pakshi hai.",
                 "शुरू वाली आवाज, मोर की थी! मोर हमारा राष्ट्रीय पक्षी है।")),
    "frog": ("pakshi", "MENDHAK", "FROG", "TARR TARR!", "BAARISH MEIN KHOOB BOLTA HAI",
             ("Batao, ye kaun sa janwar hai?", "बताओ, ये कौन सा जानवर है?"),
             ("Ye hai mendhak! Mendhak bolta hai, tarr tarr!", "ये है मेंढक! मेंढक बोलता है, टर्र टर्र!"),
             ("Mendhak baarish mein, khoob tarr tarr karte hain!", "मेंढक बारिश में, खूब टर्र टर्र करते हैं!")),
    "bee": ("pakshi", "MADHUMAKKHI", "HONEY BEE", "BHIN BHIN!", "PHOOLON SE SHAHAD",
            ("Bahut dhyaan se suno!", "बहुत ध्यान से सुनो!"),
            ("Ye hai madhumakkhi! Madhumakkhi karti hai, bhin bhin!", "ये है मधुमक्खी! मधुमक्खी करती है, भिन भिन!"),
            ("Madhumakkhi phoolon ke ras se, shahad banaati hai!", "मधुमक्खी फूलों के रस से, शहद बनाती है!")),
}
GROUPS = [   # (chapter scene, group, chapter name, card title, card sub, background photo, colour)
    ("ch1", "ghar", "Ghar ke dost", "GHAR KE DOST", "Ghar ke paas rehne waale janwar", "home", "#FFB74D"),
    ("ch2", "khet", "Khet ke janwar", "KHET KE JANWAR", "Gaon aur khet ke janwar", "farm", "#AED581"),
    ("ch3", "jungle", "Jungle ke janwar", "JUNGLE KE JANWAR", "Bade bade jungle ke janwar", "jungle", "#4DB6AC"),
    ("ch4", "pakshi", "Pakshi aur chhote jeev", "PAKSHI AUR CHHOTE JEEV", "Udne waale aur nanhe jeev", "sky", "#64B5F6"),
]
GROUP_LINE = {"ghar": ("Ghar ke doston se milo!", "घर के दोस्तों से मिलो!"),
              "khet": ("Khet ke janwaron se milo!", "खेत के जानवरों से मिलो!"),
              "jungle": ("Jungle ke janwaron se milo!", "जंगल के जानवरों से मिलो!"),
              "pakshi": ("Pakshi aur chhote jeevon se milo!", "पक्षी और छोटे जीवों से मिलो!")}
QUIZ = [("q1", "donkey", ("Awaaz number ek! Dhyaan se suno!", "आवाज नंबर एक! ध्यान से सुनो!"), ("Sahi jawaab! Ye tha gadha!", "सही जवाब! ये था गधा!")),
        ("q2", "crow", ("Awaaz number do! Dhyaan se suno!", "आवाज नंबर दो! ध्यान से सुनो!"), ("Sahi jawaab! Ye tha kauwa!", "सही जवाब! ये था कौआ!")),
        ("q3", "lion", ("Awaaz number teen! Dhyaan se suno!", "आवाज नंबर तीन! ध्यान से सुनो!"), ("Sahi jawaab! Ye tha sher!", "सही जवाब! ये था शेर!"))]

# ---------------------------------------------------------------- the real recordings
# clip -> (Freesound id, start s, end s, loudness offset dB): <animal>_a is the first play (the guess),
# <animal>_b the second play after the reveal, hook the peacock at the very start, q1..q3 the quiz
SOUNDS = {
    "hook": (688203, 0.22, 2.12, 0),
    "dog_a": (832435, 0.45, 2.40, 0), "dog_b": (832435, 8.00, 9.30, 0),
    "cat_a": (728095, 0.00, 2.40, 0), "cat_b": (728095, 3.35, 4.20, 0),
    "cow_a": (163727, 0.15, 2.50, 0), "cow_b": (163727, 0.15, 2.50, 0),
    "goat_a": (581240, 0.25, 3.00, 0), "goat_b": (581240, 0.25, 1.30, 0),
    "horse_a": (419231, 0.35, 2.60, 0), "horse_b": (419231, 0.35, 2.60, 0),
    "donkey_a": (705300, 4.35, 7.45, 0), "donkey_b": (705300, 0.00, 1.50, 0),
    "rooster_a": (828453, 0.20, 2.35, 0), "rooster_b": (828453, 0.20, 2.35, 0),
    "lion_a": (344820, 0.70, 2.60, -1), "lion_b": (344820, 14.85, 16.40, -1),
    "elephant_a": (819668, 0.00, 2.90, 0), "elephant_b": (819668, 0.00, 0.95, 0),
    "monkey_a": (67361, 0.60, 3.25, 0), "monkey_b": (67361, 1.70, 3.25, 0),
    "tiger_a": (347258, 4.60, 6.45, -1), "tiger_b": (347258, 0.30, 1.90, -1),
    "crow_a": (136259, 6.25, 8.15, 0), "crow_b": (136259, 11.75, 12.90, 0),
    "peacock_a": (688203, 0.22, 2.12, 0), "peacock_b": (688203, 2.48, 4.30, 0),
    "frog_a": (428536, 2.50, 5.10, -1), "frog_b": (428536, 17.80, 19.10, -1),
    "bee_a": (846433, 0.20, 2.35, -2), "bee_b": (846433, 0.20, 1.60, -2),
    "q1": (705300, 0.75, 3.50, 0), "q2": (136259, 20.70, 22.95, 0), "q3": (344820, 12.40, 14.00, -1),
}
_FS = "https://freesound.org/people/{}/sounds/{}/"
_CDN = "https://cdn.freesound.org/previews/{}/{}_{}-hq.mp3"
SOURCES = {     # Freesound id -> (title, author, licence, page, preview mp3); all real recordings
    688203: ("Bird, Peacock Call", "Kinoton", "CC0", _FS.format("Kinoton", 688203), _CDN.format(688, 688203, 2247456)),
    832435: ("Dog barking", "felix.blume", "CC0", _FS.format("felix.blume", 832435), _CDN.format(832, 832435, 1661766)),
    728095: ("ANMLCat_Domestic Cat Meows 01_KVV AUDIO_FREE", "KVV_Audio", "CC0", _FS.format("KVV_Audio", 728095),
             _CDN.format(728, 728095, 12846320)),
    163727: ("Cow mooing in south of France (Limousin)", "felix.blume", "CC0", _FS.format("felix.blume", 163727),
             _CDN.format(163, 163727, 1661766)),
    581240: ("Single Goat Bleating 2x", "Kinoton", "CC0", _FS.format("Kinoton", 581240), _CDN.format(581, 581240, 2247456)),
    419231: ("Horse Whinny, Close, A.wav", "InspectorJ (www.jshaw.co.uk)", "CC BY 4.0", _FS.format("InspectorJ", 419231),
             _CDN.format(419, 419231, 5121236)),
    705300: ("Donkey braying loud with distant village atmosphere, close recording", "felix.blume", "CC0",
             _FS.format("felix.blume", 705300), _CDN.format(705, 705300, 1661766)),
    828453: ("INDIAN ROOSTER", "Nandagopan.P", "CC0", _FS.format("Nandagopan.P", 828453), _CDN.format(828, 828453, 17942520)),
    344820: ("Leijona karjuu ja tuhisee / Lion roaring and snorting at a zoo, exterior (Panthera leo)", "YleArkisto",
             "CC BY 4.0", _FS.format("YleArkisto", 344820), _CDN.format(344, 344820, 4415905)),
    819668: ("Elephant sound", "ikbenraar", "CC0", _FS.format("ikbenraar", 819668), _CDN.format(819, 819668, 754558)),
    67361: ("Affen schreit.mp3", "Bidone", "CC0", _FS.format("Bidone", 67361), _CDN.format(67, 67361, 706955)),
    347258: ("tiger roards at zoo - edit.wav", "jeremywen", "CC BY 4.0", _FS.format("jeremywen", 347258),
             _CDN.format(347, 347258, 661365)),
    136259: ("kaak.wav", "Calcuttan", "CC0", _FS.format("Calcuttan", 136259), _CDN.format(136, 136259, 2474372)),
    428536: ("frog croaking field recording", "Garuda1982", "CC0", _FS.format("Garuda1982", 428536),
             _CDN.format(428, 428536, 2061858)),
    846433: ("Insects - Bee; Honeybee, Buzz, Close Perspective", "TheKingOfGeeks360", "CC0",
             _FS.format("TheKingOfGeeks360", 846433), _CDN.format(846, 846433, 15895934)),
}


def _dur(clip, default=2.0):
    p = os.path.join(SND_DIR, clip + ".wav")
    if os.path.exists(p):
        with wave.open(p) as f:
            return f.getnframes() / f.getframerate()
    if clip in SOUNDS:
        return SOUNDS[clip][2] - SOUNDS[clip][1]
    return default


def _load(clip):
    p = os.path.join(SND_DIR, clip + ".wav")
    if not os.path.exists(p):
        return None
    with wave.open(p) as f:
        a = np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(np.float64) / 32768
    return a


def _env(clip, fps=30):
    """loudness envelope (0..1) of a clip at the video frame rate, for the waveform bars"""
    a = _load(clip)
    if a is None:
        return [0.5] * int(_dur(clip) * fps)
    hop = SR // fps
    n = len(a) // hop
    r = np.sqrt((a[: n * hop].reshape(n, hop) ** 2).mean(1))
    return [round(float(x), 2) for x in np.clip(r / max(1e-6, r.max()), 0, 1)]


# ---------------------------------------------------------------- game timing (seconds)
S1_GAP, CD_GAP, COUNT, REV_LEAD, S2_GAP, AFTER2 = 0.2, 0.3, 3.0, 0.15, 0.3, 0.35
GAP, SCENE_GAP = 0.22, 0.42
HOOK_AT = 0.3                                    # the peacock is heard almost at once
LEAD = HOOK_AT + _dur("hook") + 0.25
TAIL = 3.4

# ---------------------------------------------------------------- the script
LINES = [
    ("hook", "Suno! Ye kiski awaaz hai?", "सुनो! ये किसकी आवाज है?"),
    ("hook", "Aaj pandrah janwaron ki asli awaaz suno, aur guess karo!",
     "आज पंद्रह जानवरों की असली आवाज सुनो, और गेस करो!"),
    ("title", "Chalo, khelte hain, janwaron ki awaaz ka khel!", "चलो, खेलते हैं, जानवरों की आवाज का खेल!"),
    ("rules", "Awaaz suno, aur zor se janwar ka naam bolo!", "आवाज सुनो, और जोर से जानवर का नाम बोलो!"),
]
PAUSE, HOLD = {}, {}
for ch, grp, *_ in GROUPS:
    LINES.append((ch, *GROUP_LINE[grp]))
    HOLD[ch] = 0.7
    for key, a in ANIMALS.items():
        if a[0] != grp:
            continue
        i = len(LINES)
        LINES += [(key, *a[5]), (key, *a[6]), (key, *a[7])]
        PAUSE[i] = S1_GAP + _dur(key + "_a") + CD_GAP + COUNT + REV_LEAD - GAP
        PAUSE[i + 1] = S2_GAP + _dur(key + "_b") + AFTER2 - GAP
        HOLD[key] = 0.6
LINES.append(("quiz", "Ab tumhari baari! Bina photo ke pehchaano!", "अब तुम्हारी बारी! बिना फोटो के पहचानो!"))
HOLD["quiz"] = 0.5
for q, key, ask, ans in QUIZ:
    i = len(LINES)
    LINES += [(q, *ask), (q, *ans)]
    PAUSE[i] = S1_GAP + _dur(q) + CD_GAP + COUNT + REV_LEAD - GAP
    HOLD[q] = 0.5
LINES += [
    ("recap", "Shaabaash! Aaj humne pandrah janwaron ki awaaz suni!", "शाबाश! आज हमने पंद्रह जानवरों की आवाज सुनी!"),
    ("recap", "Har janwar ki, apni alag awaaz hoti hai!", "हर जानवर की, अपनी अलग आवाज होती है!"),
    ("recap", "Ab tum bhi inki awaaz nikaalo, aur ghar waalon ko sunaao!",
     "अब तुम भी इनकी आवाज निकालो, और घर वालों को सुनाओ!"),
    ("end", "Tum toh janwaron ki awaaz ke, ustaad ban gaye!", "तुम तो जानवरों की आवाज के, उस्ताद बन गए!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar padhai ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार पढ़ाई के लिए मस्ती लैब को सब्सक्राइब करो!"),
]
HOLD["recap"] = 1.7

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"suno", "awaaz", "kutta", "kutte", "billi", "gaay", "bakri", "ghoda", "gadha", "murga", "sher", "haathi",
             "bandar", "baagh", "kauwa", "mor", "mendhak", "madhumakkhi", "bhau", "meow", "maa", "mein", "hinhinaata",
             "dhenchu", "kukdoo", "koo", "dahaadta", "dahaad", "chinghaadta", "khee", "kaanv", "peehu", "tarr", "bhin",
             "naak", "doodh", "bachhda", "shahad", "pandrah", "guess", "jawaab", "shaabaash", "ustaad", "like",
             "subscribe", "mazedaar", "rashtriya"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
ASSETS = {
    "dog": ("File:The Indian Pariah Dog.jpg", "Public domain", "Ryan.virgo at English Wikipedia"),
    "cat": ("File:Kitten (06) by Ron.jpg", "Public domain", "Ron whisky"),
    "cow": ("File:Holy Cow (24262095).jpeg", "CC BY 3.0", "Hil Vanderwaal"),
    "goat": ("File:Capra aegagrus hircus - Ghosh Para Road - Barrackpore - North 24 Parganas 2012-04-11 9537.JPG",
             "CC BY 3.0", "Biswarup Ganguly"),
    "horse": ("File:BILD0982.JPG", "CC0", "PRUTHAVI"),
    "donkey": ("File:Two donkeys - Flickr - scott1346.jpg", "CC BY 4.0", "scott1346 from Mechanicsville, MD, USA"),
    "rooster": ("File:El Gallo Ua.jpg", "CC BY 2.0", "Juanedc"),
    "lion": ("File:Asiatic Lion Gir Forest India.jpg", "CC BY 3.0", "Nikunj vasoya"),
    "elephant": ("File:Elephant District of Wayanad, Kerala, India.jpg", "CC0",
                 "M V Satheesh Kumar, Wayanad, Kerala State, India"),
    "monkey": ("File:Arun image19.jpg", "CC BY 2.5", "M.arunprasad"),
    "tiger": ("File:Focus of the tiger.jpg", "CC BY 4.0", "Anurag.ng"),
    "crow": ("File:Crow 3.jpg", "CC0", "Miansari66"),
    "peacock": ("File:Pavo cristatus (Indian Peafowl), Arnhem, the Netherlands.JPG", "CC0", "Bj.schoenmakers"),
    "frog": ("File:Frogs life.jpg", "CC0", "9182hasib"),
    "bee": ("File:European honey bee extracts nectar.jpg", "Public domain", "John Severns (Severnjc)"),
    "home": ("File:P1370712 - Flickr - gailhampshire.jpg", "CC BY 2.0", "gailhampshire from Cradley, Malvern, U.K"),
    "farm": ("File:A beautiful photo of cows grazing in the.jpg", "CC0", "Samir8609"),
    "jungle": ("File:Kerala Monsoon clouds over Western Ghats India.jpg", "CC BY 2.0", "Nagesh Jayaraman"),
    "sky": ("File:Blue Sky with Clouds.jpg", "CC0", "Jeffrey Betts"),
}
# the thumbnail only (thumbnail/animal_sounds_thumbnail.html)
THUMB_ASSETS = {
    "th_lion": ("File:A lion at Gir Forest National Park, India.jpg", "CC BY 2.0", "Murali K"),
    "th_rooster": ("File:Cock-a-doodle-doooooo! (8500004709).jpg", "CC BY 2.0", "Ian Kirk from Broadstone, Dorset, UK"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
# takes checked with faster-whisper (small, then medium); a few line starts needed another seed or a slower read
F5_SEEDS = {0: 11, 5: 11, 8: 11, 31: 11, 15: 11, 37: 11, 21: 11, 47: 11, 22: 11, 23: 11, 24: 11, 29: 11, 35: 11,
            38: 11, 42: 23, 45: 11, 56: 11, 58: 11, 26: 11, 32: 11}
F5_SPEEDS = {0: 0.9, 5: 0.9, 2: 0.9, 12: 0.9, 34: 0.9, 13: 0.9, 15: 0.9, 37: 0.9, 18: 0.9, 41: 0.9,
             22: 0.9, 28: 0.9, 33: 0.9, 38: 0.9, 60: 0.9, 8: 0.9, 31: 0.9, 21: 0.9, 47: 0.9, 23: 0.9, 24: 0.9,
             29: 0.9, 35: 0.9, 42: 0.9, 45: 0.9, 55: 0.9, 54: 0.9, 56: 0.9, 58: 0.9, 57: 0.8, 59: 0.8,
             26: 0.9, 32: 0.9}

# ---------------------------------------------------------------- scene specs (drawn in episodes/animal_sounds.js)
TM = [S1_GAP, CD_GAP, COUNT, REV_LEAD, S2_GAP]
# where the animal is in each photo: (cx, cy, zoom for a round crop), photo fractions
FOCUS = {"dog": (0.62, 0.48, 1.0), "cat": (0.48, 0.52, 1.35), "cow": (0.5, 0.52, 1.1), "goat": (0.55, 0.45, 1.1),
         "horse": (0.55, 0.52, 1.2), "donkey": (0.4, 0.6, 1.1), "rooster": (0.62, 0.48, 1.2), "lion": (0.5, 0.48, 1.15),
         "elephant": (0.47, 0.58, 1.9), "monkey": (0.45, 0.5, 1.6), "tiger": (0.55, 0.45, 1.1), "crow": (0.72, 0.45, 1.5),
         "peacock": (0.48, 0.55, 1.0), "frog": (0.55, 0.42, 1.1), "bee": (0.33, 0.42, 1.3)}
# photo key -> [[cx, cy, zoom], [cx, cy, zoom]] (the slow camera move); the name block sits lower left
CAM = {"dog": [[0.55, 0.5, 1.02], [0.62, 0.45, 1.12]], "cat": [[0.42, 0.5, 1.05], [0.4, 0.45, 1.16]],
       "cow": [[0.42, 0.5, 1.02], [0.4, 0.45, 1.12]], "goat": [[0.6, 0.3, 1.0], [0.62, 0.25, 1.06]],
       "horse": [[0.45, 0.5, 1.05], [0.42, 0.45, 1.15]], "donkey": [[0.3, 0.5, 1.05], [0.28, 0.45, 1.15]],
       "rooster": [[0.5, 0.45, 1.05], [0.5, 0.4, 1.16]], "lion": [[0.45, 0.3, 1.03], [0.43, 0.3, 1.1]],
       "elephant": [[0.38, 0.55, 1.25], [0.36, 0.55, 1.45]], "monkey": [[0.38, 0.45, 1.2], [0.36, 0.4, 1.35]],
       "tiger": [[0.45, 0.45, 1.05], [0.42, 0.42, 1.15]], "crow": [[0.6, 0.45, 1.1], [0.62, 0.42, 1.25]],
       "peacock": [[0.5, 0.55, 1.05], [0.5, 0.6, 1.15]], "frog": [[0.45, 0.4, 1.05], [0.42, 0.38, 1.15]],
       "bee": [[0.38, 0.45, 1.1], [0.32, 0.42, 1.3]]}
FACT_X = {"donkey": 0.7, "rooster": 0.3, "monkey": 0.3}   # the fact label moves off-centre where the head is at the top middle
CALL_UP = {"cow", "elephant", "frog"}   # the call label goes above the name block, clear of the face / trunk / vocal sac
ORDER = [k for _, g, *_ in GROUPS for k, a in ANIMALS.items() if a[0] == g]
SCENES = {
    "hook": {"chapter": "Intro", "photo": "peacock", "d": _dur("hook"), "env": _env("hook"), "at": HOOK_AT},
    "title": {"photos": ORDER},
    "rules": {},
    "quiz": {"chapter": "Ab tum batao!"},
    "recap": {"chapter": "Yaad rakho", "photos": ORDER,
              "names": [ANIMALS[k][1] for k in ORDER], "focus": [FOCUS[k] for k in ORDER]},
    "end": {"chapter": "Shaabaash!", "at": "subscribe"},
}
for n, (ch, grp, name, title, sub, photo, col) in enumerate(GROUPS, 1):
    SCENES[ch] = {"tpl": "chapter", "num": n, "title": title, "sub": sub, "photo": photo, "bg": photo, "obj_fit": "photo",
                  "z": 1.15, "col": col, "chapter": name, "short": name}
for n, key in enumerate(ORDER, 1):
    g, name, en, call, fact = ANIMALS[key][:5]
    col = next(c[6] for c in GROUPS if c[1] == g)
    SCENES[key] = {"kind": "animal", "photo": key, "cam": CAM.get(key), "name": name, "en": en, "call": call,
                   "fact": fact, "fx": FACT_X.get(key, 0.5), "cup": key in CALL_UP, "tag": False, "num": n, "of": len(ORDER), "col": col, "tm": TM,
                   "d1": _dur(key + "_a"), "d2": _dur(key + "_b"), "env1": _env(key + "_a"), "env2": _env(key + "_b")}
for n, (q, key, *_rest) in enumerate(QUIZ, 1):
    SCENES[q] = {"kind": "quiz", "photo": key, "focus": FOCUS[key], "name": ANIMALS[key][1], "en": ANIMALS[key][2],
                 "num": n, "tm": TM, "d1": _dur(q), "env1": _env(q)}


def _game_times(tl):
    """(scene, sound clip, start) for every animal sound, plus the countdown and reveal times"""
    out = []
    L = tl["lines"]
    if "hook" in tl["scenes"]:
        out.append(("hook", "hook", HOOK_AT, None))
    for s in tl["order"]:
        sp = SCENES.get(s, {})
        if sp.get("kind") not in ("animal", "quiz"):
            continue
        i = tl["scenes"][s]["line"]
        a, b = L[i], L[i + 1]
        clip = s + "_a" if sp["kind"] == "animal" else s
        rev = b["s"] - REV_LEAD
        out.append((s, clip, a["e"] + S1_GAP, rev))
        if sp["kind"] == "animal":
            out.append((s, s + "_b", b["e"] + S2_GAP, None))
    return out


def sfx(put, tl, kw, M):
    """the real animal sounds, the countdown ticks and the reveal"""
    for scene, clip, t, rev in _game_times(tl):
        a = _load(clip)
        if a is not None:
            put(a, t)
        if rev is not None:
            for k in range(3):
                put(M.click(0.3 if k == 0 else 0.24), rev - COUNT + k, pan=0.25 * (-1) ** k)
            put(M.ding(0.15), rev)
            put(M.pop(0.15), rev + 0.12)
    for s in tl["order"]:          # the photos popping in on the recap and the like tap on the end card
        if s == "recap":
            t0, t1 = tl["scenes"][s]["t0"], tl["lines"][tl["scenes"][s]["line"]]["e"]
            for k in range(len(ORDER)):
                put(M.pop(0.1), t0 + 0.5 + k * (t1 - t0 - 0.6) / len(ORDER), pan=-0.6 + 1.2 * (k % 5) / 4)
        if s == "end":
            put(M.pop(0.15), kw(tl, "end", "like") - 0.2)
            put(M.click(0.4), kw(tl, "end", "like") + 0.45)
            put(M.pop(0.15), kw(tl, "end", "subscribe") - 0.2)
            put(M.click(0.4), kw(tl, "end", "subscribe") + 0.6)


# ---------------------------------------------------------------- music: ducked low under every animal sound
_music0 = _LF.music


def _music(total, tl, hits=()):
    m = _music0(total, tl, hits)
    if tl.get("slug") != SLUG:
        return m
    g = np.ones(len(m))
    for _scene, clip, t, rev in _game_times(tl):
        a, b = t - 0.25, t + _dur(clip) + 0.3
        i0, i1 = int(max(0, a) * SR), int(min(total, b) * SR)
        if i1 <= i0:
            continue
        g[i0:i1] = np.minimum(g[i0:i1], 0.12)
    k = int(0.2 * SR)                       # smooth the dips (0.2 s ramps)
    g = np.convolve(np.pad(g, (k, k), mode="edge"), np.ones(k) / k, "same")[k:-k][: len(m)]
    return m * g[:, None]


_LF.music = _music


# ---------------------------------------------------------------- rebuild the clips: python3 -m episodes.animal_sounds
def fetch_sounds():
    import urllib.request
    raw = os.path.join(SND_DIR, "raw")
    os.makedirs(raw, exist_ok=True)
    for clip, (sid, start, end, db) in SOUNDS.items():
        title, author, lic, page, mp3 = SOURCES[sid]
        src = os.path.join(raw, f"{sid}.mp3")
        if not os.path.exists(src):
            req = urllib.request.Request(mp3, headers={"User-Agent": "ScienceShortsBuilder/1.0"})
            with urllib.request.urlopen(req, timeout=60) as r, open(src, "wb") as f:
                f.write(r.read())
        pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-ss", f"{start:.3f}", "-to", f"{end:.3f}",
                              "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
        a = np.frombuffer(pcm, np.int16).astype(np.float64) / 32768
        a = _clean(a, db)
        with wave.open(os.path.join(SND_DIR, clip + ".wav"), "wb") as f:
            f.setnchannels(1)
            f.setsampwidth(2)
            f.setframerate(SR)
            f.writeframes((a * 32767).astype(np.int16).tobytes())
        print(f"{clip:12s} {len(a) / SR:5.2f}s  from {sid} ({author}, {lic})")


VOICE_LUFS = -14.7      # the F5 narrator lines measure about -14.7 LUFS (ebur128)


def _clean(a, db=0.0):
    """high-pass, short fades, loudness to the voice level (+db), a soft limit at -1 dBFS"""
    import pyloudnorm
    from scipy.signal import butter, sosfilt
    a = sosfilt(butter(2, 70, "highpass", fs=SR, output="sos"), a)
    n_in, n_out = int(0.03 * SR), int(0.18 * SR)
    a[:n_in] *= np.linspace(0, 1, n_in)
    a[-n_out:] *= np.linspace(1, 0, n_out) ** 1.5
    lufs = pyloudnorm.Meter(SR, block_size=0.2).integrated_loudness(a)
    a = a * 10 ** ((VOICE_LUFS - 1.5 + db - lufs) / 20)
    lim = 0.89
    over = np.abs(a) > lim * 0.8
    a[over] = np.sign(a[over]) * (lim * 0.8 + (lim * 0.2) * np.tanh((np.abs(a[over]) - lim * 0.8) / (lim * 0.2)))
    return a


if __name__ == "__main__":
    fetch_sounds()
