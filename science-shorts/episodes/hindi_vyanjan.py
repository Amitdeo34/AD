"""Long video (16:9): "क से कबूतर, ख से खरगोश" — the Hindi vyanjan (consonants) for toddlers and LKG kids (2-6) and
their parents. Made for kids. The follow-up to episodes/hindi_swar.py (अ से अनार). Realistic look: real Wikimedia
Commons photos with gentle camera moves, clean bold Devanagari letters in bright colours on a soft light
background. No cartoons, no drawn faces.

FORMAT = "long" (1920x1080, 30 fps), built like episodes/hindi_swar.py; every scene is drawn by hand in
episodes/hindi_vyanjan.js. Devanagari text uses Baloo 2 ExtraBold (SIL OFL 1.1), loaded from assets/hindi_swar/fonts/.

Three rounds, so toddlers repeat and parents keep it playing:
  1. Seekho (learn): the 36 vyanjan in the chart rows (क-वर्ग, च-वर्ग, ट-वर्ग, त-वर्ग, प-वर्ग, then य र ल व, श ष स ह,
     क्ष त्र ज्ञ). The big letter is written stroke by stroke in writing order (a crayon) while the voice says it twice;
     then it slides aside, a covered photo frame teases, "क से, कबूतर!" reveals the real photo (six reveal styles, never
     the same twice in a row) with its word in Devanagari, Roman and English, and on some letters one tiny fun line.
     A short "row done!" beat between the rows.
  2. Gaao (chant): all 36 again on an original 104 BPM beat: "X से" on one beat and the word on the next, a clap
     break after each row, while the whole varnamala chart lights up cell by cell. The chant voice is ONE line whose
     audio is assembled from the checked Seekho takes (split at their comma) placed on the beat grid.
  3. Pehchano (quiz): five photos, "Ye kis akshar se shuru hota hai?", a 3-2-1 countdown, then the letter.
  Then "Yaad rakho" (the chart, every letter lit as the voice says it) and the end card (LIKE tap, SUBSCRIBE ->
  SUBSCRIBED, no bell: made for kids).

Words: the usual school chart, but only things shown with a real photo of an object or animal (no people).
ङ ञ ण start no common word: ङ and ञ are shown as nose sounds, ण as the last sound of हिरण (a real deer photo).
क्ष uses क्षितिज (horizon) instead of क्षत्रिय (a person). ज्ञ uses ज्ञान with a photo of books.
"""
import os

import numpy as np

import longform as _LF          # the episode adds its own chant groove to the engine's music (see music_for below)

TITLE = "क से कबूतर ख से खरगोश"
OUT_NAME = "ka_se_kabootar_hindi_vyanjan.mp4"
SLUG = "hindi_vyanjan"
CHANNEL = "Masti Lab"
FORMAT = "long"             # 16:9 1920x1080, 30 fps (longform.py, engine/long.js)
MADE_FOR_KIDS = True        # no bell anywhere, no "comment karo"

# the chart rows: (name, chip, colour)
ROWS = [("क-वर्ग", "KA VARG", "#E53935"), ("च-वर्ग", "CHA VARG", "#FB8C00"), ("ट-वर्ग", "TA VARG", "#00A86B"),
        ("त-वर्ग", "TA VARG", "#1E88E5"), ("प-वर्ग", "PA VARG", "#8E24AA"), ("अंतःस्थ", "ANTAHSTH", "#00897B"),
        ("ऊष्म", "USHM", "#D81B60"), ("संयुक्त", "SANYUKT", "#3949AB")]
# key, letter, word (Devanagari), word (Roman), English, row, fun line (caption), fun line (voice), fun chip
V = [
    ("ka", "क", "कबूतर", "Kabootar", "Pigeon", 0, "Kabootar bole, gutar goo!", "कबूतर बोले, गुटर गूँ!", "GUTAR GOO!"),
    ("kha", "ख", "खरगोश", "Khargosh", "Rabbit", 0, "Khargosh ke lambe lambe kaan!", "खरगोश के लंबे लंबे कान!", "LAMBE KAAN!"),
    ("ga", "ग", "गमला", "Gamla", "Flower pot", 0, "", "", ""),
    ("gha", "घ", "घड़ी", "Ghadi", "Clock", 0, "Ghadi kehti hai, tik tik tik!", "घड़ी कहती है, टिक टिक टिक!", "TIK TIK TIK!"),
    ("nga", "ङ", "", "", "", 0, "Isse koi shabd shuru nahi hota!", "इससे कोई शब्द, शुरू नहीं होता!", "NAAK SE BOLO!"),
    ("cha", "च", "चम्मच", "Chammach", "Spoon", 1, "Chammach se khao, daal chaawal!", "चम्मच से खाओ, दाल चावल!", "DAAL CHAAWAL!"),
    ("chha", "छ", "छतरी", "Chhatri", "Umbrella", 1, "Baarish aayi, chhatri kholo!", "बारिश आई, छतरी खोलो!", "CHHATRI KHOLO!"),
    ("ja", "ज", "जहाज", "Jahaj", "Ship", 1, "", "", ""),
    ("jha", "झ", "झंडा", "Jhanda", "Flag", 1, "Tiranga lehraaye, jai hind!", "तिरंगा लहराए, जय हिंद!", "JAI HIND!"),
    ("nya", "ञ", "", "", "", 1, "", "", ""),
    ("tta", "ट", "टमाटर", "Tamatar", "Tomato", 2, "Tamatar ki chatni, khatti meethi!", "टमाटर की चटनी, खट्टी मीठी!", "KHATTI MEETHI!"),
    ("ttha", "ठ", "ठेला", "Thela", "Handcart", 2, "", "", ""),
    ("dda", "ड", "डमरू", "Damru", "Hand drum", 2, "Damru baje, dam dam dam!", "डमरू बजे, डम डम डम!", "DAM DAM DAM!"),
    ("ddha", "ढ", "ढोल", "Dhol", "Drum", 2, "", "", ""),
    ("nna", "ण", "हिरण", "Hiran", "Deer", 2, "", "", ""),
    ("ta", "त", "तरबूज", "Tarbooj", "Watermelon", 3, "Bahar se hara, andar se laal!", "बाहर से हरा, अंदर से लाल!", "ANDAR LAAL!"),
    ("tha", "थ", "थरमस", "Tharmas", "Flask", 3, "", "", ""),
    ("da", "द", "दवात", "Dawaat", "Inkpot", 3, "", "", ""),
    ("dha", "ध", "धनुष", "Dhanush", "Bow", 3, "", "", ""),
    ("na", "न", "नल", "Nal", "Tap", 3, "Nal band karo, paani bachao!", "नल बंद करो, पानी बचाओ!", "PAANI BACHAO!"),
    ("pa", "प", "पतंग", "Patang", "Kite", 4, "Patang udi, oopar oopar!", "पतंग उड़ी, ऊपर ऊपर!", "OOPAR OOPAR!"),
    ("pha", "फ", "फल", "Phal", "Fruits", 4, "", "", ""),
    ("ba", "ब", "बतख", "Batakh", "Duck", 4, "", "", ""),
    ("bha", "भ", "भालू", "Bhaloo", "Bear", 4, "", "", ""),
    ("ma", "म", "मछली", "Machhli", "Fish", 4, "Machhli taire, chhap chhap chhap!", "मछली तैरे, छप छप छप!", "CHHAP CHHAP!"),
    ("ya", "य", "यान", "Yaan", "Spacecraft", 5, "", "", ""),
    ("ra", "र", "रथ", "Rath", "Chariot", 5, "", "", ""),
    ("la", "ल", "लट्टू", "Lattu", "Spinning top", 5, "Lattu ghoome, gol gol gol!", "लट्टू घूमे, गोल गोल गोल!", "GOL GOL!"),
    ("va", "व", "वन", "Van", "Forest", 5, "", "", ""),
    ("sha", "श", "शलजम", "Shaljam", "Turnip", 6, "", "", ""),
    ("ssa", "ष", "षट्कोण", "Shatkon", "Hexagon", 6, "Chhah kone, madhumakkhi ka ghar!", "छह कोने, मधुमक्खी का घर!", "6 KONE!"),
    ("sa", "स", "सेब", "Seb", "Apple", 6, "Laal laal seb, meetha meetha!", "लाल लाल सेब, मीठा मीठा!", "MEETHA MEETHA!"),
    ("ha", "ह", "हाथी", "Haathi", "Elephant", 6, "", "", ""),
    ("ksha", "क्ष", "क्षितिज", "Kshitij", "Horizon", 7, "Jahaan dharti aur aasmaan milte hain!",
     "जहाँ धरती और आसमान, मिलते हैं!", "DHARTI + AASMAAN"),
    ("tra", "त्र", "त्रिशूल", "Trishul", "Trident", 7, "", "", ""),
    ("gya", "ज्ञ", "ज्ञान", "Gyaan", "Knowledge", 7, "Kitaabein padho, gyaan badhao!", "किताबें पढ़ो, ज्ञान बढ़ाओ!", "KITAABEIN PADHO!"),
]
KEYS = [v[0] for v in V]
VV = {v[0]: v for v in V}
NASAL = {"nga", "nya", "nna"}                      # no common starting word
ROW_KEYS = [[v[0] for v in V if v[5] == r] for r in range(len(ROWS))]

# the second line of the three nasal letters (instead of "X से, word!")
NASAL_L2 = {"nga": ("Ye naak se bolte hain!", "ये, नाक से बोलते हैं!"),
            "nya": ("Ye bhi, naak se bolte hain!", "ये भी, नाक से बोलते हैं!"),
            "nna": ("Ye aata hai, Hiran ke aakhir mein!", "ये आता है, हिरण के आखिर में!")}
# "row done!" beats between the rows (after rows 1-7)
ROW_DONE = [("Shabaash! Pehli line poori!", "शाबाश! पहली लाइन पूरी!"),
            ("Waah! Doosri line bhi poori!", "वाह! दूसरी लाइन भी पूरी!"),
            ("Bahut badhiya! Teesri line poori!", "बहुत बढ़िया! तीसरी लाइन पूरी!"),
            ("Shabaash! Chauthi line bhi poori!", "शाबाश! चौथी लाइन भी पूरी!"),
            ("Kamaal! Paanchvi line poori!", "कमाल! पाँचवी लाइन पूरी!"),
            ("Shabaash! Chhathi line bhi poori!", "शाबाश! छठी लाइन भी पूरी!"),
            ("Ab bas, ek line aur baaki!", "अब बस, एक लाइन और बाकी!")]   # F5 dropped a line-initial "बस"

LINES = [
    ("hook", "Aaj seekhenge क se Kabootar, aur end mein mazedaar quiz hai!",
     "आज सीखेंगे, क से कबूतर, और एंड में मजेदार क्विज है!"),
    ("hook", "Dekhte hain, tum kitne akshar pehchaan paate ho!", "देखते हैं, तुम कितने अक्षर पहचान पाते हो!"),
    # audio: the checked take of "पिछली वीडियो में, हमने स्वर सीखे थे!", then the four single-vowel takes of
    # hindi_swar (F5 runs a vowel list said inside a sentence together: whisper heard "सीखे थे आई")
    ("title", "Pichhli video mein humne swar seekhe the, अ आ इ ई!", "पिछली वीडियो में, हमने स्वर सीखे थे, अ, आ, इ, ई!"),
    ("title", "Chalo, ab seekhte hain Hindi ke vyanjan!", "चलो, अब सीखते हैं, हिंदी के व्यंजन!"),
]
TAGS = ["hook1", "hook2", "title1", "title2"]
for _k, _L, _w, _wr, _en, _row, _fc, _fv, _chip in V:
    LINES.append((_k, f"{_L}... {_L}!", f"{_L}, {_L}!"))          # audio: two single-letter takes with a short gap
    TAGS.append(f"two_{_k}")
    if _k in NASAL:
        LINES.append((_k,) + NASAL_L2[_k])
    else:
        # the comma gives a short pause before the word and splits the caption, so the word is not shown before the
        # photo is revealed; the chant reuses these takes, cut at the comma
        LINES.append((_k, f"{_L} se, {_wr}!", f"{_L} से, {_w}!"))
    TAGS.append(f"l2_{_k}")
    if _fc:
        LINES.append((_k, _fc, _fv))
        TAGS.append(f"fun_{_k}")
    if _k == ROW_KEYS[_row][-1] and _row < len(ROWS) - 1:
        LINES.append((f"rd{_row + 1}",) + ROW_DONE[_row])
        TAGS.append(f"rd{_row + 1}")

# the chant: "X से" on a beat, the word on the next; a clap break closes each row (rows of 5: 10 + 2 beats, rows of
# 4: 8 beats, the last row 6 + 2), then "Shabaash!"
CHANT_BPM = 104
CHANT_BEAT = 60.0 / CHANT_BPM
CHANT_LEAD = 0.04            # build.py trims silence but keeps 40 ms before the first sound
CHANT_END = ("Shabaash!", "शाबाश!")
CHANT_PH = [(k, (f"{VV[k][1]}, {VV[k][1]}" if k in NASAL else f"{VV[k][1]} se {VV[k][3]}"),
             (f"{VV[k][1]}, {VV[k][1]}" if k in NASAL else f"{VV[k][1]} से {VV[k][2]}")) for k in KEYS]


def chant_grid():
    """(beat index from the chant line start, kind, key or text) for every sung item; kind 'ph', 'clap' or 'end'."""
    g, b = [], 0
    for r, ks in enumerate(ROW_KEYS):
        for k in ks:
            g.append((b, "ph", k))
            b += 2
        if len(ks) != 4:                                   # a two-beat clap break keeps every row on whole bars
            g.append((b, "clap", r))
            b += 2
    g.append((b, "end", CHANT_END[0]))
    return g


CHANT_BEATS = chant_grid()[-1][0] + 4
YAAD_STEP, YAAD_ROWGAP, YAAD_LEAD = 0.52, 0.3, 0.04    # yaad rakho: the 36 single-letter takes, a short gap per row


def yaad_times():
    """seconds from the yaad run line start (+ lead) of every letter"""
    out, t = [], 0.0
    for r, ks in enumerate(ROW_KEYS):
        for k in ks:
            out.append(round(t, 3))
            t += YAAD_STEP
        t += YAAD_ROWGAP
    return out


_chant_cap = ", ".join(c for _, c, _ in CHANT_PH)
_chant_dev = ", ".join(v for _, _, v in CHANT_PH)
LINES += [
    ("gaao", "Waah! Saare vyanjan ho gaye!", "वाह! सारे व्यंजन हो गए!"),
    ("gaao", "Chalo, sab milkar gaao! Taali bajao!", "चलो, सब मिलकर गाओ! ताली बजाओ!"),
    ("chant", f"{_chant_cap}! {CHANT_END[0]}", f"{_chant_dev}! {CHANT_END[1]}"),
    ("pehchano", "Pehchano toh jaanein! Photo dekho, aur pehla akshar batao!",
     "पहचानो तो जानें! फोटो देखो, और पहला अक्षर बताओ!"),
]
TAGS += ["gaao1", "gaao2", "chant", "pehchano1"]
# quiz: scene, key, photo, question (caption, voice), answer (caption, voice)
QUIZ = [
    ("q1", "ha", "haathi2", ("Ye kaun hai? Ye kis akshar se shuru hota hai?", "ये कौन है? ये किस अक्षर से शुरू होता है?"),
     ("ह se Haathi! Shabaash!", "ह से हाथी! शाबाश!")),
    ("q2", "tta", "tamatar2", ("Ye dekho! Ye kis akshar se shuru hota hai?", "ये देखो! ये किस अक्षर से शुरू होता है?"),
     ("ट se Tamatar! Bahut badhiya!", "ट से टमाटर! बहुत बढ़िया!")),
    ("q3", "kha", "khargosh2", ("Ye kaun hai? Socho, ye kis akshar se shuru hota hai?",
                                "ये कौन है? सोचो, ये किस अक्षर से शुरू होता है?"),
     ("ख se Khargosh! Ekdum sahi!", "ख से खरगोश! एकदम सही!")),
    ("q4", "pa", "patang2", ("Ye kya hai? Ye kis akshar se shuru hota hai?", "ये क्या है? ये किस अक्षर से शुरू होता है?"),
     ("प se Patang! Waah!", "प से पतंग! वाह!")),
    ("q5", "ma", "machhli2", ("Aakhri sawaal! Ye kis akshar se shuru hota hai?", "आखिरी सवाल! ये किस अक्षर से शुरू होता है?"),
     ("म se Machhli! Tum toh champion ho!", "म से मछली! तुम तो चैंपियन हो!")),
]
for _q, _k, _ph, (_qc, _qv), (_ac, _av) in QUIZ:
    LINES += [(_q, _qc, _qv), (_q, _ac, _av)]
    TAGS += [f"{_q}a", f"{_q}b"]
LINES += [
    ("yaad", "Hindi ke vyanjan, yaad rakho!", "हिंदी के व्यंजन, याद रखो!"),
    ("yaad", " ".join(v[1] for v in V) + "!", ", ".join(v[1] for v in V) + "!"),   # audio: the 36 single-letter takes
    ("end", "Shabaash! Tumne saare vyanjan seekh liye!", "शाबाश! तुमने सारे व्यंजन सीख लिए!"),
    # the checked take of build/hindi_swar/voice/ (same text: same file name hash), copied, never regenerated
    ("end", "Video achha laga toh like karo, aur aise hi mazedaar padhai ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार पढ़ाई के लिए मस्ती लैब को सब्सक्राइब करो!"),
]
TAGS += ["yaad1", "yaad_run", "end1", "endline"]
assert len(TAGS) == len(LINES)
_IDX = {s: i for i, (s, _, _) in reversed(list(enumerate(LINES)))}      # first line of each scene


# ---------------------------------------------------------------- photos (Wikimedia Commons, licence checked: PD/CC0/CC BY)
HIGHLIGHT = {v[3].lower() for v in V if v[3]} | {"vyanjan", "quiz", "shabaash", "like", "subscribe", "akshar", "taali",
                                                "naak", "varnamala"}
ASSETS = {             # key (assets/hindi_vyanjan/<key>.jpg): (Commons file title, licence, author)
    "kabootar": ("Feral pigeon in mid-flight at golden hour, India – Urban Wildlife Photography.jpg", "CC BY 4.0", "Vishnumishra07"),
    "khargosh": ("Rabbit resting.jpg", "CC0", "Wilfredo Rodríguez"),
    "gamla": ("Maceta.jpg", "Public domain", "Michelangelo-36"),
    "ghadi": ("Red Desk Bedroom Analog Clock.jpg", "CC BY 4.0", "Danielrayyan09"),
    "chammach": ("Spoon ROSTFREI 01.jpg", "CC BY 4.0", "Abraham"),
    "chhatri": ("Red umbrella1.jpg", "CC BY 4.0", "Mary and Andrew"),
    "jhanda": ("FLAGwithmyCountry.jpg (cropped)", "CC BY 3.0", "Vsmpatil0407"),
    "damru": ("Ritual Pellet Drum LACMA M.86.127.jpg", "Public domain", "Los Angeles County Museum of Art"),
    "dhol": ("Assam's Dhol (অসমৰ ঢোল).jpg", "CC BY 4.0", "BhuyanBhaskar"),
    "hiran": ("Spotted deer in Bandhavgarh National Park 07.jpg", "CC BY 4.0", "Bernard Gagnon"),
    "tarbooj": ("Watermelon.jpg", "Public domain", "USDA photo by Scott Bauer"),
    "tharmas": ("Thermos-JOJ-150-Mint 02.jpg (sides extended)", "CC BY 4.0", "RuinDig/Yuki Uchida"),
    "dawaat": ("All's well that inks well.jpg", "CC BY 2.0", "Chris Wightman"),
    "dhanush": ("Reproduction Hunnu bow - National Museum of Mongolian History.jpg (sides extended)", "Public domain",
                "Nathan McCord, U.S. Marine Corps"),
    "nal": ("Clean water for a village in West Lombok (10686572086).jpg", "CC BY 2.0", "Josh Estey/AusAID"),
    "patang": ("Kite at Panambur beach Mangalore.jpg", "CC BY 3.0", "Vaikoovery"),
    "phal": ("A few fruits in the basket.jpg", "CC BY 3.0", "Fitrah 9131"),
    "bhaloo": ("Sloth bear (Melursus ursinus) is a terrestrial mammal in Pilibhit tiger reserve.jpg", "CC BY 2.0",
               "Mike Prince"),
    "machhli": ("Bicolored goldfish (Carassius auratus) swimming in Lucknow Zoo Aquarium 01.jpg", "CC0", "Gkm563"),
    "machhli2": ("Carassius auratus auratus (goldfish) 2.jpg", "CC BY 2.0", "James St. John"),
    "van": ("Kerala Monsoon clouds over Western Ghats India.jpg", "CC BY 2.0", "Nagesh Jayaraman"),
    "shaljam": ("Four turnips 2017 A.jpg", "CC0", "Fructibus"),
    "shatkon": ("Honey comb with capped honey.jpg", "CC BY 4.0", "Einebillion"),
    "seb": ("Honeycrisp-Apple.jpg", "CC0", "Evan-Amos"),
    "haathi": ("Elephant District of Wayanad, Kerala, India.jpg", "CC0", "M V Satheesh Kumar"),
    "haathi2": ("Take a shower (7039503877).jpg", "CC BY 2.0", "Alias 0591 from the Netherlands"),
    "gyaan": ("A pile of books (29767858348).jpg", "CC0", "freestocks.org"),
    "batakh": ("Male mallard duck 2.jpg", "CC BY 3.0", "Acarpentier"),
    "yaan": ("STS-125 Atlantis Liftoff 02.jpg", "Public domain", "Scott Andrews, Canon"),
    "rath": ("Stone chariot anand godini.jpg", "CC BY 4.0", "Anand Godini"),
    "jahaj": ("Costa Fortuna. Venice, Italy.jpg", "CC BY 4.0", "Ввласенко"),
    "lattu": ("SaseboKoma1582.jpg", "Public domain", "Fg2"),
    "thela": ("Bananas and Custard Apples on the Fruit Wagon (10522372815).jpg", "CC BY 2.0",
              "John Hoey from Framingham, MA, United States"),
    "trishul": ("11th century Trishul with Shaivism Ardhanarishvara, Cleveland Museum of Art.jpg", "CC0",
                "Gary Kirchenbauer (photographer), Cleveland Museum of Art"),
    "tamatar": ("Solanum lycopersicum 'Kentucky Beefsteak' (tomato), fruit (SaatPilot).jpg", "CC BY 4.0",
                "Steffen Bauer SaatPilot"),
    "tamatar2": ("Alisa Craig Tomatoes.jpg", "CC BY 2.0", "Conall"),
    "khargosh2": ("European Rabbit 09 05 2025 02.jpg", "CC BY 4.0", "Alexis Lours"),
    "patang2": ("BangladeshoGhuri.JPG", "CC BY 3.0", "Bellayet"),
    "kshitij": ("14417559396 - Flickr - Le.Sanchez.jpg (cropped)", "CC BY 2.0", "Laura Sanchez from Tucson, AZ"),
}
EXTRA_CREDITS = []

# ---------------------------------------------------------------- voice
AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"


def _sp(text, secs, lo=0.45, hi=0.9):
    """F5 sets a take's length from its text: about 0.0277 s per UTF-8 byte / speed."""
    return round(min(hi, max(lo, 0.0277 * len(text.encode()) / secs)), 2)


# The F5 take of every voiced line: its speed (calm, for small kids: the "X से, word!" lines about 1.45 s, the rest
# 0.75-0.9) and seed (7 unless faster-whisper small + medium heard a better take with another seed). The chosen
# takes are put into build/hindi_vyanjan/voice/ under the names build.py expects, so these numbers must match them.
# Not voiced by F5 here (assembled from checked takes, see the module docstring): "two_*" (the letter said twice),
# title1 (a checked take + the अ आ इ ई takes of hindi_swar), the chant, the yaad run, and the end line (the checked
# take of build/hindi_swar/voice/, copied).
TITLE_VOWEL_STEP = 0.42      # title1: one vowel every 0.42 s at the end of the line (the .js pulses the cards to it)
# Voice text that differs from the shown text: F5 tends to say a lone स / श / ष / क्ष / ज्ञ with a vowel before it
# ("अस से"); these lines are voiced from a respelling that keeps the letter's own sound (chosen by the whisper checks).
VOICE_TEXT = {}
for _i, _t in enumerate(TAGS):
    if _t in VOICE_TEXT:
        LINES[_i] = LINES[_i][:2] + (VOICE_TEXT[_t],)

TAKE = {}
for _i, _t in enumerate(TAGS):
    _txt = LINES[_i][2]
    if _t.startswith(("two_", "chant", "yaad_run", "endline", "title1")):
        continue
    if _t.startswith("l2_"):
        _s = 0.8 if _t[3:] in NASAL else _sp(_txt, 1.45)
    elif _t.startswith("fun_"):
        _s = 0.75
    elif _t in ("hook1",):
        _s = 0.95
    elif _t in ("hook2",):
        _s = 0.9
    elif _t in ("yaad1",):
        _s = 0.8
    elif _t.startswith("q") and _t.endswith("b"):
        _s = _sp(_txt, 2.1, hi=0.8)
    else:
        _s = 0.85
    TAKE[_t] = [7, _s]
# Carrier takes (20 Dec, after the whisper checks): F5 put a vowel or a breath before a line-initial lone letter
# ("अप से", "उस से", "तट से"), so these lines were voiced as "बोलो, " + the line (speed set for 2.15 s, the quiz
# answers 2.75 s) and the carrier "बोलो," was cut off at its comma pause. CARRIER_OLD: letters where the plain take
# (no carrier) was heard cleaner and is kept (seed in TAKE_FIX).
CARRIER_OLD = {"l2_ga", "l2_cha", "l2_ddha", "l2_na"}
CARRIER = ({f"l2_{k}" for k in KEYS if k not in NASAL} | {"q2b", "q3b", "q4b", "q5b"}) - CARRIER_OLD
for _i, _t in enumerate(TAGS):
    if _t in CARRIER:
        TAKE[_t] = [7, _sp("बोलो, " + LINES[_i][2], 2.75 if _t.startswith("q") else 2.15)]
# tag: [seed, speed] where another seed (or, for CARRIER_OLD, the plain take) was heard cleaner
TAKE_FIX = {"hook1": [11, 0.95], "rd2": [11, 0.85], "rd4": [11, 0.85], "gaao1": [11, 0.85], "pehchano1": [42, 0.85],
            "fun_dda": [11, 0.75], "l2_cha": [7, 0.53], "l2_ddha": [7, 0.45], "l2_ga": [7, 0.48], "l2_na": [11, 0.45]}
TAKE.update(TAKE_FIX)
_TI = {t: i for i, t in enumerate(TAGS)}
F5_SEEDS = {_TI[t]: v[0] for t, v in TAKE.items() if v[0] != 7}
F5_SPEEDS = {_TI[t]: v[1] for t, v in TAKE.items()}

# ---------------------------------------------------------------- timing
# CUT_BEFORE 1.0: a letter scene starts a second before its first line, so the crayon is already writing when the
# voice says the letter. The part of HOLD a scene shows after its last line is HOLD + SCENE_GAP - CUT_BEFORE.
GAP, SCENE_GAP, CUT_BEFORE = 0.28, 0.45, 1.0
TAIL = 3.4
PAUSE = {}
for _i, _t in enumerate(TAGS):
    if _t.startswith("two_"):
        PAUSE[_i] = 0.55                                   # the covered photo teases before the word
    elif _t.startswith("l2_"):
        PAUSE[_i] = 0.6                                    # a moment with the photo
    elif _t.startswith("q") and _t.endswith("a"):
        PAUSE[_i] = 3.3                                    # quiz: thinking time (3-2-1)
HOLD = {**{k: (1.6 if VV[k][6] else 2.2) for k in KEYS}, **{f"rd{r + 1}": 0.9 for r in range(len(ROWS) - 1)},
        "hook": 0.8, "title": 1.2, "gaao": 1.0, "chant": 1.6, "pehchano": 1.0, "yaad": 2.2,
        **{q: 1.5 for q, *_ in QUIZ}}


# ---------------------------------------------------------------- writing order of the 36 big letters
# Centre lines of every stroke of the Baloo 2 ExtraBold glyph, in writing order (the body, the vertical bar, the
# headline (shirorekha) last, then a dot). Units: em, x from the glyph centre (text-align centre), y UP from the
# baseline. "w" is the width of the reveal brush (em); {"dot": [x, y, r]} grows a dot. Read off the glyph on a
# 0.05 em grid, and checked: the brushes cover every pixel of the glyph.
STROKES = {
    "ka": [{"p": [[-0.14, 0.386], [-0.19, 0.4], [-0.27, 0.386], [-0.314, 0.31], [-0.31, 0.21], [-0.25, 0.14], [-0.16, 0.126], [-0.07, 0.16]], "w": 0.15},
           {"p": [[0.002, 0.51], [0.002, 0.02]], "w": 0.16},
           {"p": [[0.086, 0.386], [0.17, 0.386], [0.27, 0.37], [0.31, 0.29], [0.3, 0.19], [0.24, 0.126], [0.17, 0.13], [0.14, 0.17]], "w": 0.15},
           {"p": [[-0.438, 0.56], [0.438, 0.56]], "w": 0.13}],
    "kha": [{"p": [[-0.2, 0.5], [-0.16, 0.44], [-0.19, 0.37], [-0.27, 0.334], [-0.35, 0.31], [-0.37, 0.25], [-0.31, 0.17], [-0.22, 0.08], [-0.12, 0.02], [-0.03, 0.03]], "w": 0.15},
           {"p": [[0.15, 0.38], [0.11, 0.41], [0.03, 0.406], [-0.02, 0.34], [-0.01, 0.24], [0.06, 0.19], [0.15, 0.186], [0.22, 0.2]], "w": 0.15},
           {"p": [[0.29, 0.51], [0.29, 0.02]], "w": 0.16},
           {"p": [[-0.454, 0.56], [0.454, 0.56]], "w": 0.13}],
    "ga": [{"p": [[-0.12, 0.5], [-0.094, 0.41], [-0.1, 0.3], [-0.14, 0.2], [-0.2, 0.154], [-0.26, 0.19]], "w": 0.15},
           {"p": [[0.16, 0.51], [0.16, 0.02]], "w": 0.16},
           {"p": [[-0.334, 0.56], [0.324, 0.56]], "w": 0.13}],
    "gha": [{"p": [[-0.21, 0.5], [-0.214, 0.4], [-0.15, 0.346], [-0.01, 0.34], [-0.13, 0.32], [-0.2, 0.25], [-0.2, 0.16], [-0.12, 0.11], [0.01, 0.11], [0.1, 0.14]], "w": 0.15},
           {"p": [[0.18, 0.51], [0.18, 0.02]], "w": 0.16},
           {"p": [[-0.364, 0.56], [0.344, 0.56]], "w": 0.13}],
    "nga": [{"p": [[0.066, 0.5], [0.066, 0.41], [-0.05, 0.404], [-0.2, 0.4], [-0.27, 0.35], [-0.23, 0.306], [-0.09, 0.3], [0.05, 0.274], [0.11, 0.19], [0.086, 0.09], [-0.01, 0.04], [-0.15, 0.046], [-0.25, 0.09], [-0.28, 0.14]], "w": 0.15},
           {"p": [[-0.358, 0.56], [0.374, 0.56]], "w": 0.13},
           {"dot": [0.26, 0.314, 0.1]}],
    "cha": [{"p": [[-0.29, 0.378], [0.04, 0.378]], "w": 0.13},
           {"p": [[-0.166, 0.32], [-0.166, 0.24], [-0.13, 0.166], [-0.03, 0.13], [0.07, 0.15], [0.12, 0.19]], "w": 0.15},
           {"p": [[0.192, 0.51], [0.192, 0.02]], "w": 0.16},
           {"p": [[-0.37, 0.56], [0.358, 0.56]], "w": 0.13}],
    "chha": [{"p": [[-0.26, 0.5], [-0.26, 0.41], [-0.21, 0.354], [-0.06, 0.346]], "w": 0.15},
           {"p": [[-0.14, 0.3], [-0.23, 0.26], [-0.254, 0.16], [-0.2, 0.07], [-0.05, 0.04], [0.11, 0.06], [0.25, 0.12], [0.31, 0.21], [0.3, 0.32], [0.24, 0.4], [0.16, 0.42], [0.086, 0.37], [0.06, 0.28], [0.1, 0.2], [0.17, 0.18]], "w": 0.15},
           {"p": [[0.19, 0.51], [0.19, 0.41]], "w": 0.15},
           {"p": [[-0.414, 0.56], [0.404, 0.56]], "w": 0.13}],
    "ja": [{"p": [[-0.25, 0.36], [-0.05, 0.36], [0.01, 0.31], [-0.014, 0.21], [-0.07, 0.12], [-0.17, 0.094], [-0.27, 0.12], [-0.326, 0.18]], "w": 0.15},
           {"p": [[0.226, 0.51], [0.226, 0.02]], "w": 0.16},
           {"p": [[-0.398, 0.56], [0.394, 0.56]], "w": 0.13}],
    "jha": [{"p": [[-0.014, 0.5], [-0.014, 0.406], [-0.15, 0.402], [-0.29, 0.394], [-0.35, 0.34], [-0.29, 0.286], [-0.15, 0.28], [0.01, 0.274], [0.18, 0.266]], "w": 0.15},
           {"p": [[-0.33, 0.154], [-0.35, 0.07], [-0.25, 0.014], [-0.09, 0.014], [0.05, 0.06], [0.106, 0.15], [0.07, 0.24]], "w": 0.15},
           {"p": [[-0.19, 0], [-0.14, -0.11], [-0.09, -0.17], [-0.026, -0.11]], "w": 0.14},
           {"p": [[0.264, 0.51], [0.264, 0.02]], "w": 0.16},
           {"p": [[-0.434, 0.56], [0.434, 0.56]], "w": 0.13}],
    "nya": [{"p": [[-0.27, 0.34], [-0.21, 0.42], [-0.1, 0.434], [-0.02, 0.386], [0.006, 0.31], [-0.06, 0.25], [-0.13, 0.24], [-0.05, 0.22], [0, 0.16], [-0.03, 0.086], [-0.13, 0.054], [-0.25, 0.074], [-0.314, 0.14]], "w": 0.15},
           {"p": [[-0.01, 0.266], [0.13, 0.266]], "w": 0.13},
           {"p": [[0.202, 0.51], [0.202, 0.02]], "w": 0.16},
           {"p": [[-0.374, 0.56], [0.37, 0.56]], "w": 0.13}],
    "tta": [{"p": [[0.12, 0.51], [0.12, 0.38], [-0.03, 0.38], [-0.14, 0.34], [-0.16, 0.21], [-0.11, 0.08], [0.01, 0.05], [0.14, 0.08], [0.21, 0.14]], "w": 0.15},
           {"p": [[-0.294, 0.56], [0.298, 0.56]], "w": 0.13}],
    "ttha": [{"p": [[0.08, 0.51], [0.08, 0.39], [-0.01, 0.366], [-0.13, 0.34], [-0.194, 0.21], [-0.13, 0.08], [-0.002, 0.048], [0.13, 0.08], [0.19, 0.21], [0.14, 0.33], [0.04, 0.366]], "w": 0.15},
           {"p": [[-0.33, 0.56], [0.33, 0.56]], "w": 0.13}],
    "dda": [{"p": [[0.12, 0.5], [0.12, 0.402], [-0.03, 0.402], [-0.16, 0.386], [-0.22, 0.32], [-0.15, 0.29], [0.01, 0.286], [0.14, 0.25], [0.174, 0.16], [0.14, 0.07], [0.03, 0.036], [-0.12, 0.046], [-0.21, 0.1], [-0.23, 0.14]], "w": 0.15},
           {"p": [[-0.304, 0.56], [0.298, 0.56]], "w": 0.13}],
    "ddha": [{"p": [[0.132, 0.5], [0.132, 0.386], [-0.01, 0.38], [-0.13, 0.34], [-0.18, 0.23], [-0.16, 0.1], [-0.07, 0.014], [0.07, 0], [0.2, 0.05], [0.24, 0.14], [0.2, 0.23], [0.11, 0.25], [0.03, 0.22], [0.01, 0.14], [0.06, 0.09]], "w": 0.15},
           {"p": [[-0.318, 0.56], [0.318, 0.56]], "w": 0.13}],
    "nna": [{"p": [[-0.272, 0.5], [-0.272, 0.31], [-0.22, 0.21], [-0.13, 0.19], [-0.04, 0.21], [0, 0.31], [0, 0.5]], "w": 0.15},
           {"p": [[0.25, 0.51], [0.25, 0.02]], "w": 0.16},
           {"p": [[-0.424, 0.56], [0.414, 0.56]], "w": 0.13}],
    "ta": [{"p": [[0.09, 0.36], [-0.05, 0.37], [-0.16, 0.32], [-0.194, 0.21], [-0.17, 0.09], [-0.11, 0.02], [-0.05, 0.04]], "w": 0.15},
           {"p": [[0.166, 0.51], [0.166, 0.02]], "w": 0.16},
           {"p": [[-0.33, 0.56], [0.33, 0.56]], "w": 0.13}],
    "tha": [{"p": [[-0.16, 0.44], [-0.23, 0.43], [-0.29, 0.48], [-0.27, 0.58], [-0.15, 0.63], [-0.03, 0.61], [0.04, 0.52], [0.01, 0.43], [-0.08, 0.38], [-0.23, 0.35], [-0.3, 0.32], [-0.29, 0.23], [-0.19, 0.14], [-0.05, 0.11], [0.09, 0.14], [0.13, 0.17]], "w": 0.15},
           {"p": [[0.198, 0.55], [0.198, 0.02]], "w": 0.16},
           {"p": [[0.132, 0.56], [0.364, 0.56]], "w": 0.13}],
    "da": [{"p": [[0.118, 0.5], [0.118, 0.38], [-0.03, 0.374], [-0.14, 0.32], [-0.16, 0.21], [-0.1, 0.09], [0.01, 0.03], [0.13, 0.06], [0.22, 0.14], [0.21, 0.23], [0.13, 0.25], [0.07, 0.2], [0.08, 0.14]], "w": 0.15},
           {"p": [[0.11, 0.03], [0.16, -0.07], [0.2, -0.12], [0.274, -0.07]], "w": 0.14},
           {"p": [[-0.294, 0.56], [0.298, 0.56]], "w": 0.13}],
    "dha": [{"p": [[0.04, 0.45], [0.02, 0.57], [-0.09, 0.626], [-0.23, 0.6], [-0.28, 0.5], [-0.23, 0.41], [-0.11, 0.37], [0.02, 0.35], [-0.11, 0.32], [-0.23, 0.28], [-0.27, 0.18], [-0.2, 0.09], [-0.05, 0.07], [0.11, 0.11]], "w": 0.15},
           {"p": [[0.198, 0.55], [0.198, 0.02]], "w": 0.16},
           {"p": [[0.132, 0.56], [0.358, 0.56]], "w": 0.13}],
    "na": [{"p": [[-0.13, 0.166], [-0.214, 0.174], [-0.254, 0.24], [-0.22, 0.31], [-0.11, 0.32], [0.07, 0.32]], "w": 0.14},
           {"p": [[0.15, 0.51], [0.15, 0.02]], "w": 0.16},
           {"p": [[-0.324, 0.56], [0.318, 0.56]], "w": 0.13}],
    "pa": [{"p": [[-0.172, 0.5], [-0.172, 0.33], [-0.12, 0.23], [-0.02, 0.21], [0.07, 0.25]], "w": 0.15},
           {"p": [[0.148, 0.51], [0.148, 0.02]], "w": 0.16},
           {"p": [[-0.324, 0.56], [0.314, 0.56]], "w": 0.13}],
    "pha": [{"p": [[-0.304, 0.5], [-0.304, 0.33], [-0.25, 0.23], [-0.15, 0.21], [-0.07, 0.24]], "w": 0.15},
           {"p": [[0.012, 0.51], [0.012, 0.02]], "w": 0.16},
           {"p": [[0.094, 0.37], [0.21, 0.386], [0.33, 0.33], [0.35, 0.22], [0.3, 0.11], [0.21, 0.07], [0.16, 0.09]], "w": 0.15},
           {"p": [[-0.454, 0.56], [0.45, 0.56]], "w": 0.13}],
    "ba": [{"p": [[0.02, 0.41], [-0.04, 0.45], [-0.16, 0.43], [-0.23, 0.35], [-0.25, 0.21], [-0.19, 0.1], [-0.05, 0.07], [0.08, 0.1]], "w": 0.15},
           {"p": [[-0.1, 0.32], [0.06, 0.22]], "w": 0.12},
           {"p": [[0.16, 0.51], [0.16, 0.02]], "w": 0.16},
           {"p": [[-0.328, 0.56], [0.324, 0.56]], "w": 0.13}],
    "bha": [{"p": [[-0.27, 0.51], [-0.314, 0.56], [-0.27, 0.62], [-0.16, 0.63], [-0.09, 0.57], [-0.11, 0.45], [-0.114, 0.31], [-0.14, 0.21], [-0.21, 0.146], [-0.27, 0.174], [-0.274, 0.25]], "w": 0.15},
           {"p": [[-0.07, 0.28], [0.11, 0.28]], "w": 0.12},
           {"p": [[0.174, 0.51], [0.174, 0.02]], "w": 0.16},
           {"p": [[0.022, 0.56], [0.34, 0.56]], "w": 0.13}],
    "ma": [{"p": [[-0.136, 0.5], [-0.136, 0.33], [-0.11, 0.25], [-0.15, 0.16], [-0.22, 0.134], [-0.28, 0.18], [-0.28, 0.25], [-0.23, 0.286]], "w": 0.15},
           {"p": [[-0.09, 0.274], [0.11, 0.274]], "w": 0.12},
           {"p": [[0.172, 0.51], [0.172, 0.02]], "w": 0.16},
           {"p": [[-0.338, 0.56], [0.338, 0.56]], "w": 0.13}],
    "ya": [{"p": [[-0.22, 0.5], [-0.17, 0.43], [-0.214, 0.37], [-0.28, 0.34], [-0.27, 0.24], [-0.18, 0.14], [-0.04, 0.1], [0.1, 0.13]], "w": 0.15},
           {"p": [[-0.04, 0.5], [-0.04, 0.34], [-0.08, 0.29]], "w": 0.15},
           {"p": [[0.178, 0.51], [0.178, 0.02]], "w": 0.16},
           {"p": [[-0.344, 0.56], [0.344, 0.56]], "w": 0.13}],
    "ra": [{"p": [[0.05, 0.5], [0.14, 0.42], [0.11, 0.32], [0, 0.286], [-0.14, 0.31], [-0.18, 0.26], [-0.1, 0.21], [0, 0.11], [0.11, 0.03], [0.174, 0.05]], "w": 0.15},
           {"p": [[-0.234, 0.56], [0.24, 0.56]], "w": 0.13}],
    "la": [{"p": [[0, 0.394], [-0.13, 0.42], [-0.27, 0.36], [-0.34, 0.22], [-0.3, 0.07], [-0.18, -0.006], [-0.06, 0.03]], "w": 0.15},
           {"p": [[0.09, 0.41], [-0.02, 0.36], [-0.07, 0.26], [-0.04, 0.18], [0.07, 0.174]], "w": 0.15},
           {"p": [[0.24, 0.51], [0.24, 0.02]], "w": 0.16},
           {"p": [[-0.41, 0.56], [0.404, 0.56]], "w": 0.13}],
    "va": [{"p": [[0.026, 0.37], [-0.01, 0.43], [-0.12, 0.446], [-0.23, 0.38], [-0.26, 0.27], [-0.21, 0.14], [-0.08, 0.08], [0.07, 0.11]], "w": 0.15},
           {"p": [[0.154, 0.51], [0.154, 0.02]], "w": 0.16},
           {"p": [[-0.324, 0.56], [0.314, 0.56]], "w": 0.13}],
    "sha": [{"p": [[-0.16, 0.37], [-0.25, 0.4], [-0.26, 0.51], [-0.17, 0.58], [-0.05, 0.574], [0.03, 0.48], [0.01, 0.36], [-0.09, 0.31], [-0.25, 0.3], [-0.33, 0.25], [-0.29, 0.18], [-0.17, 0.08], [-0.05, 0.01], [0.03, 0.05]], "w": 0.15},
           {"p": [[0.24, 0.55], [0.24, 0.02]], "w": 0.16},
           {"p": [[0.122, 0.56], [0.404, 0.56]], "w": 0.13}],
    "ssa": [{"p": [[-0.172, 0.5], [-0.172, 0.33], [-0.12, 0.22], [-0.01, 0.21], [0.074, 0.24]], "w": 0.15},
           {"p": [[-0.08, 0.47], [0.07, 0.35]], "w": 0.12},
           {"p": [[0.152, 0.51], [0.152, 0.02]], "w": 0.16},
           {"p": [[-0.328, 0.56], [0.32, 0.56]], "w": 0.13}],
    "sa": [{"p": [[-0.08, 0.5], [-0.09, 0.4], [-0.16, 0.35], [-0.3, 0.34], [-0.33, 0.28], [-0.27, 0.22], [-0.17, 0.12], [-0.07, 0.02], [0.02, 0.05]], "w": 0.15},
           {"p": [[-0.07, 0.24], [0.03, 0.26], [0.13, 0.3]], "w": 0.13},
           {"p": [[0.212, 0.51], [0.212, 0.02]], "w": 0.16},
           {"p": [[-0.384, 0.56], [0.378, 0.56]], "w": 0.13}],
    "ha": [{"p": [[0.122, 0.5], [0.122, 0.402], [-0.04, 0.4], [-0.16, 0.374], [-0.206, 0.314], [-0.14, 0.28], [0.03, 0.27], [0.16, 0.23], [0.22, 0.15], [0.17, 0.08], [0.09, 0.086]], "w": 0.15},
           {"p": [[-0.09, 0.23], [-0.15, 0.18], [-0.16, 0.05], [-0.1, -0.06], [0.03, -0.09], [0.14, -0.07], [0.15, -0.01]], "w": 0.15},
           {"p": [[-0.29, 0.56], [0.294, 0.56]], "w": 0.13}],
    "ksha": [{"p": [[-0.14, 0.41], [-0.232, 0.48], [-0.18, 0.574], [-0.06, 0.586], [0.03, 0.5], [0.02, 0.41], [0.07, 0.33], [0.174, 0.33]], "w": 0.15},
           {"p": [[-0.07, 0.34], [-0.21, 0.31], [-0.29, 0.24], [-0.314, 0.11], [-0.25, 0.03], [-0.11, 0], [0.01, 0.02], [0.07, 0.09], [0.06, 0.17], [-0.01, 0.21], [-0.07, 0.17], [-0.06, 0.11]], "w": 0.15},
           {"p": [[-0.02, 0], [0, -0.09], [0.03, -0.14], [0.11, -0.09]], "w": 0.14},
           {"p": [[0.256, 0.55], [0.256, 0.02]], "w": 0.16},
           {"p": [[0.136, 0.56], [0.424, 0.56]], "w": 0.13}],
    "tra": [{"p": [[-0.25, 0.38], [-0.11, 0.39], [0.07, 0.33]], "w": 0.15},
           {"p": [[0.06, 0.24], [-0.09, 0.18], [-0.22, 0.12], [-0.21, 0.04]], "w": 0.15},
           {"p": [[0.156, 0.51], [0.156, 0.02]], "w": 0.16},
           {"p": [[-0.328, 0.56], [0.324, 0.56]], "w": 0.13}],
    "gya": [{"p": [[-0.3, 0.348], [-0.05, 0.348], [0.01, 0.3], [-0.01, 0.19], [-0.07, 0.09], [-0.19, 0.05], [-0.29, 0.09], [-0.33, 0.16]], "w": 0.15},
           {"p": [[-0.23, 0.03], [-0.16, -0.07], [-0.09, -0.14], [0, -0.08]], "w": 0.14},
           {"p": [[0.228, 0.51], [0.228, 0.02]], "w": 0.16},
           {"p": [[-0.398, 0.56], [0.394, 0.56]], "w": 0.13}],
}
DRAW_AT, DRAW_MAX, DRAW_GAP, DRAW_SPEED = 0.2, 2.0, 0.07, 2.0     # seconds from the scene start; em per second


def stroke_times(k):
    """[start, end] of every stroke of letter k, in seconds from the scene start (same numbers in the .js)."""
    st = STROKES[k]
    lens = [0.25 if "dot" in s else sum(np.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(s["p"], s["p"][1:])) for s in st]
    gaps = DRAW_GAP * (len(st) - 1)
    speed = max(DRAW_SPEED, sum(lens) / (DRAW_MAX - gaps))
    out, t = [], DRAW_AT
    for L in lens:
        d = max(0.14, L / speed)
        out.append([round(t, 3), round(t + d, 3)])
        t += d + DRAW_GAP
    return out


# ---------------------------------------------------------------- per-letter visuals
PHOTO = {"ka": "kabootar", "kha": "khargosh", "ga": "gamla", "gha": "ghadi", "cha": "chammach", "chha": "chhatri",
         "ja": "jahaj", "jha": "jhanda", "tta": "tamatar", "ttha": "thela", "dda": "damru", "ddha": "dhol",
         "nna": "hiran", "ta": "tarbooj", "tha": "tharmas", "da": "dawaat", "dha": "dhanush", "na": "nal",
         "pa": "patang", "pha": "phal", "ba": "batakh", "bha": "bhaloo", "ma": "machhli", "ya": "yaan", "ra": "rath",
         "la": "lattu", "va": "van", "sha": "shaljam", "ssa": "shatkon", "sa": "seb", "ha": "haathi",
         "ksha": "kshitij", "tra": "trishul", "gya": "gyaan"}
# reveal styles of the covered photo frame, in turn, so no two letters in a row share one: iris (camera shutter
# blades open), swipe (a paint stroke wipes the cover away), polaroid (the photo develops), blinds (slats turn),
# torch (a torch beam searches in the dark, then the light comes on), puzzle (pieces fly into place).
# ङ and ञ have no word: their frame shows the sound instead ("sound").
STYLES = ["iris", "swipe", "polaroid", "blinds", "torch", "puzzle"]
REVEAL = {}
for _n, _k in enumerate(k for k in KEYS if k not in ("nga", "nya")):
    REVEAL[_k] = STYLES[_n % len(STYLES)]
REVEAL.update({"nga": "sound", "nya": "sound"})
CAM = {}              # per letter [[cx, cy, zoom], [cx, cy, zoom]] of the photo after the reveal (filled with the photos)
FRAME = {}            # per letter: "tall" for a near-square / portrait photo (a narrower, taller frame)
TEASE = {}            # [cx, cy, zoom] of a tight detail shown before some reveals
ACTW = {"ka": ["gutar", "goo"], "kha": ["lambe", "kaan"], "gha": ["tik"], "cha": ["daal", "chaawal"],
        "chha": ["chhatri", "kholo"], "jha": ["jai", "hind"], "tta": ["khatti", "meethi"], "dda": ["dam"],
        "ta": ["hara", "laal"], "na": ["band", "paani"], "pa": ["oopar"], "ma": ["chhap"], "la": ["gol"],
        "ssa": ["chhah", "kone"], "sa": ["laal", "meetha"], "ksha": ["dharti", "aasmaan"], "gya": ["kitaabein", "gyaan"]}
MARK = {}             # per letter: a ring on one spot of the photo [x, y (0..1), label, label x]
FX = {}               # per letter: a special overlay for the fun line (see the .js)
CAM.update({
    "ka": [[0.48, 0.47, 1.0], [0.46, 0.45, 1.15]], "kha": [[0.48, 0.5, 1.0], [0.42, 0.45, 1.15]],
    "ga": [[0.5, 0.5, 1.0], [0.5, 0.55, 1.1]], "gha": [[0.55, 0.5, 1.0], [0.56, 0.5, 1.15]],
    "cha": [[0.5, 0.45, 1.0], [0.5, 0.35, 1.12]], "chha": [[0.5, 0.45, 1.0], [0.5, 0.4, 1.1]],
    "jha": [[0.5, 0.45, 1.0], [0.48, 0.42, 1.08]], "dda": [[0.5, 0.45, 1.0], [0.46, 0.38, 1.15]],
    "ddha": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.1]], "nna": [[0.45, 0.55, 1.0], [0.42, 0.5, 1.15]],
    "ta": [[0.45, 0.55, 1.0], [0.4, 0.62, 1.1]], "tha": [[0.5, 0.5, 1.0], [0.5, 0.47, 1.08]],
    "da": [[0.45, 0.55, 1.0], [0.38, 0.58, 1.15]], "dha": [[0.5, 0.5, 1.0], [0.52, 0.48, 1.06]],
    "na": [[0.55, 0.32, 1.0], [0.6, 0.28, 1.1]], "pa": [[0.56, 0.42, 1.0], [0.58, 0.38, 1.1]],
    "pha": [[0.5, 0.55, 1.0], [0.5, 0.5, 1.12]], "bha": [[0.55, 0.55, 1.0], [0.55, 0.5, 1.15]],
    "ma": [[0.6, 0.55, 1.0], [0.62, 0.55, 1.2]], "va": [[0.5, 0.5, 1.0], [0.5, 0.55, 1.1]],
    "sha": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.12]], "ssa": [[0.5, 0.55, 1.0], [0.52, 0.52, 1.15]],
    "sa": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.1]], "ha": [[0.45, 0.5, 1.0], [0.42, 0.5, 1.2]],
    "gya": [[0.5, 0.5, 1.0], [0.45, 0.5, 1.1]], "tta": [[0.5, 0.5, 1.0], [0.5, 0.5, 1.1]],
    "ba": [[0.5, 0.5, 1.0], [0.55, 0.45, 1.15]], "ya": [[0.5, 0.4, 1.0], [0.55, 0.35, 1.15]],
    "ra": [[0.6, 0.5, 1.0], [0.72, 0.55, 1.2]],
    "ja": [[0.45, 0.5, 1.0], [0.42, 0.5, 1.12]], "la": [[0.5, 0.5, 1.0], [0.52, 0.48, 1.1]],
    "ttha": [[0.5, 0.5, 1.0], [0.55, 0.42, 1.12]],
    "tra": [[0.5, 0.45, 1.0], [0.5, 0.35, 1.1]],
    "ksha": [[0.5, 0.55, 1.0], [0.5, 0.6, 1.1]],
})
FRAME.update({k: "tall" for k in ("ga", "gha", "cha", "jha", "ddha", "tha", "dha", "na", "sa", "tta", "tra", "la")})
FX.update({
    "ssa": {"kind": "hex", "x": 0.54, "y": 0.47, "r": 0.042, "rot": 0},
    "ta": {"kind": "two", "spots": [[0.17, 0.8, "हरा", "#2E7D32", "hara"], [0.38, 0.72, "लाल", "#E53935", "laal"]]},
    "ksha": {"kind": "hline", "y": 0.6, "y2": 0.6},
})


def _word_cue(k):
    if k in ("nga", "nya"):
        return "line2-0.05"
    return VV[k][3].lower() + "-0.05"


def _letter_spec(k):
    v = VV[k]
    r = v[5]
    sp = {"brand": False, "letter": v[1], "word": v[2], "roman": v[3], "en": v[4], "col": ROWS[r][2], "row": r,
          "rowname": ROWS[r][0], "rowchip": ROWS[r][1], "pos": ROW_KEYS[r].index(k), "idx": KEYS.index(k) + 1,
          "chip": v[8], "photo": PHOTO.get(k), "style": REVEAL[k], "at": _word_cue(k),
          "strokes": STROKES[k], "st": stroke_times(k), "actw": ACTW.get(k, []), "nasal": k in NASAL}
    if v[6]:
        sp["sub_at"] = "line3"
    for name, d in (("cam", CAM), ("tease", TEASE), ("mark", MARK), ("fx", FX), ("frame", FRAME)):
        if k in d:
            sp[name] = d[k]
    return sp


def _chapter(r):
    return " ".join(VV[k][1] for k in ROW_KEYS[r])


SCENES = {"hook": {"chapter": "Intro", "brand": False}, "title": {"brand": False},
          **{k: _letter_spec(k) for k in KEYS},
          **{f"rd{r + 1}": {"brand": False, "row": r, "col": ROWS[r][2]} for r in range(len(ROWS) - 1)},
          "gaao": {"brand": False, "chapter": "Gaao mere saath"},
          "chant": {"brand": False, "bpm": CHANT_BPM, "lead": CHANT_LEAD,
                    "grid": [[b, kind, what] for b, kind, what in chant_grid()]},
          "pehchano": {"brand": False, "chapter": "Pehchano"},
          "yaad": {"brand": False, "chapter": "Yaad rakho", "times": yaad_times(), "lead": YAAD_LEAD},
          "end": {"brand": False, "chapter": "Shabaash! Bye bye"}}
for _r in range(len(ROWS)):
    SCENES[ROW_KEYS[_r][0]]["chapter"] = _chapter(_r)
QCAM = {"q3": [[0.33, 0.55, 1.0], [0.3, 0.5, 1.12]], "q4": [[0.4, 0.55, 1.0], [0.33, 0.55, 1.15]]}
for _q, _k, _ph, _qq, _aa in QUIZ:
    SCENES[_q] = {"brand": False, "photo": _ph, "key": _k, "letter": VV[_k][1], "word": VV[_k][2], "roman": VV[_k][3],
                  "en": VV[_k][4], "col": ROWS[VV[_k][5]][2], "n": int(_q[1:]), "of": len(QUIZ), "cam": QCAM.get(_q)}


# ---------------------------------------------------------------- the chant: beat grid and music
# The chant line's audio starts with the first phrase exactly on beat 0 (CHANT_LEAD seconds of the take are the
# phrase's soft onset). Grid: see chant_grid(); 84 beats of voice and claps, then "Shabaash!".
def chant_t0(tl):
    """Absolute time of beat 0 of the chant (the first phrase onset)."""
    return tl["lines"][_IDX["chant"]]["s"] + CHANT_LEAD


def chant_span(tl):
    t0 = chant_t0(tl)
    return t0 - 8 * CHANT_BEAT, t0 + CHANT_BEATS * CHANT_BEAT   # two bars of beat before the voice (under "Taali bajao!")


def _tone(f0, dur, SR, decay, drop=0.0, harm=(1.0,), noise=0.0, seed=0):
    tt = np.arange(int(dur * SR)) / SR
    f = f0 * (1 + drop * np.exp(-tt / 0.03))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(a * np.sin((j + 1) * ph) for j, a in enumerate(harm))
    if noise:
        x = x + noise * np.random.default_rng(seed).standard_normal(len(tt)) * np.exp(-tt / 0.02)
    return x * np.exp(-tt / decay) * np.minimum(1, tt / 0.003)


def _chant_music(M, n, t_start, t_end, SR):
    """Original chant groove (not hindi_swar's): a dholak-style pattern (a deep "dha" with a pitch drop on 1 and on
    the "and" of 2, a bright "ta" on 2 and 4, little "tin" taps on the off-beats), a soft shaker, a walking bass
    over G - E minor - C - D, and a short marimba-like answer phrase every second bar. All original."""
    out = np.zeros((n, 2))
    beat = CHANT_BEAT
    nb = int(round((t_end - t_start) / beat)) + 2
    dha = _tone(92, 0.5, SR, 0.16, drop=0.6, harm=(1.0, 0.25), noise=0.05, seed=1)
    ta = _tone(420, 0.18, SR, 0.05, harm=(1.0, 0.5, 0.3), noise=0.35, seed=2)
    tin = _tone(880, 0.1, SR, 0.03, harm=(1.0, 0.4), noise=0.15, seed=3)
    roots = [43, 40, 36, 38]                               # G2 E2 C2 D2
    walk = [0, 7, 12, 7]                                   # root, fifth, octave, fifth (quarter notes)
    answer = [(0.0, 79), (0.5, 76), (1.0, 74), (1.5, 76), (2.0, 79), (3.0, 81)]   # G5 E5 D5 E5 G5 . A5 (2nd bars)
    for b in range(nb):
        t = t_start + b * beat
        if t > t_end + 0.05:
            break
        k, bar = b % 4, b // 4
        fin = min(1.0, (b + 1) / 4)                        # a soft start over the first bar
        if k == 0:
            M.put(out, dha * 0.30 * fin, t)
        if k == 1:
            M.put(out, dha * 0.20 * fin, t + beat / 2)
        if k in (1, 3):
            M.put(out, ta * 0.11 * fin, t, pan=0.1)
        M.put(out, tin * 0.05 * fin, t + beat / 2, pan=-0.3)
        if k == 3:
            M.put(out, tin * 0.035 * fin, t + 0.75 * beat, pan=0.3)
        for e in range(2):
            M.put(out, M.hat(b * 2 + e + 11) * (0.022 if e else 0.014) * fin, t + e * beat / 2, pan=0.45 if e else -0.45)
        f = M.hz(roots[bar % 4] + walk[k])
        tt = np.arange(int(0.5 * SR)) / SR
        bs = (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt / 0.25) * np.minimum(1, tt / 0.01)
        M.put(out, bs * 0.15 * fin, t)
        if bar % 2 == 1 and k == 0 and b >= 8:
            for off, m in answer:
                tt2 = np.arange(int(0.35 * SR)) / SR
                fm = M.hz(m - (12 if bar % 4 == 3 else 0) + (0 if bar % 8 < 4 else -2))
                mb = (np.sin(2 * np.pi * fm * tt2) + 0.12 * np.sin(2 * np.pi * 4 * fm * tt2)) * np.exp(-tt2 / 0.12)
                M.put(out, mb * 0.03, t + off * beat, pan=0.35)
    tt = np.arange(n) / SR
    env = np.clip((tt - t_start + 0.3) / 0.3, 0, 1) * np.clip((t_end + 1.2 - tt) / 1.2, 0, 1)
    return out * env[:, None]


_ENGINE_MUSIC = _LF.music


def music_for(total, tl, hits=()):
    """The engine's long-video bed, quiet during the chant (the chant groove is added as an effect in sfx, so it
    is not ducked under the chant voice)."""
    m = _ENGINE_MUSIC(total, tl, hits)
    if tl.get("slug") != SLUG:
        return m
    a, b = chant_span(tl)
    SR = len(m) / max(total, 1e-6)
    tt = np.arange(len(m)) / SR
    gate = 1 - np.clip((tt - (a - 1.0)) / 1.0, 0, 1) * np.clip((b + 1.5 - tt) / 1.0, 0, 1)
    return m * gate[:, None]


_LF.music = music_for       # build.py imports longform after this episode: it gets the gated bed


def sfx(put, tl, kw, M):
    sc = tl["scenes"]
    n = int((tl["total"] + 3) * M.SR)
    a, b = chant_span(tl)
    groove = _chant_music(M, n, a, b, M.SR)
    put(groove[:, 0] / 1.41, 0.0, pan=-1.0)                # put() takes mono: one channel at a time
    put(groove[:, 1] / 1.41, 0.0, pan=1.0)
    t0 = chant_t0(tl)
    for beat_i, kind, what in chant_grid():               # a soft pop as each letter lands on the beat
        put(M.pop(0.09 if kind == "ph" else 0.14), t0 + beat_i * CHANT_BEAT - 0.02, pan=0.2)
    for k in KEYS:                                         # learn: the crayon while the letter is drawn, the reveal
        s0, sp = sc[k]["t0"], tl["spec"][k]
        for j, (a0, a1) in enumerate(sp["st"]):            # a soft waxy crayon rub while each stroke is written
            nz = M.band_noise(max(0.12, a1 - a0), 900, 4000, 500 + j)
            i = np.arange(len(nz))
            env = np.minimum(1, i / (0.03 * M.SR)) * np.minimum(1, (len(nz) - i) / (0.04 * M.SR)) * (0.75 + 0.25 * np.sin(i / M.SR * 2 * np.pi * 9))
            put(nz * env * 0.02, s0 + a0, pan=-0.2)
        at = s0 + sp["at"]
        put(M.whoosh(0.16), at - 0.25, pan=0.35)
        put(M.ding(0.1), at, pan=0.35)
        if "sub_at" in sp:
            put(M.pop(0.12), s0 + sp["sub_at"] + 0.1, pan=0.25)
    for r in range(len(ROWS) - 1):                         # row done: a little fanfare of pops
        s0 = sc[f"rd{r + 1}"]["t0"]
        for i in range(len(ROW_KEYS[r])):
            put(M.pop(0.1), s0 + 0.35 + i * 0.09, pan=-0.4 + 0.2 * i)
        put(M.ding(0.12), s0 + 0.9)
    for q, *_ in QUIZ:                                     # quiz: tick-tock 3-2-1, then a ding
        rv = tl["lines"][sc[q]["line"] + 1]["s"] - 0.05
        put(M.pop(0.13), sc[q]["t0"] + 0.3)
        for i in range(3):
            put(M.click(0.3 if i % 2 == 0 else 0.22), rv - 3 + i, pan=0.3 * (-1) ** i)
        put(M.ding(0.15), rv)
    y0 = tl["lines"][sc["yaad"]["line"] + 1]["s"] + YAAD_LEAD  # yaad rakho: a pop on every letter
    for tt in yaad_times():
        put(M.pop(0.09), y0 + tt - 0.03, pan=0.2)
    lk, sb = kw(tl, "end", "like") - 0.2, kw(tl, "end", "subscribe") - 0.25
    put(M.pop(0.15), lk)
    put(M.click(0.4), lk + 0.75)
    put(M.pop(0.15), sb)
    put(M.click(0.4), sb + 0.7)
