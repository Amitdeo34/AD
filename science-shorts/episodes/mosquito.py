"""Short: "Machhar aapko hi zyada kyun kaatte hain?"

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts checked against:
  - only female mosquitoes bite; they need blood protein to make eggs
  - they track exhaled CO2 from about 10 m away, then body heat and skin odour up close
  - De Obaldia et al., Cell 2022: people with more carboxylic acids on their skin
    (made from skin oil, with skin microbes) stayed "mosquito magnets" for years;
    the most attractive person was about 100 times more attractive than the least
  - sweat, exercise (more CO2 and heat) and dark clothing raise attraction
  - mosquitoes are weak fliers; a fan cuts the number that land
"""

TITLE = "Machhar aapko hi zyada kyun kaatte hain?"
OUT_NAME = "machhar_aapko_hi_kyun.mp4"
SLUG = "mosquito"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = False       # general audience: the end card may mention the bell

LINES = [
    ("hook", "Machhar aapko hi sabse zyada kyun kaatte hain? Jawab aapki skin mein chhupa hai.",
     "मच्छर आपको ही सबसे ज़्यादा क्यों काटते हैं? जवाब आपकी स्किन में छुपा है।"),
    ("female", "Sabse pehle, sirf maada machhar kaatti hai. Ande banane ke liye use khoon ka protein chahiye.",
     "सबसे पहले, सिर्फ़ मादा मच्छर काटती है। अंडे बनाने के लिए उसे खून का प्रोटीन चाहिए।"),
    ("co2", "Wo aapki saans ki carbon dioxide ko das meter door se pehchaan leti hai.",
     "वो आपकी साँस की कार्बन डाइऑक्साइड को दस मीटर दूर से पहचान लेती है।"),
    ("heat", "Paas aakar wo aapke sharir ki garmi dekhti hai, bilkul thermal camera ki tarah.",
     "पास आकर वो आपके शरीर की गर्मी देखती है, बिल्कुल थर्मल कैमरा की तरह।"),
    ("smell", "Aur phir aati hai asli wajah: aapki skin ki khushboo.",
     "और फिर आती है असली वजह: आपकी स्किन की खुशबू।"),
    ("magnet", "Skin ka tel aur bacteria milkar kuch khaas acid banate hain. Jinki skin par ye zyada hote hain, wo machharon ke liye magnet ban jaate hain.",
     "स्किन का तेल और बैक्टीरिया मिलकर कुछ ख़ास एसिड बनाते हैं। जिनकी स्किन पर ये ज़्यादा होते हैं, वो मच्छरों के लिए मैग्नेट बन जाते हैं।"),
    ("extra", "Pasina, tez saansein aur gehre rang ke kapde, ye sab aapko aur nishaane par laate hain.",
     "पसीना, तेज़ साँसें और गहरे रंग के कपड़े, ये सब आपको और निशाने पर लाते हैं।"),
    ("tips", "Bachna hai? Halke rang ke kapde pehno aur pankha chalao, kyunki machhar tez hawa mein theek se ud nahi paate.",
     "बचना है? हल्के रंग के कपड़े पहनो और पंखा चलाओ, क्योंकि मच्छर तेज़ हवा में ठीक से उड़ नहीं पाते।"),
    ("cta", "Aise hi science ke raaz jaanne ke liye Masti Lab ko subscribe karo aur bell icon dabao!",
     "ऐसे ही साइंस के राज़ जानने के लिए मस्ती लैब को सब्सक्राइब करो और बेल आइकन दबाओ!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"sirf", "maada", "protein", "carbon", "dioxide", "das", "meter", "garmi", "thermal", "camera",
             "asli", "khushboo", "acid", "magnet", "pasina", "gehre", "kapde", "halke", "pankha", "subscribe", "bell",
             "aapko", "skin"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
ASSETS = {
    "hook": ("File:Aedes aegypti CDC9176.tif", "Public domain", "James Gathany, CDC"),
    "female": ("File:Anopheles gambiae mosquito feeding (CDC PHIL 1354).jpg", "Public domain", "James Gathany, CDC"),
    "male": ("File:Antennae of male Culex pipiens (52126445441) (cropped).jpg", "CC BY 2.0", "Sajin Raj K"),
    "night": ("File:Sleep 120403-F-NW323-512.jpg", "Public domain", "Tech. Sgt. Denoris Mickle, U.S. Air Force"),
    "hand": ("File:Aedes aegypti CDC8936.tif", "Public domain", "James Gathany, CDC"),
    "skin": ("File:Anopheles-sinensis.png", "Public domain", "James Gathany, CDC"),
    "magnet": ("File:Mosquito on human skin.jpg", "CC0", "James Gathany, CDC"),
    "runner": ("File:Mud, Sweat and Tears, Runners temper their mettle during MARSOC Mud Run 140426-M-ZB219-259.jpg", "Public domain", "Sgt. Paul Peterson, U.S. Marine Corps"),
    "fan": ("File:06 Rotating Ceiling fan at 25th of a second.JPG", "CC0", "Veera.sj"),
    "end": ("File:Aedes aegypti CDC9180.tif", "Public domain", "James Gathany, CDC"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # deep male narrator
F5_SEEDS = {6: 11, 7: 23}              # seeds checked by speech recognition (seed 7 dropped/slurred a word)
HOLD = {"magnet": 0.9, "extra": 0.3}     # extra seconds after a scene's last line


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "smell", "asli"), kw(tl, "magnet", "magnet")]


def sfx(put, tl, kw, M):
    put(M.buzz(2.6, 0.06, 520, 1), 0.0, pan=-0.4)                 # a mosquito whines past during the title
    put(M.buzz(1.6, 0.04, 610, 2), 1.4, pan=0.5)
    put(M.boom(0.35), 0.3)                                          # title slam
    put(M.scan(), kw(tl, "heat", "garmi") - 0.35)                   # thermal sweep
    put(M.pop(), kw(tl, "heat", "thermal"))
    put(M.pop(), kw(tl, "co2", "das") - 0.2)
    t = kw(tl, "magnet", "jinki")                                   # swarm pulled to the skin
    for k, f in enumerate((480, 560, 640)):
        put(M.buzz(3.0, 0.035, f, 10 + k), t + 0.1 + k * 0.25, pan=(-0.6, 0.1, 0.6)[k])
    put(M.boom(0.3), kw(tl, "extra", "ye") - 0.05)                  # "nishaane par"
    put(M.pop(), kw(tl, "tips", "halke") + 0.1)
    put(M.whoosh(0.2), kw(tl, "tips", "pankha"), pan=0.5)
    put(M.click(), kw(tl, "cta", "subscribe") + 0.55)
    put(M.ding(), kw(tl, "cta", "bell") + 0.2)
