"""Short: "Chamgaadad ulta kyun latakta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used:
  - bats are mammals, and the only mammals that truly fly: "Bats are the only mammals capable of sustained, flapping
    flight" (National Park Service, Yellowstone, "Bats"); "Earth's only flying mammal" (NPS, Joshua Tree, "Bats")
  - a weak start from the ground, so they hang and drop into flight: "Most bats take off by dropping from a hanging
    position, and many can't take off from the ground"; "the lightweight bones in their hind legs cannot support
    their body weight" upright (San Diego Zoo Wildlife Alliance, "Bat"); roosting upside down "facilitates flight"
    (NPS Yellowstone) -> "iske pair patle aur halke hain, zameen se seedha udna mushkil hai", "pair chhoda, neeche
    gira, aur ud gaya"
  - hanging takes almost no effort: "A special arrangement of ligaments and leg muscles allow bats to hang
    passively" (NPS Yellowstone); a tendon locking mechanism in the toes, tubercles on the flexor tendon that
    engage ridges of the tendon sheath like a ratchet, found in most bats studied (Quinn TH and Baumel JJ (1993),
    "Chiropteran tendon locking mechanism", Journal of Morphology 216(2): 197-208; NIH
    National Library of Medicine, PubMed 8515478) -> "pairon mein ek khaas lock hai", one simple line + arrows
  - they sleep like that: "When not active, bats roost upside down" (NPS Yellowstone); bats sleep during the day
    (San Diego Zoo) -> twist "chamgaadad ulta latak kar hi so jaata hai"
  - echolocation: "by producing pulses of high frequency ultrasonic sound, they can listen for the returning echoes
    to navigate" (NPS Yellowstone); "Bats whose diet consists of animal prey use echolocation to hunt"; desert bats
    eat moths, mosquitoes and beetles (NPS Joshua Tree) -> "kai chamgaadad", not all (fruit bats mostly do not)
  - India: the Indian flying fox (Pteropus medius) roosts in tall trees in India, e.g. 233 roost trees in
    Kurukshetra, Haryana (Devi R and Kumar P (2024), Journal of Threatened Taxa 16(2), Kurukshetra University);
    it is a fruit bat (frugivore); fruit-eating bats "pollinate plants and disperse seeds" (San Diego Zoo); bats
    are "dispersing seeds and pollinating flowers" (NPS Joshua Tree)
  - safety: "Avoid touching bats and see a medical professional if you may have had contact with one" (CDC,
    "Preventing Rabies from Bats"); "If you see a bat, please leave it alone" (NPS Joshua Tree)
  - ghar par dekho: "the best way to view bats is at dusk when they leave their roosts to feed on insects" (NPS,
    Lava Beds National Monument, "Bats") -> with a grown-up, from a distance
  - left out: numbers (species counts, speeds), vampire bats, rabies details

Photos and clips (Wikimedia Commons, licences checked through the Commons API; see bat_hang_credits.txt): fruit
bats (flying foxes) hanging in trees and from a cable, Indian flying foxes roosting and in flight, a bat's foot
gripping rock, small bats hanging and flying, pigeons taking off, bats in the dusk sky. Calm photos only: no
vampire bats, no close-up teeth, no bats held in hands.

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Chamgaadad ulta kyun latakta hai?"
OUT_NAME = "chamgaadad_ulta_kyun_latakta_hai.mp4"
SLUG = "bat_hang"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Chamgaadad ulta kyun latakta hai?",
     "चमगादड़ उल्टा क्यों लटकता है?"),
    ("tease", "Chamgaadad pakshi nahi hai! End mein quiz bhi hai!",
     "चमगादड़ पक्षी नहीं है! एंड में क्विज भी है!"),
    ("mammal", "Hamari tarah ek mammal hai, aur akela mammal jo sach mein udta hai!",
     "हमारी तरह एक मैमल है, और अकेला मैमल जो सच में उड़ता है!"),
    ("ground", "Iske pair patle aur halke hain, zameen se seedha udna mushkil hai!",
     "इसके पैर पतले और हल्के हैं, जमीन से सीधा उड़ना मुश्किल है!"),
    ("drop", "Isliye wo ulta latakta hai! Pair chhoda, neeche gira, aur ud gaya!",
     "इसलिए वो उल्टा लटकता है! पैर छोड़ा, नीचे गिरा, और उड़ गया!"),
    ("lock", "Pairon mein ek khaas lock hai, ungliyan band rehti hain, bina mehnat ke!",
     "पैरों में एक खास लॉक है, उंगलियां बंद रहती हैं, बिना मेहनत के!"),
    ("twist", "Kya aap jaante ho? Chamgaadad ulta latak kar hi so jaata hai!",
     "क्या आप जानते हो? चमगादड़ उल्टा लटककर ही सो जाता है!"),
    ("echo", "Andhere mein kai chamgaadad awaaz bhejkar, goonj sunkar keede pakadte hain!",
     "अंधेरे में कई चमगादड़ आवाज भेजकर, गूंज सुनकर कीड़े पकड़ते हैं!"),
    ("india", "Bharat ka Indian flying fox phal khaata hai, aur beej door door failata hai!",
     "भारत का इंडियन फ्लाइंग फॉक्स फल खाता है, और बीज दूर दूर फैलाता है!"),
    ("safe", "Chamgaadad ko kabhi haath mat lagao, bas door se dekho!",
     "चमगादड़ को कभी हाथ मत लगाओ, बस दूर से देखो!"),
    ("home", "Ghar par dekho! Shaam ko kisi bade ke saath, pedon ke upar udte chamgaadad dhoondho!",
     "घर पर देखो! शाम को किसी बड़े के साथ, पेड़ों के ऊपर उड़ते चमगादड़ ढूंढो!"),
    ("quiz", "Quiz time! Chamgaadad udne ke liye pehle kya karta hai?",
     "क्विज टाइम! चमगादड़ उड़ने के लिए पहले क्या करता है?"),
    ("answer", "Neeche girta hai, phir ud jaata hai!",
     "नीचे गिरता है, फिर उड़ जाता है!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"chamgaadad", "ulta", "latakta", "kyun", "pakshi", "nahi", "quiz", "mammal", "akela", "udta", "pair",
             "patle", "halke", "zameen", "mushkil", "chhoda", "neeche", "gira", "ud", "lock", "ungliyan", "band",
             "mehnat", "so", "andhere", "awaaz", "goonj", "keede", "bharat", "phal", "beej", "haath", "door",
             "shaam", "bade", "pedon", "girta"}
ASSETS = {
    "hang": ("File:Pteropus giganteus 001.jpg", "CC BY 2.0", "Alois Staudacher"),
    "flyorange": ("File:Pteropus giganteus 333505305.jpg", "CC BY 4.0", "sunnyjosef"),
    "wings": ("File:Under the wings.jpg", "CC0", "Trikansh sharma"),
    "pigeon": ("File:Pigeon takes off.JPG", "Public domain", "HTO"),
    "flyw": ("File:Flying fox at botanical gardens in Sydney.jpg", "CC BY 2.0", "Hasitha Tudugalle"),
    "foot": ("File:ComputerHotline - Chiroptera sp. (by) (2).jpg", "CC BY 2.0", "Thomas Bresson"),
    "sleep": ("File:A bat hanging off a roof beam.jpg", "CC BY 4.0", "Bobjgalindo"),
    "sky": ("File:Free-tailed bats.jpg", "CC BY 2.0", "dizfunkshinal"),
    "india": ("File:Indian Flying-fox imported from iNaturalist photo 208981300 on 6 April 2024.jpg", "CC BY 4.0",
              "karsten_s"),
    "ifoxfly": ("File:Great Indian Flying Fox (Bat) (40813744885).jpg", "CC BY 2.0", "Hari K Patibanda"),
    "tree": ("File:Flughund (31412266021).jpg", "CC BY 2.0", "Theo Crazzolara"),
}
CLIPS = {
    "Congress Street Bridge Bat Flight Austin.webm": ("CC BY 3.0", "Douglas Bergere"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 13}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"hook": 0.3, "mammal": 0.3, "ground": 0.3, "drop": 0.4, "lock": 0.3, "twist": 0.4, "echo": 0.3, "india": 0.3,
        "safe": 0.3, "home": 0.3, "quiz": 1.6, "answer": 0.3}


def music_hits(tl, kw):
    return [kw(tl, "drop", "ud"), kw(tl, "lock", "lock")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(0.14), kw(tl, "hook", "ulta"))
    put(M.boom(0.18), kw(tl, "hook", "kyun"))                        # the shake
    put(M.whoosh(0.12), kw(tl, "tease", "pakshi") - 0.15)            # the "?" card pulls out
    put(M.boom(0.15), kw(tl, "tease", "nahi"))                       # cross
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "mammal", "mammal"))
    put(M.ding(0.12), kw(tl, "mammal", "akela"))
    put(M.whoosh(0.1), kw(tl, "mammal", "udta"))
    put(M.scan(0.5, 0.05), kw(tl, "ground", "pair"))                 # ring on the feet
    put(M.pop(), kw(tl, "ground", "patle"), pan=-0.3)
    put(M.pop(), kw(tl, "ground", "halke"), pan=0.3)
    put(M.whoosh(0.12), kw(tl, "ground", "zameen"))                  # the pigeon card
    put(M.boom(0.15), kw(tl, "ground", "mushkil"))
    put(M.pop(), kw(tl, "drop", "chhoda"), pan=-0.3)
    put(M.whoosh(0.14), kw(tl, "drop", "neeche"))                    # the drop
    put(M.pop(), kw(tl, "drop", "gira"))
    put(M.whoosh(0.14), kw(tl, "drop", "ud"), pan=0.3)               # into flight
    put(M.ding(0.12), kw(tl, "drop", "ud") + 0.1)
    put(M.click(0.4), kw(tl, "lock", "lock") + 0.25)                 # the padlock shuts
    put(M.scan(0.6, 0.05), kw(tl, "lock", "ungliyan"))               # arrows on the toes
    put(M.ding(0.12), kw(tl, "lock", "bina"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "chamgaadad"))               # the sleeping bat card
    put(M.ding(0.12), kw(tl, "twist", "so"))
    put(M.scan(0.8, 0.05), kw(tl, "echo", "awaaz"))                  # sound rings out
    put(M.scan(0.6, 0.05), kw(tl, "echo", "goonj"))                  # echo back
    put(M.ding(0.14), kw(tl, "echo", "keede"))
    put(M.pop(), kw(tl, "india", "phal"))
    put(M.whoosh(0.12), kw(tl, "india", "beej") - 0.1)               # the flight card
    put(M.ding(0.12), kw(tl, "india", "door"))
    put(M.boom(0.15), kw(tl, "safe", "mat"))                         # big cross
    put(M.ding(0.12), kw(tl, "safe", "door"))
    put(M.pop(), kw(tl, "home", "shaam"), pan=-0.3)
    put(M.pop(), kw(tl, "home", "bade"), pan=0.3)
    put(M.ding(0.12), kw(tl, "home", "pedon"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "pehle"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "pehle") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on KOODTA?
    put(M.whoosh(0.12), kw(tl, "answer", "phir"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
