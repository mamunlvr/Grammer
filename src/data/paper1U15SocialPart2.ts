import type { Paper1GapItem, Paper1Passage } from './paper1Types';
import { SC38_PARAGRAPHS, SC38_VOCABULARY, SC38_MCQS_SET1_2 } from './paper1U15SocialBase';
import { SC38_MCQS_SET3_6 } from './paper1U15SocialMcqsB';
import { SC38_SHORT_QUESTIONS } from './paper1U15SocialQ2';
import { SC38_GAP_FILLS_A } from './paper1U15SocialQ3A';

export const SC38_GAP_FILLS_B: Paper1GapItem[] = [
  {
    id: 'sn-g-or4',
    setLabel: 'Or iv',
    boardRef: "CtgB '24; Gazipur Cantonment '24; Manikganj Govt. High '24",
    textEn:
      'As internet technology advanced, numerous websites emerged to foster relations (a) ____ people worldwide. By (b) ____ social media platforms, we can (c) ____ ideas together and experience being part of a global village. Social media expands rapidly for (d) ____ low-cost access, bringing the entire world within easy (e) ____.',
    answers: ['among', 'using', 'share / exchange', 'being / its', 'reach'],
    explanationBn: 'অনেকের মাঝে সম্পর্ক (among), ব্যবহার করে (using), মতবিনিময় (share/exchange), সস্তা হওয়ায় (being) এবং সহজ নাগালে (reach)।',
  },
  {
    id: 'sn-g-or5',
    setLabel: 'Or v',
    boardRef: "BAF Shaheen Dhaka '24; Bhola Govt. Girls' '24; Cumilla Modern '18",
    textEn:
      'Through modern internet technology, many websites have been (a) ____ to simplify global social connections. These platforms (b) ____ social networking services or social networks. Paying only a minimal internet service fee, users can (c) ____ shared interests and activities internationally. Several reasons explain the rapid (d) ____ of social services—mainly because most are free, letting anyone (e) ____ them at negligible ISP cost.',
    answers: ['designed / created', 'are called / are known as', 'share / exchange', 'expansion / growth', 'use / access'],
    explanationBn: 'তৈরি/নকশা করা হয়েছে (designed/created), পরিচিত (are known as), ভাগাভাগি করা (share), দ্রুত প্রসার (expansion/growth) এবং ব্যবহার করা (use)।',
  },
  {
    id: 'sn-g-or6',
    setLabel: 'Or vi',
    boardRef: "Natore Govt. Girls' High School '17",
    textEn:
      'Internet represents a major (a) ____ of modern science and technology, enabling countless helpful websites. Such sites are (b) ____ as social networking services—including X, Google+, and Facebook. Being (c) ____, they allow online communication through the (d) ____, enabling users everywhere to (e) ____ common interests and activities globally.',
    answers: ['wonder / blessing / gift', 'known', 'web-based', 'internet', 'share / exchange'],
    explanationBn: 'আধুনিক বিজ্ঞানের আশীর্বাদ/বিস্ময় (blessing/wonder), পরিচিত (known), ওয়েব-ভিত্তিক (web-based), ইন্টারনেট (internet) এবং ভাগাভাগি করা (share)।',
  },
  {
    id: 'sn-g-or7',
    setLabel: 'Or vii',
    boardRef: "Rajendrapur Cantonment Public School & College '18",
    textEn:
      'Modern (a) ____ of the internet have helped build diverse websites known as social networking services. On these networks, people can (b) ____ thoughts and interests with users (c) ____ the globe. These platforms (d) ____ us with everyone worldwide and let us publish personal (e) ____ online.',
    answers: ['advantages', 'share / exchange', 'around / across', 'connect / link', 'profiles'],
    explanationBn: 'ইন্টারনেটের সুবিধা (advantages), মতবিনিময় (share), বিশ্বজুড়ে (around/across), যুক্ত করে (connect) এবং ব্যক্তিগত প্রোফাইল (profiles)।',
  },
];

export const PAPER1_SC38_SOCIAL: Paper1Passage = {
  id: 'u15-l2-social-network',
  unitNumber: 15,
  seenCode: 'SC 38',
  lessonLabel: 'Lesson 2(B)',
  titleEn: 'Social Network Services',
  titleBn: 'সামাজিক যোগাযোগ সেবাসমূহ',
  textbookPage: 'Page 189',
  boardInfo: "DB '24, RB '19, JB '24, CB '20, SB '24, CtgB '24, DJB '20",
  isPartialFromPdf: false,
  partialNoteBn: 'সংযুক্ত PDF-এর পৃষ্ঠা ৩০–৩৫ থেকে সম্পূর্ণ ১৯টি শব্দার্থ, ৪২টি MCQ (Set-1..6), ২৫টি ২ দাগের প্রশ্ন (Set-1..5) এবং ৮টি Q3 শূন্যস্থান (Main + Or i..vii) যুক্ত করা হয়েছে।',
  paragraphs: SC38_PARAGRAPHS,
  vocabulary: SC38_VOCABULARY,
  mcqs: [...SC38_MCQS_SET1_2, ...SC38_MCQS_SET3_6],
  shortQuestions: SC38_SHORT_QUESTIONS,
  gapFills: [...SC38_GAP_FILLS_A, ...SC38_GAP_FILLS_B],
};

export const PAPER1_SC39_GRAFFITI: Paper1Passage = {
  id: 'u16-graffiti',
  unitNumber: 16,
  seenCode: 'SC 39',
  lessonLabel: 'Unit 16',
  titleEn: 'Graffiti',
  titleBn: 'গ্রাফিতি / দেয়ালচিত্র',
  textbookPage: 'Page 196',
  boardInfo: "Barishal Cadet '25, Annada Govt. High '25, Dr. Khastagir '25, Sylhet Pilot '25, Satis Chandra '25",
  isPartialFromPdf: true,
  partialNoteBn: 'সংযুক্ত PDF-এর পৃষ্ঠা ৩৫-এ ইউনিট ১৬ (Graffiti)-এর প্রারম্ভিক ৩টি প্যারাগ্রাফ পাওয়া গেছে। চাইলে বাকি অংশ বই থেকে পেস্ট করে AI প্রশ্ন জেনারেট করতে পারেন।',
  paragraphs: [
    {
      id: 'p1',
      labelBn: 'প্যারা ১',
      en: 'The anonymous street artist Banksy famously remarked that true art ought to comfort those in distress while unsettling the complacent—an idea capturing graffiti’s bold, defiant essence.',
      bn: 'ছদ্মনামে পরিচিত স্ট্রিট আর্টিস্ট ব্যাংকসির বিখ্যাত বক্তব্য অনুযায়ী শিল্প অশান্ত মানুষকে স্বস্তি দেয় এবং আরামপ্রিয়দের নাড়া দেয়—যা গ্রাফিতির প্রতিবাদী চেতনাকে প্রকাশ করে।',
    },
    {
      id: 'p2',
      labelBn: 'প্যারা ২',
      en: 'On 16 July 2024, Abu Sayeed—an unarmed student organizer during the quota reform movement at Begum Rokeya University, Rangpur—was fatally shot by police while standing with outstretched arms, leaving his grieving mother Monowara Begum asking in anguish why her son was killed for merely seeking a job.',
      bn: '২০২৪ সালের ১৬ জুলাই রংপুরের বেগম রোকেয়া বিশ্ববিদ্যালয়ে কোটা সংস্কার আন্দোলনের নিরস্ত্র সংগঠক আবু সাঈদ হাত প্রসারিত করে দাঁড়িয়ে থাকা অবস্থায় পুলিশের গুলিতে নিহত হন; তাঁর শোকার্ত মা মনোয়ারা বেগম কাঁদতে কাঁদতে জানতে চান চাকরি না দিলে কেন তাঁকে হত্যা করা হলো।',
    },
    {
      id: 'p3',
      labelBn: 'প্যারা ৩',
      en: 'Since the 1960s, graffiti in Bangladesh has functioned as a potent medium of resistance—such as in 1966 when activists spray-painted anti-Ayub slogans on walls as covert protest against an authoritarian regime.',
      bn: '১৯৬০-এর দশক থেকে বাংলাদেশে গ্রাফিতি প্রতিবাদের শক্তিশালী মাধ্যম হিসেবে কাজ করছে; যেমন ১৯৬৬ সালে আন্দোলনকারীরা স্বৈরশাসনের বিরুদ্ধে গোপন প্রতিবাদের ভাষা হিসেবে দেয়ালে আইয়ুব খানের বিরুদ্ধে স্লোগান লিখেছিল।',
    },
  ],
  vocabulary: [
    { word: 'defiance', pos: 'n.', bn: 'প্রতিবাদ / অমান্যতা', enMeaning: 'open resistance or bold disobedience', synonym: 'resistance, challenge', antonym: 'obedience' },
    { word: 'encapsulate', pos: 'v.', bn: 'সংক্ষেপে প্রকাশ করা', enMeaning: 'to express core features briefly', synonym: 'summarize, capture', antonym: '—' },
    { word: 'covert', pos: 'adj.', bn: 'গোপন / প্রচ্ছন্ন', enMeaning: 'not openly displayed or hidden', synonym: 'secret, hidden', antonym: 'overt, open' },
    { word: 'repressive', pos: 'adj.', bn: 'দমনমূলক', enMeaning: 'harshly controlling people’s freedom', synonym: 'oppressive', antonym: 'democratic' },
  ],
  mcqs: [
    {
      id: 'gr-m1',
      setLabel: 'Practice',
      boardRef: 'SC 39',
      questionEn: 'Since which decade has graffiti served as a voice of resistance in Bangladesh?',
      questionBn: 'বাংলাদেশে কোন দশক থেকে গ্রাফিতি প্রতিবাদের মাধ্যম হিসেবে ব্যবহৃত হচ্ছে?',
      options: ['The 1940s', 'The 1960s', 'The 1990s', 'The 2010s'],
      optionsBn: ['১৯৪০-এর দশক', '১৯৬০-এর দশক', '১৯৯০-এর দশক', '২০১০-এর দশক'],
      correctIndex: 1,
      paraRef: 'প্যারা ৩',
      evidenceEn: 'Since the 1960s, graffiti in Bangladesh has functioned as a potent medium of resistance.',
      evidenceBn: '১৯৬০-এর দশক থেকে গ্রাফিতি প্রতিবাদের শক্তিশালী মাধ্যম।',
      explanationBn: 'প্যারা ৩-এর প্রথম বাক্যেই ‘1960s’ উল্লেখ রয়েছে।',
    },
  ],
  shortQuestions: [],
  gapFills: [],
};
