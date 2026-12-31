"""Short: "Chhuimui ke patte chhoone par kyun simat jaate hain?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
Facts used (checked against reliable sources):
- Chhuimui (touch-me-not, Mimosa pudica) folds its little leaflets within seconds when touched. Indiana University
  Biology Greenhouse, "Mimosa pudica" (greenhouse.biology.indiana.edu/features/fun-plants/Mimosa-pudica.html): "Its
  leaflets quickly turn inward when touched or shaken", a "rapid plant movement" that "happens quickly (usually
  under one second)". Hagihara, T. & Toyota, M. (2020), "Mechanical Signaling in the Sensitive Plant Mimosa pudica
  L.", Plants 9(5):587 (PubMed Central PMC7284940): the leaf moves "rapidly (within seconds)", it "drops and
  leaflets are folded upward".
- At the joints of the leaves sit swollen motor organs (pulvini); when touched, their special cells lose water
  quickly, so the leaf droops and folds. Hagihara & Toyota 2020 (above): pulvini are "found at the base of leaflet,
  rachilla, and petiole"; "sudden turgor loss on the extensor side of the pulvinus caused by water redistribution"
  drives the movement. Tran, D. et al. (2021), "Mechanosensitive ion channels contribute to mechanically evoked rapid
  leaflet movement in Mimosa pudica", Plant Physiology 187(3):1704-1712 (PMC8566232): the response is "dependent on
  ion fluxes leading to water movement", with sudden turgor changes in the motor cells at the base of each leaflet.
  The balloon that loses air is only a comparison for kids.
- After some time the cells fill again and the leaves open. Tran et al. 2021: the leaflets re-open after closing
  (they waited 30 minutes to "allow the leaflet to re-open"). Duke Gardens, "Sensitive plant" (Leighann Murray,
  gardens.duke.edu/garden-talk/sensitive-plant): "The amount of time the leaves stay closed varies". No exact time is
  said in the video.
- Scientists think the folding helps protect the plant from animals and insects that eat leaves. Duke Gardens
  (above): "one of the plant's primary defense mechanisms against hungry herbivores". Tran et al. 2021: a landing
  insect triggers "a rapid closing of the leaflets that drives the potential pest away". Indiana University
  (above): "one explanation is that it is a form of predatory defense, exposing the thorn-covered stems" (the reason
  is still debated, so the video says "vaigyanik maante hain").
- Twist: it also folds its leaves at night. Indiana University (above): "the sensitive plant's leaves fold up at
  night as well". Hagihara & Toyota 2020: leguminous plants open and fold leaves with the daily light cycle.
- Try it safely: in a garden or park with a grown-up, touch one leaf gently with one finger, only once, and count
  how long it takes to open. Indiana University: folding "costs the plant a great deal of energy, so please do NOT
  touch the Mimosa pudica more than once". Duke Gardens: the plant has "prickly stems". So: touch only the leaves,
  never pluck the plant, wash hands afterwards (general safety advice).
Visuals: real photos and clips (videos of chhuimui leaflets folding when touched, open leaves, a whole plant, the
pink fluffy flower heads and the reddish hairy stem, a close-up of the leaves at night) as camera moves or framed
cards, with clean drawn graphics: a DIAGRAM of the leaf joint whose cells lose water and fill again, a DRAWING of a
balloon losing air, a stopwatch, safety signs, labels, ticks, crosses and quiz cards. No faces.
Photos and clips: Wikimedia Commons (public domain / CC0, CC BY), each licence checked through the Commons API; full
credits in episodes/chhuimui_credits.txt. No photo is reused from an earlier episode.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""

TITLE = "Chhuimui ke patte chhoone par kyun simat jaate hain?"
OUT_NAME = "chhuimui_ke_patte_chhoone_par_kyun_simat_jaate_hain.mp4"
SLUG = "chhuimui"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Chhuimui ke patte chhoone par kyun simat jaate hain?",
     "छुई मुई के पत्ते छूने पर क्यों सिमट जाते हैं?"),
    ("tease", "Chhoote hi patte band! End mein quiz bhi hai!",
     "छूते ही पत्ते बंद! एंड में क्विज भी है!"),
    ("touch", "Halki si chhuan, aur second mein patte simat gaye!",
     "हल्की सी छुअन, और सेकंड में पत्ते सिमट गए!"),
    ("joint", "Patte ke jod mein khaas cells hain, chhoote hi paani nikal jaata hai!",
     "पत्ते के जोड़ में खास सेल्स हैं, छूते ही पानी निकल जाता है!"),
    ("balloon", "Hawa nikle gubbare jaisa, patta jhuk jaata hai!",
     "हवा निकले गुब्बारे जैसा, पत्ता झुक जाता है!"),
    ("reopen", "Thodi der mein paani wapas aata hai, patte phir khulte hain!",
     "थोड़ी देर में पानी वापस आता है, पत्ते फिर खुलते हैं!"),
    ("why", "Vaigyanik maante hain, yeh patte khaane waalon se bachaav hai!",
     "वैज्ञानिक मानते हैं, यह पत्ते खाने वालों से बचाव है!"),
    ("twist", "Kya aap jaante ho? Chhuimui raat ko bhi patte band karti hai, jaise so rahi ho!",
     "क्या आप जानते हो? छुई मुई रात को भी पत्ते बंद करती है, जैसे सो रही हो!"),
    ("park", "Park mein badon ke saath, ek ungli se halke chhuo, phir gino kab khule!",
     "पार्क में बड़ों के साथ, एक उंगली से हल्के छुओ, फिर गिनो कब खुले!"),
    ("safety", "Tahni par chhote kaante hain, sirf patte chhuo, paudha mat todo, haath dho lo!",
     "टहनी पर छोटे काँटे हैं, सिर्फ पत्ते छुओ, पौधा मत तोड़ो, हाथ धो लो!"),
    ("quiz", "Quiz time! Patte kyun simatte, cells ka paani nikalne se, ya hawa chalne se?",
     "क्विज टाइम! पत्ते क्यों सिमटते, सेल्स का पानी निकलने से, या हवा चलने से?"),
    ("answer", "Bilkul sahi! Paani nikalne se! Shaabaash!",
     "बिल्कुल सही! पानी निकलने से! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]
HIGHLIGHT = {"chhuimui", "patte", "chhoone", "kyun", "simat", "band", "quiz", "halki", "chhuan", "second", "bas",
             "jod", "khaas", "cells", "paani", "nikal", "hawa", "gubbare", "jhuk", "wapas", "khul",
             "vaigyanik", "bachaav", "raat", "so", "badon", "ungli", "ek", "baar", "gino", "kaante", "sirf",
             "mat", "todo", "haath", "dho", "nikalne", "hawa", "bilkul", "shaabaash"}
ASSETS = {
    "open": ("File:Mimosa pudica leaves (5731553284).jpg", "CC BY 2.0", "John Tann"),
    "close": ("File:Mimosa pudica leaves close up.jpg", "CC0", "NonNerd"),
    "flower": ("File:Mimosa pudica (sensitive plant), close-up of pink, globose flower heads, unopened buds and "
               "bipinnate leaves on a reddish, hairy stem (SaatPilot).jpg", "CC BY 4.0", "Steffen Bauer"),
    "stem": ("File:Mimosa pudica-IMG 0740.JPG", "CC BY 3.0", "C T Johansson"),
    "bush": ("File:Le Mimosa pudica 01.jpg", "CC0", "Adansonia rayanne2"),
    "soil": ("File:Mimosa pudica (2944467906).jpg", "CC BY 2.0", "Alex Lomas"),
    "night": ("File:Close-up of Sensitive Plant (Mimosa pudica) Leaves at Night.jpg", "CC BY 4.0", "HEadlot7"),
}
# Short pieces of videos, used as frames assets/chhuimui/<key>_000.jpg ... (chhuimui.js plays them)
CLIPS = {
    "foldA": ("File:Mimosa pudica leaves folding when touched 3.ogv", "CC BY 2.5", "Brandizzi"),
    "foldB": ("File:Mimosa pudica leaves folding when touched 2.ogv", "CC BY 2.5", "Brandizzi"),
}
AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {2: 11, 4: 3, 9: 11, 10: 3}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {11: 0.9}   # per-line speeds
HOLD = {"hook": 0.1, "tease": 0.1, "touch": 0.1, "joint": 0.1, "balloon": 0.1, "reopen": 0.1, "why": 0.1,
        "twist": 0.1, "park": 0.1, "safety": 0.1, "quiz": 1.25, "answer": 0.1}
def music_hits(tl, kw):
    return [kw(tl, "joint", "paani"), kw(tl, "twist", "kya")]
def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.pop(), kw(tl, "tease", "chhoote"))
    put(M.whoosh(0.12), kw(tl, "tease", "band"))
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "touch", "chhuan"))
    put(M.whoosh(0.12), kw(tl, "touch", "simat"))
    put(M.pop(), kw(tl, "joint", "jod"))
    put(M.pop(), kw(tl, "joint", "cells"))
    put(M.whoosh(0.12), kw(tl, "joint", "paani"))
    put(M.whoosh(0.12), kw(tl, "balloon", "gubbare"))
    put(M.pop(), kw(tl, "balloon", "jhuk"))
    put(M.pop(), kw(tl, "reopen", "wapas"))
    put(M.ding(0.12), kw(tl, "reopen", "khul"))
    put(M.pop(), kw(tl, "why", "vaigyanik"))
    put(M.boom(0.12), kw(tl, "why", "bachaav"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.ding(0.12), kw(tl, "twist", "raat"))
    put(M.pop(), kw(tl, "park", "badon"))
    put(M.pop(0.12), kw(tl, "park", "ungli"))
    put(M.click(0.3), kw(tl, "park", "gino"))                        # stopwatch starts
    put(M.boom(0.12), kw(tl, "safety", "kaante"))
    put(M.boom(0.12), kw(tl, "safety", "mat"))
    put(M.ding(0.12), kw(tl, "safety", "haath"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "cells"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "hawa"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
