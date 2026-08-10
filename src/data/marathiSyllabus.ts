import { LiteratureLesson, GrammarTopic, QuizQuestion, WritingSkillItem, Badge } from '../types';

// ==========================================
// CLASS 10 & CLASS 9 LITERATURE LESSONS
// ==========================================
export const LITERATURE_LESSONS: LiteratureLesson[] = [
  // ==========================================
  // CLASS 10 LESSONS (इयत्ता १० वी - कुमारभारती)
  // ==========================================
  {
    id: 'c10_lit_1',
    grade: 'Class 10',
    title: 'Ankila Mi Das Tuja (अंकिला मी दास तुझा)',
    marathiTitle: 'अंकिला मी दास तुझा',
    author: 'Saint Namdev (संत नामदेव)',
    type: 'poem',
    unit: 'Unit 1 - Sant Vani (संतवाणी - अ)',
    estimatedMinutes: 20,
    summaryEnglish: 'In this profound devotional Abhang, Saint Namdev expresses absolute spiritual surrender to Lord Vitthal. He uses four vivid natural analogies (दृष्टान्त)—a mother and child, a mother bird and chick, a cow and calf, and a mother deer and fawn—to illustrate God\'s instant maternal compassion toward devotees.',
    summary: 'या अभंगात संत नामदेव यांनी श्रीविठ्ठलाला मातेची उपमा देऊन, जशी आई आपल्या बाळावर निरपेक्ष प्रेम करते व त्याच्या संरक्षणासाठी धावून जाते, तशीच विठ्ठलाने माझिया काजा (माझ्या हाकेला) त्वरित धावून यावे अशी आर्त भावपूर्ण प्रार्थना केली आहे.',
    contentLines: [
      {
        lineNo: 1,
        text: 'अग्निमाजि पडे बाळू । माता धांवे लवलाहू ॥',
        marathiMeaning: 'जर एखादे लहान बाळ खेळता खेळता अनवधानाने आगीत पडले, तर त्याची आई एका क्षणाचाही विलंब न करता अतिशय वेगाने त्याला वाचवण्यासाठी धावून जाते.',
        englishMeaning: 'If a small child accidentally falls into fire, its mother immediately rushes at full speed without wasting a single second to rescue it.',
        difficultWords: [
          { word: 'अग्निमाजि', meaning: 'आगीमध्ये (In the fire)' },
          { word: 'बाळू', meaning: 'लहान बाळ / मूल (Child)' },
          { word: 'लवलाहू', meaning: 'त्वरित / वेगाने (Instantly / Swiftly)' }
        ],
        literaryNote: 'दृष्टान्त अलंकार - आईच्या अपार वात्सल्याचे आणि मातृप्रेमाचे पहिले प्रतीक.'
      },
      {
        lineNo: 2,
        text: 'तैसा धांवे माझिया काजा । अंकिला मी दास तुझा ॥',
        marathiMeaning: 'हे श्रीविठ्ठला, मी तुला शरण आलेला तुझा नम्र दास (सेवक) आहे. त्या आईसारखाच तूही माझ्या रक्षणासाठी व कार्यासाठी त्वरित धावून ये.',
        englishMeaning: 'O Lord Vitthal, I am Your completely surrendered devotee. Just like that mother, rush swiftly to assist me in my tasks.',
        difficultWords: [
          { word: 'तैसा', meaning: 'त्याप्रमाणे (In that manner)' },
          { word: 'काजा', meaning: 'कामासाठी / रक्षणासाठी (For the work/protection)' },
          { word: 'अंकिला', meaning: 'शरण आलेला / अंकित झालेला (Surrendered devotee)' }
        ],
        literaryNote: 'भक्तीभावाची आर्तता - संतांची विठ्ठलाप्रती असणारी अनन्य निष्ठा.'
      },
      {
        lineNo: 3,
        text: 'सवेचि झेपावे पक्षिणी । पिलीं पडतांंचि धरणी ॥',
        marathiMeaning: 'झाडावरून किंवा घरट्यातून जसे एखादे चिमुकले पिल्लू जमिनीवर पडते, तशीच पक्षिणी (आई) क्षणाचाही उशीर न करता त्याला वाचवायला तत्काळ झेप घेते.',
        englishMeaning: 'The moment a tiny chick slips and falls to the ground from its nest, the mother bird instantly swoops down to safeguard it.',
        difficultWords: [
          { word: 'सवेचि', meaning: 'तत्काळ / लगेचच (Immediately)' },
          { word: 'झेपावे', meaning: 'झेप घेते / वेगाने उडते (Swoops down)' },
          { word: 'धरणी', meaning: 'जमिनीवर (On the earth/ground)' }
        ],
        literaryNote: 'पक्षी जगतातील वात्सल्याचे दुसरे उदाहरण.'
      },
      {
        lineNo: 4,
        text: 'भुकेले वत्सरावे । धेनु हुंबरत धांवे ॥',
        marathiMeaning: 'गोठ्यात किंवा रानात जेव्हा वासरू भुकेने व्याकूळ होऊन हंबरते (आवाज देते), तेव्हा त्याची आई म्हणजेच गाय (धेनु) मोठ्या ममतेने हंबरत त्याच्याकडे धावत सुटते.',
        englishMeaning: 'When a hungry calf cries out in hunger, the cow moos affectionately and runs towards her calf to feed it.',
        difficultWords: [
          { word: 'वत्सरावे', meaning: 'वासराच्या आवाजाने / हुंबरण्याने (At the calf\'s hungry cry)' },
          { word: 'धेनु', meaning: 'गाय (Mother Cow)' },
          { word: 'हुंबरत', meaning: 'हंबरत / ओरडत (Mooing affectionately)' }
        ],
        literaryNote: 'वात्सल्य रसाचा सुंदर आविष्कार.'
      },
      {
        lineNo: 5,
        text: 'वणवा लागला से वनीं । पाडस चिंतीत हरिणी ॥',
        marathiMeaning: 'रानात किंवा जंगलात जेव्हा अचानक मोठा वणवा (आग) पेटतो, तेव्हा आपले लहान पाडस (पिल्लू) आगीत सापडले तर नाही ना, या काळजीने हरिणी अतिशय व्याकूळ व चिंतातुर होते.',
        englishMeaning: 'When a wild forest fire breaks out, the mother deer becomes deeply anxious and distressed for the safety of her fawn.',
        difficultWords: [
          { word: 'वणवा', meaning: 'जंगलातील आग (Forest fire)' },
          { word: 'पाडस', meaning: 'हरणाचे पिल्लू (Fawn)' },
          { word: 'चिंतीत', meaning: 'चिंतातुर / व्याकूळ (Anxious/Worried)' }
        ],
        literaryNote: 'नैसर्गिक आपत्तीमधील मातेच्या व्याकूळतेचे जिवंत वर्णन.'
      },
      {
        lineNo: 6,
        text: 'नामा म्हणे मेघ जैसा । विनवितो चातक तैसा ॥',
        marathiMeaning: 'संत नामदेव म्हणतात, ज्याप्रमाणे काल्पनिक चातक पक्षी केवळ पावसाच्या ढगातील पाण्याचा थेंब पिण्यासाठी ढगाची आळवणी (याचना) करतो, तसाच मीही हे विठ्ठला, तुझ्या कृपारूपी पावसासाठी विनवणी करत आहे.',
        englishMeaning: 'Saint Namdev concludes: Just as the mythical Chatak bird pleads with rainclouds for a single drop of rain, I humbly implore Lord Vitthal for His divine grace.',
        difficultWords: [
          { word: 'नामा', meaning: 'संत नामदेव (Saint Namdev)' },
          { word: 'मेघ', meaning: 'ढग / पाऊस (Raincloud)' },
          { word: 'चातक', meaning: 'केवळ पावसाचे पाणी पिणारा पक्षी (Mythological bird)' }
        ],
        literaryNote: 'रूपक आणि दृष्टान्त - चातक पक्ष्याचे उदाहरण देऊन अनन्य भक्तीची पराकाष्ठा दाखवली आहे.'
      }
    ],
    meanings: [
      { word: 'अग्निमाजि', meaning: 'आगीमध्ये', englishMeaning: 'In the fire' },
      { word: 'लवलाहू', meaning: 'त्वरित / वेगाने', englishMeaning: 'Quickly / Instantly' },
      { word: 'काजा', meaning: 'कामासाठी / संरक्षणासाठी', englishMeaning: 'For the task / protection' },
      { word: 'धेनु', meaning: 'गाय', englishMeaning: 'Mother Cow' },
      { word: 'वत्सर', meaning: 'वासरू', englishMeaning: 'Calf' },
      { word: 'पाडस', meaning: 'हरणाचे पिल्लू', englishMeaning: 'Fawn (deer chick)' },
      { word: 'चातक', meaning: 'पावसाचे पाणी पिणारा काल्पनिक पक्षी', englishMeaning: 'Mythological Chatak bird' }
    ],
    keyTakeaways: [
      'Devotional surrender (भक्तीभाव) to Lord Vitthal depicted through maternal warmth',
      'Use of natural mother-child analogies (दृष्टान्त अलंकार)',
      'Understanding Maharashtra\'s Varkari Sampradaya (वारकरी संप्रदाय) poetry tradition'
    ]
  },
  {
    id: 'c10_lit_1_b',
    grade: 'Class 10',
    title: 'Yogi Sarvakaal Sukhdata (योगी सर्वकाळ सुखदाता)',
    marathiTitle: 'योगी सर्वकाळ सुखदाता',
    author: 'Saint Eknath (संत एकनाथ)',
    type: 'poem',
    unit: 'Unit 1 - Sant Vani (संतवाणी - आ)',
    estimatedMinutes: 20,
    summaryEnglish: 'Saint Eknath compares water (उदक) with a Yogi (संत/साधू). While water provides temporary relief from thirst and cleanses external dirt, a Yogi offers everlasting inner joy, purifies the soul, and uplifts humanity through divine wisdom.',
    summary: 'या अभंगात संत एकनाथ यांनी योगी पुरुष व पाणी यांची तुलना केली असून, पाणी हे क्षणिक तहान भागवते परंतु योगी पुरुष हा सर्वकाळ सर्वांना परमसुख देणारा आणि आत्मिक उद्धार करणारा असतो, हे स्पष्ट केले आहे.',
    contentLines: [
      {
        lineNo: 1,
        text: 'जेवी चंद्रकिरण चकोरासी । पंखा जेवी पिलीयांसी ॥',
        marathiMeaning: 'ज्याप्रमाणे चकोर पक्ष्यासाठी चंद्राची किरणे हेच जीवन असते आणि लहान पिल्लांसाठी आईचे पंख हेच सुरक्षिततेचे छत्र असतात,',
        englishMeaning: 'Just as moonlight is the very life force for the Chakor bird, and a mother\'s wings are the ultimate shelter for her chicks,',
        difficultWords: [
          { word: 'जेवी', meaning: 'ज्याप्रमाणे (Just as)' },
          { word: 'चकोर', meaning: 'चांदणे पिणारा काल्पनिक पक्षी (Mythical bird)' },
          { word: 'पिलीयांसी', meaning: 'पिल्लांसाठी (For the young chicks)' }
        ],
        literaryNote: 'उदाहरण व निसर्गदृष्टान्त अलंकार.'
      },
      {
        lineNo: 2,
        text: 'जीवन जैसे का जीवांसी । तेवी सर्वांसी मृदुत्व ॥',
        marathiMeaning: 'ज्याप्रमाणे पाणी (जीवन) हे सर्व सजीवांसाठी प्राणदायी असते, तसेच योगी पुरुषाचे कोमल शब्द आणि मृदू स्वभाव हा सर्व माणसांना शांती व आनंद देतो.',
        englishMeaning: 'Just as water (Jeevan) gives life to all living beings, the gentle words and compassionate nature of a Yogi comfort everyone.',
        difficultWords: [
          { word: 'जीवन', meaning: 'पाणी / आयुष्य (Water / Life)' },
          { word: 'मृदुत्व', meaning: 'कोमलता / नम्रता (Gentleness / Softness)' }
        ],
        literaryNote: 'शब्दश्लेष - \'जीवन\' शब्दाचे दोन अर्थ: पाणी आणि आयुष्य.'
      },
      {
        lineNo: 3,
        text: 'उदक वरी वरी क्षाळी मळ । योगिया सबाह्य करी निर्मळ ॥',
        marathiMeaning: 'पाणी केवळ शरीराचा व कपड्यांचा वरचा मळ धुवून टाकते, परंतु योगी पुरुष हा माणसाचे अंतःकरण आणि बाह्य मन दोन्ही पूर्णपणे शुद्ध आणि पवित्र करतो.',
        englishMeaning: 'Water merely washes away external dirt from the body, whereas a Yogi purifies a person both internally (mind/soul) and externally.',
        difficultWords: [
          { word: 'उदक', meaning: 'पाणी (Water)' },
          { word: 'क्षाळी', meaning: 'धुवून टाकते (Cleanses)' },
          { word: 'सबाह्य', meaning: 'आत आणि बाहेरून (Internally and externally)' }
        ],
        literaryNote: 'तुलनात्मक दृष्टान्त - पाणी विरूद्ध योगी पुरुषाचे सामर्थ्य.'
      },
      {
        lineNo: 4,
        text: 'उदक तंव क्षणैक तृषा हरी । योगिया दे स्वानंद तृप्ती ॥',
        marathiMeaning: 'पाणी प्यायल्यावर माणसाची तहान काही काळापुरतीच भागते, पण योगी पुरुषाच्या सहवासाने माणसाला अखंड आणि अक्षय्य असा आत्मानंद प्राप्त होतो.',
        englishMeaning: 'Drinking water quenches thirst only temporarily, but the company of a Yogi bestows eternal bliss (Swananda) that never fades.',
        difficultWords: [
          { word: 'तृषा', meaning: 'तहान (Thirst)' },
          { word: 'स्वानंद', meaning: 'आत्मानंद / निजानंद (Self-bliss / Eternal joy)' },
          { word: 'क्षणैक', meaning: 'एका क्षणापुरती (Temporary)' }
        ],
        literaryNote: 'अक्षय्य सुख विरूद्ध क्षणिक सुख यातील फरक.'
      },
      {
        lineNo: 5,
        text: 'उदकाची जे मधुरता । ते रसानेसीचि तत्त्वतां । योगियांचे गोडपण पाहता । होय सर्वेंद्रियांसि तर्पित ॥',
        marathiMeaning: 'पाण्याची गोडी ही फक्त जिभेला जाणवते, परंतु योग्याची अलौकिक गोडी आणि विचार माणसाच्या सर्व ज्ञानेंद्रियांना तृप्त व शांत करतात.',
        englishMeaning: 'The sweetness of water is experienced only by the tongue, but the Yogi\'s divine sweetness satisfies all five human senses.',
        difficultWords: [
          { word: 'रसानेसीचि', meaning: 'जिभेलाच (Only to the tongue)' },
          { word: 'सर्वेंद्रियांसि', meaning: 'सर्व इंद्रियांना (To all senses)' },
          { word: 'तर्पित', meaning: 'तृप्त / समाधानी (Satisfied)' }
        ],
        literaryNote: 'संत एकनाथांची प्रसादिक ओवी शैली.'
      }
    ],
    meanings: [
      { word: 'उदक', meaning: 'पाणी', englishMeaning: 'Water' },
      { word: 'चकोर', meaning: 'चांदणे पिणारा पक्षी', englishMeaning: 'Mythical bird' },
      { word: 'तृषा', meaning: 'तहान', englishMeaning: 'Thirst' },
      { word: 'स्वानंद', meaning: 'आत्मिक आनंद', englishMeaning: 'Eternal soul joy' },
      { word: 'सबाह्य', meaning: 'सर्वांगाने (आत व बाहेरून)', englishMeaning: 'Inside and outside' }
    ],
    keyTakeaways: [
      'Contrast between temporary physical relief (पाणी) and permanent spiritual bliss (योगी)',
      'Understanding Sant Eknath\'s gentle Ovi (ओवी) meter',
      'Value of noble companionship (सत्संग)'
    ]
  },
  {
    id: 'c10_lit_2',
    grade: 'Class 10',
    title: 'Shal (शाल)',
    marathiTitle: 'शाल',
    author: 'Ra. Ga. Jadhav (रा. ग. जाधव)',
    type: 'prose',
    unit: 'Unit 1 - Prose',
    estimatedMinutes: 22,
    summaryEnglish: 'A warm autobiographical essay by renowned literary critic Ra. Ga. Jadhav. Through personal anecdotes involving literary legend Pu. La. Deshpande, a shivering old boatman at Pashan, and a poor mother with an infant, the author illustrates how shawls carry deep human emotional value and how true modesty (शालीनता) transcends physical honors.',
    summary: 'या पाठात प्रसिद्ध समीक्षक रा. ग. जाधव यांनी शालीवरून घडलेले हृदयस्पर्शी प्रसंग सांगितले आहेत. पुलं देशपांडे यांनी दिलेली शाल, शनिवारवाड्याजवळील पुलावर थंडीने कुडकुडणारा म्हातारा, आणि छोटे बाळ असणारी गरीब स्त्री - या प्रसंगांतून खरी शालीनता ही सन्मानाच्या शालीपेक्षा परोपकार आणि संवेदनेत असते, हे सिद्ध केले आहे.',
    contentLines: [
      {
        lineNo: 1,
        text: 'एकदा मी पुलं देशपांडे यांच्याकडे काही कामानिमित्त गेलो होतो. काम झाल्यावर मी निघण्याच्या तयारीत असताना सुनीताबाईंनी मला विचारले, "तुम्हाला शाल दिली तर चालेल का?"',
        marathiMeaning: 'लेखक रा. ग. जाधव जेव्हा महाराष्ट्राचे लाडके व्यक्तिमत्त्व पु. ल. देशपांडे आणि त्यांच्या पत्नी सुनीताबाई यांच्या घरी गेले, तेव्हा त्यांनी आदराने लेखकाला एक शाल भेट देण्याचा प्रस्ताव ठेवला.',
        englishMeaning: 'When author Ra. Ga. Jadhav visited famous humorist Pu. La. Deshpande and his wife Sunitabai, they respectfully offered him a gifted shawl.',
        difficultWords: [
          { word: 'कामानिमित्त', meaning: 'कामाच्या कारणाने (For work)' },
          { word: 'प्रस्ताव', meaning: 'मांडलेला विचार (Proposal)' }
        ],
        literaryNote: 'साहित्यिक आदरातिथ्याचा आणि ऋणाचा प्रसंग.'
      },
      {
        lineNo: 2,
        text: 'मी एका पायावर "हो" म्हटले. पुलं आणि सुनीताबाई यांनी मला शाल द्यावी, हा माझा मोठा गौरव होता. ती शाल मी माझ्या खोलीतल्या सूटकेसमध्ये जपून ठेवून दिली.',
        marathiMeaning: 'लेखकाने ती पुलंची शाल अत्यंत आदराने स्वीकारली. ती शाल त्यांच्यासाठी एक अनमोल ठेवा होती, म्हणून त्यांनी ती वापरावर न काढता जपून पेटीत ठेवली.',
        englishMeaning: 'The author eagerly accepted it with deep pride, treasuring Pu. La.\'s shawl as an invaluable keepsake stored safely in his trunk.',
        difficultWords: [
          { word: 'गौरव', meaning: 'सन्मान / आदर (Honor / Prestige)' },
          { word: 'ठेवा', meaning: 'जपून ठेवलेली वस्तू (Treasured possession)' }
        ],
        literaryNote: 'वस्तूशी जोडलेली भावनिक जिव्हाळ्याची मूल्ये.'
      },
      {
        lineNo: 3,
        text: 'पुढे वाईला विश्वकोशाच्या अध्यक्षांच्या खोलीत मी राहत होतो. खिडकीखाली कृष्णा नदीचा घाट होता. तेथे कडक थंडीच्या दिवसांत एक गरीब स्त्री तिच्या लहान बाळाला टोपलीत ठेवून मासे पकडत होती.',
        marathiMeaning: 'वाई येथील वास्तव्यात लेखकाने खिडकीतून पाहिले की कडाक्याच्या थंडीत एक मासे पकडणारी गरीब महिला आपले चिमुकले बाळ उघड्यावर ठेवून काम करत होती आणि ते बाळ थंडीने कुडकुडत रडत होते.',
        englishMeaning: 'While staying at Wai near the Krishna river, the author noticed a poor woman fishing while her infant child shivered violently in the freezing winter cold inside a basket.',
        difficultWords: [
          { word: 'विश्वकोश', meaning: 'मराठी शब्दकोश/ज्ञानकोश केंद्र (Encyclopedia board)' },
          { word: 'कुडकुडणे', meaning: 'थंडीने अतिशय कापणे (Shivering with cold)' }
        ],
        literaryNote: 'मानवी कारुण्याचा आणि संवेदनशीलतेचा क्षण.'
      },
      {
        lineNo: 4,
        text: 'माझा आत्मा अस्वस्थ झाला. मी पेटीतील पुलं-दिलेली ती मौल्यवान शाल काढली व त्या स्त्रीला हाक मारून खिडकीतून खाली दिली, आणि म्हटले- "बाळाला आधी यात गुंडाळ आणि मग मासे मार!"',
        marathiMeaning: 'लेखकाच्या मनातील दयाभाव जागृत झाला. त्यांनी क्षणाचाही विचार न करता पु. ल. देशपांडे यांची आठवण असलेली शाल त्या भुकेल्या, थंडीने व्याकूळ बाळाला ऊब देण्यासाठी देऊन टाकली.',
        englishMeaning: 'Deeply moved, the author immediately retrieved his prized Pu. La. shawl from his trunk and threw it down to the mother, urging her to wrap her freezing child first.',
        difficultWords: [
          { word: 'अस्वस्थ', meaning: 'कासावीस / दुःखी (Restless/Distressed)' },
          { word: 'मौल्यवान', meaning: 'कीमती / अमूल्य (Priceless)' }
        ],
        literaryNote: 'वस्तूच्या मोहापेक्षा मानवी जीवनाचे मूल्य श्रेष्ठ असते.'
      },
      {
        lineNo: 5,
        text: 'या घटनेमुळे पुलंच्या शालीची ऊब जितकी होती, त्यापेक्षा अधिक ऊब त्या बाळाला वाचवण्याच्या कारुण्याच्या शालीला मिळाली.',
        marathiMeaning: 'पुलंच्या शालीच्या भौतिक उबेपेक्षा, संकटसमयी एखाद्या गरीब प्राण्याला किंवा माणसाला मदत केल्याने मिळणारी आत्मिक ऊब कितीतरी पटीने मोठी असते, हा विचार इथे व्यक्त झाला आहे.',
        englishMeaning: 'The author realized that the spiritual warmth of saving a freezing child far surpassed the physical warmth of any gifted woolen shawl.',
        difficultWords: [
          { word: 'कारुण्य', meaning: 'दया / दयाभाव (Compassion / Mercy)' },
          { word: 'आत्मिक ऊब', meaning: 'मनातील समाधान (Spiritual warmth)' }
        ],
        literaryNote: 'शालीचे व्यावहारिक मूल्य विरूद्ध भावनिक/नैतिक मूल्य.'
      },
      {
        lineNo: 6,
        text: 'शनिवारवाड्याच्या पुलावर एक अत्यंत म्हातारा भिक्षेकरी कडक थंडीत अंगावर कपडे नसल्यामुळे कुडकुडत पडलेला असायचा.',
        marathiMeaning: 'पुण्यातील शनिवारवाड्याच्या पुलावरून जाताना लेखकाने एका अत्यंत वृद्ध भिकाऱ्याला अंगात पुरेसे कपडे नसल्यामुळे कडाक्याच्या थंडीत थरथरताना पाहिले.',
        englishMeaning: 'Near Pune\'s Shanwar Wada bridge, the author often saw an impoverished elderly beggar shivering helplessly without proper winter clothing.',
        difficultWords: [
          { word: 'भिक्षेकरी', meaning: 'भिकारी (Beggar)' },
          { word: 'कडाका', meaning: 'तीव्रता / प्रचंड थंडी (Severe cold)' }
        ],
        literaryNote: 'समाजातील विषमता आणि गरिबीचे वास्तव.'
      },
      {
        lineNo: 7,
        text: 'मी दुकानातून दोन नव्या कोऱ्या शाली विकत घेतल्या आणि त्या म्हाताऱ्याला नेऊन दिल्या. म्हाताऱ्याने हात जोडून मला मनापासून आशीर्वाद दिले.',
        marathiMeaning: 'लेखकाने स्वतःच्या पैशाने दोन नवीन शाली खरेदी करून त्या वृद्ध माणसाला पांघरण्यासाठी दिल्या, ज्यामुळे त्या वृद्धाच्या डोळ्यांत कृतज्ञतेचे अश्रू आले.',
        englishMeaning: 'The author bought two brand new shawls from a local store and presented them to the old man, who offered heartfelt tears of blessings.',
        difficultWords: [
          { word: 'कोऱ्या', meaning: 'नवीन / वापर न केलेल्या (Brand new)' },
          { word: 'कृतज्ञता', meaning: 'उपकाराची माहिती (Gratitude)' }
        ],
        literaryNote: 'प्रत्यक्ष कृतीतून परोपकार करण्याचा धडा.'
      },
      {
        lineNo: 8,
        text: 'शालीमुळे शालीनता येते की जाते? शाल हे सन्मानाचे प्रतीक आहे, पण बरेचदा शालींच्या वर्षावामुळे खरी शालीनता हरवून जाण्याचा धोका असतो.',
        marathiMeaning: 'लेखक एक महत्त्वपूर्ण प्रश्न विचारतात - मान-सन्मानाच्या शाली मिळाल्याने माणसाचा नम्र स्वभाव टिकतो की अहंकार वाढतो? खरे तर शालीशिवायही माणूस नम्र राहू शकतो.',
        englishMeaning: 'Does receiving ceremonial shawls enhance modesty or foster pride? The author reflects that true humility exists independently of physical awards.',
        difficultWords: [
          { word: 'शालीनता', meaning: 'नम्रता / सौजन्य (Modesty / Humility)' },
          { word: 'प्रतीक', meaning: 'खूण / चिन्ह (Symbol)' }
        ],
        literaryNote: 'वैचारिक व तत्त्वज्ञानात्मक मंथन.'
      }
    ],
    meanings: [
      { word: 'शालीनता', meaning: 'नम्रता / सौजन्यता', englishMeaning: 'Modesty / Humility' },
      { word: 'कुडकुडणे', meaning: 'थंडीने कापणे', englishMeaning: 'Shivering in cold' },
      { word: 'कारुण्य', meaning: 'दया / कपा', englishMeaning: 'Compassion / Mercy' },
      { word: 'ऋण', meaning: 'उपकार', englishMeaning: 'Gratitude / Debt of love' },
      { word: 'गौरव', meaning: 'आदर / सन्मान', englishMeaning: 'Honor / Respect' }
    ],
    keyTakeaways: [
      'Difference between symbolic honor (सन्मान) and genuine human compassion (संवेदना)',
      'Real generosity lies in helping shivering and needy people',
      'Rich Marathi prose style of Ra. Ga. Jadhav with moral lessons'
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
    estimatedMinutes: 20,
    summaryEnglish: 'A beloved humor masterpiece by Maharashtra\'s icon Pu. La. Deshpande. It narrates Pant\'s hilarious journey to shed 50 pounds through strict fasting and exercise, alongside contradictory diet rules forced by his enthusiastic chawl neighbors.',
    summary: 'पंथांनी आपले वाढलेले वजन ५० पौंडांनी कमी करण्यासाठी "उपास" (डाएट) करण्याचे ठरवले. परंतु चाळीतील शेजाऱ्यांनी दिलेले परस्परविरोधी आणि विनोदी सल्ले, दोरीवरच्या उड्यांचे अपघात व शेवटी वजन न घटता उलट वाढण्याची खुसखुशीत कहाणी पु. ल. देशपांडे यांनी रंगवली आहे.',
    contentLines: [
      {
        lineNo: 1,
        text: 'माझ्या खाजगी उपोषणाची हकीकत चाळीत जाहीर झाली आणि येताजाता प्रत्येक जण मला वजन कमी करण्याचे सल्ले देऊ लागला.',
        marathiMeaning: 'पंथांनी वजन कमी करण्यासाठी उपवास सुरू करण्याचे गुपित जेव्हा चाळीत फुटले, तेव्हा चाळीतील प्रत्येक रहिवासी स्वतःला डॉक्टर समजून सल्ले देऊ लागला.',
        englishMeaning: 'When Pant\'s secret weight-loss fasting routine became public knowledge in the chawl, every single neighbor transformed into an instant nutrition expert.',
        difficultWords: [
          { word: 'हकीकत', meaning: 'गोष्ट / बातमी (News/Fact)' },
          { word: 'उपोषित', meaning: 'उपास करणारा (Fasting)' }
        ],
        literaryNote: 'चाळ संस्कृती आणि विनोदी प्रसंगाची सुरुवात.'
      },
      {
        lineNo: 2,
        text: 'सोकाजी त्रिलोकेकर म्हणाले - "पंत, सर्वात आधी साखर सोडा! साखरेने वजन खूप वाढते." तर जनोबा रेगे म्हणाले - "बटाटा सोडा, बटाट्यात खूप चरबी असते!"',
        marathiMeaning: 'शेजाऱ्यांचे सल्ले सुरू झाले; कोणी साखर सोडायला सांगितली, तर कोणी बटाटा, भात आणि शेवटी वाफेवर पाणी पिण्याचा विचीत्र सल्ला दिला.',
        englishMeaning: 'Sokaji advised Pant to ban sugar completely, while Janoba Rege insisted that potatoes were the main villain causing weight gain.',
        difficultWords: [
          { word: 'चरबी', meaning: 'मेद / फॅट (Fat)' },
          { word: 'परस्परविरोधी', meaning: 'एकमेकांच्या उलट (Contradictory)' }
        ],
        literaryNote: 'शेजाऱ्यांच्या मोफत सल्ल्यांवर मारलेला उपरोधिक टोला.'
      },
      {
        lineNo: 3,
        text: 'काशीनाथ नाडकर्णी म्हणाले - "भात सोडणे सर्वात सोपे आहे. मी तर म्हणतो, खाणेच सोडून द्या!"',
        marathiMeaning: 'काशीनाथ नाडकर्णी यांनी भात सोडण्याचा सल्ला दिला, ज्यामुळे पंथांनी आहारातून भात, पोळी, आणि शेवटी सर्व गोड पदार्थ बाद केले.',
        englishMeaning: 'Kashinath suggested giving up rice altogether, prompting Pant to eliminate rotis, sweets, and carbohydrates from his daily plate.',
        difficultWords: [
          { word: 'निराहार', meaning: 'काहीही न खाणे (Fasting without food)' }
        ],
        literaryNote: 'अतिउत्साही सल्ल्यांमधील अतिशयोक्ती.'
      },
      {
        lineNo: 4,
        text: 'मी वजन कमी करण्यासाठी दोरीवरच्या उड्या मारण्यास सुरुवात केली. पण पहिल्याच दिवशी आमच्या लहानशा खोलीत दोरी फिरवताना घरातल्या काचेच्या आणि पितळेच्या भांड्यांना धक्का लागून मोठा आवाज झाला!',
        marathiMeaning: 'पंथांनी जेव्हा लहानशा चाळीच्या खोलीत दोरीवरच्या उड्या मारणे सुरू केले, तेव्हा पहिल्याच उडीला दोरी पंख्याला व घरातील भांड्यांत अडकून मोठा गदारोळ झाला.',
        englishMeaning: 'When Pant tried skipping rope inside his tiny chawl room, the rope immediately tangled into the ceiling fan and knocked down metallic kitchen utensils.',
        difficultWords: [
          { word: 'गदारोळ', meaning: 'मोठा गोंधळ / आवाज (Commotion / Chaos)' },
          { word: 'धाडधाड', meaning: 'पडण्याचा आवाज (Crashing sound)' }
        ],
        literaryNote: 'शारीरिक विनोदाचा (Physical Comedy) सुंदर नमुना.'
      },
      {
        lineNo: 5,
        text: 'शेवटी महिनाभर कडक उपास, दोरीच्या उड्या आणि बिनसाखरेचा चहा पिऊन मी जेव्हा वेइंग मशीनवर उभा राहिलो, तेव्हा माझे वजन कमी होण्याऐवजी दोन पौंडांनी वाढले होते!',
        marathiMeaning: 'एवढा कडक उपास आणि त्रास सहन करूनही जेव्हा पंथांनी वजन मोजले, तेव्हा वजन कमी होण्याऐवजी उलट २ पौंडांनी वाढल्याचे पाहून पंथ हताश झाले.',
        englishMeaning: 'After a month of torture, skipping, and sugarless tea, Pant stepped onto the weighing scale only to discover he had gained 2 additional pounds!',
        difficultWords: [
          { word: 'हताश', meaning: 'निराश / दुःखी (Disappointed)' },
          { word: 'वेइंग मशीन', meaning: 'वजन मोजण्याचे यंत्र (Weighing scale)' }
        ],
        literaryNote: 'पाठाचा शेवटाकडील अनपेक्षित विनोदी वळण (Climax).'
      }
    ],
    meanings: [
      { word: 'उपास', meaning: 'उपवास / डाएट', englishMeaning: 'Fasting / Weight loss diet' },
      { word: 'हकीकत', meaning: 'गोष्ट / हकीगत', englishMeaning: 'Fact / Story' },
      { word: 'सल्ला', meaning: 'मार्गदर्शन / सूचना', englishMeaning: 'Advice / Recommendation' },
      { word: 'गदारोळ', meaning: 'गोंधळ / आरडाओरडा', englishMeaning: 'Commotion / Chaos' }
    ],
    keyTakeaways: [
      'Mastery of situational and verbal Marathi humor (विनोदी शैली)',
      'Satire on people giving unsolicited advice in neighborhood communities',
      'Understanding Pu. La. Deshpande\'s legendary writing style'
    ]
  },
  {
    id: 'c10_lit_4',
    grade: 'Class 10',
    title: 'Ashwasak Chitra (आश्वासक चित्र)',
    marathiTitle: 'आश्वासक चित्र',
    author: 'Niraja (निरजा)',
    type: 'poem',
    unit: 'Unit 2 - Poem',
    estimatedMinutes: 18,
    summaryEnglish: 'A progressive modern Marathi poem by Niraja emphasizing gender equality (स्त्री-पुरुष समानता). It portrays a young girl playing with a toy kitchen set and a boy playing with a ball, gradually learning to share and appreciate each other\'s roles without traditional stereotypes.',
    summary: 'स्त्री-पुरुष समानतेचे सुंदर भविष्य रेखाटणारी ही कविता आहे. चिमुकली मुलगी भातुकलीचा खेळ खेळत आहे आणि मुलगा चेंडू उंचावत आहे. दोघेही एकमेकांचे खेळ शिकतात आणि भविष्यात दोघेही मिळून संसार व बाह्य विश्व सांभाळतील, असा विश्वासाचा किरण कवयित्रीने दाखवला आहे.',
    contentLines: [
      {
        lineNo: 1,
        text: 'तापलेल्या उन्हाच्या आडोशाला बसून खेळते आहे एक मुलगी केव्हाची.',
        marathiMeaning: 'दुपारच्या कडक उन्हात घराच्या सावलीत बसून एक लहान मुलगी खूप वेळापासून मन लावून भातुकलीचा (खेळण्यातील स्वयंपाकाचा) खेळ खेळत आहे.',
        englishMeaning: 'Under the shaded corner away from the scorching afternoon sun, a young girl has been happily playing with her miniature toy kitchen set.',
        difficultWords: [
          { word: 'आडोसा', meaning: 'ओट्याची वा भिंतीची सावली (Shade / Shelter)' },
          { word: 'केव्हाची', meaning: 'खूप वेळापासून (For a long time)' }
        ],
        literaryNote: 'पारंपरिक स्त्री भूमिकेचे बालपणीचे दृश्य.'
      },
      {
        lineNo: 2,
        text: 'मांडीवर घेते बाहुलीला, उचापतीने थोपटते तिला, आणि मग शेजारी ठेवलेल्या चिमुकल्या गॅसवर ठेवते आधणाचे भांडे.',
        marathiMeaning: 'ती लहान मुलगी आपल्या खेळण्यातील बाहुलीला मांडीवर घेऊन आईसारखी थोपटते आणि खेळण्यातील गॅसवर भाताचे पाणी (आधण) उकळायला ठेवते.',
        englishMeaning: 'She gently cradles her doll on her lap, lulling it to sleep like a loving mother, and then places a miniature pot on her toy stove.',
        difficultWords: [
          { word: 'आधण', meaning: 'भात शिजवण्यासाठी उकळायला ठेवलेले पाणी (Boiling water for rice)' },
          { word: 'थोपटते', meaning: 'हळुवार थाप मारते (Gently pats to sleep)' }
        ],
        literaryNote: 'संसाराचे व कौटुंबिक संस्कारांचे प्रतीक.'
      },
      {
        lineNo: 3,
        text: 'शेजारीच खेळतो आहे एक मुलगा चेंडू उंच उडवून, आणि अचूक झेलतो आहे तो हातात.',
        marathiMeaning: 'त्याच मुलीच्या शेजारी एक लहान मुलगा चेंडू आकाशात उंच फेकून तो न पाडता कौशल्याने हातात झेलण्याचा खेळ खेळत आहे.',
        englishMeaning: 'Nearby, a young boy is playing with a ball, tossing it high into the air and skillfully catching it with precision.',
        difficultWords: [
          { word: 'अचूक', meaning: 'न चुकता (Accurately / Perfectly)' },
          { word: 'झेलतो', meaning: 'पकडतो (Catches)' }
        ],
        literaryNote: 'पुरुषांच्या बाह्य आणि मैदानी कौशल्याचे प्रतीक.'
      },
      {
        lineNo: 4,
        text: 'मुलगी पाहत राहते त्याच्याकडे कुतूहलाने. मग अचानक ती बाहुलीला बाजूला ठेवते आणि उभी राहते त्याच्यासमोर.',
        marathiMeaning: 'ती मुलगी मुलाचा चेंडूचा खेळ उत्सुकतेने पाहते आणि मग आपली बाहुली बाजूला ठेवून मुलाकडे जाते, जणू तिलाही तो खेळ शिकायचा आहे.',
        englishMeaning: 'The girl watches his game with curious eyes. Then, putting her doll aside, she steps in front of him ready to try his game.',
        difficultWords: [
          { word: 'कुतूहल', meaning: 'उत्सुकता (Curiosity)' }
        ],
        literaryNote: 'रूढ सीमा ओलांडण्याची पहिली पायरी.'
      },
      {
        lineNo: 5,
        text: 'मुलगा चेंडू तिच्या हातात देतो. मुलगी चेंडू उंच उडवते आणि अगदी मुलासारखीच तो अचूक झेलते!',
        marathiMeaning: 'मुलगा आधी साशंकतेने चेंडू तिच्या हातात देतो, पण ती मुलगी न घाबरता चेंडू उंच उडवून तितक्याच कौशल्याने तो हातात झेलून दाखवते.',
        englishMeaning: 'The boy hands her the ball. She tosses it high up and catches it flawlessly just like the boy.',
        difficultWords: [
          { word: 'आत्मविश्वास', meaning: 'स्वतःवर विश्वास (Self-confidence)' }
        ],
        literaryNote: 'मुलींमध्येही मुलांइतकेच कौशल्य असते, हे सिद्ध करणारा प्रसंग.'
      },
      {
        lineNo: 6,
        text: 'मग ती त्याला म्हणते- "तू करशील माझ्यासारखा भातुकलीचा खेळ?" मुलगा हसतो आणि दोन्ही हातांनी भातुकलीची भांडी हातात घेतो.',
        marathiMeaning: 'चेंडू झेलल्यानंतर मुलगी मुलाला विचारते की तू माझ्यासारखा स्वयंपाकाचा खेळ खेळशील का? मुलगाही कोणताही संकोच न बाळगता खेळण्यातील भांडी हातात घेतो.',
        englishMeaning: 'She then asks him: "Will you play my kitchen game?" The boy smiles and comfortably holds the tiny pots in his hands.',
        difficultWords: [
          { word: 'भातुकली', meaning: 'लहान मुलांचा खोटा-खोटा स्वयंपाकाचा खेळ (Toy kitchen game)' },
          { word: 'संकोच', meaning: 'लाज / अडचण (Hesitation / Shyness)' }
        ],
        literaryNote: 'परस्पर सहकार्य आणि लिंगभेद दूर होण्याचे सुंदर प्रतीक.'
      },
      {
        lineNo: 7,
        text: 'माझ्या घराच्या खिडकीतून मी पाहत आहे हे आश्वासक चित्र - जिथे उद्याच्या जगात दोन्ही हात एकत्र मिळून संसारही सांभाळतील आणि चेंडूही झेलतील!',
        marathiMeaning: 'कवयित्री खिडकीतून हे आशेचे दृश्य पाहत आहे. भविष्यात स्त्री आणि पुरुष दोघेही एकमेकांच्या कामांचा आदर करून एकत्रितपणे घराची व जगाची जबाबदारी पेलतील.',
        englishMeaning: 'From my window, I witness this reassuring picture of the future—where men and women together will handle both home duties and external challenges equally.',
        difficultWords: [
          { word: 'आश्वासक', meaning: 'विश्वास देणारे / आशेचे (Reassuring / Hopeful)' },
          { word: 'समानता', meaning: 'स्त्री-पुरुष सरखेपणा (Gender equality)' }
        ],
        literaryNote: 'काव्याचा मुख्य संदेश - स्त्री-पुरुष समानतेचे सुंदर भविष्य.'
      }
    ],
    meanings: [
      { word: 'आश्वासक', meaning: 'विश्वास देणारे / आशेचे किरण', englishMeaning: 'Reassuring / Promising' },
      { word: 'भातुकली', meaning: 'लहान मुलांचा खोटा-खोटा स्वयंपाकाचा खेळ', englishMeaning: 'Miniature kitchen set game' },
      { word: 'कुतूहल', meaning: 'उत्सुकता', englishMeaning: 'Curiosity' },
      { word: 'आडोसा', meaning: 'भिंतीची वा झाडाची सावली', englishMeaning: 'Shaded shelter' }
    ],
    keyTakeaways: [
      'Promoting gender equality (स्त्री-पुरुष समानता) without discrimination',
      'Breaking traditional stereotypes of gendered toys and roles',
      'Modern realistic poetry style by Niraja'
    ]
  },

  // ==========================================
  // CLASS 9 LESSONS (इयत्ता ९ वी - कुमारभारती)
  // ==========================================
  {
    id: 'c9_lit_1',
    grade: 'Class 9',
    title: 'Jaisa Vruksha Tani (जैसा वृक्ष तोणी)',
    marathiTitle: 'जैसा वृक्ष तोणी',
    author: 'Saint Tukaram (संत तुकाराम)',
    type: 'poem',
    unit: 'Unit 1 - Sant Vani (संतवाणी - अ)',
    estimatedMinutes: 20,
    summaryEnglish: 'A classic Abhang by Saint Tukaram drawing a direct comparison between a saintly person (संत) and a tree (वृक्ष). Just as a tree remains completely indifferent whether someone worships it or chops it down, a true Saint remains calm, humble, and compassionate in praise and insult alike.',
    summary: 'संतांचे महत्त्व सांगताना संत तुकाराम वृक्षाचा दृष्टान्त देतात. वृक्ष पूजणाऱ्याला फळे व सावली देतो आणि तोडणाऱ्यावरही रागवत नाही; त्याप्रमाणेच संत मान-अपमान, सुख-दुःख यांत समतोल राहून जगाच्या कल्याणासाठी जगतात.',
    contentLines: [
      {
        lineNo: 1,
        text: 'जैसा वृक्ष तोणी न मानिती मान । पूजा अथवा छेदना न मानिती ॥',
        marathiMeaning: 'ज्याप्रमाणे झाडाला (वृक्षाला) कोणी येऊन त्याची पूजा केली म्हणून आनंद होत नाही, आणि कोणी कुऱ्हाडीने त्याला तोडले (छेदले) म्हणून राग किंवा दुःख होत नाही,',
        englishMeaning: 'Just as a tree remains totally unaffected whether someone comes to worship it or chops it down with an axe,',
        difficultWords: [
          { word: 'तोणी', meaning: 'त्याप्रमाणे / जसा (Just like)' },
          { word: 'छेदना', meaning: 'कापणे / तोडणे (Cutting down / Chopping)' },
          { word: 'मान', meaning: 'आदर / सन्मान (Honor / Respect)' }
        ],
        literaryNote: 'दृष्टान्त अलंकार - संतांची तुलना वृक्षाच्या निष्काम वृत्तीशी केली आहे.'
      },
      {
        lineNo: 2,
        text: 'न येती मनामध्ये काहीच विकार । समत्वे निर्मळ दोन्ही ठायी ॥',
        marathiMeaning: 'झाडाच्या मनात पूजणाऱ्याबद्दल प्रेम किंवा तोडणाऱ्याबद्दल द्वेष असा कोणताही वाईट विकार निर्माण होत नाही. ते दोन्ही परिस्थितींत समतोल (शांत) राहते.',
        englishMeaning: 'No negative emotions like hatred or attachment arise in a tree\'s mind; it remains uniformly serene in both conditions.',
        difficultWords: [
          { word: 'विकार', meaning: 'मनातील वाईट भाव / द्वेष (Negative emotion/Hatred)' },
          { word: 'समत्वे', meaning: 'समानतेने / समभावाने (With equanimity)' },
          { word: 'निर्मळ', meaning: 'शुद्ध / पवित्र (Pure/Clean)' }
        ],
        literaryNote: 'संतांच्या समभावाचे (Equanimity) वर्णन.'
      },
      {
        lineNo: 3,
        text: 'अमोघ फळे देई जयासी छाये । तेवी संतकाये जगतासी ॥',
        marathiMeaning: 'वृक्ष स्वतः उन्हात जळतो, पण माणसाला मधुर फळे आणि थंड सावली देतो. अगदी तसेच संत पुरुष स्वतः कष्ट सोसून अखंड जगाच्या कल्याणासाठी कार्य करतात.',
        englishMeaning: 'A tree bears harsh heat itself while offering sweet fruits and cool shade to travelers; similarly, saints live selflessly for the good of the world.',
        difficultWords: [
          { word: 'अमोघ', meaning: 'अमूल्य / न व्यर्थ जाणारे (Priceless/Fruitful)' },
          { word: 'संतकाये', meaning: 'संतांचे शरीर व आयुष्य (Saint\'s life and body)' },
          { word: 'छाये', meaning: 'सावली (Shade)' }
        ],
        literaryNote: 'परोपकार (Altruism) आणि निष्काम सेवेचे प्रतीक.'
      },
      {
        lineNo: 4,
        text: 'तुका म्हणे ऐसे पुरुष जे जगती । तयांची चरणी लोळावे ॥',
        marathiMeaning: 'संत तुकाराम म्हणतात, असे जे महान व निष्पाप संत या जगात वावरतात, त्यांच्या चरणी (पायांवर) माणसाने अतिशय नम्रतेने नतमस्तक झाले पाहिजे.',
        englishMeaning: 'Saint Tukaram concludes: One should humbly bow at the sacred feet of such noble, selfless saints who walk upon this earth.',
        difficultWords: [
          { word: 'तुका', meaning: 'संत तुकाराम (Saint Tukaram)' },
          { word: 'लोळावे', meaning: 'लीन व्हावे / नतमस्तक व्हावे (Bow down humbly)' },
          { word: 'तयांची', meaning: 'त्यांच्या (At their feet)' }
        ],
        literaryNote: 'संतांप्रती असणारी अपार श्रद्धा आणि लीनता.'
      }
    ],
    meanings: [
      { word: 'छेदना', meaning: 'तोडणे / कापणे', englishMeaning: 'Cutting / Chopping' },
      { word: 'अमोघ', meaning: 'अमूल्य / गोड', englishMeaning: 'Priceless / Fruitful' },
      { word: 'विकार', meaning: 'मनातील वाईट विचार (राग, द्वेष)', englishMeaning: 'Flaw / Negative passion' },
      { word: 'लोळावे', meaning: 'चरणस्पर्श करून लीन व्हावे', englishMeaning: 'Surrender at feet' }
    ],
    keyTakeaways: [
      'Equanimity (समभाव) in joy and sorrow, praise and insult',
      'Altruism (परोपकार) modeled by trees and saintly figures',
      'Understanding Saint Tukaram\'s rhythmic Abhang structure'
    ]
  },
  {
    id: 'c9_lit_1_b',
    grade: 'Class 9',
    title: 'Dharila Pandharicha Chor (धरिला पंढरीचा चोर)',
    marathiTitle: 'धरिला पंढरीचा चोर',
    author: 'Sant Janabai (संत जनाबाई)',
    type: 'poem',
    unit: 'Unit 1 - Sant Vani (संतवाणी - आ)',
    estimatedMinutes: 18,
    summaryEnglish: 'A humorous yet deeply emotional Abhang by female Varkari saint Janabai. She metaphorically treats Lord Vitthal as a "thief" who stole her heart, capturing Him with the rope of love (भक्तीचा दोर) and imprisoning Him inside her heart forever.',
    summary: 'या अभंगात संत जनाबाई यांनी श्रीविठ्ठलाला प्रेमाच्या अधिकाराने "पंढरीचा चोर" म्हटले आहे. आपल्या हृदयाच्या बंदिखान्यात विठ्ठलाला भक्तीच्या दोराने घट्ट बांधून ठेवल्याचे वर्णन अत्यंत लाडिक आणि भावनिक भाषेत केले आहे.',
    contentLines: [
      {
        lineNo: 1,
        text: 'धरिला पंढरीचा चोर । गळां बांधुनिया दोर ॥',
        marathiMeaning: 'मी पंढरपूरचा चोर असलेल्या श्रीविठ्ठलाला पकडले आहे आणि त्याच्या गळ्यात माझ्या भक्तीचा व प्रेमाचा भक्कम दोर बांधला आहे.',
        englishMeaning: 'I have caught the thief of Pandharpur (Lord Vitthal) and tied a firm rope of love around His neck!',
        difficultWords: [
          { word: 'दोर', meaning: 'दोरखंड / दोरी (Rope of devotion)' },
          { word: 'पंढरीचा चोर', meaning: 'श्रीविठ्ठल (Lord Vitthal)' }
        ],
        literaryNote: 'रूपक आणि लाडिक भक्तीभावाचा नमुना.'
      },
      {
        lineNo: 2,
        text: 'हृदय बंदिखाना केला । आंत विठ्ठल कोंडीला ॥',
        marathiMeaning: 'मी माझ्या हृदयाचाच एक भक्कम तुरुंग (बंदिखाना) केला आहे आणि त्यात विठ्ठलाला कायमचे कोंडून ठेवले आहे, जेणेकरून तो पळून जाऊ शकणार नाही.',
        englishMeaning: 'I converted my heart into a prison cell and locked Vitthal inside so He can never escape my love!',
        difficultWords: [
          { word: 'बंदिखाना', meaning: 'तुरुंग / कैदखाना (Prison cell)' },
          { word: 'कोंडीला', meaning: 'कौशल्याने अडकवले / कैदेत ठेवले (Locked inside)' }
        ],
        literaryNote: 'हृदयात देव वसण्याचे सुंदर रूपक.'
      },
      {
        lineNo: 3,
        text: 'शब्दें के ली शब्दकाडी । विठ्ठला पायीं घातली बेडी ॥',
        marathiMeaning: 'मी नामास्मरणाच्या शब्दांची मजबूत साखळी व बेडी तयार करून ती विठ्ठलाच्या पायांत घातली आहे.',
        englishMeaning: 'I forged fetters made of holy chants and fastened them around Vitthal\'s feet so He stays bound to me.',
        difficultWords: [
          { word: 'शब्दकाडी', meaning: 'शब्दांची साखळी (Chain of words/chants)' },
          { word: 'बेडी', meaning: 'पायातील साखळी (Fetters / Handcuffs)' }
        ],
        literaryNote: 'नामस्मरणाचे महत्त्व.'
      },
      {
        lineNo: 4,
        text: 'सोहं शब्दाचा मारा केला । विठ्ठल काकुळती आला ॥',
        marathiMeaning: 'जेव्हा मी \'सोहं\' (मीच ब्रह्म आहे) या आत्मज्ञानाचा विठ्ठलावर मारा केला, तेव्हा विठ्ठल दयाळूपणे माझ्यापुढे काकुळतीला (दया मागायला) आला.',
        englishMeaning: 'When I struck Him with the spiritual truth of \'Soham\' (I am Divine), Vitthal lovingly begged for mercy.',
        difficultWords: [
          { word: 'सोहं', meaning: 'मीच ब्रह्म आहे (I am the Supreme Spirit)' },
          { word: 'काकुळती', meaning: 'दया मागायला / शरण यायला (Begging lovingly)' }
        ],
        literaryNote: 'अद्वैत तत्त्वज्ञान आणि भक्तीचा सुंदर मेळ.'
      },
      {
        lineNo: 5,
        text: 'जनी म्हणे बा विठ्ठला । जीवे न सोडी मी तुला ॥',
        marathiMeaning: 'संत जनाबाई म्हणतात, हे माझ्या लाडक्या विठ्ठला, आता मी तुला माझ्या प्राणापलीकडे जपेन आणि जिवंत असेपर्यंत माझ्या हृदयातून कधीही सोडून देणार नाही!',
        englishMeaning: 'Janabai proclaims: O dearest Vitthal, I will hold You dearer than my life and never let You leave my heart!',
        difficultWords: [
          { word: 'जनी', meaning: 'संत जनाबाई (Sant Janabai)' },
          { word: 'जीवे', meaning: 'प्राणाने / जिवाने (With life)' }
        ],
        literaryNote: 'वात्सल्य आणि अनन्य भक्तीचा कळस.'
      }
    ],
    meanings: [
      { word: 'बंदिखाना', meaning: 'तुरुंग / कैदखाना', englishMeaning: 'Prison cell' },
      { word: 'सोहं', meaning: 'मी तोच (ईश्वर) आहे हे ज्ञान', englishMeaning: 'Non-dual soul realization' },
      { word: 'काकुळती', meaning: 'दया वा विनवणी करणे', englishMeaning: 'Imploring affectionately' },
      { word: 'बेडी', meaning: 'साखळी', englishMeaning: 'Shackles / Chains' }
    ],
    keyTakeaways: [
      'Intimate, affectionate relationship (माधुर्य भक्ती) with God',
      'Use of imaginative metaphors (तुरुंग, बेडी, चोर)',
      'Legacy of female Varkari poets in Marathi literature'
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
    estimatedMinutes: 20,
    summaryEnglish: 'An engaging informative essay by L. M. Kadu introducing middle school students to the world of cartoons (हास्यचित्रे) and caricatures (व्यंगचित्रे). Through iconic artworks of Mario Miranda, Shi. Da. Phadnis, and R. K. Laxman, the lesson teaches students how artists capture innocent childhood expressions with minimal lines.',
    summary: 'हास्यचित्रे आणि व्यंगचित्रे यातील सूक्ष्म फरक स्पष्ट करून प्रसिद्ध चित्रकारांच्या कलाकृतींमधील लहान मुलांचे मनमोहक, निरागस जग लेखकाने उलगडून दाखवले आहे. शि. दा. फडणवीस, मारिओ मिरांडा आणि आर. के. लक्ष्मण यांच्या चित्रांची ओळख या पाठात करून दिली आहे.',
    contentLines: [
      {
        lineNo: 1,
        text: 'व्यंगचित्र आणि हास्यचित्र या दोन्हीमध्ये फरक असतो. हास्यचित्र म्हणजे केवळ माणसाला हसवणारे चित्र, तर व्यंगचित्र माणसाला हसवण्यासोबतच विचार करायला लावणारे चित्र असते.',
        marathiMeaning: 'लेखक प्रथम दोन चित्रांमधील फरक सांगतात- हास्यचित्र केवळ गम्मत व हास्य निर्माण करते, तर व्यंगचित्र हे समाजातील विसंगती दाखवून मानवी विचारांना चालना देते.',
        englishMeaning: 'The author distinguishes between simple cartoons and satirical caricatures—a cartoon makes us laugh, while a caricature prompts thoughtful social reflection.',
        difficultWords: [
          { word: 'व्यंगचित्र', meaning: 'दोष व विसंगती दाखवणारे चित्र (Caricature / Satire)' },
          { word: 'हास्यचित्र', meaning: 'हसवणारे सोपे चित्र (Humorous Cartoon)' }
        ],
        literaryNote: 'चित्रकलेची शास्त्रीय व्याख्या आणि प्रकार.'
      },
      {
        lineNo: 2,
        text: 'शी. दा. फडणवीस यांच्या चित्रांमधील लहान मुलांची निरागसता, मोठे-मोठे डोळे आणि त्यांच्या चेहऱ्यावरील भाव मनाला भुरळ घालतात.',
        marathiMeaning: 'प्रसिद्ध चित्रकार शि. दा. फडणवीस यांनी काढलेल्या चित्रांमधील लहान मुले अतिशय निष्पाप व जिवंत वाटतात.',
        englishMeaning: 'Artist Shi. Da. Phadnis renders children with large expressive eyes and innocent expressions that instantly captivate readers.',
        difficultWords: [
          { word: 'भुरळ घालणे', meaning: 'मोहित करणे / आवडणे (To captivate / fascinate)' },
          { word: 'निरागसता', meaning: 'निष्पापपणा (Innocence)' }
        ],
        literaryNote: 'बालचित्रकारांच्या शैलीची वैशिष्ट्ये.'
      },
      {
        lineNo: 3,
        text: 'गोव्यातील प्रसिद्ध चित्रकार मारिओ मिरांडा यांच्या चित्रात गोव्यातील गावकरी, लहान मुले, कुत्री आणि तिथले निसर्गसौंदर्य रेषांच्या जादूने जिवंत होते.',
        marathiMeaning: 'मारिओ मिरांडा यांच्या चित्रांमध्ये गोव्याची गजबजलेली संस्कृती आणि धावणारी लहान मुले अत्यंत रेखीवपणे रेखाटलेली दिसतात.',
        englishMeaning: 'Goan artist Mario Miranda effortlessly brings Goan villages, energetic children, and playful dogs alive through dynamic ink lines.',
        difficultWords: [
          { word: 'रेषांची जादू', meaning: 'चित्रातील रेषांचे कौशल्य (Magic of lines)' }
        ],
        literaryNote: 'प्रांतीय संस्कृती आणि चित्रांचा संगम.'
      },
      {
        lineNo: 4,
        text: 'आर. के. लक्ष्मण यांच्या \'कॉमन मॅन\' सोबत दिसणारी मुले ही निष्पाप असूनही गंभीर सामाजिक समस्यांवर भाष्य करणारी असतात.',
        marathiMeaning: 'भारताचे महान व्यंगचित्रकार आर. के. लक्ष्मण यांनी काढलेली मुले ही देशातील सामान्य माणसाच्या वेदना व वास्तव मांडतात.',
        englishMeaning: 'Legendary cartoonist R. K. Laxman depicted common Indian children who silently highlighted real societal issues alongside his famous Common Man.',
        difficultWords: [
          { word: 'भाष्य करणे', meaning: 'विचार व्यक्त करणे / टीका करणे (Comment upon)' },
          { word: 'कॉमन मॅन', meaning: 'सामान्य भारतीय नागरिक (The Common Man)' }
        ],
        literaryNote: 'सामाजिक भान आणि व्यंगचित्रकला.'
      }
    ],
    meanings: [
      { word: 'व्यंगचित्र', meaning: 'समाजातील दोष दाखवणारे चित्र', englishMeaning: 'Caricature / Satirical drawing' },
      { word: 'निरागसता', meaning: 'निष्पापपणा', englishMeaning: 'Innocence' },
      { word: 'भुरळ घालणे', meaning: 'मोहित करणे', englishMeaning: 'To mesmerize / fascinate' },
      { word: 'भाष्य', meaning: 'स्पष्टीकरण व विचार', englishMeaning: 'Commentary / Reflection' }
    ],
    keyTakeaways: [
      'Understanding difference between simple cartoons (हास्यचित्रे) and caricatures (व्यंगचित्रे)',
      'Appreciating legendary Indian artists: Shi. Da. Phadnis, Mario Miranda, and R. K. Laxman',
      'Developing observation skills for visual storytelling'
    ]
  },
  {
    id: 'c9_lit_3',
    grade: 'Class 9',
    title: 'Aamhi Chaalvu Ha Pudhe Vaarasa (आम्ही चालवू हा पुढे वारसा)',
    marathiTitle: 'आम्ही चालवू हा पुढे वारसा',
    author: 'Jagdish Khebudkar (जगदीश खेबूडकार)',
    type: 'poem',
    unit: 'Unit 2 - Poem',
    estimatedMinutes: 18,
    summaryEnglish: 'A patriotic inspirational poem by renowned lyricist Jagdish Khebudkar. Students express gratitude to their Guru (teacher) and solemnly pledge to preserve and carry forward the rich heritage of moral values, knowledge, hard work, and patriotism.',
    summary: 'गुरुंनी दिलेल्या ज्ञानाचा, सत्याचा आणि राष्ट्रसेवेचा पवित्र वारसा शिष्यांनी अखंडपणे पुढे चालवण्याचा निर्धार या गीतातून व्यक्त केला आहे. गुरुप्रती कृतज्ञता आणि राष्ट्रकर्तव्याची जाणीव या कवितेचा मुख्य गाभा आहे.',
    contentLines: [
      {
        lineNo: 1,
        text: 'गुरुने दिला ज्ञानरुपी वसा । आम्ही चालवू हा पुढे वारसा ॥',
        marathiMeaning: 'आमच्या आदरणीय शिक्षकांनी (गुरुंनी) आम्हाला जो सत्याचा, ज्ञानाचा आणि चांगल्या संस्कारांचा वसा (व्रत) दिला आहे, तो वारसा आम्ही आयुष्यात कधीही खंडित होऊ न देता अखंड पुढे चालवू.',
        englishMeaning: 'Our respected teacher bestowed upon us the sacred pledge of knowledge; we resolve to carry forward this great heritage forever.',
        difficultWords: [
          { word: 'वसा', meaning: 'अंगीकारलेले व्रत / संकल्प (Sacred vow/pledge)' },
          { word: 'वारसा', meaning: 'पूर्वजांकडून मिळालेली ठेव (Heritage / Legacy)' }
        ],
        literaryNote: 'गुरु-शिष्य परंपरेचे उदात्त वर्णन.'
      },
      {
        lineNo: 2,
        text: 'पिता बंधू स्नेही तुम्ही सोबती । दिला धीर प्रेमे दिली सन्मती ॥',
        marathiMeaning: 'गुरु हेच आमचे माता-पिता, भाऊ आणि मित्र आहेत. त्यांनी आम्हाला कठीण प्रसंगांत प्रेमाने धीर दिला आणि सन्मार्ग (सद्बुद्धी) दाखवला.',
        englishMeaning: 'You acted as our parent, sibling, friend, and guide—giving us courage and steering us along the righteous path.',
        difficultWords: [
          { word: 'सन्मती', meaning: 'चांगली बुद्धी / चांगला मार्ग (Righteous wisdom)' },
          { word: 'धीर', meaning: 'धीर / धैर्य (Courage / Support)' }
        ],
        literaryNote: 'गुरुच्या विविध रूपांचे वर्णन.'
      },
      {
        lineNo: 3,
        text: 'नभोमंडळी तारका शोभती । तसे दीप आम्ही तमस्कातली ॥',
        marathiMeaning: 'ज्याप्रमाणे काळ्याकुट्ट आकाशात तेजस्वी तारे चमकतात, त्याचप्रमाणे अज्ञानाच्या अंधारात आम्ही ज्ञानाचे छोटे दिवे बनून प्रकाश पसरवू.',
        englishMeaning: 'Just as bright stars illuminate the night sky, we shall shine as lamps of truth amidst the darkness of ignorance.',
        difficultWords: [
          { word: 'नभोमंडळी', meaning: 'आकाशात (In the sky)' },
          { word: 'तमस्कातली', meaning: 'अंधारातील (In darkness)' },
          { word: 'तारका', meaning: 'तारे (Stars)' }
        ],
        literaryNote: 'रूपक अलंकार - ज्ञानाचा प्रकाश विरूद्ध अज्ञानाचा अंधार.'
      },
      {
        lineNo: 4,
        text: 'न भीऊ न हटू कधी संकटी । करू राष्ट्रसेवा खऱ्या आपुल्या मातीची ॥',
        marathiMeaning: 'जीवनात कितीही संकटे आली तरी आम्ही घाबरणार नाही किंवा पाठीमागे हटणार नाही; आम्ही प्रामाणिकपणे आमच्या मातृभूमीची आणि देशाची सेवा करू.',
        englishMeaning: 'We shall never tremble nor retreat before hardship; we dedicate our lives to serving our sacred motherland.',
        difficultWords: [
          { word: 'मातीची', meaning: 'मातृभूमीची / देशाची (Motherland)' },
          { word: 'राष्ट्रसेवा', meaning: 'देशाची सेवा (Service to nation)' }
        ],
        literaryNote: 'राष्ट्रभक्ती आणि शौर्याचा निर्धार.'
      }
    ],
    meanings: [
      { word: 'वसा', meaning: 'अंगीकारलेले व्रत / नियम', englishMeaning: 'Sacred vow / Commitment' },
      { word: 'वारसा', meaning: 'परंपरेने मिळालेली मौल्यवान ठेव', englishMeaning: 'Heritage / Legacy' },
      { word: 'सन्मती', meaning: 'सद्बुद्धी / चांगले विचार', englishMeaning: 'Good wisdom' },
      { word: 'तमस्क', meaning: 'अंधार / अज्ञान', englishMeaning: 'Darkness / Ignorance' }
    ],
    keyTakeaways: [
      'Gratitude toward teachers (गुरुभक्ती)',
      'Preserving moral heritage and national service (राष्ट्रसेवा)',
      'Rhythmic Marathi lyric style of Jagdish Khebudkar'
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
