import { LiteratureLesson, GrammarTopic, QuizQuestion, WritingSkillItem, Badge } from '../types';

// ==========================================
// CLASS 10 & CLASS 9 LITERATURE LESSONS
// ==========================================
export const LITERATURE_LESSONS: LiteratureLesson[] = [
  // Class 10 Lessons
  {
    id: 'c10_lit_1',
    grade: 'Class 10',
    title: 'Ankila Mi Das Tuja (अंकिला मी दास तुझा)',
    marathiTitle: 'अंकिला मी दास तुझा',
    author: 'Saint Namdev (संत नामदेव)',
    type: 'poem',
    unit: 'Unit 1 - Sant Vani (संतवाणी)',
    estimatedMinutes: 15,
    summaryEnglish: 'In this devotional poem (Abhang), Saint Namdev illustrates God\'s motherly love and compassion towards devotees using metaphors of a mother and child, a mother bird and chick, a cow and calf, and a deer and fawn.',
    summary: 'या अभंगात संत नामदेव यांनी श्रीविठ्ठलाला मातेची उपमा देऊन, जशी आई आपल्या बाळाची काळजी घेते, तशीच विठ्ठलाने आपली काळजी घ्यावी अशी आर्त प्रार्थना केली आहे.',
    contentLines: [
      { lineNo: 1, text: 'अग्निमाजि पडे बाळू । माता धांवे लवलाहू ॥', englishMeaning: 'When a child falls into fire, the mother rushes instantly to save it.' },
      { lineNo: 2, text: 'तैसा धांवे माझिया काजा । अंकिला मी दास तुझा ॥', englishMeaning: 'Similarly, O God, run to fulfill my work as I am your devoted servant.' },
      { lineNo: 3, text: 'सवेचि झेपावे पक्षिणी । पिलीं पडतांंचि धरणी ॥', englishMeaning: 'A mother bird swiftly swoops down the moment her chick falls to the ground.' },
      { lineNo: 4, text: 'भुकेले वत्सरावे । धेनु हुंबरत धांवे ॥', englishMeaning: 'Hearing the hungry call of her calf, a cow comes running while mooing.' },
      { lineNo: 5, text: 'वणवा लागला से वनीं । पाडस चिंतीत हरिणी ॥', englishMeaning: 'When a forest fire spreads, the mother deer worries desperately for her fawn.' },
      { lineNo: 6, text: 'नामा म्हणे मेघ जैसा । विनवितो चातक तैसा ॥', englishMeaning: 'Saint Namdev says, just as the Chatak bird pleads with rainclouds, I plead with You.' }
    ],
    meanings: [
      { word: 'अग्निमाजि', meaning: 'आगीमध्ये', englishMeaning: 'In the fire' },
      { word: 'लवलाहू', meaning: 'त्वरित / वेगाने', englishMeaning: 'Quickly / Instantly' },
      { word: 'काजा', meaning: 'कामासाठी', englishMeaning: 'For the task / work' },
      { word: 'धेनु', meaning: 'गाय', englishMeaning: 'Cow' },
      { word: 'वत्सर', meaning: 'वासरू', englishMeaning: 'Calf' },
      { word: 'पाडस', meaning: 'हरणाचे पिल्लू', englishMeaning: 'Fawn (deer chick)' },
      { word: 'चातक', meaning: 'पावसाचे पाणी पिणारा काल्पनिक पक्षी', englishMeaning: 'Mythological Chatak bird' }
    ],
    keyTakeaways: [
      'Devotional surrender (भक्तीभाव) to Lord Vitthal',
      'Use of natural mother-child analogies (दृष्टान्त)',
      'Understanding Maharashtra\'s Varkari Sampradaya poetry heritage'
    ]
  },
  {
    id: 'c10_lit_2',
    grade: 'Class 10',
    title: 'Shal (शाल)',
    marathiTitle: 'शाल',
    author: 'Raghuveer Chaudhari / Raghuveer Joshi (रा. ग. जाधव)',
    type: 'prose',
    unit: 'Unit 1 - Prose',
    estimatedMinutes: 20,
    summaryEnglish: 'A warm autobiographical reflection by Ra. Ga. Jadhav about how shawls symbolize respect, warmth, human empathy, and true generosity versus mere vanity.',
    summary: 'या पाठात लेखकाने शालीवरून येणारे विविध प्रसंग व शालीमागील खरी शालीनता आणि मानवी संवेदना व्यक्त केली आहे.',
    contentLines: [
      { lineNo: 1, text: 'एकदा मी पुलं देशपांडे यांच्याकडे काही कामानिमित्त गेलो होतो.', englishMeaning: 'Once I visited famous writer Pu. La. Deshpande for some work.' },
      { lineNo: 2, text: 'जाताना त्यांनी मला एक सुंदर सुटसुटीत शाल भेट दिली.', englishMeaning: 'While leaving, he gifted me a beautiful warm shawl.' },
      { lineNo: 3, text: 'ती शाल माझ्यासाठी अत्यंत मोलाची होती - ती पुलंची शाल होती!', englishMeaning: 'That shawl was priceless to me as it carried Pu. La.\'s affection.' },
      { lineNo: 4, text: 'पुढे मी ती शाल एका थंडीत कुडकुडणाऱ्या गरीब म्हाताऱ्याला दिली.', englishMeaning: 'Later I gave that shawl to a poor old man shivering in severe cold.' },
      { lineNo: 5, text: 'शालीमुळे शालीनता येते की जाते? खरी शालीनता शालीशिवायही टिकते!', englishMeaning: 'Does a shawl bring true modesty? True dignity shines even without a physical shawl.' }
    ],
    meanings: [
      { word: 'शालीनता', meaning: 'नम्रता / सौजन्यता', englishMeaning: 'Modesty / Humility' },
      { word: 'कुडकुडणे', meaning: 'थंडीने कापणे', englishMeaning: 'Shivering in cold' },
      { word: 'निकडीचे', meaning: 'गर्जेचे', englishMeaning: 'Urgent / Essential' },
      { word: 'ऋण', meaning: 'उपकार', englishMeaning: 'Gratitude / Debt of love' }
    ],
    keyTakeaways: [
      'Difference between symbolic honor (सन्मान) and genuine compassion (संवेदना)',
      'Human dignity and warmth of helping the needy',
      'Rich Marathi prose style and subtle humor'
    ]
  },
  {
    id: 'c10_lit_3',
    grade: 'Class 10',
    title: 'Upavas (उपास)',
    marathiTitle: 'उपास',
    author: 'Pu. La. Deshpande (पु. ल. देशपांडे)',
    type: 'prose',
    unit: 'Unit 2 - Humorous Prose',
    estimatedMinutes: 18,
    summaryEnglish: 'A classic humorous story by Pu. La. Deshpande about Pant\'s humorous attempt to follow a strict weight-loss diet and fasting routine amidst conflicting advice from his neighbors.',
    summary: 'पंथांनी वजन कमी करण्यासाठी सुरू केलेल्या उपास आणि चाळीतील शेजाऱ्यांच्या चित्रविचित्र सल्ल्यांची खुसखुशीत आणि विनोदी कहाणी.',
    contentLines: [
      { lineNo: 1, text: 'माझ्या खाजगी उपोषणाची हकीकत चाळीत जाहीर झाली आणि येताजाता प्रत्येक जण सल्ला देऊ लागला.', englishMeaning: 'When my private diet fast became public in the chawl, everyone began giving unsolicited advice.' },
      { lineNo: 2, text: 'सोकाजी त्रिलोकेकर म्हणाले - "पंत, साखर सोडा, बटाटा सोडा!"', englishMeaning: 'Sokaji said: "Pant, give up sugar, give up potatoes!"' },
      { lineNo: 3, text: 'काशीनाथ नाडकर्णी म्हणाले - "भात सोडणे सर्वात सोपे आहे."', englishMeaning: 'Kashinath advised: "Giving up rice is the easiest."' },
      { lineNo: 4, text: 'मी दोरीवरच्या उड्या मारण्यास सुरुवात केली, पण पहिल्याच दिवशी घरातल्या भांड्यांना धक्का लागला!', englishMeaning: 'I started skipping rope, but on day one I bumped into kitchen vessels!' }
    ],
    meanings: [
      { word: 'उपास', meaning: 'उपवास / निराहार', englishMeaning: 'Fasting / Diet' },
      { word: 'हकीकत', meaning: 'हकीकत / गोष्ट', englishMeaning: 'Fact / Story' },
      { word: 'सल्ला', meaning: 'मार्गदर्शन', englishMeaning: 'Advice' },
      { word: 'अंगभूत', meaning: 'स्वभावातील', englishMeaning: 'Inherent' }
    ],
    keyTakeaways: [
      'Mastery of situational Marathi humor (विनोदी शैली)',
      'Satire on social habit of offering unsolicited advice',
      'Importance of perseverance and realistic goal setting'
    ]
  },

  // Class 9 Lessons
  {
    id: 'c9_lit_1',
    grade: 'Class 9',
    title: 'Jaisa Vruksha Tani (जैसा वृक्ष तोणी)',
    marathiTitle: 'जैसा वृक्ष तोणी',
    author: 'Saint Tukaram (संत तुकाराम)',
    type: 'poem',
    unit: 'Unit 1 - Sant Vani',
    estimatedMinutes: 15,
    summaryEnglish: 'Saint Tukaram compares the serene behavior of a Saint (संत) to a tree. Just as a tree remains unmoved whether worshipped or chopped down, a true Saint remains unaffected by praise or insult.',
    summary: 'संतांची तुलना वृक्षाशी करताना संत तुकाराम म्हणतात की वृक्ष पूजणाऱ्याला फळ देतो आणि तोडणाऱ्यावरही रागवत नाही; तसेच संत सुख-दुःखात समतोल राहतात.',
    contentLines: [
      { lineNo: 1, text: 'जैसा वृक्ष तोणी न मानिती मान । पूजा अथवा छेदना न मानिती ॥', englishMeaning: 'Just as a tree cares not for honor nor dishonor, whether worshipped or cut down.' },
      { lineNo: 2, text: 'अमोघ फळे देई जयासी छाये । तेवी संतकाये जगतासी ॥', englishMeaning: 'It yields shade and sweet fruits to all; similarly, saints live for the good of the world.' },
      { lineNo: 3, text: 'तुका म्हणे ऐसे पुरुष जे जगती । तयांची चरणी लोळावे ॥', englishMeaning: 'Tukaram says: one should bow reverently at the feet of such noble souls.' }
    ],
    meanings: [
      { word: 'छेदना', meaning: 'कापणे / तोडणे', englishMeaning: 'Cutting down' },
      { word: 'अमोघ', meaning: 'अमुल्य / न व्यर्थ जाणारे', englishMeaning: 'Invaluable / Fruitful' },
      { word: 'लोळावे', meaning: 'लीन व्हावे / नतमस्तक व्हावे', englishMeaning: 'Surrender humbly' }
    ],
    keyTakeaways: [
      'Equanimity (समभाव) in joy and sorrow',
      'Altruism and selfless service modeled by trees and saints',
      'Understanding Saint Tukaram\'s forceful Abhang style'
    ]
  },
  {
    id: 'c9_lit_2',
    grade: 'Class 9',
    title: 'Hassya Chitraatli Mulans (हास्यचित्रांतली मुले)',
    marathiTitle: 'हास्यचित्रांतली मुले',
    author: 'L. M. Kadu (ल. म. कडू)',
    type: 'prose',
    unit: 'Unit 1 - Prose',
    estimatedMinutes: 18,
    summaryEnglish: 'An engaging lesson introducing children\'s cartoon illustrations by famous cartoonists like Mario Miranda, Shi. Da. Phadnis, and R. K. Laxman.',
    summary: 'व्यंगचित्रे आणि हास्यचित्रे यातील फरक सांगून प्रसिद्ध चित्रकारांच्या चित्रांमधील लहान मुलांच्या भावभावनांचा वेध घेणारा पाठ.',
    contentLines: [
      { lineNo: 1, text: 'व्यंगचित्र म्हणजे केवळ हसवणे नव्हे, तर विचारांना चालना देणे होय.', englishMeaning: 'A cartoon is not just to make us laugh, but to trigger thoughtful reflection.' },
      { lineNo: 2, text: 'शी. दा. फडणवीस यांच्या चित्रांमधील लहान मुलांचे निष्पाप चेहरे मन मोहून टाकतात.', englishMeaning: 'The innocent faces of children drawn by Shi. Da. Phadnis captivate the heart.' },
      { lineNo: 3, text: 'आर. के. लक्ष्मण यांच्या चित्रातली मुले ही खऱ्या समाजाचे वास्तव दर्शवतात.', englishMeaning: 'Children in R. K. Laxman\'s cartoons depict real societal truth.' }
    ],
    meanings: [
      { word: 'व्यंगचित्र', meaning: 'विचित्र वा विनोदी चित्र', englishMeaning: 'Caricature / Cartoon' },
      { word: 'निरागसता', meaning: 'निष्पापपणा', englishMeaning: 'Innocence' },
      { word: 'चालना', meaning: 'प्रेरणा / गती', englishMeaning: 'Stimulus / Motivation' }
    ],
    keyTakeaways: [
      'Difference between comedy sketches and meaningful cartoons',
      'Appreciating visual art and expressions',
      'Observation skills for standard 9 students'
    ]
  }
];

// ==========================================
// CLASS 10 & CLASS 9 GRAMMAR TOPICS
// ==========================================
export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'g_samas',
    grade: 'Class 10',
    title: 'Samas (समास - Compound Words)',
    marathiTitle: 'समास व त्याचे प्रकार',
    category: 'Samas',
    description: 'Samas is the blending of two or more Marathi words by dropping intermediate conjunctions to form a single concise compound word (सामासिक शब्द).',
    interactiveToolType: 'samas_finder',
    formulaKey: '1st Word Important = अव्ययीभाव | 2nd Word Important = तत्पुरुष | Both Words = द्वंद्व | Third Meaning = बहुव्रीही',
    rules: [
      {
        ruleTitle: '1. Avyayibhav Samas (अव्ययीभाव समास)',
        explanation: 'When the FIRST word is primary/important and acts as an adverb (क्रियाविशेषण अव्यय). Contains prefixes like आ, यथा, प्रति, गैर, दर, बिन.',
        examples: [
          { marathi: 'प्रतिदिन', breakdown: 'प्रत्येक दिवशी (Every day)' },
          { marathi: 'यथाशक्ति', breakdown: 'शक्तीप्रमाणे (As per capacity)' },
          { marathi: 'आजन्म', breakdown: 'जन्मापासून (From birth)' }
        ]
      },
      {
        ruleTitle: '2. Tatpurush Samas (तत्पुरुष समास)',
        explanation: 'When the SECOND word is primary/important and case suffixes (विभक्ती प्रत्यय) are dropped in vigrah.',
        examples: [
          { marathi: 'राजवाडा', breakdown: 'राजाचा वाडा (King\'s palace - षष्ठी तत्पुरुष)' },
          { marathi: 'सुखप्राप्त', breakdown: 'सुखाला प्राप्त (दुतिया तत्पुरुष)' },
          { marathi: 'ग्रंथकार', breakdown: 'ग्रंथ करणारा (उपपद तत्पुरुष)' }
        ]
      },
      {
        ruleTitle: '3. Dvandva Samas (द्वंद्व समास)',
        explanation: 'When BOTH words are equally important. Divided into Itaretar (इतरेतर - आणि/व), Vikalpaka (वैकल्पिक - किंवा/अथवा), and Samahar (समाहार - इत्यादी).',
        examples: [
          { marathi: 'आई-वडील', breakdown: 'आई आणि वडील (इतरेतर द्वंद्व)' },
          { marathi: 'खरे-खोटे', breakdown: 'खरे किंवा खोटे (वैकल्पिक द्वंद्व)' },
          { marathi: 'मीठ-भाकर', breakdown: 'मीठ, भाकर व इतर साधे पदार्थ (समाहार द्वंद्व)' }
        ]
      },
      {
        ruleTitle: '4. Bahuvrihi Samas (बहुव्रीही समास)',
        explanation: 'Neither 1st nor 2nd word is primary; together they refer to a THIRD entity or deity.',
        examples: [
          { marathi: 'लंबोदर', breakdown: 'लांब आहे उदर ज्याचे असा तो (श्रीगणेश)' },
          { marathi: 'नीलकंठ', breakdown: 'निळा आहे कंठ ज्याचा असा तो (शंकर)' },
          { marathi: 'दशानन', breakdown: 'दहा आहेत आनने (तोंडे) ज्याची तो (रावण)' }
        ]
      }
    ]
  },
  {
    id: 'g_prayog',
    grade: 'Class 10',
    title: 'Prayog (प्रयोग - Voice & Agreement)',
    marathiTitle: 'प्रयोग व त्यांचे प्रकार',
    category: 'Prayog',
    description: 'Prayog describes the grammatical relationship and agreement between Subject (कर्ता), Object (कर्म), and Verb (क्रियापद) in a Marathi sentence.',
    interactiveToolType: 'prayog_finder',
    formulaKey: 'Subject no suffix = कर्तरी | Subject suffix + Object no suffix = कर्मणी | Subject suffix + Object suffix = भावे',
    rules: [
      {
        ruleTitle: '1. Kartari Prayog (कर्तरी प्रयोग)',
        explanation: 'Verb changes according to Subject (कर्ता). The Subject NEVER has a case suffix (प्रत्यय).',
        examples: [
          { marathi: 'तो आंबा खातो.', breakdown: 'कर्ता (तो) प्रत्ययरहित. ती आंबा खाते (लिंग बदलल्यास क्रियापद बदलते).' },
          { marathi: 'मुले मैदानावर खेळतात.', breakdown: 'कर्ता (मुले) प्रत्ययरहित आहे.' }
        ]
      },
      {
        ruleTitle: '2. Karmani Prayog (कर्मणी प्रयोग)',
        explanation: 'Verb changes according to Object (कर्म). Subject HAS a suffix, but Object NEVER has a suffix.',
        examples: [
          { marathi: 'त्याने आंबा खाल्ला.', breakdown: 'कर्ता (त्याने) प्रत्यययुक्त; कर्म (आंबा) प्रत्ययरहित. तिने चिंच खाल्ली.' },
          { marathi: 'रामाने रावण मारला.', breakdown: 'रामाने (प्रत्यय), रावण (प्रत्ययरहित).' }
        ]
      },
      {
        ruleTitle: '3. Bhave Prayog (भावे प्रयोग)',
        explanation: 'Verb remains neuter 3rd person singular (उदा. मारले, ठेवले) irrespective of Subject or Object. BOTH Subject and Object usually have suffixes.',
        examples: [
          { marathi: 'रामाने रावणास मारले.', breakdown: 'कर्ता (रामाने) व कर्म (रावणास) दोघेही प्रत्यययुक्त.' },
          { marathi: 'शिक्षकांनी विद्यार्थ्याला शिकवले.', breakdown: 'शिक्षकांनी + विद्यार्थ्याला + शिकवले (भावे प्रयोग).' }
        ]
      }
    ]
  },
  {
    id: 'g_alankar',
    grade: 'Class 10',
    title: 'Alankar (अलंकार - Figures of Speech)',
    marathiTitle: 'अलंकार ओळखा',
    category: 'Alankar',
    description: 'Alankar enhances the poetic beauty of Marathi literature through word play (शब्दालंकार) and sound/meaning analogies (अर्थालंकार).',
    interactiveToolType: 'alankar_checker',
    rules: [
      {
        ruleTitle: '1. Upama Alankar (उपमा अलंकार)',
        explanation: 'Direct comparison between two objects using words like सारखा, सम, ज्याप्रमाणे, वपरी, सदृश.',
        examples: [
          { marathi: 'सावळा ग रामचंद्र तापुसासारखा दिसतो.', breakdown: 'रामचंद्राची तुलना तापसाशी केली आहे (सारखा शब्द).' }
        ]
      },
      {
        ruleTitle: '2. Utpreksha Alankar (उत्प्रेक्षा अलंकार)',
        explanation: 'Imagining that the object being compared (उपमेय) IS the object compared to (उपमान). Uses जणू, जणू काय, गमे, वाटे.',
        examples: [
          { marathi: 'अत्रीच्या आश्रमी पक्षी जणू काही स्वर्गचे देव!', breakdown: 'जणू काही शब्द वापरून उत्प्रेक्षा साधली आहे.' }
        ]
      },
      {
        ruleTitle: '3. Rupak Alankar (रूपक अलंकार)',
        explanation: 'Showing complete identity between Upameya and Upamana with NO comparison word.',
        examples: [
          { marathi: 'लहान मूल म्हणजे मातीचा गोळा.', breakdown: 'मूल आणि मातीचा गोळा एकरूप दाखवले आहे.' }
        ]
      },
      {
        ruleTitle: '4. Chetanagunokti Alankar (चेतनगुणोक्ती अलंकार)',
        explanation: 'Attributing human feelings and conscious actions to non-living nature objects.',
        examples: [
          { marathi: 'कुटुंबरंगणात झाडे हसत उभी होती.', breakdown: 'झाडांना माणसासारखे हसताना दाखवले आहे.' }
        ]
      }
    ]
  },
  {
    id: 'g_shabdasiddhi',
    grade: 'Class 9',
    title: 'Shabdasiddhi (शब्दसिद्धी - Word Origins)',
    marathiTitle: 'शब्दसिद्धी व वर्गीकरण',
    category: 'Shabdasiddhi',
    description: 'Shabdasiddhi classifies Marathi vocabulary based on their origin: Siddha (Sanskrit derivative: Tatsam, Tadbhav, Deshi) and Saadhita (Prefix, Suffix, Abhyasta).',
    rules: [
      {
        ruleTitle: '1. Tatsam Sabda (तत्सम शब्द)',
        explanation: 'Words taken directly from Sanskrit into Marathi without any structural change.',
        examples: [
          { marathi: 'राजा, सूर्य, कवी, गुरु, अग्नि, जल, भूगोल, ग्रंथ.', breakdown: 'संस्कृतमधून जसेच्या तसे आलेले शब्द.' }
        ]
      },
      {
        ruleTitle: '2. Tadbhav Sabda (तद्भव शब्द)',
        explanation: 'Words derived from Sanskrit into Marathi with slight phonetic changes.',
        examples: [
          { marathi: 'दुग्ध -> दूध, अग्नि -> आग, पर्ण -> पान, कान, हात.', breakdown: 'संस्कृत रूप बदलून आलेले शब्द.' }
        ]
      },
      {
        ruleTitle: '3. Deshi Sabda (देशी शब्द)',
        explanation: 'Original indigenous words native to Maharashtra people.',
        examples: [
          { marathi: 'झाड, दगड, धोंडा, झाडू, लुगडे, बाजरी, बोका.', breakdown: 'मराठीतील मूळ देशी शब्द.' }
        ]
      }
    ]
  },
  {
    id: 'g_vakprachar',
    grade: 'Class 9',
    title: 'Vakprachar & Mhani (वाक्प्रचार व म्हणी)',
    marathiTitle: 'वाक्प्रचार व त्यांचे अर्थ',
    category: 'Vakprachar',
    description: 'Idioms (वाक्प्रचार) and Proverbs (म्हणी) enrich language expressiveness for Maharashtra State Board exams.',
    rules: [
      {
        ruleTitle: 'Popular Class 9 & 10 Idioms',
        explanation: 'Must-know Vakprachar with meaning and usage:',
        examples: [
          { marathi: 'डोळे उघडणे', breakdown: 'अर्थ: पश्चात्ताप होऊन सत्य उमजणे. वाक्य: अपयशानंतर राजूचे डोळे उघडले.' },
          { marathi: 'कंठस्नान घालणे', breakdown: 'अर्थ: ठार मारणे. वाक्य: भारतीय सैनिकांनी शत्रूला कंठस्नान घातले.' },
          { marathi: 'अंगाचा तिळपापड होणे', breakdown: 'अर्थ: खूप राग येणे. वाक्य: मुलाचे खोटे बोलणे ऐकून वडिलांच्या अंगाचा तिळपापड झाला.' },
          { marathi: 'आनंद गगनात न मावणे', breakdown: 'अर्थ: अतिशय आनंद होणे. वाक्य: परीक्षेत प्रथम क्रमांक आल्यावर निलेशचा आनंद गगनात मावेना.' }
        ]
      }
    ]
  }
];

// ==========================================
// INTERACTIVE QUIZZES FOR CLASS 9 & 10
// ==========================================
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    grade: 'Class 10',
    category: 'Grammar - Prayog',
    difficulty: 'Easy',
    question: "'रामाने आंबा खाल्ला' या वाक्यातील प्रयोग ओळखा.",
    questionEnglish: "Identify the Prayog (Voice) in the sentence: 'रामाने आंबा खाल्ला'",
    options: ['कर्तरी प्रयोग', 'कर्मणी प्रयोग', 'भावे प्रयोग', 'अकर्मक कर्तरी'],
    correctIndex: 1,
    explanation: "येथे कर्त्याला (रामाने) 'ने' प्रत्यय आहे आणि कर्म (आंबा) प्रत्ययरहित आहे. क्रियापद कर्माच्या लिंग-वचनानुसार बदलते (उदा. रामाने चिंच खाल्ली), म्हणून हा कर्मणी प्रयोग आहे.",
    explanationEnglish: "The subject has a suffix ('ने') and object has no suffix. Verb changes according to object, so it is Karmani Prayog."
  },
  {
    id: 'q2',
    grade: 'Class 10',
    category: 'Grammar - Samas',
    difficulty: 'Medium',
    question: "'प्रतिदिन' या सामासिक शब्दाचा समास कोणता?",
    questionEnglish: "Which Samas type is the compound word 'प्रतिदिन'?",
    options: ['तत्पुरुष समास', 'द्वंद्व समास', 'अव्ययीभाव समास', 'बहुव्रीही समास'],
    correctIndex: 2,
    explanation: "'प्रतिदिन' = प्रत्येक दिवशी. येथे 'प्रति' हा संस्कृत उपसर्ग पहिला शब्द प्रधान आहे व सामासिक शब्द क्रियाविशेषण अव्ययासारखा वापरला जातो, म्हणून हा अव्ययीभाव समास आहे.",
    explanationEnglish: "'प्रतिदिन' starts with prefix 'प्रति' acting as an adverb, hence Avyayibhav Samas."
  },
  {
    id: 'q3',
    grade: 'Class 10',
    category: 'Literature - Ankila Mi Das Tuja',
    difficulty: 'Easy',
    question: "'अंकिला मी दास तुझा' या अभंगात संत नामदेवांनी कोणाला मातेची उपमा दिली आहे?",
    questionEnglish: "In 'Ankila Mi Das Tuja', whom does Saint Namdev metaphorically address as mother?",
    options: ['रुक्मिणी', 'श्रीविठ्ठल', 'ज्ञानेश्वर', 'ज्ञानोबा'],
    correctIndex: 1,
    explanation: "संत नामदेवांनी पंढरपूरच्या श्रीविठ्ठलाला आई मानून, जशी आई बाळावर माया करते तशी माया विठ्ठलाने करावी अशी विनंती केली आहे.",
    explanationEnglish: "Saint Namdev addresses Lord Vitthal as the divine mother."
  },
  {
    id: 'q4',
    grade: 'Class 10',
    category: 'Grammar - Alankar',
    difficulty: 'Hard',
    question: "'नयन कमल हे उघडत सुंदर' या ओळीतील अलंकार ओळखा.",
    questionEnglish: "Identify the Alankar in the poetic line: 'नयन कमल हे उघडत सुंदर'",
    options: ['उपमा अलंकार', 'उत्प्रेक्षा अलंकार', 'रूपक अलंकार', 'चेतनगुणोक्ती अलंकार'],
    correctIndex: 2,
    explanation: "येथे नयन (डोळे) आणि कमल (कमळ) यांच्यात अभेद दाखवला आहे, कोणतीही तुलनादर्शक शब्द वापरलेले नाहीत, म्हणून हा रूपक अलंकार आहे.",
    explanationEnglish: "Eyes and lotus are portrayed as identical without comparison words, making it Rupak Alankar."
  },
  {
    id: 'q5',
    grade: 'Class 9',
    category: 'Grammar - Shabdasiddhi',
    difficulty: 'Medium',
    question: "खालीलपैकी 'तत्सम' शब्द कोणता आहे?",
    questionEnglish: "Which of the following is a 'Tatsam' word directly from Sanskrit?",
    options: ['दूध', 'झाड', 'अग्नि', 'पान'],
    correctIndex: 2,
    explanation: "'अग्नि' हा शब्द संस्कृतमधून मराठीत जसाच्या तसा आला आहे (तत्सम). दुग्ध चे 'दूध' व पर्ण चे 'पान' तद्भव आहेत; 'झाड' हा देशी शब्द आहे.",
    explanationEnglish: "'अग्नि' is imported unchanged from Sanskrit, making it Tatsam."
  },
  {
    id: 'q6',
    grade: 'Class 9',
    category: 'Literature - Sant Vani',
    difficulty: 'Easy',
    question: "'जैसा वृक्ष तोणी' या अभंगात संतांची तुलना कोणाशी केली आहे?",
    questionEnglish: "In Class 9 Saint Tukaram poem, saints are compared to what?",
    options: ['मेघ (ढग)', 'वृक्ष (झाड)', 'समुद्र', 'नदी'],
    correctIndex: 1,
    explanation: "संत तुकारामांनी संतांचे औदार्य आणि समतोल वृत्ती दर्शवण्यासाठी त्यांची तुलना वृक्षाशी (झाडाशी) केली आहे.",
    explanationEnglish: "Saints are compared to trees (वृक्ष) for their unshakeable peace and selflessness."
  },
  {
    id: 'q7',
    grade: 'Class 10',
    category: 'Grammar - Sentence Types',
    difficulty: 'Easy',
    question: "'कृपया सर्वांनी शांत बसा.' या वाक्याचा प्रकार कोणता?",
    questionEnglish: "Identify the sentence type for: 'कृपया सर्वांनी शांत बसा.'",
    options: ['विधानार्थी वाक्य', 'प्रश्नार्थी वाक्य', 'आज्ञाार्थी वाक्य', 'उद्गारार्थी वाक्य'],
    correctIndex: 2,
    explanation: "वाक्यात विनंती किंवा आज्ञा/हुकूम दिला असल्यास ते आज्ञाार्थी वाक्य (Imperative) असते.",
    explanationEnglish: "Requesting or commanding makes it an Aajnaarthi (Imperative) sentence."
  },
  {
    id: 'q8',
    grade: 'Class 10',
    category: 'Literature - Upavas',
    difficulty: 'Medium',
    question: "'उपास' या विनोदी पाठाचे लेखक कोण आहेत?",
    questionEnglish: "Who is the author of the humorous chapter 'Upavas'?",
    options: ['वपु काळे', 'पु. ल. देशपांडे', 'ना. सं. इनामदार', 'वि. स. खांडेकर'],
    correctIndex: 1,
    explanation: "'उपास' हा लोकप्रिय विनोदी पाठ पुरोगामी लेखक पु. ल. देशपांडे (पुलं) यांनी लिहिला आहे.",
    explanationEnglish: "Pu. La. Deshpande is the acclaimed author of Upavas."
  }
];

// ==========================================
// WRITING SKILLS (उपयोजित लेखन)
// ==========================================
export const WRITING_SKILLS: WritingSkillItem[] = [
  {
    id: 'ws_letter',
    grade: 'Class 10',
    title: 'Formal Letter Writing (पत्रलेखन)',
    marathiTitle: 'औपचारिक पत्रलेखन (मागणी / तक्रार)',
    type: 'Letter',
    format: [
      '1. दिनांक (Date at top left)',
      '2. प्रति, (To: Respectful addressing)',
      '3. विषय: (Subject in 1 clear line)',
      '4. महोदय / महोदया, (Salutation)',
      '5. मुख्य मजकूर (Main body in 2-3 short paragraphs)',
      '6. आपला / आपली विश्वासू (Closing & Sender details)'
    ],
    sampleTitle: 'शालेय क्रीडा साहित्याची मागणी करणारे पत्र',
    sampleBody: `दिनांक: १० ऑगस्ट २०२६

प्रति,
मा. व्यवस्थापक,
स्पोर्ट्सवर्ल्ड दुकान,
एम. जी. रोड, पुणे - ४११००१.

विषय: शालेय क्रीडा साहित्याची मागणी करण्याबाबत...

महोदय,
मी ज्ञानसरिता विद्यालयाचा क्रीडा प्रतिनिधी या नात्याने हे पत्र लिहीत आहे. आमच्या शाळेतील क्रीडा महोत्सवासाठी खालील क्रीडा साहित्याची अत्यंत गरज आहे:

१. क्रिकेट बॅट - ४ नग
२. व्हॉलीबॉल (कास्को) - ३ नग
३. बॅडमिंटन रॅकेट्स - ५ जोड्या

कृपया वरील सर्व साहित्य दर्जेदार आणि योग्य सवलतीत लवकरात लवकर शाळेच्या पत्त्यावर पाठवून द्यावे. बिल सोबत पाठवल्यास त्वरित रक्कम जमा केली जाईल.

आपला विश्वासू,
अंकुश पाटील
(क्रीडा प्रतिनिधी, ज्ञानसरिता विद्यालय)`,
    tips: [
      'Write strictly in formal tone with proper margin alignement',
      'Mention exact subject line clearly (विषय स्पष्ट असावा)',
      'Keep email and address format updated according to latest SSC board rules'
    ]
  },
  {
    id: 'ws_appreciation',
    grade: 'Class 10',
    title: 'Poem Appreciation (काव्यसौंदर्य / रसग्रहण)',
    marathiTitle: 'कविता ग्रहण व काव्यसौंदर्य (८ गुण)',
    type: 'Appreciation',
    format: [
      'अ) कवितेचे कवी / कवयित्री (१ गुण)',
      'आ) कवितेचा विषय (१ गुण)',
      'इ) कवितेतून मिळणारा संदेश (२ गुण)',
      'ई) कवितेची भाषिक वैशिष्ट्ये (२ गुण)',
      'उ) कविता आवडण्याची किंवा न आवडण्याची कारणे (२ गुण)'
    ],
    sampleTitle: 'अंकिला मी दास तुझा - काव्यसौंदर्य नमुना',
    sampleBody: `• कवी: संत नामदेव (वारकरी संप्रदायातील महान संत)
• विषय: परमेश्वराच्या (श्रीविठ्ठलाच्या) कृपेची आर्त याचना व भक्तीभाव.
• संदेश: कठीण प्रसंगात ईश्वरावर दृढ श्रद्धा ठेवावी. आई जशी बाळाचे रक्षण करते, तसा परमेश्वर भक्ताच्या पाठीशी उभा राहतो.
• भाषिक वैशिष्ट्ये: सोपी व प्रवाही मध्ययुगीन मराठी भाषा, विविध दृष्टान्त (आई-बाळ, पक्षिणी-पिल्लू, गाय-वासरू), प्रासादिक रचना.
• आवडण्याचे कारण: आई व बाळाच्या वात्सल्याची समर्पक उदाहरणे मन स्पर्शून जातात.`,
    tips: [
      'Write point-wise for maximum marks in Board exams',
      'Memorize author names and theme for all Class 10 textbook poems'
    ]
  }
];

// ==========================================
// GAMIFICATION BADGES
// ==========================================
export const BADGES: Badge[] = [
  {
    id: 'b1',
    title: 'Marathi Beginner (प्रारंभ)',
    marathiTitle: 'विद्यारंभ',
    description: 'Complete your first lesson or audio reading.',
    icon: '🌱',
    unlocked: true,
    requiredXp: 0
  },
  {
    id: 'b2',
    title: 'Grammar Genius (व्याकरण पंडित)',
    marathiTitle: 'व्याकरण पंडित',
    description: 'Master Samas and Prayog with high quiz scores.',
    icon: '📚',
    unlocked: false,
    requiredXp: 150
  },
  {
    id: 'b3',
    title: 'Quiz Champion (ज्ञानतीर्थ)',
    marathiTitle: 'ज्ञानतीर्थ',
    description: 'Score 100% in any 3 quizzes.',
    icon: '🏆',
    unlocked: false,
    requiredXp: 300
  },
  {
    id: 'b4',
    title: 'Board Exam Ready (१०वी टॉपर)',
    marathiTitle: 'बोर्ड विजेता',
    description: 'Reach 500+ XP points in Class 10 preparation.',
    icon: '🌟',
    unlocked: false,
    requiredXp: 500
  }
];
