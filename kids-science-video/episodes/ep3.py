"""Episode 3: "Chiku ke 7 Janwar Sawaal" (7 animal questions).

Each line: (section, caption in Roman Hinglish, voice text in Devanagari).
The voice text is written in Devanagari so the Hindi voice pronounces the
Hinglish naturally; English words are spelled the way they are spoken.
A tag such as [excited] at the start sets the speaking style.
"""
import numpy as np

TITLE = "Chiku ke 7 Janwar Sawaal"
OUT_NAME = "chiku_janwar_sawaal.mp4"
MUSIC_STYLE = 3         # make_music.py style: own key, tempo and tune

LINES = [
    ("intro", "Namaste dosto! Main hoon Chiku, aapka science dost robot!",
     "[excited] नमस्ते दोस्तों! मैं हूँ चिकू, आपका साइंस दोस्त रोबोट!"),
    ("intro", "Aaj hum chalenge janwaron ki duniya mein, saat mazedaar sawaalon ke saath.",
     "आज हम चलेंगे जानवरों की दुनिया में, सात मज़ेदार सवालों के साथ।"),
    ("intro", "Janwar itne kamaal ke hote hain, aapko yakeen nahi hoga. Chalo shuru karte hain!",
     "जानवर इतने कमाल के होते हैं, आपको यकीन नहीं होगा। चलो शुरू करते हैं!"),

    ("zebra", "Pehla sawaal: zebra par kaali-safed dhaariyan kyun hoti hain?",
     "[curious] पहला सवाल: ज़ेबरा पर काली-सफ़ेद धारियाँ क्यों होती हैं?"),
    ("zebra", "Afrika mein bahut saari makkhiyan hoti hain, jo janwaron ko kaat kar khoon choosti hain.",
     "अफ़्रीका में बहुत सारी मक्खियाँ होती हैं, जो जानवरों को काटकर खून चूसती हैं।"),
    ("zebra", "Scientists ne dekha ki dhaariyon par makkhiyan confuse ho jaati hain, aur theek se baith hi nahi paatin!",
     "साइंटिस्ट्स ने देखा कि धारियों पर मक्खियाँ कन्फ्यूज़ हो जाती हैं, और ठीक से बैठ ही नहीं पातीं!"),
    ("zebra", "Aur suno: har zebra ki dhaariyan alag hoti hain, bilkul hamare fingerprint jaisi!",
     "और सुनो: हर ज़ेबरा की धारियाँ अलग होती हैं, बिल्कुल हमारे फ़िंगरप्रिंट जैसी!"),

    ("purr", "Doosra sawaal: billi ghur-ghur kyun karti hai?",
     "[curious] दूसरा सवाल: बिल्ली घुर-घुर क्यों करती है?"),
    ("purr", "Billi ke gale mein chhoti muscles hoti hain, jo saans lete aur chhodte waqt tez-tez kaanpti hain.",
     "बिल्ली के गले में छोटी मसल्स होती हैं, जो साँस लेते और छोड़ते वक्त तेज़-तेज़ काँपती हैं।"),
    ("purr", "Isi kampan se aati hai ye pyaari awaaz: ghurrr... Matlab: main khush hoon!",
     "इसी कंपन से आती है ये प्यारी आवाज़: घुर्रर... मतलब: मैं खुश हूँ!"),
    ("purr", "Billi ke chhote bachche bhi ghur-ghur karke maa ko batate hain: sab theek hai!",
     "बिल्ली के छोटे बच्चे भी घुर-घुर करके माँ को बताते हैं: सब ठीक है!"),

    ("owl", "Teesra sawaal: ullu raat ke andhere mein kaise dekh leta hai?",
     "[curious] तीसरा सवाल: उल्लू रात के अंधेरे में कैसे देख लेता है?"),
    ("owl", "Ullu ki aankhein bahut badi hoti hain, aur unmein kam roshni pakadne wale lakhon cells hote hain.",
     "उल्लू की आँखें बहुत बड़ी होती हैं, और उनमें कम रोशनी पकड़ने वाले लाखों सेल्स होते हैं।"),
    ("owl", "Par ye aankhein ghoom nahi sakti! Isliye ullu apni gardan ghuma leta hai, lagbhag teen-chauthai chakkar tak!",
     "पर ये आँखें घूम नहीं सकतीं! इसलिए उल्लू अपनी गर्दन घुमा लेता है, लगभग तीन-चौथाई चक्कर तक!"),
    ("owl", "Aur uske kaan itne tez hain ki ghaas mein chooha chale, toh bhi sun leta hai!",
     "और उसके कान इतने तेज़ हैं कि घास में चूहा चले, तो भी सुन लेता है!"),

    ("giraffe", "Chautha sawaal: giraffe ki gardan itni lambi kyun hoti hai?",
     "[curious] चौथा सवाल: जिराफ़ की गर्दन इतनी लंबी क्यों होती है?"),
    ("giraffe", "Lambi gardan se giraffe oonche pedon ki pattiyan kha leta hai, jahan doosre janwar pahunch hi nahi paate.",
     "लंबी गर्दन से जिराफ़ ऊँचे पेड़ों की पत्तियाँ खा लेता है, जहाँ दूसरे जानवर पहुँच ही नहीं पाते।"),
    ("giraffe", "Uski neeli-kaali zubaan bhi bahut lambi hai, kaante wale pedon se pattiyan todne ke liye!",
     "उसकी नीली-काली ज़ुबान भी बहुत लंबी है, काँटे वाले पेड़ों से पत्तियाँ तोड़ने के लिए!"),
    ("giraffe", "Aur mazedaar baat: uski gardan mein bhi bas saat haddiyan hain, bilkul hamari tarah! Bas har haddi bahut lambi hai.",
     "और मज़ेदार बात: उसकी गर्दन में भी बस सात हड्डियाँ हैं, बिल्कुल हमारी तरह! बस हर हड्डी बहुत लंबी है।"),

    ("fish", "Paanchvaa sawaal: machhli paani ke andar saans kaise leti hai?",
     "[curious] पाँचवाँ सवाल: मछली पानी के अंदर साँस कैसे लेती है?"),
    ("fish", "Paani mein bhi oxygen ghuli hoti hai, bas aankhon se dikhti nahi.",
     "पानी में भी ऑक्सीजन घुली होती है, बस आँखों से दिखती नहीं।"),
    ("fish", "Machhli munh se paani andar leti hai, aur paani uske gills se hokar bahar nikalta hai.",
     "मछली मुँह से पानी अंदर लेती है, और पानी उसके गिल्स से होकर बाहर निकलता है।"),
    ("fish", "Gills paani se oxygen chhaan lete hain, jaise chhalni! Isliye machhli ko hamesha saaf paani chahiye.",
     "गिल्स पानी से ऑक्सीजन छान लेते हैं, जैसे छलनी! इसलिए मछली को हमेशा साफ़ पानी चाहिए।"),

    ("trunk", "Chhathaa sawaal: haathi apni soond se kya-kya karta hai?",
     "[curious] छठा सवाल: हाथी अपनी सूंड से क्या-क्या करता है?"),
    ("trunk", "Soond asal mein haathi ki naak aur upar wala honth hai, jo milkar ek lamba haath ban gaye.",
     "सूंड असल में हाथी की नाक और ऊपर वाला होंठ है, जो मिलकर एक लंबा हाथ बन गए।"),
    ("trunk", "Isse wo saans leta hai, soonghta hai, aur ek baar mein kai litre paani bharkar munh mein daal leta hai!",
     "इससे वो साँस लेता है, सूँघता है, और एक बार में कई लीटर पानी भरकर मुँह में डाल लेता है!"),
    ("trunk", "Soond mein hazaaron muscles hain, isliye wo bhaari lakdi bhi utha leta hai aur chhota sa phool bhi!",
     "सूंड में हज़ारों मसल्स हैं, इसलिए वो भारी लकड़ी भी उठा लेता है और छोटा सा फूल भी!"),

    ("dog", "Saatvaa sawaal: kutta zubaan bahar nikaal kar haanfta kyun hai?",
     "[curious] सातवाँ सवाल: कुत्ता ज़ुबान बाहर निकालकर हाँफता क्यों है?"),
    ("dog", "Yaad hai, hum pasine se thande hote hain? Par kutte ko pasina bahut kam aata hai, bas panjon par.",
     "याद है, हम पसीने से ठंडे होते हैं? पर कुत्ते को पसीना बहुत कम आता है, बस पंजों पर।"),
    ("dog", "Isliye wo zubaan bahar nikaal kar tez-tez saans leta hai.",
     "इसलिए वो ज़ुबान बाहर निकालकर तेज़-तेज़ साँस लेता है।"),
    ("dog", "Zubaan ka geela paani sookhte waqt garmi le jaata hai. Ye hai kutte ka cooler! Garmi mein unhe bhi paani zaroor do.",
     "ज़ुबान का गीला पानी सूखते वक्त गर्मी ले जाता है। ये है कुत्ते का कूलर! गर्मी में उन्हें भी पानी ज़रूर दो।"),

    ("outro", "Dekha dosto? Har janwar ke paas apni ek khaas taakat hoti hai.",
     "[excited] देखा दोस्तों? हर जानवर के पास अपनी एक ख़ास ताक़त होती है।"),
    ("outro", "Aapko kaunsa janwar sabse achha laga? Apne doston ko bhi batana.",
     "आपको कौनसा जानवर सबसे अच्छा लगा? अपने दोस्तों को भी बताना।"),
    ("outro", "Phir milenge naye sawaalon ke saath. Bye-bye!",
     "फिर मिलेंगे नए सवालों के साथ। बाय-बाय!"),
]

# section -> (question number, question shown on screen)
QUESTIONS = {
    "zebra": (1, "Zebra par dhaariyan kyun?"),
    "purr": (2, "Billi ghur-ghur kyun karti hai?"),
    "owl": (3, "Ullu raat mein kaise dekhta hai?"),
    "giraffe": (4, "Giraffe ki gardan lambi kyun?"),
    "fish": (5, "Machhli saans kaise leti hai?"),
    "trunk": (6, "Haathi soond se kya karta hai?"),
    "dog": (7, "Kutta haanfta kyun hai?"),
}


# ---------------------------------------------------------------- sound effects
def buzz(fx, amp=0.05, seconds=2.2):
    """A fly buzzing past: a wobbling saw tone that comes and goes."""
    n = int(seconds * fx.SR)
    t = np.arange(n) / fx.SR
    f = 230 + 25 * np.sin(2 * np.pi * 7 * t) + 40 * np.sin(2 * np.pi * 0.9 * t)
    ph = np.cumsum(f) / fx.SR
    saw = 2 * (ph % 1) - 1
    e = np.sin(np.pi * t / seconds) ** 2 * (0.7 + 0.3 * np.sin(2 * np.pi * 1.7 * t))
    return amp * saw * e


def purr(fx, amp=0.18, seconds=3.0):
    """A cat's purr: low noise pulsing about 25 times a second, in breaths."""
    x = fx.noise(seconds, 40, 400, 13)
    t = np.arange(len(x)) / fx.SR
    pulse = 0.5 + 0.5 * np.sin(2 * np.pi * 25 * t)
    breath = 0.55 + 0.45 * np.sin(2 * np.pi * 0.7 * t - 1.2)
    e = np.clip(t / 0.3, 0, 1) * np.clip((seconds - t) / 0.4, 0, 1)
    return amp * x * pulse * breath * e


def splash(fx, amp=0.14):
    x = fx.noise(1.0, 800, 6000, 21)
    t = np.arange(len(x)) / fx.SR
    return amp * x * np.clip(t / 0.02, 0, 1) * np.exp(-t / 0.25)


def sfx(put, tl, fx):
    """Episode sound effects, timed to the animation in anim/ep3.js."""
    z = tl["secs"]["zebra"]
    put(buzz(fx, 0.045, 2.4), z["t0"] + z["L"][1] + 0.6)          # flies arrive
    put(buzz(fx, 0.04, 2.0), z["t0"] + z["L"][2] + 1.0)           # confused flies
    p = tl["secs"]["purr"]
    put(purr(fx, 0.2, 3.2), p["t0"] + p["L"][2] + 0.2)            # ghurrr
    o = tl["secs"]["owl"]
    put(fx.whoosh(0.07), o["t0"] + o["L"][2] + 2.2)               # head turns
    f = tl["secs"]["fish"]
    for k in range(4):
        put(fx.bloop(0.08), f["t0"] + f["L"][0] + 1.0 + k * 0.45)  # bubbles
    tr = tl["secs"]["trunk"]
    put(splash(fx, 0.12), tr["t0"] + tr["L"][2] + 4.6)            # trunk shower
    d = tl["secs"]["dog"]
    put(fx.chime(0.08), d["t0"] + d["L"][3] + 4.6)                # water bowl


if __name__ == "__main__":
    import re
    v = sum(len(re.sub(r"\[.*?\]", "", x[2]).strip()) for x in LINES)
    c = sum(len(x[1]) for x in LINES)
    print(f"lines={len(LINES)} voice_chars={v} caption_chars={c} est_voice_s={v / 12.3:.0f}")
