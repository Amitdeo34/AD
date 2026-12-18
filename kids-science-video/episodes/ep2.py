"""Episode 2: "Hamara Sharir Aisa Kyun Karta Hai?" (7 body questions).

Each line: (section, caption in Roman Hinglish, voice text in Devanagari).
The voice text is written in Devanagari so the Hindi voice pronounces the
Hinglish naturally; English words are spelled the way they are spoken.
"""
import math

TITLE = "Chiku ke 7 Body Sawaal"
OUT_NAME = "chiku_body_sawaal.mp4"
MUSIC_STYLE = 2         # make_music.py style: different key, tempo and tune from episode 1

LINES = [
    ("intro", "Namaste dosto! Main hoon Chiku, aapka science dost robot!",
     "[excited] नमस्ते दोस्तों! मैं हूँ चिकू, आपका साइंस दोस्त रोबोट!"),
    ("intro", "Aaj hum apne sharir ke saat mazedaar sawaalon ke jawab dhoondhenge.",
     "आज हम अपने शरीर के सात मज़ेदार सवालों के जवाब ढूंढेंगे।"),
    ("intro", "Hamara sharir ek kamaal ki machine hai. Chalo shuru karte hain!",
     "हमारा शरीर एक कमाल की मशीन है। चलो शुरू करते हैं!"),

    ("sneeze", "Pehla sawaal: humein chheenk kyun aati hai?",
     "[curious] पहला सवाल: हमें छींक क्यों आती है?"),
    ("sneeze", "Jab dhool, mirch ya phoolon ka parag naak mein ghus jaata hai...",
     "जब धूल, मिर्च या फूलों का पराग नाक में घुस जाता है..."),
    ("sneeze", "...toh naak dimaag ko signal bhejti hai: isse bahar nikalo!",
     "...तो नाक दिमाग को सिग्नल भेजती है: इसे बाहर निकालो!"),
    ("sneeze", "Phir hawa ka ek tez jhonka, aachhoo! Isliye chheenkte waqt munh par rumaal rakho.",
     "फिर हवा का एक तेज़ झोंका, आछू! इसलिए छींकते वक्त मुँह पर रुमाल रखो।"),

    ("hiccup", "Doosra sawaal: hichki kyun aati hai?",
     "[curious] दूसरा सवाल: हिचकी क्यों आती है?"),
    ("hiccup", "Phephdon ke neeche ek muscle hoti hai, jiska naam hai diaphragm.",
     "फेफड़ों के नीचे एक मसल होती है, जिसका नाम है डायफ्राम।"),
    ("hiccup", "Saans lene mein ye upar-neeche hoti hai. Par bahut jaldi khaane se ye achaanak jhatka khaati hai.",
     "साँस लेने में ये ऊपर-नीचे होती है। पर बहुत जल्दी खाने से ये अचानक झटका खाती है।"),
    ("hiccup", "Hawa jhatke se andar jaati hai, gala band hota hai, aur awaaz aati hai: hic!",
     "हवा झटके से अंदर जाती है, गला बंद होता है, और आवाज़ आती है: हिक!"),

    ("goose", "Teesra sawaal: thand mein rongte khade kyun ho jaate hain?",
     "[curious] तीसरा सवाल: ठंड में रोंगटे खड़े क्यों हो जाते हैं?"),
    ("goose", "Skin par har chhote baal ki jad mein ek nanhi si muscle hoti hai.",
     "स्किन पर हर छोटे बाल की जड़ में एक नन्ही सी मसल होती है।"),
    ("goose", "Thand lagne par ye sikudti hai, baal khade ho jaate hain, aur skin par daane ban jaate hain.",
     "ठंड लगने पर ये सिकुड़ती है, बाल खड़े हो जाते हैं, और स्किन पर दाने बन जाते हैं।"),
    ("goose", "Billi ke ghane baal aise khade hokar garmi rokte hain. Hamare baal chhote hain, isliye bas daane dikhte hain!",
     "बिल्ली के घने बाल ऐसे खड़े होकर गर्मी रोकते हैं। हमारे बाल छोटे हैं, इसलिए बस दाने दिखते हैं!"),

    ("tummy", "Chautha sawaal: bhookh lagne par pet gud-gud kyun karta hai?",
     "[curious] चौथा सवाल: भूख लगने पर पेट गुड़-गुड़ क्यों करता है?"),
    ("tummy", "Hamara pet aur aantein muscles se bane hain, jo khaane ko aage dhakelte rehte hain.",
     "हमारा पेट और आँतें मसल्स से बने हैं, जो खाने को आगे धकेलते रहते हैं।"),
    ("tummy", "Pet khaali ho tab bhi ye sikudte rehte hain, aur andar ki hawa aur paani hilte hain.",
     "पेट खाली हो तब भी ये सिकुड़ते रहते हैं, और अंदर की हवा और पानी हिलते हैं।"),
    ("tummy", "Khaali pet mein ye awaaz goonjti hai, gud-gud-gud! Matlab: ab khaana do!",
     "खाली पेट में ये आवाज़ गूँजती है, गुड़-गुड़-गुड़! मतलब: अब खाना दो!"),

    ("finger", "Paanchvaa sawaal: der tak paani mein rehne se ungliyan kyun sikud jaati hain?",
     "[curious] पाँचवाँ सवाल: देर तक पानी में रहने से उँगलियाँ क्यों सिकुड़ जाती हैं?"),
    ("finger", "Ye apne aap nahi hota. Hamara nervous system skin ke neeche ki khoon ki naliyan patli kar deta hai.",
     "ये अपने आप नहीं होता। हमारा नर्वस सिस्टम स्किन के नीचे की खून की नलियाँ पतली कर देता है।"),
    ("finger", "Isse ungliyon ki skin andar khinchti hai aur us par lehrein ban jaati hain.",
     "इससे उँगलियों की स्किन अंदर खिंचती है और उस पर लहरें बन जाती हैं।"),
    ("finger", "Scientists maante hain ki ye lehrein tyre jaisi hain, aur geeli cheezein pakadne mein madad karti hain!",
     "साइंटिस्ट मानते हैं कि ये लहरें टायर जैसी हैं, और गीली चीज़ें पकड़ने में मदद करती हैं!"),

    ("bruise", "Chhathaa sawaal: chot lagne par neela nishaan kyun padta hai?",
     "[curious] छठा सवाल: चोट लगने पर नीला निशान क्यों पड़ता है?"),
    ("bruise", "Skin ke neeche bahut saari patli-patli khoon ki naliyan hoti hain.",
     "स्किन के नीचे बहुत सारी पतली-पतली खून की नलियाँ होती हैं।"),
    ("bruise", "Zor ki chot se kuch naliyan toot jaati hain, aur khoon skin ke neeche jama hokar neela dikhta hai.",
     "ज़ोर की चोट से कुछ नलियाँ टूट जाती हैं, और खून स्किन के नीचे जमा होकर नीला दिखता है।"),
    ("bruise", "Phir sharir dheere-dheere use saaf karta hai, aur nishaan hara, phir peela hokar gaayab ho jaata hai!",
     "फिर शरीर धीरे-धीरे उसे साफ़ करता है, और निशान हरा, फिर पीला होकर गायब हो जाता है!"),

    ("sweat", "Saatvaa sawaal: garmi mein pasina kyun aata hai?",
     "[curious] सातवाँ सवाल: गर्मी में पसीना क्यों आता है?"),
    ("sweat", "Hamare sharir ka taapmaan lagbhag 37 degree rehna chahiye.",
     "हमारे शरीर का तापमान लगभग सैंतीस डिग्री रहना चाहिए।"),
    ("sweat", "Garmi ya khel-kood mein skin namak wala paani bahar nikaalti hai. Yahi hai pasina.",
     "गर्मी या खेल-कूद में स्किन नमक वाला पानी बाहर निकालती है। यही है पसीना।"),
    ("sweat", "Pasina sookhte waqt sharir ki garmi saath le jaata hai. Ye hai sharir ka apna AC! Isliye khoob paani piyo.",
     "पसीना सूखते वक्त शरीर की गर्मी साथ ले जाता है। ये है शरीर का अपना एसी! इसलिए खूब पानी पियो।"),

    ("outro", "Dekha dosto? Hamara sharir har pal hamari hifaazat karta hai.",
     "[excited] देखा दोस्तों? हमारा शरीर हर पल हमारी हिफ़ाज़त करता है।"),
    ("outro", "Aaj ka sabse mazedaar sawaal kaunsa laga? Apne doston ko bhi batana.",
     "आज का सबसे मज़ेदार सवाल कौनसा लगा? अपने दोस्तों को भी बताना।"),
    ("outro", "Phir milenge naye sawaalon ke saath. Bye-bye!",
     "फिर मिलेंगे नए सवालों के साथ। बाय-बाय!"),
]

# section -> (question number, question shown on screen)
QUESTIONS = {
    "sneeze": (1, "Chheenk kyun aati hai?"),
    "hiccup": (2, "Hichki kyun aati hai?"),
    "goose": (3, "Rongte khade kyun hote hain?"),
    "tummy": (4, "Pet gud-gud kyun karta hai?"),
    "finger": (5, "Paani mein ungliyan kyun sikudti hain?"),
    "bruise": (6, "Chot ka nishaan neela kyun?"),
    "sweat": (7, "Pasina kyun aata hai?"),
}


def sfx(put, tl, fx):
    """Episode sound effects, timed to the animation in anim/ep2.js."""
    s = tl["secs"]["sneeze"]
    put(fx.whoosh(0.16), s["t0"] + s["L"][3] + 1.9 - 0.35)    # aachhoo burst
    h = tl["secs"]["hiccup"]
    for t in (h["L"][2] + 5.2, h["L"][3] + 0.3, h["L"][3] + 5.1):
        put(fx.bloop(0.16), h["t0"] + t)                      # hic!
    g = tl["secs"]["tummy"]
    put(fx.rumble(0.14, 2.6), g["t0"] + g["L"][3] + 0.3)      # gud-gud
    b = tl["secs"]["bruise"]
    put(fx.bloop(0.14), b["t0"] + b["L"][2] + 0.3)           # ball hits the arm

if __name__ == "__main__":
    v = sum(len(x[2]) for x in LINES)
    c = sum(len(x[1]) for x in LINES)
    print(f"lines={len(LINES)} voice_chars={v} caption_chars={c}")
