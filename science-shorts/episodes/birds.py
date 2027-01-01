"""Long video (16:9): "Pakshiyon ke naam aur awaaz" — fifteen bird names and their real calls in Hindi and English for
toddlers and LKG kids (2-6) and their parents. Made for kids. Realistic look: real Wikimedia Commons photos and short
real clips with gentle camera moves, over a soft dawn-garden background (pale sky, sunlight bokeh, a leafy branch along
the top, grass along the bottom); the name comes on a field-guide card that slides up with a feather mark. No cartoons,
no drawn faces, no caged or hurt birds, no birds catching or eating prey.

FORMAT = "long" (1920x1080, 30 fps), built like episodes/vehicles.py; every scene is drawn by hand in episodes/birds.js.
Devanagari text uses Baloo 2 ExtraBold (SIL OFL 1.1), loaded by the .js from assets/hindi_swar/fonts/.

Flow:
  Hook: a real peacock opening its feathers, a real peacock call, and the quiz promise.
  Title, then three rounds; every bird (about 14 s):
    "Suno!" and a real 2-3 s recording over a hidden picture (blur, a binocular view of one part, a sunset silhouette,
    a curtain of leaves, or moonlight for the owl; never the same twice in a row) with a big "?", a short ring
    countdown, the reveal (the picture sharpens or a real clip plays; the name on a field-guide card in Devanagari,
    Roman and English), one true fact.
  Ghar ke aas paas (5), Gaon aur khet (5), the "Awaaz pehchano" game (three sounds already heard, no picture, a 3 s
  countdown), Jungle aur paani (5), Pehchano quiz (five: part close-ups or sounds), Yaad rakho (all fifteen),
  a kind-to-birds line (a bowl of water on the roof in summer), end card (LIKE tap, SUBSCRIBE).
Sounds: real recordings only (Wikimedia Commons audio and video soundtracks, US Fish and Wildlife Service), cut short,
faded and normalised below the voice (fetch_sounds below). A bird with no free recording gets a "Dekho!" beat and no
sound. Music: an original numpy bed made here (music_for), no known tune.
"""
import hashlib
import os
import subprocess
import wave

import numpy as np

import longform as _LF          # the episode replaces the engine's music bed with its own (see music_for below)

TITLE = "Pakshiyon ke naam aur awaaz: birds in Hindi and English"
OUT_NAME = "pakshiyon_ke_naam_aur_awaaz_birds_name_sounds_hindi_english.mp4"
SLUG = "birds"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # no bell anywhere, no "comment karo"

_HERE = os.path.dirname(os.path.abspath(__file__))
_ROOT = os.path.dirname(_HERE)
_ASSET_DIR = os.path.join(_ROOT, "assets", SLUG)
SND_DIR = os.path.join(_ROOT, "assets", SLUG, "sounds")
RAW_DIR = os.path.join(SND_DIR, "raw")
SR = 44100

# ---------------------------------------------------------------- the real sounds
# clip -> (source id, start s, end s, gain dB vs the voice level); the cut is faded and normalised by fetch_sounds
SOUNDS = {
    "hook": ("peafowl", 1.85, 3.10, -1.0),        # one loud call
    "crow": ("crowvid", 26.35, 29.25, -2.0),      # five caws
    "pigeon": ("pigeonvid", 0.0, 2.6, -2.0),      # coos (only if the video soundtrack is in)
    "sparrow": ("sparrow", 0.90, 3.60, -3.0),     # chirps
    "myna": ("mynavid", 0.30, 2.90, -3.0),        # harsh chatter
    "parrot": ("parakeet", 25.0, 27.6, -3.0),     # screeches
    "rooster": ("rooster", 2.75, 5.45, -3.0),     # one crow
    "duck": ("quack", 0.0, 2.75, -3.0),           # quacks
    "peacock": ("peafowl", 12.5, 15.6, -2.0),     # two calls
    "koel": ("koelsrc", 0.0, 2.6, -2.0),
    "egret": ("egret", 0.20, 2.90, -2.0),         # four croaks
    "owl": ("spowl", 1.80, 4.55, -2.0),           # hoo-hoo ... hoo (spotted owl, a cousin of the tawny owl in the photo)
    "wood": ("tapping", 8.40, 11.10, 0.0, 300),   # knocks (a 300 Hz high-pass takes out the hum)
    "kf": ("kfvid", 4.30, 6.70, -2.0),            # two high whistles
}
# source id -> (file in assets/birds/sounds/raw, title, author, licence, page)
_C = "https://commons.wikimedia.org/wiki/"
SOURCES = {
    "peafowl": ("peafowl.ogg", "File:Indian Peafowl.ogg", "Gypsypkd", "Public domain", _C + "File:Indian_Peafowl.ogg"),
    "sparrow": ("sparrow.ogg", "File:Passer domesticus.ogg", "Oona Räisänen (Mysid)", "Public domain",
                _C + "File:Passer_domesticus.ogg"),
    "parakeet": ("parakeet.ogg", "File:Halsbandsittich.ogg", "ChocoBoy (own work)",
                 "CC0", _C + "File:Halsbandsittich.ogg"),
    "rooster": ("rooster.ogg", "File:Medium rooster crowing.ogg", "alys", "Public domain",
                _C + "File:Medium_rooster_crowing.ogg"),
    "egret": ("egret.ogg", "File:Great Egret (Ardea alba alba) call.ogg", "Stanislas Wroza", "CC BY 4.0",
              _C + "File:Great_Egret_(Ardea_alba_alba)_call.ogg"),
    "quack": ("quack.ogg", "File:Ducks snatching.ogg", "Bert76", "CC0", _C + "File:Ducks_snatching.ogg"),
    "spowl": ("spowl.mp3", "Spotted owl, Yosemite National Park (NPS Sound Gallery, nri-SpottedOwlYOSE.mp3)",
              "U.S. National Park Service", "Public domain", "https://www.nps.gov/subjects/sound/sounds-spotted-owl.htm"),
    "tapping": ("tapping.ogg", "File:Woodpecker tapping.ogg", "U.S. Fish and Wildlife Service", "Public domain",
                _C + "File:Woodpecker_tapping.ogg"),
}
# optional sources: each is used only when its raw file is in sounds/raw (see the notes in birds_credits.txt)
OPTIONAL = {
    "crowvid": ("crowvid.wav", "File:Jungle crow (Corvus macrorhynchos) calling.webm (soundtrack)", "The Nature Box",
                "CC BY 4.0", _C + "File:Jungle_crow_(Corvus_macrorhynchos)_calling.webm"),
    "pigeonvid": ("pigeonvid.wav", "File:Columba livia forma domestica - courtship dance2.ogv (soundtrack)", "Bisco",
                  "Public domain", _C + "File:Columba_livia_forma_domestica_-_courtship_dance2.ogv"),
    "mynavid": ("mynavid.wav", "File:Common mynas (Acridotheres tristis) fighting.webm (soundtrack)", "gailhampshire",
                "CC BY 2.0", _C + "File:Common_mynas_(Acridotheres_tristis)_fighting.webm"),
    "koelsrc": ("koelsrc.wav", "File:Koel at bird bath.webm (soundtrack)", "Ganesh Subramaniam", "CC BY 2.0",
                _C + "File:Koel_at_bird_bath.webm"),
    "kfvid": ("kfvid.wav", "File:Common kingfisher (Alcedo atthis) in Slovakia.webm (soundtrack)", "Lubo Ondrasko",
              "CC BY 3.0", _C + "File:Common_kingfisher_(Alcedo_atthis)_in_Slovakia.webm"),
}
for _k, _v in OPTIONAL.items():
    if os.path.exists(os.path.join(RAW_DIR, _v[0])):
        SOURCES[_k] = _v
# the cut times of the optional sources, measured once their files were in (sounds.json overrides SOUNDS)
_SJ = os.path.join(_ASSET_DIR, "sounds.json")
if os.path.exists(_SJ):
    import json as _json
    for _k, _v in _json.load(open(_SJ)).items():
        SOUNDS[_k] = tuple(_v)
SND_OK = {c for c, v in SOUNDS.items() if v[0] in SOURCES}
_DONE = os.path.isdir(SND_DIR) and any(f.endswith(".wav") for f in os.listdir(SND_DIR))
if _DONE:                                  # once the clips are cut, a clip counts only if its .wav exists
    SND_OK = {c for c in SND_OK if os.path.exists(os.path.join(SND_DIR, c + ".wav"))}

# ---------------------------------------------------------------- the fifteen birds
# key, round, (Devanagari, Roman, English), curiosity style, fact tag (Roman, English), cue line (with a sound),
# "dekho" cue (no sound), reveal line, fact line: (caption, voice)
BIRDS = [
    {"key": "crow", "round": 1, "name": ("कौआ", "Kauwa", "Crow"), "style": "blur",
     "tag": ("Jhund mein rehte", "Live in flocks"),
     "cue": ("Suno! Ye kaun bol raha hai?", "सुनो! ये कौन बोल रहा है?"),
     "see": ("Dekho! Ye kaala pakshi kaun hai?", "देखो! ये काला पक्षी कौन है?"),
     "rev": ("Bilkul sahi, ye hai kauwa! Crow!", "बिल्कुल सही, ये है कौआ! क्रो!"),
     "fact": ("Kauwe aksar jhund mein, saath saath rehte hain!", "कौवे अक्सर झुंड में, साथ साथ रहते हैं!")},
    {"key": "pigeon", "round": 1, "name": ("कबूतर", "Kabootar", "Pigeon"), "style": "bino",
     "tag": ("Ghar ka raasta", "Finds its way home"),
     "cue": ("Suno! Ye gutar goo kaun kar raha hai?", "सुनो! ये गुटर गूं कौन कर रहा है?"),
     "see": ("Dekho! Ye kaun sa pakshi hai?", "देखो! ये कौन सा पक्षी है?"),
     "rev": ("Arre waah, ye hai kabootar! Pigeon!", "अरे वाह, ये है कबूतर! पिजन!"),
     "fact": ("Kabootar door jaakar bhi, apne ghar ka raasta dhoondh leta hai!",
              "कबूतर दूर जाकर भी, अपने घर का रास्ता ढूंढ लेता है!")},
    {"key": "sparrow", "round": 1, "name": ("गौरैया", "Gauraiya", "Sparrow"), "style": "leaves",
     "tag": ("Ghar ke paas ghonsla", "Nests near homes"),
     "cue": ("Suno! Ye chee chee kaun kar raha hai?", "सुनो! ये ची ची कौन कर रहा है?"),
     "see": ("Dekho! Ye chhota sa pakshi kaun hai?", "देखो! ये छोटा सा पक्षी कौन है?"),
     "rev": ("Shabaash, ye hai gauraiya! Sparrow!", "शाबाश, ये है गौरैया! स्पैरो!"),
     "fact": ("Gauraiya hamare gharon ke paas, ghonsla banaati hai!", "गौरैया हमारे घरों के पास, घोंसला बनाती है!")},
    {"key": "myna", "round": 1, "name": ("मैना", "Maina", "Myna"), "style": "shadow",
     "tag": ("Peeli chonch", "Yellow beak"),
     "cue": ("Suno! Ye kiski awaaz hai?", "सुनो! ये किसकी आवाज है?"),
     "see": ("Dekho! Ye bhoora pakshi kaun hai?", "देखो! ये भूरा पक्षी कौन है?"),
     "rev": ("Sahi pehchaana, ye hai maina! Myna!", "सही पहचाना, ये है मैना! माइना!"),
     "fact": ("Maina ki chonch aur pair, peele rang ke hote hain!", "मैना की चोंच और पैर, पीले रंग के होते हैं!")},
    {"key": "parrot", "round": 1, "name": ("तोता", "Tota", "Parrot"), "style": "blur",
     "tag": ("Nakal karta", "Copies our words"),
     "cue": ("Suno! Ye kaun sa pakshi hai?", "सुनो! ये कौन सा पक्षी है?"),
     "see": ("Dekho! Ye hara pakshi kaun hai?", "देखो! ये हरा पक्षी कौन है?"),
     "rev": ("Bilkul sahi, ye hai hara tota! Parrot!", "बिल्कुल सही, ये है हरा तोता! पैरट!"),
     "fact": ("Tota hamari baaton ki, nakal kar sakta hai!", "तोता हमारी बातों की, नकल कर सकता है!")},
    {"key": "rooster", "round": 2, "name": ("मुर्गा", "Murga", "Rooster"), "style": "shadow",
     "tag": ("Laal kalgi", "Red comb"),
     "cue": ("Suno! Ye kaun gaa raha hai?", "सुनो! ये कौन गा रहा है?"),
     "see": ("Dekho! Ye kaun hai?", "देखो! ये कौन है?"),
     "rev": ("Ekdam sahi, ye hai murga! Rooster!", "एकदम सही, ये है मुर्गा! रूस्टर!"),
     "fact": ("Murge ke sir par, laal kalgi hoti hai!", "मुर्गे के सिर पर, लाल कलगी होती है!")},
    {"key": "duck", "round": 2, "name": ("बत्तख", "Battakh", "Duck"), "style": "bino",
     "tag": ("Paani mein tairti", "Swims with its feet"),
     "cue": ("Suno! Paani mein kaun bol raha hai?", "सुनो! पानी में कौन बोल रहा है?"),
     "see": ("Dekho! Paani mein ye kaun hai?", "देखो! पानी में ये कौन है?"),
     "rev": ("Arre waah, ye hai battakh! Duck!", "अरे वाह, ये है बत्तख! डक!"),
     "fact": ("Battakh apne chappu jaise pairon se, paani mein tairti hai!",
              "बत्तख अपने चप्पू जैसे पैरों से, पानी में तैरती है!")},
    {"key": "peacock", "round": 2, "name": ("मोर", "Mor", "Peacock"), "style": "leaves",
     "tag": ("Pankh pankhe jaise", "Fans out its feathers"),
     "cue": ("Suno! Ye zor ki awaaz kiski hai?", "सुनो! ये जोर की आवाज किसकी है?"),
     "see": ("Dekho! Ye kaun hai?", "देखो! ये कौन है?"),
     "rev": ("Bahut badhiya, ye hai sundar mor! Peacock!", "बहुत बढ़िया, ये है सुंदर मोर! पीकॉक!"),
     "fact": ("Mor naachte samay, apne pankh pankhe jaise khol deta hai!",
              "मोर नाचते समय, अपने पंख पंखे जैसे खोल देता है!")},
    {"key": "koel", "round": 2, "name": ("कोयल", "Koyal", "Koel"), "style": "blur",
     "tag": ("Garmi mein gaati", "Sings in summer"),
     "cue": ("Suno! Ye meethi awaaz kiski hai?", "सुनो! ये मीठी आवाज किसकी है?"),
     "see": ("Dekho! Ye kaala pakshi kaun hai? Iski aankhen laal hain!",
             "देखो! ये काला पक्षी कौन है? इसकी आंखें लाल हैं!"),
     "rev": ("Ye hai, pyaari koyal!", "ये है, प्यारी कोयल!"),
     "fact": ("Koyal garmiyon mein, sabse zyada gaati hai!", "कोयल गर्मियों में, सबसे ज्यादा गाती है!")},
    {"key": "egret", "round": 2, "name": ("बगुला", "Bagula", "Egret"), "style": "bino",
     "tag": ("Safed aur lambi taange", "White, long legs"),
     "cue": ("Suno! Taalaab ke paas kaun hai?", "सुनो! तालाब के पास कौन है?"),
     "see": ("Dekho! Taalaab ke paas kaun hai?", "देखो! तालाब के पास कौन है?"),
     "rev": ("Sahi jawaab, ye hai bagula! Egret!", "सही जवाब, ये है बगुला! इग्रेट!"),
     "fact": ("Bagula safed hota hai, aur uski taange lambi hoti hain!",
              "बगुला सफेद होता है, और उसकी टांगें लंबी होती हैं!")},
    {"key": "owl", "round": 3, "name": ("उल्लू", "Ullu", "Owl"), "style": "night",
     "tag": ("Raat ko jaagta", "Awake at night"),
     "cue": ("Suno! Raat mein ye kaun bol raha hai?", "सुनो! रात में ये कौन बोल रहा है?"),
     "see": ("Dekho! Ped par ye kaun baitha hai?", "देखो! पेड़ पर ये कौन बैठा है?"),
     "rev": ("Sahi pehchaana, ye hai ullu! Owl!", "सही पहचाना, ये है उल्लू! आउल!"),
     "fact": ("Ullu raat ko jaagta hai, aur din mein sota hai!", "उल्लू रात को जागता है, और दिन में सोता है!")},
    {"key": "wood", "round": 3, "name": ("कठफोड़वा", "Kathfodwa", "Woodpecker"), "style": "leaves",
     "tag": ("Chonch se thak thak", "Drums with its beak"),
     "cue": ("Suno! Ped par ye kya awaaz hai?", "सुनो! पेड़ पर ये क्या आवाज है?"),
     "see": ("Dekho! Ped par ye kaun hai?", "देखो! पेड़ पर ये कौन है?"),
     "rev": ("Bilkul sahi, ye hai kathfodwa! Woodpecker!", "बिल्कुल सही, ये है कठफोड़वा! वुडपेकर!"),
     "fact": ("Kathfodwa apni chonch se, ped par thak thak karta hai!", "कठफोड़वा अपनी चोंच से, पेड़ पर ठक ठक करता है!")},
    {"key": "kf", "round": 3, "name": ("किंगफिशर", "Kingfisher", "Kingfisher"), "style": "blur",
     "tag": ("Chamakdaar neela", "Shiny blue"),
     "cue": ("Suno! Nadi ke kinaare kaun hai?", "सुनो! नदी के किनारे कौन है?"),
     "see": ("Dekho! Nadi ke kinaare kaun hai?", "देखो! नदी के किनारे कौन है?"),
     "rev": ("Arre waah, ye hai kingfisher!", "अरे वाह, ये है किंगफिशर!"),
     "fact": ("Kingfisher ke pankh, chamakdaar neele hote hain!", "किंगफिशर के पंख, चमकदार नीले होते हैं!")},
    {"key": "kite", "round": 3, "name": ("चील", "Cheel", "Kite"), "style": "shadow",
     "tag": ("Oonchi udaan", "Soars high"),
     "cue": ("Dekho! Aasmaan mein ye kaun ud raha hai?", "देखो! आसमान में ये कौन उड़ रहा है?"),
     "see": ("Dekho! Aasmaan mein ye kaun ud raha hai?", "देखो! आसमान में ये कौन उड़ रहा है?"),
     "rev": ("Sahi pehchaana, ye hai cheel! Kite!", "सही पहचाना, ये है चील! काइट!"),
     "fact": ("Cheel aasmaan mein, bahut oonchi udti hai!", "चील आसमान में, बहुत ऊंची उड़ती है!")},
    {"key": "ostrich", "round": 3, "name": ("शुतुरमुर्ग", "Shuturmurg", "Ostrich"), "style": "bino",
     "tag": ("Sabse bada pakshi", "Biggest bird"),
     "cue": ("Dekho! Ye lambi gardan wala, kaun hai?", "देखो! ये लंबी गर्दन वाला, कौन है?"),
     "see": ("Dekho! Ye lambi gardan wala, kaun hai?", "देखो! ये लंबी गर्दन वाला, कौन है?"),
     "rev": ("Ye hai, shuturmurg! Ostrich!", "ये है, शुतुरमुर्ग! ऑस्ट्रिच!"),
     "fact": ("Shuturmurg sabse bada pakshi hai! Ye ud nahi sakta, par bahut tez daudta hai!",
              "शुतुरमुर्ग सबसे बड़ा पक्षी है! ये उड़ नहीं सकता, पर बहुत तेज दौड़ता है!")},
]
BK = {b["key"]: b for b in BIRDS}
ORDER = [b["key"] for b in BIRDS]
for _b in BIRDS:
    _b["snd"] = _b["key"] in SND_OK
ROUND_COL = {1: "#F0643C", 2: "#2F9E52", 3: "#0E7C8C"}      # coral, leaf green, river teal

# the "Awaaz pehchano" game (sounds already heard in rounds one and two, no picture): scene, bird, ask, answer
GAME = [
    ("g1", "crow", ("Pehli awaaz! Ye kaun sa pakshi hai?", "पहली आवाज! ये कौन सा पक्षी है?"),
     ("Sahi jawaab! Ye tha kauwa!", "सही जवाब! ये था कौआ!")),
    ("g2", "rooster", ("Doosri awaaz! Ye kaun sa pakshi hai?", "दूसरी आवाज! ये कौन सा पक्षी है?"),
     ("Bilkul sahi, ye tha murga!", "बिल्कुल सही, ये था मुर्गा!")),
    ("g3", "peacock", ("Teesri awaaz! Ye kaun sa pakshi hai?", "तीसरी आवाज! ये कौन सा पक्षी है?"),
     ("Bahut badhiya, ye tha mor!", "बहुत बढ़िया, ये था मोर!")),
]
GAME = [g for g in GAME if g[1] in SND_OK] if _DONE else GAME
# Pehchano quiz: scene, bird, kind (part close-up of a photo, or the sound), ask, answer
QUIZ = [
    ("q1", "peacock", "part", ("Sawaal number ek! Ye kaun sa pakshi hai?", "सवाल नंबर एक! ये कौन सा पक्षी है?"),
     ("Sahi jawaab, ye hai mor!", "सही जवाब, ये है मोर!")),
    ("q2", "owl", "sound", ("Sawaal number do! Suno, ye kaun sa pakshi hai?", "सवाल नंबर दो! सुनो, ये कौन सा पक्षी है?"),
     ("Bilkul sahi, ullu!", "बिल्कुल सही, उल्लू!")),
    ("q3", "parrot", "part", ("Sawaal number teen! Ye kaun sa pakshi hai?", "सवाल नंबर तीन! ये कौन सा पक्षी है?"),
     ("Ekdam sahi, ye hai tota!", "एकदम सही, ये है तोता!")),
    ("q4", "wood", "sound", ("Sawaal number chaar! Suno, ye kaun sa pakshi hai?", "सवाल नंबर चार! सुनो, ये कौन सा पक्षी है?"),
     ("Sahi pehchaana, kathfodwa!", "सही पहचाना, कठफोड़वा!")),
    ("q5", "kf", "part", ("Aakhri sawaal! Ye kaun sa pakshi hai?", "आखिरी सवाल! ये कौन सा पक्षी है?"),
     ("Bahut badhiya, kingfisher!", "बहुत बढ़िया, किंगफिशर!")),
]


def _dur(clip, default=2.6):
    p = os.path.join(SND_DIR, clip + ".wav")
    if os.path.exists(p):
        with wave.open(p) as f:
            return f.getnframes() / f.getframerate()
    if clip in SOUNDS and SOUNDS[clip][0] in SOURCES:
        return SOUNDS[clip][2] - SOUNDS[clip][1]
    return default


def _has(clip):
    return clip in SND_OK


def _load(clip):
    p = os.path.join(SND_DIR, clip + ".wav")
    if not os.path.exists(p):
        return None
    with wave.open(p) as f:
        return np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(np.float64) / 32768


def _env(clip, fps=30):
    """loudness envelope (0..1) of a clip at the video frame rate, for the sound ripples"""
    a = _load(clip)
    if a is None:
        return [0.35] * int(_dur(clip) * fps)
    hop = SR // fps
    n = len(a) // hop
    r = np.sqrt((a[: n * hop].reshape(n, hop) ** 2).mean(1))
    return [round(float(x), 2) for x in np.clip(r / max(1e-6, r.max()), 0, 1)]


# ---------------------------------------------------------------- timing (seconds)
S1_GAP, CD_GAP, REV_LEAD = 0.2, 0.25, 0.15
COUNT_V, COUNT_Q = 2.1, 3.0          # birds: a short 3-2-1 (0.7 s a step); game and quiz: 3 s
SEE_T = 1.6                          # a "dekho" beat (no sound): the picture stays hidden this long before the count
GAP, SCENE_GAP, CUT_BEFORE = 0.24, 0.4, 0.5
HOOK_AT = 0.25                       # the peacock's call is heard almost at once
LEAD = HOOK_AT + _dur("hook") + 0.2
TAIL = 3.4

# ---------------------------------------------------------------- the script
LINES = [
    ("hook", "End mein mazedaar quiz hai, dekhte hain tum kitne pakshi pehchaan paate ho!",
     "एंड में मजेदार क्विज है, देखते हैं तुम कितने पक्षी पहचान पाते हो!"),
    ("title", "Chalo seekhte hain, pakshiyon ke naam aur awaaz, Hindi aur English mein!",
     "चलो सीखते हैं, पक्षियों के नाम और आवाज, हिंदी और इंग्लिश में!"),
    ("title", "Awaaz suno, aur pakshi ka naam zor se bolo!", "आवाज सुनो, और पक्षी का नाम जोर से बोलो!"),
]
PAUSE, HOLD = {}, {"hook": 0.3, "title": 0.4}
ROUND_LINE = {1: ("ch1", "Sabse pehle, hamare ghar ke aas paas ke pakshi!", "सबसे पहले, हमारे घर के आस पास के पक्षी!"),
              2: ("ch2", "Ab chalo, gaon aur khet ke pakshiyon se milte hain!", "अब चलो, गांव और खेत के पक्षियों से मिलते हैं!"),
              3: ("ch3", "Ab chalo, jungle aur paani ke pakshi dekhne!", "अब चलो, जंगल और पानी के पक्षी देखने!")}


def _bird_lines(b):
    global LINES
    k = b["key"]
    i = len(LINES)
    LINES += [(k, *(b["cue"] if b["snd"] else b["see"])), (k, *b["rev"]), (k, *b["fact"])]
    PAUSE[i] = (S1_GAP + _dur(k) if b["snd"] else SEE_T) + CD_GAP + COUNT_V + REV_LEAD - GAP
    HOLD[k] = 0.5


for _r in (1, 2, 3):
    if _r == 3:
        LINES.append(("game", "Awaaz pehchano! Ab sirf awaaz suno, photo nahi!", "आवाज पहचानो! अब सिर्फ आवाज सुनो, फोटो नहीं!"))
        HOLD["game"] = 0.3
        for _g, _k, _ask, _ans in GAME:
            _i = len(LINES)
            LINES += [(_g, *_ask), (_g, *_ans)]
            PAUSE[_i] = S1_GAP + _dur(_k) + CD_GAP + COUNT_Q + REV_LEAD - GAP
            HOLD[_g] = 0.6
    LINES.append(ROUND_LINE[_r])
    HOLD[ROUND_LINE[_r][0]] = 0.6
    for _b in BIRDS:
        if _b["round"] == _r:
            _bird_lines(_b)
LINES.append(("quiz", "Quiz time! Dhyaan se dekho aur suno, aur pakshi pehchano!",
              "क्विज टाइम! ध्यान से देखो और सुनो, और पक्षी पहचानो!"))
HOLD["quiz"] = 0.3
if _DONE:                     # a sound question whose bird has no real recording becomes a close-up question
    QUIZ = [q if q[2] != "sound" or q[1] in SND_OK else
            (q[0], q[1], "part", (q[3][0].replace("Suno, ye", "Ye"), q[3][1].replace("सुनो, ये", "ये")), q[4])
            for q in QUIZ]
for _q, _k, _kind, _ask, _ans in QUIZ:
    _i = len(LINES)
    LINES += [(_q, *_ask), (_q, *_ans)]
    PAUSE[_i] = (S1_GAP + _dur(_k) + CD_GAP if _kind == "sound" else 0.25) + COUNT_Q + REV_LEAD - GAP
    HOLD[_q] = 0.9
LINES += [
    ("yaad", "Shabaash! Ab yaad karo, saare pandrah pakshi!", "शाबाश! अब याद करो, सारे पंद्रह पक्षी!"),
    ("yaad", "Ghar ke paas, kauwa, kabootar, gauraiya, maina, tota!", "घर के पास, कौआ, कबूतर, गौरैया, मैना, तोता!"),
    ("yaad", "Murga, battakh, mor, koyal, bagula!", "मुर्गा, बत्तख, मोर, कोयल, बगुला!"),
    ("yaad", "Ullu, kathfodwa, kingfisher, cheel, shuturmurg!", "उल्लू, कठफोड़वा, किंगफिशर, चील, शुतुरमुर्ग!"),
    ("care", "Suno bachchon! Garmi mein chhat par, pakshiyon ke liye ek katori paani rakho!",
     "सुनो बच्चों! गर्मी में छत पर, पक्षियों के लिए एक कटोरी पानी रखो!"),
    ("end", "Bahut badhiya! Tumne pandrah pakshi pehchaan liye!", "बहुत बढ़िया! तुमने पंद्रह पक्षी पहचान लिए!"),
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar padhai ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार पढ़ाई के लिए मस्ती लैब को सब्सक्राइब करो!"),
]
HOLD["yaad"] = 1.0
HOLD["care"] = 1.4

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"suno", "dekho", "awaaz", "kauwa", "crow", "kabootar", "pigeon", "gauraiya", "sparrow", "maina", "myna",
             "tota", "parrot", "murga", "rooster", "battakh", "duck", "mor", "peacock", "koyal", "koel", "bagula",
             "egret", "ullu", "owl", "kathfodwa", "woodpecker", "kingfisher", "cheel", "kite", "shuturmurg", "ostrich",
             "quiz", "shabaash", "sahi", "pandrah", "like", "subscribe", "mazedaar", "pakshi", "pehchano", "paani",
             "katori", "kalgi", "chonch", "pankh"}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"
_IDX = {s: i for i, (s, _, _) in reversed(list(enumerate(LINES)))}      # first line of each scene
END_LINE = len(LINES) - 1                    # the checked take copied from build/hindi_swar (same text, same file name)
F5_SEEDS = {}
F5_SPEEDS = {i: 0.9 for i in range(len(LINES))}
for _j in (1, 2, 3):
    F5_SPEEDS[_IDX["yaad"] + _j] = 0.8       # the fifteen names, in three lists
F5_SPEEDS.pop(END_LINE)
# takes picked from candidate runs (whisper-checked): line -> (seed, speed)
# F5-PICK-BEGIN
F5_PICK = {5: (3, 0.8), 6: (7, 0.85), 8: (3, 0.8), 11: (11, 0.85), 14: (3, 0.8), 17: (3, 0.8), 21: (11, 0.85), 24: (3, 0.8), 27: (11, 0.85), 37: (11, 0.85), 41: (11, 0.85), 44: (5, 0.85), 50: (3, 0.8), 53: (11, 0.85), 60: (11, 0.85), 64: (11, 0.85), 70: (11, 0.75), 72: (11, 0.8)}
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
# hero photo of each bird (assets/birds/p_<key>.jpg); a real clip plays at the reveal for some birds
_A = lambda k: os.path.exists(os.path.join(_ASSET_DIR, k + ".jpg"))
HERO = {b["key"]: f"p_{b['key']}" for b in BIRDS}
CLIPS = {
    "hook": {"key": "vhook", "n": 96, "fps": 12, "loop": False},
}
for _k, _n in (("crow", 72), ("kf", 72), ("ostrich", 72), ("egret", 72)):
    if _A(f"v{_k}_000"):
        _nn = len([f for f in os.listdir(_ASSET_DIR) if f.startswith(f"v{_k}_") and f.endswith(".jpg")])
        CLIPS[_k] = {"key": f"v{_k}", "n": _nn, "fps": 12, "loop": False, "still": 0}
# the videos the clip frames (assets/birds/v<name>_NNN.jpg) were taken from (Wikimedia Commons; for the credits)
VIDEOS = {
    "vhook": ("File:Peacock displaying in Sri Lanka.webm", "CC BY 2.0", "Ankur P"),
    "vcrow": ("File:Jungle crow (Corvus macrorhynchos) calling.webm", "CC BY 4.0", "The Nature Box"),
    "vkf": ("File:Common kingfisher (Alcedo atthis) in Slovakia.webm", "CC BY 3.0", "Lubo Ondrasko"),
}
# the peacock's reveal plays the opening video from where it turns its open fan to us
CLIPS["peacock"] = {"key": "vhook", "n": 96, "fps": 12, "loop": False, "still": 40, "from": 40 / 12}
CQ = {}             # the curiosity picture when it is not the hero itself
# camera moves [[cx, cy, zoom] start, end]; camq = the hidden view, camf = after the reveal
CAMQ = {}
CAMF = {}
_DQ = {"blur": [[0.5, 0.5, 1.12], [0.5, 0.5, 1.24]], "bino": [[0.5, 0.5, 2.4], [0.5, 0.5, 2.6]],
       "shadow": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.06]], "leaves": [[0.5, 0.5, 1.05], [0.5, 0.5, 1.12]],
       "night": [[0.5, 0.5, 1.05], [0.5, 0.5, 1.12]]}
_DF = [[0.5, 0.5, 1.0], [0.5, 0.5, 1.08]]
# the spot the binoculars look at (photo fractions), per bird with the "bino" style
BINO = {}
_CAMS = os.path.join(_ASSET_DIR, "cams.json")       # measured per photo once the photos were chosen
if os.path.exists(_CAMS):
    import json as _json
    _cj = _json.load(open(_CAMS))
    CAMQ.update(_cj.get("camq", {}))
    CAMF.update(_cj.get("camf", {}))
    BINO.update(_cj.get("bino", {}))
    CQ.update(_cj.get("cq", {}))
    HERO.update(_cj.get("hero", {}))
    QCAM = _cj.get("quiz", {})
    TILECAM = _cj.get("tile", {})
    CARE = _cj.get("care")
else:
    QCAM, TILECAM, CARE = {}, {}, None


def _camq(k):
    return CAMQ.get(k, _DQ[BK[k]["style"]])


def _camf(k):
    return CAMF.get(k, _DF)


TM_V = [S1_GAP, CD_GAP, COUNT_V, REV_LEAD]
TM_Q = [S1_GAP, CD_GAP, COUNT_Q, REV_LEAD]
_tile = lambda k: [TILECAM[k][0], TILECAM[k][1]] if k in TILECAM else [HERO[k], _camf(k)[0]]

SCENES = {
    "hook": {"chapter": "Intro", "brand": False, "clip": CLIPS["hook"], "at": HOOK_AT, "d": _dur("hook"), "env": _env("hook")},
    "title": {"brand": False, "all": [_tile(k) for k in ORDER]},
    "game": {"brand": False, "chapter": "Awaaz pehchano (sound game)"},
    "quiz": {"brand": False, "chapter": "Pehchano quiz"},
    "yaad": {"brand": False, "chapter": "Yaad rakho (all 15)",
             "all": [_tile(b["key"]) + [b["name"][0], b["name"][1], b["name"][2], ROUND_COL[b["round"]], w]
                     for b, w in zip(BIRDS, ["kauwa", "kabootar", "gauraiya", "maina", "tota", "murga", "battakh",
                                             "mor", "koyal", "bagula", "ullu", "kathfodwa", "kingfisher", "cheel",
                                             "shuturmurg"])]},
    "care": {"brand": False, "photo": (CARE or ["p_sparrow", [0.5, 0.5, 1.0]])},
    "end": {"brand": False, "chapter": "Shabaash! Bye bye", "tiles": [_tile(k) for k in ("peacock", "parrot", "owl", "kf",
                                                                                         "sparrow", "duck", "rooster", "egret")]},
}
_CH = {"ch1": (1, "Ghar ke aas paas", ("घर के आस पास", "Ghar ke aas paas")),
       "ch2": (2, "Gaon aur khet", ("गांव और खेत", "Gaon aur khet")),
       "ch3": (3, "Jungle aur paani", ("जंगल और पानी", "Jungle aur paani"))}
for _s, (_r, _chap, _title) in _CH.items():
    SCENES[_s] = {"brand": False, "chapter": _chap, "round": _r, "col": ROUND_COL[_r], "title": list(_title),
                  "tiles": [_tile(b["key"]) for b in BIRDS if b["round"] == _r]}
for _n, _b in enumerate(BIRDS, 1):
    _k = _b["key"]
    SCENES[_k] = {"brand": False, "n": _n, "key": _k, "round": _b["round"], "col": ROUND_COL[_b["round"]],
                  "style": _b["style"], "name": list(_b["name"]), "tag": list(_b["tag"]), "hero": HERO[_k],
                  "clip": CLIPS.get(_k), "cq": CQ.get(_k), "bino": BINO.get(_k, [0.5, 0.45]),
                  "camq": _camq(_k), "camf": _camf(_k), "snd": _b["snd"], "see": SEE_T,
                  "d": _dur(_k), "env": _env(_k), "tm": TM_V}
SCENES["crow"]["cut"] = "hard"
for _n, (_g, _k, _a, _b2) in enumerate(GAME, 1):
    SCENES[_g] = {"brand": False, "n": _n, "bird": _k, "hero": HERO[_k], "camf": _camf(_k),
                  "name": list(BK[_k]["name"]), "col": ROUND_COL[BK[_k]["round"]], "d": _dur(_k), "env": _env(_k), "tm": TM_Q}
# quiz pictures: a part close-up photo (zooms out at the answer), or the bird after a sound
for _n, (_q, _k, _kind, _a, _b2) in enumerate(QUIZ, 1):
    _qc = QCAM.get(_q, [HERO[_k], [[0.5, 0.5, 3.0], [0.5, 0.5, 3.2]], _camf(_k)])
    _ph, _cq, _cf = _qc[:3]
    SCENES[_q] = {"brand": False, "qn": _n, "bird": _k, "kind": _kind, "photo": _ph, "camq": _cq, "camf": _cf,
                  "ans": _qc[3] if len(_qc) > 3 else None,          # a second picture of the whole bird for the answer
                  "name": list(BK[_k]["name"]), "col": ROUND_COL[BK[_k]["round"]], "d": _dur(_k), "env": _env(_k),
                  "tm": TM_Q}

# photos (Wikimedia Commons; licences checked with the Commons API): the files live in assets/birds/ (not in git).
# Only public domain, CC0 and CC BY. Credits: episodes/birds_credits.txt.
# ASSETS-BEGIN
ASSETS = {
    'p_pigeon': ('File:Felsentaube (März 2026).jpg', 'CC0', 'Romzig'),
    'p_sparrow': ('File:Haussperling Männchen (Januar 2025) 1a.jpg', 'CC0', 'Romzig'),
    'p_myna': ('File:A Common Myna (49378422251).jpg', 'CC BY 2.0', 'Hari K Patibanda'),
    'p_parrot': ('File:Halsbandsittich (Psittacula krameri) im Garten.jpg', 'CC BY 4.0', 'Stephan Sprinz'),
    'p_rooster': ('File:Rooster in Domein Scheyvaerts (DSC 2569).jpg', 'CC BY 4.0', 'Trougnouf (Benoit Brummer)'),
    'p_duck': ('File:Anas platyrhynchos in Montreal, Canada.jpg', 'CC0', 'Wilfredo Rodríguez (Wilfredor)'),
    'p_peacock': ('File:Pavo Real Venezolano.jpg', 'CC0', 'Wilfredo Rodríguez (Wilfredor)'),
    'q_peacock': ('File:2013-04-17 11-08-25-paon.jpg', 'CC BY 3.0', 'Thomas Bresson'),
    'p_koel': ('File:Koil full clear picture.JPG', 'Public domain', 'Bhaskaranaidu'),
    'p_egret': ('File:Ardea alba, Thrissur, India (23195780843).jpg', 'CC BY 2.0', 'Rison Thumboor from Thrissur, India'),
    'p_owl': ('File:Owl The Nightbird.jpg', 'CC0', 'Lepale'),
    'p_wood': ('File:Flamebacks (51757754327).jpg', 'CC BY 2.0', 'Kandukuru Nagarjun from Bangalore, India'),
    'p_kf': ('File:Common kingfisher on a branch 01.jpg', 'CC BY 2.0', 'Alexis Lours'),
    'q_kf': ('File:Common kingfisher vocalising.jpg', 'CC BY 4.0', 'Alexis Lours'),
    'p_kite': ('File:Black Kite in the sky, Kashmir.jpg', 'CC BY 4.0', 'Koshur'),
    'p_ostrich': ('File:Struthio camelus in Jardim Zoológico de Curitiba.jpg', 'CC0', 'Wilfredo Rodríguez (Wilfredor)'),
    'p_care': ('File:Two sparrows 1.JPG', 'Public domain', 'Bhaskaranaidu'),
}
# ASSETS-END


# ---------------------------------------------------------------- music: an original bed (not the engine's)
SR_M = 44100
_CACHE = {}


def _hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def _kalimba(f, dur=0.9):
    """a plucked metal tine: the fundamental, a soft octave and the tine's inharmonic overtone that dies fast"""
    key = ("k", round(f, 2))
    if key not in _CACHE:
        t = np.arange(int(dur * SR_M)) / SR_M
        x = (np.sin(2 * np.pi * f * t) * np.exp(-t / 0.42) + 0.18 * np.sin(4 * np.pi * f * t) * np.exp(-t / 0.2)
             + 0.22 * np.sin(2 * np.pi * f * 5.43 * t) * np.exp(-t / 0.03))
        _CACHE[key] = x * np.minimum(1, t / 0.003)
    return _CACHE[key]


def _pad(f, dur):
    """a warm soft pad note (detuned sines, slow attack) for the chords"""
    t = np.arange(int(dur * SR_M)) / SR_M
    x = (np.sin(2 * np.pi * f * t) + np.sin(2 * np.pi * f * 1.004 * t) + 0.25 * np.sin(4 * np.pi * f * t)) * 0.5
    return x * np.minimum(1, t / 0.35) * np.minimum(1, (dur - t) / 0.4).clip(0, 1)


def _game_times(tl):
    """(scene, sound clip or None, sound start, reveal or None, count) for every bird, game and quiz scene"""
    out = []
    L, sc = tl["lines"], tl["scenes"]
    if "hook" in sc and _has("hook"):
        out.append(("hook", "hook", HOOK_AT, None, 0))
    gk = {g[0]: g[1] for g in GAME}
    qk = {q[0]: q for q in QUIZ}
    for s in tl["order"]:
        if s in BK or s in gk or s in qk:
            i = sc[s]["line"]
            a, b = L[i], L[i + 1]
            rev = b["s"] - REV_LEAD
            if s in BK:
                clip, cnt = (s if _has(s) else None), COUNT_V
            elif s in gk:
                clip, cnt = gk[s], COUNT_Q
            else:
                clip, cnt = (qk[s][1] if qk[s][2] == "sound" else None), COUNT_Q
            out.append((s, clip, a["e"] + S1_GAP, rev, cnt))
    return out


def music_for(total, tl, hits=()):
    """Cheerful original bed in G major, a lilting 6/8 at 96 dotted-quarter beats a minute: a kalimba tune made from
    the pentatonic scale with a seeded random walk (no known melody), warm pad chords (G Em C D), a soft bass, and a
    light brush on the eighths. Each chapter gets its own tune (a new seed). It dips low under every real bird sound."""
    if tl.get("slug") not in (None, SLUG):
        return _ENGINE_MUSIC(total, tl, hits)
    import music as M
    SR = SR_M
    beat = 60 / 96                     # one dotted quarter
    eighth = beat / 3
    bar = 2 * beat                     # 6/8: two beats, six eighths
    n = int((total + 3) * SR)
    out = np.zeros((n, 2))
    chords = [(43, [67, 71, 74]), (40, [67, 71, 76]), (36, [67, 72, 76]), (38, [66, 69, 74])]      # G Em C D
    penta = [74, 76, 79, 81, 83, 86, 88, 91]                                                    # D E G A B (G penta)
    starts = [c["t0"] for c in tl.get("chapters", [{"t0": 0.0}])]
    nbars = int(total / bar) + 2
    tune = {}
    for b in range(nbars):
        t0 = b * bar
        sec = max([k for k, s in enumerate(starts) if s <= t0 + 0.01] or [0])
        root, notes = chords[(b // 2) % 4]                  # a chord every two bars
        fin = min(1.0, (b + 1) / 2)
        if b % 2 == 0:
            for m in notes:
                M.put(out, _pad(_hz(m), 2 * bar * 0.98) * 0.011 * fin, t0, pan=-0.25 + 0.25 * notes.index(m))
        # bass: root on 1, fifth on 4 (the second dotted beat)
        for off, mm in ((0.0, root), (beat, root + 7)):
            tt = np.arange(int(0.42 * SR)) / SR
            f = _hz(mm)
            bs = (np.sin(2 * np.pi * f * tt) + 0.15 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt / 0.22) * np.minimum(1, tt / 0.01)
            M.put(out, bs * 0.11 * fin, t0 + off)
        M.put(out, M.kick() * 0.05 * fin, t0)
        # brush: six soft eighths, a little louder on 1 and 4
        for e in range(6):
            nz = M.band_noise(0.07, 2500, 9000, 500 + (b * 6 + e) % 11)
            env = np.exp(-np.arange(len(nz)) / SR / 0.03)
            M.put(out, nz * env * (0.022 if e in (0, 3) else 0.011) * fin, t0 + e * eighth, pan=0.25 if e % 2 else -0.25)
        if b >= 2:                                          # the kalimba tune: two-bar phrases of eighths
            ph = (sec, (b // 2) % 4)
            if ph not in tune:
                R = np.random.default_rng(7310 + 61 * sec + ph[1])
                i, seq = int(R.integers(1, 4)), []
                for s in range(12):
                    if R.random() < (0.7 if s % 3 == 0 else 0.35):
                        i = int(np.clip(i + R.choice([-1, 1, 2, -2, 0, 1]), 0, len(penta) - 1))
                        seq.append((s, penta[i]))
                tune[ph] = seq
            off = 6 * (b % 2)
            for s, m in tune[ph]:
                if off <= s < off + 6:
                    M.put(out, _kalimba(_hz(m)) * 0.045, t0 + (s - off) * eighth, pan=0.35 - 0.7 * ((s % 6) / 5))
    for s in starts[1:]:                                   # a little kalimba run into each chapter
        for j, m in enumerate([74, 76, 79, 81, 83, 86, 91]):
            M.put(out, _kalimba(_hz(m)) * 0.04, s - 0.45 + j * 0.065, pan=-0.6 + 0.2 * j)
    tt = np.arange(n) / SR
    out *= (np.clip(tt / 1.0, 0, 1) * np.clip((total + 0.3 - tt) / 2.5, 0, 1))[:, None]
    out = out[: int(total * SR)]
    # duck low under every real bird sound
    g = np.ones(len(out))
    for _s, clip, t, rev, cnt in _game_times(tl):
        if clip is None:
            continue
        a, b2 = t - 0.3, t + _dur(clip) + 0.35
        i0, i1 = int(max(0, a) * SR), int(min(total, b2) * SR)
        if i1 > i0:
            g[i0:i1] = np.minimum(g[i0:i1], 0.1)
    k = int(0.2 * SR)
    g = np.convolve(np.pad(g, (k, k), mode="edge"), np.ones(k) / k, "same")[k:-k][: len(out)]
    return out * g[:, None]


_ENGINE_MUSIC = _LF.music
_LF.music = music_for       # build.py imports longform after this episode: it gets this bed


# ---------------------------------------------------------------- sound effects: the real sounds, countdowns, reveals
def sfx(put, tl, kw, M):
    sc, L = tl["scenes"], tl["lines"]
    note = lambda m, g=0.06, t=0.0, pan=0.0: put(_kalimba(_hz(m)) * g, t, pan=pan)
    for scene, clip, t, rev, cnt in _game_times(tl):
        a = _load(clip) if clip else None
        if a is not None:
            put(a, t)
        if rev is not None:
            for k in range(3):
                note([79, 83, 86][k], 0.05, rev - cnt + k * cnt / 3, pan=0.25 * (-1) ** k)
            put(M.ding(0.12), rev)
            put(M.pop(0.13), rev + 0.5, pan=0.4)                 # the card lands
    for s in tl["order"]:
        t0 = sc[s]["t0"]
        if s in BK:
            put(M.pop(0.1), t0 + 0.3, pan=0.3)
            fa = L[sc[s]["line"] + 2]["s"]
            put(M.pop(0.11), fa - 0.1, pan=0.4)                  # the fact chip
        elif s in ("ch1", "ch2", "ch3"):
            put(M.pop(0.14), t0 + 0.5)
            for i in range(len(SCENES[s]["tiles"])):
                put(M.pop(0.09), t0 + 0.75 + i * 0.13, pan=-0.5 + 0.25 * i)
        elif s == "title":
            for i in range(7):
                note([74, 76, 79, 81, 83, 86, 91][i], 0.05, t0 + 0.3 + i * 0.08, pan=-0.6 + 0.2 * i)
        elif s == "quiz":
            for i in range(5):
                put(M.pop(0.1), t0 + 0.6 + i * 0.13, pan=-0.4 + 0.2 * i)
        elif s == "care":
            put(M.pop(0.13), t0 + 0.25)
        elif s == "yaad":
            for w in [r[6] for r in SCENES["yaad"]["all"]]:
                put(M.pop(0.08), kw(tl, "yaad", w) - 0.1, pan=0.2)
        elif s == "end":
            put(M.pop(0.15), kw(tl, "end", "like") - 0.2)
            put(M.click(0.4), kw(tl, "end", "like") + 0.55)
            put(M.pop(0.15), kw(tl, "end", "subscribe") - 0.25)
            put(M.click(0.4), kw(tl, "end", "subscribe") + 0.45)


# ---------------------------------------------------------------- cut the clips: python3 -m episodes.birds
VOICE_LUFS = -14.7      # the F5 narrator lines measure about -14.7 LUFS (ebur128)


def fetch_sounds():
    """cut every clip from the raw recordings in assets/birds/sounds/raw (downloaded from the pages in SOURCES)"""
    os.makedirs(SND_DIR, exist_ok=True)
    for clip, (sid, start, end, db, *hp) in SOUNDS.items():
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
        a = _clean(a, db, hp[0] if hp else 90)
        with wave.open(os.path.join(SND_DIR, clip + ".wav"), "wb") as f:
            f.setnchannels(1)
            f.setsampwidth(2)
            f.setframerate(SR)
            f.writeframes((a * 32767).astype(np.int16).tobytes())
        print(f"{clip:10s} {len(a) / SR:5.2f}s  from {sid} ({SOURCES[sid][2]}, {SOURCES[sid][3]})")


def _clean(a, db=0.0, hp=90):
    """high-pass, gentle fades, loudness below the voice level (+db), a soft limit"""
    import pyloudnorm
    from scipy.signal import butter, sosfilt
    a = sosfilt(butter(2, hp, "highpass", fs=SR, output="sos"), a)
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
