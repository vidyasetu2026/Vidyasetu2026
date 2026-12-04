const APP_URL = "https://vidyasetu2026.github.io/Vidyasetu2026/";
const ADMIN_PIN = "2026";

const i18n = {
  en: {
    tagline: "KG to 12th Smart School • CEO: Kanhaiya Tiwari", navLearn: "Study", navProgress: "Progress",
    selectClassTitle: "Select Your Stage & Class", selectClassSub: "Curriculum tailored from Pre-Primary to Senior Secondary",
    selectStream: "Select Stream:", subjectsHeading: "Available Subjects", tapSubject: "Tap any subject to start",
    modNotes: "Notes", modFiles: "PDF & Photos", modFlashcards: "Flashcards", modQuiz: "MCQ Quiz", modKids: "Kids Zone",
    progressTitle: "Student Learning Dashboard", progressSub: "Track your daily streak, quiz accuracy, and points",
    stStreak: "Study Streak", stQuizzes: "Quizzes Done", stAcc: "Accuracy", stPts: "Points"
  },
  hi: {
    tagline: "KG से 12वीं स्मार्ट स्कूल • CEO: कन्हैया तिवारी", navLearn: "पढ़ाई करें", navProgress: "प्रगति",
    selectClassTitle: "अपनी कक्षा (Class) चुनें", selectClassSub: "नर्सरी से कक्षा 12वीं तक का संपूर्ण हिंदी व अंग्रेज़ी पाठ्यक्रम",
    selectStream: "स्ट्रीम (संकाय) चुनें:", subjectsHeading: "उपलब्ध विषय (Subjects)", tapSubject: "पढ़ाई शुरू करने के लिए विषय चुनें",
    modNotes: "नोट्स", modFiles: "PDF और फोटो", modFlashcards: "फ्लैशकार्ड", modQuiz: "क्विज़ टेस्ट", modKids: "किड्स ज़ोन",
    progressTitle: "छात्र प्रगति डैशबोर्ड", progressSub: "अपनी दैनिक स्ट्रीक, क्विज़ स्कोर और पॉइंट्स देखें",
    stStreak: "दैनिक स्ट्रीक", stQuizzes: "पूर्ण क्विज़", stAcc: "सटीकता", stPts: "अंक (XP)"
  }
};

const gradeHiMap = {
  'Nursery': 'नर्सरी (Nursery)', 'LKG': 'एल.के.जी (LKG)', 'UKG': 'यू.के.जी (UKG)',
  'Class 1': 'कक्षा 1', 'Class 2': 'कक्षा 2', 'Class 3': 'कक्षा 3', 'Class 4': 'कक्षा 4', 'Class 5': 'कक्षा 5',
  'Class 6': 'कक्षा 6', 'Class 7': 'कक्षा 7', 'Class 8': 'कक्षा 8',
  'Class 9': 'कक्षा 9', 'Class 10': 'कक्षा 10', 'Class 11': 'कक्षा 11', 'Class 12': 'कक्षा 12'
};

const streamHiMap = {
  'Science': 'विज्ञान (Science)',
  'Commerce': 'वाणिज्य (Commerce)',
  'Arts': 'कला (Arts)'
};

const stages = [
  { id: 'pre', name: 'Pre-Primary', sub: 'Nursery – UKG', nameHi: 'प्री-प्राइमरी', subHi: 'नर्सरी – UKG', grades: ['Nursery', 'LKG', 'UKG'] },
  { id: 'primary', name: 'Primary', sub: 'Class 1 – 5', nameHi: 'प्राइमरी', subHi: 'कक्षा 1 – 5', grades: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'] },
  { id: 'middle', name: 'Middle', sub: 'Class 6 – 8', nameHi: 'मिडिल स्कूल', subHi: 'कक्षा 6 – 8', grades: ['Class 6', 'Class 7', 'Class 8'] },
  { id: 'senior', name: 'Secondary & Sr.', sub: 'Class 9 – 12', nameHi: 'हाईस्कूल व इंटर', subHi: 'कक्षा 9 – 12', grades: ['Class 9', 'Class 10', 'Class 11', 'Class 12'] }
];

const subjectsByStage = {
  pre: [
    { id: 'alphabets', name: 'Alphabets & Phonics', nameHi: 'वर्णमाला व शब्द (A–Z)', icon: '🔤', color: 'c-amber' },
    { id: 'numbers', name: 'Numbers & Tables', nameHi: 'गिनती व पहाड़े (1–100)', icon: '🔢', color: 'c-blue' },
    { id: 'shapes', name: 'Colors & Shapes', nameHi: 'रंग और आकृतियाँ', icon: '🎨', color: 'c-purple' },
    { id: 'rhymes', name: 'Poems, Stories & GK', nameHi: 'बोलती कविताएँ (हिंदी/EN) व GK', icon: '🧸', color: 'c-green' }
  ],
  primary: [
    { id: 'maths_pri', name: 'Mathematics', nameHi: 'गणित (Mathematics)', icon: '➕', color: 'c-blue' },
    { id: 'evs', name: 'EVS (Our World)', nameHi: 'पर्यावरण अध्ययन (EVS)', icon: '🌱', color: 'c-green' },
    { id: 'english_pri', name: 'English Grammar', nameHi: 'अंग्रेज़ी व्याकरण', icon: '📖', color: 'c-amber' },
    { id: 'gk_pri', name: 'General Knowledge', nameHi: 'सामान्य ज्ञान (GK)', icon: '🌍', color: 'c-purple' }
  ],
  middle: [
    { id: 'maths_mid', name: 'Mathematics', nameHi: 'गणित (Mathematics)', icon: '📐', color: 'c-blue' },
    { id: 'science_mid', name: 'Science', nameHi: 'विज्ञान (Science)', icon: '🔬', color: 'c-green' },
    { id: 'sst_mid', name: 'Social Science', nameHi: 'सामाजिक विज्ञान', icon: '🏛️', color: 'c-amber' },
    { id: 'english_mid', name: 'English Literature', nameHi: 'अंग्रेज़ी साहित्य व व्याकरण', icon: '✍️', color: 'c-purple' }
  ],
  senior_9_10: [
    { id: 'maths_10', name: 'Mathematics', nameHi: 'गणित (UP Board)', icon: '📊', color: 'c-blue' },
    { id: 'science_10', name: 'Science (Phy/Chem/Bio)', nameHi: 'विज्ञान (भौतिक/रसायन/जीव)', icon: '⚛️', color: 'c-green' },
    { id: 'sst_10', name: 'Social Studies', nameHi: 'सामाजिक विज्ञान', icon: '🗺️', color: 'c-amber' },
    { id: 'english_10', name: 'English Communicative', nameHi: 'अंग्रेज़ी (English)', icon: '📚', color: 'c-purple' }
  ],
  streams: {
    Science: [
      { id: 'physics', name: 'Physics', nameHi: 'भौतिक विज्ञान (Physics)', icon: '⚡', color: 'c-blue' },
      { id: 'chemistry', name: 'Chemistry', nameHi: 'रसायन विज्ञान (Chemistry)', icon: '🧪', color: 'c-green' },
      { id: 'maths_12', name: 'Mathematics', nameHi: 'गणित (Maths)', icon: '📐', color: 'c-purple' },
      { id: 'biology', name: 'Biology', nameHi: 'जीव विज्ञान (Biology)', icon: '🧬', color: 'c-amber' }
    ],
    Commerce: [
      { id: 'accountancy', name: 'Accountancy', nameHi: 'लेखाशास्त्र (Accountancy)', icon: '📒', color: 'c-green' },
      { id: 'economics', name: 'Economics', nameHi: 'अर्थशास्त्र (Economics)', icon: '📈', color: 'c-blue' },
      { id: 'bst', name: 'Business Studies', nameHi: 'व्यावसायिक अध्ययन', icon: '💼', color: 'c-amber' },
      { id: 'maths_com', name: 'Applied Maths', nameHi: 'व्यावहारिक गणित', icon: '🧮', color: 'c-purple' }
    ],
    Arts: [
      { id: 'history', name: 'History', nameHi: 'इतिहास (History)', icon: '🏺', color: 'c-amber' },
      { id: 'polsci', name: 'Political Science', nameHi: 'राजनीति विज्ञान', icon: '⚖️', color: 'c-blue' },
      { id: 'geography', name: 'Geography', nameHi: 'भूगोल (Geography)', icon: '🌐', color: 'c-green' },
      { id: 'psychology', name: 'Psychology', nameHi: 'मनोविज्ञान (Psychology)', icon: '🧠', color: 'c-purple' }
    ]
  }
};

const kgPoems = {
  english: [
    {
      title: "1. Twinkle, Twinkle, Little Star ⭐",
      text: "Twinkle, twinkle, little star,\nHow I wonder what you are!\nUp above the world so high,\nLike a diamond in the sky."
    },
    {
      title: "2. Johny, Johny, Yes Papa 🍬",
      text: "Johny, Johny, Yes Papa?\nEating sugar? No, Papa!\nTelling lies? No, Papa!\nOpen your mouth, Ha! Ha! Ha!"
    },
    {
      title: "3. Baa, Baa, Black Sheep 🐑",
      text: "Baa, baa, black sheep, have you any wool?\nYes sir, yes sir, three bags full!\nOne for the master, one for the dame,\nAnd one for the little boy who lives down the lane."
    },
    {
      title: "4. Humpty Dumpty 🥚",
      text: "Humpty Dumpty sat on a wall,\nHumpty Dumpty had a great fall.\nAll the king's horses and all the king's men,\nCouldn't put Humpty together again."
    }
  ],
  hindi: [
    {
      title: "1. मछली जल की रानी है 🐠",
      text: "मछली जल की रानी है,\nजीवन उसका पानी है।\nहाथ लगाओ तो डर जाएगी,\nबाहर निकालो तो मर जाएगी।"
    },
    {
      title: "2. चंदा मामा दूर के 🌙",
      text: "चंदा मामा दूर के,\nपुए पकाएं बूर के।\nआप खाएं थाली में,\nमुन्ने को दें प्याली में।"
    },
    {
      title: "3. आलू कचालू बेटा कहाँ गए थे 🥔",
      text: "आलू कचालू बेटा कहाँ गए थे,\nबैंगन की टोकरी में सो रहे थे।\nबैंगन ने लात मारी रो रहे थे,\nमम्मी ने प्यार किया हँस रहे थे।"
    },
    {
      title: "4. नानी तेरी मोरनी को मोर ले गए 🦚",
      text: "नानी तेरी मोरनी को मोर ले गए,\nबाकी जो बचा था काले चोर ले गए।\nखाके पीके मोटे होके चोर बैठे रेल में,\nचोरों वाला डिब्बा कट के पहुँचा सीधे जेल में।"
    }
  ]
};

const contentDB = {
  alphabets: {
    topic: "Complete A–Z Alphabets, Hindi Varnamala & Phonics",
    topicHi: "संपूर्ण A–Z वर्णमाला, हिंदी व अंग्रेज़ी शब्द",
    notes: [
      {
        title: "1. A to Z Complete Vocabulary (अंग्रेज़ी वर्णमाला व अर्थ)",
        body: "🍎 A: Apple (सेब), Ant (चींटी), Aeroplane (हवाई जहाज), Axe (कुल्हाड़ी), Alligator (मगरमच्छ)\n⚽ B: Ball (गेंद), Bat (बल्ला), Boy (लड़का), Banana (केला), Butterfly (तितली)\n🐱 C: Cat (बिल्ली), Car (कार), Cup (कप), Cow (गाय), Cake (केक)\n🐶 D: Dog (कुत्ता), Duck (बत्तख), Drum (ढोल), Doll (गुड़िया), Door (दरवाजा)\n🐘 E: Elephant (हाथी), Egg (अंडा), Engine (इंजन), Eye (आँख), Eagle (बाज)\n🐠 F: Fish (मछली), Fan (पंखा), Frog (मेंढक), Flower (फूल), Flag (झंडा)\n🍇 G: Grapes (अंगूर), Girl (लड़की), Goat (बकरी), Gun (बंदूक), Gift (उपहार)\n🏠 H: Hat (टोपी), Hen (मुर्गी), House (घर), Horse (घोड़ा), Hand (हाथ)\n🍦 I: Ice Cream (आइसक्रीम), Igloo (बर्फ का घर), Inkpot (दवात), Insect (कीड़ा), Iron (प्रेस)\n🃏 J: Jug (जग), Joker (जोकर), Jam (जैम), Jeep (जीप), Jellyfish (जेलीफिश)\n🪁 K: Kite (पतंग), King (राजा), Key (चाबी), Kangaroo (कंगारू), Kettle (केतली)\n🦁 L: Lion (शेर), Leaf (पत्ता), Lamp (दीपक), Lock (ताला), Lemon (नींबू)\n🐒 M: Monkey (बंदर), Mango (आम), Moon (चाँद), Mat (चटाई), Milk (दूध)\n🪺 N: Nest (घोंसला), Net (जाल), Nose (नाक), Nurse (नर्स), Nut (अखरोट)\n🍊 O: Orange (संतरा), Owl (उल्लू), Onion (प्याज), Ostrich (शुतुरमुर्ग), Octopus (ऑक्टोपस)\n🦚 P: Parrot (तोता), Pen (कलम), Pig (सूअर), Peacock (मोर), Pencil (पेंसिल)\n👑 Q: Queen (रानी), Quilt (रजाई), Quill (पंख), Quail (बटेर), Queue (कतार)\n🐇 R: Rabbit (खरगोश), Rose (गुलाब), Rat (चूहा), Ring (अंगूठी), Rainbow (इंद्रधनुष)\n☀️ S: Sun (सूरज), Ship (जहाज), Star (तारा), Snake (साँप), Spoon (चम्मच)\n🐅 T: Tiger (बाघ), Tree (पेड़), Top (लट्टू), Train (रेलगाड़ी), Table (मेज)\n☂️ U: Umbrella (छाता), Urn (कलश), Uniform (वर्दी), Unicorn (यूनिकॉर्न), Uncle (चाचा)\n🚐 V: Van (वैन), Violin (वायलिन), Vase (फूलदान), Vulture (गिद्ध), Vegetables (सब्जियाँ)\n⌚ W: Watch (घड़ी), Water (पानी), Wheel (पहिया), Whale (व्हेल), Window (खिड़की)\n🎄 X: Xmas Tree (क्रिसमस ट्री), Xylophone (ज़ाइलोफ़ोन), X-Ray (एक्स-रे), Fox (लोमड़ी), Box (डिब्बा)\n🐃 Y: Yak (याक), Yo-Yo (यो-यो), Yacht (नाव), Yellow (पीला), Yam (रतालू)\n🦓 Z: Zebra (ज़ेबरा), Zoo (चिड़ियाघर), Zip (ज़िप), Zero (शून्य), Zigzag (टेढ़ा-मेढ़ा)"
      },
      {
        title: "2. Vowels & Consonants (स्वर और व्यंजन — 26 अक्षर)",
        body: "• कुल अक्षर (Total Alphabets): 26 (Capital: A–Z | Small: a–z)\n• Vowels (5 स्वर): A, E, I, O, U (इनसे पहले 'An' लगता है — जैसे An Apple, An Elephant)\n• Consonants (21 व्यंजन): B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Y, Z"
      },
      {
        title: "3. Opposite Words (विलोम शब्द — UKG)",
        body: "• Big (बड़ा) × Small (छोटा) | Hot (गर्म) × Cold (ठंडा)\n• Day (दिन) × Night (रात) | Up (ऊपर) × Down (नीचे)\n• In (अंदर) × Out (बाहर) | Happy (खुश) × Sad (उदास)\n• Fast (तेज़) × Slow (धीमा) | Good (अच्छा) × Bad (बुरा)"
      }
    ],
    flashcards: [
      { front: "🍎 A is for... (A से क्या होता है?)", back: "Apple (सेब), Ant (चींटी), Aeroplane (हवाई जहाज)" },
      { front: "🐘 E is for... (E से क्या होता है?)", back: "Elephant (हाथी), Egg (अंडा), Eye (आँख)" },
      { front: "🦁 L is for... (L से क्या होता है?)", back: "Lion (शेर), Leaf (पत्ता), Lemon (नींबू)" },
      { front: "अंग्रेज़ी में कितने Vowels (स्वर) होते हैं?", back: "5 Vowels: A, E, I, O, U" },
      { front: "'Hot' (गर्म) का विलोम शब्द क्या है?", back: "Cold (ठंडा)" }
    ],
    quiz: [
      { q: "B के ठीक बाद कौन-सा अक्षर आता है?", options: ["A", "C", "D", "E"], ans: 1, exp: "क्रम: A, B, C, D!" },
      { q: "इनमें से कौन-सा एक Vowel (स्वर) है?", options: ["B", "K", "O", "M"], ans: 2, exp: "A, E, I, O, U ये 5 स्वर (Vowels) हैं।" },
      { q: "'Big' (बड़ा) का Opposite (विलोम) क्या है?", options: ["Tall", "Small (छोटा)", "Fast", "Hot"], ans: 1, exp: "Big (बड़ा) × Small (छोटा)।" }
    ]
  },
  numbers: {
    topic: "1 to 100 Counting, Number Names & Tables 2 to 10",
    topicHi: "1 से 100 गिनती, स्पेलिंग और 2 से 10 तक पहाड़े",
    notes: [
      {
        title: "1. Counting 1 to 100 (गिनती 1 से 100 तक)",
        body: "1, 2, 3, 4, 5, 6, 7, 8, 9, 10\n11, 12, 13, 14, 15, 16, 17, 18, 19, 20\n21, 22, 23, 24, 25, 26, 27, 28, 29, 30\n31, 32, 33, 34, 35, 36, 37, 38, 39, 40\n41, 42, 43, 44, 45, 46, 47, 48, 49, 50\n51, 52, 53, 54, 55, 56, 57, 58, 59, 60\n61, 62, 63, 64, 65, 66, 67, 68, 69, 70\n71, 72, 73, 74, 75, 76, 77, 78, 79, 80\n81, 82, 83, 84, 85, 86, 87, 88, 89, 90\n91, 92, 93, 94, 95, 96, 97, 98, 99, 100"
      },
      {
        title: "2. Number Names 1 to 20 (अंकों के नाम व स्पेलिंग)",
        body: "1 – One (एक) | 2 – Two (दो) | 3 – Three (तीन) | 4 – Four (चार) | 5 – Five (पाँच)\n6 – Six (छह) | 7 – Seven (सात) | 8 – Eight (आठ) | 9 – Nine (नौ) | 10 – Ten (दस)\n11 – Eleven (ग्यारह) | 12 – Twelve (बारह) | 13 – Thirteen (तेरह) | 14 – Fourteen (चौदह) | 15 – Fifteen (पंद्रह)\n16 – Sixteen (सोलह) | 17 – Seventeen (सत्रह) | 18 – Eighteen (अठारह) | 19 – Nineteen (उन्नीस) | 20 – Twenty (बीस)"
      },
      {
        title: "3. Tables of 2 to 10 (पहाड़े 2 से 10 तक)",
        body: "• 2 का पहाड़ा: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20\n• 3 का पहाड़ा: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30\n• 4 का पहाड़ा: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40\n• 5 का पहाड़ा: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50\n• 6 का पहाड़ा: 6, 12, 18, 24, 30, 36, 42, 48, 54, 60\n• 7 का पहाड़ा: 7, 14, 21, 28, 35, 42, 49, 56, 63, 70\n• 8 का पहाड़ा: 8, 16, 24, 32, 40, 48, 56, 64, 72, 80\n• 9 का पहाड़ा: 9, 18, 27, 36, 45, 54, 63, 72, 81, 90\n• 10 का पहाड़ा: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100"
      }
    ],
    flashcards: [
      { front: "12 की अंग्रेज़ी स्पेलिंग क्या है?", back: "T - W - E - L - V - E (Twelve - बारह)" },
      { front: "2 × 6 = ? (दो छक्के)", back: "12 (बारह)" },
      { front: "4 × 8 = ? (चार अट्ठे)", back: "32 (बत्तीस)" },
      { front: "5 × 9 = ? (पाँच नम्मे)", back: "45 (पैंतालीस)" }
    ],
    quiz: [
      { q: "19 के ठीक बाद कौन-सी संख्या आती है?", options: ["18", "20 (Twenty)", "21", "10"], ans: 1, exp: "19 के बाद 20 (Twenty) आता है।" },
      { q: "2 × 7 (दो सत्ते) कितना होता है?", options: ["12", "14", "16", "18"], ans: 1, exp: "2 × 7 = 14।" },
      { q: "5 × 6 (पाँच छक्के) कितना होता है?", options: ["25", "30", "35", "20"], ans: 1, exp: "5 × 6 = 30।" }
    ]
  },
  shapes: {
    topic: "Colors & 2D Shapes",
    topicHi: "रंगों और आकृतियों के नाम (हिंदी व अंग्रेज़ी)",
    notes: [
      { title: "1. Colors Name (रंगों के नाम)", body: "🔴 Red (लाल) | 🔵 Blue (नीला) | 🟡 Yellow (पीला) | 🟢 Green (हरा) | 🟠 Orange (नारंगी) | 🟣 Purple (बैंगनी) | 🩷 Pink (गुलाबी) | ⚫ Black (काला) | ⚪ White (सफ़ेद)" },
      { title: "2. Shapes Name (आकृतियों के नाम)", body: "⭕ Circle (गोला — गेंद जैसा) | 🟥 Square (वर्ग — 4 बराबर भुजाएँ) | ▭ Rectangle (आयत — किताब जैसा) | 🔺 Triangle (त्रिभुज — 3 भुजाएँ) | ⭐ Star (तारा) | 🥚 Oval (अंडाकार)" }
    ],
    flashcards: [
      { front: "3 भुजाओं वाली आकृति को क्या कहते हैं?", back: "Triangle (त्रिभुज)" },
      { front: "गेंद जैसी गोल आकृति को क्या कहते हैं?", back: "Circle (गोला)" }
    ],
    quiz: [
      { q: "एक Triangle (त्रिभुज) में कितनी भुजाएँ होती हैं?", options: ["2", "3", "4", "5"], ans: 1, exp: "त्रिभुज में 3 भुजाएँ होती हैं।" }
    ]
  },
  rhymes: {
    topic: "Talking Poems (4 English + 4 Hindi), Fruits & Animals",
    topicHi: "बोलती कविताएँ (4 हिंदी + 4 अंग्रेज़ी), फल, जानवर व GK",
    notes: [
      { title: "1. Fruits & Vegetables (फल और सब्जियाँ)", body: "• फल: Apple (सेब), Banana (केला), Mango (आम), Grapes (अंगूर), Orange (संतरा), Watermelon (तरबूज), Pineapple (अनानास)\n• सब्जियाँ: Potato (आलू), Tomato (टमाटर), Onion (प्याज), Carrot (गाजर), Brinjal (बैंगन), Peas (मटर), Cabbage (पत्तागोभी)" },
      { title: "2. Days & Months (सप्ताह के दिन व साल के महीने)", body: "• 7 दिन: Sunday (रविवार), Monday (सोमवार), Tuesday (मंगलवार), Wednesday (बुधवार), Thursday (गुरुवार), Friday (शुक्रवार), Saturday (शनिवार)\n• 12 महीने: जनवरी, फरवरी, मार्च, अप्रैल, मई, जून, जुलाई, अगस्त, सितंबर, अक्टूबर, नवंबर, दिसंबर" }
    ],
    flashcards: [
      { front: "भारत का राष्ट्रीय पशु क्या है?", back: "Tiger (बाघ)" },
      { front: "मछली का जीवन क्या है?", back: "पानी (मछली जल की रानी है, जीवन उसका पानी है)" },
      { front: "Twinkle Twinkle Little...?", back: "Star ⭐" }
    ],
    quiz: [
      { q: "'मछली जल की रानी है' कविता में उसका जीवन क्या है?", options: ["दूध", "पानी", "आसमान", "जंगल"], ans: 1, exp: "मछली जल की रानी है, जीवन उसका पानी है।" },
      { q: "एक साल में कुल कितने महीने होते हैं?", options: ["7", "10", "12", "15"], ans: 2, exp: "एक वर्ष में 12 महीने होते हैं।" }
    ]
  },
  maths_pri: {
    topic: "Number System, Fractions, Geometry & Measurement",
    topicHi: "स्थानीय मान, भिन्न, परिमाप, क्षेत्रफल और मापन (कक्षा 1–5)",
    notes: [
      { title: "1. स्थानीय मान व सम-विषम संख्याएँ", body: "• स्थानीय मान: इकाई, दहाई, सैकड़ा, हजार, दस हजार।\n• सम संख्या (Even): 2, 4, 6, 8, 10... | विषम संख्या (Odd): 1, 3, 5, 7, 9..." },
      { title: "2. परिमाप और क्षेत्रफल के सूत्र", body: "• वर्ग का परिमाप = 4 × भुजा | वर्ग का क्षेत्रफल = भुजा × भुजा\n• आयत का परिमाप = 2 × (लम्बाई + चौड़ाई) | आयत का क्षेत्रफल = लम्बाई × चौड़ाई" },
      { title: "3. मापन की इकाइयाँ", body: "• 1 km = 1000 m | 1 m = 100 cm | 1 kg = 1000 g | 1 L = 1000 mL" }
    ],
    flashcards: [
      { front: "वर्ग का परिमाप?", back: "4 × भुजा (4 × Side)" },
      { front: "1 किलोग्राम में कितने ग्राम होते हैं?", back: "1000 ग्राम" }
    ],
    quiz: [
      { q: "1 मीटर में कितने सेंटीमीटर होते हैं?", options: ["10 cm", "100 cm", "1000 cm", "50 cm"], ans: 1, exp: "1 मीटर = 100 सेंटीमीटर होता है।" }
    ]
  },
  evs: {
    topic: "Plants, Human Body & Solar System",
    topicHi: "पौधों के भाग, मानव शरीर और सौरमंडल (कक्षा 1–5)",
    notes: [
      { title: "1. पौधे के भाग व मानव शरीर", body: "• पत्ती को 'पौधे का रसोईघर' कहते हैं।\n• वयस्क मानव शरीर में कुल 206 हड्डियाँ होती हैं।" },
      { title: "2. हमारा सौरमंडल (8 ग्रह)", body: "सूर्य → बुध, शुक्र, पृथ्वी (नीला ग्रह), मंगल, बृहस्पति (सबसे बड़ा ग्रह), शनि, अरुण, वरुण।" }
    ],
    flashcards: [
      { front: "पौधे का 'रसोईघर' किसे कहते हैं?", back: "पत्ती (Leaf) को" },
      { front: "सौरमंडल का सबसे बड़ा ग्रह?", back: "बृहस्पति (Jupiter)" }
    ],
    quiz: [
      { q: "वयस्क मनुष्य के शरीर में कुल कितनी हड्डियाँ होती हैं?", options: ["106", "206", "306", "250"], ans: 1, exp: "मानव कंकाल में 206 हड्डियाँ होती हैं।" }
    ]
  },
  english_pri: {
    topic: "Parts of Speech & Articles",
    topicHi: "संज्ञा, सर्वनाम, क्रिया और Articles के नियम (कक्षा 1–5)",
    notes: [
      { title: "1. Parts of Speech & Articles", body: "• Noun (संज्ञा), Pronoun (सर्वनाम), Verb (क्रिया), Adjective (विशेषण)।\n• 'An' का प्रयोग स्वर ध्वनि (a, e, i, o, u) से पहले होता है: An apple, An honest man।" }
    ],
    flashcards: [{ front: "'Umbrella' से पहले कौन-सा Article लगेगा?", back: "An (An umbrella)" }],
    quiz: [{ q: "He is ___ honest man.", options: ["a", "an", "the", "none"], ans: 1, exp: "'Honest' का उच्चारण स्वर से शुरू होता है।" }]
  },
  gk_pri: {
    topic: "National Symbols & Continents",
    topicHi: "भारत के राष्ट्रीय प्रतीक व महाद्वीप (कक्षा 1–5)",
    notes: [
      { title: "1. राष्ट्रीय प्रतीक व महाद्वीप", body: "• राष्ट्रीय पशु: बाघ | पक्षी: मोर | पुष्प: कमल।\n• विश्व का सबसे बड़ा महाद्वीप एशिया (Asia) और सबसे बड़ा महासागर प्रशांत महासागर है।" }
    ],
    flashcards: [{ front: "विश्व का सबसे बड़ा महाद्वीप?", back: "एशिया (Asia)" }],
    quiz: [{ q: "विश्व का सबसे बड़ा महाद्वीप कौन-सा है?", options: ["अफ्रीका", "यूरोप", "एशिया", "ऑस्ट्रेलिया"], ans: 2, exp: "एशिया सबसे बड़ा महाद्वीप है।" }]
  },
  maths_mid: {
    topic: "Algebra, Simple Interest & Mensuration",
    topicHi: "बीजगणित सूत्र, साधारण ब्याज व क्षेत्रमिति (कक्षा 6–8)",
    notes: [
      { title: "1. बीजगणित व क्षेत्रमिति सूत्र", body: "• (a + b)² = a² + 2ab + b² | (a - b)² = a² - 2ab + b² | a² - b² = (a + b)(a - b)\n• साधारण ब्याज (SI) = (मूलधन × दर × समय) / 100\n• वृत्त का क्षेत्रफल = πr² | परिधि = 2πr | बेलन का आयतन = πr²h" }
    ],
    flashcards: [{ front: "a² - b² = ?", back: "(a + b)(a - b)" }],
    quiz: [{ q: "यदि मूलधन = ₹1000, दर = 10%, समय = 2 वर्ष हो, तो साधारण ब्याज?", options: ["₹100", "₹200", "₹150", "₹250"], ans: 1, exp: "SI = (1000 × 10 × 2)/100 = ₹200।" }]
  },
  science_mid: {
    topic: "Cell Structure, Force & Pressure",
    topicHi: "कोशिका संरचना, बल व दाब (कक्षा 6–8)",
    notes: [
      { title: "1. कोशिका व दाब", body: "• माइटोकॉन्ड्रिया को 'कोशिका का ऊर्जा घर' (Powerhouse) कहते हैं।\n• दाब (Pressure) = बल / क्षेत्रफल (SI मात्रक: पास्कल)।" }
    ],
    flashcards: [{ front: "कोशिका का ऊर्जा घर?", back: "माइटोकॉन्ड्रिया" }],
    quiz: [{ q: "दाब (Pressure) का SI मात्रक क्या है?", options: ["न्यूटन", "पास्कल (Pascal)", "जूल", "वाट"], ans: 1, exp: "दाब का SI मात्रक पास्कल है।" }]
  },
  sst_mid: {
    topic: "Indian Constitution & Revolt of 1857",
    topicHi: "भारतीय संविधान व 1857 की क्रांति (कक्षा 6–8)",
    notes: [
      { title: "1. संविधान व स्वतंत्रता संग्राम", body: "• डॉ. भीमराव अंबेडकर संविधान प्रारूप समिति के अध्यक्ष थे; संविधान 26 जनवरी 1950 को लागू हुआ।\n• 1857 की क्रांति 10 मई 1857 को मेरठ से शुरू हुई थी।" }
    ],
    flashcards: [{ front: "भारत का संविधान कब लागू हुआ?", back: "26 जनवरी 1950" }],
    quiz: [{ q: "1857 की क्रांति कहाँ से शुरू हुई थी?", options: ["दिल्ली", "मेरठ", "झाँसी", "कानपुर"], ans: 1, exp: "10 मई 1857 को मेरठ से शुरू हुई।" }]
  },
  english_mid: {
    topic: "Tenses & Active-Passive Voice",
    topicHi: "Tenses और Active-Passive Voice के नियम (कक्षा 6–8)",
    notes: [
      { title: "1. Active & Passive Voice", body: "• Passive Voice में सदैव क्रिया की 3rd Form (V3) का प्रयोग होता है (जैसे: A letter is written by Ram)।" }
    ],
    flashcards: [{ front: "Passive Voice में क्रिया की कौन-सी Form लगती है?", back: "Third Form (V3)" }],
    quiz: [{ q: "Passive में बदलें: 'She sings a song.'", options: ["A song is sung by her.", "A song was sung by her.", "None"], ans: 0, exp: "is/am/are + V3 लगता है।" }]
  },
  maths_10: {
    topic: "UP Board Class 10th Pattern & Formulas",
    topicHi: "यूपी बोर्ड कक्षा 10 गणित परीक्षा पैटर्न व महत्वपूर्ण सूत्र",
    notes: [
      { title: "1. UP Board कक्षा 10वीं परीक्षा पैटर्न (70 + 30 अंक)", body: "• लिखित परीक्षा: 70 अंक (20 MCQ OMR शीट पर + 50 अंक वर्णनात्मक) | प्रोजेक्ट: 30 अंक।" },
      { title: "2. द्विघात समीकरण, AP व त्रिकोणमिति", body: "• श्रीधराचार्य सूत्र: x = [-b ± √(b² - 4ac)] / 2a | विविक्तकर D = b² - 4ac\n• AP का nवाँ पद: aₙ = a + (n - 1)d | sin²θ + cos²θ = 1" }
    ],
    flashcards: [
      { front: "UP Board कक्षा 10 में OMR पर कितने MCQ आते हैं?", back: "20 प्रश्न (20 अंक)" },
      { front: "श्रीधराचार्य सूत्र?", back: "x = [-b ± √(b² - 4ac)] / 2a" }
    ],
    quiz: [
      { q: "UP Board कक्षा 10वीं में OMR शीट पर कितने MCQ आते हैं?", options: ["10", "20", "30", "50"], ans: 1, exp: "20 MCQ प्रश्न OMR शीट पर आते हैं।" },
      { q: "यदि sin A = 3/5 है, तो cos A का मान?", options: ["4/5", "3/4", "5/3", "1/5"], ans: 0, exp: "sin²A + cos²A = 1 => cos A = 4/5।" }
    ]
  },
  science_10: {
    topic: "Physics, Chemistry & Biology (Class 9–10)",
    topicHi: "भौतिक, रसायन व जीव विज्ञान के सूत्र व तथ्य (कक्षा 9–10)",
    notes: [
      { title: "1. रसायन, भौतिक व जीव विज्ञान मुख्य बिंदु", body: "• शुद्ध जल का pH = 7 | POP: CaSO₄·½H₂O | बेकिंग सोडा: NaHCO₃\n• दर्पण सूत्र: 1/f = 1/v + 1/u | लेंस सूत्र: 1/f = 1/v - 1/u | ओम का नियम: V = IR\n• जाइलम जल का तथा फ्लोएम भोजन का संवहन करता है।" }
    ],
    flashcards: [{ front: "प्लास्टर ऑफ पेरिस का सूत्र?", back: "CaSO₄·½H₂O" }],
    quiz: [{ q: "शुद्ध जल का pH मान कितना होता है?", options: ["0", "5", "7", "14"], ans: 2, exp: "शुद्ध जल उदासीन होता है (pH = 7)।" }]
  },
  sst_10: {
    topic: "Nationalism in India & Resources",
    topicHi: "भारत में राष्ट्रवाद व संसाधन (कक्षा 9–10)",
    notes: [
      { title: "1. राष्ट्रीय आंदोलन की प्रमुख तिथियाँ", body: "• 1917: चंपारण सत्याग्रह | 1919: जलियाँवाला बाग (13 अप्रैल) | 1930: दांडी मार्च | 1942: भारत छोड़ो आंदोलन।" }
    ],
    flashcards: [{ front: "जलियाँवाला बाग हत्याकांड कब हुआ?", back: "13 अप्रैल 1919" }],
    quiz: [{ q: "भारत छोड़ो आंदोलन किस वर्ष शुरू हुआ?", options: ["1920", "1930", "1942", "1947"], ans: 2, exp: "अगस्त 1942 में।" }]
  },
  english_10: {
    topic: "Grammar & Direct-Indirect Speech",
    topicHi: "अंग्रेज़ी व्याकरण व Direct-Indirect (कक्षा 9–10)",
    notes: [
      { title: "1. Direct & Indirect Speech", body: "• Direct: He said, \"I am busy.\" → Indirect: He said that he was busy." }
    ],
    flashcards: [{ front: "'Tomorrow' Indirect Speech में क्या बनता है?", back: "The next day" }],
    quiz: [{ q: "Ram said, \"I play football.\"", options: ["Ram said that he played football.", "Ram said that he plays football.", "None"], ans: 0, exp: "Simple Present बदलकर Simple Past हो जाता है।" }]
  },
  physics: {
    topic: "Class 12 UP Board Physics (70 + 30)",
    topicHi: "कक्षा 12 यूपी बोर्ड भौतिक विज्ञान (70 लिखित + 30 प्रयोगात्मक)",
    notes: [
      { title: "1. स्थिरवैद्युतिकी, प्रकाशिकी व आधुनिक भौतिकी", body: "• कूलॉम बल: F = (1/4πε₀)(q₁q₂/r²) | गॉस प्रमेय: Φ = q/ε₀\n• लेंस मेकर सूत्र: 1/f = (n - 1)(1/R₁ - 1/R₂) | डी-ब्रोग्ली तरंगदैर्ध्य: λ = h/mv" }
    ],
    flashcards: [{ front: "डी-ब्रोग्ली तरंगदैर्ध्य सूत्र?", back: "λ = h / mv" }],
    quiz: [{ q: "वैद्युत फ्लक्स (Φ) का SI मात्रक?", options: ["N·m²/C", "N/C", "जूल", "फैरड"], ans: 0, exp: "Φ = E·A => N·m²/C।" }]
  },
  chemistry: {
    topic: "Class 12 UP Board Chemistry",
    topicHi: "कक्षा 12 यूपी बोर्ड रसायन विज्ञान (सूत्र व अभिक्रियाएँ)",
    notes: [
      { title: "1. प्रमुख सूत्र व नाम वाली अभिक्रियाएँ", body: "• प्रथम कोटि अर्द्ध-आयु: t₁/₂ = 0.693 / k\n• कैनिजारो अभिक्रिया: α-हाइड्रोजन रहित एल्डिहाइड (HCHO) सांद्र NaOH से क्रिया करते हैं।\n• एल्डोल संघनन, रोजेनमुंड अपचयन, हॉफमैन ब्रोमेमाइड अभिक्रिया।" }
    ],
    flashcards: [{ front: "प्रथम कोटि अभिक्रिया की अर्द्ध-आयु?", back: "t₁/₂ = 0.693 / k" }],
    quiz: [{ q: "कौन-सा यौगिक कैनिजारो अभिक्रिया देता है?", options: ["CH₃CHO", "HCHO", "CH₃COCH₃", "None"], ans: 1, exp: "HCHO में α-हाइड्रोजन नहीं होता।" }]
  },
  maths_12: {
    topic: "Class 12 UP Board Mathematics",
    topicHi: "कक्षा 12 यूपी बोर्ड गणित (अवकलन, समाकलन व आव्यूह)",
    notes: [
      { title: "1. कैलकुलस व आव्यूह सूत्र", body: "• d/dx(xⁿ) = n·xⁿ⁻¹ | ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C | A⁻¹ = adj(A)/|A|" }
    ],
    flashcards: [{ front: "आव्यूह A के व्युत्क्रम का सूत्र?", back: "A⁻¹ = adj(A) / |A|" }],
    quiz: [{ q: "sin(2x) का अवकलन क्या होगा?", options: ["cos(2x)", "2 cos(2x)", "-2 cos(2x)", "2 sin(2x)"], ans: 1, exp: "2 cos(2x)।" }]
  },
  biology: {
    topic: "Class 12 UP Board Biology",
    topicHi: "कक्षा 12 यूपी बोर्ड जीव विज्ञान",
    notes: [
      { title: "1. आनुवंशिकता व जैव प्रौद्योगिकी", body: "• DNA का द्विकुंडलित मॉडल वॉटसन एवं क्रिक ने दिया; प्रतिबंधन एंडोन्यूक्लिएज को 'आणविक कैंची' कहते हैं।" }
    ],
    flashcards: [{ front: "'आणविक कैंची' किस एंजाइम को कहते हैं?", back: "प्रतिबंधन एंडोन्यूक्लिएज" }],
    quiz: [{ q: "DNA में एडेनीन (A) किससे जुड़ता है?", options: ["ग्वानीन", "साइटोसीन", "थायमीन (T)", "यूरेसिल"], ans: 2, exp: "A=T।" }]
  },
  accountancy: {
    topic: "Class 11–12 Accountancy",
    topicHi: "कक्षा 11–12 लेखाशास्त्र",
    notes: [{ title: "1. लेखांकन समीकरण", body: "• Assets = Liabilities + Capital | Real Account: आने वाली वस्तु डेबिट, जाने वाली क्रेडिट।" }],
    flashcards: [{ front: "लेखांकन समीकरण?", back: "Assets = Liabilities + Capital" }],
    quiz: [{ q: "Real Account में किसे डेबिट करते हैं?", options: ["जो बाहर जाए", "जो व्यापार में आए", "सभी आय"], ans: 1, exp: "आने वाली वस्तु को डेबिट करते हैं।" }]
  },
  economics: {
    topic: "Class 11–12 Economics",
    topicHi: "कक्षा 11–12 अर्थशास्त्र",
    notes: [{ title: "1. राष्ट्रीय आय व RBI", body: "• भारत का केंद्रीय बैंक भारतीय रिज़र्व बैंक (RBI) है।" }],
    flashcards: [{ front: "भारत का केंद्रीय बैंक?", back: "RBI" }],
    quiz: [{ q: "कीमत बढ़ने पर मांग पर क्या प्रभाव पड़ता है?", options: ["बढ़ती है", "घटती है", "स्थिर"], ans: 1, exp: "मांग घटती है।" }]
  },
  bst: {
    topic: "Class 11–12 Business Studies",
    topicHi: "कक्षा 11–12 व्यावसायिक अध्ययन",
    notes: [{ title: "1. प्रबंध के सिद्धांत", body: "• हेनरी फेयोल ने प्रबंध के 14 सिद्धांत दिए; नियोजन (Planning) पहला कार्य है।" }],
    flashcards: [{ front: "प्रबंध के 14 सिद्धांत किसने दिए?", back: "हेनरी फेयोल" }],
    quiz: [{ q: "प्रबंध का पहला कार्य क्या है?", options: ["नियंत्रण", "नियोजन (Planning)", "निर्देशन"], ans: 1, exp: "नियोजन।" }]
  },
  maths_com: {
    topic: "Class 11–12 Applied Maths",
    topicHi: "कक्षा 11–12 व्यावहारिक गणित",
    notes: [{ title: "1. चक्रवृद्धि ब्याज", body: "• A = P(1 + R/100)ⁿ" }],
    flashcards: [{ front: "चक्रवृद्धि मिश्रधन सूत्र?", back: "A = P(1 + R/100)ⁿ" }],
    quiz: [{ q: "2, 5, 8, 10, 12 की माध्यिका?", options: ["5", "8", "10"], ans: 1, exp: "8।" }]
  },
  history: {
    topic: "Class 11–12 History",
    topicHi: "कक्षा 11–12 इतिहास",
    notes: [{ title: "1. हड़प्पा व मौर्य काल", body: "• विशाल स्नानागार मोहनजोदड़ो में मिला; कलिंग युद्ध 261 ई.पू. में हुआ।" }],
    flashcards: [{ front: "कलिंग युद्ध कब हुआ?", back: "261 ईसा पूर्व" }],
    quiz: [{ q: "विशाल स्नानागार कहाँ मिला?", options: ["हड़प्पा", "मोहनजोदड़ो", "लोथल"], ans: 1, exp: "मोहनजोदड़ो।" }]
  },
  polsci: {
    topic: "Class 11–12 Political Science",
    topicHi: "कक्षा 11–12 राजनीति विज्ञान",
    notes: [{ title: "1. संसद व संयुक्त राष्ट्र", body: "• संयुक्त राष्ट्र संघ (UN) की स्थापना 24 अक्टूबर 1945 को हुई।" }],
    flashcards: [{ front: "UN की स्थापना कब हुई?", back: "24 अक्टूबर 1945" }],
    quiz: [{ q: "लोकसभा सांसद बनने की न्यूनतम आयु?", options: ["18", "21", "25 वर्ष"], ans: 2, exp: "25 वर्ष।" }]
  },
  geography: {
    topic: "Class 11–12 Geography",
    topicHi: "कक्षा 11–12 भूगोल",
    notes: [{ title: "1. फसलें व पृथ्वी", body: "• खरीफ: धान, मक्का | रबी: गेहूँ, सरसों।" }],
    flashcards: [{ front: "गेहूँ किस ऋतु की फसल है?", back: "रबी फसल" }],
    quiz: [{ q: "खरीफ फसल कौन-सी है?", options: ["गेहूँ", "धान (चावल)", "सरसों"], ans: 1, exp: "धान।" }]
  },
  psychology: {
    topic: "Class 11–12 Psychology",
    topicHi: "कक्षा 11–12 मनोविज्ञान",
    notes: [{ title: "1. बुद्धिलब्धि (IQ)", body: "• IQ = (मानसिक आयु / वास्तविक आयु) × 100" }],
    flashcards: [{ front: "IQ का सूत्र?", back: "(MA / CA) × 100" }],
    quiz: [{ q: "MA = CA होने पर IQ कितना होगा?", options: ["50", "100", "120"], ans: 1, exp: "100।" }]
  }
};
