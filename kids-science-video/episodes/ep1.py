"""Episode 1: "Chiku ke 7 Science Sawaal" (sky, rainbow, rain, thunder, moon, leaf, ship).

Each line: (section, caption in Roman Hinglish, voice text in Devanagari).
The voice text is written in Devanagari so the Hindi voice pronounces the
Hinglish naturally; English words are spelled the way they are spoken.
"""
import math

TITLE = "Chiku ke 7 Science Sawaal"
OUT_NAME = "kids_science_hinglish.mp4"
MUSIC_STYLE = 1

LINES = [
    ("intro", "Namaste dosto! Main hoon Chiku, aapka science dost robot!",
     "[excited] नमस्ते दोस्तों! मैं हूँ चिकू, आपका साइंस दोस्त रोबोट!"),
    ("intro", "Aaj hum jawab denge saat aise sawaalon ke, jo har bachcha poochhta hai.",
     "आज हम जवाब देंगे सात ऐसे सवालों के, जो हर बच्चा पूछता है।"),
    ("intro", "Toh chalo, shuru karte hain!",
     "तो चलो, शुरू करते हैं!"),

    ("sky", "Pehla sawaal: aasmaan neela kyun hota hai?",
     "[curious] पहला सवाल: आसमान नीला क्यों होता है?"),
    ("sky", "Suraj ki safed roshni mein asal mein saare rang chhupe hote hain.",
     "सूरज की सफ़ेद रोशनी में असल में सारे रंग छुपे होते हैं।"),
    ("sky", "Jab ye roshni hawa se takraati hai, toh neela rang sabse zyada idhar-udhar bikhar jaata hai.",
     "जब ये रोशनी हवा से टकराती है, तो नीला रंग सबसे ज़्यादा इधर-उधर बिखर जाता है।"),
    ("sky", "Isliye jidhar bhi dekho, aasmaan neela dikhta hai!",
     "इसलिए जिधर भी देखो, आसमान नीला दिखता है!"),

    ("rainbow", "Doosra sawaal: indradhanush kaise banta hai?",
     "[curious] दूसरा सवाल: इंद्रधनुष कैसे बनता है?"),
    ("rainbow", "Baarish ke baad hawa mein paani ki chhoti-chhoti boondein hoti hain.",
     "बारिश के बाद हवा में पानी की छोटी-छोटी बूँदें होती हैं।"),
    ("rainbow", "Suraj ki roshni in boondon se guzarti hai, aur saat rangon mein bant jaati hai.",
     "सूरज की रोशनी इन बूँदों से गुज़रती है, और सात रंगों में बँट जाती है।"),
    ("rainbow", "Indradhanush hamesha suraj ki ulti taraf dikhta hai. Agli baar try karna!",
     "इंद्रधनुष हमेशा सूरज की उल्टी तरफ़ दिखता है। अगली बार ट्राई करना!"),

    ("rain", "Teesra sawaal: baarish ka paani kahan se aata hai?",
     "[curious] तीसरा सवाल: बारिश का पानी कहाँ से आता है?"),
    ("rain", "Suraj ki garmi se samundar aur nadiyon ka paani bhaap bankar upar udta hai.",
     "सूरज की गर्मी से समुंदर और नदियों का पानी भाप बनकर ऊपर उड़ता है।"),
    ("rain", "Upar thand mein ye bhaap chhoti boondein banti hai, aur baadal ban jaate hain.",
     "ऊपर ठंड में ये भाप छोटी बूँदें बनती है, और बादल बन जाते हैं।"),
    ("rain", "Jab boondein bhaari ho jaati hain, toh tip-tip baarish shuru!",
     "जब बूँदें भारी हो जाती हैं, तो टिप-टिप बारिश शुरू!"),

    ("thunder", "Chautha sawaal: bijli pehle dikhti hai, aur garaj baad mein kyun sunaai deti hai?",
     "[curious] चौथा सवाल: बिजली पहले दिखती है, और गरज बाद में क्यों सुनाई देती है?"),
    ("thunder", "Kyunki roshni bahut, bahut tez chalti hai. Aawaaz se laakhon guna tez!",
     "क्योंकि रोशनी बहुत, बहुत तेज़ चलती है। आवाज़ से लाखों गुना तेज़!"),
    ("thunder", "Bijli chamke toh ginti shuru karo. Har teen second matlab, toofan lagbhag ek kilometre door hai.",
     "बिजली चमके तो गिनती शुरू करो। हर तीन सेकंड मतलब, तूफ़ान लगभग एक किलोमीटर दूर है।"),

    ("moon", "Paanchwa sawaal: chanda mama roz apni shape kyun badalte hain?",
     "[curious] पाँचवाँ सवाल: चंदा मामा रोज़ अपनी शेप क्यों बदलते हैं?"),
    ("moon", "Chaand ki apni koi roshni nahi hoti. Wo suraj ki roshni se chamakta hai.",
     "चाँद की अपनी कोई रोशनी नहीं होती। वो सूरज की रोशनी से चमकता है।"),
    ("moon", "Chaand dharti ke chakkar lagata hai, toh roz uska chamakta hissa humein alag dikhta hai.",
     "चाँद धरती के चक्कर लगाता है, तो रोज़ उसका चमकता हिस्सा हमें अलग दिखता है।"),
    ("moon", "Amavasya se Poornima tak, ye poora khel lagbhag pandrah din ka hai!",
     "अमावस्या से पूर्णिमा तक, ये पूरा खेल लगभग पंद्रह दिन का है!"),

    ("leaf", "Chhatha sawaal: ped ke patte hare kyun hote hain?",
     "[curious] छठा सवाल: पेड़ के पत्ते हरे क्यों होते हैं?"),
    ("leaf", "Patton mein ek khaas cheez hoti hai, jiska naam hai chlorophyll.",
     "पत्तों में एक ख़ास चीज़ होती है, जिसका नाम है क्लोरोफ़िल।"),
    ("leaf", "Ye laal aur neeli roshni ko sokh leta hai, aur hare rang ko waapas bhej deta hai.",
     "ये लाल और नीली रोशनी को सोख लेता है, और हरे रंग को वापस भेज देता है।"),
    ("leaf", "Isi roshni se ped apna khaana banate hain!",
     "इसी रोशनी से पेड़ अपना खाना बनाते हैं!"),

    ("ship", "Aur aakhri sawaal: lohe ki keel paani mein doob jaati hai, toh lohe ka bada jahaz kyun nahi doobta?",
     "[curious] और आख़िरी सवाल: लोहे की कील पानी में डूब जाती है, तो लोहे का बड़ा जहाज़ क्यों नहीं डूबता?"),
    ("ship", "Jahaz andar se khokhla hota hai, aur usmein bahut saari hawa bhari hoti hai.",
     "जहाज़ अंदर से खोखला होता है, और उसमें बहुत सारी हवा भरी होती है।"),
    ("ship", "Wo apne wazan jitna paani side mein hata deta hai, aur paani use upar dhakelta hai.",
     "वो अपने वज़न जितना पानी साइड में हटा देता है, और पानी उसे ऊपर धकेलता है।"),
    ("ship", "Isi ko kehte hain buoyancy, yaani utplavan bal!",
     "इसी को कहते हैं बॉयन्सी, यानी उत्प्लावन बल!"),

    ("outro", "Toh dosto, science har jagah hai. Bas sawaal poochhte raho!",
     "[excited] तो दोस्तों, साइंस हर जगह है। बस सवाल पूछते रहो!"),
    ("outro", "Aapko kaunsa sawaal sabse achha laga? Apne doston ko bhi batana!",
     "आपको कौन सा सवाल सबसे अच्छा लगा? अपने दोस्तों को भी बताना!"),
    ("outro", "Phir milenge naye sawaalon ke saath. Bye-bye!",
     "फिर मिलेंगे नए सवालों के साथ। बाय-बाय!"),
]

# section -> (question number, question shown on screen)
QUESTIONS = {
    "sky": (1, "Aasmaan neela kyun hota hai?"),
    "rainbow": (2, "Indradhanush kaise banta hai?"),
    "rain": (3, "Baarish ka paani kahan se aata hai?"),
    "thunder": (4, "Bijli pehle, garaj baad mein kyun?"),
    "moon": (5, "Chaand roz shape kyun badalta hai?"),
    "leaf": (6, "Patte hare kyun hote hain?"),
    "ship": (7, "Lohe ka jahaz doobta kyun nahi?"),
}


def sfx(put, tl, fx):
    """Episode sound effects, timed to the animation in anim/ep1.js."""
    th = tl["secs"]["thunder"]
    t0, L = th["t0"], th["L"]
    put(fx.rumble(0.22), t0 + 0.8 + 1.6)
    put(fx.rumble(0.18), t0 + L[1] + 0.25 + 2.2)
    put(fx.rumble(0.34, 2.8), t0 + L[2] + 0.15 + 3.0)
    sh = tl["secs"]["ship"]
    put(fx.bloop(), sh["t0"] + 0.4 + math.sqrt((560 - 150) / (0.5 * 2200)))


if __name__ == "__main__":
    v = sum(len(x[2]) for x in LINES)
    c = sum(len(x[1]) for x in LINES)
    print(f"lines={len(LINES)} voice_chars={v} caption_chars={c}")
