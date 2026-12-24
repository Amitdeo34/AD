"""Long video (16:9): "Gaadiyon ke naam aur awaaz" — vehicle names and real vehicle sounds in Hindi and English for
toddlers and LKG kids (2-6) and their parents. Made for kids. Realistic look: real Wikimedia Commons photos and short
real clips with gentle camera moves; the names sit on a road-sign board that drops in on two posts, over a soft sky
with a road strip at the bottom. No cartoons, no drawn faces, no identifiable people, no readable number plates.

FORMAT = "long" (1920x1080, 30 fps), built like episodes/colours.py and episodes/animal_sounds.py; every scene is drawn
by hand in episodes/vehicles.js. Devanagari text uses Baloo 2 ExtraBold (SIL OFL 1.1), loaded by the .js from
assets/hindi_swar/fonts/.

Flow:
  Hook: a real train passing, its real horn, and the quiz promise.
  Title, then three rounds; every vehicle (about 14 s):
    "Suno!" and a real 2-3 s recording over a hidden picture (blur, a tight part close-up, a torch beam in the dark or
    a shadow shape; never the same twice in a row) with a big "?", a short traffic-light countdown, the reveal (the
    picture sharpens or a real clip plays; the name on a road sign in Devanagari, Roman and English), one true fact.
  Sadak ki gaadiyan (8, two chapters), a road-safety line, the "Awaaz pehchano" game (three sounds already heard,
  no picture, a 3 s countdown), Madad wali gaadiyan (3), Patri, paani aur aasmaan (5),
  Pehchano quiz (five: part close-ups or sounds), Yaad rakho (all sixteen), end card (LIKE tap, SUBSCRIBE).
Sounds: real recordings only (Wikimedia Commons and the US National Park Service sound gallery), cut short, faded,
and normalised below the voice (fetch_sounds below). Music: an original numpy bed made here (music_for), no known tune.
"""
import hashlib
import os
import subprocess
import wave

import numpy as np

import longform as _LF          # the episode replaces the engine's music bed with its own (see music_for below)

TITLE = "Gaadiyon ke naam aur awaaz: vehicles in Hindi and English"
OUT_NAME = "gaadiyon_ke_naam_aur_awaaz_vehicles_name_sounds_hindi_english.mp4"
SLUG = "vehicles"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # no bell anywhere, no "comment karo"

_HERE = os.path.dirname(os.path.abspath(__file__))
_ROOT = os.path.dirname(_HERE)
_ASSET_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "vehicles")
SND_DIR = os.path.join(_ROOT, "assets", SLUG, "sounds")
# two recordings could not be downloaded (rate limits): the bus then uses its real engine sound, and the truck is
# a "dekho" beat with no sound; with the files in sounds/raw the horn versions come back by themselves
BUS_HORN = os.path.exists(os.path.join(SND_DIR, "raw", "bushorn.ogg"))
TRUCK_SND = os.path.exists(os.path.join(SND_DIR, "raw", "tanker.ogg"))
SR = 44100

# ---------------------------------------------------------------- the sixteen vehicles
# key, round, (Devanagari, Roman, English), curiosity style, sound clip (None: no real sound found), fact tag,
# cue line, reveal line, fact line (caption, voice), the word of the reveal line where the name is said
VEHICLES = [
    {"key": "cycle", "round": 1, "name": ("साइकिल", "Cycle", "Bicycle"), "style": "shadow", "snd": "cycle",
     "tag": ("Pairon se chalti", "Pedal power"),
     "cue": ("Suno! Ye kiski ghanti hai?", "सुनो! ये किसकी घंटी है?"),
     "rev": ("Ye hai, cycle! Tring tring!", "ये है, साइकिल! ट्रिंग ट्रिंग!"),
     "fact": ("Cycle pairon se chalti hai, ismein petrol nahi lagta!", "साइकिल पैरों से चलती है, इसमें पेट्रोल नहीं लगता!")},
    {"key": "moto", "round": 1, "name": ("मोटरसाइकिल", "Motorcycle", "Motorcycle"), "style": "blur", "snd": "moto",
     "tag": ("Do pahiye", "2 wheels"),
     "cue": ("Ab suno! Ye kaun si gaadi hai?", "अब सुनो! ये कौन सी गाड़ी है?"),
     "rev": ("Arre waah, ye hai motorcycle!", "अरे वाह, ये है मोटरसाइकिल!"),
     "fact": ("Motorcycle ke do pahiye hote hain!", "मोटरसाइकिल के दो पहिये होते हैं!")},
    {"key": "car", "round": 1, "name": ("कार", "Car", "Car"), "style": "part", "snd": "car",
     "tag": ("Chaar pahiye", "4 wheels"),
     "cue": ("Suno! Ye horn kiska hai?", "सुनो! ये हॉर्न किसका है?"),
     "rev": ("Ye hai, humari pyaari car!", "ये है, हमारी प्यारी कार!"),
     "fact": ("Car ke chaar pahiye hote hain!", "कार के चार पहिये होते हैं!")},
    {"key": "auto", "round": 1, "name": ("ऑटो रिक्शा", "Auto rickshaw", "Auto rickshaw"), "style": "torch", "snd": "auto",
     "tag": ("Teen pahiye", "3 wheels"),
     "cue": ("Suno aur dekho! Ye kaun si gaadi hai?", "सुनो और देखो! ये कौन सी गाड़ी है?"),
     "rev": ("Ye hai, auto rickshaw!", "ये है, ऑटो रिक्शा!"),
     "fact": ("Auto rickshaw ke teen pahiye hote hain!", "ऑटो रिक्शा के तीन पहिये होते हैं!")},
    {"key": "bus", "round": 1, "name": ("बस", "Bus", "Bus"), "style": "blur", "snd": "bus",
     "tag": ("Bahut saare log", "Many people"),
     "cue": ("Suno! Itna bada horn kiska hai?", "सुनो! इतना बड़ा हॉर्न किसका है?") if BUS_HORN else
            ("Suno! Ye kiska engine chal raha hai?", "सुनो! ये किसका इंजन चल रहा है?"),
     "rev": ("Ye hai, badi si bus!", "ये है, बड़ी सी बस!"),
     "fact": ("Bus mein bahut saare log, ek saath jaate hain!", "बस में बहुत सारे लोग, एक साथ जाते हैं!")},
    {"key": "truck", "round": 1, "name": ("ट्रक", "Truck", "Truck"), "style": "torch", "snd": "truck",
     "tag": ("Bhaari saamaan", "Heavy loads"),
     "cue": ("Suno! Ye bhaari awaaz kiski hai?", "सुनो! ये भारी आवाज किसकी है?") if TRUCK_SND else
            ("Dekho! Ye rang birangi gaadi kaun si hai?", "देखो! ये रंग बिरंगी गाड़ी कौन सी है?"),
     "rev": ("Ye hai, bada sa truck!", "ये है, बड़ा सा ट्रक!"),
     "fact": ("Truck bhaari saamaan, door door tak le jaata hai!", "ट्रक भारी सामान, दूर दूर तक ले जाता है!")},
    {"key": "tractor", "round": 1, "name": ("ट्रैक्टर", "Tractor", "Tractor"), "style": "part", "snd": "tractor",
     "tag": ("Khet ka kaam", "Farm work"),
     "cue": ("Suno! Khet se ye kiski awaaz aa rahi hai?", "सुनो! खेत से ये किसकी आवाज आ रही है?"),
     "rev": ("Arre, ye toh tractor hai!", "अरे, ये तो ट्रैक्टर है!"),
     "fact": ("Tractor khet mein kaam karta hai!", "ट्रैक्टर खेत में काम करता है!")},
    {"key": "exca", "round": 1, "name": ("खुदाई मशीन", "Khudaai machine", "Excavator"), "style": "blur", "snd": "exca",
     "tag": ("Mitti khodta", "Digs the soil"),
     "cue": ("Suno! Ye mitti kaun khod raha hai?", "सुनो! ये मिट्टी कौन खोद रहा है?"),
     "rev": ("Ye hai, khudaai machine! Excavator!", "ये है, खुदाई मशीन! एक्सकेवेटर!"),
     "fact": ("Iska lamba haath, mitti ki khudaai karta hai!", "इसका लंबा हाथ, मिट्टी की खुदाई करता है!")},
    {"key": "amb", "round": 2, "name": ("एम्बुलेंस", "Ambulance", "Ambulance"), "style": "part", "snd": "amb",
     "tag": ("Jaldi hospital", "Fast to hospital"),
     "cue": ("Suno! Ye siren kiska hai?", "सुनो! ये सायरन किसका है?"),
     "rev": ("Jaldi hato, ye hai ambulance!", "जल्दी हटो, ये है एम्बुलेंस!"),
     "fact": ("Ambulance beemar logon ko, jaldi hospital le jaati hai!", "एम्बुलेंस बीमार लोगों को, जल्दी हॉस्पिटल ले जाती है!")},
    {"key": "fire", "round": 2, "name": ("दमकल", "Damkal", "Fire engine"), "style": "torch", "snd": "fire",
     "tag": ("Aag bujhaati", "Puts out fire"),
     "cue": ("Ab ye siren suno! Ye kaun aa raha hai?", "अब ये सायरन सुनो! ये कौन आ रहा है?"),
     "rev": ("Damkal! Fire engine!", "दमकल! फायर इंजन!"),
     "fact": ("Damkal ki gaadi, paani se aag bujhaati hai!", "दमकल की गाड़ी, पानी से आग बुझाती है!")},
    {"key": "police", "round": 2, "name": ("पुलिस की गाड़ी", "Police ki gaadi", "Police car"), "style": "blur",
     "snd": "police", "tag": ("Humari suraksha", "Keeps us safe"),
     "cue": ("Ye awaaz suno! Ye kaun si gaadi hai?", "ये आवाज सुनो! ये कौन सी गाड़ी है?"),
     "rev": ("Ye hai, police ki gaadi! Police car!", "ये है, पुलिस की गाड़ी! पुलिस कार!"),
     "fact": ("Police humari suraksha karti hai!", "पुलिस हमारी सुरक्षा करती है!")},
    {"key": "train", "round": 3, "name": ("रेलगाड़ी", "Railgaadi", "Train"), "style": "torch", "snd": "train",
     "tag": ("Patri par", "On rails"),
     "cue": ("Suno! Ye lamba horn kiska hai?", "सुनो! ये लंबा हॉर्न किसका है?"),
     "rev": ("Ye hai, railgaadi! Train!", "ये है, रेलगाड़ी! ट्रेन!"),
     "fact": ("Train patri par chalti hai!", "ट्रेन पटरी पर चलती है!")},
    {"key": "boat", "round": 3, "name": ("नाव", "Naav", "Boat"), "style": "shadow", "snd": "boat",
     "tag": ("Paani par", "On water"),
     "cue": ("Suno! Paani par kaun chal raha hai?", "सुनो! पानी पर कौन चल रहा है?"),
     "rev": ("Naav! Boat!", "नाव! बोट!"),
     "fact": ("Naav paani par tairti hai!", "नाव पानी पर तैरती है!")},
    {"key": "ship", "round": 3, "name": ("पानी का जहाज", "Paani ka jahaaj", "Ship"), "style": "blur", "snd": "ship",
     "tag": ("Samundar mein", "On the sea"),
     "cue": ("Suno! Ye bhaari bhonpu kiska hai?", "सुनो! ये भारी भोंपू किसका है?"),
     "rev": ("Ye hai, paani ka jahaaj! Ship!", "ये है, पानी का जहाज! शिप!"),
     "fact": ("Jahaaj bade samundar mein, door door tak jaata hai!", "जहाज बड़े समुंदर में, दूर दूर तक जाता है!")},
    {"key": "plane", "round": 3, "name": ("हवाई जहाज", "Hawaai jahaaj", "Aeroplane"), "style": "shadow", "snd": "plane",
     "tag": ("Badalon se upar", "Above the clouds"),
     "cue": ("Suno! Upar se ye kiski awaaz aa rahi hai?", "सुनो! ऊपर से ये किसकी आवाज आ रही है?"),
     "rev": ("Ye hai, hawaai jahaaj! Aeroplane!", "ये है, हवाई जहाज! एयरोप्लेन!"),
     "fact": ("Hawaai jahaaj, badalon se bhi upar udta hai!", "हवाई जहाज, बादलों से भी ऊपर उड़ता है!")},
    {"key": "heli", "round": 3, "name": ("हेलीकॉप्टर", "Helicopter", "Helicopter"), "style": "part", "snd": "heli",
     "tag": ("Seedha upar", "Straight up"),
     "cue": ("Aur ab aakhri awaaz suno!", "और अब आखिरी आवाज सुनो!"),
     "rev": ("Waah, ye hai helicopter!", "वाह, ये है हेलीकॉप्टर!"),
     "fact": ("Helicopter seedha upar uth sakta hai!", "हेलीकॉप्टर सीधा ऊपर उठ सकता है!")},
]
VK = {v["key"]: v for v in VEHICLES}
ORDER = [v["key"] for v in VEHICLES]
ROUND_COL = {1: "#1E8E3E", 2: "#1565C0", 3: "#6A3FB5"}      # road-sign green, blue, purple

# the "Awaaz pehchano" game (sounds already heard in round one, no picture): scene, vehicle, ask, answer
GAME = [
    ("g1", "moto", ("Pehli awaaz! Ye kaun si gaadi hai?", "पहली आवाज! ये कौन सी गाड़ी है?"),
     ("Sahi jawaab, motorcycle!", "सही जवाब, मोटरसाइकिल!")),
    ("g2", "bus", ("Doosri awaaz! Ye kaun si gaadi hai?", "दूसरी आवाज! ये कौन सी गाड़ी है?"),
     ("Bilkul sahi, ye thi bus!", "बिल्कुल सही, ये थी बस!")),
    ("g3", "tractor", ("Teesri awaaz! Ye kaun si gaadi hai?", "तीसरी आवाज! ये कौन सी गाड़ी है?"),
     ("Shabaash! Ye tha tractor!", "शाबाश! ये था ट्रैक्टर!")),
]
# Pehchano quiz: scene, vehicle, kind (part close-up of a new photo, or the sound), ask, answer
QUIZ = [
    ("q1", "auto", "part", ("Sawaal number ek! Ye kaun si gaadi hai?", "सवाल नंबर एक! ये कौन सी गाड़ी है?"),
     ("Sahi jawaab, auto rickshaw!", "सही जवाब, ऑटो रिक्शा!")),
    ("q2", "train", "sound", ("Sawaal number do! Suno, ye kaun si gaadi hai?", "सवाल नंबर दो! सुनो, ये कौन सी गाड़ी है?"),
     ("Bilkul sahi, train!", "बिल्कुल सही, ट्रेन!")),
    ("q3", "fire", "part", ("Sawaal number teen! Ye kaun si gaadi hai?", "सवाल नंबर तीन! ये कौन सी गाड़ी है?"),
     ("Ekdam sahi, damkal!", "एकदम सही, दमकल!")),
    ("q4", "plane", "sound", ("Sawaal number chaar! Suno, ye kaun si gaadi hai?", "सवाल नंबर चार! सुनो, ये कौन सी गाड़ी है?"),
     ("Sahi pehchaana, hawaai jahaaj!", "सही पहचाना, हवाई जहाज!")),
    ("q5", "cycle", "part", ("Aakhri sawaal! Ye kaun si gaadi hai?", "आखिरी सवाल! ये कौन सी गाड़ी है?"),
     ("Bahut badhiya, cycle!", "बहुत बढ़िया, साइकिल!")),
]

# ---------------------------------------------------------------- the real sounds
# clip -> (source id, start s, end s, gain dB vs the voice level); the cut is faded and normalised by fetch_sounds
SOUNDS = {
    "hook": ("hooktrain", 2.4, 4.5, -1.0),       # the express's horn as it comes into the station
    "cycle": ("bell1", 0.0, 1.45, -2.0),
    "moto": ("nps_moto", 0.3, 3.3, -2.0),
    "car": ("carhorn", 0.4, 2.5, -3.0),            # beep ... beep
    "auto": ("traffic", 25.3, 28.1, -6.0),         # no free auto-rickshaw recording: gentle real road ambience
    "bus": ("bushorn", 0.0, 2.2, -3.0) if BUS_HORN else ("busengine", 6.0, 8.8, -3.0),   # engine revving
    "truck": ("tanker", 0.0, 2.8, -2.0),
    "tractor": ("tractor2", 3.4, 6.2, -2.0),
    "exca": ("excavator", 6.0, 8.8, -2.0),
    "amb": ("whelen", 0.5, 3.3, -4.0),             # wail: up and down
    "fire": ("firesiren", 1.5, 4.4, -4.0),         # two-tone, low then high
    "police": ("policesiren", 0.6, 3.4, -4.0),     # fast hi-lo
    "train": ("hooktrain", 8.9, 11.6, -2.0),       # the same express's horn after it has passed
    "boat": ("nps_boat", 0.2, 3.2, -1.0),
    "ship": ("shipsiren", 0.7, 3.5, -3.0),
    "plane": ("nps_jet", 0.3, 3.3, -1.0),
    "heli": ("nps_heli", 0.4, 3.2, -1.0),
}
# source id -> (file in assets/vehicles/sounds/raw, title, author, licence, page)
_WWS = "Work With Sounds / "
SOURCES = {
    "hooktrain": ("hooktrain.wav", "File:12479 Suryanagari Express (from Jodhpur to Bandra) passing Basni railway station, -12 July 2022.webm "
                  "(soundtrack, 10-25 s)", "My Family by Vijay Singh Choudhary", "CC BY 3.0",
                  "https://commons.wikimedia.org/wiki/File:12479_Suryanagari_Express_(from_Jodhpur_to_Bandra)_passing_Basni_railway_station,_-12_July_2022.webm"),
    "bell1": ("bell1.wav", "File:Bicycle-bell-1.wav", "Soundscape Leuphana (Wikimedia Commons user)", "CC0",
              "https://commons.wikimedia.org/wiki/File:Bicycle-bell-1.wav"),
    "nps_moto": ("nps_MotorcycleMORA.mp3", "Motorcycle (Mount Rainier)", "National Park Service", "Public domain",
                 "https://www.nps.gov/subjects/sound/sounds-motorcycle.htm"),
    "carhorn": ("carhorn.wav", "File:Car Horn.wav", "15HPanska Ruttner Jan", "CC0",
                "https://commons.wikimedia.org/wiki/File:Car_Horn.wav"),
    "traffic": ("traffic.ogg", "File:Cars passing over bridge.ogg", "Dsw4", "Public domain",
                "https://commons.wikimedia.org/wiki/File:Cars_passing_over_bridge.ogg"),
    "bushorn": ("bushorn.ogg", "File:WWS CityBusMANSG220horn.ogg", _WWS + "Technical Museum of Slovenia",
                "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:WWS_CityBusMANSG220horn.ogg"),
    "busengine": ("busengine.ogg", "File:WWS CityBusMANSG220engine.ogg", _WWS + "Technical Museum of Slovenia",
                  "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:WWS_CityBusMANSG220engine.ogg"),
    "tanker": ("tanker.ogg", "File:WWS PetrolTanker.ogg", _WWS + "Werstas", "CC BY 4.0",
               "https://commons.wikimedia.org/wiki/File:WWS_PetrolTanker.ogg"),
    "tractor2": ("tractor2.ogg", "File:WWS JohnDeereTractor.ogg", _WWS + "Werstas", "CC BY 4.0",
                 "https://commons.wikimedia.org/wiki/File:WWS_JohnDeereTractor.ogg"),
    "excavator": ("excavator.wav", "File:1050 Wien, U4 Station Pilgramgasse Baustelle Wienfluss-Kanal Bagger 03 2023-10-05.webm "
                  "(soundtrack, 25-40 s)", "Hangman'sDeath", "CC0",
                  "https://commons.wikimedia.org/wiki/File:1050_Wien,_U4_Station_Pilgramgasse_Baustelle_Wienfluss-Kanal_Bagger_03_2023-10-05.webm"),
    "whelen": ("whelen.ogg", "File:Whelen.ogg", "Heggyhomolit", "CC0",
               "https://commons.wikimedia.org/wiki/File:Whelen.ogg"),
    "firesiren": ("firesiren.ogg", "File:WWS Fireenginesiren.ogg", _WWS + "Konrad Gutkowski", "CC BY 4.0",
                  "https://commons.wikimedia.org/wiki/File:WWS_Fireenginesiren.ogg"),
    "policesiren": ("policesiren.ogg", "File:WWS Policecarsiren.ogg", _WWS + "Konrad Gutkowski", "CC BY 4.0",
                    "https://commons.wikimedia.org/wiki/File:WWS_Policecarsiren.ogg"),
    "nps_boat": ("nps_BoatNOCA.mp3", "Motorboat (North Cascades)", "National Park Service", "Public domain",
                 "https://www.nps.gov/subjects/sound/sounds-motorboat.htm"),
    "shipsiren": ("shipsiren.ogg", "File:WWS ShipSodekshipssiren.ogg", _WWS + "Museum of Municipal Engineering",
                  "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:WWS_ShipSodekshipssiren.ogg"),
    "nps_jet": ("nps_JetYOSE.mp3", "Jet (Yosemite)", "National Park Service", "Public domain",
                "https://www.nps.gov/subjects/sound/sounds-jet.htm"),
    "nps_heli": ("nps_HelicopterYOSE.mp3", "Helicopter (Yosemite)", "National Park Service", "Public domain",
                 "https://www.nps.gov/subjects/sound/sounds-helicopter.htm"),
}


def _dur(clip, default=2.6):
    p = os.path.join(SND_DIR, clip + ".wav")
    if os.path.exists(p):
        with wave.open(p) as f:
            return f.getnframes() / f.getframerate()
    if clip in SOUNDS and SOUNDS[clip][0] in SOURCES:
        return SOUNDS[clip][2] - SOUNDS[clip][1]
    return default


def _has(clip):
    return os.path.exists(os.path.join(SND_DIR, clip + ".wav"))


def _load(clip):
    p = os.path.join(SND_DIR, clip + ".wav")
    if not os.path.exists(p):
        return None
    with wave.open(p) as f:
        return np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(np.float64) / 32768


def _env(clip, fps=30):
    """loudness envelope (0..1) of a clip at the video frame rate, for the sound bars"""
    a = _load(clip)
    if a is None:
        return [0.35] * int(_dur(clip) * fps)
    hop = SR // fps
    n = len(a) // hop
    r = np.sqrt((a[: n * hop].reshape(n, hop) ** 2).mean(1))
    return [round(float(x), 2) for x in np.clip(r / max(1e-6, r.max()), 0, 1)]


# ---------------------------------------------------------------- timing (seconds)
S1_GAP, CD_GAP, REV_LEAD = 0.2, 0.25, 0.15
COUNT_V, COUNT_Q = 2.1, 3.0          # vehicles: a short 3-2-1 (0.7 s a step); game and quiz: 3 s
GAP, SCENE_GAP, CUT_BEFORE = 0.24, 0.4, 0.5
HOOK_AT = 0.25                       # the train horn is heard almost at once
LEAD = HOOK_AT + _dur("hook") + 0.2
TAIL = 3.4

# ---------------------------------------------------------------- the script
LINES = [
    ("hook", "End mein mazedaar quiz hai, dekhte hain tum kitni gaadiyan pehchaan paate ho!",
     "एंड में मजेदार क्विज है, देखते हैं तुम कितनी गाड़ियां पहचान पाते हो!"),
    ("title", "Chalo seekhte hain, gaadiyon ke naam aur awaaz, Hindi aur English mein!",
     "चलो सीखते हैं, गाड़ियों के नाम और आवाज, हिंदी और इंग्लिश में!"),
    ("title", "Awaaz suno, aur gaadi ka naam zor se bolo!", "आवाज सुनो, और गाड़ी का नाम जोर से बोलो!"),
]
PAUSE, HOLD = {}, {"hook": 0.3, "title": 0.4}
ROUND_LINE = {1: ("ch1", "Sabse pehle, sadak par chalne wali gaadiyan!", "सबसे पहले, सड़क पर चलने वाली गाड़ियां!"),
              2: ("ch3", "Ab aati hain, madad wali gaadiyan!", "अब आती हैं, मदद वाली गाड़ियां!"),
              3: ("ch4", "Ab chalo, patri, paani aur aasmaan ki sair par!", "अब चलो, पटरी, पानी और आसमान की सैर पर!")}


def _vehicle_lines(v):
    global LINES
    k = v["key"]
    i = len(LINES)
    LINES += [(k, *v["cue"]), (k, *v["rev"]), (k, *v["fact"])]
    PAUSE[i] = S1_GAP + _dur(k) + CD_GAP + COUNT_V + REV_LEAD - GAP
    HOLD[k] = 0.5


for _r in (1, 2, 3):
    if _r == 2:
        LINES += [("safety", "Ek bahut zaroori baat, dhyaan se suno!", "एक बहुत जरूरी बात, ध्यान से सुनो!"),
                  ("safety", "Sadak paar karte samay, bade ka haath pakdo, aur dono taraf dekho!",
                   "सड़क पार करते समय, बड़े का हाथ पकड़ो, और दोनों तरफ देखो!")]
        HOLD["safety"] = 1.2
        LINES.append(("game", "Awaaz pehchano! Ab sirf awaaz suno, photo nahi!", "आवाज पहचानो! अब सिर्फ आवाज सुनो, फोटो नहीं!"))
        HOLD["game"] = 0.3
        for _g, _k, _ask, _ans in GAME:
            _i = len(LINES)
            LINES += [(_g, *_ask), (_g, *_ans)]
            PAUSE[_i] = S1_GAP + _dur(_k) + CD_GAP + COUNT_Q + REV_LEAD - GAP
            HOLD[_g] = 0.6
    LINES.append(ROUND_LINE[_r])
    HOLD[ROUND_LINE[_r][0]] = 0.6
    for _v in VEHICLES:
        if _v["round"] == _r:
            _vehicle_lines(_v)
LINES.append(("quiz", "Quiz time! Dhyaan se dekho aur suno, aur gaadi pehchano!",
              "क्विज टाइम! ध्यान से देखो और सुनो, और गाड़ी पहचानो!"))
HOLD["quiz"] = 0.3
for _q, _k, _kind, _ask, _ans in QUIZ:
    _i = len(LINES)
    LINES += [(_q, *_ask), (_q, *_ans)]
    PAUSE[_i] = (S1_GAP + _dur(_k) + CD_GAP if _kind == "sound" else 0.25) + COUNT_Q + REV_LEAD - GAP
    HOLD[_q] = 0.9
LINES += [
    ("yaad", "Shabaash! Ab yaad karo, saari solah gaadiyan!", "शाबाश! अब याद करो, सारी सोलह गाड़ियां!"),
    ("yaad", "Cycle, motorcycle, car, auto rickshaw, bus, truck, tractor, khudaai machine!",
     "साइकिल, मोटरसाइकिल, कार, ऑटो रिक्शा, बस, ट्रक, ट्रैक्टर, खुदाई मशीन!"),
    ("yaad", "Ambulance, damkal, aur police ki gaadi!", "एम्बुलेंस, दमकल, और पुलिस की गाड़ी!"),
    ("yaad", "Railgaadi, naav, paani ka jahaaj, hawaai jahaaj, aur helicopter!",
     "रेलगाड़ी, नाव, पानी का जहाज, हवाई जहाज, और हेलीकॉप्टर!"),
    ("end", "Bahut badhiya! Tumne solah gaadiyan pehchaan li!", "बहुत बढ़िया! तुमने सोलह गाड़ियां पहचान लीं!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar padhai ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार पढ़ाई के लिए मस्ती लैब को सब्सक्राइब करो!"),
]
HOLD["yaad"] = 1.6

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"suno", "awaaz", "cycle", "motorcycle", "car", "auto", "rickshaw", "bus", "truck", "tractor", "khudaai",
             "machine", "excavator", "ambulance", "damkal", "fire", "engine", "police", "railgaadi", "train", "naav",
             "boat", "jahaaj", "ship", "hawaai", "aeroplane", "helicopter", "pahiye", "quiz", "shabaash", "sahi",
             "solah", "like", "subscribe", "mazedaar", "gaadi", "gaadiyan", "pehchano", "dekho", "haath"}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"
_IDX = {s: i for i, (s, _, _) in reversed(list(enumerate(LINES)))}      # first line of each scene
END_LINE = len(LINES) - 1                    # the checked take copied from build/hindi_swar (same text, same file name)
F5_SEEDS = {}
F5_SPEEDS = {i: 0.9 for i in range(len(LINES))}
for _j in (1, 2, 3):
    F5_SPEEDS[_IDX["yaad"] + _j] = 0.8       # the sixteen names, in three lists
F5_SPEEDS.pop(END_LINE)
# takes picked from candidate runs (whisper-checked): line -> (seed, speed)
# F5-PICK-BEGIN
F5_PICK = {27: (7, 0.85), 0: (7, 0.9), 14: (7, 0.75), 16: (7, 0.9), 17: (7, 0.75), 19: (7, 0.9), 21: (11, 0.9), 26: (7, 0.75), 39: (7, 0.8), 42: (7, 0.8), 47: (7, 0.75), 49: (7, 0.8), 52: (7, 0.75), 55: (7, 0.8), 58: (7, 0.8), 69: (7, 0.8)}
# F5-PICK-END
for _i, (_s, _v) in F5_PICK.items():
    F5_SEEDS[_i] = _s
    F5_SPEEDS[_i] = _v


def _vname(i):
    """the voice file name build.py uses for line i"""
    hindi = LINES[i][2]
    extra = (f"seed{F5_SEEDS[i]}" if i in F5_SEEDS else "") + (f"speed{F5_SPEEDS[i]}" if i in F5_SPEEDS else "")
    h = hashlib.md5(("f5" + f"{F5_VOICE}{1.05}" + hindi + extra).encode()).hexdigest()[:8]
    return os.path.join(_ROOT, "build", SLUG, "voice", f"f5_{i:02d}_{h}.wav")


# ---------------------------------------------------------------- pictures: photo keys, clips and camera moves
# hero photo of each vehicle (assets/vehicles/<key>.jpg); a real clip plays at the reveal for some vehicles
HERO = {v["key"]: f"p_{v['key']}" for v in VEHICLES}
CLIPS = {
    "hook": {"key": "vhook", "n": 120, "fps": 12, "loop": False},
    "train": {"key": "vtrain", "n": 84, "fps": 12, "loop": False, "still": 30},
    "plane": {"key": "vplane", "n": 108, "fps": 12, "loop": False, "still": 0},
}
HERO["train"] = "vtrain_030"       # stills for the grids and cards come from the clips
_PTRAIN = os.path.exists(os.path.join(_ASSET_DIR, "p_train.jpg"))
if _PTRAIN:                        # a bright daylight photo shows the train more clearly than the dusk clip
    HERO["train"] = "p_train"
    del CLIPS["train"]
HERO["plane"] = "vplane_060"
CQ = {"cycle": "c_cycle", "plane": "c_plane"}      # the curiosity picture when it is not the hero itself
# camera moves [[cx, cy, zoom] start, end]; camq = the hidden view, camf = after the reveal, camc = the curiosity picture
_TRC1 = os.path.exists(os.path.join(_ASSET_DIR, "p_tractor.jpg"))
if not _TRC1:
    HERO["tractor"] = "p_tractor2"
CAMQ = {
    "cycle": [[0.5, 0.56, 1.0], [0.5, 0.56, 1.0]],
    "moto": [[0.5, 0.45, 1.25], [0.5, 0.45, 1.35]],
    "car": [[0.35, 0.68, 3.6], [0.35, 0.68, 3.8]],
    "auto": [[0.47, 0.55, 1.08], [0.47, 0.55, 1.14]],
    "bus": [[0.56, 0.45, 1.15], [0.56, 0.45, 1.25]],
    "truck": [[0.5, 0.7, 1.05], [0.5, 0.7, 1.1]],
    "tractor": [[0.45, 0.62, 2.4], [0.45, 0.62, 2.6]] if _TRC1 else [[0.812, 0.727, 4.4], [0.812, 0.727, 4.65]],
    "exca": [[0.63, 0.53, 1.5], [0.63, 0.53, 1.6]],
    "amb": [[0.30, 0.36, 3.0], [0.30, 0.36, 3.2]],
    "fire": [[0.48, 0.5, 1.05], [0.48, 0.5, 1.1]],
    "police": [[0.48, 0.55, 1.1], [0.48, 0.55, 1.2]],
    "train": [[0.40, 0.56, 1.15], [0.40, 0.56, 1.2]] if _PTRAIN else [[0.5, 0.5, 1.0], [0.5, 0.5, 1.05]],
    "boat": [[0.42, 0.70, 1.4], [0.42, 0.70, 1.4]],
    "ship": [[0.55, 0.42, 1.5], [0.55, 0.42, 1.6]],
    "plane": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.0]],
    "heli": [[0.66, 0.36, 3.2], [0.66, 0.36, 3.4]],
}
CAMF = {
    "cycle": [[0.5, 0.56, 1.0], [0.5, 0.56, 1.07]],
    "moto": [[0.5, 0.45, 1.3], [0.5, 0.45, 1.42]],
    "car": [[0.49, 0.6, 1.55], [0.49, 0.6, 1.65]],
    "auto": [[0.47, 0.55, 1.1], [0.47, 0.55, 1.2]],
    "bus": [[0.56, 0.45, 1.2], [0.56, 0.44, 1.3]],
    "truck": [[0.5, 0.69, 1.05], [0.5, 0.66, 1.15]],
    "tractor": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.06]] if _TRC1 else [[0.76, 0.70, 2.0], [0.76, 0.70, 2.15]],
    "exca": [[0.63, 0.52, 1.55], [0.63, 0.52, 1.7]],
    "amb": [[0.47, 0.47, 1.15], [0.47, 0.47, 1.25]],
    "fire": [[0.48, 0.5, 1.05], [0.48, 0.5, 1.15]],
    "police": [[0.48, 0.54, 1.1], [0.48, 0.54, 1.2]],
    "train": [[0.40, 0.56, 1.15], [0.38, 0.56, 1.28]] if _PTRAIN else [[0.5, 0.5, 1.0], [0.5, 0.5, 1.05]],
    "boat": [[0.42, 0.70, 1.4], [0.42, 0.68, 1.5]],
    "ship": [[0.55, 0.42, 1.55], [0.55, 0.41, 1.7]],
    "plane": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.06]],
    "heli": [[0.62, 0.36, 1.3], [0.62, 0.36, 1.4]],
}
CAMC = {"cycle": [0.5, 0.42, 1.05], "plane": [0.32, 0.38, 2.0]}
_DQ = {"blur": [[0.5, 0.5, 1.15], [0.5, 0.5, 1.28]], "torch": [[0.5, 0.5, 1.05], [0.5, 0.5, 1.12]],
       "shadow": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.06]], "part": [[0.5, 0.5, 2.6], [0.5, 0.5, 2.8]]}
_DF = [[0.5, 0.5, 1.0], [0.5, 0.5, 1.08]]


def _camq(k):
    return CAMQ.get(k, _DQ[VK[k]["style"]])


def _camf(k):
    return CAMF.get(k, _DF)


TM_V = [S1_GAP, CD_GAP, COUNT_V, REV_LEAD]
TM_Q = [S1_GAP, CD_GAP, COUNT_Q, REV_LEAD]
# small round photos and grid tiles: a bright daylight photo of the train instead of the dusk clip frame
TILE = {"train": ["p_train", [0.24, 0.62, 2.1]]} if os.path.exists(os.path.join(_ASSET_DIR, "p_train.jpg")) else {}
_tile = lambda k: TILE.get(k, [HERO[k], _camf(k)[0]])

SCENES = {
    "hook": {"chapter": "Intro", "brand": False, "clip": CLIPS["hook"], "at": HOOK_AT, "d": _dur("hook"), "env": _env("hook")},
    "title": {"brand": False, "all": [_tile(k) for k in ORDER]},
    "safety": {"brand": False},
    "game": {"brand": False, "chapter": "Awaaz pehchano (sound game)"},
    "quiz": {"brand": False, "chapter": "Pehchano quiz"},
    "yaad": {"brand": False, "chapter": "Yaad rakho (all 16)",
             "all": [_tile(v["key"]) + [v["name"][0], v["name"][1], v["name"][2], ROUND_COL[v["round"]], w]
                     for v, w in zip(VEHICLES, ["cycle", "motorcycle", "car", "auto", "bus", "truck", "tractor", "khudaai",
                                                "ambulance", "damkal", "police", "railgaadi", "naav", "paani", "hawaai",
                                                "helicopter"])]},
    "end": {"brand": False, "chapter": "Shabaash! Bye bye", "tiles": [_tile(k) for k in ("bus", "train", "fire", "heli",
                                                                                          "auto", "tractor", "plane", "boat")]},
}
_CH = {"ch1": (1, "Sadak ki gaadiyan 1 (cycle se auto tak)", ("सड़क की गाड़ियां", "Sadak ki gaadiyan")),
       "ch3": (2, "Madad wali gaadiyan", ("मदद वाली गाड़ियां", "Madad wali gaadiyan")),
       "ch4": (3, "Patri, paani aur aasmaan", ("पटरी, पानी, आसमान", "Patri · Paani · Aasmaan"))}
for _s, (_r, _chap, _title) in _CH.items():
    SCENES[_s] = {"brand": False, "chapter": _chap, "round": _r, "col": ROUND_COL[_r], "title": list(_title),
                  "tiles": [_tile(v["key"]) for v in VEHICLES if v["round"] == _r]}
for _n, _v in enumerate(VEHICLES, 1):
    _k = _v["key"]
    SCENES[_k] = {"brand": False, "n": _n, "key": _k, "round": _v["round"], "col": ROUND_COL[_v["round"]],
                  "style": _v["style"], "name": list(_v["name"]), "tag": list(_v["tag"]), "hero": HERO[_k],
                  "clip": CLIPS.get(_k), "cq": CQ.get(_k), "camc": CAMC.get(_k, [0.5, 0.5, 1.0]),
                  "camq": _camq(_k), "camf": _camf(_k), "snd": _has(_k) or not os.path.isdir(SND_DIR),
                  "d": _dur(_k), "env": _env(_k), "tm": TM_V}
SCENES["bus"]["chapter"] = "Sadak ki gaadiyan 2 (bus se khudaai machine tak)"
SCENES["cycle"]["cut"] = "hard"
GAME_HERO = {"tractor": "p_tractor2"}      # the game shows another photo of the vehicle
GAME_CAMF = {"tractor": [[0.76, 0.70, 2.0], [0.76, 0.70, 2.15]]}
for _n, (_g, _k, _a, _b) in enumerate(GAME, 1):
    SCENES[_g] = {"brand": False, "n": _n, "veh": _k, "hero": GAME_HERO.get(_k, HERO[_k]), "camf": GAME_CAMF.get(_k, _camf(_k)),
                  "name": list(VK[_k]["name"]), "col": ROUND_COL[VK[_k]["round"]], "d": _dur(_k), "env": _env(_k), "tm": TM_Q}
# quiz pictures: a part close-up photo (zooms out at the answer, or changes to "after"), or the vehicle after a sound
QPHOTO = {"q1": ("p_auto", [[0.74, 0.62, 3.0], [0.74, 0.62, 3.2]], [[0.47, 0.55, 1.1], [0.47, 0.55, 1.18]]),
          "q2": ("p_train", None, [[0.30, 0.58, 1.5], [0.30, 0.58, 1.62]]) if _PTRAIN else
                ("vtrain_040", None, [[0.5, 0.5, 1.0], [0.5, 0.5, 1.1]]),
          "q3": ("qz_fire", [[0.42, 0.68, 3.0], [0.42, 0.68, 3.2]], [[0.40, 0.6, 1.5], [0.40, 0.6, 1.6]]),
          "q4": ("vplane_090", None, [[0.5, 0.5, 1.0], [0.5, 0.5, 1.1]]),
          "q5": ("qz_cycle", [[0.5, 0.5, 1.2], [0.5, 0.5, 1.3]], [[0.5, 0.5, 1.0], [0.5, 0.5, 1.08]])}
QAFTER = {"q5": "p_cycle"}
for _n, (_q, _k, _kind, _a, _b) in enumerate(QUIZ, 1):
    _ph, _cq, _cf = QPHOTO[_q]
    SCENES[_q] = {"brand": False, "qn": _n, "veh": _k, "kind": _kind, "photo": _ph, "camq": _cq, "camf": _cf,
                  "after": QAFTER.get(_q), "camfa": _camf(_k), "name": list(VK[_k]["name"]),
                  "col": ROUND_COL[VK[_k]["round"]], "d": _dur(_k), "env": _env(_k), "tm": TM_Q}

# photos (Wikimedia Commons; licences checked with the Commons API): the files live in assets/vehicles/ (not in git).
# Only public domain, CC0 and CC BY. Credits: episodes/vehicles_credits.txt.
# ASSETS-BEGIN
ASSETS = {
    'p_cycle': ('File:Bicycle in Sri Lanka 2023-11-08.jpg', 'CC BY 4.0', 'Muunaa-Selva'),
    'c_cycle': ('File:Shadow of bicycle frame.jpg', 'CC0', 'NonNerd'),
    'qz_cycle': ('File:Close up seven speed gear.jpg', 'CC0', 'NonNerd'),
    'p_moto': ('File:Royal Enfield bike.jpg', 'CC0', 'Adbh266'),
    'p_car': ('File:Mumbai, India, Mumbai taxi (taxicab) on the road.jpg', 'CC BY 4.0', 'Vyacheslav Argenberg'),
    'p_auto': ('File:Tuk-tuk in India (1).jpg', 'CC BY 2.0', 'Government of Thailand'),
    'p_bus': ('File:35 Seater Deluxe Bus - HPTDC - Solan 2014-05-09 2126.JPG', 'CC BY 3.0', 'Biswarup Ganguly'),
    'p_train': ('File:22691 WAP7 130418.jpg', 'CC BY 3.0', 'Nikhil B'),
    'p_truck': ('File:Horn please (5104797513).jpg', 'CC BY 2.0', 'krebsmaus07'),
    'p_tractor2': ('File:Tractor Trouble (50935034746).jpg', 'CC BY 2.0', 'Mike Prince'),
    'p_exca': ('File:Sonnapura (50935030051).jpg', 'CC BY 2.0', 'Mike Prince'),
    'p_amb': ('File:Ambulance - Force Motors - Traveller - Kolkata 2015-02-06 5789.JPG', 'CC BY 3.0', 'Biswarup Ganguly'),
    'p_fire': ('File:Kerala Fire & Recue Service Vehicle.jpg', 'CC BY 3.0', 'Vaikoovery'),
    'qz_fire': ('File:Fire and rescue Kerala Fire Service.jpg', 'CC0', 'Mailamal'),
    'p_police': ('File:Gcp patrol car.jpg', 'Public domain', 'Mac.abdul at English Wikipedia'),
    'p_boat': ('File:Boat Varansi 4.jpg', 'CC BY 4.0', 'Philip Nalangan'),
    'p_ship': ('File:Container ship exiting Mombasa port.jpg', 'CC BY 4.0', 'Ian Kiptoo'),
    'c_plane': ('File:Into the twilight! (7557701674).jpg', 'CC BY 2.0', 'Rajarshi MITRA'),
    'p_heli': ('File:Helicopter at kochine airport.jpg', 'CC0', 'रोहित साव27'),
}
# ASSETS-END
CLIP_CREDITS = []
SOUND_CREDITS = []


# ---------------------------------------------------------------- music: an original bed (not the engine's)
SR_M = 44100
_CACHE = {}


def _hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def _marimba(f, dur=0.7):
    """a wooden bar: the fundamental and the bar's high 4th partial that dies fast, a soft mallet tap"""
    key = ("m", round(f, 2))
    if key not in _CACHE:
        t = np.arange(int(dur * SR_M)) / SR_M
        x = (np.sin(2 * np.pi * f * t) * np.exp(-t / 0.26) + 0.35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t / 0.04)
             + 0.1 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t / 0.012))
        _CACHE[key] = x * np.minimum(1, t / 0.002)
    return _CACHE[key]


def _organ(f, dur):
    """a soft rounded pad note (three sine partials, slow attack) for the chords"""
    t = np.arange(int(dur * SR_M)) / SR_M
    x = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t) + 0.12 * np.sin(6 * np.pi * f * t)
    return x * np.minimum(1, t / 0.12) * np.minimum(1, (dur - t) / 0.25).clip(0, 1)


def _game_times(tl):
    """(scene, sound clip, start, reveal or None, count) for every real sound in the video"""
    out = []
    L, sc = tl["lines"], tl["scenes"]
    if "hook" in sc:
        out.append(("hook", "hook", HOOK_AT, None, 0))
    for s in tl["order"]:
        if s in VK or s in dict((g[0], 1) for g in GAME) or s in dict((q[0], 1) for q in QUIZ):
            i = sc[s]["line"]
            a, b = L[i], L[i + 1]
            rev = b["s"] - REV_LEAD
            if s in VK:
                clip, cnt = s, COUNT_V
            elif s.startswith("g"):
                clip, cnt = SCENES[s]["veh"], COUNT_Q
            else:
                clip, cnt = SCENES[s]["veh"], COUNT_Q
                if SCENES[s]["kind"] != "sound":
                    clip = None
            out.append((s, clip, a["e"] + S1_GAP, rev, cnt))
    return out


def music_for(total, tl, hits=()):
    """Cheerful original bed in F major at 112 bpm: a marimba tune made from the pentatonic scale with a seeded random
    walk (no known melody), soft pad chords (F Dm Bb C), a bouncy bass, and a gentle "chug-a chug-a" shaker like wheels
    on a road. Each chapter gets its own tune (a new seed). It dips low under every real vehicle sound."""
    if tl.get("slug") not in (None, SLUG):
        return _ENGINE_MUSIC(total, tl, hits)
    import music as M
    SR, beat = SR_M, 60 / 112
    bar = 4 * beat
    n = int((total + 3) * SR)
    out = np.zeros((n, 2))
    chords = [(41, [65, 69, 72]), (38, [65, 69, 74]), (46, [65, 70, 74]), (48, [64, 67, 72])]      # F Dm Bb C
    penta = [72, 74, 77, 79, 81, 84, 86, 89]                                                    # C D F G A (F major penta)
    starts = [c["t0"] for c in tl.get("chapters", [{"t0": 0.0}])]
    nbars = int(total / bar) + 2
    tune = {}
    for b in range(nbars):
        t0 = b * bar
        sec = max([k for k, s in enumerate(starts) if s <= t0 + 0.01] or [0])
        root, notes = chords[b % 4]
        fin = min(1.0, (b + 1) / 2)
        for m in notes:                                                     # the pad, one bar long
            M.put(out, _organ(_hz(m), bar * 0.98) * 0.012 * fin, t0, pan=-0.2 + 0.2 * notes.index(m))
        for k in range(4):
            tb = t0 + k * beat
            if tb > total:
                break
            # bass: root on 1, fifth on the "and" of 2, octave on 3
            for off, mm in ((0, root), (1.5 * beat, root + 7), (2 * beat, root + 12)):
                if k == 0:
                    tt = np.arange(int(0.32 * SR)) / SR
                    f = _hz(mm)
                    bs = (np.sin(2 * np.pi * f * tt) + 0.2 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt / 0.16) * np.minimum(1, tt / 0.008)
                    M.put(out, bs * 0.13 * fin, tb + off)
            if k in (0, 2):
                M.put(out, M.kick() * 0.08 * fin, tb)
            # the chug: four soft shaker hits a beat, the first one a little louder
            for e in range(4):
                nz = M.band_noise(0.05, 3000, 10000, 300 + (b * 16 + k * 4 + e) % 7)
                env = np.exp(-np.arange(len(nz)) / SR / 0.018)
                M.put(out, nz * env * (0.03 if e == 0 else 0.014) * fin, tb + e * beat / 4, pan=0.3 if e % 2 else -0.3)
        if b >= 2:                                                          # the marimba tune: two-bar phrases
            ph = (sec, (b // 2) % 4)
            if ph not in tune:
                R = np.random.default_rng(2024 + 53 * sec + ph[1])
                i, seq = int(R.integers(2, 5)), []
                for s in range(16):
                    if R.random() < (0.6 if s % 2 == 0 else 0.3):
                        i = int(np.clip(i + R.choice([-2, -1, 1, 2, 0, 1]), 0, len(penta) - 1))
                        seq.append((s, penta[i]))
                tune[ph] = seq
            off = 8 * (b % 2)
            for s, m in tune[ph]:
                if off <= s < off + 8:
                    M.put(out, _marimba(_hz(m)) * 0.05, t0 + (s - off) * beat / 2, pan=0.3 - 0.6 * ((s % 4) / 3))
    for s in starts[1:]:                                   # a little marimba run into each chapter
        for j, m in enumerate([72, 74, 77, 79, 81, 84]):
            M.put(out, _marimba(_hz(m)) * 0.045, s - 0.4 + j * 0.06, pan=-0.5 + 0.2 * j)
    tt = np.arange(n) / SR
    out *= (np.clip(tt / 1.0, 0, 1) * np.clip((total + 0.3 - tt) / 2.5, 0, 1))[:, None]
    out = out[: int(total * SR)]
    # duck low under every real vehicle sound (and the countdown after it)
    g = np.ones(len(out))
    for _s, clip, t, rev, cnt in _game_times(tl):
        if clip is None:
            continue
        a, b2 = t - 0.25, t + _dur(clip) + 0.3
        i0, i1 = int(max(0, a) * SR), int(min(total, b2) * SR)
        if i1 > i0:
            g[i0:i1] = np.minimum(g[i0:i1], 0.12)
    k = int(0.2 * SR)
    g = np.convolve(np.pad(g, (k, k), mode="edge"), np.ones(k) / k, "same")[k:-k][: len(out)]
    return out * g[:, None]


_ENGINE_MUSIC = _LF.music
_LF.music = music_for       # build.py imports longform after this episode: it gets this bed


# ---------------------------------------------------------------- sound effects: the real sounds, countdowns, reveals
def sfx(put, tl, kw, M):
    sc, L = tl["scenes"], tl["lines"]
    note = lambda m, g=0.07, t=0.0, pan=0.0: put(_marimba(_hz(m)) * g, t, pan=pan)
    for scene, clip, t, rev, cnt in _game_times(tl):
        a = _load(clip) if clip else None
        if a is not None:
            put(a, t)
        if rev is not None:
            for k in range(3):
                put(M.click(0.28 if k == 0 else 0.22), rev - cnt + k * cnt / 3, pan=0.25 * (-1) ** k)
            put(M.ding(0.13), rev)
            put(M.pop(0.14), rev + 0.5, pan=0.4)                 # the sign lands
    for s in tl["order"]:
        t0 = sc[s]["t0"]
        if s in VK:
            put(M.pop(0.11), t0 + 0.3, pan=0.3)
            fa = L[sc[s]["line"] + 2]["s"]
            put(M.pop(0.12), fa - 0.1, pan=0.4)                  # the fact chip
        elif s in ("ch1", "ch3", "ch4"):
            put(M.pop(0.15), t0 + 0.55)
            for i in range(len(SCENES[s]["tiles"])):
                put(M.pop(0.09), t0 + 0.7 + i * 0.12, pan=-0.5 + 0.25 * i)
        elif s == "title":
            for i in range(6):
                note([72, 74, 77, 79, 81, 84][i], 0.05, t0 + 0.3 + i * 0.08, pan=-0.5 + 0.2 * i)
        elif s == "quiz":
            for i in range(5):
                put(M.pop(0.1), t0 + 0.6 + i * 0.13, pan=-0.4 + 0.2 * i)
        elif s == "safety":
            put(M.pop(0.14), t0 + 0.2)
        elif s == "yaad":
            for w in [r[6] for r in SCENES["yaad"]["all"]]:
                put(M.pop(0.08), kw(tl, "yaad", w) - 0.1, pan=0.2)
        elif s == "end":
            put(M.pop(0.15), kw(tl, "end", "like") - 0.2)
            put(M.click(0.4), kw(tl, "end", "like") + 0.55)
            put(M.pop(0.15), kw(tl, "end", "subscribe") - 0.25)
            put(M.click(0.4), kw(tl, "end", "subscribe") + 0.45)


# ---------------------------------------------------------------- rebuild the clips: python3 -m episodes.vehicles
VOICE_LUFS = -14.7      # the F5 narrator lines measure about -14.7 LUFS (ebur128)
RAW_DIR = os.path.join(SND_DIR, "raw")


def fetch_sounds():
    """cut every clip from the raw recordings in assets/vehicles/sounds/raw (downloaded from the pages in SOURCES)"""
    for clip, (sid, start, end, db) in SOUNDS.items():
        if sid not in SOURCES:
            print(f"{clip:10s} -- no real sound ({sid})")
            continue
        src = os.path.join(RAW_DIR, SOURCES[sid][0])
        if not os.path.exists(src):
            print(f"{clip:10s} -- missing {src}")
            continue
        pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-ss", f"{start:.3f}", "-to", f"{end:.3f}",
                              "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
        a = np.frombuffer(pcm, np.int16).astype(np.float64) / 32768
        a = _clean(a, db)
        with wave.open(os.path.join(SND_DIR, clip + ".wav"), "wb") as f:
            f.setnchannels(1)
            f.setsampwidth(2)
            f.setframerate(SR)
            f.writeframes((a * 32767).astype(np.int16).tobytes())
        print(f"{clip:10s} {len(a) / SR:5.2f}s  from {sid} ({SOURCES[sid][2]}, {SOURCES[sid][3]})")


def _clean(a, db=0.0):
    """high-pass, gentle fades, loudness below the voice level (+db), a soft limit"""
    import pyloudnorm
    from scipy.signal import butter, sosfilt
    a = sosfilt(butter(2, 70, "highpass", fs=SR, output="sos"), a)
    n_in, n_out = int(0.06 * SR), int(0.35 * SR)
    a[:n_in] *= np.linspace(0, 1, n_in) ** 1.5
    a[-n_out:] *= np.linspace(1, 0, n_out) ** 1.5
    lufs = pyloudnorm.Meter(SR, block_size=0.2).integrated_loudness(a)
    a = a * 10 ** ((VOICE_LUFS - 1.5 + db - lufs) / 20)
    lim = 0.79
    over = np.abs(a) > lim * 0.8
    a[over] = np.sign(a[over]) * (lim * 0.8 + (lim * 0.2) * np.tanh((np.abs(a[over]) - lim * 0.8) / (lim * 0.2)))
    return a


if __name__ == "__main__":
    fetch_sounds()
