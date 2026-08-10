import { LiteratureLesson, GrammarTopic, QuizQuestion, WritingSkillItem, Badge } from '../types';

export const LITERATURE_LESSONS: LiteratureLesson[] = [
  {
    id: 'lit_10_1',
    grade: 'Class 10',
    title: 'Ankila Mi Das Tuja',
    marathiTitle: 'अंकिला मी दास तुझा',
    author: 'Sant Namdev (संत नामदेव)',
    type: 'poem',
    unit: 'Unit 1 (भाग १)',
    summary: 'Sant Namdev compares his devotion to Lord Vitthal with a mother\'s unconditional love for her child, a mother bird\'s care for her nestlings, and a cow running to her calf.',
    summaryEnglish: 'In this Abhang, Sant Namdev expresses deep surrender to Almighty Vitthal using vivid metaphors of maternal affection.',
    estimatedMinutes: 8,
    meanings: [
      { word: 'अंकिला (Ankila)', meaning: 'शरण आलेला / अंकित झालेला', englishMeaning: 'Surrendered / Dedicated' },
      { word: 'दास (Das)', meaning: 'सेवक / भक्त', englishMeaning: 'Devotee / Servant' },
      { word: 'कवळू (Kavalu)', meaning: 'कुशीत घेणे / मिठी मारणे', englishMeaning: 'Embrace / Hold close' },
      { word: 'धावे (Dhave)', meaning: 'पळत येणे', englishMeaning: 'Runs fast' },
      { word: 'धेनू (Dhenu)', meaning: 'गाय', englishMeaning: 'Cow' },
      { word: 'वणवा (Vanva)', meaning: 'रानातील आग', englishMeaning: 'Forest fire' }
    ],
    keyTakeaways: [
      'Unconditional devotion (अनन्य भक्तिभाव)',
      'Use of maternal examples (माता, पक्षीण, धेनू, हरिणी) to depict divine grace',
      'Rhythmic Devnagari Abhang meter'
    ],
    contentLines: [
      { lineNo: 1, text: 'अग्निमाजि पडे बाळू । माता धावे लवलाहू ॥', englishMeaning: 'When a small child falls into fire, the mother runs instantly with anxiety.' },
      { lineNo: 2, text: 'तैसा धावे माझिया काजा । अंकिला मी दास तुझा ॥', englishMeaning: 'Similarly, O Vitthal, run for my help as I am your dedicated servant.' },
      { lineNo: 3, text: 'सवेचि झेपावे पक्षिणी । बाळ पाहुनिया धरणी ॥', englishMeaning: 'A mother bird swoops down from the sky when she sees her baby fall to the ground.' },
      { lineNo: 4, text: 'भुकेले वत्सरावे । धेनु हुंबरत धावे ॥', englishMeaning: 'Hearing her hungry calf cry, the cow rushes mooing towards it.' },
      { lineNo: 5, text: 'वणवा लागला से वनी । पाडसा चिंते हरिणी ॥', englishMeaning: 'When a forest fire breaks out, the mother deer gets deeply anxious for her fawn.' },
      { lineNo: 6, text: 'नामा म्हणे मेघ जैसा । विनवितो चातक वैसा ॥', englishMeaning: 'Sant Namdev says, just as the Chatak bird thirstily begs the raincloud, I beg for your mercy.' }
    ]
  },
  {
    id: 'lit_10_2',
    grade: 'Class 10',
    title: 'Shal (The Shawl)',
    marathiTitle: 'शाल',
    author: 'Raghuveer Chaudhari / Raghuveer Chaudhari & Raghuraj Phadke style memoir',
    type: 'prose',
    unit: 'Unit 1 (भाग १)',
    summary: 'A sensitive essay reflecting on honor, empathy, and true human dignity through anecdotes involving shawls given as honors vs shawls given to needy shivering people.',
    summaryEnglish: 'The lesson teaches that true honor (शालीनता) lies in empathy and helping the cold and needy, rather than just collecting shawls as trophy items.',
    estimatedMinutes: 10,
    meanings: [
      { word: 'शालीनता (Shalinta)', meaning: 'नम्रता / सौजन्य', englishMeaning: 'Politeness / Modesty' },
      { word: 'सन्मान (Sanman)', meaning: 'आदर', englishMeaning: 'Honor / Respect' },
      { word: 'निकट (Nikat)', meaning: 'जवळ', englishMeaning: 'Close / Near' },
      { word: 'भिक्षेकरी (Bhikshekari)', meaning: 'भिकारी', englishMeaning: 'Beggar / Needy person' }
    ],
    keyTakeaways: [
      'Distinction between formal honor (सन्मान) and inner modesty (शालीनता)',
      'Compassion for the underprivileged shivering in cold winters',
      'Reflection on Pul Deshpande\'s generosity'
    ],
    contentLines: [
      { lineNo: 1, text: 'एकदा मी पु. ल. देशपांडे यांच्याकडे काही कामाने गेलो होतो. काम झाल्यावर मी निघण्याच्या तयारीत होतो.', englishMeaning: 'Once I visited Shri P. L. Deshpande for some work. As I prepared to leave...' },
      { lineNo: 2, text: 'त्यांनी मला एक शाल दिली. ती शाल माझ्यासाठी अत्यंत मोलाची होती.', englishMeaning: 'He gifted me a shawl. That shawl was priceless for me.' },
      { lineNo: 3, text: 'हिवाळ्यात एका पुलावर मला एक स्त्री तिच्या छोट्या बाळाला कडाक्याच्या थंडीत शेजारी ठेवून भीक मागताना दिसली.', englishMeaning: 'In winter, on a bridge I saw a woman begging with her tiny baby shiveringly placed beside her.' },
      { lineNo: 4, text: 'मी ती शाल त्या बाळाला पांघरण्यासाठी दिली. शालीची उब त्या जीवाला मिळाली आणि मला खऱ्या शालीनतेचा अर्थ समजला.', englishMeaning: 'I gave that shawl to wrap the baby. The warmth reached that soul and I truly understood real dignity.' }
    ]
  },
  {
    id: 'lit_10_3',
    grade: 'Class 10',
    title: 'Upas (The Fast)',
    marathiTitle: 'उपास',
    author: 'P. L. Deshpande (पु. ल. देशपांडे)',
    type: 'prose',
    unit: 'Unit 2 (भाग २)',
    summary: 'A hilarious satirical story about Pant\'s attempt to lose weight by strict dieting, skipping meals, and skipping rope, only to face funny misunderstandings from neighbors.',
    summaryEnglish: 'Humorous account of Pant\'s resolution to cut down calories and the comical advice showered upon him by society.',
    estimatedMinutes: 9,
    meanings: [
      { word: 'दीक्षा (Deeksha)', meaning: 'दृढ निश्चय / संकल्प', englishMeaning: 'Solemn pledge' },
      { word: 'भतभ्रष्ट (Bhatbhrashta)', meaning: 'नियमातून ढळणे', englishMeaning: 'Deviated from rule' },
      { word: 'पंत (Pant)', meaning: 'कथेतील मुख्य पात्र', englishMeaning: 'Main protagonist' },
      { word: 'दोरीवरच्या उड्या (Skipping)', meaning: 'व्यायाम प्रकार', englishMeaning: 'Rope skipping exercise' }
    ],
    keyTakeaways: [
      'Humorous take on modern health fads and unsolicited advice',
      'Rich conversational Marathi idioms and comedic timing',
      'Importance of consistency over theatrical pledges'
    ],
    contentLines: [
      { lineNo: 1, text: 'माझ्या खाजगी उपोषणाची बातमी चाळीत जाहीर झाली आणि येताजाता प्रत्येक जण मला सल्ले देऊ लागला.', englishMeaning: 'The news of my private fast spread in the chawl and everyone started doling out advice.' },
      { lineNo: 2, text: '"पंत, बटाटा सोडा!" "साखर वर्ज्य करा!" असे अजब सल्ले ऐकून माझे डोके उठले.', englishMeaning: '"Pant, quit potatoes!" "Avoid sugar!" Listening to bizarre advice made my head spin.' },
      { lineNo: 3, text: 'मी दोरीवरच्या उड्या मारण्यास सुरुवात केली, पण पहिल्याच दिवशी उडी मारताना शेजारच्या दिव्याचे काच फुटले!', englishMeaning: 'I began skipping rope, but on day 1 itself, while jumping, the neighboring light fixture shattered!' }
    ]
  },
  {
    id: 'lit_10_4',
    grade: 'Class 10',
    title: 'Aashwasak Chitra (Hopeful Picture)',
    marathiTitle: 'आश्वासक चित्र',
    author: 'Niraja (निरजा)',
    type: 'poem',
    unit: 'Unit 2 (भाग २)',
    summary: 'A progressive poem highlighting gender equality where a young girl playing house and a young boy playing with a ball swap roles naturally, picturing a harmonious future.',
    summaryEnglish: 'A modern poem envisioning a gender-equal future where household tasks and worldly skills are shared equally by boys and girls.',
    estimatedMinutes: 7,
    meanings: [
      { word: 'आश्वासक (Aashwasak)', meaning: 'धीर देणारे / आशादायी', englishMeaning: 'Encouraging / Reassuring' },
      { word: 'भातुकली (Bhatukali)', meaning: 'लहान मुलांचा घराघराचा खेळ', englishMeaning: 'Children\'s play kitchen set' },
      { word: 'कंदुक (Kanduk)', meaning: 'चेंडू', englishMeaning: 'Ball' },
      { word: 'संवाद (Samvad)', meaning: 'संभाषण', englishMeaning: 'Dialogue / Harmony' }
    ],
    keyTakeaways: [
      'Gender equality and breaking traditional stereotypes',
      'Symbolism of Bhatukali (domestic life) and Kanduk (outer sports world)',
      'Optimistic message for the new generation'
    ],
    contentLines: [
      { lineNo: 1, text: 'तापलेल्या उन्हाच्या सावलीत, बसून खेळते आहे एक मुलगी केव्हाची.', englishMeaning: 'In the shade under the hot sun, a young girl has been playing for quite some time.' },
      { lineNo: 2, text: 'जवळच खेळतो आहे एक मुलगा चेंडू उंच उडवून पकडत.', englishMeaning: 'Nearby a boy plays, tossing a ball high into the air and catching it.' },
      { lineNo: 3, text: 'मुलगी चेंडू मागते, मुलगा हसून म्हणतो - "तू भातुकली खेळशील?"', englishMeaning: 'The girl asks for the ball; the boy smiles and says - "Can you play sports like this?"' },
      { lineNo: 4, text: 'ती म्हणते - "मी दोन्ही एकत्र करू शकते!" आणि ती चेंडू अलगद झेलते.', englishMeaning: 'She replies - "I can handle both!" and catches the ball effortlessly.' },
      { lineNo: 5, text: 'माझ्या खिडकीतून मी पाहते आहे एक आश्वासक चित्र उद्याच्या जगाचे!', englishMeaning: 'From my window, I witness an encouraging picture of tomorrow\'s equal world!' }
    ]
  },
  {
    id: 'lit_9_1',
    grade: 'Class 9',
    title: 'Tu Buddhi De (Grant Us Wisdom)',
    marathiTitle: 'तू बुद्धी दे',
    author: 'G. D. Madgulkar (ग. दि. माडगूळकर)',
    type: 'poem',
    unit: 'Unit 1 (भाग १)',
    summary: 'A soulful prayer seeking intellect, moral strength, courage to stand for truth, and dedication to serve humanity.',
    summaryEnglish: 'An inspirational prayer for students to seek wisdom, noble thoughts, courage, and service mindset.',
    estimatedMinutes: 6,
    meanings: [
      { word: 'सन्मार्ग (Sanmarg)', meaning: 'चांगला मार्ग', englishMeaning: 'Righteous path' },
      { word: 'सन्मती (Sanmati)', meaning: 'चांगली बुद्धी', englishMeaning: 'Good wisdom' },
      { word: 'भीती (Bheeti)', meaning: 'भय', englishMeaning: 'Fear' },
      { word: 'सत्य (Satya)', meaning: 'खरे', englishMeaning: 'Truth' }
    ],
    keyTakeaways: [
      'Prayer for truth and righteousness',
      'Developing moral character and empathy for the weak',
      'Overcoming fear and standing firm in testing times'
    ],
    contentLines: [
      { lineNo: 1, text: 'तू बुद्धी दे, तू तेज दे, नवचेतना युगात या दे!', englishMeaning: 'Grant us intellect, grant us brilliance, grant us new consciousness in this era!' },
      { lineNo: 2, text: 'जे सत्य सुंदर सर्वथा, त्याहूनि नसो काही वेगळे.', englishMeaning: 'May nothing exist for us other than that which is truthful and beautiful.' },
      { lineNo: 3, text: 'दुर्बलांच्या हाकेला ओ देण्याची ताकद दे!', englishMeaning: 'Give us the strength to respond promptly to the calls of the weak.' }
    ]
  },
  {
    id: 'lit_9_2',
    grade: 'Class 9',
    title: 'Gavatfula Re Gavatfula',
    marathiTitle: 'गवतफुला रे गवतफुला',
    author: 'Indira Sant (इंदिरा संत)',
    type: 'poem',
    unit: 'Unit 2 (भाग २)',
    summary: 'A child\'s joyous song mesmerized by a tiny wild grass flower blooming in the open meadows, forgetting his flying kite to admire nature.',
    summaryEnglish: 'A delicate nature poem describing a child\'s innocent wonder upon seeing a tiny grass blossom.',
    estimatedMinutes: 7,
    meanings: [
      { word: 'लहानग्या (Lahangya)', meaning: 'छोट्या', englishMeaning: 'Tiny / Little' },
      { word: 'परशू (Parshu)', meaning: 'स्पर्श', englishMeaning: 'Touch' },
      { word: 'पाती (Paati)', meaning: 'गवताचे पान', englishMeaning: 'Blade of grass' }
    ],
    keyTakeaways: [
      'Love for nature\'s smallest creations',
      'Innocent childhood wonder and observation skills',
      'Rhythmic, lyrical nature description'
    ],
    contentLines: [
      { lineNo: 1, text: 'रंगरंगाुल्या लहानग्या, गवतफुला रे गवतफुला!', englishMeaning: 'O colorful, tiny, little grass flower!' },
      { lineNo: 2, text: 'तुला पाहुनी मन हरपले, विसरून गेलो पतंग आकाशीचा.', englishMeaning: 'Seeing you my heart was captivated, and I forgot my kite up in the sky.' },
      { lineNo: 3, text: 'हिरवी हिरवी नाजूक पाती, पांढरी पाकळी पिवळी केशरी!', englishMeaning: 'Delicate green blades, white petals with yellow and saffron hues!' }
    ]
  }
];

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'gram_samas',
    grade: 'Class 10',
    title: 'Samas (Compound Words)',
    marathiTitle: 'समास व समासाचे प्रकार',
    category: 'Samas',
    description: 'Samas is the process of combining two or more words by removing conjunctions to form a single compound word (सामासिक शब्द).',
    formulaKey: '1st word main = अव्ययीभाव | 2nd word main = तत्पुरुष | Both main = द्वंद्व | 3rd meaning main = बहुव्रीही',
    interactiveToolType: 'samas_finder',
    rules: [
      {
        ruleTitle: '1. अव्ययीभाव समास (Avyayibhav Samas)',
        explanation: 'When the FIRST word (प्रथम पद) is primary/important and often an adverbial prefix (उदा. आ, यथा, प्रति, दर, हर, बे).',
        examples: [
          { marathi: 'प्रतिदिन (Pratidin)', breakdown: 'प्रत्येक दिवशी (Every day)' },
          { marathi: 'यथाशक्ती (Yathashakti)', breakdown: 'शक्तीप्रमाणे (As per capacity)' },
          { marathi: 'आमरण (Aamaran)', breakdown: 'मरणापर्यंत (Until death)' }
        ]
      },
      {
        ruleTitle: '2. तत्पुरुष समास (Tatpurush Samas)',
        explanation: 'When the SECOND word (द्वितीय पद) is primary/important.',
        examples: [
          { marathi: 'राजवाडा (Rajwada)', breakdown: 'राजाचा वाडा (King\'s palace - षष्ठी तत्पुरुष)' },
          { marathi: 'नाट्यगृह (Natyagruh)', breakdown: 'नाटकासाठी गृह (Theatre hall)' },
          { marathi: 'द्विगू समास (Dwigi - Subtype)', breakdown: 'पहिले पद संख्यावाचक - उदा. त्रिभुवन (तीन भुवनांचा समूह)' }
        ]
      },
      {
        ruleTitle: '3. द्वंद्व समास (Dvandva Samas)',
        explanation: 'When BOTH words (दोन्ही पदे) are equally important (इतरेतर, वैकल्पि किंवा समाहार द्वंद्व).',
        examples: [
          { marathi: 'आई-वडील (Aai-Vadil)', breakdown: 'आई आणि वडील (इतरेतर द्वंद्व)' },
          { marathi: 'पाप-पुण्य (Paap-Punya)', breakdown: 'पाप किंवा पुण्य (वैकल्पिक द्वंद्व)' },
          { marathi: 'मीठ-भाकर (Meeth-Bhakar)', breakdown: 'मीठ, भाकर व तत्सम पदार्थ (समाहार द्वंद्व)' }
        ]
      },
      {
        ruleTitle: '4. बहुव्रीही समास (Bahuvrihi Samas)',
        explanation: 'When NEITHER word is primary, but together they refer to a THIRD entity (उदा. दैवत / विशेषण).',
        examples: [
          { marathi: 'गजानन (Gajanan)', breakdown: 'गजाचे आहे आनन (मुख) ज्याचे असा तो - श्री गणेश' },
          { marathi: 'नीलकंठ (Neelkanth)', breakdown: 'निळा आहे कंठ ज्याचा असा तो - श्री शंकर' },
          { marathi: 'लंबोदर (Lambodar)', breakdown: 'लंब आहे उदर ज्याचे असा तो - श्री गणपती' }
        ]
      }
    ]
  },
  {
    id: 'gram_prayog',
    grade: 'Class 10',
    title: 'Prayog (Voice / Subject-Object Agreement)',
    marathiTitle: 'प्रयोग (कर्तरी, कर्मणी व भावे)',
    category: 'Prayog',
    description: 'Prayog refers to the structural grammatical relationship between Subject (कर्ता), Object (कर्म), and Verb (क्रियापद) in a Marathi sentence.',
    formulaKey: 'Kartya-la pratyay nahi = कर्तरी | Karman-la pratyay nahi = कर्मणी | Donhanna pratyay aahe = भावे',
    interactiveToolType: 'prayog_finder',
    rules: [
      {
        ruleTitle: '1. कर्तरी प्रयोग (Kartari Prayog)',
        explanation: 'The verb changes according to the Subject (कर्ता). The Subject has NO suffix (प्रत्यय नसतो).',
        examples: [
          { marathi: 'तो आंबा खातो.', breakdown: 'कर्ता (तो) प्रत्ययमुक्त आहे. ' },
          { marathi: 'ती आंबा खाते.', breakdown: 'कर्ता बदलल्यास क्रियापद खाते झाले -> कर्तरी प्रयोग' }
        ]
      },
      {
        ruleTitle: '2. कर्मणी प्रयोग (Karmani Prayog)',
        explanation: 'The verb changes according to the Object (कर्म). Subject HAS a suffix, but Object HAS NO suffix.',
        examples: [
          { marathi: 'त्याने आंबा खाल्ला.', breakdown: 'कर्ता (त्याने) ला प्रत्यय आहे. कर्म (आंबा) प्रत्ययमुक्त आहे.' },
          { marathi: 'त्याने चिंच खाल्ली.', breakdown: 'कर्म (चिंच) बदलले तर क्रियापद खाल्ली झाले -> कर्मणी प्रयोग' }
        ]
      },
      {
        ruleTitle: '3. भावे प्रयोग (Bhave Prayog)',
        explanation: 'The verb does NOT change with Subject or Object. Both Subject and Object usually have suffixes.',
        examples: [
          { marathi: 'रामाने रावणास मारले.', breakdown: 'कर्ता (रामाने) आणि कर्म (रावणास) दोघांना प्रत्यय आहे -> भावे प्रयोग' },
          { marathi: 'शिक्षकांनी विद्यार्थ्याला शिकवले.', breakdown: 'क्रियापद नेहमी तृतीयपुरुषी एकवचनी नपुंसकलिंगी राहते.' }
        ]
      }
    ]
  },
  {
    id: 'gram_shabdasiddhi',
    grade: 'Class 10',
    title: 'Shabdasiddhi (Word Formation)',
    marathiTitle: 'शब्दसिद्धी (सिद्ध व साधित शब्द)',
    category: 'Shabdasiddhi',
    description: 'How words are originated or constructed in Marathi language from Sanskrit roots, prefixes, suffixes, or repetition.',
    rules: [
      {
        ruleTitle: '1. उपसर्गघटित शब्द (Prefix-based)',
        explanation: 'Words formed by adding a prefix (उपसर्ग) BEFORE the root word.',
        examples: [
          { marathi: 'अति + मानवी = अतिमानवी', breakdown: 'अति (उपसर्ग)' },
          { marathi: 'बे + शिस्त = बेशिस्त', breakdown: 'बे (फारसी उपसर्ग)' },
          { marathi: 'सु + विचार = सुविचार', breakdown: 'सु (उपसर्ग)' }
        ]
      },
      {
        ruleTitle: '2. प्रत्ययघटित शब्द (Suffix-based)',
        explanation: 'Words formed by adding a suffix (प्रत्यय) AFTER the root word.',
        examples: [
          { marathi: 'आनंद + इत = आनंदीत', breakdown: 'इत (प्रत्यय)' },
          { marathi: 'रस + इक = रसिक', breakdown: 'इक (प्रत्यय)' },
          { marathi: 'जन + ता = जनता', breakdown: 'ता (प्रत्यय)' }
        ]
      },
      {
        ruleTitle: '3. अभ्यस्त शब्द (Repeated / Reduplicated)',
        explanation: 'Words formed by doubling the word completely or partially (पूर्णाभ्यस्त, अंशाभ्यस्त, अनुकरणवाचक).',
        examples: [
          { marathi: 'घरघर, हळूहळू (Full repetition)', breakdown: 'पूर्णाभ्यस्त शब्द' },
          { marathi: 'शेजारीपाजारी, दगडधोंडा', breakdown: 'अंशाभ्यस्त शब्द' },
          { marathi: 'गडगडाट, कडकडाट', breakdown: 'अनुकरणवाचक (Sound echoes)' }
        ]
      }
    ]
  },
  {
    id: 'gram_sentence_types',
    grade: 'Class 9',
    title: 'Sentence Types & Transformation',
    marathiTitle: 'वाक्यप्रकार व वाक्यरूपांतर',
    category: 'SentenceTypes',
    description: 'Understanding different types of sentences based on meaning and structure, and converting one type into another without changing meaning.',
    rules: [
      {
        ruleTitle: 'अर्थावरून पडणारे प्रकार (Based on Meaning)',
        explanation: 'विधानार्थी (Statement), प्रश्नार्थी (Question), आज्ञार्थी (Command/Order), उद्गारार्थी (Exclamatory).',
        examples: [
          { marathi: 'माझे घर खूप सुंदर आहे.', breakdown: 'विधानार्थी वाक्य (Simple Statement)' },
          { marathi: 'तुझे नाव काय आहे?', breakdown: 'प्रश्नार्थी वाक्य (Question)' },
          { marathi: 'दररोज नियमित अभ्यास कर.', breakdown: 'आज्ञा / उपदेश -> आज्ञार्थी वाक्य' },
          { marathi: 'केवढी भव्य इमारत ही!', breakdown: 'भावना व्यक्त -> उद्गारार्थी वाक्य' }
        ]
      },
      {
        ruleTitle: 'संरचनेवरून प्रकार (Based on Structure)',
        explanation: 'केवल वाक्य (Single Clause), मिश्र वाक्य (Main + Subordinate Clause with उभयान्वयी अव्यय like कारण, म्हणून, जर..तर), संयुक्त वाक्य (Two equal clauses joined by आणि, व, पण).',
        examples: [
          { marathi: 'पाऊस पडला आणि शेतकरी आनंदी झाला.', breakdown: 'संयुक्त वाक्य (Joined by आणि)' },
          { marathi: 'जर पाऊस पडला तर पिके छान येतील.', breakdown: 'मिश्र वाक्य (जर...तर संकेतबोधक)' }
        ]
      }
    ]
  },
  {
    id: 'gram_alankar',
    grade: 'Class 10',
    title: 'Alankar (Figures of Speech)',
    marathiTitle: 'अलंकार (उपमा, उत्प्रेक्षा, रूपक, चेतनगुणोक्ती)',
    category: 'Alankar',
    description: 'Poetic devices used to decorate and enhance Marathi literature.',
    rules: [
      {
        ruleTitle: '1. उपमा अलंकार (Upama)',
        explanation: 'Direct comparison using words like सारखा, सम, ज्याप्रमाणे, गत.',
        examples: [
          { marathi: 'सावळाच रंग तुझा पावसाळी ढगापरी.', breakdown: 'रंगाची तुलना ढगाशी ("परी" शब्द वापरला)' }
        ]
      },
      {
        ruleTitle: '2. उत्प्रेक्षा अलंकार (Utpreksha)',
        explanation: 'Imagining that the object being described IS the comparison object (जनू, जनू काय, वाटे, भासे).',
        examples: [
          { marathi: 'हा आंबा जनू काय साखरेचा गोळाच!', breakdown: 'आंबा म्हणजे साखरेचा गोळा अशी कल्पना (जनू काय)' }
        ]
      },
      {
        ruleTitle: '3. रूपक अलंकार (Rupak)',
        explanation: 'Showing complete identity between Upameya and Upamana (no difference).',
        examples: [
          { marathi: 'लहान मूल म्हणजे मातीचा गोळा.', breakdown: 'मूल आणि मातीचा गोळा एकच मानले आहे.' }
        ]
      },
      {
        ruleTitle: '4. चेतनगुणोक्ती अलंकार (Chetangunokti)',
        explanation: 'Attributing human feelings or actions to non-living nature objects.',
        examples: [
          { marathi: 'चांदणे हसत होते आणि डोंगर शांत झोपला होता.', breakdown: 'निर्जीव चांदणे व डोंगरावर मानवी क्रियांचे आरोपण.' }
        ]
      }
    ]
  }
];

export const WRITING_SKILLS: WritingSkillItem[] = [
  {
    id: 'ws_letter_10',
    grade: 'Class 10',
    title: 'Formal Letter Writing (औपचारिक पत्रलेखन)',
    marathiTitle: 'औपचारिक पत्रलेखन (विनंती / तक्रार पत्र)',
    type: 'Letter',
    format: [
      '१. दिनांक (Date at top left)',
      '२. प्रति, (To, with respect - मा. मुख्याध्यापक / व्यवस्थापक)',
      '३. विषय (Short Subject line)',
      '४. महोदय / महोदया, (Salutation)',
      '५. मुख्य मजकूर (Main body in 2-3 neat paragraphs)',
      '६. आपला / आपली नम्र, (Sender name and address at end)'
    ],
    sampleTitle: 'शालेय ग्रंथालयात नवीन पुस्तकांची मागणी करणारे पत्र',
    sampleBody: `दिनांक: १० ऑगस्ट २०२६

प्रति,
मा. मुख्याध्यापक,
ज्ञानवर्धिनी विद्यालय, पुणे.

विषय: शालेय ग्रंथालयात ९वी व १०वी साठी नवीन पुस्तके उपलब्ध करून देण्याबाबत.

महोदय,
मी १०वीचा वर्ग प्रतिनिधी या पत्राद्वारे विनंती करतो की, आगामी SSC बोर्ड परीक्षेच्या तयारीसाठी आमच्या ग्रंथालयात मराठी व्याकरण, विज्ञान आणि संत साहित्यावरील अधिक संदर्भ पुस्तकांची आवश्यकता आहे.

कृपया ग्रंथालयात ही पुस्तके त्वरित उपलब्ध करून द्यावीत ही नम्र विनंती.

आपला नम्र विद्यार्थी,
अजय पाटील (इयत्ता १०वी 'अ')`,
    tips: [
      'Write strictly in standard Marathi block format.',
      'Keep subject crisp and limited to 1 line.',
      'Maintain respectful language without personal stories.'
    ]
  },
  {
    id: 'ws_news_10',
    grade: 'Class 10',
    title: 'News Report Writing (बातमी लेखन)',
    marathiTitle: 'बातमी लेखन (वृत्तांत)',
    type: 'News',
    format: [
      '१. शीर्षक (Catchy Headline in bold)',
      '२. बातमीचा स्रोत (उदा. आमच्या वार्ताहराकडून / लोकसत्ता वृत्त)',
      '३. स्थळ व दिनांक (उदा. नाशिक, दि. ९ ऑगस्ट)',
      '४. पहिला परिच्छेद (Key summary of event)',
      '५. सविस्तर तपशील (Full narrative in simple past tense)'
    ],
    sampleTitle: 'ज्ञानसरिता विद्यालयात मराठी भाषा गौरव दिन उत्साहात साजरा!',
    sampleBody: `मराठी भाषा गौरव दिन उत्साहात साजरा!
- आमच्या विशेष वार्ताहराकडून
नाशिक, दि. २८ फेब्रुवारी:

ज्ञानवर्धिनी विद्यालयात काल कुसुमाग्रज यांच्या जयंतीनिमित्त 'मराठी भाषा गौरव दिन' अतिशय उत्साहात साजरा करण्यात आला. 

कार्यक्रमाचे उद्घाटन प्रसिद्ध साहित्यिक यांच्या हस्ते झाले. विद्यार्थ्यांनी अभंग गायन, काव्यवाचन व मराठी नाट्यछटा सादर केल्या. मुख्याध्यापकांनी मराठी भाषेचे जतन व संवर्धन करण्याचे आवाहन केले. सर्व उपस्थितांनी कार्यक्रमाचे कौतुक केले.`,
    tips: [
      'Use past tense (भूतकाळ).',
      'Do not express personal opinions; report facts objectively.'
    ]
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q_10_1',
    grade: 'Class 10',
    category: 'Samas',
    difficulty: 'Medium',
    question: "'राजवाडा' या सामासिक शब्दाचा विग्रह व समास कोणता?",
    questionEnglish: "Identify the correct dissolution and Samas type for 'Rajwada'.",
    options: [
      'राजाचा वाडा - षष्ठी तत्पुरुष समास',
      'राजा आणि वाडा - इतरेतर द्वंद्व समास',
      'राजासारखा वाडा - कर्मधारय समास',
      'राजासाठी वाडा - द्विगू समास'
    ],
    correctIndex: 0,
    explanation: "'राजवाडा' = राजाचा वाडा. यात 'चा' हा षष्ठी विभक्ती प्रत्यय आहे, म्हणून हा षष्ठी तत्पुरुष समास आहे.",
    explanationEnglish: "Rajwada means 'Palace OF the King'. The possessive suffix 'चा' indicates Shasthi Tatpurush Samas."
  },
  {
    id: 'q_10_2',
    grade: 'Class 10',
    category: 'Prayog',
    difficulty: 'Hard',
    question: "'रामाने रावणास मारले.' या वाक्यातील प्रयोग ओळखा.",
    questionEnglish: "Identify the Prayog in the sentence: 'Raman Ravanas Marle.'",
    options: [
      'कर्तरी प्रयोग',
      'कर्मणी प्रयोग',
      'भावे प्रयोग',
      'कर्मकर्तरी प्रयोग'
    ],
    correctIndex: 2,
    explanation: "येथे कर्ता (रामाने) आणि कर्म (रावणास) या दोघांनाही प्रत्यय जोडलेले आहेत. क्रियापद नपुंसकलिंगी एकवचनी आहे. त्यामुळे हा भावे प्रयोग आहे.",
    explanationEnglish: "Both Subject (Raman) and Object (Ravanas) carry suffixes. Thus it is Bhave Prayog."
  },
  {
    id: 'q_10_3',
    grade: 'Class 10',
    category: 'Literature',
    difficulty: 'Easy',
    question: "'अंकिला मी दास तुझा' या अभंगात संत नामदेवांनी देवाच्या कृपेची तुलना कोणाशी केली आहे?",
    questionEnglish: "In 'Ankila Mi Das Tuja', Sant Namdev compares God's grace with whose care?",
    options: [
      'मातेचे बाळावरील प्रेम',
      'राजाचे प्रजाजन',
      'मित्राची मैत्री',
      'गुरुंचे मार्गदर्शन'
    ],
    correctIndex: 0,
    explanation: "अभंगात अग्नीत पडणाऱ्या बाळासाठी धावणारी माता, पिल्लासाठी झेपावणारी पक्षीण व पाडसाची काळजी करणारी हरिणी यांचे दृष्टांत दिले आहेत.",
    explanationEnglish: "He uses maternal metaphors like a mother running for her child falling into fire."
  },
  {
    id: 'q_10_4',
    grade: 'Class 10',
    category: 'Alankar',
    difficulty: 'Medium',
    question: "'हा आंबा जनू काय साखरेचा गोळाच!' यामध्ये कोणता अलंकार आहे?",
    questionEnglish: "Identify the Alankar in: 'Ha amba janu kay sakhrecha golach!'",
    options: [
      'उपमा अलंकार',
      'उत्प्रेक्षा अलंकार',
      'रूपक अलंकार',
      'चेतनगुणोक्ती अलंकार'
    ],
    correctIndex: 1,
    explanation: "येथे 'जनू काय' हा साम्यदर्शक शब्द वापरून आंब्याची कल्पना साखरेच्या गोळ्याशी केली आहे, म्हणून हा उत्प्रेक्षा अलंकार आहे.",
    explanationEnglish: "The word 'Janu Kay' (as if) signifies Utpreksha Alankar."
  },
  {
    id: 'q_9_1',
    grade: 'Class 9',
    category: 'SentenceTypes',
    difficulty: 'Easy',
    question: "'केवढी उंच इमारत आहे ही!' हे वाक्य कोणत्या प्रकारचे आहे?",
    questionEnglish: "What type of sentence is 'Kevadhi unch imarat aahe hee!'?",
    options: [
      'विधानार्थी वाक्य',
      'प्रश्नार्थी वाक्य',
      'उद्गारार्थी वाक्य',
      'आज्ञार्थी वाक्य'
    ],
    correctIndex: 2,
    explanation: "या वाक्यात तीव्र भावना व्यक्त केली असून शेवटी उद्गारचिन्ह आहे, म्हणून हे उद्गारार्थी वाक्य आहे.",
    explanationEnglish: "Expresses strong emotion with exclamation, making it an Exclamatory Sentence."
  },
  {
    id: 'q_9_2',
    grade: 'Class 9',
    category: 'Shabdasiddhi',
    difficulty: 'Medium',
    question: "'अतिमानवी' या शब्दातील 'अति' हा भाग काय आहे?",
    questionEnglish: "In the word 'Atimanavi', what is 'Ati'?",
    options: [
      'प्रत्यय (Suffix)',
      'उपसर्ग (Prefix)',
      'अभ्यस्त पद',
      'सामासिक शब्द'
    ],
    correctIndex: 1,
    explanation: "'मानवी' या मूळ शब्दाच्या आधी 'अति' हा शब्द जोडला आहे, म्हणून तो उपसर्ग (Prefix) आहे.",
    explanationEnglish: "'Ati' is attached BEFORE the root word, making it a Prefix (उपसर्ग)."
  }
];

export const SYSTEM_BADGES: Badge[] = [
  {
    id: 'b_first_step',
    title: 'Gyan Pravesh',
    marathiTitle: 'ज्ञान प्रवेश',
    description: 'Complete your first Marathi lesson or quiz',
    icon: '🎓',
    unlocked: true,
    requiredXp: 0
  },
  {
    id: 'b_grammar_guru',
    title: 'Grammar Pandit',
    marathiTitle: 'व्याकरण पंडित',
    description: 'Master Samas & Prayog rules with 100% quiz score',
    icon: '⚡',
    unlocked: false,
    requiredXp: 150
  },
  {
    id: 'b_poetry_lover',
    title: 'Kavya Rasik',
    marathiTitle: 'काव्य रसिक',
    description: 'Listen to 3 audio poems and study Abhang meanings',
    icon: '🎵',
    unlocked: false,
    requiredXp: 300
  },
  {
    id: 'b_streak_master',
    title: 'Satyasankalp',
    marathiTitle: 'सत्यसंकल्प (3-Day Streak)',
    description: 'Maintain a 3-day continuous learning streak',
    icon: '🔥',
    unlocked: false,
    requiredXp: 500
  },
  {
    id: 'b_ssc_champion',
    title: 'SSC Board Ready',
    marathiTitle: 'बोर्ड परीक्षा विजेता',
    description: 'Reach Level 5 and earn 1000 XP in Marathi',
    icon: '🏆',
    unlocked: false,
    requiredXp: 1000
  }
];
