"""Short: "Shaam ko aasmaan laal kyun ho jaata hai?" (made for kids, 5-10 years, and their parents)
Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.
This Short is about the LONG PATH of evening light (blue_sky.py already covers why the day sky is blue and
sea_blue.py the sea); it does not repeat their prism, wave or Moon parts.
Facts used (checked against reliable sources):
- Sunlight looks white but has all the colours in it. NASA Space Place, "Why is the sky blue?" (page last updated
  3 Dec 2026): "The light from the Sun looks white. But it is really made up of all the colors of the rainbow."
- The tiny bits of the air scatter blue light the most. NASA Space Place: "Blue light is scattered in all directions
  by the tiny molecules of air in Earth's atmosphere." and "Blue is scattered more than other colors because it
  travels as shorter, smaller waves." NOAA National Weather Service, Flagstaff office, "Why Is The Sky Blue?":
  "While all colors are scattered by air molecules, violet and blue are scattered most."
- At midday the Sun is high and the light crosses less air; in the evening it crosses much more. NOAA NWS
  Flagstaff: "At sunrise and sunset, the sunlight passes through more atmosphere than during the day when the sun is
  higher in the sky."
- On the long evening path the blue is scattered out, and orange and red light are left, so the sky near the Sun
  looks red. NASA Space Place: "As the Sun gets lower in the sky, its light is passing through more of the
  atmosphere to reach you. Even more of the blue light is scattered, allowing the reds and yellows to pass straight
  through to your eyes." NOAA NWS Flagstaff: "If the path is long enough, all the blue and violet light gets
  redirected out of your line of sight." (Not claimed: that dust or haze makes it redder.)
- Twist: on Mars the sky near the setting Sun looks bluish. NASA Space Place: on Mars, "as the Sun sets, the sky
  around the Sun begins to take on a blue-gray tone." NASA/JPL-Caltech, PIA19400 "Sunset in Mars' Gale Crater"
  (Curiosity rover, Mastcam, taken 15 Apr 2015, added 8 May 2015): "Dust in the Martian atmosphere has fine particles
  that permit blue light to penetrate the atmosphere more efficiently" ... "The effect is most pronounced near
  sunset". The voice says "neela sa" (bluish).
- Safety: never look straight at the Sun, not at sunset either, and never through binoculars or a telescope.
  NASA Science, "Eclipse Safety": it is not safe to look directly at the Sun without specialized eye protection for
  solar viewing, and viewing any part of the bright Sun through binoculars or a telescope without a special-purpose
  solar filter "will instantly cause severe eye injury". (The rule here is stricter than the eclipse page on
  purpose, for children.)
- Home activity: after sunset, with a grown-up, watch how the sky colours change; do not look at the Sun.
Visuals: real photos of Indian sunsets (a red sky with palm silhouettes, a red sky over a hill, a low Sun over a
lake in Odisha, a city skyline and railway at dusk in Navi Mumbai, a red Sun over the Konkan coast), the NASA Curiosity photo of a
blue sunset on Mars, with clean drawn graphics: a DIAGRAM of white light holding all colours, a DIAGRAM of tiny air
bits scattering blue, a DIAGRAM of Earth and its air layer with a location pin (no person drawn) at noon (short
path, blue sky tint) and at sunset (long path), the blue dropping out along the long path, safety drawings (no faces), labels, ticks, crosses and quiz cards.
No smoke from fires.
Photos: Wikimedia Commons (public domain / NASA, CC0, CC BY), each licence checked through the Commons API; full
credits in episodes/sunset_red_credits.txt.
Voice notes (F5, voice m1, speed 1.05): see F5_SEEDS / F5_SPEEDS below.
The end line is the checked take from build/earth_inside/voice/f5_69_ffa1ca72.wav (seed 7, speed 1.05),
copied, not regenerated.
"""
TITLE = "Shaam ko aasmaan laal kyun ho jaata hai?"
OUT_NAME = "shaam_ko_aasmaan_laal_kyun_hota_hai.mp4"
SLUG = "sunset_red"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Shaam ko aasmaan laal kyun ho jaata hai?",
     "शाम को आसमान लाल क्यों हो जाता है?"),
    ("tease", "Raaz hai roshni ka lamba safar! End mein quiz bhi hai!",
     "राज है रोशनी का लंबा सफर! एंड में क्विज भी है!"),
    ("colours", "Sooraj ki safed roshni mein saare rang chhupe hote hain!",
     "सूरज की सफेद रोशनी में सारे रंग छुपे होते हैं!"),
    ("scatter", "Hawa ke nanhe kan neele rang ko sabse zyada bikherte hain!",
     "हवा के नन्हे कण नीले रंग को सबसे ज्यादा बिखेरते हैं!"),
    ("noon", "Dopahar mein sooraj upar, roshni ka raasta chhota, aasmaan neela!",
     "दोपहर में सूरज ऊपर, रोशनी का रास्ता छोटा, आसमान नीला!"),
    ("evening", "Shaam ko sooraj neeche, toh roshni hawa mein bahut lamba safar karti hai!",
     "शाम को सूरज नीचे, तो रोशनी हवा में बहुत लंबा सफर करती है!"),
    ("lost", "Lambe raaste mein neela rang bikharkar chhoot jaata hai!",
     "लंबे रास्ते में नीला रंग बिखरकर छूट जाता है!"),
    ("red", "Bachti hai naarangi aur laal roshni, isliye aasmaan laal dikhta hai!",
     "बचती है नारंगी और लाल रोशनी, इसलिए आसमान लाल दिखता है!"),
    ("twist", "Kya aap jaante ho? Mangal grah par shaam ko, sooraj ke paas aasmaan neela sa dikhta hai!",
     "क्या आप जानते हो? मंगल ग्रह पर शाम को, सूरज के पास आसमान नीला सा दिखता है!"),
    ("home", "Ghar par dekho! Sooraj doobne ke baad, badon ke saath aasmaan ke rang dekho!",
     "घर पर देखो! सूरज डूबने के बाद, बड़ों के साथ आसमान के रंग देखो!"),
    ("safe", "Sooraj ko kabhi seedha mat dekhna, shaam ko bhi nahi, doorbeen se bilkul nahi!",
     "सूरज को कभी सीधा मत देखना, शाम को भी नहीं, दूरबीन से बिल्कुल नहीं!"),
    ("quiz", "Quiz time! Aasmaan laal kyun, roshni ke lambe raaste se, ya sooraj ke thakne se?",
     "क्विज टाइम! आसमान लाल क्यों, रोशनी के लंबे रास्ते से, या सूरज के थकने से?"),
    ("answer", "Bilkul sahi! Roshni ke lambe raaste se! Shaabaash!",
     "बिल्कुल सही! रोशनी के लंबे रास्ते से! शाबाश!"),
    ("cta", "Video achha laga toh like karo, aur aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "वीडियो अच्छा लगा तो लाइक करो, और ऐसे ही मजेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

HIGHLIGHT = {"shaam", "aasmaan", "laal", "kyun", "raaz", "roshni", "lamba", "safar", "quiz", "sooraj", "safed",
             "saare", "rang", "hawa", "nanhe", "kan", "neele", "zyada", "bikherte", "dopahar", "upar", "raasta",
             "chhota", "neela", "neeche", "bahut", "lambe", "raaste", "bikharkar", "chhoot", "naarangi", "mangal",
             "grah", "doobne", "badon", "seedha", "mat", "nahi", "doorbeen", "bilkul", "thakne", "sahi",
             "shaabaash"}
ASSETS = {
    "red": ("File:Charming red sunset.jpg", "CC BY 2.0", "Bhaskara Rao Sunkara"),
    "lake": ("File:Bhitarkanika lakeride sunset.jpg", "Public domain", "S K Nanda"),
    "hill": ("File:India - Yelagiri Hills Adventure Camp - 25 - glorious sunset (4031762388).jpg", "CC BY 2.0",
             "McKay Savage"),
    "city": ("File:Sunset behind Dronagiri.jpg", "CC BY 4.0", "This Now"),
    "konkan": ("File:Konkan sunset.jpg", "CC BY 2.0", "Yogendra Joshi"),
    "mars": ("File:Curiosity gale crater sunset.tif", "Public domain",
             "NASA/JPL-Caltech/MSSS/Texas A&M Univ. (Curiosity rover, Mastcam)"),
}
CLIPS = {}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {1: 3, 9: 11}   # per-line seeds, chosen by speech-recognition checks (small + medium); others use the default seed 7
F5_SPEEDS = {4: 0.9, 9: 0.9}   # per-line speeds
HOLD = {"hook": 0.06, "tease": 0.06, "colours": 0.06, "scatter": 0.06, "noon": 0.06, "evening": 0.06, "lost": 0.06,
        "red": 0.06, "twist": 0.06, "home": 0.06, "safe": 0.06, "quiz": 1.25, "answer": 0.06}   # short holds keep it under 58 s


def music_hits(tl, kw):
    return [kw(tl, "red", "bachti"), kw(tl, "twist", "kya")]


def sfx(put, tl, kw, M):
    put(M.boom(0.3), 0.3)                                            # title slam
    put(M.ding(0.1), kw(tl, "hook", "kyun"))
    put(M.whoosh(0.12), kw(tl, "tease", "raaz") - 0.1)
    put(M.ding(0.12), kw(tl, "tease", "quiz"))
    put(M.pop(), kw(tl, "colours", "safed"))
    put(M.ding(0.12), kw(tl, "colours", "saare"))
    put(M.pop(), kw(tl, "scatter", "nanhe"))
    put(M.whoosh(0.12), kw(tl, "scatter", "bikherte"))
    put(M.pop(), kw(tl, "noon", "dopahar"))
    put(M.ding(0.12), kw(tl, "noon", "neela"))
    put(M.whoosh(0.12), kw(tl, "evening", "neeche"))
    put(M.pop(0.12), kw(tl, "evening", "lamba"))
    put(M.whoosh(0.14), kw(tl, "lost", "bikharkar"))
    put(M.pop(), kw(tl, "red", "bachti"))
    put(M.ding(0.14), kw(tl, "red", "laal"))
    put(M.pop(), kw(tl, "twist", "kya"))
    put(M.ding(0.14), kw(tl, "twist", "neela"))
    put(M.pop(), kw(tl, "home", "doobne"))
    put(M.ding(0.12), kw(tl, "home", "rang"))
    put(M.boom(0.12), kw(tl, "safe", "sooraj"))
    put(M.pop(0.12), kw(tl, "safe", "doorbeen"))
    put(M.boom(0.25), kw(tl, "quiz", "quiz") - 0.05)
    put(M.pop(0.12), kw(tl, "quiz", "roshni"), pan=-0.3)
    put(M.pop(0.12), kw(tl, "quiz", "sooraj"), pan=0.3)
    end = tl["lines"][tl["scenes"]["quiz"]["line"]]["e"]
    t1 = tl["scenes"]["quiz"]["t1"]
    for i in range(3):                                               # 3-2-1 countdown
        put(M.click(0.35), end + i * max(0.6, t1 - end - 0.05) / 3)
    put(M.ding(0.14), kw(tl, "answer", "bilkul") + 0.2)
    put(M.click(), kw(tl, "cta", "like") + 0.45)                     # LIKE tap
    put(M.click(), kw(tl, "cta", "subscribe") + 0.6)                 # SUBSCRIBE tap
