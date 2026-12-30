export type TopicTone = 'p' | 'n' | 'm';

export type TopicSubKind =
  | 'virtue'
  | 'problem'
  | 'mixed'
  | 'narrative'
  | 'descriptive'
  | 'process'
  | 'comparative'
  | 'personal'
  | 'national';

export type FitStatus = 'fit' | 'adapt' | 'mismatch';

export type RecommendedWritingFormat =
  | 'paragraph_positive'
  | 'paragraph_negative'
  | 'paragraph_mixed'
  | 'composition_positive'
  | 'composition_negative'
  | 'report_cause_effect'
  | 'report_ceremony';

export interface WritingTopicItem {
  id: string;
  en: string;
  bn: string;
  clean: string;
  tone: TopicTone;
  subKind: TopicSubKind;
  isExtra?: boolean;
  fitPos: FitStatus;
  fitNeg: FitStatus;
  recommendedFormat: RecommendedWritingFormat;
  notesBn?: string[];
}

export interface CauseEffectPreset {
  id: string;
  enTitle: string;
  bnTitle: string;
  headlineEn: string;
  headlineBn: string;
  topicEn: string;
  topicBn: string;
  reasons: Array<{ en: string; bn: string }>;
  effects: Array<{ cue: string; en: string; bn: string }>;
}

export const CAUSE_EFFECT_PRESETS: CauseEffectPreset[] = [
  {
    "id": "ce-1",
    "enTitle": "Traffic Jam",
    "bnTitle": "যানজট",
    "headlineEn": "Severe Traffic Jam Causes Public Suffering",
    "headlineBn": "ভয়াবহ যানজট জনদুর্ভোগ সৃষ্টি করছে",
    "topicEn": "Traffic jam",
    "topicBn": "যানজট",
    "reasons": [
      {
        "en": "narrow roads",
        "bn": "সরু রাস্তা"
      },
      {
        "en": "too many vehicles",
        "bn": "অতিরিক্ত গাড়ি"
      },
      {
        "en": "breaking traffic rules",
        "bn": "ট্রাফিক আইন ভঙ্গ করা"
      },
      {
        "en": "illegal parking",
        "bn": "অবৈধ পার্কিং"
      },
      {
        "en": "lack of traffic police",
        "bn": "ট্রাফিক পুলিশের অভাব"
      }
    ],
    "effects": [
      {
        "cue": "It causes",
        "en": "great public suffering",
        "bn": "চরম জনদুর্ভোগ"
      },
      {
        "cue": "It increases",
        "en": "air and sound pollution",
        "bn": "বায়ু ও শব্দ দূষণ"
      },
      {
        "cue": "Overall, it ruins",
        "en": "our valuable time",
        "bn": "আমাদের মূল্যবান সময়"
      }
    ]
  },
  {
    "id": "ce-2",
    "enTitle": "Road Accident",
    "bnTitle": "সড়ক দুর্ঘটনা",
    "headlineEn": "Alarming Rise of Road Accidents",
    "headlineBn": "সড়ক দুর্ঘটনার উদ্বেগজনক বৃদ্ধি",
    "topicEn": "Road accident",
    "topicBn": "সড়ক দুর্ঘটনা",
    "reasons": [
      {
        "en": "reckless driving",
        "bn": "বেপরোয়া গাড়ি চালানো"
      },
      {
        "en": "unskilled drivers",
        "bn": "অদক্ষ চালক"
      },
      {
        "en": "breaking traffic rules",
        "bn": "ট্রাফিক আইন না মানা"
      },
      {
        "en": "unfit vehicles",
        "bn": "ফিটনেসবিহীন গাড়ি"
      },
      {
        "en": "bad road condition",
        "bn": "রাস্তার বেহাল দশা"
      }
    ],
    "effects": [
      {
        "cue": "It causes",
        "en": "sudden loss of lives",
        "bn": "অকাল প্রাণহানি"
      },
      {
        "cue": "It increases",
        "en": "the number of orphans",
        "bn": "এতিমের সংখ্যা"
      },
      {
        "cue": "Overall, it ruins",
        "en": "many happy families",
        "bn": "অনেক সুখী পরিবার"
      }
    ]
  },
  {
    "id": "ce-3",
    "enTitle": "Load Shedding",
    "bnTitle": "লোডশেডিং / বিদ্যুৎ বিভ্রাট",
    "headlineEn": "Acute Load Shedding Disrupts Normal Life",
    "headlineBn": "তীব্র লোডশেডিং স্বাভাবিক জীবন ব্যাহত করছে",
    "topicEn": "Load shedding",
    "topicBn": "লোডশেডিং",
    "reasons": [
      {
        "en": "low power production",
        "bn": "কম বিদ্যুৎ উৎপাদন"
      },
      {
        "en": "overpopulation",
        "bn": "অতিরিক্ত জনসংখ্যা"
      },
      {
        "en": "illegal connections",
        "bn": "অবৈধ বিদ্যুৎ সংযোগ"
      },
      {
        "en": "misuse of electricity",
        "bn": "বিদ্যুতের অপচয়"
      },
      {
        "en": "lack of power plants",
        "bn": "বিদ্যুৎকেন্দ্রের অভাব"
      }
    ],
    "effects": [
      {
        "cue": "It causes",
        "en": "unbearable suffering",
        "bn": "অসহনীয় ভোগান্তি"
      },
      {
        "cue": "It increases",
        "en": "loss in business and study",
        "bn": "ব্যবসা ও পড়াশোনার ক্ষতি"
      },
      {
        "cue": "Overall, it ruins",
        "en": "industrial production",
        "bn": "শিল্প উৎপাদন"
      }
    ]
  },
  {
    "id": "ce-4",
    "enTitle": "Drug Addiction",
    "bnTitle": "মাদকাসক্তি",
    "headlineEn": "Drug Addiction Destroying Our Youth",
    "headlineBn": "মাদকাসক্তি আমাদের যুবসমাজকে ধ্বংস করছে",
    "topicEn": "Drug addiction",
    "topicBn": "মাদকাসক্তি",
    "reasons": [
      {
        "en": "bad company",
        "bn": "অসৎ সঙ্গ"
      },
      {
        "en": "frustration in life",
        "bn": "জীবনের হতাশা"
      },
      {
        "en": "unemployment",
        "bn": "বেকারত্ব"
      },
      {
        "en": "easy availability of drugs",
        "bn": "মাদকের সহজলভ্যতা"
      },
      {
        "en": "lack of family care",
        "bn": "পারিবারিক যত্নের অভাব"
      }
    ],
    "effects": [
      {
        "cue": "It causes",
        "en": "serious health damage",
        "bn": "গুরুতর স্বাস্থ্যহানি"
      },
      {
        "cue": "It increases",
        "en": "social crimes",
        "bn": "সামাজিক অপরাধ"
      },
      {
        "cue": "Overall, it ruins",
        "en": "the future of our youth",
        "bn": "যুবসমাজের ভবিষ্যৎ"
      }
    ]
  },
  {
    "id": "ce-5",
    "enTitle": "Smoking",
    "bnTitle": "ধূমপান",
    "headlineEn": "Dangerous Effects of Smoking",
    "headlineBn": "ধূমপানের ভয়াবহ ক্ষতিকর প্রভাব",
    "topicEn": "Smoking",
    "topicBn": "ধূমপান",
    "reasons": [
      {
        "en": "bad company",
        "bn": "খারাপ সঙ্গ"
      },
      {
        "en": "curiosity at young age",
        "bn": "অল্প বয়সে কৌতূহল"
      },
      {
        "en": "mental stress",
        "bn": "মানসিক চাপ"
      },
      {
        "en": "lack of awareness",
        "bn": "সচেতনতার অভাব"
      },
      {
        "en": "easy sale of cigarettes",
        "bn": "সিগারেটের সহজ বিক্রি"
      }
    ],
    "effects": [
      {
        "cue": "It causes",
        "en": "deadly diseases like cancer",
        "bn": "ক্যান্সারের মতো মরণব্যাধি"
      },
      {
        "cue": "It increases",
        "en": "waste of money",
        "bn": "টাকার অপচয়"
      },
      {
        "cue": "Overall, it ruins",
        "en": "good health and peace",
        "bn": "সুস্বাস্থ্য ও শান্তি"
      }
    ]
  },
  {
    "id": "ce-6",
    "enTitle": "Eve Teasing",
    "bnTitle": "ইভটিজিং / নারী উত্ত্যক্তকরণ",
    "headlineEn": "Eve Teasing Must Be Stopped Immediately",
    "headlineBn": "ইভটিজিং অবিলম্বে বন্ধ করতে হবে",
    "topicEn": "Eve teasing",
    "topicBn": "ইভটিজিং",
    "reasons": [
      {
        "en": "moral degradation",
        "bn": "নৈতিক অবক্ষয়"
      },
      {
        "en": "bad company",
        "bn": "অসৎ সঙ্গ"
      },
      {
        "en": "lack of proper punishment",
        "bn": "উপযুক্ত শাস্তির অভাব"
      },
      {
        "en": "misuse of social media",
        "bn": "সোশ্যাল মিডিয়ার অপব্যবহার"
      },
      {
        "en": "lack of family education",
        "bn": "পারিবারিক শিক্ষার অভাব"
      }
    ],
    "effects": [
      {
        "cue": "It causes",
        "en": "mental trauma to girls",
        "bn": "মেয়েদের মানসিক যন্ত্রণা"
      },
      {
        "cue": "It increases",
        "en": "school dropouts",
        "bn": "স্কুল থেকে ঝরে পড়া"
      },
      {
        "cue": "Overall, it ruins",
        "en": "women's safety and dignity",
        "bn": "নারীর নিরাপত্তা ও সম্মান"
      }
    ]
  },
  {
    "id": "ce-7",
    "enTitle": "Greenhouse Effect",
    "bnTitle": "গ্রিনহাউস প্রভাব",
    "headlineEn": "Greenhouse Effect Threatens Our Planet",
    "headlineBn": "গ্রিনহাউস প্রভাব পৃথিবীর জন্য হুমকি",
    "topicEn": "Greenhouse effect",
    "topicBn": "গ্রিনহাউস প্রভাব",
    "reasons": [
      {
        "en": "cutting down trees",
        "bn": "গাছ কাটা / বন উজাড়"
      },
      {
        "en": "smoke from factories",
        "bn": "কলকারখানার ধোঁয়া"
      },
      {
        "en": "burning fossil fuels",
        "bn": "জীবাশ্ম জ্বালানি পোড়ানো"
      },
      {
        "en": "excessive carbon dioxide",
        "bn": "অতিরিক্ত কার্বন ডাই-অক্সাইড"
      },
      {
        "en": "too many vehicles",
        "bn": "অতিরিক্ত যানবাহন"
      }
    ],
    "effects": [
      {
        "cue": "It causes",
        "en": "global warming",
        "bn": "বৈশ্বিক উষ্ণতা বৃদ্ধি"
      },
      {
        "cue": "It increases",
        "en": "natural disasters",
        "bn": "প্রাকৃতিক দুর্যোগ"
      },
      {
        "cue": "Overall, it ruins",
        "en": "the balance of nature",
        "bn": "প্রকৃতির ভারসাম্য"
      }
    ]
  },
  {
    "id": "ce-8",
    "enTitle": "Illiteracy",
    "bnTitle": "নিরক্ষরতা",
    "headlineEn": "Illiteracy: A Great Barrier to Progress",
    "headlineBn": "নিরক্ষরতা: অগ্রগতির পথে এক বড় বাধা",
    "topicEn": "Illiteracy",
    "topicBn": "নিরক্ষরতা",
    "reasons": [
      {
        "en": "extreme poverty",
        "bn": "চরম দারিদ্র্য"
      },
      {
        "en": "lack of awareness",
        "bn": "সচেতনতার অভাব"
      },
      {
        "en": "shortage of schools",
        "bn": "স্কুলের অভাব"
      },
      {
        "en": "child labour",
        "bn": "শিশুশ্রম"
      },
      {
        "en": "early marriage",
        "bn": "বাল্যবিবাহ"
      }
    ],
    "effects": [
      {
        "cue": "It causes",
        "en": "blind superstitions",
        "bn": "অন্ধ কুসংস্কার"
      },
      {
        "cue": "It increases",
        "en": "poverty and unemployment",
        "bn": "দারিদ্র্য ও বেকারত্ব"
      },
      {
        "cue": "Overall, it ruins",
        "en": "national development",
        "bn": "জাতীয় উন্নয়ন"
      }
    ]
  },
  {
    "id": "ce-9",
    "enTitle": "Child Labour",
    "bnTitle": "শিশুশ্রম",
    "headlineEn": "Child Labour Robs Childhood",
    "headlineBn": "শিশুশ্রম শৈশব কেড়ে নেয়",
    "topicEn": "Child labour",
    "topicBn": "শিশুশ্রম",
    "reasons": [
      {
        "en": "extreme poverty",
        "bn": "চরম দারিদ্র্য"
      },
      {
        "en": "illiteracy of parents",
        "bn": "মা-বাবার অশিক্ষা"
      },
      {
        "en": "large family size",
        "bn": "বড় পরিবার"
      },
      {
        "en": "cheap labour demand",
        "bn": "সস্তা শ্রমের চাহিদা"
      },
      {
        "en": "lack of strict laws",
        "bn": "কঠোর আইনের অভাব"
      }
    ],
    "effects": [
      {
        "cue": "It causes",
        "en": "harm to child health",
        "bn": "শিশু স্বাস্থ্যের ক্ষতি"
      },
      {
        "cue": "It increases",
        "en": "illiteracy in society",
        "bn": "সমাজে নিরক্ষরতা"
      },
      {
        "cue": "Overall, it ruins",
        "en": "the future of our children",
        "bn": "আমাদের শিশুদের ভবিষ্যৎ"
      }
    ]
  },
  {
    "id": "ce-10",
    "enTitle": "Pollution",
    "bnTitle": "পরিবেশ দূষণ",
    "headlineEn": "Environmental Pollution Threatens Life",
    "headlineBn": "পরিবেশ দূষণ জীবনের জন্য হুমকি",
    "topicEn": "Pollution",
    "topicBn": "দূষণ / পরিবেশ দূষণ",
    "reasons": [
      {
        "en": "industrial smoke and waste",
        "bn": "শিল্পকারখানার ধোঁয়া ও বর্জ্য"
      },
      {
        "en": "plastic and garbage",
        "bn": "প্লাস্টিক ও ময়লা-আবর্জনা"
      },
      {
        "en": "black smoke from vehicles",
        "bn": "গাড়ির কালো ধোঁয়া"
      },
      {
        "en": "cutting down trees",
        "bn": "গাছ কাটা"
      },
      {
        "en": "lack of public awareness",
        "bn": "জনসচেতনতার অভাব"
      }
    ],
    "effects": [
      {
        "cue": "It causes",
        "en": "fatal diseases",
        "bn": "মারাত্মক রোগব্যাধি"
      },
      {
        "cue": "It increases",
        "en": "health risks",
        "bn": "স্বাস্থ্যঝুঁকি"
      },
      {
        "cue": "Overall, it ruins",
        "en": "our natural environment",
        "bn": "আমাদের প্রাকৃতিক পরিবেশ"
      }
    ]
  },
  {
    "id": "ce-11",
    "enTitle": "Gender Discrimination",
    "bnTitle": "লিঙ্গ বৈষম্য",
    "headlineEn": "Gender Discrimination Hampers Social Growth",
    "headlineBn": "লিঙ্গ বৈষম্য সামাজিক অগ্রগতি ব্যাহত করে",
    "topicEn": "Gender discrimination",
    "topicBn": "লিঙ্গ বৈষম্য",
    "reasons": [
      {
        "en": "illiteracy",
        "bn": "নিরক্ষরতা"
      },
      {
        "en": "social superstitions",
        "bn": "সামাজিক কুসংস্কার"
      },
      {
        "en": "narrow mindset",
        "bn": "সংকীর্ণ মানসিকতা"
      },
      {
        "en": "poverty",
        "bn": "দারিদ্র্য"
      },
      {
        "en": "lack of women's education",
        "bn": "নারী শিক্ষার অভাব"
      }
    ],
    "effects": [
      {
        "cue": "It causes",
        "en": "injustice to women",
        "bn": "নারীদের প্রতি অবিচার"
      },
      {
        "cue": "It increases",
        "en": "social inequality",
        "bn": "সামাজিক অসমতা"
      },
      {
        "cue": "Overall, it ruins",
        "en": "the progress of the nation",
        "bn": "দেশের অগ্রগতি"
      }
    ]
  },
  {
    "id": "ce-12",
    "enTitle": "Price Hike",
    "bnTitle": "দ্রব্যমূল্যের ঊর্ধ্বগতি",
    "headlineEn": "Price Hike Makes Life Miserable",
    "headlineBn": "দ্রব্যমূল্যের ঊর্ধ্বগতি জীবনকে দুর্বিষহ করছে",
    "topicEn": "Price hike",
    "topicBn": "দ্রব্যমূল্যের ঊর্ধ্বগতি",
    "reasons": [
      {
        "en": "dishonest businessmen",
        "bn": "অসাধু ব্যবসায়ী"
      },
      {
        "en": "hoarding of goods",
        "bn": "পণ্য মজুতদারি"
      },
      {
        "en": "shortage of supply",
        "bn": "সরবরাহের ঘাটতি"
      },
      {
        "en": "high transport cost",
        "bn": "পরিবহন খরচ বৃদ্ধি"
      },
      {
        "en": "lack of market monitoring",
        "bn": "বাজার তদারকির অভাব"
      }
    ],
    "effects": [
      {
        "cue": "It causes",
        "en": "hardship for poor people",
        "bn": "দরিদ্র মানুষের কষ্ট"
      },
      {
        "cue": "It increases",
        "en": "hunger and poverty",
        "bn": "ক্ষুধা ও দারিদ্র্য"
      },
      {
        "cue": "Overall, it ruins",
        "en": "the budget of common families",
        "bn": "সাধারণ পরিবারের জীবনযাত্রা"
      }
    ]
  },
  {
    "id": "ce-13",
    "enTitle": "Dowry System",
    "bnTitle": "যৌতুক প্রথা",
    "headlineEn": "Dowry System: A Social Curse",
    "headlineBn": "যৌতুক প্রথা: একটি সামাজিক অভিশাপ",
    "topicEn": "Dowry system",
    "topicBn": "যৌতুক প্রথা",
    "reasons": [
      {
        "en": "greed for money",
        "bn": "টাকার লোভ"
      },
      {
        "en": "illiteracy",
        "bn": "নিরক্ষরতা"
      },
      {
        "en": "poverty",
        "bn": "দারিদ্র্য"
      },
      {
        "en": "wrong social customs",
        "bn": "ভুল সামাজিক রীতি"
      },
      {
        "en": "lack of strict laws",
        "bn": "কঠোর আইনের অভাব"
      }
    ],
    "effects": [
      {
        "cue": "It causes",
        "en": "torture on brides",
        "bn": "নববধূদের ওপর নির্যাতন"
      },
      {
        "cue": "It increases",
        "en": "divorce and suicide",
        "bn": "বিবাহবিচ্ছেদ ও আত্মহত্যা"
      },
      {
        "cue": "Overall, it ruins",
        "en": "peace in families",
        "bn": "পরিবারের শান্তি"
      }
    ]
  },
  {
    "id": "ce-14",
    "enTitle": "Road & Bridge Damage",
    "bnTitle": "রাস্তা ও সেতুর বেহাল দশা",
    "headlineEn": "Damaged Roads and Bridges Cause Sufferings",
    "headlineBn": "ক্ষতিগ্রস্ত রাস্তা ও সেতু ভোগান্তি সৃষ্টি করছে",
    "topicEn": "Road and bridge damage",
    "topicBn": "রাস্তা ও সেতুর ক্ষতি",
    "reasons": [
      {
        "en": "corruption in construction",
        "bn": "নির্মাণকাজে দুর্নীতি"
      },
      {
        "en": "low quality materials",
        "bn": "নিম্নমানের নির্মাণসামগ্রী"
      },
      {
        "en": "overloaded trucks",
        "bn": "অতিরিক্ত ওজনের ট্রাক"
      },
      {
        "en": "heavy rain and floods",
        "bn": "ভারী বৃষ্টি ও বন্যা"
      },
      {
        "en": "lack of regular repair",
        "bn": "নিয়মিত মেরামতের অভাব"
      }
    ],
    "effects": [
      {
        "cue": "It causes",
        "en": "frequent accidents",
        "bn": "ঘন ঘন দুর্ঘটনা"
      },
      {
        "cue": "It increases",
        "en": "traffic jam and transport cost",
        "bn": "যানজট ও যাতায়াত খরচ"
      },
      {
        "cue": "Overall, it ruins",
        "en": "our communication system",
        "bn": "আমাদের যোগাযোগ ব্যবস্থা"
      }
    ]
  }
];

export const WRITING_TOPICS: WritingTopicItem[] = [
  {
    "id": "t-1",
    "en": "A Balanced Diet",
    "bn": "সুষম খাদ্য",
    "clean": "A Balanced Diet",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Balanced Diet) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-2",
    "en": "A Birthday Party I Enjoyed",
    "bn": "আমার উপভোগ করা একটি জন্মদিনের অনুষ্ঠান",
    "clean": "A Birthday Party I Enjoyed",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Birthday Party I Enjoyed) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-3",
    "en": "A Book Fair / Your Visit to a Book Fair / Bangla Academy Book Fair",
    "bn": "বইমেলা / তোমার বইমেলা ভ্রমণ / বাংলা একাডেমি বইমেলা",
    "clean": "A Book Fair",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Book Fair) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-4",
    "en": "A Bridal Party",
    "bn": "বিবাহ অনুষ্ঠান",
    "clean": "A Bridal Party",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Bridal Party) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-5",
    "en": "A Bus Stand",
    "bn": "একটি বাস স্ট্যান্ড",
    "clean": "A Bus Stand",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Bus Stand) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-6",
    "en": "A College and a University",
    "bn": "কলেজ ও বিশ্ববিদ্যালয়",
    "clean": "A College and a University",
    "tone": "p",
    "subKind": "comparative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি তুলনামূলক (Comparative) টপিক — শুধু গুণ/দোষ না লিখে উভয় বিষয়ের সাদৃশ্য ও পার্থক্য (Whereas / On the other hand) যোগ করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a College and a University) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-7",
    "en": "A College Canteen",
    "bn": "কলেজ ক্যান্টিন",
    "clean": "A College Canteen",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a College Canteen) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-8",
    "en": "A Day in the Life of a Teacher",
    "bn": "একজন শিক্ষকের জীবনের একটি দিন",
    "clean": "A Day in the Life of a Teacher",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Day in the Life of a Teacher) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-9",
    "en": "A Day Labourer",
    "bn": "একজন দিনমজুর",
    "clean": "A Day Labourer",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Day Labourer) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-10",
    "en": "A Farewell Function",
    "bn": "বিদায় অনুষ্ঠান",
    "clean": "A Farewell Function",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Farewell Function) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-11",
    "en": "A Farmer / Life of a Farmer / The Life of a Farmer",
    "bn": "কৃষক / কৃষকের জীবন",
    "clean": "A Farmer",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Farmer) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-12",
    "en": "A Film / Movie I Have Recently Enjoyed / Your Favourite Movie",
    "bn": "সম্প্রতি উপভোগ করা চলচ্চিত্র / তোমার প্রিয় চলচ্চিত্র",
    "clean": "A Film",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Film) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-13",
    "en": "A Fisherman / Fishes and Fishermen of Bangladesh",
    "bn": "জেলে / বাংলাদেশের মাছ ও জেলে",
    "clean": "A Fisherman",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Fisherman) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-14",
    "en": "A Good Citizen / Qualities of a Good Citizen",
    "bn": "একজন সুনাগরিক / সুনাগরিকের গুণাবলি",
    "clean": "A Good Citizen",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Good Citizen) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-15",
    "en": "A Good Student You Know / An Ideal Student / Qualities and Duties of an Ideal Student",
    "bn": "তোমার পরিচিত একজন ভালো ছাত্র / আদর্শ ছাত্র / আদর্শ ছাত্রের গুণাবলি ও কর্তব্য",
    "clean": "A Good Student You Know",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Good Student You Know) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-16",
    "en": "A Good Teacher",
    "bn": "একজন ভালো শিক্ষক",
    "clean": "A Good Teacher",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Good Teacher) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-17",
    "en": "A Hartal Day",
    "bn": "হরতালের একটি দিন",
    "clean": "A Hartal Day",
    "tone": "n",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_negative",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-18",
    "en": "A Hawker",
    "bn": "একজন ফেরিওয়ালা",
    "clean": "A Hawker",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Hawker) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-19",
    "en": "A Journey by Train / A Journey I Have Recently Made",
    "bn": "ট্রেনভ্রমণ / সম্প্রতি করা একটি ভ্রমণ",
    "clean": "A Journey by Train",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Journey by Train) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-20",
    "en": "A Journey by Boat / A Boat Journey You Have Enjoyed",
    "bn": "নৌকাভ্রমণ / তোমার উপভোগ করা নৌকাভ্রমণ",
    "clean": "A Journey by Boat",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Journey by Boat) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-21",
    "en": "A Journey by Launch",
    "bn": "লঞ্চভ্রমণ",
    "clean": "A Journey by Launch",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Journey by Launch) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-22",
    "en": "A Journey by Plane / Air / My First Flight",
    "bn": "বিমানভ্রমণ / আমার প্রথম বিমানযাত্রা",
    "clean": "A Journey by Plane",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Journey by Plane) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-23",
    "en": "A Journey by Bus",
    "bn": "বাসভ্রমণ",
    "clean": "A Journey by Bus",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Journey by Bus) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-24",
    "en": "A Library / A School Library / A College Library / Our College Library",
    "bn": "গ্রন্থাগার / স্কুল গ্রন্থাগার / কলেজ গ্রন্থাগার / আমাদের কলেজ গ্রন্থাগার",
    "clean": "A Library",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Library) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-25",
    "en": "A Memorable Day in My Life / An Occasion I Remember",
    "bn": "আমার জীবনের একটি স্মরণীয় দিন / একটি স্মরণীয় উপলক্ষ",
    "clean": "A Memorable Day in My Life",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Memorable Day in My Life) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-26",
    "en": "A Moonlit Night",
    "bn": "একটি জ্যোৎস্নারাত",
    "clean": "A Moonlit Night",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Moonlit Night) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-27",
    "en": "A Morning Walk",
    "bn": "প্রাতঃভ্রমণ",
    "clean": "A Morning Walk",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Morning Walk) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-28",
    "en": "A Picnic I Have Enjoyed Recently",
    "bn": "সম্প্রতি উপভোগ করা একটি বনভোজন",
    "clean": "A Picnic I Have Enjoyed Recently",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Picnic I Have Enjoyed Recently) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-29",
    "en": "A Railway Station",
    "bn": "একটি রেলস্টেশন",
    "clean": "A Railway Station",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Railway Station) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-30",
    "en": "A Rainy Day / My Experience of a Rainy Day",
    "bn": "একটি বৃষ্টির দিন / বৃষ্টির দিনের আমার অভিজ্ঞতা",
    "clean": "A Rainy Day",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Rainy Day) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-31",
    "en": "A Rickshaw Puller",
    "bn": "একজন রিকশাচালক",
    "clean": "A Rickshaw Puller",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Rickshaw Puller) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-32",
    "en": "A Road Accident / Street Accidents / Causes and Effects of Road Accidents / Road Accidents in Bangladesh",
    "bn": "সড়ক দুর্ঘটনা / রাস্তার দুর্ঘটনা / সড়ক দুর্ঘটনার কারণ ও প্রভাব / বাংলাদেশের সড়ক দুর্ঘটনা",
    "clean": "A Road Accident",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-33",
    "en": "A School / College Magazine",
    "bn": "স্কুল / কলেজ ম্যাগাজিন",
    "clean": "A School",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a School) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-34",
    "en": "A Science Fair / A Science Fair I Have Visited",
    "bn": "বিজ্ঞানমেলা / আমার দেখা একটি বিজ্ঞানমেলা",
    "clean": "A Science Fair",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Science Fair) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-35",
    "en": "A Society I Dream Of",
    "bn": "আমার স্বপ্নের সমাজ",
    "clean": "A Society I Dream Of",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Society I Dream Of) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-36",
    "en": "A Street Beggar",
    "bn": "রাস্তার ভিক্ষুক",
    "clean": "A Street Beggar",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-37",
    "en": "A Street Hawker",
    "bn": "রাস্তার ফেরিওয়ালা",
    "clean": "A Street Hawker",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Street Hawker) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-38",
    "en": "A Tea Stall",
    "bn": "চায়ের দোকান",
    "clean": "A Tea Stall",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Tea Stall) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-39",
    "en": "A Traffic Police",
    "bn": "একজন ট্রাফিক পুলিশ",
    "clean": "A Traffic Police",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Traffic Police) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-40",
    "en": "A Village Doctor",
    "bn": "গ্রামের ডাক্তার",
    "clean": "A Village Doctor",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Village Doctor) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-41",
    "en": "A Village Market",
    "bn": "গ্রামের হাট-বাজার",
    "clean": "A Village Market",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Village Market) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-42",
    "en": "A Wedding Ceremony I Enjoyed / Attended",
    "bn": "আমার উপভোগ করা / উপস্থিত থাকা বিয়ের অনুষ্ঠান",
    "clean": "A Wedding Ceremony I Enjoyed",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Wedding Ceremony I Enjoyed) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-43",
    "en": "A Winter Morning",
    "bn": "শীতের সকাল",
    "clean": "A Winter Morning",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Winter Morning) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-44",
    "en": "A Zoo / My Visit to a Zoo",
    "bn": "চিড়িয়াখানা / চিড়িয়াখানা ভ্রমণ",
    "clean": "A Zoo",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: a Zoo) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-45",
    "en": "Artificial Intelligence / AI / AI and its Impacts / Impact of AI",
    "bn": "কৃত্রিম বুদ্ধিমত্তা / এআই ও এর প্রভাব",
    "clean": "Artificial Intelligence",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-46",
    "en": "Advantages of AI in the Classroom",
    "bn": "শ্রেণিকক্ষে এআই-এর সুবিধা",
    "clean": "Advantages of AI in the Classroom",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-47",
    "en": "The Merits and Demerits of Introducing AI in the Classrooms of Bangladesh",
    "bn": "বাংলাদেশের শ্রেণিকক্ষে এআই চালুর সুবিধা ও অসুবিধা",
    "clean": "Introducing AI in the Classrooms of Bangladesh",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "শুরুতে ‘Merits and Demerits of’ থাকায় মূল বিষয় ‘Introducing AI in the Classrooms of Bangladesh’ ফাঁকা স্থানে বসানো হয়েছে, যাতে বাক্যটি স্বাভাবিক থাকে।",
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-48",
    "en": "Accommodation Problems in Dhaka City",
    "bn": "ঢাকা শহরের বাসস্থান সমস্যা",
    "clean": "Accommodation Problems in Dhaka City",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-49",
    "en": "Acid Rain",
    "bn": "অ্যাসিড বৃষ্টি",
    "clean": "Acid Rain",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-50",
    "en": "Acid Violence",
    "bn": "অ্যাসিড সন্ত্রাস",
    "clean": "Acid Violence",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-51",
    "en": "Adolescence",
    "bn": "কৈশোর",
    "clean": "Adolescence",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-52",
    "en": "Adopting Unfair Means in the Examination",
    "bn": "পরীক্ষায় অসদুপায় অবলম্বন",
    "clean": "Adopting Unfair Means in the Examination",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-53",
    "en": "Adult Literacy",
    "bn": "বয়স্ক সাক্ষরতা",
    "clean": "Adult Literacy",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-54",
    "en": "Afforestation",
    "bn": "বনায়ন",
    "clean": "Afforestation",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-55",
    "en": "Agriculture in Bangladesh",
    "bn": "বাংলাদেশের কৃষি",
    "clean": "Agriculture in Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-56",
    "en": "Air Pollution",
    "bn": "বায়ুদূষণ",
    "clean": "Air Pollution",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-57",
    "en": "An Earthquake",
    "bn": "একটি ভূমিকম্প",
    "clean": "An Earthquake",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-58",
    "en": "An Exciting Cricket Match I Have Witnessed",
    "bn": "আমার দেখা একটি উত্তেজনাপূর্ণ ক্রিকেট ম্যাচ",
    "clean": "An Exciting Cricket Match I Have Witnessed",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: an Exciting Cricket Match I Have Witnessed) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-59",
    "en": "An Exciting Football Match I Have Witnessed",
    "bn": "আমার দেখা একটি উত্তেজনাপূর্ণ ফুটবল ম্যাচ",
    "clean": "An Exciting Football Match I Have Witnessed",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।",
      "বাক্যের মাঝখানে বসলে প্রারম্ভিক ‘A/An’ ছোট হাতের অক্ষরে (যেমন: an Exciting Football Match I Have Witnessed) রাখা স্বাভাবিক।"
    ]
  },
  {
    "id": "t-60",
    "en": "Ancient Age and Modern Age",
    "bn": "প্রাচীন যুগ ও আধুনিক যুগ",
    "clean": "Ancient Age and Modern Age",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-61",
    "en": "Annual Cultural Function / Program of Your School / College",
    "bn": "স্কুল / কলেজের বার্ষিক সাংস্কৃতিক অনুষ্ঠান",
    "clean": "Annual Cultural Function",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-62",
    "en": "Annual Sports Day of Your School / College",
    "bn": "স্কুল / কলেজের বার্ষিক ক্রীড়া দিবস",
    "clean": "Annual Sports Day of Your School",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-63",
    "en": "Arranging Books in a Library",
    "bn": "গ্রন্থাগারে বই সাজানো",
    "clean": "Arranging Books in a Library",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-64",
    "en": "Arsenic Pollution / Arsenicosis",
    "bn": "আর্সেনিক দূষণ / আর্সেনিকোসিস",
    "clean": "Arsenic Pollution",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-65",
    "en": "Bangabandhu Satellite",
    "bn": "বঙ্গবন্ধু স্যাটেলাইট",
    "clean": "Bangabandhu Satellite",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-66",
    "en": "Bangabandhu Sheikh Mujibur Rahman",
    "bn": "বঙ্গবন্ধু শেখ মুজিবুর রহমান",
    "clean": "Bangabandhu Sheikh Mujibur Rahman",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-67",
    "en": "Bangladesh: My Country / My Country / Our Country",
    "bn": "বাংলাদেশ: আমার দেশ / আমার দেশ / আমাদের দেশ",
    "clean": "Bangladesh: My Country",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-68",
    "en": "Banning of Polybags / Banning of Polythene Bags",
    "bn": "পলিব্যাগ / পলিথিন ব্যাগ নিষিদ্ধকরণ",
    "clean": "Banning of Polybags",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-69",
    "en": "Basic Human Rights",
    "bn": "মৌলিক মানবাধিকার",
    "clean": "Basic Human Rights",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-70",
    "en": "Birds of Bangladesh",
    "bn": "বাংলাদেশের পাখি",
    "clean": "Birds of Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-71",
    "en": "Brain Drain",
    "bn": "মেধা পাচার",
    "clean": "Brain Drain",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-72",
    "en": "Campus Violence",
    "bn": "ক্যাম্পাস সহিংসতা",
    "clean": "Campus Violence",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-73",
    "en": "Causes of Failure in English and Their Remedies / Causes of Students' Failure in English",
    "bn": "ইংরেজিতে ব্যর্থতার কারণ ও প্রতিকার / শিক্ষার্থীদের ইংরেজিতে ব্যর্থতার কারণ",
    "clean": "Causes of Failure in English and Their Remedies",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-74",
    "en": "Celebration of 15th Birthday / My Last Birthday Party",
    "bn": "১৫তম জন্মদিন উদযাপন / আমার সর্বশেষ জন্মদিনের অনুষ্ঠান",
    "clean": "Celebration of 15th Birthday",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-75",
    "en": "Child Labour",
    "bn": "শিশুশ্রম",
    "clean": "Child Labour",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-76",
    "en": "Child Trafficking",
    "bn": "শিশু পাচার",
    "clean": "Child Trafficking",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-77",
    "en": "City Life / Town Life / City Life vs. Village Life / City Life and Rural Life / City Life vs Rural Life",
    "bn": "শহরের জীবন / নগরজীবন / শহরজীবন বনাম গ্রামজীবন / শহর ও গ্রামের জীবন",
    "clean": "City Life",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-78",
    "en": "Advantages and Disadvantages of City Life",
    "bn": "শহরজীবনের সুবিধা ও অসুবিধা",
    "clean": "City Life",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "শুরুতে ‘Advantages and Disadvantages of’ থাকায় মূল বিষয় ‘City Life’ ফাঁকা স্থানে বসানো হয়েছে, যাতে বাক্যটি স্বাভাবিক থাকে।",
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-79",
    "en": "Climate Change / Causes and Effects of Climate Change / Impact of Climate Change in Bangladesh / Climate Change and Bangladesh",
    "bn": "জলবায়ু পরিবর্তন / জলবায়ু পরিবর্তনের কারণ ও প্রভাব / বাংলাদেশে জলবায়ু পরিবর্তনের প্রভাব / জলবায়ু পরিবর্তন ও বাংলাদেশ",
    "clean": "Climate Change",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-80",
    "en": "Climate Change is a Threat to Our Survival on Earth",
    "bn": "জলবায়ু পরিবর্তন পৃথিবীতে আমাদের টিকে থাকার জন্য হুমকি",
    "clean": "Climate Change is a Threat to Our Survival on Earth",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-81",
    "en": "College Campus",
    "bn": "কলেজ ক্যাম্পাস",
    "clean": "College Campus",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-82",
    "en": "Compulsory Primary Education",
    "bn": "বাধ্যতামূলক প্রাথমিক শিক্ষা",
    "clean": "Compulsory Primary Education",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-83",
    "en": "Computer / Importance of Computer Education / Computer Education",
    "bn": "কম্পিউটার / কম্পিউটার শিক্ষার গুরুত্ব / কম্পিউটার শিক্ষা",
    "clean": "Computer",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-84",
    "en": "Corona Virus / Covid-19",
    "bn": "করোনা ভাইরাস / কোভিড-১৯",
    "clean": "Corona Virus",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-85",
    "en": "Corporal Punishment / The Impact of Corporal Punishment on Students",
    "bn": "শারীরিক শাস্তি / শিক্ষার্থীদের ওপর শারীরিক শাস্তির প্রভাব",
    "clean": "Corporal Punishment",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-86",
    "en": "Corruption in Bangladesh and How to Remove It / Corruption",
    "bn": "বাংলাদেশে দুর্নীতি ও তা দূর করার উপায় / দুর্নীতি",
    "clean": "Corruption in Bangladesh and How to Remove It",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-87",
    "en": "Courtesy in the Perspective of Bangladesh and Other Countries",
    "bn": "বাংলাদেশ ও অন্যান্য দেশের প্রেক্ষাপটে শিষ্টাচার",
    "clean": "Courtesy in the Perspective of Bangladesh and Other Countries",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-88",
    "en": "Courtesy in the Perspective of Bangladesh and the Perspective of the Western World",
    "bn": "বাংলাদেশ ও পশ্চিমা বিশ্বের প্রেক্ষাপটে শিষ্টাচার",
    "clean": "Courtesy in the Perspective of Bangladesh and the Perspective of the Western World",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-89",
    "en": "Craftwork",
    "bn": "হস্তশিল্প",
    "clean": "Craftwork",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-90",
    "en": "Cricket and Football",
    "bn": "ক্রিকেট ও ফুটবল",
    "clean": "Cricket and Football",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-91",
    "en": "Cyber Café",
    "bn": "সাইবার ক্যাফে",
    "clean": "Cyber Café",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-92",
    "en": "Cyberbullying and Its Causes and Effects on Young Generation / Cyberbullying",
    "bn": "সাইবার বুলিং এবং তরুণ প্রজন্মের ওপর এর কারণ ও প্রভাব / সাইবার বুলিং",
    "clean": "Cyberbullying and Its Causes and Effects on Young Generation",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-93",
    "en": "Cyclone / A Natural Disaster I Have Experienced",
    "bn": "ঘূর্ণিঝড় / আমার অভিজ্ঞতায় একটি প্রাকৃতিক দুর্যোগ",
    "clean": "Cyclone",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-94",
    "en": "Danger of Smoking / Bad Effects of Smoking / Smoking Is a Bad Habit",
    "bn": "ধূমপানের বিপদ / ধূমপানের কুফল / ধূমপান একটি বদ অভ্যাস",
    "clean": "Smoking",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative",
    "notesBn": [
      "শুরুতে ‘Danger of’ থাকায় মূল বিষয় ‘Smoking’ ফাঁকা স্থানে বসানো হয়েছে, যাতে বাক্যটি স্বাভাবিক থাকে।"
    ]
  },
  {
    "id": "t-95",
    "en": "Debating",
    "bn": "বিতর্ক",
    "clean": "Debating",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-96",
    "en": "Deforestation / Deforestation and Its Adverse Consequences / Indiscriminate Cutting of Trees",
    "bn": "বননিধন / বননিধন ও এর ক্ষতিকর পরিণতি / নির্বিচারে বৃক্ষনিধন",
    "clean": "Deforestation",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-97",
    "en": "Democracy",
    "bn": "গণতন্ত্র",
    "clean": "Democracy",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-98",
    "en": "Democracy and Autocracy / Democracy and Dictatorship",
    "bn": "গণতন্ত্র ও স্বৈরতন্ত্র / গণতন্ত্র ও একনায়কতন্ত্র",
    "clean": "Democracy and Autocracy",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-99",
    "en": "Dengue Fever",
    "bn": "ডেঙ্গু জ্বর",
    "clean": "Dengue Fever",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-100",
    "en": "Diaspora",
    "bn": "প্রবাসী সম্প্রদায় (ডায়াস্পোরা)",
    "clean": "Diaspora",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-101",
    "en": "Differences Between Bangladeshi and Western Music / Bangladeshi Music / Western Music",
    "bn": "বাংলাদেশি ও পশ্চিমা সংগীতের পার্থক্য / বাংলাদেশি সংগীত / পশ্চিমা সংগীত",
    "clean": "Differences Between Bangladeshi and Western Music",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-102",
    "en": "Digital Bangladesh",
    "bn": "ডিজিটাল বাংলাদেশ",
    "clean": "Digital Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-103",
    "en": "Dignity of Labour",
    "bn": "শ্রমের মর্যাদা",
    "clean": "Dignity of Labour",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-104",
    "en": "Discipline",
    "bn": "শৃঙ্খলা",
    "clean": "Discipline",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-105",
    "en": "Dowry System",
    "bn": "যৌতুক প্রথা",
    "clean": "Dowry System",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-106",
    "en": "Dream",
    "bn": "স্বপ্ন",
    "clean": "Dream",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-107",
    "en": "Drug Addiction / The Curse of Drug Addiction",
    "bn": "মাদকাসক্তি / মাদকাসক্তির অভিশাপ",
    "clean": "Drug Addiction",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-108",
    "en": "Duty Towards Elderly Persons",
    "bn": "বয়স্কদের প্রতি কর্তব্য",
    "clean": "Duty Towards Elderly Persons",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-109",
    "en": "Duty Towards Parents / Duty to Parents / Respect to Elders",
    "bn": "পিতামাতার প্রতি কর্তব্য / গুরুজনদের প্রতি শ্রদ্ধা",
    "clean": "Duty Towards Parents",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-110",
    "en": "E-Learning",
    "bn": "ই-লার্নিং (ইলেকট্রনিক শিক্ষা)",
    "clean": "E-Learning",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-111",
    "en": "E-Mail",
    "bn": "ই-মেইল",
    "clean": "E-Mail",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-112",
    "en": "Early Marriage / Premature Marriage / Child Marriage",
    "bn": "বাল্যবিবাহ / অপরিণত বয়সে বিবাহ / শিশুবিবাহ",
    "clean": "Early Marriage",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-113",
    "en": "Early Rising / Benefits of Early Rising / The Importance of Early Rising",
    "bn": "ভোরে ওঠা / ভোরে ওঠার উপকারিতা / ভোরে ওঠার গুরুত্ব",
    "clean": "Early Rising",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-114",
    "en": "Eating Habits of the Rural and Urban People of Bangladesh",
    "bn": "বাংলাদেশের গ্রামীণ ও শহুরে মানুষের খাদ্যাভ্যাস",
    "clean": "Eating Habits of the Rural and Urban People of Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-115",
    "en": "Eid Festival / Eid-Ul-Fitr",
    "bn": "ঈদ উৎসব / ঈদুল ফিতর",
    "clean": "Eid Festival",
    "tone": "p",
    "subKind": "national",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি জাতীয় বা সাংস্কৃতিক দিবস/অনুষ্ঠান — রিপোর্ট ফরম্যাট (Ceremony at Institute) অথবা পজিটিভ প্যারাগ্রাফে ইতিহাস ও তাৎপর্য যোগ করে লিখতে পারবেন।"
    ]
  },
  {
    "id": "t-116",
    "en": "Employment of Women / Women's Role from Past to Present in Bangladesh",
    "bn": "নারীর কর্মসংস্থান / বাংলাদেশে অতীত থেকে বর্তমান পর্যন্ত নারীর ভূমিকা",
    "clean": "Employment of Women",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-117",
    "en": "Empowering Women in Bangladesh / Women's Empowerment in Bangladesh / Empowerment of Women",
    "bn": "বাংলাদেশে নারীর ক্ষমতায়ন / নারীর ক্ষমতায়ন",
    "clean": "Empowering Women in Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-118",
    "en": "Empowerment Can Free Women from All Sorts of Discrimination",
    "bn": "ক্ষমতায়ন নারীকে সব ধরনের বৈষম্য থেকে মুক্ত করতে পারে",
    "clean": "Empowerment Can Free Women from All Sorts of Discrimination",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-119",
    "en": "Entertainment in Different Parts of Bangladesh / Entertainment in Rural and Urban Areas of Bangladesh / The Types of Entertainment in the Urban and Rural Areas of Bangladesh",
    "bn": "বাংলাদেশের বিভিন্ন অঞ্চলের বিনোদন / গ্রামীণ ও শহুরে এলাকার বিনোদন / শহর ও গ্রামাঞ্চলের বিনোদনের ধরন",
    "clean": "Entertainment in Different Parts of Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-120",
    "en": "Environment Pollution / The Environmental Pollution in Bangladesh / Environmental Pollution in Dhaka City",
    "bn": "পরিবেশদূষণ / বাংলাদেশের পরিবেশদূষণ / ঢাকা শহরের পরিবেশদূষণ",
    "clean": "Environment Pollution",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-121",
    "en": "Etiquette and Manners",
    "bn": "শিষ্টাচার ও আদবকায়দা",
    "clean": "Etiquette and Manners",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-122",
    "en": "Eve-Teasing",
    "bn": "ইভ টিজিং",
    "clean": "Eve-Teasing",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-123",
    "en": "Exam Fitness / Strategies",
    "bn": "পরীক্ষার প্রস্তুতি / কৌশল",
    "clean": "Exam Fitness",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-124",
    "en": "Extracurricular Activities / The Importance of Extra-Curricular Activities / Extra-Curricular Activities in Your School",
    "bn": "সহশিক্ষা কার্যক্রম / সহশিক্ষা কার্যক্রমের গুরুত্ব / তোমার স্কুলের সহশিক্ষা কার্যক্রম",
    "clean": "Extracurricular Activities",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-125",
    "en": "Family Life and Hostel Life",
    "bn": "পারিবারিক জীবন ও হোস্টেল জীবন",
    "clean": "Family Life and Hostel Life",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-126",
    "en": "Fast Food and Home-cooked / Fast Food vs. Home-made Food",
    "bn": "ফাস্ট ফুড ও ঘরে রান্না করা খাবার / ফাস্ট ফুড বনাম ঘরে তৈরি খাবার",
    "clean": "Fast Food and Home-cooked",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-127",
    "en": "Female Education / The Importance of Female Education / Girls' Education",
    "bn": "নারীশিক্ষা / নারীশিক্ষার গুরুত্ব / মেয়েদের শিক্ষা",
    "clean": "Female Education",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-128",
    "en": "Festivals of Bangladesh / Our National Festivals",
    "bn": "বাংলাদেশের উৎসবসমূহ / আমাদের জাতীয় উৎসব",
    "clean": "Festivals of Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-129",
    "en": "First Day at School",
    "bn": "স্কুলে প্রথম দিন",
    "clean": "First Day at School",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-130",
    "en": "Floods / A Flood I Have Witnessed / Floods in Bangladesh",
    "bn": "বন্যা / আমার দেখা একটি বন্যা / বাংলাদেশের বন্যা",
    "clean": "Floods",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-131",
    "en": "Flowers of Bangladesh",
    "bn": "বাংলাদেশের ফুল",
    "clean": "Flowers of Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-132",
    "en": "Folk Music / The Significance and Heritage of Folk Art",
    "bn": "লোকসংগীত / লোকশিল্পের তাৎপর্য ও ঐতিহ্য",
    "clean": "Folk Music",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-133",
    "en": "Food Adulteration",
    "bn": "খাদ্যে ভেজাল",
    "clean": "Food Adulteration",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-134",
    "en": "Food Habits Prevailing in the Urban and Rural Areas",
    "bn": "শহর ও গ্রামাঞ্চলে প্রচলিত খাদ্যাভ্যাস",
    "clean": "Food Habits Prevailing in the Urban and Rural Areas",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-135",
    "en": "Food Problem in Bangladesh",
    "bn": "বাংলাদেশের খাদ্য সমস্যা",
    "clean": "Food Problem in Bangladesh",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-136",
    "en": "Fruits of Bangladesh",
    "bn": "বাংলাদেশের ফল",
    "clean": "Fruits of Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-137",
    "en": "Gender Discrimination / Disparity",
    "bn": "লিঙ্গবৈষম্য / বৈষম্য",
    "clean": "Gender Discrimination",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-138",
    "en": "Global Warming",
    "bn": "বৈশ্বিক উষ্ণায়ন",
    "clean": "Global Warming",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-139",
    "en": "Globalisation / Globalization / Globalization and Modern Technology / Modern Technology and Globalization / English and Globalization",
    "bn": "বিশ্বায়ন / বিশ্বায়ন ও আধুনিক প্রযুক্তি / আধুনিক প্রযুক্তি ও বিশ্বায়ন / ইংরেজি ও বিশ্বায়ন",
    "clean": "Globalisation",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-140",
    "en": "Globalization and Degradation of Moral Values",
    "bn": "বিশ্বায়ন ও নৈতিক মূল্যবোধের অবক্ষয়",
    "clean": "Globalization and Degradation of Moral Values",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-141",
    "en": "Good Manners",
    "bn": "ভালো আচরণ",
    "clean": "Good Manners",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-142",
    "en": "Grameen Bank",
    "bn": "গ্রামীণ ব্যাংক",
    "clean": "Grameen Bank",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-143",
    "en": "Housing in Bangladesh",
    "bn": "বাংলাদেশের আবাসন",
    "clean": "Housing in Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-144",
    "en": "How to Arrange a Picnic",
    "bn": "কীভাবে বনভোজনের আয়োজন করতে হয়",
    "clean": "How to Arrange a Picnic",
    "tone": "p",
    "subKind": "process",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি পদ্ধতিমূলক (How-to / Process) টপিক — First, Next, Then, Finally দিয়ে ধাপগুলো সাজিয়ে লিখুন।"
    ]
  },
  {
    "id": "t-145",
    "en": "How to Keep Fit",
    "bn": "কীভাবে সুস্থ থাকা যায়",
    "clean": "How to Keep Fit",
    "tone": "p",
    "subKind": "process",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি পদ্ধতিমূলক (How-to / Process) টপিক — First, Next, Then, Finally দিয়ে ধাপগুলো সাজিয়ে লিখুন।"
    ]
  },
  {
    "id": "t-146",
    "en": "How to Open a Bank Account",
    "bn": "কীভাবে ব্যাংক হিসাব খুলতে হয়",
    "clean": "How to Open a Bank Account",
    "tone": "p",
    "subKind": "process",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি পদ্ধতিমূলক (How-to / Process) টপিক — First, Next, Then, Finally দিয়ে ধাপগুলো সাজিয়ে লিখুন।"
    ]
  },
  {
    "id": "t-147",
    "en": "How to Publish a College Magazine",
    "bn": "কীভাবে কলেজ ম্যাগাজিন প্রকাশ করতে হয়",
    "clean": "How to Publish a College Magazine",
    "tone": "p",
    "subKind": "process",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি পদ্ধতিমূলক (How-to / Process) টপিক — First, Next, Then, Finally দিয়ে ধাপগুলো সাজিয়ে লিখুন।"
    ]
  },
  {
    "id": "t-148",
    "en": "How to Write Answers in the Answer Scripts",
    "bn": "উত্তরপত্রে কীভাবে উত্তর লিখতে হয়",
    "clean": "How to Write Answers in the Answer Scripts",
    "tone": "p",
    "subKind": "process",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি পদ্ধতিমূলক (How-to / Process) টপিক — First, Next, Then, Finally দিয়ে ধাপগুলো সাজিয়ে লিখুন।"
    ]
  },
  {
    "id": "t-149",
    "en": "If I Were a Millionaire",
    "bn": "আমি যদি কোটিপতি হতাম",
    "clean": "If I Were a Millionaire",
    "tone": "p",
    "subKind": "personal",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি ব্যক্তিগত/কল্পনাভিত্তিক টপিক — প্রথম পুরুষ (I/my) ও উপযুক্ত Modal (would/will) ব্যবহার করে লিখুন।"
    ]
  },
  {
    "id": "t-150",
    "en": "If I Were the Prime Minister of Bangladesh / If I Were the Home Minister of Bangladesh",
    "bn": "আমি যদি বাংলাদেশের প্রধানমন্ত্রী হতাম / স্বরাষ্ট্রমন্ত্রী হতাম",
    "clean": "If I Were the Prime Minister of Bangladesh",
    "tone": "p",
    "subKind": "personal",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি ব্যক্তিগত/কল্পনাভিত্তিক টপিক — প্রথম পুরুষ (I/my) ও উপযুক্ত Modal (would/will) ব্যবহার করে লিখুন।"
    ]
  },
  {
    "id": "t-151",
    "en": "If I Win a Lottery",
    "bn": "আমি যদি লটারি জিতি",
    "clean": "If I Win a Lottery",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-152",
    "en": "Illiteracy",
    "bn": "নিরক্ষরতা",
    "clean": "Illiteracy",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-153",
    "en": "Importance of Education",
    "bn": "শিক্ষার গুরুত্ব",
    "clean": "Education",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "শুরুতে ‘Importance of’ থাকায় মূল বিষয় ‘Education’ ফাঁকা স্থানে বসানো হয়েছে, যাতে বাক্যটি স্বাভাবিক থাকে।"
    ]
  },
  {
    "id": "t-154",
    "en": "Importance of Learning English / Necessity of Learning English / The Importance of Learning English",
    "bn": "ইংরেজি শেখার গুরুত্ব / ইংরেজি শেখার প্রয়োজনীয়তা",
    "clean": "Learning English",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "শুরুতে ‘Importance of’ থাকায় মূল বিষয় ‘Learning English’ ফাঁকা স্থানে বসানো হয়েছে, যাতে বাক্যটি স্বাভাবিক থাকে।"
    ]
  },
  {
    "id": "t-155",
    "en": "Importance of Radio / The Radio",
    "bn": "রেডিওর গুরুত্ব / রেডিও",
    "clean": "Radio",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "শুরুতে ‘Importance of’ থাকায় মূল বিষয় ‘Radio’ ফাঁকা স্থানে বসানো হয়েছে, যাতে বাক্যটি স্বাভাবিক থাকে।"
    ]
  },
  {
    "id": "t-156",
    "en": "Independence Day / 26th March",
    "bn": "স্বাধীনতা দিবস / ২৬শে মার্চ",
    "clean": "Independence Day",
    "tone": "p",
    "subKind": "national",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি জাতীয় বা সাংস্কৃতিক দিবস/অনুষ্ঠান — রিপোর্ট ফরম্যাট (Ceremony at Institute) অথবা পজিটিভ প্যারাগ্রাফে ইতিহাস ও তাৎপর্য যোগ করে লিখতে পারবেন।"
    ]
  },
  {
    "id": "t-157",
    "en": "Influence of Western Culture / The Impact of Western Culture / Open Air Culture / Western Culture",
    "bn": "পশ্চিমা সংস্কৃতির প্রভাব / উন্মুক্ত সংস্কৃতি / পশ্চিমা সংস্কৃতি",
    "clean": "Influence of Western Culture",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-158",
    "en": "Information Technology / The Importance / Utility of Information Technology / The Necessity of Compulsory ICT Education in Bangladesh",
    "bn": "তথ্যপ্রযুক্তি / তথ্যপ্রযুক্তির গুরুত্ব ও উপযোগিতা / বাংলাদেশে বাধ্যতামূলক আইসিটি শিক্ষার প্রয়োজনীয়তা",
    "clean": "Information Technology",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-159",
    "en": "International Mother Language Day / The Shaheed Day / The 21st February",
    "bn": "আন্তর্জাতিক মাতৃভাষা দিবস / শহীদ দিবস / ২১শে ফেব্রুয়ারি",
    "clean": "International Mother Language Day",
    "tone": "p",
    "subKind": "national",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি জাতীয় বা সাংস্কৃতিক দিবস/অনুষ্ঠান — রিপোর্ট ফরম্যাট (Ceremony at Institute) অথবা পজিটিভ প্যারাগ্রাফে ইতিহাস ও তাৎপর্য যোগ করে লিখতে পারবেন।"
    ]
  },
  {
    "id": "t-160",
    "en": "Internet / Uses and Abuses of Internet",
    "bn": "ইন্টারনেট / ইন্টারনেটের ব্যবহার ও অপব্যবহার",
    "clean": "Internet",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-161",
    "en": "Junk Food / Home-Cooked Food / Bad Effects of Eating Junk Food",
    "bn": "জাংক ফুড / ঘরে রান্না করা খাবার / জাংক ফুড খাওয়ার কুফল",
    "clean": "Junk Food",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-162",
    "en": "Junk Food and Healthy Food",
    "bn": "জাংক ফুড ও স্বাস্থ্যকর খাবার",
    "clean": "Junk Food and Healthy Food",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-163",
    "en": "Life Before and After Digitalization in Bangladesh",
    "bn": "বাংলাদেশে ডিজিটালাইজেশনের আগের ও পরের জীবন",
    "clean": "Life Before and After Digitalization in Bangladesh",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-164",
    "en": "Life in the Past and Life in the Present Time",
    "bn": "অতীতের জীবন ও বর্তমান সময়ের জীবন",
    "clean": "Life in the Past and Life in the Present Time",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-165",
    "en": "Life of Youths Before and After Getting Used to a Social Network",
    "bn": "সামাজিক যোগাযোগমাধ্যমে অভ্যস্ত হওয়ার আগে ও পরে তরুণদের জীবন",
    "clean": "Life of Youths Before and After Getting Used to a Social Network",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-166",
    "en": "How to Learn English / How to Have a Good Command in English",
    "bn": "কীভাবে ইংরেজি শিখতে হয় / ইংরেজিতে দক্ষতা অর্জনের উপায়",
    "clean": "How to Learn English",
    "tone": "p",
    "subKind": "process",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি পদ্ধতিমূলক (How-to / Process) টপিক — First, Next, Then, Finally দিয়ে ধাপগুলো সাজিয়ে লিখুন।"
    ]
  },
  {
    "id": "t-167",
    "en": "Load Shedding / Load-shedding",
    "bn": "লোডশেডিং",
    "clean": "Load Shedding",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-168",
    "en": "Mass Education",
    "bn": "গণশিক্ষা",
    "clean": "Mass Education",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-169",
    "en": "May Day",
    "bn": "মে দিবস",
    "clean": "May Day",
    "tone": "p",
    "subKind": "national",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি জাতীয় বা সাংস্কৃতিক দিবস/অনুষ্ঠান — রিপোর্ট ফরম্যাট (Ceremony at Institute) অথবা পজিটিভ প্যারাগ্রাফে ইতিহাস ও তাৎপর্য যোগ করে লিখতে পারবেন।"
    ]
  },
  {
    "id": "t-170",
    "en": "Metro Rail / Dhaka Metro Rail",
    "bn": "মেট্রোরেল / ঢাকা মেট্রোরেল",
    "clean": "Metro Rail",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-171",
    "en": "Metro Rail vs. Traditional Bus",
    "bn": "মেট্রোরেল বনাম প্রচলিত বাস",
    "clean": "Metro Rail vs. Traditional Bus",
    "tone": "m",
    "subKind": "comparative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি তুলনামূলক (Comparative) টপিক — শুধু গুণ/দোষ না লিখে উভয় বিষয়ের সাদৃশ্য ও পার্থক্য (Whereas / On the other hand) যোগ করুন।"
    ]
  },
  {
    "id": "t-172",
    "en": "Mobile Phone / The Uses and Abuses of Mobile Phone / Uses and Abuses of Mobile Phone",
    "bn": "মোবাইল ফোন / মোবাইল ফোনের ব্যবহার ও অপব্যবহার",
    "clean": "Mobile Phone",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-173",
    "en": "Modern Technology / The Impact of Internet and Modern Technology in Today's World",
    "bn": "আধুনিক প্রযুক্তি / বর্তমান বিশ্বে ইন্টারনেট ও আধুনিক প্রযুক্তির প্রভাব",
    "clean": "Modern Technology",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-174",
    "en": "Money and Happiness",
    "bn": "অর্থ ও সুখ",
    "clean": "Money and Happiness",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-175",
    "en": "Moral Degradation of the Young Generation",
    "bn": "তরুণ প্রজন্মের নৈতিক অবক্ষয়",
    "clean": "Moral Degradation of the Young Generation",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-176",
    "en": "Moral Values / Importance of Moral Values",
    "bn": "নৈতিক মূল্যবোধ / নৈতিক মূল্যবোধের গুরুত্ব",
    "clean": "Moral Values",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-177",
    "en": "Mujib Borsho",
    "bn": "মুজিব বর্ষ",
    "clean": "Mujib Borsho",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-178",
    "en": "My Aim in Life / My Future Plan of Life / Choice of Career / Your Ambition in Life / My Future Plan in Life / Future Plan in My Life",
    "bn": "আমার জীবনের লক্ষ্য / আমার জীবনের ভবিষ্যৎ পরিকল্পনা / পেশা নির্বাচন / তোমার জীবনের উচ্চাকাঙ্ক্ষা",
    "clean": "My Aim in Life",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-179",
    "en": "My Best Friend / My Intimate Friend / My Most Intimate Childhood Friend / Friendship",
    "bn": "আমার সবচেয়ে ভালো বন্ধু / আমার অন্তরঙ্গ বন্ধু / আমার শৈশবের অন্তরঙ্গ বন্ধু / বন্ধুত্ব",
    "clean": "My Best Friend",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-180",
    "en": "My Childhood / My Childhood Memories",
    "bn": "আমার শৈশব / আমার শৈশবের স্মৃতি",
    "clean": "My Childhood",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-181",
    "en": "My Class Teacher",
    "bn": "আমার শ্রেণিশিক্ষক",
    "clean": "My Class Teacher",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-182",
    "en": "My Daily Activities / My Daily Life / My Daily Routine",
    "bn": "আমার দৈনন্দিন কাজ / আমার দৈনন্দিন জীবন / আমার দৈনিক রুটিন",
    "clean": "My Daily Activities",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-183",
    "en": "My Experience of a Stormy Night",
    "bn": "একটি ঝড়ো রাতের আমার অভিজ্ঞতা",
    "clean": "My Experience of a Stormy Night",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-184",
    "en": "My Family",
    "bn": "আমার পরিবার",
    "clean": "My Family",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-185",
    "en": "My Favorite Sportsman",
    "bn": "আমার প্রিয় ক্রীড়াবিদ",
    "clean": "My Favorite Sportsman",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-186",
    "en": "My Favourite Bangladeshi Food",
    "bn": "আমার প্রিয় বাংলাদেশি খাবার",
    "clean": "My Favourite Bangladeshi Food",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-187",
    "en": "My Favourite Game / My Favourite Sport",
    "bn": "আমার প্রিয় খেলা",
    "clean": "My Favourite Game",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-188",
    "en": "My Favourite Hobby / Your Hobby",
    "bn": "আমার প্রিয় শখ / তোমার শখ",
    "clean": "My Favourite Hobby",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-189",
    "en": "My Favourite Person / My Favourite Personality / The Person I Admire Most",
    "bn": "আমার প্রিয় ব্যক্তি / আমার প্রিয় ব্যক্তিত্ব / যাকে আমি সবচেয়ে বেশি শ্রদ্ধা করি",
    "clean": "My Favourite Person",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-190",
    "en": "My Favourite Poet / Author",
    "bn": "আমার প্রিয় কবি / লেখক",
    "clean": "My Favourite Poet",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-191",
    "en": "My Favourite Season / The Season I Like Most / Seasons of Bangladesh / Spring in Bangladesh",
    "bn": "আমার প্রিয় ঋতু / যে ঋতু আমি সবচেয়ে বেশি পছন্দ করি / বাংলাদেশের ঋতু / বাংলাদেশের বসন্ত",
    "clean": "My Favourite Season",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-192",
    "en": "My Favourite Teacher / The Teacher I Like Best",
    "bn": "আমার প্রিয় শিক্ষক / যে শিক্ষককে আমি সবচেয়ে বেশি পছন্দ করি",
    "clean": "My Favourite Teacher",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-193",
    "en": "My First Day at College",
    "bn": "কলেজে আমার প্রথম দিন",
    "clean": "My First Day at College",
    "tone": "p",
    "subKind": "narrative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি ঘটনা/ভ্রমণ/অভিজ্ঞতাভিত্তিক (Narrative) টপিক — Past Tense (went, saw, enjoyed) ব্যবহার করে ধারাবাহিকভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-194",
    "en": "My First Visit to Dhaka / A Trip to Dhaka",
    "bn": "ঢাকায় আমার প্রথম ভ্রমণ / ঢাকা ভ্রমণ",
    "clean": "My First Visit to Dhaka",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-195",
    "en": "My Garden",
    "bn": "আমার বাগান",
    "clean": "My Garden",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-196",
    "en": "My Home",
    "bn": "আমার বাড়ি",
    "clean": "My Home",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-197",
    "en": "My Idea About Leisure",
    "bn": "অবসর সম্পর্কে আমার ধারণা",
    "clean": "My Idea About Leisure",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-198",
    "en": "My Last Day at School",
    "bn": "স্কুলে আমার শেষ দিন",
    "clean": "My Last Day at School",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-199",
    "en": "My Likings and Dislikings",
    "bn": "আমার পছন্দ ও অপছন্দ",
    "clean": "My Likings and Dislikings",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-200",
    "en": "My Native Village / The Village I Live In",
    "bn": "আমার জন্মগ্রাম / আমি যে গ্রামে বাস করি",
    "clean": "My Native Village",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-201",
    "en": "My Neighbours / My Next Door Neighbour",
    "bn": "আমার প্রতিবেশী / আমার পাশের বাড়ির প্রতিবেশী",
    "clean": "My Neighbours",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-202",
    "en": "My Own Profile",
    "bn": "আমার নিজের পরিচিতি",
    "clean": "My Own Profile",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-203",
    "en": "My Parents / Obedience to Parents",
    "bn": "আমার পিতামাতা / পিতামাতার প্রতি বাধ্যতা",
    "clean": "My Parents",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-204",
    "en": "My Pet Animal",
    "bn": "আমার পোষা প্রাণী",
    "clean": "My Pet Animal",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-205",
    "en": "My Visit to the Shat Gombuj Mosque / The Shat Gambuj Mosque",
    "bn": "ষাট গম্বুজ মসজিদে আমার ভ্রমণ / ষাট গম্বুজ মসজিদ",
    "clean": "My Visit to the Shat Gombuj Mosque",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-206",
    "en": "National Local Game of Bangladesh / Games and Sports of Bangladesh",
    "bn": "বাংলাদেশের জাতীয় ও আঞ্চলিক খেলা / বাংলাদেশের খেলাধুলা",
    "clean": "National Local Game of Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-207",
    "en": "Natural Beauties of Bangladesh / The Natural Beauties of Bangladesh",
    "bn": "বাংলাদেশের প্রাকৃতিক সৌন্দর্য",
    "clean": "Natural Beauties of Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-208",
    "en": "Natural Calamities / Natural Calamities of Bangladesh / Natural Calamities in Bangladesh",
    "bn": "প্রাকৃতিক দুর্যোগ / বাংলাদেশের প্রাকৃতিক দুর্যোগ",
    "clean": "Natural Calamities",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-209",
    "en": "Newspaper / Newspaper Reading / Reading Newspaper / Importance of Reading Newspaper",
    "bn": "সংবাদপত্র / সংবাদপত্র পাঠ / সংবাদপত্র পাঠের গুরুত্ব",
    "clean": "Newspaper",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-210",
    "en": "Noise Pollution / Sound Pollution",
    "bn": "শব্দদূষণ",
    "clean": "Noise Pollution",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-211",
    "en": "Nuclear Family / Comparing and Contrasting Nuclear Family and Extended Family / A Nuclear Family and an Extended Family",
    "bn": "একক পরিবার / একক ও যৌথ পরিবারের তুলনা ও পার্থক্য / একক পরিবার ও যৌথ পরিবার",
    "clean": "Nuclear Family",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-212",
    "en": "Olympic Games",
    "bn": "অলিম্পিক গেমস",
    "clean": "Olympic Games",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-213",
    "en": "Online Classes / On-Campus Class and Online Class / Online vs. Offline or Traditional Class / Online Education Programme / Online Class and Traditional Class",
    "bn": "অনলাইন ক্লাস / সরাসরি ক্লাস ও অনলাইন ক্লাস / অনলাইন বনাম অফলাইন বা প্রচলিত ক্লাস / অনলাইন শিক্ষা কার্যক্রম",
    "clean": "Online Classes",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-214",
    "en": "Science and Religion",
    "bn": "বিজ্ঞান ও ধর্ম",
    "clean": "Science and Religion",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-215",
    "en": "Our College / School Common Room",
    "bn": "আমাদের কলেজ / স্কুলের কমন রুম",
    "clean": "Our College",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-216",
    "en": "Our National Flag",
    "bn": "আমাদের জাতীয় পতাকা",
    "clean": "Our National Flag",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-217",
    "en": "Our School",
    "bn": "আমাদের স্কুল",
    "clean": "Our School",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-218",
    "en": "Over-Population / The Curse of Over-Population / Population Problems in Bangladesh",
    "bn": "অতিরিক্ত জনসংখ্যা / অতিরিক্ত জনসংখ্যার অভিশাপ / বাংলাদেশের জনসংখ্যা সমস্যা",
    "clean": "Over-Population",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-219",
    "en": "Our Population: A Prospect or a Problem?",
    "bn": "আমাদের জনসংখ্যা: সম্ভাবনা না সমস্যা?",
    "clean": "Our Population: A Prospect or a Problem?",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-220",
    "en": "Pahela Baishakh / Baishakhi Mela / My Visit to Baishakhi Mela / The Celebration of Pahela Boishakh in Bangladesh",
    "bn": "পহেলা বৈশাখ / বৈশাখী মেলা / বৈশাখী মেলায় আমার ভ্রমণ / বাংলাদেশে পহেলা বৈশাখ উদযাপন",
    "clean": "Pahela Baishakh",
    "tone": "p",
    "subKind": "national",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি জাতীয় বা সাংস্কৃতিক দিবস/অনুষ্ঠান — রিপোর্ট ফরম্যাট (Ceremony at Institute) অথবা পজিটিভ প্যারাগ্রাফে ইতিহাস ও তাৎপর্য যোগ করে লিখতে পারবেন।"
    ]
  },
  {
    "id": "t-221",
    "en": "Paper",
    "bn": "কাগজ",
    "clean": "Paper",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-222",
    "en": "Pastimes / Leisure",
    "bn": "অবসর বিনোদন / অবসর",
    "clean": "Pastimes",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-223",
    "en": "Patriotism",
    "bn": "দেশপ্রেম",
    "clean": "Patriotism",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-224",
    "en": "Perseverance / Diligence",
    "bn": "অধ্যবসায় / পরিশ্রম",
    "clean": "Perseverance",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-225",
    "en": "Physical Exercise / Importance of Physical Exercise",
    "bn": "শারীরিক ব্যায়াম / শারীরিক ব্যায়ামের গুরুত্ব",
    "clean": "Physical Exercise",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-226",
    "en": "Pollution",
    "bn": "দূষণ",
    "clean": "Pollution",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-227",
    "en": "Power of Media: Mass Media and Politics / Role of Media / Importance of Media",
    "bn": "গণমাধ্যমের শক্তি: গণমাধ্যম ও রাজনীতি / গণমাধ্যমের ভূমিকা / গণমাধ্যমের গুরুত্ব",
    "clean": "Power of Media: Mass Media and Politics",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-228",
    "en": "Present Life Is Better Than the Life of 30 Years Ago",
    "bn": "৩০ বছর আগের জীবনের চেয়ে বর্তমান জীবন উন্নত",
    "clean": "Present Life Is Better Than the Life of 30 Years Ago",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-229",
    "en": "Preserving Good Health / Health Is Wealth",
    "bn": "সুস্বাস্থ্য রক্ষা / স্বাস্থ্যই সম্পদ",
    "clean": "Preserving Good Health",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-230",
    "en": "Presidential Government and Parliamentary Government",
    "bn": "রাষ্ট্রপতি শাসিত ও সংসদীয় সরকার",
    "clean": "Presidential Government and Parliamentary Government",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-231",
    "en": "Price-Hike / Causes of Price Hike / Price Hike",
    "bn": "দ্রব্যমূল্যের ঊর্ধ্বগতি / দ্রব্যমূল্য বৃদ্ধির কারণ",
    "clean": "Price-Hike",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-232",
    "en": "Private Coaching / Private Tutorship",
    "bn": "প্রাইভেট কোচিং / গৃহশিক্ষকতা",
    "clean": "Private Coaching",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-233",
    "en": "Private University and Public University",
    "bn": "বেসরকারি বিশ্ববিদ্যালয় ও সরকারি বিশ্ববিদ্যালয়",
    "clean": "Private University and Public University",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-234",
    "en": "Prize Giving Ceremony of My College / The Prize Giving Ceremony of Your School",
    "bn": "আমার কলেজের / তোমার স্কুলের পুরস্কার বিতরণী অনুষ্ঠান",
    "clean": "Prize Giving Ceremony of My College",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-235",
    "en": "Problems of Higher Education in Bangladesh",
    "bn": "বাংলাদেশে উচ্চশিক্ষার সমস্যা",
    "clean": "Problems of Higher Education in Bangladesh",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-236",
    "en": "Problems of Roads in Bangladesh",
    "bn": "বাংলাদেশের সড়ক সমস্যা",
    "clean": "Problems of Roads in Bangladesh",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-237",
    "en": "Punctuality / Time Management",
    "bn": "সময়ানুবর্তিতা / সময় ব্যবস্থাপনা",
    "clean": "Punctuality",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-238",
    "en": "Recalling School Days / School Life",
    "bn": "স্কুলজীবনের স্মৃতিচারণ / স্কুলজীবন",
    "clean": "Recalling School Days",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-239",
    "en": "Recycling",
    "bn": "পুনর্ব্যবহার (রিসাইক্লিং)",
    "clean": "Recycling",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-240",
    "en": "Rice",
    "bn": "ধান / চাল",
    "clean": "Rice",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-241",
    "en": "Rivers of Bangladesh / Importance of Rivers in Bangladesh",
    "bn": "বাংলাদেশের নদী / বাংলাদেশে নদীর গুরুত্ব",
    "clean": "Rivers of Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-242",
    "en": "Road Communication in Bangladesh",
    "bn": "বাংলাদেশের সড়ক যোগাযোগ",
    "clean": "Road Communication in Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-243",
    "en": "Rohingya Repatriation / Crisis",
    "bn": "রোহিঙ্গা প্রত্যাবাসন / সংকট",
    "clean": "Rohingya Repatriation",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-244",
    "en": "School Life and College Life / High School Life vs College Life",
    "bn": "স্কুলজীবন ও কলেজজীবন / উচ্চবিদ্যালয়জীবন বনাম কলেজজীবন",
    "clean": "School Life and College Life",
    "tone": "m",
    "subKind": "comparative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি তুলনামূলক (Comparative) টপিক — শুধু গুণ/দোষ না লিখে উভয় বিষয়ের সাদৃশ্য ও পার্থক্য (Whereas / On the other hand) যোগ করুন।"
    ]
  },
  {
    "id": "t-245",
    "en": "Self-Employment",
    "bn": "আত্মকর্মসংস্থান",
    "clean": "Self-Employment",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-246",
    "en": "Sidr",
    "bn": "সিডর",
    "clean": "Sidr",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-247",
    "en": "Smart Bangladesh",
    "bn": "স্মার্ট বাংলাদেশ",
    "clean": "Smart Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-248",
    "en": "Social Media / Facebook / The Impact of Facebook on the Young Generation / The Impact of Facebook on Teenager / Impact of Facebook on Teenagers / Uses and Abuses of Facebook / Uses and Abuses of Social Media / The Effects of Social Media / Young Generation and Social Media",
    "bn": "সামাজিক যোগাযোগমাধ্যম / ফেসবুক / তরুণ প্রজন্মের ওপর ফেসবুকের প্রভাব / কিশোর-কিশোরীদের ওপর ফেসবুকের প্রভাব / ফেসবুকের ব্যবহার ও অপব্যবহার / সামাজিক মাধ্যমের ব্যবহার ও অপব্যবহার / সামাজিক মাধ্যমের প্রভাব / তরুণ প্রজন্ম ও সামাজিক মাধ্যম",
    "clean": "Social Media",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-249",
    "en": "The Effects of Social Media on Mental Health",
    "bn": "মানসিক স্বাস্থ্যের ওপর সামাজিক মাধ্যমের প্রভাব",
    "clean": "Social Media on Mental Health",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative",
    "notesBn": [
      "শুরুতে ‘Effects of’ থাকায় মূল বিষয় ‘Social Media on Mental Health’ ফাঁকা স্থানে বসানো হয়েছে, যাতে বাক্যটি স্বাভাবিক থাকে।"
    ]
  },
  {
    "id": "t-250",
    "en": "Street Children / Tokai / A Street Child's Dreams",
    "bn": "পথশিশু / টোকাই / একটি পথশিশুর স্বপ্ন",
    "clean": "Street Children",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-251",
    "en": "Strike",
    "bn": "ধর্মঘট",
    "clean": "Strike",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-252",
    "en": "Students and Social Service / Duties of Students / Student Life / Duties and Responsibilities of Students",
    "bn": "শিক্ষার্থী ও সমাজসেবা / শিক্ষার্থীর কর্তব্য / ছাত্রজীবন / শিক্ষার্থীদের দায়িত্ব ও কর্তব্য",
    "clean": "Students and Social Service",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-253",
    "en": "Superstition",
    "bn": "কুসংস্কার",
    "clean": "Superstition",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-254",
    "en": "Tea / A Popular Drink",
    "bn": "চা / একটি জনপ্রিয় পানীয়",
    "clean": "Tea",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-255",
    "en": "Technical Education and General Education",
    "bn": "কারিগরি শিক্ষা ও সাধারণ শিক্ষা",
    "clean": "Technical Education and General Education",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-256",
    "en": "The Blessings / Wonders of Science / The Value of Science in Everyday Life / The Triumph of Science / The Advancement of Science in Modern Age / Wonders of Modern Science",
    "bn": "বিজ্ঞানের আশীর্বাদ / বিস্ময় / দৈনন্দিন জীবনে বিজ্ঞানের মূল্য / বিজ্ঞানের জয় / আধুনিক যুগে বিজ্ঞানের অগ্রগতি / আধুনিক বিজ্ঞানের বিস্ময়",
    "clean": "The Blessings",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-257",
    "en": "The Communication System in Bangladesh",
    "bn": "বাংলাদেশের যোগাযোগ ব্যবস্থা",
    "clean": "The Communication System in Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-258",
    "en": "The Effects of Frequent Change of the Syllabus",
    "bn": "ঘনঘন সিলেবাস পরিবর্তনের প্রভাব",
    "clean": "Frequent Change of the Syllabus",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative",
    "notesBn": [
      "শুরুতে ‘Effects of’ থাকায় মূল বিষয় ‘Frequent Change of the Syllabus’ ফাঁকা স্থানে বসানো হয়েছে, যাতে বাক্যটি স্বাভাবিক থাকে।"
    ]
  },
  {
    "id": "t-259",
    "en": "The Greenhouse Effect",
    "bn": "গ্রিনহাউস ক্রিয়া",
    "clean": "The Greenhouse Effect",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-260",
    "en": "The Happiest Day in My Life",
    "bn": "আমার জীবনের সবচেয়ে সুখের দিন",
    "clean": "The Happiest Day in My Life",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-261",
    "en": "The Historic 7th March Speech",
    "bn": "ঐতিহাসিক ৭ই মার্চের ভাষণ",
    "clean": "The Historic 7th March Speech",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-262",
    "en": "The House I Live In",
    "bn": "আমি যে বাড়িতে থাকি",
    "clean": "The House I Live In",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-263",
    "en": "The International Day of the Elderly",
    "bn": "আন্তর্জাতিক প্রবীণ দিবস",
    "clean": "The International Day of the Elderly",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-264",
    "en": "The International Women's Day",
    "bn": "আন্তর্জাতিক নারী দিবস",
    "clean": "The International Women's Day",
    "tone": "p",
    "subKind": "national",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি জাতীয় বা সাংস্কৃতিক দিবস/অনুষ্ঠান — রিপোর্ট ফরম্যাট (Ceremony at Institute) অথবা পজিটিভ প্যারাগ্রাফে ইতিহাস ও তাৎপর্য যোগ করে লিখতে পারবেন।"
    ]
  },
  {
    "id": "t-265",
    "en": "The Liberation War / The War of Independence of Bangladesh / War of Independence",
    "bn": "মুক্তিযুদ্ধ / বাংলাদেশের স্বাধীনতাযুদ্ধ / স্বাধীনতাযুদ্ধ",
    "clean": "The Liberation War",
    "tone": "p",
    "subKind": "national",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি জাতীয় বা সাংস্কৃতিক দিবস/অনুষ্ঠান — রিপোর্ট ফরম্যাট (Ceremony at Institute) অথবা পজিটিভ প্যারাগ্রাফে ইতিহাস ও তাৎপর্য যোগ করে লিখতে পারবেন।"
    ]
  },
  {
    "id": "t-266",
    "en": "The Life of a Garment Worker / Garment Workers / Garments Industries in Bangladesh",
    "bn": "পোশাকশ্রমিকের জীবন / পোশাকশ্রমিক / বাংলাদেশের পোশাকশিল্প",
    "clean": "The Life of a Garment Worker",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-267",
    "en": "The Most Interesting Person I Have Ever Met",
    "bn": "আমার দেখা সবচেয়ে আকর্ষণীয় ব্যক্তি",
    "clean": "The Most Interesting Person I Have Ever Met",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-268",
    "en": "The National Memorial / My Visit to the National Memorial",
    "bn": "জাতীয় স্মৃতিসৌধ / জাতীয় স্মৃতিসৌধ ভ্রমণ",
    "clean": "The National Memorial",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-269",
    "en": "The National Days of Bangladesh",
    "bn": "বাংলাদেশের জাতীয় দিবসসমূহ",
    "clean": "The National Days of Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-270",
    "en": "The Night Before Examination",
    "bn": "পরীক্ষার আগের রাত",
    "clean": "The Night Before Examination",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-271",
    "en": "The Padma Bridge / The Importance of the Padma Bridge",
    "bn": "পদ্মা সেতু / পদ্মা সেতুর গুরুত্ব",
    "clean": "The Padma Bridge",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-272",
    "en": "The Postman",
    "bn": "ডাকপিয়ন",
    "clean": "The Postman",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-273",
    "en": "The Proper Use of Time / The Value of Time",
    "bn": "সময়ের সদ্ব্যবহার / সময়ের মূল্য",
    "clean": "The Proper Use of Time",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-274",
    "en": "The Rainy Season",
    "bn": "বর্ষাকাল",
    "clean": "The Rainy Season",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-275",
    "en": "The Rural Development in Bangladesh / Rural Development of Bangladesh",
    "bn": "বাংলাদেশের গ্রামীণ উন্নয়ন",
    "clean": "The Rural Development in Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-276",
    "en": "The Sangsad Bhaban",
    "bn": "সংসদ ভবন",
    "clean": "The Sangsad Bhaban",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-277",
    "en": "The Times Before and After the Introduction of Internet",
    "bn": "ইন্টারনেট চালুর আগের ও পরের সময়",
    "clean": "The Times Before and After the Introduction of Internet",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-278",
    "en": "The Uses and Abuses of Satellite Channels / Satellite TV Channels / Satellite Channel – Necessary or Unnecessary / Satellite TV: A Boon or a Bane / The Advantages and Disadvantages of Satellite Channels",
    "bn": "স্যাটেলাইট চ্যানেলের ব্যবহার ও অপব্যবহার / স্যাটেলাইট টিভি চ্যানেল / স্যাটেলাইট চ্যানেল – প্রয়োজনীয় না অপ্রয়োজনীয় / স্যাটেলাইট টিভি: আশীর্বাদ না অভিশাপ / স্যাটেলাইট চ্যানেলের সুবিধা ও অসুবিধা",
    "clean": "Satellite Channels",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "শুরুতে ‘Uses and Abuses of’ থাকায় মূল বিষয় ‘Satellite Channels’ ফাঁকা স্থানে বসানো হয়েছে, যাতে বাক্যটি স্বাভাবিক থাকে।",
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-279",
    "en": "The Importance of Games and Sports / The Utility of Sports and Games / My Favourite Game / Sports / The Game I Like Most",
    "bn": "খেলাধুলার গুরুত্ব / খেলাধুলার উপযোগিতা / আমার প্রিয় খেলা / আমার সবচেয়ে প্রিয় খেলা",
    "clean": "Games and Sports",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "শুরুতে ‘Importance of’ থাকায় মূল বিষয় ‘Games and Sports’ ফাঁকা স্থানে বসানো হয়েছে, যাতে বাক্যটি স্বাভাবিক থাকে।"
    ]
  },
  {
    "id": "t-280",
    "en": "The Victory Day / 16 December / The Last Victory Day I Celebrated",
    "bn": "বিজয় দিবস / ১৬ই ডিসেম্বর / আমার উদযাপন করা সর্বশেষ বিজয় দিবস",
    "clean": "The Victory Day",
    "tone": "p",
    "subKind": "national",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি জাতীয় বা সাংস্কৃতিক দিবস/অনুষ্ঠান — রিপোর্ট ফরম্যাট (Ceremony at Institute) অথবা পজিটিভ প্যারাগ্রাফে ইতিহাস ও তাৎপর্য যোগ করে লিখতে পারবেন।"
    ]
  },
  {
    "id": "t-281",
    "en": "The Wild Animal I Like Best",
    "bn": "যে বন্য প্রাণী আমার সবচেয়ে প্রিয়",
    "clean": "The Wild Animal I Like Best",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-282",
    "en": "Trade Fair / An International Trade Fair / My Visit to an International Trade Fair",
    "bn": "বাণিজ্য মেলা / আন্তর্জাতিক বাণিজ্য মেলা / আন্তর্জাতিক বাণিজ্য মেলায় আমার ভ্রমণ",
    "clean": "Trade Fair",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-283",
    "en": "Traffic Jam",
    "bn": "যানজট",
    "clean": "Traffic Jam",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-284",
    "en": "Travelling / The Importance of Travelling",
    "bn": "ভ্রমণ / ভ্রমণের গুরুত্ব",
    "clean": "Travelling",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-285",
    "en": "Tree Plantation / The Usefulness of Trees",
    "bn": "বৃক্ষরোপণ / গাছের উপকারিতা",
    "clean": "Tree Plantation",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-286",
    "en": "Tribals of Bangladesh",
    "bn": "বাংলাদেশের আদিবাসী",
    "clean": "Tribals of Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-287",
    "en": "Truthfulness",
    "bn": "সত্যবাদিতা",
    "clean": "Truthfulness",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-288",
    "en": "Unemployment Problem in Bangladesh / Problems and Prospects of Employment",
    "bn": "বাংলাদেশের বেকার সমস্যা / কর্মসংস্থানের সমস্যা ও সম্ভাবনা",
    "clean": "Unemployment Problem in Bangladesh",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-289",
    "en": "Visit to a Place of Historical Interest / A Visit to a Place of Historical Interest / The Historic Place I Have Visited Recently",
    "bn": "ঐতিহাসিক স্থান ভ্রমণ / সম্প্রতি ভ্রমণ করা ঐতিহাসিক স্থান",
    "clean": "Visit to a Place of Historical Interest",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-290",
    "en": "Visiting a Village Fair / A Village Fair",
    "bn": "গ্রামের মেলা পরিদর্শন / গ্রামীণ মেলা",
    "clean": "Visiting a Village Fair",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-291",
    "en": "Waste Management",
    "bn": "বর্জ্য ব্যবস্থাপনা",
    "clean": "Waste Management",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-292",
    "en": "Water Pollution",
    "bn": "পানিদূষণ",
    "clean": "Water Pollution",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-293",
    "en": "What I Will Do After My SSC / HSC Examination",
    "bn": "এসএসসি / এইচএসসি পরীক্ষার পর আমি যা করব",
    "clean": "What I Will Do After My SSC",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-294",
    "en": "What You Would Do If You Got Aladdin's Magic Lamp at Your Hand",
    "bn": "আলাদিনের আশ্চর্য প্রদীপ হাতে পেলে তুমি কী করতে",
    "clean": "What You Would Do If You Got Aladdin's Magic Lamp at Your Hand",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-295",
    "en": "Women's Contributions to the Development of Our Country / Role of Women",
    "bn": "আমাদের দেশের উন্নয়নে নারীর অবদান / নারীর ভূমিকা",
    "clean": "Women's Contributions to the Development of Our Country",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-296",
    "en": "World Heritage Sites in Bangladesh",
    "bn": "বাংলাদেশের বিশ্বঐতিহ্য স্থান",
    "clean": "World Heritage Sites in Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-297",
    "en": "Your Favourite Book / A Book That Is Favourite to Me",
    "bn": "তোমার প্রিয় বই / আমার প্রিয় একটি বই",
    "clean": "Your Favourite Book",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-298",
    "en": "Your Favourite TV Program / The TV Programme I Enjoy Most",
    "bn": "তোমার প্রিয় টিভি অনুষ্ঠান / আমার সবচেয়ে প্রিয় টিভি অনুষ্ঠান",
    "clean": "Your Favourite TV Program",
    "tone": "p",
    "subKind": "descriptive",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি বর্ণনামূলক (Descriptive) টপিক — স্থান, ব্যক্তি বা বস্তুটির চেহারা, অবস্থান, কাজ ও গুরুত্ব বাস্তবভাবে বর্ণনা করুন।"
    ]
  },
  {
    "id": "t-299",
    "en": "Your Mother",
    "bn": "তোমার মা",
    "clean": "Your Mother",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-300",
    "en": "July Uprising-2024",
    "bn": "জুলাই গণ-অভ্যুত্থান-২০২৪",
    "clean": "July Uprising-2024",
    "tone": "p",
    "subKind": "national",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি জাতীয় বা সাংস্কৃতিক দিবস/অনুষ্ঠান — রিপোর্ট ফরম্যাট (Ceremony at Institute) অথবা পজিটিভ প্যারাগ্রাফে ইতিহাস ও তাৎপর্য যোগ করে লিখতে পারবেন।"
    ]
  },
  {
    "id": "t-301",
    "en": "The Importance of the Student Community's Participation in Nation Building Task",
    "bn": "জাতিগঠনে শিক্ষার্থী সমাজের অংশগ্রহণের গুরুত্ব",
    "clean": "the Student Community's Participation in Nation Building Task",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "শুরুতে ‘Importance of’ থাকায় মূল বিষয় ‘the Student Community's Participation in Nation Building Task’ ফাঁকা স্থানে বসানো হয়েছে, যাতে বাক্যটি স্বাভাবিক থাকে।"
    ]
  },
  {
    "id": "t-302",
    "en": "University Admission is too Competitive",
    "bn": "বিশ্ববিদ্যালয়ে ভর্তি অত্যন্ত প্রতিযোগিতামূলক",
    "clean": "University Admission is too Competitive",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-303",
    "en": "The Possible Ways of Making Bangladesh a Prosperous Country",
    "bn": "বাংলাদেশকে সমৃদ্ধ দেশ হিসেবে গড়ে তোলার সম্ভাব্য উপায়",
    "clean": "The Possible Ways of Making Bangladesh a Prosperous Country",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-304",
    "en": "The Sundarbans",
    "bn": "সুন্দরবন",
    "clean": "The Sundarbans",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-305",
    "en": "Civic Engagement",
    "bn": "নাগরিক সম্পৃক্ততা",
    "clean": "Civic Engagement",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-306",
    "en": "Importance of Relationship",
    "bn": "সম্পর্কের গুরুত্ব",
    "clean": "Relationship",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "শুরুতে ‘Importance of’ থাকায় মূল বিষয় ‘Relationship’ ফাঁকা স্থানে বসানো হয়েছে, যাতে বাক্যটি স্বাভাবিক থাকে।"
    ]
  },
  {
    "id": "t-307",
    "en": "Bullying",
    "bn": "বুলিং (উত্ত্যক্তকরণ)",
    "clean": "Bullying",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-308",
    "en": "Procrastination",
    "bn": "কাজ ফেলে রাখা (দীর্ঘসূত্রতা)",
    "clean": "Procrastination",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-309",
    "en": "An Idle Student",
    "bn": "একজন অলস ছাত্র",
    "clean": "An Idle Student",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-310",
    "en": "Graffiti",
    "bn": "দেয়ালচিত্র / গ্রাফিতি",
    "clean": "Graffiti",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-311",
    "en": "Virtual Life vs Real Life",
    "bn": "ভার্চুয়াল জীবন বনাম বাস্তব জীবন",
    "clean": "Virtual Life vs Real Life",
    "tone": "m",
    "subKind": "comparative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি তুলনামূলক (Comparative) টপিক — শুধু গুণ/দোষ না লিখে উভয় বিষয়ের সাদৃশ্য ও পার্থক্য (Whereas / On the other hand) যোগ করুন।"
    ]
  },
  {
    "id": "t-312",
    "en": "Private Transport vs Public Transport",
    "bn": "ব্যক্তিগত পরিবহন বনাম গণপরিবহন",
    "clean": "Private Transport vs Public Transport",
    "tone": "m",
    "subKind": "comparative",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "এটি তুলনামূলক (Comparative) টপিক — শুধু গুণ/দোষ না লিখে উভয় বিষয়ের সাদৃশ্য ও পার্থক্য (Whereas / On the other hand) যোগ করুন।"
    ]
  },
  {
    "id": "t-313",
    "en": "Importance of Outdoor Games",
    "bn": "মাঠের খেলার গুরুত্ব",
    "clean": "Outdoor Games",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "শুরুতে ‘Importance of’ থাকায় মূল বিষয় ‘Outdoor Games’ ফাঁকা স্থানে বসানো হয়েছে, যাতে বাক্যটি স্বাভাবিক থাকে।"
    ]
  },
  {
    "id": "t-314",
    "en": "Honesty and Integrity",
    "bn": "সততা ও নীতিপরায়ণতা",
    "clean": "Honesty and Integrity",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-315",
    "en": "Cleanliness / Hygiene",
    "bn": "পরিষ্কার-পরিচ্ছন্নতা",
    "clean": "Cleanliness",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-316",
    "en": "Unity / Co-operation",
    "bn": "একতা ও সহযোগিতা",
    "clean": "Unity",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-317",
    "en": "Social Service / Voluntary Work",
    "bn": "সমাজসেবা / স্বেচ্ছাসেবী কাজ",
    "clean": "Social Service",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-318",
    "en": "National Unity",
    "bn": "জাতীয় ঐক্য",
    "clean": "National Unity",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": false,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-319",
    "en": "Smartphones",
    "bn": "স্মার্টফোন",
    "clean": "Smartphones",
    "tone": "m",
    "subKind": "mixed",
    "isExtra": false,
    "fitPos": "adapt",
    "fitNeg": "adapt",
    "recommendedFormat": "paragraph_mixed",
    "notesBn": [
      "এটি মিশ্র টপিক — ভালো ও খারাপ উভয় দিক থাকায় ‘উভয় দিক (Mixed)’ ফরম্যাট ব্যবহার করলে সবচেয়ে বেশি নম্বর আসবে।"
    ]
  },
  {
    "id": "t-320",
    "en": "Recurrent Visits of Natural Calamities in the Coastal Areas and Their Impacts",
    "bn": "উপকূলীয় অঞ্চলে বারবার প্রাকৃতিক দুর্যোগ ও এর প্রভাব",
    "clean": "Recurrent Visits of Natural Calamities in the Coastal Areas and Their Impacts",
    "tone": "n",
    "subKind": "problem",
    "isExtra": false,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-321",
    "en": "Self-Reliance",
    "bn": "আত্মনির্ভরশীলতা",
    "clean": "Self-Reliance",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": true,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-322",
    "en": "Hospitality",
    "bn": "আতিথেয়তা",
    "clean": "Hospitality",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": true,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-323",
    "en": "Voluntary Blood Donation",
    "bn": "স্বেচ্ছায় রক্তদান",
    "clean": "Voluntary Blood Donation",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": true,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-324",
    "en": "The Role of Youth in Nation Building",
    "bn": "জাতিগঠনে তরুণদের ভূমিকা",
    "clean": "Youth in Nation Building",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": true,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive",
    "notesBn": [
      "শুরুতে ‘Role of’ থাকায় মূল বিষয় ‘Youth in Nation Building’ ফাঁকা স্থানে বসানো হয়েছে, যাতে বাক্যটি স্বাভাবিক থাকে।"
    ]
  },
  {
    "id": "t-325",
    "en": "The Language Movement of 1952",
    "bn": "১৯৫২ সালের ভাষা আন্দোলন",
    "clean": "The Language Movement of 1952",
    "tone": "p",
    "subKind": "national",
    "isExtra": true,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি জাতীয় বা সাংস্কৃতিক দিবস/অনুষ্ঠান — রিপোর্ট ফরম্যাট (Ceremony at Institute) অথবা পজিটিভ প্যারাগ্রাফে ইতিহাস ও তাৎপর্য যোগ করে লিখতে পারবেন।"
    ]
  },
  {
    "id": "t-326",
    "en": "The Freedom Fighters of Bangladesh",
    "bn": "বাংলাদেশের মুক্তিযোদ্ধা",
    "clean": "The Freedom Fighters of Bangladesh",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": true,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-327",
    "en": "Eid-ul-Azha",
    "bn": "ঈদুল আজহা",
    "clean": "Eid-ul-Azha",
    "tone": "p",
    "subKind": "national",
    "isExtra": true,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "report_ceremony",
    "notesBn": [
      "এটি জাতীয় বা সাংস্কৃতিক দিবস/অনুষ্ঠান — রিপোর্ট ফরম্যাট (Ceremony at Institute) অথবা পজিটিভ প্যারাগ্রাফে ইতিহাস ও তাৎপর্য যোগ করে লিখতে পারবেন।"
    ]
  },
  {
    "id": "t-328",
    "en": "Karnaphuli Tunnel (Bangabandhu Sheikh Mujib Tunnel)",
    "bn": "কর্ণফুলী টানেল (বঙ্গবন্ধু শেখ মুজিবুর রহমান টানেল)",
    "clean": "Karnaphuli Tunnel (Bangabandhu Sheikh Mujib Tunnel)",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": true,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-329",
    "en": "Cox's Bazar / A Visit to Cox's Bazar",
    "bn": "কক্সবাজার / কক্সবাজার ভ্রমণ",
    "clean": "Cox's Bazar",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": true,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-330",
    "en": "Rabindranath Tagore and Kazi Nazrul Islam",
    "bn": "রবীন্দ্রনাথ ঠাকুর ও কাজী নজরুল ইসলাম",
    "clean": "Rabindranath Tagore and Kazi Nazrul Islam",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": true,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-331",
    "en": "Renewable Energy / Solar Energy",
    "bn": "নবায়নযোগ্য শক্তি / সৌরশক্তি",
    "clean": "Renewable Energy",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": true,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-332",
    "en": "Mother Tongue",
    "bn": "মাতৃভাষা",
    "clean": "Mother Tongue",
    "tone": "p",
    "subKind": "virtue",
    "isExtra": true,
    "fitPos": "fit",
    "fitNeg": "mismatch",
    "recommendedFormat": "paragraph_positive"
  },
  {
    "id": "t-333",
    "en": "Poverty in Bangladesh",
    "bn": "বাংলাদেশের দারিদ্র্য",
    "clean": "Poverty in Bangladesh",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-334",
    "en": "Terrorism and Militancy",
    "bn": "সন্ত্রাস ও জঙ্গিবাদ",
    "clean": "Terrorism and Militancy",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-335",
    "en": "Cyber Crime",
    "bn": "সাইবার অপরাধ",
    "clean": "Cyber Crime",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-336",
    "en": "Fake News and Rumours",
    "bn": "গুজব ও ভুয়া খবর",
    "clean": "Fake News and Rumours",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-337",
    "en": "Mobile Phone / Internet Addiction",
    "bn": "মোবাইল ফোন / ইন্টারনেট আসক্তি",
    "clean": "Mobile Phone",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-338",
    "en": "Waterlogging in Dhaka City",
    "bn": "ঢাকা শহরের জলাবদ্ধতা",
    "clean": "Waterlogging in Dhaka City",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-339",
    "en": "River Erosion in Bangladesh",
    "bn": "বাংলাদেশের নদীভাঙন",
    "clean": "River Erosion in Bangladesh",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-340",
    "en": "River Pollution / River Grabbing",
    "bn": "নদীদূষণ / নদী দখল",
    "clean": "River Pollution",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-341",
    "en": "Violence Against Women",
    "bn": "নারী নির্যাতন",
    "clean": "Violence Against Women",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-342",
    "en": "Child Abuse",
    "bn": "শিশু নির্যাতন",
    "clean": "Child Abuse",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-343",
    "en": "Black Marketing and Hoarding",
    "bn": "কালোবাজারি ও মজুতদারি",
    "clean": "Black Marketing and Hoarding",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-344",
    "en": "Bribery",
    "bn": "ঘুষ",
    "clean": "Bribery",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-345",
    "en": "Student Politics and Its Effects",
    "bn": "ছাত্ররাজনীতি ও এর প্রভাব",
    "clean": "Student Politics",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative",
    "notesBn": [
      "শিরোনামের শেষের বাড়তি অংশ বাদ দিয়ে ‘Student Politics’ বসানো হয়েছে।"
    ]
  },
  {
    "id": "t-346",
    "en": "Gambling",
    "bn": "জুয়া",
    "clean": "Gambling",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  },
  {
    "id": "t-347",
    "en": "Mobile Phone Addiction Among Students",
    "bn": "শিক্ষার্থীদের মধ্যে মোবাইল আসক্তি",
    "clean": "Mobile Phone Addiction Among Students",
    "tone": "n",
    "subKind": "problem",
    "isExtra": true,
    "fitPos": "mismatch",
    "fitNeg": "fit",
    "recommendedFormat": "paragraph_negative"
  }
];

export const WRITING_TOPIC_COUNTS = {
  total: 347,
  positive: 228,
  negative: 80,
  mixed: 39,
  reportPresets: 14,
};

export function findCauseEffectPreset(topicOrTitle: string): CauseEffectPreset | undefined {
  const norm = topicOrTitle.trim().toLowerCase();
  if (!norm) return undefined;
  return CAUSE_EFFECT_PRESETS.find((p) => {
    const t1 = p.enTitle.toLowerCase();
    const t2 = p.topicEn.toLowerCase();
    return (
      norm === t1 ||
      norm === t2 ||
      norm.includes(t1) ||
      t1.includes(norm) ||
      (t1 === 'pollution' && norm.includes('environment pollution')) ||
      (t1 === 'pollution' && norm.includes('environmental pollution')) ||
      (t1 === 'road & bridge damage' && (norm.includes('damaged road') || norm.includes('bridge damage')))
    );
  });
}

export function analyzeCustomTopicLocally(rawTitle: string, toneHint?: TopicTone): {
  cleanTopic: string;
  subKind: TopicSubKind;
  notesBn: string[];
} {
  let cleaned = rawTitle.trim();
  const notesBn: string[] = [];
  const prefixRules: Array<[RegExp, string]> = [
    [/^(?:the\s+)?importance\s+of\s+/i, '‘Importance of’'],
    [/^(?:the\s+)?necessity\s+of\s+/i, '‘Necessity of’'],
    [/^(?:the\s+)?value\s+of\s+/i, '‘Value of’'],
    [/^(?:the\s+)?benefits\s+of\s+/i, '‘Benefits of’'],
    [/^(?:the\s+)?causes?\s+and\s+effects?\s+of\s+/i, '‘Causes and Effects of’'],
    [/^(?:the\s+)?uses?\s+and\s+abuses?\s+of\s+/i, '‘Uses and Abuses of’'],
    [/^(?:the\s+)?merits?\s+and\s+demerits?\s+of\s+/i, '‘Merits and Demerits of’'],
    [/^(?:the\s+)?bad\s+effects?\s+of\s+/i, '‘Bad Effects of’'],
    [/^(?:the\s+)?harmful\s+effects?\s+of\s+/i, '‘Harmful Effects of’'],
    [/^(?:the\s+)?dangers?\s+of\s+/i, '‘Danger of’'],
    [/^(?:the\s+)?curse\s+of\s+/i, '‘Curse of’'],
  ];
  for (const [re, label] of prefixRules) {
    if (re.test(cleaned)) {
      cleaned = cleaned.replace(re, '').trim();
      notesBn.push(`শুরুতে ${label} থাকায় মূল বিষয় ‘${cleaned}’ ফাঁকা স্থানে বসানো হয়েছে।`);
      break;
    }
  }
  const low = cleaned.toLowerCase();
  let subKind: TopicSubKind = toneHint === 'n' ? 'problem' : toneHint === 'm' ? 'mixed' : 'virtue';
  if (/\b(vs\.?|versus|difference between|compare)\b/.test(low)) subKind = 'comparative';
  else if (/^how\s+to\s+/.test(low)) subKind = 'process';
  else if (/^(if i were|my dream|my future)/.test(low)) subKind = 'personal';
  else if (/\b(journey|visit|picnic|tour|first day|rainy day|winter morning|moonlit night|memorable|birthday|farewell|prize.?giving)\b/.test(low)) subKind = 'narrative';
  else if (/\b(day|february|march|december|baishakh|eid|puja|liberation|ekushey)\b/.test(low)) subKind = 'national';
  else if (/\b(uses and abuses|merits and demerits|mobile|internet|facebook|social media|television|artificial intelligence|ai\b|science|nuclear|computer|online|satellite|youtube|tiktok)\b/.test(low)) subKind = 'mixed';
  else if (/\b(pollution|jam|accident|corruption|addiction|drug|smoking|dowry|illiteracy|poverty|crime|violence|deforestation|global warming|greenhouse|price hike|load shedding|unemployment|child labour|eve teasing|bribery|extortion|flood|drought|arsenic|adulteration|terrorism|extortion|gambling|gender discrimination|climate change|traffic)\b/.test(low)) subKind = 'problem';
  return { cleanTopic: cleaned || rawTitle.trim(), subKind, notesBn };
}
