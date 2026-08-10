import { KidsAlphabetItem, KidsRhymeItem, KidsStoryItem } from '../types';

export const MARATHI_ALPHABET_DATA: KidsAlphabetItem[] = [
  // Swar (स्वर)
  { letter: 'अ', type: 'swar', wordMarathi: 'अननस', wordEnglish: 'Pineapple', emoji: '🍍', exampleSentence: 'अ वरून अननस गोड गोड!' },
  { letter: 'आ', type: 'swar', wordMarathi: 'आंबा', wordEnglish: 'Mango', emoji: '🥭', exampleSentence: 'आ वरून आंबा रसाळ आंबा!' },
  { letter: 'इ', type: 'swar', wordMarathi: 'इमारत', wordEnglish: 'Building', emoji: '🏢', exampleSentence: 'इ वरून इमारत उंचच उंच!' },
  { letter: 'ई', type: 'swar', wordMarathi: 'ईडलिंबू', wordEnglish: 'Lemon', emoji: '🍋', exampleSentence: 'ई वरून ईडलिंबू आंबट गोड!' },
  { letter: 'उ', type: 'swar', wordMarathi: 'उखळ', wordEnglish: 'Mortar', emoji: '🥣', exampleSentence: 'उ वरून उखळ लाकडी उखळ!' },
  { letter: 'ऊ', type: 'swar', wordMarathi: 'ऊस', wordEnglish: 'Sugarcane', emoji: '🎋', exampleSentence: 'ऊ वरून ऊस गोड गोड रस!' },
  { letter: 'ऋ', type: 'swar', wordMarathi: 'ऋषी', wordEnglish: 'Sage', emoji: '🧘‍♂️', exampleSentence: 'ऋ वरून ऋषी तपस्वी ऋषी!' },
  { letter: 'ए', type: 'swar', wordMarathi: 'एक', wordEnglish: 'One', emoji: '1️⃣', exampleSentence: 'ए वरून एक एकीचे बळ!' },
  { letter: 'ऐ', type: 'swar', wordMarathi: 'ऐरण', wordEnglish: 'Anvil', emoji: '🔨', exampleSentence: 'ऐ वरून ऐरण लोहाराची ऐरण!' },
  { letter: 'ओ', type: 'swar', wordMarathi: 'ओझे', wordEnglish: 'Load', emoji: '📦', exampleSentence: 'ओ वरून ओझे उचलणे!' },
  { letter: 'औ', type: 'swar', wordMarathi: 'औषध', wordEnglish: 'Medicine', emoji: '💊', exampleSentence: 'औ वरून औषध गुणकारी औषध!' },
  { letter: 'अं', type: 'swar', wordMarathi: 'अंबारी', wordEnglish: 'Howdah / Elephant', emoji: '🐘', exampleSentence: 'अं वरून अंबारी हत्तीची अंबारी!' },
  { letter: 'अः', type: 'swar', wordMarathi: 'स्वतः', wordEnglish: 'Self', emoji: '🌟', exampleSentence: 'अः विसर्ग उच्चार स्वतः!' },

  // Vyanjan (व्यंजने)
  { letter: 'क', type: 'vyanjan', wordMarathi: 'कमळ', wordEnglish: 'Lotus', emoji: '🪷', exampleSentence: 'क वरून कमळ पाण्यात फुलते!' },
  { letter: 'ख', type: 'vyanjan', wordMarathi: 'खडू', wordEnglish: 'Chalk', emoji: '🖍️', exampleSentence: 'ख वरून खडू पाटीवर लिहा!' },
  { letter: 'ग', type: 'vyanjan', wordMarathi: 'गवत', wordEnglish: 'Grass', emoji: '🌱', exampleSentence: 'ग वरून गवत हिरवेगार गवत!' },
  { letter: 'घ', type: 'vyanjan', wordMarathi: 'घर', wordEnglish: 'House', emoji: '🏠', exampleSentence: 'घ वरून घर सुंदर आमचे घर!' },
  { letter: 'च', type: 'vyanjan', wordMarathi: 'चमचा', wordEnglish: 'Spoon', emoji: '🥄', exampleSentence: 'च वरून चमचा खाऊचा चमचा!' },
  { letter: 'छ', type: 'vyanjan', wordMarathi: 'छत्री', wordEnglish: 'Umbrella', emoji: '☂️', exampleSentence: 'छ वरून छत्री पावसातील छत्री!' },
  { letter: 'ज', type: 'vyanjan', wordMarathi: 'जहाज', wordEnglish: 'Ship', emoji: '🚢', exampleSentence: 'ज वरून जहाज समुद्रातील जहाज!' },
  { letter: 'झ', type: 'vyanjan', wordMarathi: 'झेंडा', wordEnglish: 'Flag', emoji: '🚩', exampleSentence: 'झ वरून झेंडा तिरंगा झेंडा!' },
  { letter: 'ट', type: 'vyanjan', wordMarathi: 'टपाल', wordEnglish: 'Post Letter', emoji: '✉️', exampleSentence: 'ट वरून टपाल पोस्टमन आजोबा!' },
  { letter: 'ठ', type: 'vyanjan', wordMarathi: 'ठसा', wordEnglish: 'Stamp', emoji: '💮', exampleSentence: 'ठ वरून ठसा लाल रंगाचा ठसा!' },
  { letter: 'ड', type: 'vyanjan', wordMarathi: 'डमरू', wordEnglish: 'Small Drum', emoji: '🥁', exampleSentence: 'ड वरून डमरू वाजे डम डम!' },
  { letter: 'ढ', type: 'vyanjan', wordMarathi: 'ढग', wordEnglish: 'Cloud', emoji: '☁️', exampleSentence: 'ढ वरून ढग आकाशात ढग!' },
  { letter: 'त', type: 'vyanjan', wordMarathi: 'तलवार', wordEnglish: 'Sword', emoji: '⚔️', exampleSentence: 'त वरून तलवार वीरांची तलवार!' },
  { letter: 'थ', type: 'vyanjan', wordMarathi: 'थवा', wordEnglish: 'Flock of birds', emoji: '🦜', exampleSentence: 'थ वरून थवा पक्ष्यांचा थवा!' },
  { letter: 'द', type: 'vyanjan', wordMarathi: 'दप्तर', wordEnglish: 'School Bag', emoji: '🎒', exampleSentence: 'द वरून दप्तर शाळेचे दप्तर!' },
  { letter: 'ध', type: 'vyanjan', wordMarathi: 'धनुष्य', wordEnglish: 'Bow', emoji: '🏹', exampleSentence: 'ध वरून धनुष्य श्रीरामाचे धनुष्य!' },
  { letter: 'न', type: 'vyanjan', wordMarathi: 'नळ', wordEnglish: 'Tap / Water', emoji: '🚰', exampleSentence: 'न वरून नळ पाणी वाचवा!' },
  { letter: 'प', type: 'vyanjan', wordMarathi: 'पतंग', wordEnglish: 'Kite', emoji: '🪁', exampleSentence: 'प वरून पतंग आकाशात पतंग!' },
  { letter: 'फ', type: 'vyanjan', wordMarathi: 'फळ', wordEnglish: 'Fruit', emoji: '🍎', exampleSentence: 'फ वरून फळ खा निरोगी रहा!' },
  { letter: 'ब', type: 'vyanjan', wordMarathi: 'बतख', wordEnglish: 'Duck', emoji: '🦆', exampleSentence: 'ब वरून बतख पोहणारे बतख!' },
  { letter: 'भ', type: 'vyanjan', wordMarathi: 'भंगार', wordEnglish: 'Beetle / Bee', emoji: '🐝', exampleSentence: 'भ वरून भुंगा फुलावर भुंगा!' },
  { letter: 'म', type: 'vyanjan', wordMarathi: 'मांजर', wordEnglish: 'Cat', emoji: '🐱', exampleSentence: 'म वरून मांजर म्याऊ म्याऊ मांजर!' },
  { letter: 'य', type: 'vyanjan', wordMarathi: 'यज्ञ', wordEnglish: 'Sacred Fire', emoji: '🔥', exampleSentence: 'य वरून यज्ञ पावन यज्ञ!' },
  { letter: 'र', type: 'vyanjan', wordMarathi: 'रुपया', wordEnglish: 'Rupee / Coin', emoji: '🪙', exampleSentence: 'र वरून रुपया भारतीय रुपया!' },
  { letter: 'ल', type: 'vyanjan', wordMarathi: 'लसूण', wordEnglish: 'Garlic', emoji: '🧄', exampleSentence: 'ल वरून लसूण पांढरा लसूण!' },
  { letter: 'व', type: 'vyanjan', wordMarathi: 'वडाचे झाड', wordEnglish: 'Banyan Tree', emoji: '🌳', exampleSentence: 'व वरून वडाचे झाड विशाल झाड!' },
  { letter: 'श', type: 'vyanjan', wordMarathi: 'शहामृग', wordEnglish: 'Ostrich', emoji: '🦩', exampleSentence: 'श वरून शहामृग वेगवान पक्षी!' },
  { letter: 'ष', type: 'vyanjan', wordMarathi: 'षटकोन', wordEnglish: 'Hexagon', emoji: '🛑', exampleSentence: 'ष वरून षटकोन ६ बाजू!' },
  { letter: 'स', type: 'vyanjan', wordMarathi: 'ससा', wordEnglish: 'Rabbit', emoji: '🐰', exampleSentence: 'स वरून ससा पांढरा ससा!' },
  { letter: 'ह', type: 'vyanjan', wordMarathi: 'हत्ती', wordEnglish: 'Elephant', emoji: '🐘', exampleSentence: 'ह वरून हत्ती मोठा हत्ती!' },
  { letter: 'ळ', type: 'vyanjan', wordMarathi: 'बाळ', wordEnglish: 'Baby', emoji: '👶', exampleSentence: 'ळ वरून बाळ हसरे बाळ!' },
  { letter: 'क्ष', type: 'vyanjan', wordMarathi: 'क्षत्रिय', wordEnglish: 'Warrior', emoji: '🛡️', exampleSentence: 'क्ष वरून क्षत्रिय शूर क्षत्रिय!' },
  { letter: 'ज्ञ', type: 'vyanjan', wordMarathi: 'ज्ञानेश्वर', wordEnglish: 'Saint Dnyaneshwar', emoji: '📖', exampleSentence: 'ज्ञ वरून ज्ञानपीठ, ज्ञानी!' }
];

export const KIDS_RHYMES_DATA: KidsRhymeItem[] = [
  {
    id: 'k_rhyme_1',
    grade: 'Class 1',
    title: 'Nach Re Mora (नाच रे मोरा)',
    marathiTitle: 'नाच रे मोरा आंब्याच्या वनात',
    category: 'बालगीत',
    emoji: '🦚',
    lines: [
      'नाच रे मोरा, आंब्याच्या वनात, नाच रे मोरा नाच!',
      'ढगांशी वारा साळुंखा झाला, विजेचा ताशा कडकड वाजला,',
      'थेंब थेंब पावसात, नाच रे मोरा नाच!',
      'पावसात न्हाऊ, काहीतरी गाऊ,',
      'थेंबांशी खेळू, आनंदाने गाऊ!'
    ],
    englishTranslation: 'Dance O Peacock in the mango grove! As clouds rumble and rain pours, let us sing and dance together in joy.',
    moralOrTheme: 'Love for rainy season, nature, and joyful singing.'
  },
  {
    id: 'k_rhyme_2',
    grade: 'Class 2',
    title: 'Jhuk Jhuk Agin Gadi (झुक झुक अगिनगाडी)',
    marathiTitle: 'झुक झुक अगिनगाडी धुरांच्या रेघा काढी',
    category: 'बालगीत',
    emoji: '🚂',
    lines: [
      'झुक झुक अगिनगाडी, धुरांच्या रेघा काढी,',
      'चालली झाडीतून, डोंगर नी दरीतून!',
      'गावांना जोडत, प्रवाशांना नेई,',
      'मामाच्या गावाला झटपट पोहचवी!'
    ],
    englishTranslation: 'The train moves along winding tracks through forests and mountains, quickly carrying us to uncle\'s village!',
    moralOrTheme: 'Fun ride on a toy train going to grandma\'s or uncle\'s village.'
  },
  {
    id: 'k_rhyme_3',
    grade: 'Class 3',
    title: 'Asawa Sundar Chocolatecha Bangla (चॉकोलेटचा बंगला)',
    marathiTitle: 'असावा सुंदर चॉकोलेटचा बंगला',
    category: 'बालगीत',
    emoji: '🍫',
    lines: [
      'असावा सुंदर चॉकोलेटचा बंगला,',
      'चांदीच्या झाडाला सोन्याचा पाला!',
      'बिस्कीटांच्या भिंती नी वेफर्सचे छप्पर,',
      'जेवायला बसू सगळे एकत्र एकाच बाकावर!'
    ],
    englishTranslation: 'Imagining a sweet fantasy house made of chocolates, biscuit walls, and wafer roofs where all children feast happily.',
    moralOrTheme: 'Childhood imagination, fantasy, and sharing treats with friends.'
  },
  {
    id: 'k_rhyme_4',
    grade: 'Class 4',
    title: 'Padghamvarti Tipri Padli (पडघमवरती टिपरी पडली)',
    marathiTitle: 'पडघमवरती टिपरी पडली तड तड तड तडम!',
    category: 'कविता',
    emoji: '🌧️',
    lines: [
      'पडघमवरती टिपरी पडली, तड तड तड तडम!',
      'कौलांवरती थेंब टपोरे, तडम तड तड तडम!',
      'म्हातारी वीज आकाशात कडकड कडाडली,',
      'मातीचा सुंदर सुगंध सुटला, धरती हसली!'
    ],
    englishTranslation: 'Raindrops fall on roof tiles like drum beats. The earth glows with fresh petrichor fragrance as thunder strikes.',
    moralOrTheme: 'Sensory experience of rain music and fresh earth scent.'
  },
  {
    id: 'k_rhyme_5',
    grade: 'Class 5',
    title: 'Maya Marathi (मायमराठी)',
    marathiTitle: 'मायमराठी तुझे पांग फेडीन',
    category: 'कविता',
    emoji: '🌺',
    lines: [
      'मायमराठी तुझे पांग मी फेडिन,',
      'तुझ्या आरतीला ही गीते मी गाईन!',
      'अमृताहून गोड तुझी भाषा माझी,',
      'तुझ्या सेवेसाठी जीवन हे साजी!'
    ],
    englishTranslation: 'Mother Marathi, I bow to your sweet nectar-like language and dedicate my poetry to your service.',
    moralOrTheme: 'Pride and respect for Mother Tongue Marathi.'
  }
];

export const KIDS_STORIES_DATA: KidsStoryItem[] = [
  {
    id: 'k_story_1',
    grade: 'Class 1',
    title: 'Sasa Aani Kasav (ससा आणि कासव)',
    marathiTitle: 'ससा आणि कासव शर्यत (The Hare & Tortoise)',
    moral: 'हळूहळू पण सातत्याने काम करणारा नेहमी जिंकतो! (Slow and steady wins the race!)',
    moralEnglish: 'Slow and steady wins the race. Never be arrogant!',
    emoji: '🐢',
    slides: [
      {
        step: 1,
        textMarathi: 'एका जंगलात एक गर्व्हिष्ठ ससा आणि एक नम्र कासव राहत होते. ससा नेहमी कासवाच्या हळू चालण्याची टिंगल करायचा.',
        textEnglish: 'In a forest lived an arrogant hare and a humble tortoise. The hare always made fun of the tortoise\'s slow pace.',
        emoji: '🐰'
      },
      {
        step: 2,
        textMarathi: 'एका दिवशी कासवाने सश्याला धावण्याची शर्यत लावण्याचे आव्हान दिले. सर्व प्राणी शर्यत पाहायला जमले.',
        textEnglish: 'One day, the tortoise challenged the hare to a running race. All forest animals gathered to watch.',
        emoji: '🚩'
      },
      {
        step: 3,
        textMarathi: 'शर्यत सुरू झाली! ससा खूप वेगाने पुढे निघून गेला. त्याला वाटले की कासव फार मागे आहे, म्हणून तो झाडाखाली झोपला.',
        textEnglish: 'The race started! Hare ran fast and went far ahead. Thinking tortoise was way behind, hare took a nap under a tree.',
        emoji: '😴'
      },
      {
        step: 4,
        textMarathi: 'कासव न थांबता हळूहळू पण सतत चालत राहिले. ते झोपलेल्या सश्याला मागे टाकून अंतिम रेषेपर्यंत पोहोचले!',
        textEnglish: 'Without stopping, the tortoise kept walking slowly but steadily. It passed the sleeping hare and reached the finish line!',
        emoji: '🏆'
      }
    ]
  },
  {
    id: 'k_story_2',
    grade: 'Class 2',
    title: 'Chatur Kavla (चतुर कावळा)',
    marathiTitle: 'चतुर कावळा आणि मातीचा माठ (The Thirsty Crow)',
    moral: 'युक्तीने व बुद्धिमत्तेने मोठ्या अडचणीवर मात करता येते! (Where there is a will, there is a way!)',
    moralEnglish: 'Where there is a will, there is a way. Intelligence solves big problems!',
    emoji: '🦅',
    slides: [
      {
        step: 1,
        textMarathi: 'उन्हाळ्यात एका कावळ्याला खूप तहान लागली होती. तो पाण्याचा शोध घेत जंगलात फिरत होता.',
        textEnglish: 'On a hot summer day, a crow was extremely thirsty and searching for water all over the forest.',
        emoji: '☀️'
      },
      {
        step: 2,
        textMarathi: 'त्याला एका बागेत मातीचा एक माठ दिसला. पण माठात तळाशी खूप थोडे पाणी होते, जिथे कावळ्याची चोच पोहोचत नव्हती.',
        textEnglish: 'He found a clay pot in a garden. But there was very little water at the bottom, beyond the reach of his beak.',
        emoji: '🏺'
      },
      {
        step: 3,
        textMarathi: 'कावळ्याने एक युक्ती केली. त्याने शेजारी पडलेले लहान खडे एकामागून एक माठात टाकण्यास सुरुवात केली.',
        textEnglish: 'The clever crow came up with a plan. He picked up small pebbles lying nearby and dropped them into the pot one by one.',
        emoji: '🪨'
      },
      {
        step: 4,
        textMarathi: 'खड्यांमुळे पाणी वर आले! कावळ्याने पोटभर पाणी प्याहिले आणि आनंदाने उडून गेला.',
        textEnglish: 'Due to the pebbles, the water rose to the top! The crow drank his fill and flew away happily.',
        emoji: '💧'
      }
    ]
  },
  {
    id: 'k_story_3',
    grade: 'Class 3',
    title: 'Lakuadtodya Aani Jaldevta (प्रामाणिक लाकूडतोड्या)',
    marathiTitle: 'प्रामाणिक लाकूडतोड्या आणि जलदेवता (The Honest Woodcutter)',
    moral: 'प्रामाणिकपणा हेच सर्वोत्कृष्ट धोरण आहे! (Honesty is the best policy!)',
    moralEnglish: 'Honesty is always rewarded by divine grace.',
    emoji: '🪓',
    slides: [
      {
        step: 1,
        textMarathi: 'एक गरीब लाकूडतोड्या नदीकाठी झाडाच्या वाळलेल्या फांद्या तोडत होता. अचानक त्याची लोखंडी कुऱ्हाड नदीत पडली.',
        textEnglish: 'A poor woodcutter was chopping dry branches by the river. Suddenly his iron axe slipped and fell into the deep water.',
        emoji: '🌊'
      },
      {
        step: 2,
        textMarathi: 'लाकूडतोड्या रडू लागला कारण त्याच्याकडे दुसरी कुऱ्हाड नव्हती. त्याची निष्ठा पाहून नदीतून जलदेवता प्रकट झाली.',
        textEnglish: 'He started crying as he had no other means to earn food. Seeing his distress, the Water Goddess emerged.',
        emoji: '✨'
      },
      {
        step: 3,
        textMarathi: 'जलदेवतेने प्रथम सोन्याची व नंतर चांदीची कुऱ्हाड दाखवली. लाकूडतोड्या म्हणाला, "ही माझी नाही, माझी लोखंडीच आहे."',
        textEnglish: 'Goddess brought out a golden axe and then a silver axe. The honest woodcutter refused both, saying mine is iron.',
        emoji: '🪙'
      },
      {
        step: 4,
        textMarathi: 'त्याच्या सत्यावर प्रसन्न होऊन जलदेवतेने त्याला तिन्ही कुऱ्हाडी बक्षीस म्हणून दिल्या!',
        textEnglish: 'Pleased with his absolute truthfulness and honesty, the Water Goddess gifted him all three axes!',
        emoji: '🎁'
      }
    ]
  }
];
