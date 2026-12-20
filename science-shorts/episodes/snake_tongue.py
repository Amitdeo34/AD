"""Short: "Saanp baar baar jeebh kyun nikaalta hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally; numbers are
spelled out there so the voice reads them right.

Facts used (kept simple; no numbers):
  - a snake flicks its tongue to smell, not to taste: the tongue picks up tiny particles from the air and
    the ground and brings them into the mouth, where the vomeronasal (Jacobson's) organs, just above the
    palate, sense them (Kurt Schwenk, University of Connecticut, UConn Today, "Smelling in Stereo: The Real
    Reason Snakes Have Flicking, Forked Tongues", 25 June 2021: snakes "use their tongues to collect and
    transport molecules to their vomeronasal organs", "not to taste them, but to smell them"; the organs are
    "bulblike organs located just above the snake's palate, below its nose"; Andrew Durso, Utah State
    University, The Conversation, "Explainer: why do snakes flick their tongues?", 31 July 2014: "Snakes use
    their tongues for collecting chemicals from the air or ground"; "The tongue does not have receptors to
    taste or smell")
  - the tongue is forked; the two tips pick up smells from two places at once and the snake can tell which
    side smells stronger, which helps it follow scent trails of food (Schwenk 2021: snakes "separate their
    tongues tips far apart" to "sample odor molecules from two widely separated points simultaneously";
    "Each tip delivers to its own vomeronasal organ separately, allowing the snake's brain to assess
    instantly which side has the stronger smell"; "extremely useful when following scent trails left by
    potential prey or mates")
  - the organ is shown on screen as "JACOBSON ORGAN"; the voice says "a special part of the mouth"
  - safety: if you see a snake, keep away and tell a grown-up (general safety advice; nothing scary shown)
  - left out: how many flicks, the "100 times more air" figure, venom, prey animals

Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Saanp baar baar jeebh kyun nikaalta hai?"
OUT_NAME = "saanp_jeebh_kyun_nikaalta_hai.mp4"
SLUG = "snake_tongue"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Saanp baar baar jeebh kyun nikaalta hai?",
     "साँप बार बार जीभ क्यों निकालता है?"),
    ("tease", "Kya wo humein jeebh dikha raha hai? Bilkul nahi!",
     "क्या वो हमें जीभ दिखा रहा है? बिल्कुल नहीं!"),
    ("smell", "Saanp apni jeebh se soonghta hai!",
     "साँप अपनी जीभ से सूँघता है!"),
    ("collect", "Jeebh hawa aur zameen se, khushboo ke nanhe kan pakad leti hai.",
     "जीभ हवा और जमीन से, खुशबू के नन्हे कण पकड़ लेती है।"),
    ("organ", "Jeebh andar jaati hai, aur munh ke upar ka ek khaas hissa, ye khushboo pehchaan leta hai!",
     "जीभ अंदर जाती है, और मुँह के ऊपर का एक खास हिस्सा, ये खुशबू पहचान लेता है!"),
    ("twist", "Kya aap jaante ho? Saanp ki jeebh aage se do hisson mein bati hoti hai!",
     "क्या आप जानते हो? साँप की जीभ आगे से दो हिस्सों में बँटी होती है!"),
    ("fork", "Dono sire, alag alag jagah ki khushboo pakadte hain.",
     "दोनों सिरे, अलग अलग जगह की खुशबू पकड़ते हैं।"),
    ("turn", "Jis taraf khushboo tez ho, saanp usi taraf mud jaata hai!",
     "जिस तरफ खुशबू तेज हो, साँप उसी तरफ मुड़ जाता है!"),
    ("trail", "Isi tarah wo khaane ki khushboo wala raasta dhoondh leta hai!",
     "इसी तरह वो खाने की खुशबू वाला रास्ता ढूँढ लेता है!"),
    ("quiz", "Quiz time! Saanp ki jeebh swaad ke liye hai, ya soonghne ke liye?",
     "क्विज टाइम! साँप की जीभ स्वाद के लिए है, या सूँघने के लिए?"),
    ("answer", "Soonghne ke liye! Isiliye saanp baar baar jeebh nikaalta hai.",
     "सूँघने के लिए! इसीलिए साँप बार बार जीभ निकालता है।"),
    ("safe", "Saanp dikhe toh door raho, aur turant kisi bade ko batao!",
     "साँप दिखे तो दूर रहो, और तुरंत किसी बड़े को बताओ!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"saanp", "jeebh", "soonghta", "khushboo", "kan", "hawa", "zameen", "munh", "khaas", "pehchaan",
             "do", "hisson", "sire", "tez", "mud", "raasta", "khaane", "quiz", "swaad", "soonghne", "door",
             "bade", "like", "subscribe", "mazedaar"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "green": ("File:Chinese Green Snake (Cyclophiops major) 翠青蛇7.jpg", "CC BY 2.0", "Thomas Brown"),
    "garter": ("File:Common Garter Snake (35009983705).jpg", "Public domain", "USFWSmidwest"),
    "helv": ("File:AD2009Aug07 Natrix helvetica 01.jpg", "Public domain", "Bernie"),
    "ground": ("File:Duberria lutrix 239266857.jpg", "CC0", "Jimmy Whatmore"),
    "fork": ("File:AD2009Aug07 Natrix helvetica 04.jpg", "Public domain", "Bernie"),
    "grass": ("File:Grass Snake (Natrix natrix) (7159865609).jpg", "CC BY 2.0", "Thomas Brown"),
    "sand": ("File:The Grass Snake - Natrix natrix.jpg", "CC BY 3.0", "Darius Bauzys"),
    "red": ("File:Garter Snake (15682698937).jpg", "Public domain", "USFWSmidwest"),
    "vine": ("File:Oxybelis brevirostris 1.jpg", "CC BY 2.0", "Brian Gratwicke"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {0: 11, 9: 11, 11: 11}                         # per-line seeds, chosen by speech-recognition checks
F5_SPEEDS = {}                        # per-line speeds
HOLD = {"quiz": 1.6}                  # extra seconds after a scene's last line (the quiz countdown)


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "smell", "saanp"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.pop(), kw(tl, "hook", "jeebh"))
    put(M.pop(0.14), kw(tl, "hook", "kyun"), pan=0.3)                # the question
    put(M.pop(), kw(tl, "tease", "jeebh"), pan=-0.3)
    put(M.click(0.5), kw(tl, "tease", "bilkul"))                     # the big cross
    put(M.boom(0.22), kw(tl, "smell", "soonghta"))                   # the reveal
    put(M.scan(1.0, 0.05), kw(tl, "collect", "hawa"))                # smell bits drift in
    put(M.pop(), kw(tl, "collect", "zameen"), pan=0.3)
    put(M.ding(0.12), kw(tl, "collect", "pakad"))
    put(M.whoosh(0.12), kw(tl, "organ", "andar"))                    # the tongue goes in
    put(M.ding(0.14), kw(tl, "organ", "khaas"))                      # the organ lights up
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.pop(0.14), kw(tl, "twist", "kya") + 0.35)
    put(M.ding(0.14), kw(tl, "twist", "do"))
    put(M.pop(), kw(tl, "fork", "dono"), pan=-0.3)
    put(M.pop(), kw(tl, "fork", "alag"), pan=0.3)
    put(M.scan(0.8, 0.05), kw(tl, "turn", "khushboo"))
    put(M.whoosh(0.14), kw(tl, "turn", "mud"))                       # the snake turns
    put(M.scan(1.2, 0.05), kw(tl, "trail", "khushboo"))              # the trail draws on
    put(M.ding(0.14), kw(tl, "trail", "dhoondh"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(), kw(tl, "quiz", "swaad"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "soonghne"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "soonghne"))
    put(M.click(0.5), kw(tl, "safe", "door"))                        # the stop sign
    put(M.pop(), kw(tl, "safe", "bade"))
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
