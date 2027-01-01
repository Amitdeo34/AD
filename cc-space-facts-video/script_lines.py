"""Narration for "Space ke 8 hairaan kar dene wale facts".

Each line: (section, Roman Hinglish caption, Devanagari voice text).
The caption is what viewers read; the voice text is what the AI voice speaks
(Devanagari gives correct Hindi pronunciation). Keep both in step.
"""

LINES = [
    ("intro", "Raat ke aasman mein jo taare dikhte hain,",
     "रात के आसमान में जो तारे दिखते हैं,"),
    ("intro", "wo is universe ka bas ek chhota sa hissa hain.",
     "वो इस universe का बस एक छोटा सा हिस्सा हैं।"),
    ("intro", "Aaj dekhenge Hubble aur James Webb telescope ki asli footage,",
     "आज देखेंगे Hubble और James Webb telescope की असली footage,"),
    ("intro", "aur jaanenge space ke 8 aise facts jo aapko hairaan kar denge.",
     "और जानेंगे space के आठ ऐसे facts जो आपको हैरान कर देंगे।"),

    ("andromeda", "Fact number 1: ye hai Andromeda, hamari padosi galaxy.",
     "Fact number एक: ये है Andromeda, हमारी पड़ोसी galaxy।"),
    ("andromeda", "Ye humse lagbhag 25 lakh light year door hai.",
     "ये हमसे लगभग पच्चीस लाख light year दूर है।"),
    ("andromeda", "Yaani aaj jo roshni aap dekh rahe ho, wo 25 lakh saal pehle chali thi.",
     "यानी आज जो रोशनी आप देख रहे हो, वो पच्चीस लाख साल पहले चली थी।"),
    ("andromeda", "Isme lagbhag 1 trillion taare hain — har chamakta point ek suraj hai.",
     "इसमें लगभग एक trillion तारे हैं, हर चमकता point एक सूरज है।"),

    ("crab", "Fact number 2: ye Crab Nebula hai — ek taare ka dhamaka.",
     "Fact number दो: ये Crab Nebula है, एक तारे का धमाका।"),
    ("crab", "Saal 1054 mein China ke astronomers ne aasman mein ek naya taara dekha.",
     "साल दस सौ चौवन में China के astronomers ने आसमान में एक नया तारा देखा।"),
    ("crab", "Wo itna chamakdaar tha ki 23 din tak din ke ujaale mein bhi dikhta raha.",
     "वो इतना चमकदार था कि तेईस दिन तक दिन के उजाले में भी दिखता रहा।"),
    ("crab", "Iske beech mein ek pulsar hai, jo ek second mein 30 baar ghoomta hai!",
     "इसके बीच में एक pulsar है, जो एक second में तीस बार घूमता है!"),

    ("pillars", "Fact number 3: inhe kehte hain Pillars of Creation.",
     "Fact number तीन: इन्हें कहते हैं Pillars of Creation।"),
    ("pillars", "Gas aur dhool ke ye khambe humse 6,500 light year door hain.",
     "गैस और धूल के ये खंभे हमसे साढ़े छह हज़ार light year दूर हैं।"),
    ("pillars", "Sabse lamba khamba lagbhag 4 light year ka hai.",
     "सबसे लंबा खंभा लगभग चार light year का है।"),
    ("pillars", "Matlab roshni ko bhi iske ek sire se doosre tak jaane mein 4 saal lagte hain.",
     "मतलब रोशनी को भी इसके एक सिरे से दूसरे सिरे तक जाने में चार साल लगते हैं।"),
    ("pillars", "Aur inke andar aaj bhi naye taare janam le rahe hain.",
     "और इनके अंदर आज भी नए तारे जन्म ले रहे हैं।"),

    ("jupiter", "Fact number 4: ye laal dhabba Jupiter ka Great Red Spot hai.",
     "Fact number चार: ये लाल धब्बा Jupiter का Great Red Spot है।"),
    ("jupiter", "Ye ek toofan hai — itna bada ki poori Earth isme sama jaaye.",
     "ये एक तूफ़ान है, इतना बड़ा कि पूरी Earth इसमें समा जाए।"),
    ("jupiter", "Aur ye 150 saal se bhi zyada samay se lagataar chal raha hai.",
     "और ये डेढ़ सौ साल से भी ज़्यादा समय से लगातार चल रहा है।"),
    ("aurora", "Jupiter ke pole par ye neeli roshni aurora hai —",
     "Jupiter के pole पर ये नीली रोशनी aurora है,"),
    ("aurora", "Earth ke aurora se sainkdon guna zyada taaqatwar!",
     "Earth के aurora से सैकड़ों गुना ज़्यादा ताक़तवर!"),

    ("saturn", "Fact number 5: Saturn ki density paani se bhi kam hai.",
     "Fact number पाँच: Saturn की density पानी से भी कम है।"),
    ("saturn", "Agar itna bada bathtub hota, to Saturn usme tairne lagta!",
     "अगर इतना बड़ा bathtub होता, तो Saturn उसमें तैरने लगता!"),
    ("saturn", "Iske rings lakhon kilometre mein phaile hain,",
     "इसके rings लाखों किलोमीटर में फैले हैं,"),
    ("saturn", "par zyadatar jagah sirf 10 metre ke aas paas mote hain.",
     "पर ज़्यादातर जगह सिर्फ़ दस मीटर के आसपास मोटे हैं।"),

    ("enceladus", "Fact number 6: Saturn ka chhota sa chaand, Enceladus.",
     "Fact number छह: Saturn का छोटा सा चाँद, Enceladus।"),
    ("enceladus", "Iski barf ke neeche ek poora samundar chhupa hai.",
     "इसकी बर्फ़ के नीचे एक पूरा समुंदर छुपा है।"),
    ("enceladus", "Aur ye space mein paani ke fawware chhodta hai.",
     "और ये space में पानी के फव्वारे छोड़ता है।"),
    ("enceladus", "James Webb ne ek fawwara dekha jo 9,600 kilometre lamba tha!",
     "James Webb ने एक फव्वारा देखा जो नौ हज़ार छह सौ किलोमीटर लंबा था!"),

    ("phobos", "Fact number 7: ye Mars hai, aur ye chhota sa point uska chaand Phobos.",
     "Fact number सात: ये Mars है, और ये छोटा सा point उसका चाँद Phobos।"),
    ("phobos", "Phobos har 100 saal mein lagbhag 1.8 metre Mars ke paas aa raha hai.",
     "Phobos हर सौ साल में लगभग एक दशमलव आठ मीटर Mars के पास आ रहा है।"),
    ("phobos", "3 se 5 crore saal baad ye ya to Mars se takra jayega,",
     "तीन से पाँच करोड़ साल बाद ये या तो Mars से टकरा जाएगा,"),
    ("phobos", "ya toot kar Mars ke chaaron taraf ek ring ban jayega.",
     "या टूटकर Mars के चारों तरफ़ एक ring बन जाएगा।"),

    ("blackhole", "Fact number 8: hamari galaxy ke beech mein ek supermassive black hole hai.",
     "Fact number आठ: हमारी galaxy के बीच में एक supermassive black hole है।"),
    ("blackhole", "Naam hai Sagittarius A star, aur wazan Suraj se 40 lakh guna.",
     "नाम है Sagittarius A star, और वज़न सूरज से चालीस लाख गुना।"),
    ("blackhole", "Iske paas se roshni bhi bach kar nahi nikal sakti.",
     "इसके पास से रोशनी भी बचकर नहीं निकल सकती।"),

    ("outro", "Aur ye dekho — is ek tasveer mein hazaron galaxies hain.",
     "और ये देखो, इस एक तस्वीर में हज़ारों galaxies हैं।"),
    ("outro", "Har galaxy mein arabon taare, aur universe mein arabon galaxies.",
     "हर galaxy में अरबों तारे, और universe में अरबों galaxies।"),
    ("outro", "Is vishaal universe mein hum kitne chhote hain, hai na?",
     "इस विशाल universe में हम कितने छोटे हैं, है ना?"),
    ("outro", "Aapko kaunsa fact sabse hairaan kar gaya? Comment mein batana.",
     "आपको कौनसा fact सबसे हैरान कर गया? Comment में बताना।"),
    ("outro", "Video accha laga to like aur subscribe zaroor karna.",
     "Video अच्छा लगा तो like और subscribe ज़रूर करना।"),
    ("outro", "Milte hain agle video mein. Bye bye!",
     "मिलते हैं अगले video में। Bye bye!"),
]

if __name__ == "__main__":
    voice = sum(len(v) for _, _, v in LINES)
    cap = sum(len(c) for _, c, _ in LINES)
    print(f"lines={len(LINES)} voice_chars={voice} caption_chars={cap}")
