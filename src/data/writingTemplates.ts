export type WritingCategoryId =
  | 'paragraph'
  | 'composition'
  | 'report'
  | 'application'
  | 'chart'
  | 'letter_email'
  | 'dialogue'
  | 'story';

export type WritingToneMode = 'positive' | 'negative' | 'mixed';

export interface WritingCategoryMeta {
  id: WritingCategoryId;
  labelEn: string;
  labelBn: string;
  shortDescBn: string;
  accentHex: string;
  activeBg: string;
  textAccent: string;
}

export const WRITING_CATEGORIES: WritingCategoryMeta[] = [
  {
    id: 'paragraph',
    labelEn: 'Paragraph',
    labelBn: 'প্যারাগ্রাফ',
    shortDescBn: 'Good Side · Cause & Effect · Mixed',
    accentHex: '#1E3A8A',
    activeBg: 'bg-[#1E3A8A] text-white border-[#1E3A8A]',
    textAccent: 'text-[#1E3A8A]',
  },
  {
    id: 'composition',
    labelEn: 'Composition',
    labelBn: 'কম্পোজিশন / রচনা',
    shortDescBn: 'পজিটিভ, নেগেটিভ ও মিশ্র ফ্রেমওয়ার্ক',
    accentHex: '#0F766E',
    activeBg: 'bg-[#0F766E] text-white border-[#0F766E]',
    textAccent: 'text-[#0F766E]',
  },
  {
    id: 'report',
    labelEn: 'Report',
    labelBn: 'নিউজপেপার রিপোর্ট',
    shortDescBn: 'সমস্যা-ভিত্তিক (১৪+) ও অনুষ্ঠান-ভিত্তিক (১০)',
    accentHex: '#9A3412',
    activeBg: 'bg-[#9A3412] text-white border-[#9A3412]',
    textAccent: 'text-[#9A3412]',
  },
  {
    id: 'application',
    labelEn: 'Application',
    labelBn: 'ফরমাল আবেদনপত্র',
    shortDescBn: 'জনপ্রতিনিধি (৬) ও স্কুল/কলেজ সুবিধা (১২)',
    accentHex: '#0369A1',
    activeBg: 'bg-[#0369A1] text-white border-[#0369A1]',
    textAccent: 'text-[#0369A1]',
  },
  {
    id: 'chart',
    labelEn: 'Graph & Chart',
    labelBn: 'গ্রাফ ও পাই চার্ট',
    shortDescBn: 'ভিজ্যুয়াল চার্ট, ফরম্যাট ও সম্পূর্ণ উত্তর',
    accentHex: '#6D28D9',
    activeBg: 'bg-[#6D28D9] text-white border-[#6D28D9]',
    textAccent: 'text-[#6D28D9]',
  },
  {
    id: 'letter_email',
    labelEn: 'Letter & E-mail',
    labelBn: 'চিঠি ও ই-মেইল',
    shortDescBn: 'পজিটিভ ও নেগেটিভ উপদেশমূলক কাঠামো',
    accentHex: '#9D174D',
    activeBg: 'bg-[#9D174D] text-white border-[#9D174D]',
    textAccent: 'text-[#9D174D]',
  },
  {
    id: 'dialogue',
    labelEn: 'Dialogue',
    labelBn: 'ডায়ালগ / সংলাপ',
    shortDescBn: 'পজিটিভ ও নেগেটিভ উভয় পাশের সংলাপ',
    accentHex: '#15803D',
    activeBg: 'bg-[#15803D] text-white border-[#15803D]',
    textAccent: 'text-[#15803D]',
  },
  {
    id: 'story',
    labelEn: 'Completing Story',
    labelBn: 'কমপ্লিটিং স্টোরি',
    shortDescBn: '৪টি একক ফরম্যাটে ৭১টি গল্প ও বাংলা অর্থ',
    accentHex: '#92400E',
    activeBg: 'bg-[#92400E] text-white border-[#92400E]',
    textAccent: 'text-[#92400E]',
  },
];

export interface VocabItem {
  en: string;
  bn: string;
}

export const NEGATIVE_ESSENTIAL_VOCAB: VocabItem[] = [
  { en: 'Menace / Curse', bn: 'অভিশাপ / বিপদ' },
  { en: 'Alarming / Grave', bn: 'উদ্বেগজনক / মারাত্মক' },
  { en: 'Devastating / Far-reaching', bn: 'বিধ্বংসী / সুদূরপ্রসারী' },
  { en: 'Root cause', bn: 'মূল কারণ' },
  { en: 'Vulnerable', bn: 'ঝুঁকিপূর্ণ / দুর্বল' },
  { en: 'Social unrest', bn: 'সামাজিক অস্থিরতা' },
  { en: 'Stringent laws', bn: 'কঠোর আইন' },
  { en: 'Mass awareness', bn: 'গণসচেতনতা' },
  { en: 'Collective effort', bn: 'সম্মিলিত প্রচেষ্টা' },
  { en: 'Eradicate / Root out', bn: 'নির্মূল করা' },
];

export const POSITIVE_ESSENTIAL_VOCAB: VocabItem[] = [
  { en: 'Invaluable asset', bn: 'অমূল্য সম্পদ' },
  { en: 'Guiding light', bn: 'পথপ্রদর্শক আলো' },
  { en: 'Foundation', bn: 'দৃঢ় ভিত্তি' },
  { en: 'Moral growth', bn: 'নৈতিক উন্নতি' },
  { en: 'Mutual respect', bn: 'পারস্পরিক শ্রদ্ধা' },
  { en: 'Nation-building', bn: 'জাতি গঠন' },
  { en: 'Steady progress', bn: 'ধারাবাহিক অগ্রগতি' },
  { en: 'Active citizen', bn: 'সক্রিয় নাগরিক' },
  { en: 'Brighter horizon', bn: 'উজ্জ্বল ভবিষ্যৎ' },
  { en: 'Indispensable', bn: 'অপরিহার্য' },
];

export interface CeremonyTopic {
  id: string;
  en: string;
  bn: string;
  group: 'national' | 'institute';
  defaultHeadline: string;
  defaultActivity: string;
}

export const CEREMONY_TOPICS: CeremonyTopic[] = [
  {
    id: 'cer-1',
    en: 'International Mother Language Day (21st February)',
    bn: 'আন্তর্জাতিক মাতৃভাষা দিবস (২১শে ফেব্রুয়ারি)',
    group: 'national',
    defaultHeadline: 'International Mother Language Day Observed',
    defaultActivity: 'wreath-laying at the Shaheed Minar, patriotic songs, recitation, and discussion',
  },
  {
    id: 'cer-2',
    en: 'Independence Day (26th March)',
    bn: 'স্বাধীনতা দিবস (২৬শে মার্চ)',
    group: 'national',
    defaultHeadline: 'Independence Day Celebrated with Enthusiasm',
    defaultActivity: 'flag hoisting, march-past, patriotic songs, and discussion on liberation',
  },
  {
    id: 'cer-3',
    en: 'Victory Day (16th December)',
    bn: 'বিজয় দিবস (১৬ই ডিসেম্বর)',
    group: 'national',
    defaultHeadline: 'Victory Day Observed with Due Solemnity',
    defaultActivity: 'paying homage to the martyrs, cultural performances, debate, and essay contest',
  },
  {
    id: 'cer-4',
    en: 'Pahela Baishakh Celebration',
    bn: 'পহেলা বৈশাখ উদযাপন',
    group: 'national',
    defaultHeadline: 'Pahela Baishakh Celebrated Colourfully',
    defaultActivity: 'a colourful Baishakhi rally, traditional folk songs, poetry recitation, and cultural fair',
  },
  {
    id: 'cer-5',
    en: 'Birth / Death Anniversary of a Great Person',
    bn: 'কোনো মহান ব্যক্তির জন্ম / মৃত্যুবার্ষিকী',
    group: 'national',
    defaultHeadline: 'Anniversary of a Great Personality Observed',
    defaultActivity: 'reading of life sketches, recitation, debate, and special prayer',
  },
  {
    id: 'cer-6',
    en: 'Annual Sports Day',
    bn: 'বার্ষিক ক্রীড়া প্রতিযোগিতা',
    group: 'institute',
    defaultHeadline: 'Annual Sports Day Held Successfully',
    defaultActivity: 'races, long jump, high jump, football match, and award distribution',
  },
  {
    id: 'cer-7',
    en: 'Cultural Week Celebration',
    bn: 'সাংস্কৃতিক সপ্তাহ উদযাপন',
    group: 'institute',
    defaultHeadline: 'Cultural Week Concludes Amid Great Joy',
    defaultActivity: 'music, dance, recitation, drama, storytelling, and debate competitions',
  },
  {
    id: 'cer-8',
    en: 'Annual Result Publication Ceremony',
    bn: 'বার্ষিক ফলাফল প্রকাশ অনুষ্ঠান',
    group: 'institute',
    defaultHeadline: 'Annual Result Publication Ceremony Held',
    defaultActivity: 'merit announcements, inspirational speeches, and congratulating top scorers',
  },
  {
    id: 'cer-9',
    en: 'Annual Prize-Giving Ceremony',
    bn: 'বার্ষিক পুরস্কার বিতরণী অনুষ্ঠান',
    group: 'institute',
    defaultHeadline: 'Annual Prize-Giving Ceremony Held',
    defaultActivity: 'patriotic songs, recitation, debate, drama, and prize distribution among winners',
  },
  {
    id: 'cer-10',
    en: 'Farewell / Reception Programme',
    bn: 'বিদায় / নবীনবরণ অনুষ্ঠান',
    group: 'institute',
    defaultHeadline: 'Farewell and Reception Programme Held',
    defaultActivity: 'floral greetings, memory-sharing speeches, songs, and cultural performances',
  },
];

export interface PublicAppTopic {
  id: string;
  subjectEn: string;
  bnLabel: string;
  problemPhrase: string;
  middleSentence: string;
  actionPhrase: string;
  group: 'core' | 'social';
}

export const PUBLIC_APPLICATION_TOPICS: PublicAppTopic[] = [
  {
    id: 'pub-1',
    subjectEn: 'setting up an arsenic-free tube-well',
    bnLabel: 'আর্সেনিকমুক্ত নলকূপ স্থাপন',
    problemPhrase: 'the acute scarcity of safe drinking water',
    middleSentence: 'There is no arsenic-free deep tube-well in our village/union, and people have to drink impure water every day.',
    actionPhrase: 'set up an arsenic-free deep tube-well',
    group: 'core',
  },
  {
    id: 'pub-2',
    subjectEn: 'construction / repair of a damaged bridge',
    bnLabel: 'ক্ষতিগ্রস্ত সেতু নির্মাণ / মেরামত',
    problemPhrase: 'a collapsed and unsafe bridge in our locality',
    middleSentence: 'The main bridge of our village/union has collapsed and been severely damaged, disrupting regular communication.',
    actionPhrase: 'construct and repair the damaged bridge',
    group: 'core',
  },
  {
    id: 'pub-3',
    subjectEn: 'immediate repair of damaged roads',
    bnLabel: 'ক্ষতিগ্রস্ত রাস্তাঘাট দ্রুত মেরামত',
    problemPhrase: 'badly damaged roads across our locality',
    middleSentence: 'Several important roads in our village/union are badly damaged, making movement almost impossible during the rainy season.',
    actionPhrase: 'repair the damaged roads immediately',
    group: 'core',
  },
  {
    id: 'pub-4',
    subjectEn: 'relief and medical aid for flood-affected people',
    bnLabel: 'বন্যার্তদের জন্য ত্রাণ ও চিকিৎসা সহায়তা',
    problemPhrase: 'the devastating recent flood and lack of essentials',
    middleSentence: 'Thousands of families in our area have lost their homes and crops, and they are suffering badly from a shortage of food, clean water, and medicine.',
    actionPhrase: 'send adequate relief goods and medical teams',
    group: 'social',
  },
  {
    id: 'pub-5',
    subjectEn: 'setting up a charitable dispensary / clinic',
    bnLabel: 'দাতব্য চিকিৎসালয় / ক্লিনিক স্থাপন',
    problemPhrase: 'the lack of basic healthcare facilities nearby',
    middleSentence: 'There is no charitable dispensary or public clinic within several kilometres, so poor patients cannot get timely treatment.',
    actionPhrase: 'set up a charitable dispensary in our locality',
    group: 'social',
  },
  {
    id: 'pub-6',
    subjectEn: 'controlling anti-social activities / mosquito menace',
    bnLabel: 'অসামাজিক কার্যকলাপ / মশার উপদ্রব নিয়ন্ত্রণ',
    problemPhrase: 'the alarming rise of anti-social activities and health hazards',
    middleSentence: 'Regular anti-social activities and the severe mosquito menace have made normal and safe living very difficult for local residents.',
    actionPhrase: 'take firm action to control this menace',
    group: 'social',
  },
];

export interface SchoolAppTopic {
  id: string;
  subjectEn: string;
  facilityShort: string;
  actionEn: string;
  bnLabel: string;
  group: 'club' | 'welfare';
}

export const SCHOOL_APPLICATION_TOPICS: SchoolAppTopic[] = [
  { id: 'sch-1', subjectEn: 'establishing a common room', facilityShort: 'common room', actionEn: 'establish a well-furnished common room', bnLabel: 'কমন রুম স্থাপন', group: 'club' },
  { id: 'sch-2', subjectEn: 'increasing common room facilities', facilityShort: 'modern common room facility', actionEn: 'increase the facilities in our common room', bnLabel: 'কমন রুমের সুযোগ-সুবিধা বৃদ্ধি', group: 'club' },
  { id: 'sch-3', subjectEn: 'establishing a Computer Club', facilityShort: 'Computer Club', actionEn: 'establish a Computer Club', bnLabel: 'কম্পিউটার ক্লাব স্থাপন', group: 'club' },
  { id: 'sch-4', subjectEn: 'establishing a Debate Club', facilityShort: 'Debate Club', actionEn: 'establish a Debate Club', bnLabel: 'বিতর্ক (ডিবেট) ক্লাব স্থাপন', group: 'club' },
  { id: 'sch-5', subjectEn: 'setting up an English Language Club', facilityShort: 'English Language Club', actionEn: 'set up an English Language Club', bnLabel: 'ইংলিশ ল্যাঙ্গুয়েজ ক্লাব স্থাপন', group: 'club' },
  { id: 'sch-6', subjectEn: 'setting up a Literary Club', facilityShort: 'Literary Club', actionEn: 'set up a Literary Club', bnLabel: 'সাহিত্য ক্লাব স্থাপন', group: 'club' },
  { id: 'sch-7', subjectEn: 'setting up a canteen', facilityShort: 'hygienic canteen', actionEn: 'set up a hygienic canteen', bnLabel: 'ক্যান্টিন স্থাপন', group: 'welfare' },
  { id: 'sch-8', subjectEn: 'increasing library facilities', facilityShort: 'rich library facility', actionEn: 'increase library facilities and add more books', bnLabel: 'লাইব্রেরি স্থাপন / বই বৃদ্ধি', group: 'welfare' },
  { id: 'sch-9', subjectEn: 'opening a relief camp for flood-affected people', facilityShort: 'relief camp', actionEn: 'open a relief camp in our campus', bnLabel: 'বন্যার্তদের জন্য ত্রাণ শিবির খোলা', group: 'welfare' },
  { id: 'sch-10', subjectEn: 'setting up a student hostel', facilityShort: 'student hostel', actionEn: 'set up a student hostel', bnLabel: 'ছাত্রাবাস স্থাপন', group: 'welfare' },
  { id: 'sch-11', subjectEn: 'arranging multimedia classrooms and electric fans', facilityShort: 'multimedia classroom facility', actionEn: 'arrange sufficient electric fans and multimedia classrooms', bnLabel: 'মাল্টিমিডিয়া ক্লাসরুম ও বৈদ্যুতিক পাখা', group: 'welfare' },
  { id: 'sch-12', subjectEn: 'subscribing to an English daily newspaper', facilityShort: 'English daily newspaper', actionEn: 'subscribe to a reputed English daily newspaper', bnLabel: 'ইংরেজি দৈনিক পত্রিকা রাখা', group: 'welfare' },
];

export interface StoryFormatItem {
  id: 'story-1' | 'story-2' | 'story-3' | 'story-4';
  code: string;
  titleEn: string;
  titleBn: string;
  subtitleBn: string;
  defaultTitle: string;
  defaultCharacter: string;
  defaultEvent: string;
  defaultAction: string;
  defaultTrait: string;
  stories: Array<{ en: string; bn: string }>;
  moralEn: string;
  moralBn: string;
  buildParagraphsEn: (vars: {
    character: string;
    event: string;
    action: string;
    trait: string;
  }) => string[];
  buildParagraphsBn: (vars: {
    character: string;
    event: string;
    action: string;
    trait: string;
  }) => string[];
}

export const STORY_FORMATS: StoryFormatItem[] = [
  {
    id: 'story-1',
    code: 'Format 01',
    titleEn: 'Honesty, Kindness, Humanity & Rescue',
    titleBn: 'সততা, দয়া, মানবতা ও বিপদে পাশে দাঁড়ানো',
    subtitleBn: 'সৎ কাঠুরে, রিকশাচালক, সাহসী উদ্ধার বা পরোপকার বিষয়ক সকল গল্প',
    defaultTitle: 'Honesty Is the Best Policy',
    defaultCharacter: 'the main character',
    defaultEvent: 'found a bag full of money on the road',
    defaultAction: 'returned the lost money to its real owner',
    defaultTrait: 'honesty and kindness',
    moralEn: 'Honesty and kindness never go unrewarded; true humanity always wins hearts.',
    moralBn: 'সততা ও দয়া কখনো বিফলে যায় না; প্রকৃত মানবতাই সর্বদা মানুষের হৃদয় জয় করে।',
    stories: [
      { en: 'An Honest Woodcutter and the Beautiful Fairy', bn: 'সৎ কাঠুরে ও সুন্দরী পরী' },
      { en: 'Truthfulness of Hazrat Abdul Quadir Zilani', bn: 'হযরত আবদুল কাদের জিলানী (রহ.)-এর সত্যবাদিতা' },
      { en: "Bayazid's Love for His Mother", bn: 'মায়ের প্রতি বায়েজিদ বোস্তামীর ভালোবাসা' },
      { en: 'The Lion and the Mouse', bn: 'সিংহ ও ইঁদুর' },
      { en: 'An Ant and a Dove', bn: 'পিঁপড়া ও ঘুঘু পাখি' },
      { en: 'The Selfish Giant', bn: 'স্বার্থপর দৈত্য' },
      { en: 'Happiness Lies in Contentment', bn: 'সন্তুষ্টিতেই প্রকৃত সুখ' },
      { en: 'The Reward of an Honest Rickshaw Puller', bn: 'একজন সৎ রিকশাচালকের পুরস্কার' },
      { en: 'Honesty is the Best Policy / An Honest Schoolboy', bn: 'সততাই সর্বোৎকৃষ্ট পন্থা / একজন সৎ স্কুলছাত্র' },
      { en: 'The Lottery Ticket / A Lucky Rickshaw Puller', bn: 'লটারির টিকিট / একজন ভাগ্যবান রিকশাচালক' },
      { en: 'A Brave Night Rescue', bn: 'রাতের অন্ধকারে সাহসী উদ্ধার অভিযান' },
      { en: 'To Rescue a Drowning Girl', bn: 'পানিতে ডুবন্ত এক মেয়েকে উদ্ধার' },
      { en: 'Sense of Responsibility of a Boy / Man is for Man', bn: 'একটি ছেলের দায়িত্ববোধ / মানুষ মানুষের জন্য' },
      { en: 'A Small Act Can Make a Big Difference', bn: 'ছোট্ট একটি ভালো কাজও বড় পরিবর্তন আনতে পারে' },
      { en: 'A Helping Hand in Hard Times', bn: 'কঠিন সময়ে সাহায্যের হাত' },
      { en: "Mugdho's Sacrifice to Establish Rightful Demand", bn: 'ন্যায্য দাবি প্রতিষ্ঠায় মুগ্ধর আত্মত্যাগ' },
      { en: 'Arif and an Old Woman', bn: 'আরিফ ও এক বৃদ্ধা মহিলা' },
      { en: 'Nobility of a Landlord', bn: 'একজন জমিদারের মহত্ত্ব' },
      { en: "Talha's Kind Attitude to Aslam", bn: 'আসলামের প্রতি তালহার সদয় আচরণ' },
      { en: "Mr. Rahman's Graciousness", bn: 'জনাব রহমানের উদারতা' },
      { en: "Rimi's Magnanimity Towards a Poor Old Woman", bn: 'একজন দরিদ্র বৃদ্ধার প্রতি রিমির মহানুভবতা' },
    ],
    buildParagraphsEn: ({ character, event, action, trait }) => [
      `[Write the given opening lines from the question paper first.] Actually, ${character} was a very simple, kind-hearted, and honest person. Though not rich in wealth, ${character} had a heart full of love, honesty, and respect for others, and always believed that helping people in danger and staying honest is the true duty of a human being.`,
      `One day, a sudden test appeared when ${character} ${event}. At that moment, anyone else might have thought only about personal gain or walked away out of fear. But ${character} did not hesitate for a single second. With pure sincerity and deep humanity, ${character} immediately stepped forward and ${action}.`,
      `Seeing this rare example of ${trait}, everyone around became deeply touched and amazed. The people concerned thanked ${character} from the core of their heart and praised such a noble character. Very soon, the news of this good deed spread across the whole area, bringing great respect and reward.`,
    ],
    buildParagraphsBn: ({ character, event, action, trait }) => [
      `[প্রশ্নপত্রে দেওয়া শুরুর লাইনগুলো প্রথমে লিখবে।] প্রকৃতপক্ষে, ${character} ছিলেন অত্যন্ত সহজ-সরল, দয়ালু ও সৎ একজন মানুষ। ধন-সম্পদে ধনী না হলেও তাঁর হৃদয় ছিল ভালোবাসা, সততা এবং অন্যের প্রতি শ্রদ্ধায় পরিপূর্ণ। তিনি সবসময় বিশ্বাস করতেন যে বিপদে মানুষের পাশে দাঁড়ানো এবং প্রতিটি পরিস্থিতিতে সৎ থাকাই মানুষের প্রকৃত কর্তব্য।`,
      `একদিন হঠাৎ তাঁর জীবনে এক কঠিন পরীক্ষা নেমে এলো যখন তিনি (${event})। সেই মুহূর্তে অন্য যে কেউ হলে হয়তো কেবল নিজের লাভের কথা ভাবত অথবা ভয়ে সেখান থেকে সরে যেত। কিন্তু ${character} এক মুহূর্তের জন্যও দ্বিধা করলেন না। খাঁটি সততা ও গভীর মানবতাবোধ নিয়ে তিনি তৎক্ষণাৎ এগিয়ে এলেন এবং (${action})।`,
      `${trait}-এর এই বিরল দৃষ্টান্ত দেখে আশপাশের সবাই গভীরভাবে আবেগাপ্লুত ও বিস্মিত হলেন। সংশ্লিষ্ট মানুষজন অন্তরের অন্তস্তল থেকে ${character}-কে ধন্যবাদ জানালেন এবং তাঁর মহৎ চরিত্রের প্রশংসা করলেন। খুব শীঘ্রই এই ভালো কাজের খবর পুরো এলাকায় ছড়িয়ে পড়ল এবং তিনি ব্যাপক সম্মান ও পুরস্কার লাভ করলেন।`,
    ],
  },
  {
    id: 'story-2',
    code: 'Format 02',
    titleEn: 'Hard Work, Determination & Success',
    titleBn: 'কঠোর পরিশ্রম, অধ্যবসায় ও সাফল্য',
    subtitleBn: 'ব্যর্থতা জয়, দারিদ্র্য থেকে সাফল্য, মাকড়সা, কাক ও কচ্ছপ-খরগোশের গল্প',
    defaultTitle: 'Where There Is a Will, There Is a Way',
    defaultCharacter: 'the determined learner',
    defaultEvent: 'poverty and repeated failures',
    defaultAction: 'worked steadily day and night without losing heart',
    defaultTrait: 'patience and willpower',
    moralEn: 'Where there is a will, there is a way; patience and hard work always bring sweet success.',
    moralBn: 'ইচ্ছা থাকলে উপায় হয়; ধৈর্য ও কঠোর পরিশ্রম সবসময় মধুর সাফল্য বয়ে আনে।',
    stories: [
      { en: 'The Role of the Spider in Inspiring the King / Failures Are Pillars of Success', bn: 'মাকড়সার অনুপ্রেরণা / ব্যর্থতাই সাফল্যের স্তম্ভ' },
      { en: 'A Witty Crow / Where There Is a Will, There Is a Way', bn: 'একটি বুদ্ধিমান কাক / ইচ্ছা থাকলে উপায় হয়' },
      { en: 'The Power of Determination / Power of Positivity', bn: 'দৃঢ় সংকল্পের শক্তি / ইতিবাচক মানসিকতার শক্তি' },
      { en: 'Slow and Steady Wins the Race', bn: 'ধীর ও স্থির ব্যক্তিই প্রতিযোগিতায় জয়ী হয়' },
      { en: 'An Ant and a Grasshopper', bn: 'একটি পিঁপড়া ও একটি ঘাসফড়িং' },
      { en: 'Dilara, a Poor But Visionary Girl', bn: 'দরিদ্র অথচ স্বপ্নদ্রষ্টা মেয়ে দিলারা' },
      { en: 'Hardship Is Needed to Make a Dream True', bn: 'স্বপ্ন সত্যি করতে কঠোর পরিশ্রমের প্রয়োজন' },
      { en: "Sheer Determination Helps One Reach One's Goal", bn: 'অদম্য ইচ্ছাশক্তি মানুষকে লক্ষ্যে পৌঁছাতে সাহায্য করে' },
      { en: 'Story of a Visionary Woman', bn: 'একজন স্বপ্নদ্রষ্টা নারীর গল্প' },
      { en: 'Struggle Begets Sweet Reward', bn: 'সংগ্রামই মধুর সাফল্য বয়ে আনে' },
      { en: 'A Very Lucky Girl', bn: 'একটি অত্যন্ত ভাগ্যবতী মেয়ে' },
      { en: 'Our Farmers Are Helpless Towards Nature', bn: 'প্রকৃতির কাছে আমাদের কৃষকেরা অসহায়' },
    ],
    buildParagraphsEn: ({ character, event, action, trait }) => [
      `[Write the given opening lines from the question paper first.] From the very beginning, ${character} had to face many hard obstacles and painful setbacks. At one stage, everything looked hopeless because ${event} made the journey seem almost impossible.`,
      `However, a turning point soon arrived. ${character} realized that giving up in fear is the real defeat, whereas patience and continuous effort can change any fate. With fresh courage and a positive mind, ${character} started again with full dedication and ${action}.`,
      `Days turned into months, and this steady labour finally began to bear fruit. Overcoming every barrier on the way, ${character} achieved remarkable success and fulfilled a long-cherished dream. Those who once doubted now admired this ${trait}, turning the struggle into a bright example for everyone.`,
    ],
    buildParagraphsBn: ({ character, event, action, trait }) => [
      `[প্রশ্নপত্রে দেওয়া শুরুর লাইনগুলো প্রথমে লিখবে।] একদম শুরু থেকেই ${character}-কে অনেক কঠিন বাধা ও যন্ত্রণাদায়ক ব্যর্থতার মুখোমুখি হতে হয়েছিল। একপর্যায়ে (${event}) যাত্রাপথকে প্রায় অসম্ভব করে তুলেছিল এবং আশার আলো প্রায় নিভে গিয়েছিল।`,
      `তবে শীঘ্রই তাঁর জীবনে এক নতুন মোড় এলো। ${character} বুঝতে পারলেন যে ভয়ে হাল ছেড়ে দেওয়াই প্রকৃত পরাজয়, পক্ষান্তরে ধৈর্য ও অবিরাম প্রচেষ্টা যেকোনো ভাগ্য বদলে দিতে পারে। নতুন সাহস ও ইতিবাচক মানসিকতা নিয়ে তিনি পূর্ণ নিষ্ঠার সাথে আবার কাজ শুরু করলেন এবং (${action})।`,
      `দিন গড়িয়ে মাস এলো এবং তাঁর কঠোর পরিশ্রম অবশেষে ফল দিতে শুরু করল। পথের সব বাধা জয় করে ${character} অসাধারণ সাফল্য অর্জন করলেন এবং তাঁর দীর্ঘদিনের লালিত স্বপ্ন পূরণ করলেন। যাঁরা একসময় সন্দেহ করতেন, তাঁরাই এখন এই ${trait}-এর প্রশংসা করতে লাগলেন।`,
    ],
  },
  {
    id: 'story-3',
    code: 'Format 03',
    titleEn: 'Wisdom, Presence of Mind & Timely Advice',
    titleBn: 'বুদ্ধিমত্তা, উপস্থিত বুদ্ধি ও সঠিক পরামর্শ',
    subtitleBn: 'ন্যায়বিচার, চতুর সিদ্ধান্ত ও উপস্থিত বুদ্ধিতে বিপদ মুক্তির সকল গল্প',
    defaultTitle: 'Presence of Mind Saves the Day',
    defaultCharacter: 'the wise person',
    defaultEvent: 'a critical and tricky problem appeared',
    defaultAction: 'used quick wit and gave a wise test to find the truth',
    defaultTrait: 'presence of mind and wisdom',
    moralEn: 'Presence of mind and practical wisdom can solve even the hardest problem.',
    moralBn: 'উপস্থিত বুদ্ধি ও বাস্তব প্রজ্ঞা সবচেয়ে কঠিন সমস্যারও সমাধান করতে পারে।',
    stories: [
      { en: 'Outward Appearance Is Not All', bn: 'বাহ্যিক রূপই সবকিছু নয়' },
      { en: 'A Scholar and a Boatman', bn: 'একজন পণ্ডিত ও একজন মাঝি' },
      { en: 'Whimsical Decision of a King', bn: 'একজন রাজার খামখেয়ালি সিদ্ধান্ত' },
      { en: 'Who Will Bell the Cat?', bn: 'বিড়ালের গলায় ঘণ্টা বাঁধবে কে?' },
      { en: 'The Right Judgement of the Kazi', bn: 'কাজীর সঠিক বিচার' },
      { en: 'Unity Is Strength', bn: 'একতাই বল' },
      { en: 'None Can Befool All', bn: 'কেউ সবাইকে বোকা বানাতে পারে না' },
      { en: 'A Tale of Two Friends', bn: 'দুই বন্ধুর গল্প' },
      { en: 'The Clever Judge', bn: 'চতুর বিচারক' },
      { en: 'The Wisdom of King Solomon', bn: 'রাজা সলোমনের প্রজ্ঞা' },
      { en: 'King Solomon and Queen of Sheba', bn: 'রাজা সলোমন ও শেবার রানি' },
      { en: 'The Clever Astrologer', bn: 'চতুর জ্যোতিষী' },
      { en: 'Unlikely Allies: The Lion and the Boar', bn: 'অসম মিত্র: সিংহ ও বুনো শূকর' },
      { en: 'The Mysterious Visitor', bn: 'রহস্যময় আগন্তুক' },
      { en: 'A Wake-up Call', bn: 'সতর্কবার্তা বা জাগরণের ডাক' },
      { en: 'The Presence of Mind / Ready Wit', bn: 'উপস্থিত বুদ্ধি অনেক প্রাণ বাঁচাতে পারে' },
      { en: 'A Journey by Boat', bn: 'নৌকাভ্রমণ' },
      { en: 'An Unexpected Incident', bn: 'একটি অপ্রত্যাশিত ঘটনা' },
      { en: 'A Wise and Timely Decision / Bad Company', bn: 'সময়োপযোগী সিদ্ধান্ত / অসৎ সঙ্গের বিপদ' },
      { en: "Lina's Sagacity Changed Sohel's Lifestyle", bn: 'লিনার বিচক্ষণতা সোহেলের জীবনধারা বদলে দিয়েছিল' },
      { en: 'Ali and the Bull / Frightening Night', bn: 'আলি ও ষাঁড় / রাতের একটি ভয়াবহ অভিজ্ঞতা' },
    ],
    buildParagraphsEn: ({ character, event, action, trait }) => [
      `[Write the given opening lines from the question paper first.] Suddenly, ${event} where physical strength or panic could not solve anything. Everyone present became confused and worried about what to do next, because a single wrong step could lead to serious danger or injustice.`,
      `At that crucial moment, ${character} kept a cool head and relied on sharp intelligence. Instead of acting blindly, ${character} carefully observed the whole situation and applied a clever plan: ${character} ${action}.`,
      `This wise and timely step worked remarkably well. The hidden truth came out clearly, and the serious problem was solved peacefully without harm. Everyone realized that ${trait} is far stronger than blind force or bookish pride, remembering the event as a great lesson.`,
    ],
    buildParagraphsBn: ({ character, event, action, trait }) => [
      `[প্রশ্নপত্রে দেওয়া শুরুর লাইনগুলো প্রথমে লিখবে।] হঠাৎ করেই (${event}), যেখানে শারীরিক শক্তি বা আতঙ্কিত হয়ে কোনো সমাধানই সম্ভব ছিল না। উপস্থিত সবাই কী করবে তা ভেবে বিভ্রান্ত ও চিন্তিত হয়ে পড়ল, কারণ একটিমাত্র ভুল পদক্ষেপ বড় ধরনের বিপদ বা অবিচার ডেকে আনতে পারত।`,
      `সেই সন্ধিক্ষণে ${character} মাথা ঠান্ডা রাখলেন এবং নিজের তীক্ষ্ণ বুদ্ধি কাজে লাগালেন। অন্ধভাবে কোনো কাজ না করে তিনি পুরো পরিস্থিতি ভালোভাবে পর্যবেক্ষণ করলেন এবং চতুর কৌশল প্রয়োগ করলেন: তিনি (${action})।`,
      `এই বিজ্ঞ ও সময়োপযোগী পদক্ষেপটি দারুণভাবে কাজ করল। লুকানো সত্য স্পষ্টভাবে বেরিয়ে এলো এবং কোনো ক্ষয়ক্ষতি ছাড়াই সমস্যাটির শান্তিপূর্ণ সমাধান হলো। সবাই বুঝতে পারল যে ${trait} অন্ধ শক্তি বা পুঁথিগত অহংকারের চেয়ে অনেক বেশি শক্তিশালী।`,
    ],
  },
  {
    id: 'story-4',
    code: 'Format 04',
    titleEn: 'Greed, Lies, Foolishness & Bad Consequences',
    titleBn: 'লোভ, মিথ্যা, অহংকার ও বোকামির করুণ পরিণতি',
    subtitleBn: 'লোভী কৃষক, মিথ্যাবাদী রাখাল, বোকা কুকুর, গুজব ও অহংকার বিষয়ক গল্প',
    defaultTitle: 'Grasp All, Lose All',
    defaultCharacter: 'the greedy person',
    defaultEvent: 'wanted quick, unfair gain instead of being contented',
    defaultAction: 'cut open the goose to get all the golden eggs at once',
    defaultTrait: 'greed and foolishness',
    moralEn: 'Grasp all, lose all — greed, lies, and thoughtless actions always lead to ruin.',
    moralBn: 'অতি লোভে তাঁতি নষ্ট — লোভ, মিথ্যা ও হঠকারী কাজ সবসময় ধ্বংস ডেকে আনে।',
    stories: [
      { en: 'The More Man Gets, The More He Wants', bn: 'মানুষ যত পায় তত চায় / লোভের পরিণাম' },
      { en: 'Promise Should Be Kept / The Pied Piper', bn: 'প্রতিশ্রুতি রক্ষা করা উচিত / হ্যামেলিনের বাঁশিওয়ালা' },
      { en: 'Two Rats and the Monkey', bn: 'দুই ইঁদুর ও বানর' },
      { en: 'A Liar Cowboy / Nobody Believes a Liar', bn: 'মিথ্যাবাদী রাখাল বালক / মিথ্যাবাদীকে কেউ বিশ্বাস করে না' },
      { en: 'Grapes Are Sour', bn: 'আঙুর ফল টক' },
      { en: 'A Greedy Farmer', bn: 'একজন লোভী কৃষক' },
      { en: 'Look Before You Leap', bn: 'ভাবিয়া করিও কাজ' },
      { en: 'The Wolf and the Crane', bn: 'নেকড়ে বাঘ ও সারস পাখি' },
      { en: 'What Is Sport to One Is Death to Another', bn: 'কারো পৌষ মাস, কারো সর্বনাশ' },
      { en: 'The Foolish Dog / Grasp All, Lose All', bn: 'বোকা কুকুর / অতি লোভে তাঁতি নষ্ট' },
      { en: 'The Foolish Crow and the Clever Fox', bn: 'বোকা কাক ও ধূর্ত শিয়াল' },
      { en: 'The Proud Crow', bn: 'অহংকারী কাক' },
      { en: 'The Lion and the Lamb', bn: 'সিংহ ও মেষশাবক' },
      { en: 'None Is Contented in the World', bn: 'পৃথিবীতে কেউই সন্তুষ্ট নয়' },
      { en: 'Rumour Results in Tragedy', bn: 'গুজব থেকে মর্মান্তিক দুর্ঘটনা' },
      { en: 'Parental Love Needs to Be Balanced', bn: 'সন্তানের প্রতি ভালোবাসা পরিমিত হওয়া উচিত' },
      { en: 'Dreadful Effects of Cutting Trees', bn: 'নির্বিচারে গাছ কাটার ভয়াবহ পরিণতি' },
    ],
    buildParagraphsEn: ({ character, event, action, trait }) => [
      `[Write the given opening lines from the question paper first.] Blinded by ${trait}, ${character} did not think about the future consequences of every action. Even with enough already in hand, ${character} ${event}.`,
      `Without thinking twice, ${character} took a very foolish and harmful step and ${action}. It seemed like a clever shortcut to great gain, but in reality it turned into a terrible trap.`,
      `Within moments, everything went completely wrong, and ${character} lost even what had already been gained. Deep regret followed, yet it was already too late to undo the damage. Thus, ${trait} brought nothing but sorrow and loss.`,
    ],
    buildParagraphsBn: ({ character, event, action, trait }) => [
      `[প্রশ্নপত্রে দেওয়া শুরুর লাইনগুলো প্রথমে লিখবে।] ${trait}-য় অন্ধ হয়ে ${character} নিজের কাজের ভবিষ্যৎ পরিণতির কথা একবারও ভাবল না। যথেষ্ট থাকা সত্ত্বেও সে (${event})।`,
      `দ্বিতীয়বার না ভেবেই ${character} এক চরম বোকামি ও ক্ষতিকর পদক্ষেপ নিল এবং (${action})। সে ভেবেছিল এতে তার অনেক বড় লাভ হবে, কিন্তু বাস্তবে সেটি এক ভয়ংকর ফাঁদে পরিণত হলো।`,
      `মুহূর্তের মধ্যেই সবকিছু ওলটপালট হয়ে গেল এবং ${character}-এর কাছে যা ছিল সে তা-ও হারাল। গভীর অনুশোচনায় ভুগলেও ততক্ষণে ক্ষতি পুষিয়ে নেওয়ার আর কোনো উপায় ছিল না। এভাবেই ${trait} দুঃখ ও ক্ষতি ছাড়া আর কিছুই বয়ে আনল না।`,
    ],
  },
];

export const BAR_CHART_SAMPLE = {
  title: 'Percentage of Internet Users in Bangladesh (2019–2025)',
  points: [
    { label: '2019', value: 35, tag: '' },
    { label: '2020', value: 55, tag: '' },
    { label: '2021', value: 75, tag: '' },
    { label: '2022', value: 45, tag: '' },
    { label: '2023', value: 25, tag: 'Low' },
    { label: '2024', value: 60, tag: '' },
    { label: '2025', value: 85, tag: 'Peak' },
  ],
  formatText: `The provided bar chart illustrates [Main Topic from Question]. This chart represents the data in terms of [percentage / numbers / rates], highlighting the major changes and trends over the given period from [Start Year] to [End Year]. Taking a closer look at the graph, it is clearly remarkable that the highest recorded rate is [Highest % / Value] in [Year], whereas the lowest rate is [Lowest % / Value] in [Year]. This difference clearly indicates a significant gap between the highest and the lowest values. In [First Year], the value of [Topic] was [Value %]. Within the next [Number] years, it [increased to / decreased to] [Next Value %] in [Year]. However, in the following year [Year], it [gradually / moderately / rapidly] [rose / dropped] to [Value %] from the previous value, indicating a continuous and dynamic change. Then, the graph portrays its [highest / moderate / lower] position in [Year], and it became [Value %]. The chart also reveals that the peak condition of [Topic] reached [Peak Value %], which reflects a [significant / remarkable] trend in [Topic]. Needless to say, the graph provides a clear and informative picture of the gradual changes over the specified years.`,
  sampleAnswer: `The provided bar chart illustrates the percentage of internet users in Bangladesh from 2019 to 2025. This chart represents the data in terms of percentage, highlighting the major changes and trends over the given period from 2019 to 2025. Taking a closer look at the graph, it is clearly remarkable that the highest recorded rate is 85% in 2025, whereas the lowest rate is 25% in 2023. This difference clearly indicates a significant gap between the highest and the lowest values. In 2019, the percentage of internet users was 35%. Within the next two years, it rapidly increased to 55% in 2020 and reached 75% in 2021. However, in the following years, it dropped to 45% in 2022 and further fell to 25% in 2023 from the previous value, indicating a continuous and dynamic change. Then, the graph portrays a strong upward position in 2024, and it became 60%. The chart also reveals that the peak condition of internet users reached 85% in 2025, which reflects a remarkable trend in digital connectivity. Needless to say, the graph provides a clear and informative picture of the gradual changes over the specified years.`,
};

export const PIE_CHART_SAMPLE = {
  title: 'Monthly Family Expenditure of Mr. Rahman (Total = 100%)',
  slices: [
    { label: 'Housing', value: 40, color: '#1E3A8A', note: 'Largest sector' },
    { label: 'Food', value: 25, color: '#0F766E', note: '2nd largest' },
    { label: 'Education', value: 18, color: '#B45309', note: 'Moderate share' },
    { label: 'Clothes', value: 11, color: '#6D28D9', note: 'Small share' },
    { label: 'Others', value: 6, color: '#64748B', note: 'Lowest sector' },
  ],
  formatText: `The provided pie chart illustrates [Main Topic from Question]. This chart represents the percentage distribution of different categories. The segments include [Category 1] (__%), [Category 2] (__%), [Category 3] (__%), [Category 4] (__%), and [Category 5] (__%), each representing a specific part of the whole (100%). Taking a closer look at the chart, it is clearly remarkable that the highest recorded rate is [Highest %] in [Largest Category], whereas the lowest rate is [Lowest %] in [Smallest Category]. This indicates that [Largest Category] plays the most dominant role in [Main Topic], contributing significantly more than any other sector. [2nd Largest Category] holds the second position with [2nd Highest %], which is considerably higher than the remaining segments. The chart also shows that [3rd Category] accounts for [3rd %], representing a moderate contribution, while [4th Category] makes up [4th %], contributing a relatively small portion. Above all, [Smallest Category] constitutes only [Lowest %] of the overall scenario. Needless to say, the pie chart offers a clear comparative overview of [Main Topic].`,
  sampleAnswer: `The provided pie chart illustrates the monthly family expenditure of Mr. Rahman. This chart represents the percentage distribution of different categories. The segments include Housing (40%), Food (25%), Education (18%), Clothes (11%), and Others (6%), each representing a specific part of the whole (100%). Taking a closer look at the chart, it is clearly remarkable that the highest recorded rate is 40% in Housing, whereas the lowest rate is 6% in Others. This indicates that Housing plays the most dominant role in the monthly family expenditure, contributing significantly more than any other sector. Food holds the second position with 25%, which is considerably higher than the remaining segments. The chart also shows that Education accounts for 18%, representing a moderate contribution, while Clothes makes up 11%, contributing a relatively small portion. Above all, Others constitutes only 6% of the overall scenario. Needless to say, the pie chart offers a clear comparative overview of Mr. Rahman's monthly family expenditure.`,
};

export function capitalizeFirst(text: string): string {
  const s = text.trim();
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function lowerFirstIfSafe(text: string): string {
  const s = text.trim();
  if (!s) return s;
  // Keep acronyms like AI, ICT, UN, VIP capitalized
  if (/^[A-Z]{2,}\b/.test(s)) return s;
  // Keep proper nouns or Bangladesh / Internet / English? Keep safe simple lowercase for common nouns starting sentences
  const keepCaps = ['Bangladesh', 'English', 'Bangla', 'Islam', 'Dhaka', 'Padma', 'Facebook', 'YouTube', 'Internet', 'Digital Bangladesh', 'Smart Bangladesh', 'Pahela', 'Eid', 'International', 'Independence', 'Victory'];
  if (keepCaps.some((w) => s.startsWith(w))) return s;
  return s.charAt(0).toLowerCase() + s.slice(1);
}
