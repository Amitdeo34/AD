"""Short: "Jhingur raat mein kyun bolta hai?" (made for kids, 5-10 years, and their parents)

Facts (said with "aksar" / kept simple for kids):
  * The chirping cricket is usually the male; he makes the sound by rubbing his front wings (forewings)
    together, not with his legs: a hard "scraper" edge on one wing rubs over a toothed vein (the "file")
    on the other wing.
  * The song attracts females and tells other males to keep away; field crickets mostly sing in the
    evening and at night.
  * A cricket's "ears" (tympana) are on its front legs, just below the knee.
  * Crickets chirp faster when it is warmer, and slower when it is cooler.
Sources:
  * UWM Field Station (University of Wisconsin-Milwaukee), "Bug of the Week: A Cache of Crickets"
    (The BugLady, 21 Apr 2014): males sing; a scraper at the base of one forewing rubs a file on the
    other; songs attract females and warn off rival males; most field crickets sing at night; "ears"
    on the front legs; chirp rate rises with temperature.
  * Australian Museum, "Grasshoppers, crickets, katydids and locusts: Order Orthoptera": crickets
    rub their wings together; a tympanum (ear) on each front leg, just below the knee.
  * NOAA, "Can crickets tell temperature? Answer is in their chirp" (chirp rate goes up as it warms).
Photos and video stills (Wikimedia Commons; licences checked on the Commons API, see
episodes/cricket_chirp_credits.txt):
  sing1  "Gryllus campestris -- Feldgrille -- Common Field-cricket.webm" (still, bottom label cropped),
         CC BY 3.0, Wolfgang Forstmeier: a male field cricket singing at his burrow, wings raised
  sing2  "Gryllus bimaculatus -- Zweifleckgrille -- Two-spotted Field-cricket.webm" (still, bottom label
         cropped), CC BY 4.0, Wolfgang Forstmeier: a male two-spotted cricket singing, wings raised
  male   "Gryllus bimaculatus. Gryllidae - Gryllinae (33247281175).jpg", CC BY 2.0, gailhampshire:
         a male (the round "mirror" on his front wing)
  female "Field Cricket. Gryllus campestris, female (45338248741).jpg", CC BY 2.0, gailhampshire
  side   "Zweifleckgrille Gryllus bimaculatus 1.jpg", CC BY 3.0, Holger Krisp: side view; the pale
         oval ear on the front leg just below the knee is visible
  sem    "Музыкальный инструмент сверчка в сканирующем электронном микроскопе.jpg", CC BY 4.0, Gribkov:
         scanning electron microscope photo of the toothed vein (file) on a cricket wing
  dusk   "Sakeham Farm at twilight.jpg", CC BY 4.0, Antiquary: a farm pond at dusk
  field  "Feldgrille Gryllus campestris 2.jpg", CC BY 4.0, Holger Krisp: a field cricket from above
"""

TITLE = 'Jhingur raat mein kyun bolta hai?'
OUT_NAME = 'jhingur_raat_mein_kyun_bolta_hai.mp4'
SLUG = 'cricket_chirp'
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Jhingur raat mein kyun bolta hai?",
     "झींगुर रात में क्यों बोलता है?"),
    ("tease", "Ye gaana nahi, ek sandesh hai! End mein quiz bhi hai!",
     "ये गाना नहीं, एक संदेश है! एंड में क्विज भी है!"),
    ("male", "Bolne wala jhingur aksar nar hota hai!",
     "बोलने वाला झींगुर अक्सर नर होता है!"),
    ("wings", "Pairon se nahi, wo apne aage ke pankh ragad kar awaaz nikaalta hai!",
     "पैरों से नहीं, वो अपने आगे के पंख रगड़कर आवाज निकालता है!"),
    ("file", "Khurachne wala kinara, doosre pankh ki daantedaar patti par ghisata hai!",
     "खुरचने वाला किनारा, दूसरे पंख की दांतेदार पट्टी पर घिसता है!"),
    ("why", "Shaam aur raat ko wo maada ko bulaata hai, aur doosre naron ko door rehne ko kehta hai!",
     "शाम और रात को वो मादा को बुलाता है, और दूसरे नरों को दूर रहने को कहता है!"),
    ("twist", "Kya aap jaante ho? Jhingur ke kaan uske pairon par hote hain!",
     "क्या आप जानते हो? झींगुर के कान उसके पैरों पर होते हैं!"),
    ("ears", "Aage ke pairon par, ghutne ke bas neeche, chhote se kaan!",
     "आगे के पैरों पर, घुटने के बस नीचे, छोटे से कान!"),
    ("warm", "Garam raaton mein jhingur jaldi jaldi bolte hain!",
     "गरम रातों में झींगुर जल्दी जल्दी बोलते हैं!"),
    ("home", "Ghar par suno! Garam shaam ko kisi bade ke saath chupchaap baitho, aur 10 second tak chirp gino!",
     "घर पर सुनो! गरम शाम को किसी बड़े के साथ चुपचाप बैठो, और दस सेकंड तक चिर्प गिनो!"),
    ("quiz", "Quiz time! Jhingur awaaz kis cheez se nikaalta hai?",
     "क्विज टाइम! झींगुर आवाज किस चीज से निकालता है?"),
    ("answer", "Apne pankh aapas mein ragad kar!",
     "अपने पंख आपस में रगड़कर!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"jhingur", "raat", "bolta", "bolte", "gaana", "sandesh", "quiz", "nar", "naron", "pairon", "pankh",
             "ragad", "awaaz", "khurachne", "kinara", "daantedaar", "patti", "maada", "bulaata", "door", "kaan",
             "ghutne", "neeche", "garam", "jaldi", "suno", "bade", "chupchaap", "10", "chirp", "cheez"}
ASSETS = {
    "sing1": ("File:Gryllus campestris -- Feldgrille -- Common Field-cricket.webm", "CC BY 3.0", "Wolfgang Forstmeier"),
    "sing2": ("File:Gryllus bimaculatus -- Zweifleckgrille -- Two-spotted Field-cricket.webm", "CC BY 4.0",
              "Wolfgang Forstmeier"),
    "male": ("File:Gryllus bimaculatus. Gryllidae - Gryllinae (33247281175).jpg", "CC BY 2.0", "gailhampshire"),
    "female": ("File:Field Cricket. Gryllus campestris, female (45338248741).jpg", "CC BY 2.0", "gailhampshire"),
    "side": ("File:Zweifleckgrille Gryllus bimaculatus 1.jpg", "CC BY 3.0", "Holger Krisp"),
    "sem": ("File:Музыкальный инструмент сверчка в сканирующем электронном микроскопе.jpg", "CC BY 4.0", "Gribkov"),
    "dusk": ("File:Sakeham Farm at twilight.jpg", "CC BY 4.0", "Antiquary"),
    "field": ("File:Feldgrille Gryllus campestris 2.jpg", "CC BY 4.0", "Holger Krisp"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 3, 1: 11, 5: 11, 9: 3}   # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {7: 0.9, 9: 0.9}           # per-line speeds
HOLD = {"hook": 0.4, "male": 0.3, "wings": 0.3, "file": 0.4, "why": 0.3, "twist": 0.4, "ears": 0.4,
        "warm": 0.3, "home": 0.3, "quiz": 1.6, "answer": 0.6}


def music_hits(tl, kw):
    return [kw(tl, "tease", "sandesh"), kw(tl, "twist", "pairon")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.scan(0.4, 0.05), kw(tl, "hook", "jhingur"))                # reticle on the cricket
    put(M.pop(0.14), kw(tl, "hook", "bolta"))                        # sound rings
    put(M.whoosh(0.12), kw(tl, "tease", "sandesh") - 0.3)            # pull-out reveal
    put(M.boom(0.15), kw(tl, "tease", "sandesh"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.whoosh(0.1), kw(tl, "male", "bolne"))                      # two photos
    put(M.ding(0.14), kw(tl, "male", "nar"))                         # NAR tag
    put(M.boom(0.15), kw(tl, "wings", "pairon"))                     # cross on the legs
    put(M.scan(0.4, 0.05), kw(tl, "wings", "pankh"))                 # glow on the wings
    put(M.pop(), kw(tl, "wings", "ragad"))
    put(M.whoosh(0.1), kw(tl, "file", "khurachne"))                  # diagram
    put(M.scan(0.6, 0.05), kw(tl, "file", "daantedaar"))             # microscope photo
    put(M.pop(0.14), kw(tl, "file", "ghisata"))
    put(M.pop(), kw(tl, "why", "maada"))
    put(M.boom(0.15), kw(tl, "why", "door"))                         # DOOR RAHO sign
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.whoosh(0.12), kw(tl, "twist", "jhingur"))
    put(M.boom(0.2), kw(tl, "twist", "pairon"))                      # PAIRON PAR slam
    put(M.scan(0.5, 0.05), kw(tl, "ears", "ghutne"))                 # zoom to the knee
    put(M.pop(), kw(tl, "ears", "kaan"))
    put(M.scan(0.5, 0.05), kw(tl, "warm", "garam"))                  # thermometer rises
    put(M.pop(0.12), kw(tl, "warm", "jaldi"))
    put(M.pop(), kw(tl, "home", "bade"))
    put(M.ding(0.12), kw(tl, "home", "10"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "cheez"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "cheez") + 0.3, pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), 0.25 + tl["scenes"]["answer"]["t0"])
    put(M.boom(0.15), 0.5 + tl["scenes"]["answer"]["t0"])           # cross on the wrong card
    put(M.pop(0.14), kw(tl, "answer", "ragad"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
