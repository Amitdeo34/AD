"""Short: "Aasmaan neela kyun hota hai?" (made for kids, 5-10 years, and their parents)

Each line: (scene, caption in Roman Hinglish, voice text in Devanagari).
The voice text is in Devanagari so the Hindi voice says the Hinglish naturally.

Facts used (kept simple, no numbers):
  - sunlight looks white but is made up of all the colours of the rainbow; a prism separates
    white light into its colours (NASA Space Place, "Why is the sky blue?")
  - light travels as waves: red light has longer waves, blue light shorter ones (NASA Space Place)
  - the tiny molecules of the air scatter blue light in all directions, much more than red
    (Rayleigh scattering: the shorter the wave, the more it is scattered), so blue light reaches
    our eyes from every part of the sky (NASA Space Place; Royal Museums Greenwich)
  - at sunrise and sunset the light passes through much more air to reach us; even more of the
    blue is scattered away and the reds, oranges and yellows come through (NASA Space Place; RMG)
  - the Moon has almost no air (virtually no atmosphere), so nothing scatters the sunlight and
    its sky looks black even in the daytime (RMG; NASA Glenn Research Center, "The Moon")
  - safety: never look straight at the Sun (said and shown whenever the Sun is in the picture)
"""

TITLE = "Aasmaan neela kyun hota hai?"
OUT_NAME = "aasmaan_neela_kyun.mp4"
SLUG = "blue_sky"
CHANNEL = "Masti Lab"
MADE_FOR_KIDS = True        # YouTube hides the bell on made-for-kids videos: no bell in the voice or end card

LINES = [
    ("hook", "Aasmaan neela kyun hota hai? Jabki dhoop toh safed dikhti hai!",
     "आसमान नीला क्यों होता है? जबकि धूप तो सफ़ेद दिखती है!"),
    ("rainbow", "Raaz ye hai: safed dhoop mein indradhanush ke saare rang chhupe hote hain!",
     "राज़ ये है: सफ़ेद धूप में इंद्रधनुष के सारे रंग छुपे होते हैं!"),
    ("prism", "Prism se guzarkar ye rang alag-alag dikhne lagte hain!",
     "प्रिज़्म से गुज़रकर ये रंग अलग अलग दिखने लगते हैं!"),
    ("waves", "Har rang ki roshni lehar jaisi chalti hai. Laal ki lehrein lambi, neele ki chhoti!",
     "हर रंग की रोशनी लहर जैसी चलती है। लाल की लहरें लंबी, नीले की छोटी!"),
    ("scatter", "Hawa ke nanhe kan neeli roshni ko laal se kahin zyada, har taraf bikher dete hain.",
     "हवा के नन्हे कण नीली रोशनी को लाल से कहीं ज़्यादा, हर तरफ़ बिखेर देते हैं।"),
    ("sky", "Isliye neeli roshni har taraf se hamari aankhon tak aati hai, aur aasmaan neela dikhta hai!",
     "इसलिए नीली रोशनी हर तरफ़ से हमारी आँखों तक आती है, और आसमान नीला दिखता है!"),
    ("path", "Subah aur shaam ko suraj neeche hota hai. Tab roshni ko bahut zyada hawa paar karni padti hai.",
     "सुबह और शाम को सूरज नीचे होता है। तब रोशनी को बहुत ज़्यादा हवा पार करनी पड़ती है।"),
    ("sunset", "Raste mein neela rang bikharkar chhoot jaata hai, aur hum tak pahunchte hain narangi aur laal!",
     "रास्ते में नीला रंग बिखरकर छूट जाता है, और हम तक पहुँचते हैं नारंगी और लाल!"),
    ("sunset", "Par yaad rakhna: suraj ko kabhi seedha mat dekhna!",
     "पर याद रखना: सूरज को कभी सीधा मत देखना!"),
    ("moon", "Aur Chaand par hawa na ke barabar hai. Isliye wahan din mein bhi aasmaan kaala dikhta hai!",
     "और चाँद पर हवा ना के बराबर है। इसलिए वहाँ दिन में भी आसमान काला दिखता है!"),
    ("cta", "Aise hi mazedaar science ke liye Masti Lab ko subscribe karo!",
     "ऐसे ही मज़ेदार साइंस के लिए मस्ती लैब को सब्सक्राइब करो!"),
]

# words to colour in the captions (lower case, matched without punctuation)
HIGHLIGHT = {"aasmaan", "neela", "safed", "dhoop", "indradhanush", "rang", "prism", "alagalag", "lehar", "laal",
             "lambi", "neele", "chhoti", "hawa", "kan", "neeli", "bikher", "taraf", "aankhon", "subah", "shaam",
             "suraj", "zyada", "narangi", "seedha", "chaand", "din", "kaala", "mazedaar", "subscribe"}

# photos from Wikimedia Commons: key -> (file title, licence, author). Only public domain, CC0 and CC BY.
# (never use the key "hand": fetch_assets.py makes a thermal copy for that key)
ASSETS = {
    "hook": ("File:Field, corn, Liechtenstein, Mountains, Alps, Vaduz, sky, clouds, landscape.jpg",
             "Public domain", "Paranoid (Wikimedia Commons user)"),
    "rainbow": ("File:Rainbow over the hills of the Karl E Mundt National Wildlife Refuge (52389103378).jpg",
                "Public domain", "Liz Julian, USFWS"),
    "prism": ("File:Prism flat rainbow (cropped).jpg", "CC0", "Kelvinsong (Wikimedia Commons user)"),
    "sky": ("File:Blue Sky with Clouds.jpg", "CC0", "Jeffrey Betts"),
    "iss": ("File:Sunset from the ISS.JPG", "Public domain", "NASA, ISS Expedition 23 crew"),
    "sunset": ("File:Sunset over the sage steppe at Seedskadee National Wildlife Refuge (51237813975).jpg",
               "Public domain", "Tom Koerner, USFWS"),
    "moon": ("File:An excellent view of the Lunar Module (LM) “Orion” and Lunar Roving Vehicle (LRV).jpg",
             "Public domain", "NASA / Charles M. Duke Jr. (AS16-107-17436)"),
}

AZURE_VOICE = "hi-IN-MadhurNeural"
F5_VOICE = "m1"                       # the series narrator
F5_SEEDS = {2: 11, 4: 11, 5: 11, 6: 11, 7: 11, 8: 42, 10: 23}   # per-line seeds, chosen by speech-recognition checks of each line
HOLD = {"sky": 0.5, "path": 0.4, "moon": 1.3}   # extra seconds after a scene's last line


def kwl(tl, scene, li, word):
    """Absolute time of a caption word in the scene's li-th line (kw only reads a scene's first line)."""
    l = tl["lines"][tl["scenes"][scene]["line"] + li]
    for w in l["words"]:
        if "".join(c for c in w["w"].lower() if c.isalnum()).startswith(word):
            return w["s"]
    return l["s"]


def music_hits(tl, kw):
    """Times for a riser + sub boom in the music: the big reveals."""
    return [kw(tl, "sky", "neela"), kw(tl, "moon", "kaala")]


def sfx(put, tl, kw, M):
    put(M.boom(0.35), 0.3)                                           # title slam
    put(M.whoosh(0.2), kw(tl, "hook", "dhoop") - 0.15, pan=0.5)      # a beam of sunlight sweeps in
    put(M.pop(), kw(tl, "rainbow", "indradhanush"))
    put(M.scan(0.8, 0.08), kw(tl, "rainbow", "saare"))               # the colours line up
    put(M.whoosh(0.18), kw(tl, "prism", "prism") - 0.1, pan=-0.4)
    put(M.ding(0.1), kw(tl, "prism", "alagalag"))
    put(M.pop(), kw(tl, "waves", "laal"))
    put(M.pop(), kw(tl, "waves", "neele"))
    put(M.scan(1.0, 0.08), kw(tl, "scatter", "hawa"))
    put(M.pop(), kw(tl, "scatter", "bikher"))
    put(M.ding(0.12), kw(tl, "sky", "aankhon"))
    put(M.whoosh(0.2), kw(tl, "path", "neeche") - 0.2, pan=-0.6)     # the sun sinks
    put(M.scan(0.9, 0.08), kw(tl, "path", "bahut"))
    put(M.pop(), kw(tl, "sunset", "narangi"))
    put(M.pop(), kw(tl, "sunset", "laal"))
    put(M.click(), kwl(tl, "sunset", 1, "suraj"))                    # safety sign
    put(M.pop(), kw(tl, "moon", "hawa"))
    put(M.click(), kw(tl, "cta", "subscribe") + 0.55)
