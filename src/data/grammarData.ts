export type SentenceTarget =
  | 'simple'
  | 'complex'
  | 'compound'
  | 'exclamatory'
  | 'interrogative'
  | 'assertive'
  | 'negative'
  | 'affirmative'
  | 'degree';

export interface SentenceToken {
  t: 'text' | 'mk';
  v?: string;
  w?: string;
  pos?: string;
  ans?: boolean;
}

export interface PdfAltAnswer {
  text: string;
  note: string;
}

export interface GrammarExample {
  id: string;
  orderInRule: number;
  sourceSection: string;
  sourceNo: number;
  ref: string;
  shortAnswer: string;
  questionText: string;
  answerText: string;
  questionTokens: SentenceToken[];
  answerTokens: SentenceToken[];
  questionBn: string;
  answerBn: string;
  pdfAlts: PdfAltAnswer[];
  explanationBn: string;
  reclassifiedNote: string;
}

export interface RuleGroup {
  id: string;
  code: string;
  targetType: SentenceTarget;
  directionLabel: string;
  title: string;
  pdfSection: string;
  pdfRule: string;
  pdfPage: string;
  formula: string;
  summaryBn: string;
  whyChangedBn: string;
  trapNoteBn: string;
  count: number;
  examples: GrammarExample[];
}

export interface PdfOverviewRow {
  simple: string;
  complex: string;
  compound: string;
  noteBn: string;
}

export interface PdfSectionCard {
  title: string;
  range: string;
  pages: string;
  desc: string;
}

export const PDF_OVERVIEW_ROWS: PdfOverviewRow[] = [
  {
    "simple": "Because of / for / on account of / owing to / due to",
    "complex": "As / Since / because",
    "compound": "and / and so",
    "noteBn": "কারণ বোঝায়"
  },
  {
    "simple": "In spite of / despite / notwithstanding",
    "complex": "Though / although",
    "compound": "but / yet",
    "noteBn": "বৈপরীত্য বোঝায়"
  },
  {
    "simple": "Infinitive (to + V1) / in order to / with a view to",
    "complex": "so that / in order that / that",
    "compound": "want to + … and so",
    "noteBn": "উদ্দেশ্য বোঝায়"
  },
  {
    "simple": "too … to",
    "complex": "so … that … not",
    "compound": "very … and (so) … cannot / could not",
    "noteBn": "না-বোধক ফলাফল"
  },
  {
    "simple": "enough … to",
    "complex": "so … that (affirmative)",
    "compound": "very … and …",
    "noteBn": "হ্যাঁ-বোধক ফলাফল"
  },
  {
    "simple": "By / in case of (+ V-ing)",
    "complex": "If (affirmative)",
    "compound": "Imperative sentence + and",
    "noteBn": "হ্যাঁ-বোধক শর্ত"
  },
  {
    "simple": "Without / in case of (negative)",
    "complex": "If (negative) / unless",
    "compound": "Imperative sentence + or / otherwise",
    "noteBn": "না-বোধক শর্ত"
  },
  {
    "simple": "Present participle (V-ing)",
    "complex": "When / As / Since",
    "compound": "and / and so",
    "noteBn": "পরপর কাজ বা কারণ"
  },
  {
    "simple": "Past participle (V3)",
    "complex": "Relative pronoun + aux + V3",
    "compound": "and + pronoun",
    "noteBn": "Passive বৈশিষ্ট্য"
  },
  {
    "simple": "Perfect participle (Having + V3)",
    "complex": "When / After + sub + had + V3",
    "compound": "and (then)",
    "noteBn": "পূর্বসম্পন্ন কাজ"
  },
  {
    "simple": "Preposition + Noun (in / at / during)",
    "complex": "When (সময়, ঋতু বা বয়স)",
    "compound": "and",
    "noteBn": "সময় বা ঋতু"
  },
  {
    "simple": "Adjective + Noun (Noun phrase)",
    "complex": "Relative pronoun (who / which) + be + adj",
    "compound": "and + pronoun + be + adj",
    "noteBn": "দোষ-গুণ বর্ণনা"
  },
  {
    "simple": "V-ing / Being / Having",
    "complex": "As / Since / When",
    "compound": "and / and so",
    "noteBn": "অবস্থা বা কারণ"
  },
  {
    "simple": "The reason of",
    "complex": "why",
    "compound": "and",
    "noteBn": "কারণ প্রশ্ন/ব্যাখ্যা"
  },
  {
    "simple": "The place of",
    "complex": "where / in which",
    "compound": "and",
    "noteBn": "স্থান নির্দেশ"
  }
];

export const PDF_SECTION_CARDS: PdfSectionCard[] = [
  {
    "title": "Complex to Simple",
    "range": "Rule 1 – Rule 22",
    "pages": "পৃষ্ঠা ২–৫",
    "desc": "Since/As/When, Because, Unless/If, So that, So…that, Though, Relative Pronoun, What-clause, Until ও As অনুযায়ী।"
  },
  {
    "title": "Compound to Simple",
    "range": "Rule 1 – Rule 11",
    "pages": "পৃষ্ঠা ৫–৭",
    "desc": "And (একই/ভিন্ন subject, কারণ, উদ্দেশ্য, সময়), Or/otherwise, But, Not only…but also ও Too…to।"
  },
  {
    "title": "Simple to Complex",
    "range": "Rule 1 – Rule 17",
    "pages": "পৃষ্ঠা ৭–১০",
    "desc": "Participle, Being/Having, Because of, Adj+Noun, Too…to, To/In order to, Time phrase, In spite of, It Cleft ও Noun Clause।"
  },
  {
    "title": "Compound to Complex",
    "range": "Rule 1 – Rule 10",
    "pages": "পৃষ্ঠা ১০–১১",
    "desc": "And (কারণ/সময়), But/Yet, Very…and, Imperative+and/or, Relative Pronoun ও Noun Clause (it/this)।"
  },
  {
    "title": "Simple to Compound",
    "range": "Rule 1 – Rule 11",
    "pages": "পৃষ্ঠা ১২–১৩",
    "desc": "Present/Perfect Participle, Being/Having, Too…to, By/Without+V-ing, Besides, Nominative Absolute ও To-infinitive।"
  },
  {
    "title": "Complex to Compound",
    "range": "Rule 1 – Rule 9",
    "pages": "পৃষ্ঠা ১৪–১৫",
    "desc": "As/Since/When, If (affirmative/negative), Though, So that, Noun clause (that), Relative pronoun ও So…that।"
  }
];

export const RULE_GROUPS: RuleGroup[] = [
  {
    "id": "S1",
    "code": "S-01",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "so that + Subject + can + V1 → to + V1",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 5",
    "pdfPage": "পৃষ্ঠা ৩",
    "formula": "… so that + subject + can + V1 → … to + V1",
    "summaryBn": "উদ্দেশ্য বোঝাতে থাকা 'so that + subject + can' অংশটুকু তুলে দিয়ে সরাসরি Infinitive (to + V1) বসাতে হয়।",
    "whyChangedBn": "মূল Complex বাক্যে দুটি finite clause ছিল ('so that' দিয়ে উদ্দেশ্য যুক্ত)। একটিমাত্র finite verb রেখে Simple বাক্যে রূপান্তর করতে দ্বিতীয় clause-এর verb-টিকে Infinitive (to + V1) করা হয়েছে।",
    "trapNoteBn": "to-এর পরে সর্বদা verb-এর base form (V1) বসবে; can/could/may/might ও দ্বিতীয় subject বাদ যাবে।",
    "count": 6,
    "examples": [
      {
        "id": "rS1_1",
        "orderInRule": 1,
        "sourceSection": "rS1",
        "sourceNo": 1,
        "ref": "1 (f) Dhaka-2026",
        "shortAnswer": "to achieve",
        "questionText": "We must continue working hard so that we can achieve success.",
        "answerText": "We must continue working hard to achieve success.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We must continue working hard "
          },
          {
            "t": "mk",
            "w": "so that we can achieve",
            "pos": "so that + sub + can + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " success."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We must continue working hard "
          },
          {
            "t": "mk",
            "w": "to achieve",
            "pos": "to + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " success."
          }
        ],
        "questionBn": "আমাদের কঠোর পরিশ্রম চালিয়ে যেতে হবে যাতে আমরা সাফল্য অর্জন করতে পারি।",
        "answerBn": "সাফল্য অর্জনের জন্য আমাদের কঠোর পরিশ্রম চালিয়ে যেতে হবে।",
        "pdfAlts": [],
        "explanationBn": "এখানে 'so that we can achieve success' অংশটি উদ্দেশ্য বোঝাচ্ছে এবং দুই clause-এর subject-ই 'we'। PDF-এর Complex to Simple Rule 5 অনুযায়ী 'so that we can' তুলে দিয়ে সরাসরি Infinitive 'to achieve' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS1_2",
        "orderInRule": 2,
        "sourceSection": "rS1",
        "sourceNo": 2,
        "ref": "5 (a) Chattogram-2026",
        "shortAnswer": "to reduce",
        "questionText": "We need to use more renewable energy so that we can reduce carbon emission.",
        "answerText": "We need to use more renewable energy to reduce carbon emission.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We need to use more renewable energy "
          },
          {
            "t": "mk",
            "w": "so that we can reduce",
            "pos": "so that + sub + can + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " carbon emission."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We need to use more renewable energy "
          },
          {
            "t": "mk",
            "w": "to reduce",
            "pos": "to + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " carbon emission."
          }
        ],
        "questionBn": "আমাদের আরও নবায়নযোগ্য শক্তি ব্যবহার করতে হবে যাতে আমরা কার্বন নিঃসরণ কমাতে পারি।",
        "answerBn": "কার্বন নিঃসরণ কমাতে আমাদের আরও নবায়নযোগ্য শক্তি ব্যবহার করতে হবে।",
        "pdfAlts": [],
        "explanationBn": "কার্বন নিঃসরণ কমানোর উদ্দেশ্যে নবায়নযোগ্য শক্তি ব্যবহারের কথা বলা হয়েছে ('so that we can reduce')। Complex to Simple Rule 5 অনুযায়ী 'so that we can' বাদ দিয়ে 'to reduce' করে একটিমাত্র finite verb ('need') রাখা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS1_3",
        "orderInRule": 3,
        "sourceSection": "rS1",
        "sourceNo": 3,
        "ref": "7 (b) Barishal-2026",
        "shortAnswer": "to understand",
        "questionText": "It helps you so that you can understand things at your own speed.",
        "answerText": "It helps you to understand things at your own speed.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It helps you "
          },
          {
            "t": "mk",
            "w": "so that you can understand",
            "pos": "so that + sub + can + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " things at your own speed."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It helps you "
          },
          {
            "t": "mk",
            "w": "to understand",
            "pos": "to + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " things at your own speed."
          }
        ],
        "questionBn": "এটি আপনাকে সাহায্য করে যাতে আপনি নিজের গতিতে জিনিসগুলি বুঝতে পারেন।",
        "answerBn": "এটি আপনাকে আপনার নিজের গতিতে জিনিস বুঝতে সাহায্য করে।",
        "pdfAlts": [],
        "explanationBn": "এখানে উদ্দেশ্যটি হলো 'নিজের গতিতে বুঝতে পারা' ('so that you can understand')। Complex to Simple Rule 5 অনুসারে 'so that you can' তুলে দিয়ে 'to understand' বসানো হয়েছে; লক্ষ্য করো, 'helps'-এর পর object 'you' থাকায় অর্থ অক্ষুণ্ণ রয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS1_4",
        "orderInRule": 4,
        "sourceSection": "rS1",
        "sourceNo": 4,
        "ref": "11 (e) Rajshahi-2025; Chattogram-2017; Sylhet-2024",
        "shortAnswer": "to earn",
        "questionText": "We must work hard so that we can earn money.",
        "answerText": "We must work hard to earn money.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We must work hard "
          },
          {
            "t": "mk",
            "w": "so that we can earn",
            "pos": "so that + sub + can + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " money."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We must work hard "
          },
          {
            "t": "mk",
            "w": "to earn",
            "pos": "to + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " money."
          }
        ],
        "questionBn": "আমাদের কঠোর পরিশ্রম করতে হবে যাতে আমরা অর্থ উপার্জন করতে পারি।",
        "answerBn": "অর্থ উপার্জনের জন্য আমাদের কঠোর পরিশ্রম করতে হবে।",
        "pdfAlts": [],
        "explanationBn": "উপার্জনের উদ্দেশ্য বোঝাতে 'so that we can earn' ব্যবহৃত হয়েছে (Rajshahi-2025/Chattogram-2017/Sylhet-2024 বোর্ড প্রশ্ন)। Complex to Simple Rule 5 অনুযায়ী 'so that we can' বাদ দিয়ে সরাসরি 'to earn' বসিয়ে Simple করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS1_5",
        "orderInRule": 5,
        "sourceSection": "rS1",
        "sourceNo": 5,
        "ref": "12 (e) Jashore-2025",
        "shortAnswer": "to prosper",
        "questionText": "They must work hard so that they can prosper in life.",
        "answerText": "They must work hard to prosper in life.",
        "questionTokens": [
          {
            "t": "text",
            "v": "They must work hard "
          },
          {
            "t": "mk",
            "w": "so that they can prosper",
            "pos": "so that + sub + can + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " in life."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "They must work hard "
          },
          {
            "t": "mk",
            "w": "to prosper",
            "pos": "to + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " in life."
          }
        ],
        "questionBn": "তাদের অবশ্যই কঠোর পরিশ্রম করতে হবে যাতে তারা জীবনে উন্নতি করতে পারে।",
        "answerBn": "তাদের জীবনে উন্নতি করতে কঠোর পরিশ্রম করতে হবে।",
        "pdfAlts": [],
        "explanationBn": "জীবনে উন্নতি করার উদ্দেশ্যে পরিশ্রম করার কথা বলা হয়েছে ('so that they can prosper')। Complex to Simple Rule 5 অনুযায়ী 'so that they can' তুলে দিয়ে 'to prosper' বসিয়ে বাক্যে একটিই finite verb ('must work') রাখা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS1_6",
        "orderInRule": 6,
        "sourceSection": "rS1",
        "sourceNo": 6,
        "ref": "15 (e) Sylhet-2025",
        "shortAnswer": "to earn",
        "questionText": "We must work hard so that we can earn money.",
        "answerText": "We must work hard to earn money.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We must work hard "
          },
          {
            "t": "mk",
            "w": "so that we can earn",
            "pos": "so that + sub + can + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " money."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We must work hard "
          },
          {
            "t": "mk",
            "w": "to earn",
            "pos": "to + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " money."
          }
        ],
        "questionBn": "আমাদের কঠোর পরিশ্রম করতে হবে যাতে আমরা অর্থ উপার্জন করতে পারি।",
        "answerBn": "অর্থ উপার্জনের জন্য আমাদের কঠোর পরিশ্রম করতে হবে।",
        "pdfAlts": [],
        "explanationBn": "এই Sylhet-2025 বোর্ড প্রশ্নেও একই উদ্দেশ্যসূচক গঠন 'so that we can earn' আছে। Complex to Simple Rule 5 অনুসারে উদ্দেশ্য প্রকাশক 'so that we can' বাদ দিয়ে 'to earn' বসিয়ে Simple বাক্য তৈরি করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S2",
    "code": "S-02",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "If (হ্যাঁ-বোধক শর্ত) / When (মাধ্যম) → By + V-ing",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 4",
    "pdfPage": "পৃষ্ঠা ২–৩",
    "formula": "If/When + subject + (can) + V1 …, clause → By + V-ing …, clause",
    "summaryBn": "শর্ত বা উপায় বোঝানো হ্যাঁ-বোধক clause-টিকে 'By + verb-এর সাথে ing' (Gerund phrase) করে Simple করতে হয়।",
    "whyChangedBn": "'If' বা 'When' যুক্ত শর্তমূলক clause-এর কাজের মাধ্যম বোঝাতে সেটি subordinate clause হিসেবে ছিল। Simple বাক্যে এক finite verb রাখতে সেই verb-টিকে Preposition 'by'-এর পরে V-ing রূপে আনা হয়েছে।",
    "trapNoteBn": "Clause-এর subject বাদ দিয়ে 'By + V-ing' লিখবে; be verb (am/is/are) থাকলে 'being' হবে। can থাকলে can বাদ দিয়ে মূল verb-এ ing যোগ করবে।",
    "count": 9,
    "examples": [
      {
        "id": "rS2_5",
        "orderInRule": 1,
        "sourceSection": "rS2",
        "sourceNo": 5,
        "ref": "9 (b) Mymensingh-2026",
        "shortAnswer": "By adopting",
        "questionText": "If we can adopt correct strategies, we can win in this struggle.",
        "answerText": "By adopting correct strategies, we can win in this struggle.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "If we can adopt",
            "pos": "If + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " correct strategies, we can win in this struggle."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "By adopting",
            "pos": "By + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " correct strategies, we can win in this struggle."
          }
        ],
        "questionBn": "সঠিক কৌশল অবলম্বন করতে পারলে এই সংগ্রামে আমরা জয়ী হতে পারি।",
        "answerBn": "সঠিক কৌশল অবলম্বন করলেই আমরা এই সংগ্রামে জয়ী হতে পারি।",
        "pdfAlts": [],
        "explanationBn": "সঠিক কৌশল গ্রহণ করার শর্ত/উপায়ে জয়ী হওয়ার কথা বলা হয়েছে ('If we can adopt')। Complex to Simple Rule 4 অনুযায়ী হ্যাঁ-বোধক 'If we can' তুলে দিয়ে 'By adopting' Gerund phrase করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_6",
        "orderInRule": 2,
        "sourceSection": "rS2",
        "sourceNo": 6,
        "ref": "16 (f) Barishal-2025",
        "shortAnswer": "By destroying",
        "questionText": "If we destroy mangrove forest, we will lose our ecological balance.",
        "answerText": "By destroying mangrove forest, we will lose our ecological balance.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "If we destroy",
            "pos": "If + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " mangrove forest, we will lose our ecological balance."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "By destroying",
            "pos": "By + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " mangrove forest, we will lose our ecological balance."
          }
        ],
        "questionBn": "ম্যানগ্রোভ বন ধ্বংস করলে আমরা আমাদের পরিবেশগত ভারসাম্য হারাবো।",
        "answerBn": "ম্যানগ্রোভ বন ধ্বংস করে আমরা আমাদের পরিবেশগত ভারসাম্য হারাবো।",
        "pdfAlts": [],
        "explanationBn": "ম্যানগ্রোভ বন ধ্বংস করার শর্তে ভারসাম্য হারানোর ফলাফল বোঝানো হয়েছে ('If we destroy')। Complex to Simple Rule 4 অনুযায়ী হ্যাঁ-বোধক 'If we' বাদ দিয়ে 'By destroying' বসিয়ে Simple করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_8",
        "orderInRule": 3,
        "sourceSection": "rS2",
        "sourceNo": 8,
        "ref": "18 (g) Mymensingh-2025",
        "shortAnswer": "By being",
        "questionText": "We can attract the attention of others when we are optimistic.",
        "answerText": "By being optimistic, we can attract the attention of others.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We can attract the attention of others "
          },
          {
            "t": "mk",
            "w": "when we are optimistic",
            "pos": "when + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "By being optimistic",
            "pos": "By + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": ", we can attract the attention of others."
          }
        ],
        "questionBn": "আমরা যখন আশাবাদী হই তখন আমরা অন্যদের দৃষ্টি আকর্ষণ করতে পারি।",
        "answerBn": "আশাবাদী হওয়ার মাধ্যমে আমরা অন্যদের দৃষ্টি আকর্ষণ করতে পারি। =হয়ে",
        "pdfAlts": [],
        "explanationBn": "বাক্যের শেষে থাকা 'when we are optimistic' এখানে আশাবাদী হওয়ার উপায়/মাধ্যম বোঝাচ্ছে। Complex to Simple Rule 4 অনুযায়ী 'when we are' তুলে দিয়ে 'are'-এর base form 'be'-এর সাথে ing যোগ করে শুরুতে 'By being optimistic' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_10",
        "orderInRule": 4,
        "sourceSection": "rS2",
        "sourceNo": 10,
        "ref": "20 (j) Rajshahi-2024",
        "shortAnswer": "by making",
        "questionText": "We can grow more crops if we can make the best use of rain.",
        "answerText": "We can grow more crops by making the best use of rain.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We can grow more crops "
          },
          {
            "t": "mk",
            "w": "if we can make",
            "pos": "if + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " the best use of rain."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We can grow more crops "
          },
          {
            "t": "mk",
            "w": "by making",
            "pos": "by + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " the best use of rain."
          }
        ],
        "questionBn": "বৃষ্টির সর্বোত্তম ব্যবহার করতে পারলে আমরা আরও ফসল ফলাতে পারব।",
        "answerBn": "বৃষ্টির সর্বোত্তম ব্যবহার করে আমরা আরও ফসল ফলাতে পারি। =তৈরি করে",
        "pdfAlts": [
          {
            "text": "By making the best use of rain, we can grow more crops.",
            "note": ""
          }
        ],
        "explanationBn": "বৃষ্টির সর্বোত্তম ব্যবহারের উপায় বোঝানো হয়েছে ('if we can make the best use')। Complex to Simple Rule 4 অনুসারে 'if we can' তুলে দিয়ে 'by making' বসানো হয়েছে; মূল clause শেষে বা শুরুতে দুভাবেই লেখা যায় (PDF বিকল্প দেখো)।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_11",
        "orderInRule": 5,
        "sourceSection": "rS2",
        "sourceNo": 11,
        "ref": "21 (h) Jashore-2024",
        "shortAnswer": "By throwing",
        "questionText": "If we throw wastage and dirts into water, we make it polluted.",
        "answerText": "By throwing wastage and dirts into water, we make it polluted.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "If we throw",
            "pos": "If + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " wastage and dirts into water, we make it polluted."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "By throwing",
            "pos": "By + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " wastage and dirts into water, we make it polluted."
          }
        ],
        "questionBn": "বর্জ্য ও ময়লা পানিতে ফেললে আমরা তা দূষিত করি।",
        "answerBn": "বর্জ্য ও ময়লা পানিতে ফেলে আমরা একে দূষিত করি। =নিক্ষেপ করে",
        "pdfAlts": [],
        "explanationBn": "বর্জ্য ফেলার কারণে পানি দূষিত হওয়ার শর্তমূলক উপায় ('If we throw') এখানে স্পষ্ট। Complex to Simple Rule 4 অনুযায়ী 'If we' বাদ দিয়ে 'By throwing' বসিয়ে Simple করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_13",
        "orderInRule": 6,
        "sourceSection": "rS2",
        "sourceNo": 13,
        "ref": "22 (f) Cumilla-2024",
        "shortAnswer": "By answering",
        "questionText": "If a student answers all the questions correctly, he will get good marks.",
        "answerText": "By answering all the questions correctly, a student will get good marks.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "If a student answers",
            "pos": "If + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " all the questions correctly, he will get good marks."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "By answering",
            "pos": "By + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " all the questions correctly, a student will get good marks."
          }
        ],
        "questionBn": "একজন শিক্ষার্থী যদি সব প্রশ্নের সঠিক উত্তর দেয় তাহলে সে ভালো নম্বর পাবে।",
        "answerBn": "সব প্রশ্নের সঠিক উত্তর দিলে একজন শিক্ষার্থী ভালো নম্বর পাবে।",
        "pdfAlts": [],
        "explanationBn": "সব প্রশ্নের সঠিক উত্তর দেওয়ার মাধ্যমে ভালো নম্বর পাওয়ার শর্ত ('If a student answers') বোঝানো হয়েছে। Complex to Simple Rule 4 অনুযায়ী 'If a student' তুলে 'By answering' করা হয়েছে এবং noun subject 'a student'-কে দ্বিতীয় clause-এ 'he'-এর বদলে নেওয়া হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_15",
        "orderInRule": 7,
        "sourceSection": "rS2",
        "sourceNo": 15,
        "ref": "25 (d) Dinajpur-2024",
        "shortAnswer": "By making",
        "questionText": "When a man makes a journey by train, he can enjoy natural scenery.",
        "answerText": "By making a journey by train, a man can enjoy natural scenery.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "When a man makes",
            "pos": "When + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " a journey by train, he can enjoy natural scenery."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "By making",
            "pos": "By + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " a journey by train, a man can enjoy natural scenery."
          }
        ],
        "questionBn": "একজন মানুষ যখন ট্রেনে যাত্রা করে তখন সে প্রাকৃতিক দৃশ্য উপভোগ করতে পারে।",
        "answerBn": "ট্রেনে যাত্রা করে একজন মানুষ প্রাকৃতিক দৃশ্য উপভোগ করতে পারে। =তৈরি করে",
        "pdfAlts": [
          {
            "text": "Making a journey by train, a man can enjoy natural scenery.",
            "note": ""
          }
        ],
        "explanationBn": "ট্রেনে ভ্রমণের মাধ্যমে প্রাকৃতিক দৃশ্য উপভোগ করার কথা বলা হয়েছে ('When a man makes a journey')। Complex to Simple Rule 4 অনুযায়ী 'When a man' বাদ দিয়ে 'By making' করা হয়েছে এবং 'he'-এর জায়গায় noun subject 'a man' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_20",
        "orderInRule": 8,
        "sourceSection": "rS2",
        "sourceNo": 20,
        "ref": "36 (i) Dhaka-2016",
        "shortAnswer": "By reading",
        "questionText": "When we read good books, we discover new worlds.",
        "answerText": "By reading good books, we discover new worlds.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "When we read",
            "pos": "When + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " good books, we discover new worlds."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "By reading",
            "pos": "By + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " good books, we discover new worlds."
          }
        ],
        "questionBn": "আমরা যখন ভাল বই পড়ি, তখন আমরা নতুন জগত আবিষ্কার করি।",
        "answerBn": "ভালো বই পড়ার মাধ্যমে আমরা নতুন পৃথিবী আবিষ্কার করি। =পড়ে",
        "pdfAlts": [],
        "explanationBn": "ভালো বই পড়ার মাধ্যমে নতুন জগৎ আবিষ্কারের উপায় ('When we read good books') বোঝানো হয়েছে। Complex to Simple Rule 4 অনুসারে 'When we' বাদ দিয়ে 'By reading good books' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_24",
        "orderInRule": 9,
        "sourceSection": "rS2",
        "sourceNo": 24,
        "ref": "43 (h) Dhaka-2015",
        "shortAnswer": "By watching",
        "questionText": "If you watch television, you can learn many things.",
        "answerText": "By watching television, you can learn many things.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "If you watch",
            "pos": "If + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " television, you can learn many things."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "By watching",
            "pos": "By + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " television, you can learn many things."
          }
        ],
        "questionBn": "আপনি যদি টেলিভিশন দেখেন, আপনি অনেক কিছু শিখতে পারেন।",
        "answerBn": "টেলিভিশন দেখে আপনি অনেক কিছু জানতে পারবেন।",
        "pdfAlts": [],
        "explanationBn": "টেলিভিশন দেখার মাধ্যমে অনেক কিছু শেখার হ্যাঁ-বোধক শর্ত ('If you watch') দেওয়া আছে। Complex to Simple Rule 4 অনুযায়ী 'If you' তুলে দিয়ে 'By watching television' বসিয়ে Simple করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S3",
    "code": "S-03",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "If + subject + want to + V1 → to + V1",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 5 (উদ্দেশ্যমূলক ভাব)",
    "pdfPage": "পৃষ্ঠা ৩",
    "formula": "Clause + if + subject + want to + V1 → Clause + to + V1",
    "summaryBn": "ইচ্ছা বা উদ্দেশ্য বোঝাতে 'if we want to + V1' থাকলে পুরো শর্তাংশ তুলে দিয়ে সরাসরি 'to + V1' বসাতে হয়।",
    "whyChangedBn": "এখানে 'if we want to' শর্তের চেয়ে মূলত উদ্দেশ্য ('অর্জন করতে চাইলে / অর্জনের জন্য') প্রকাশ করছে; তাই 'By + V-ing' না হয়ে সরাসরি Infinitive 'to achieve' হয়েছে।",
    "trapNoteBn": "সাধারণ শর্ত হলে 'By + V-ing' হয়, কিন্তু 'want to' থাকলে তা উদ্দেশ্য বোঝায় বলে 'to + V1' সবচেয়ে স্বাভাবিক ও সঠিক Simple রূপ।",
    "count": 1,
    "examples": [
      {
        "id": "rS2_1",
        "orderInRule": 1,
        "sourceSection": "rS2",
        "sourceNo": 1,
        "ref": "1 (i) Dhaka-2026",
        "shortAnswer": "to achieve",
        "questionText": "It takes time if we want to achieve success.",
        "answerText": "It takes time to achieve success.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It takes time "
          },
          {
            "t": "mk",
            "w": "if we want to achieve",
            "pos": "if + want to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " success."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It takes time "
          },
          {
            "t": "mk",
            "w": "to achieve",
            "pos": "to + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " success."
          }
        ],
        "questionBn": "সাফল্য পেতে হলে সময় লাগে।",
        "answerBn": "সাফল্য পেতে সময় লাগে। =অর্জন করতে",
        "pdfAlts": [
          {
            "text": "It takes time to achieve our success.",
            "note": ""
          },
          {
            "text": "It takes time in case of achieving our success.",
            "note": ""
          }
        ],
        "explanationBn": "এখানে 'if we want to achieve success' শর্তের চেয়ে সাফল্য অর্জনের উদ্দেশ্য বোঝাচ্ছে। তাই সাধারণ 'By + V-ing' না করে Complex to Simple Rule 5-এর উদ্দেশ্যসূচক ভাব অনুসারে 'if we want to achieve' তুলে দিয়ে সরাসরি 'to achieve' বসানো হয়েছে।",
        "reclassifiedNote": "মূল HTML-এ এটি 'rS2' মিশ্র রুলে ছিল; 'want to' উদ্দেশ্য বোঝায় বলে আলাদা নিয়মে আনা হয়েছে।"
      }
    ]
  },
  {
    "id": "S4",
    "code": "S-04",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "Unless (না-বোধক শর্ত) → Without + V-ing",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 3 (Unless অংশ)",
    "pdfPage": "পৃষ্ঠা ২",
    "formula": "Unless + subject + V …, clause → Without + V-ing …, clause",
    "summaryBn": "'Unless' (যদি না) যুক্ত না-বোধক শর্তের clause-কে Simple করতে 'Without + verb-এর সাথে ing' ব্যবহার করতে হয়।",
    "whyChangedBn": "উভয় clause-এর subject একই হওয়ায় 'Unless + subject' বাদ দিয়ে নেতিবাচক শর্ত বোঝাতে 'Without' ও মূল verb-এর V-ing রূপ বসানো হয়েছে।",
    "trapNoteBn": "Without নিজেই না-বোধক অর্থ দেয়—তাই V-ing-এর আগে কোনোভাবেই 'not' বসাবে না; আর verb থেকে s/es তুলে base form-এ ing যোগ করবে।",
    "count": 2,
    "examples": [
      {
        "id": "rS2_9",
        "orderInRule": 1,
        "sourceSection": "rS2",
        "sourceNo": 9,
        "ref": "19 (i) Dhaka-2024",
        "shortAnswer": "Without enjoying",
        "questionText": "Unless one enjoys the beauty of a moonlit night, one cannot explain it properly.",
        "answerText": "Without enjoying the beauty of a moonlit night, one cannot explain it properly.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Unless one enjoys",
            "pos": "Unless + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " the beauty of a moonlit night, one cannot explain it properly."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Without enjoying",
            "pos": "Without + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " the beauty of a moonlit night, one cannot explain it properly."
          }
        ],
        "questionBn": "চাঁদনি রাতের সৌন্দর্য উপভোগ না করলে তা সঠিকভাবে ব্যাখ্যা করা যায় না।",
        "answerBn": "চাঁদনি রাতের সৌন্দর্য উপভোগ না করলে তা সঠিকভাবে ব্যাখ্যা করা যায় না।",
        "pdfAlts": [],
        "explanationBn": "না-বোধক শর্ত 'Unless one enjoys' দিয়ে বলা হয়েছে সৌন্দর্য উপভোগ না করলে ব্যাখ্যা করা যায় না। Complex to Simple Rule 3 অনুযায়ী 'Unless one' তুলে 'Without enjoying' (verb থেকে 's' বাদ দিয়ে ing) করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_21",
        "orderInRule": 2,
        "sourceSection": "rS2",
        "sourceNo": 21,
        "ref": "39 (f) Chattogram-2016",
        "shortAnswer": "without working",
        "questionText": "No one can receive any reward unless he works hard.",
        "answerText": "No one can receive any reward without working hard.",
        "questionTokens": [
          {
            "t": "text",
            "v": "No one can receive any reward "
          },
          {
            "t": "mk",
            "w": "unless he works",
            "pos": "unless + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " hard."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "No one can receive any reward "
          },
          {
            "t": "mk",
            "w": "without working",
            "pos": "without + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " hard."
          }
        ],
        "questionBn": "পরিশ্রম না করলে কেউ কোনো পুরস্কার পেতে পারে না।",
        "answerBn": "পরিশ্রম ছাড়া কেউ কোনো পুরস্কার পেতে পারে না। =কাজ না করে",
        "pdfAlts": [],
        "explanationBn": "বাক্যের শেষ অংশে 'unless he works hard' না-বোধক শর্ত প্রকাশ করছে। Complex to Simple Rule 3 অনুযায়ী 'unless he' বাদ দিয়ে সরাসরি 'without working hard' (works → working) বসিয়ে Simple করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S5",
    "code": "S-05",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "When / As + মূল Verb (সময় বা পরপর কাজ) → (On) + V-ing",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 1",
    "pdfPage": "পৃষ্ঠা ২",
    "formula": "When/As + subject + V …, clause → (On) + V-ing …, subject + clause",
    "summaryBn": "একই subject-এর দুটি কাজের মধ্যে সময় বা ক্রম বোঝালে 'When/As' বাদ দিয়ে প্রথম verb-টিকে '(On) + V-ing' করতে হয়।",
    "whyChangedBn": "দুটি কাজ একই subject-এর হওয়ায় প্রথম subordinate clause-এর finite verb-টিকে Present Participle বা 'On + Gerund' করে এক finite verb-এর Simple বাক্যে আনা হয়েছে।",
    "trapNoteBn": "'When' দিয়ে তাৎক্ষণিক ঘটনা বোঝালে 'On + V-ing' বা সরাসরি 'V-ing' দুটোই চলে; এবং প্রথম clause-এ noun subject থাকলে সেটি দ্বিতীয় clause-এর শুরুতে নিয়ে আসতে হবে।",
    "count": 5,
    "examples": [
      {
        "id": "rS2_2",
        "orderInRule": 1,
        "sourceSection": "rS2",
        "sourceNo": 2,
        "ref": "4 (b) Cumilla-2026",
        "shortAnswer": "On getting",
        "questionText": "When she gets free time, she reads story books.",
        "answerText": "On getting free time, she reads story books.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "When she gets",
            "pos": "When + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " free time, she reads story books."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "On getting",
            "pos": "On + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " free time, she reads story books."
          }
        ],
        "questionBn": "অবসর পেলেই গল্পের বই পড়ে।",
        "answerBn": "অবসর পেলে গল্পের বই পড়ে। =পাওয়ার উপর",
        "pdfAlts": [
          {
            "text": "She reads story books at her free time.",
            "note": ""
          }
        ],
        "explanationBn": "অবসর সময় পেলেই গল্পের বই পড়ার সময়সূচক ঘটনা ('When she gets free time') এখানে আছে। Complex to Simple Rule 1 অনুযায়ী 'When she' বাদ দিয়ে 'On getting free time' করা হয়েছে ('gets'-এর s তুলে ing যোগ)।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_12",
        "orderInRule": 2,
        "sourceSection": "rS2",
        "sourceNo": 12,
        "ref": "22 (c) Cumilla-2024",
        "shortAnswer": "On getting",
        "questionText": "When a student gets the question paper, he should read it attentively.",
        "answerText": "On getting the question paper, a student should read it attentively.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "When a student gets",
            "pos": "When + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " the question paper, he should read it attentively."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "On getting",
            "pos": "On + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " the question paper, a student should read it attentively."
          }
        ],
        "questionBn": "একজন শিক্ষার্থী যখন প্রশ্নপত্র পায়, তখন তাকে মনোযোগ দিয়ে পড়তে হবে।",
        "answerBn": "প্রশ্নপত্র হাতে পেলে একজন শিক্ষার্থীকে মনোযোগ দিয়ে পড়তে হবে। =পাওয়ার উপর",
        "pdfAlts": [
          {
            "text": "Getting the question paper, a student should read it attentively.",
            "note": ""
          }
        ],
        "explanationBn": "প্রশ্নপত্র পাওয়ার সাথে সাথে মনোযোগ দিয়ে পড়ার তাৎক্ষণিক ক্রম বোঝানো হয়েছে ('When a student gets')। Complex to Simple Rule 1 অনুযায়ী 'On getting' করা হয়েছে এবং দ্বিতীয় clause-এ 'he'-এর বদলে 'a student' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_16",
        "orderInRule": 3,
        "sourceSection": "rS2",
        "sourceNo": 16,
        "ref": "27 (c) Dhaka-2023",
        "shortAnswer": "Forgetting",
        "questionText": "As I forgot him, I went out.",
        "answerText": "Forgetting him, I went out.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "As I forgot",
            "pos": "As + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " him, I went out."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Forgetting",
            "pos": "V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " him, I went out."
          }
        ],
        "questionBn": "ওকে ভুলে আমি বেরিয়ে পড়লাম।",
        "answerBn": "তাকে ভুলে আমি বেরিয়ে পড়লাম।",
        "pdfAlts": [],
        "explanationBn": "তাকে ভুলে যাওয়ার কারণে/পরে বাইরে যাওয়ার ঘটনা ('As I forgot him') বোঝানো হয়েছে। Complex to Simple Rule 1 অনুযায়ী 'As I' তুলে দিয়ে past verb 'forgot'-কে base form 'forget' করে V-ing রূপে 'Forgetting him' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_17",
        "orderInRule": 4,
        "sourceSection": "rS2",
        "sourceNo": 17,
        "ref": "29 (g) Jashore-2023",
        "shortAnswer": "Seeing",
        "questionText": "When the thief saw the police, he ran away.",
        "answerText": "Seeing the police, the thief ran away.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "When the thief saw",
            "pos": "When + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " the police, he ran away."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Seeing",
            "pos": "V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " the police, the thief ran away."
          }
        ],
        "questionBn": "পুলিশকে দেখে চোর পালিয়ে যায়।",
        "answerBn": "পুলিশকে দেখে চোর পালিয়ে যায়। =দেখা",
        "pdfAlts": [],
        "explanationBn": "পুলিশকে দেখা মাত্রই চোরের পালিয়ে যাওয়ার পরপর দুটি কাজ ('When the thief saw') একই subject-এর। Complex to Simple Rule 1 অনুসারে 'When the thief' তুলে দিয়ে 'Seeing the police' করা হয়েছে এবং দ্বিতীয় অংশে 'he'-এর স্থানে 'the thief' আনা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_18",
        "orderInRule": 5,
        "sourceSection": "rS2",
        "sourceNo": 18,
        "ref": "34 (h) Dinajpur-2023",
        "shortAnswer": "Looking",
        "questionText": "When it looked down, it saw a fox standing.",
        "answerText": "Looking down, it saw a fox standing.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "When it looked",
            "pos": "When + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " down, it saw a fox standing."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Looking",
            "pos": "V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " down, it saw a fox standing."
          }
        ],
        "questionBn": "নিচের দিকে তাকালে দেখতে পেল একটা শিয়াল দাঁড়িয়ে আছে।",
        "answerBn": "নিচে তাকিয়ে দেখল একটা শিয়াল দাঁড়িয়ে আছে। =খুঁজছি",
        "pdfAlts": [],
        "explanationBn": "নিচে তাকানোর সাথে সাথে শেয়ালটিকে দেখার তাৎক্ষণিক কাজ ('When it looked down') বোঝাচ্ছে। Complex to Simple Rule 1 অনুযায়ী 'When it' বাদ দিয়ে 'looked'-কে Present Participle 'Looking down' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S6",
    "code": "S-06",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "When it is / was + ঋতু বা বয়স → In + ঋতু / At the age of + বয়স",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 12",
    "pdfPage": "পৃষ্ঠা ৪",
    "formula": "When it is + season → In + season | When sub was X years old → At the age of X",
    "summaryBn": "সময়, ঋতু বা বয়স নির্দেশক 'When' clause-কে Simple করতে 'When it is/was' বা 'When sub was' তুলে দিয়ে যথাক্রমে 'In' বা 'At the age of' বসাতে হয়।",
    "whyChangedBn": "এই বাক্যগুলোতে 'When' clause কোনো কাজের বদলে শুধু ঋতু বা বয়সের তথ্য দেয়; তাই পুরো clause-কে একটি সংক্ষিপ্ত Prepositional Phrase-এ রূপান্তর করা হয়েছে।",
    "trapNoteBn": "বড় সময় বা ঋতুর আগে 'in' এবং বয়সের আগে 'at the age of' বসবে; 'years old' শব্দগুলো বাদ যাবে।",
    "count": 3,
    "examples": [
      {
        "id": "rS2_7",
        "orderInRule": 1,
        "sourceSection": "rS2",
        "sourceNo": 7,
        "ref": "16 (i) Barishal-2025",
        "shortAnswer": "In spring",
        "questionText": "When it is spring, the forest looks very nice.",
        "answerText": "In spring, the forest looks very nice.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "When it is spring",
            "pos": "When + season",
            "ans": false
          },
          {
            "t": "text",
            "v": ", the forest looks very nice."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "In spring",
            "pos": "In + season",
            "ans": true
          },
          {
            "t": "text",
            "v": ", the forest looks very nice."
          }
        ],
        "questionBn": "যখন বসন্ত আসে, তখন বনটি খুব সুন্দর দেখায়।",
        "answerBn": "বসন্তে, বন খুব সুন্দর দেখায়।",
        "pdfAlts": [
          {
            "text": "The forest looks very nice in spring.",
            "note": ""
          }
        ],
        "explanationBn": "'When it is spring' কেবল বসন্ত ঋতুর সময় নির্দেশ করছে। Complex to Simple Rule 12 অনুযায়ী ঋতুর নামের আগে 'When it is' তুলে দিয়ে শুধু 'In spring' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_14",
        "orderInRule": 2,
        "sourceSection": "rS2",
        "sourceNo": 14,
        "ref": "24 (c) Barishal-2024",
        "shortAnswer": "In winter",
        "questionText": "When it is winter, the river remains calm and tranquil.",
        "answerText": "In winter, the river remains calm and tranquil.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "When it is winter",
            "pos": "When + season",
            "ans": false
          },
          {
            "t": "text",
            "v": ", the river remains calm and tranquil."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "In winter",
            "pos": "In + season",
            "ans": true
          },
          {
            "t": "text",
            "v": ", the river remains calm and tranquil."
          }
        ],
        "questionBn": "শীতকালে নদী থাকে শান্ত ও প্রশান্ত।",
        "answerBn": "শীতকালে, নদী শান্ত এবং শান্ত থাকে।",
        "pdfAlts": [],
        "explanationBn": "'When it is winter' শীতকালের সময় বোঝাচ্ছে। Complex to Simple Rule 12 অনুযায়ী 'When it is' বাদ দিয়ে ঋতুর আগে Preposition 'in' বসিয়ে 'In winter' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS2_23",
        "orderInRule": 3,
        "sourceSection": "rS2",
        "sourceNo": 23,
        "ref": "42 (d) Dinajpur-2016",
        "shortAnswer": "At the age of eight",
        "questionText": "When he was eight years old, his mother died.",
        "answerText": "At the age of eight, he lost his mother.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "When he was eight years old",
            "pos": "When + age",
            "ans": false
          },
          {
            "t": "text",
            "v": ", his mother died."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "At the age of eight",
            "pos": "At the age of",
            "ans": true
          },
          {
            "t": "text",
            "v": ", he lost his mother."
          }
        ],
        "questionBn": "তার বয়স যখন আট বছর তখন তার মা মারা যান।",
        "answerBn": "আট বছর বয়সে তিনি তার মাকে হারান।",
        "pdfAlts": [
          {
            "text": "At his eight, his mother died.",
            "note": ""
          }
        ],
        "explanationBn": "'When he was eight years old' বয়সের তথ্য দেয়। Complex to Simple Rule 12 অনুসারে 'When he was ... years old' তুলে দিয়ে 'At the age of eight' করা হয়েছে এবং অর্থ বজায় রেখে 'he lost his mother' লেখা হয়েছে (PDF বিকল্পে 'At his eight, his mother died.'-ও আছে)।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S7",
    "code": "S-07",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "While + Subject + was + V-ing → While + V-ing",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 12 (চলমান কাজ)",
    "pdfPage": "পৃষ্ঠা ৪",
    "formula": "While + subject + be + V-ing, clause → While + V-ing, subject + clause",
    "summaryBn": "চলমান কাজ বোঝাতে 'While + subject + was + V-ing' থাকলে subject ও was তুলে দিয়ে 'While + V-ing' (বা 'At the time of + V-ing') করতে হয়।",
    "whyChangedBn": "প্রথম অংশে subject 'Ruplal' ও 'was' থাকায় এটি একটি subordinate clause ছিল। Simple করতে finite অংশটি তুলে দিয়ে 'while sleeping' phrase করা হয়েছে এবং 'Ruplal'-কে মূল clause-এ subject হিসেবে নেওয়া হয়েছে।",
    "trapNoteBn": "প্রথম clause-এর noun subject-কে (Ruplal) অবশ্যই দ্বিতীয় clause-এর pronoun (he)-এর জায়গায় বসাতে হবে, নইলে বাক্যে স্পষ্ট subject থাকবে না।",
    "count": 1,
    "examples": [
      {
        "id": "rS2_22",
        "orderInRule": 1,
        "sourceSection": "rS2",
        "sourceNo": 22,
        "ref": "40 (j) Sylhet-2016",
        "shortAnswer": "while sleeping",
        "questionText": "That night, while Ruplal was sleeping, he heard a noise.",
        "answerText": "That night, while sleeping, Ruplal heard a noise.",
        "questionTokens": [
          {
            "t": "text",
            "v": "That night, "
          },
          {
            "t": "mk",
            "w": "while Ruplal was sleeping",
            "pos": "while + be + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": ", he heard a noise."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "That night, "
          },
          {
            "t": "mk",
            "w": "while sleeping",
            "pos": "while + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": ", Ruplal heard a noise."
          }
        ],
        "questionBn": "সেই রাতে রূপলাল যখন ঘুমাচ্ছিল, তখন সে একটা আওয়াজ শুনতে পেল।",
        "answerBn": "সেই রাতে ঘুমের মধ্যে রূপলাল একটা আওয়াজ শুনতে পেল। =ঘুমানোর সময়",
        "pdfAlts": [
          {
            "text": "That night at the time of sleeping, Ruplal heard a noise.",
            "note": ""
          }
        ],
        "explanationBn": "'while Ruplal was sleeping' একটি চলমান সময়সূচক clause। Complex to Simple Rule 12-এর চলমান কাজের ভাব অনুযায়ী 'Ruplal was' তুলে দিয়ে 'while sleeping' রাখা হয়েছে এবং noun subject 'Ruplal'-কে মূল clause-এ 'he'-এর স্থানে বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S8",
    "code": "S-08",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "Because (কারণ) → Because of + Possessive + V-ing",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 2",
    "pdfPage": "পৃষ্ঠা ২",
    "formula": "Because + subject + V … → Because of + possessive + V-ing …",
    "summaryBn": "কারণবাচক 'because' যুক্ত clause-কে Simple করতে 'because'-এর স্থানে 'because of', subject-এর possessive form এবং verb-এর সাথে ing বসাতে হয়।",
    "whyChangedBn": "'Because' যুক্ত অংশটি একটি পূর্ণাঙ্গ subordinate clause হিসেবে কারণ দেখাচ্ছিল। এক finite verb-এর Simple বাক্যে রূপান্তর করতে সেটিকে 'because of + possessive + gerund' phrase করা হয়েছে।",
    "trapNoteBn": "Gerund-এর আগে অবশ্যই subject-এর possessive form (যেমন: you → your, he → his) বসাতে হবে।",
    "count": 1,
    "examples": [
      {
        "id": "rS2_4",
        "orderInRule": 1,
        "sourceSection": "rS2",
        "sourceNo": 4,
        "ref": "7 (e) Barishal-2026",
        "shortAnswer": "because of your solving",
        "questionText": "Self-study makes you more confident because you solve problems of your own.",
        "answerText": "Self-study makes you more confident because of your solving problems of your own.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Self-study makes you more confident "
          },
          {
            "t": "mk",
            "w": "because you solve",
            "pos": "because + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " problems of your own."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Self-study makes you more confident "
          },
          {
            "t": "mk",
            "w": "because of your solving",
            "pos": "because of + poss + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " problems of your own."
          }
        ],
        "questionBn": "স্ব-অধ্যয়ন আপনাকে আরও আত্মবিশ্বাসী করে তোলে কারণ আপনি নিজের সমস্যার সমাধান করেন।",
        "answerBn": "আপনার নিজের সমস্যাগুলি সমাধান করার কারণে স্ব-অধ্যয়ন আপনাকে আরও আত্মবিশ্বাসী করে তোলে।",
        "pdfAlts": [
          {
            "text": "Self-study makes you more confident through solving problems of your own.",
            "note": ""
          }
        ],
        "explanationBn": "'because you solve problems of your own' অংশটি আত্মবিশ্বাসী হওয়ার সরাসরি কারণ। Complex to Simple Rule 2 অনুযায়ী 'because' বদলে 'because of', 'you'-এর possessive 'your' এবং 'solve'-এর gerund 'solving' বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S9",
    "code": "S-09",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "As (অনুযায়ী/ধরন) → According to + Possessive + Gerund",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 20",
    "pdfPage": "পৃষ্ঠা ৫",
    "formula": "Clause + as + subject + V → Clause + according to + possessive + V-ing/noun",
    "summaryBn": "'As' যখন 'যেমন/অনুযায়ী' অর্থ প্রকাশ করে, তখন Simple করতে 'as'-এর পরিবর্তে 'according to + possessive + gerund/noun' বসাতে হয়।",
    "whyChangedBn": "এখানে 'as he thinks' কারণ নয়, বরং কাজের ধরন/ভিত্তি ('সে যেমন ভাবে সে অনুযায়ী') বোঝাচ্ছে। তাই 'because of' বা 'By' না হয়ে PDF Rule 20 অনুযায়ী 'according to his thinking' হয়েছে।",
    "trapNoteBn": "অর্থ যাচাই না করে সব 'as'-কে 'V-ing' বা 'because of' করলে ভুল হবে; 'অনুযায়ী' অর্থে অবশ্যই 'according to' বসবে।",
    "count": 1,
    "examples": [
      {
        "id": "rS2_3",
        "orderInRule": 1,
        "sourceSection": "rS2",
        "sourceNo": 3,
        "ref": "5 (b) Chattogram-2026",
        "shortAnswer": "according to his thinking",
        "questionText": "He speaks as he thinks.",
        "answerText": "He speaks according to his thinking.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He speaks "
          },
          {
            "t": "mk",
            "w": "as he thinks",
            "pos": "as + clause (ধরন)",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He speaks "
          },
          {
            "t": "mk",
            "w": "according to his thinking",
            "pos": "according to + poss + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "তিনি যেমন ভাবেন তেমন কথা বলেন।",
        "answerBn": "সে তার ভাবনা অনুযায়ী কথা বলে।",
        "pdfAlts": [
          {
            "text": "He speaks according to his thought.",
            "note": ""
          }
        ],
        "explanationBn": "এখানে 'as he thinks' কারণ নয়, বরং কীভাবে কথা বলে তার ধরন ('যেমন ভাবে সে অনুযায়ী') বোঝাচ্ছে। তাই Complex to Simple Rule 20 অনুযায়ী 'as he thinks'-কে 'according to his thinking' (বিকল্পে 'his thought') করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S10",
    "code": "S-10",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "Until + Clause → Until + Possessive + Noun",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 16",
    "pdfPage": "পৃষ্ঠা ৫",
    "formula": "Clause + until + subject + had + V3 → Clause + until + subject's + noun",
    "summaryBn": "'Until' যুক্ত subordinate clause-কে Simple করতে subject-এর possessive form ও verb-এর noun/gerund form বসাতে হয়।",
    "whyChangedBn": "'until my friend had arrived' একটি সম্পূর্ণ subordinate clause ছিল। Simple করতে finite verb 'had arrived'-কে noun 'arrival' ও subject-কে possessive 'my friend's' করা হয়েছে।",
    "trapNoteBn": "সময়সূচক conjunction 'until'-কে বদলাতে হয় না; শুধু পরের clause-এর finite verb-টিকে noun বা V-ing-এ নামিয়ে আনতে হয়।",
    "count": 1,
    "examples": [
      {
        "id": "rS2_19",
        "orderInRule": 1,
        "sourceSection": "rS2",
        "sourceNo": 19,
        "ref": "35 (j) Mymensingh-2023",
        "shortAnswer": "until my friend's arrival",
        "questionText": "I waited there until my friend had arrived.",
        "answerText": "I waited there until my friend's arrival.",
        "questionTokens": [
          {
            "t": "text",
            "v": "I waited there "
          },
          {
            "t": "mk",
            "w": "until my friend had arrived",
            "pos": "until + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "I waited there "
          },
          {
            "t": "mk",
            "w": "until my friend's arrival",
            "pos": "until + poss + noun",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "আমার বন্ধু না আসা পর্যন্ত আমি সেখানে অপেক্ষা করলাম।",
        "answerBn": "আমি আমার বন্ধুর আগমন পর্যন্ত সেখানে অপেক্ষা করলাম।",
        "pdfAlts": [],
        "explanationBn": "'until my friend had arrived' সময়সীমার subordinate clause। Complex to Simple Rule 16 অনুযায়ী 'until' রেখে 'my friend'-কে possessive 'my friend's' এবং verb 'had arrived'-কে noun 'arrival' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S11",
    "code": "S-11",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "Relative Pronoun + মূল Verb → Present Participle (V-ing)",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 8",
    "pdfPage": "পৃষ্ঠা ৩",
    "formula": "Noun + who/which/that + V(s/es) … → Noun + V-ing …",
    "summaryBn": "Relative pronoun-এর ঠিক পরেই মূল verb থাকলে relative pronoun তুলে দিয়ে সেই verb-এর base form-এর সাথে ing যোগ করতে হয়।",
    "whyChangedBn": "মূল বাক্যে 'who + verb' একটি adjective/relative clause তৈরি করছিল। Simple করতে একটিই finite verb রাখতে relative pronoun বাদ দিয়ে verb-টিকে Present Participle (V-ing) করা হয়েছে।",
    "trapNoteBn": "Verb-এর সাথে থাকা s/es বাদ দিয়ে মূল রূপে ing যোগ করবে (copies → copying, knows → knowing); এবং প্রয়োজনের অতিরিক্ত কমা তুলে দেবে।",
    "count": 2,
    "examples": [
      {
        "id": "rS3_1",
        "orderInRule": 1,
        "sourceSection": "rS3",
        "sourceNo": 1,
        "ref": "2 (c) Rajshahi-2026",
        "shortAnswer": "copying",
        "questionText": "A student who copies in the exam only deceives himself.",
        "answerText": "A student copying in the exam only deceives himself.",
        "questionTokens": [
          {
            "t": "text",
            "v": "A student "
          },
          {
            "t": "mk",
            "w": "who copies",
            "pos": "who + verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " in the exam only deceives himself."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "A student "
          },
          {
            "t": "mk",
            "w": "copying",
            "pos": "V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " in the exam only deceives himself."
          }
        ],
        "questionBn": "যে শিক্ষার্থী পরীক্ষায় নকল করে সে নিজেকে প্রতারিত করে।",
        "answerBn": "একজন শিক্ষার্থী পরীক্ষায় নকল করে নিজেকে প্রতারিত করে। =অনুলিপি করা",
        "pdfAlts": [],
        "explanationBn": "'who copies in the exam' অংশে relative pronoun 'who'-এর ঠিক পরে মূল verb 'copies' আছে। Complex to Simple Rule 8 অনুযায়ী 'who' বাদ দিয়ে 'copies'-এর base form-এ ing যোগ করে 'copying' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS3_3",
        "orderInRule": 2,
        "sourceSection": "rS3",
        "sourceNo": 3,
        "ref": "17 (c) Dinajpur-2025",
        "shortAnswer": "knowing",
        "questionText": "The man who knows English well, can go abroad.",
        "answerText": "The man knowing English well can go abroad.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The man "
          },
          {
            "t": "mk",
            "w": "who knows",
            "pos": "who + verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " English well, can go abroad."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The man "
          },
          {
            "t": "mk",
            "w": "knowing",
            "pos": "V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " English well can go abroad."
          }
        ],
        "questionBn": "যে মানুষ ভালো ইংরেজি জানে, সে বিদেশে যেতে পারে।",
        "answerBn": "ভালো ইংরেজি জানা লোকটি বিদেশে যেতে পারে।",
        "pdfAlts": [],
        "explanationBn": "'who knows English well' অংশে 'who'-এর পর মূল verb 'knows' আছে। Complex to Simple Rule 8 অনুসারে 'who' তুলে দিয়ে 'knowing' করা হয়েছে এবং অপ্রয়োজনীয় কমাটি বাদ দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S12",
    "code": "S-12",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "Relative Pronoun + Auxiliary + V-ing → V-ing",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 9",
    "pdfPage": "পৃষ্ঠা ৩",
    "formula": "Noun + who/which + am/is/are/was/were + V-ing → Noun + V-ing",
    "summaryBn": "Relative pronoun-এর পরে continuous tense-এর auxiliary verb ও V-ing থাকলে relative pronoun এবং auxiliary দুটোই বাদ দিতে হয়।",
    "whyChangedBn": "'which was coming' অংশে 'which was' থাকার কারণে অতিরিক্ত একটি finite verb তৈরি হয়েছিল। Simple করতে শুধু 'which was' বাদ দিয়ে participle 'coming' রাখা হয়েছে।",
    "trapNoteBn": "এখানে verb আগে থেকেই V-ing রূপে আছে, তাই নতুন করে কোনো পরিবর্তন করতে হয় না—শুধু relative pronoun ও be verb বাদ দিলেই হবে।",
    "count": 1,
    "examples": [
      {
        "id": "rS3_7",
        "orderInRule": 1,
        "sourceSection": "rS3",
        "sourceNo": 7,
        "ref": "37 (c) Rajshahi-2016",
        "shortAnswer": "coming",
        "questionText": "Suddenly they saw a bear which was coming towards them.",
        "answerText": "Suddenly they saw a bear coming towards them.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Suddenly they saw a bear "
          },
          {
            "t": "mk",
            "w": "which was coming",
            "pos": "which + aux + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " towards them."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Suddenly they saw a bear "
          },
          {
            "t": "mk",
            "w": "coming",
            "pos": "V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " towards them."
          }
        ],
        "questionBn": "হঠাৎ তারা দেখতে পেল একটি ভালুক তাদের দিকে এগিয়ে আসছে।",
        "answerBn": "হঠাৎ তারা দেখতে পেল একটি ভালুক তাদের দিকে এগিয়ে আসছে।",
        "pdfAlts": [],
        "explanationBn": "'which was coming towards them' অংশে relative pronoun 'which' ও auxiliary 'was'-এর পর আগেই V-ing ('coming') রয়েছে। Complex to Simple Rule 9 অনুযায়ী 'which was' বাদ দিয়ে শুধু 'coming' রাখা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S13",
    "code": "S-13",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "Verb + that + Subject + be + V-ing → Object + V-ing",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 15 (চলমান কাজের রূপ)",
    "pdfPage": "পৃষ্ঠা ৪",
    "formula": "Subject + see/hear + that + pronoun + be + V-ing → Subject + see/hear + object + V-ing",
    "summaryBn": "'that + subject + was/is + V-ing' যুক্ত noun clause-কে Simple করতে 'that' ও be verb তুলে দিয়ে subject-টিকে object form-এ বসাতে হয়।",
    "whyChangedBn": "এখানে 'that he was going to market' ছিল 'saw' verb-এর object clause (Complex)। Simple করতে 'that' ও 'was' বাদ দিয়ে 'he'-কে object 'him' ও 'going'-কে participle হিসেবে রাখা হয়েছে।",
    "trapNoteBn": "'he' এখানে object হয়ে যাওয়ায় অবশ্যই objective pronoun 'him' বসাতে হবে; 'he' রাখলে ভুল হবে।",
    "count": 1,
    "examples": [
      {
        "id": "rS3_6",
        "orderInRule": 1,
        "sourceSection": "rS3",
        "sourceNo": 6,
        "ref": "35 (e) Mymensingh-2023",
        "shortAnswer": "him going",
        "questionText": "I saw that he was going to market.",
        "answerText": "I saw him going to market.",
        "questionTokens": [
          {
            "t": "text",
            "v": "I saw "
          },
          {
            "t": "mk",
            "w": "that he was going",
            "pos": "that + sub + be + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " to market."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "I saw "
          },
          {
            "t": "mk",
            "w": "him going",
            "pos": "obj + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " to market."
          }
        ],
        "questionBn": "দেখলাম সে বাজারে যাচ্ছে।",
        "answerBn": "তাকে বাজারে যেতে দেখেছি। =সে যাচ্ছে",
        "pdfAlts": [],
        "explanationBn": "'that he was going to market' হলো 'saw'-এর object clause। Complex to Simple Rule 15-এর ধাঁচে 'that' ও 'was' তুলে দিয়ে subject 'he'-কে object 'him' এবং 'going'-কে participle হিসেবে রেখে Simple করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S14",
    "code": "S-14",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "Relative Pronoun + Subject + Verb (Object Clause) → Past Participle (V3)",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 22 (*অংশ) ও Rule 10",
    "pdfPage": "পৃষ্ঠা ৩ ও ৫",
    "formula": "Noun + that/which + subject + V2 + phrase → Noun + V3 + phrase",
    "summaryBn": "Relative pronoun-টি object হিসেবে থাকলে এবং clause-এর subject অপ্রয়োজনীয় হলে relative pronoun ও subject বাদ দিয়ে verb-টির Past Participle (V3) বসাতে হয়।",
    "whyChangedBn": "'that he learnt from this institution' অংশটি অতিরিক্ত একটি finite clause ছিল। Simple করতে 'that he' বাদ দিয়ে 'learnt' শব্দটিকে Past Participle modifier হিসেবে রাখা হয়েছে।",
    "trapNoteBn": "'that he' বাদ দিলে মূল বাক্যের অর্থ অক্ষুণ্ণ থাকে এবং শেষে একটিই finite verb ('played') বজায় থাকে।",
    "count": 1,
    "examples": [
      {
        "id": "rS3_9",
        "orderInRule": 1,
        "sourceSection": "rS3",
        "sourceNo": 9,
        "ref": "42 (h) Dinajpur-2016",
        "shortAnswer": "learnt",
        "questionText": "The education that he learnt from this institution played better role in his life.",
        "answerText": "The education learnt from this institution played a better role in his life.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The education "
          },
          {
            "t": "mk",
            "w": "that he learnt",
            "pos": "that + sub + V2",
            "ans": false
          },
          {
            "t": "text",
            "v": " from this institution played better role in his life."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The education "
          },
          {
            "t": "mk",
            "w": "learnt",
            "pos": "V3 (Past Participle)",
            "ans": true
          },
          {
            "t": "text",
            "v": " from this institution played a better role in his life."
          }
        ],
        "questionBn": "এই প্রতিষ্ঠান থেকে তিনি যে শিক্ষা গ্রহণ করেছিলেন তা তাঁর জীবনে আরও ভাল ভূমিকা রেখেছে।",
        "answerBn": "এই প্রতিষ্ঠান থেকে শেখা শিক্ষা তার জীবনে আরও ভালো ভূমিকা রেখেছে। =শিখেছি",
        "pdfAlts": [],
        "explanationBn": "'that he learnt from this institution' অংশে relative pronoun 'that' object হিসেবে বসেছে। Complex to Simple Rule 22 (*অংশ) ও Rule 10 অনুযায়ী 'that he' তুলে দিয়ে Past Participle 'learnt' রাখা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S15",
    "code": "S-15",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "Those who are + Noun → সরাসরি Noun",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 11 (Noun সম্প্রসারণ)",
    "pdfPage": "পৃষ্ঠা ৪",
    "formula": "Those who are + noun, verb … → Noun, verb …",
    "summaryBn": "'Those who are + noun' দিয়ে একটি শ্রেণিকে বোঝালে Simple করতে 'Those who are' পুরোপুরি বাদ দিয়ে সরাসরি noun phrase-টিকে subject বানাতে হয়।",
    "whyChangedBn": "'Those who are' কেবল 'war mongers'-কে relative clause দিয়ে দীর্ঘ করেছে। Simple বাক্যে একটাই finite verb ('make') রাখতে অপ্রয়োজনীয় 'Those who are' তুলে দেওয়া হয়েছে।",
    "trapNoteBn": "প্রশ্নটি plural ('Those who are war mongers'), তাই মূল verb-টিও plural ('make') অপরিবর্তিত থাকবে।",
    "count": 1,
    "examples": [
      {
        "id": "rS3_2",
        "orderInRule": 1,
        "sourceSection": "rS3",
        "sourceNo": 2,
        "ref": "14 (e) Chattogram-2025",
        "shortAnswer": "War mongers",
        "questionText": "Those who are war mongers make the trouble for all.",
        "answerText": "War mongers make the trouble for all.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Those who are war mongers",
            "pos": "Relative clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " make the trouble for all."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "War mongers",
            "pos": "Noun phrase",
            "ans": true
          },
          {
            "t": "text",
            "v": " make the trouble for all."
          }
        ],
        "questionBn": "যারা যুদ্ধবাজ তারা সবার জন্য কষ্ট করে।",
        "answerBn": "যুদ্ধবাজরা সকলের জন্য সমস্যা তৈরি করে।",
        "pdfAlts": [
          {
            "text": "The war mongers make trouble for all.",
            "note": ""
          }
        ],
        "explanationBn": "'Those who are war mongers' অংশে 'Those who are' কেবল 'war mongers' noun phrase-টিকে clause বানিয়েছে। Complex to Simple Rule 11-এর noun-সংক্ষেপণ নীতিতে 'Those who are' বাদ দিয়ে সরাসরি 'War mongers' দিয়ে বাক্য শুরু করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S16",
    "code": "S-16",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "It is + Noun + which/that (Cleft বাক্য) → মূল Subject",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 15-এর বিপরীত",
    "pdfPage": "পৃষ্ঠা ৯",
    "formula": "It is + X + which/who/that + verb … → X + verb …",
    "summaryBn": "জোর দেওয়ার জন্য ব্যবহৃত cleft কাঠামো 'It is ... which/that/who' তুলে দিয়ে সরাসরি আসল subject দিয়ে বাক্য শুরু করতে হয়।",
    "whyChangedBn": "মূল বাক্যে 'It is' এবং 'which' শুধু 'Dhaka city'-র ওপর জোর দেওয়ার জন্য দুটি clause বানিয়েছিল। Simple করতে cleft অংশটি বাদ দিয়ে একটিমাত্র finite verb-এ ('has not yet suffered') আনা হয়েছে।",
    "trapNoteBn": "কোনো অর্থগত শব্দ বাদ যাবে না—শুধু কাঠামোগত 'It is' ও 'which' উঠে যাবে।",
    "count": 1,
    "examples": [
      {
        "id": "rS3_8",
        "orderInRule": 1,
        "sourceSection": "rS3",
        "sourceNo": 8,
        "ref": "41 (d) Barishal-2016",
        "shortAnswer": "Dhaka city",
        "questionText": "It is Dhaka city which has not yet suffered any severe earthquake.",
        "answerText": "Dhaka city has not yet suffered any severe earthquake.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "It is Dhaka city which",
            "pos": "Cleft (It is…which)",
            "ans": false
          },
          {
            "t": "text",
            "v": " has not yet suffered any severe earthquake."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Dhaka city",
            "pos": "Subject",
            "ans": true
          },
          {
            "t": "text",
            "v": " has not yet suffered any severe earthquake."
          }
        ],
        "questionBn": "এটি সেই ঢাকা শহর যেখানে এখনো কোনো ভয়াবহ ভূমিকম্প হয়নি।",
        "answerBn": "ঢাকা শহরে এখনো কোনো ভয়াবহ ভূমিকম্প হয়নি।",
        "pdfAlts": [],
        "explanationBn": "'It is Dhaka city which...' হলো জোর দেওয়ার cleft কাঠামো (Simple to Complex Rule 15-এর উল্টো)। তাই Simple করতে অতিরিক্ত 'It is' ও 'which' বাদ দিয়ে সরাসরি 'Dhaka city' দিয়ে বাক্য শুরু করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S17",
    "code": "S-17",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "What + Noun Phrase + is/was → Noun Phrase",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 13",
    "pdfPage": "পৃষ্ঠা ৪",
    "formula": "Subject + V + what + noun phrase + be → Subject + V + noun phrase",
    "summaryBn": "'what' যুক্ত noun clause-এর শেষে be verb থাকলে 'what' ও শেষের be verb বাদ দিয়ে শুধু noun phrase-টি বসাতে হয়।",
    "whyChangedBn": "এখানে 'what her name is' হলো 'know' verb-এর object clause (Complex)। Simple করতে subordinate কাঠামোটি ভেঙে সরাসরি object 'her name' বসানো হয়েছে।",
    "trapNoteBn": "'what' এবং শেষের 'is/was' দুটোই বাদ না দিলে বাক্যটি আর Simple হবে না।",
    "count": 1,
    "examples": [
      {
        "id": "rS3_5",
        "orderInRule": 1,
        "sourceSection": "rS3",
        "sourceNo": 5,
        "ref": "27 (e) Dhaka-2023",
        "shortAnswer": "her name",
        "questionText": "I know what her name is.",
        "answerText": "I know her name.",
        "questionTokens": [
          {
            "t": "text",
            "v": "I know "
          },
          {
            "t": "mk",
            "w": "what her name is",
            "pos": "what-clause",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "I know "
          },
          {
            "t": "mk",
            "w": "her name",
            "pos": "Noun phrase",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "আমি জানি তার নাম কি.",
        "answerBn": "আমি তার নাম জানি.",
        "pdfAlts": [],
        "explanationBn": "'what her name is' হলো 'what' দিয়ে গঠিত noun clause। Complex to Simple Rule 13 অনুযায়ী 'what' এবং শেষের be verb 'is' বাদ দিয়ে শুধু 'her name' object হিসেবে বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S18",
    "code": "S-18",
    "targetType": "simple",
    "directionLabel": "Complex → Simple",
    "title": "that + Subject + will be + Adj → for + Subject + to be + Adj",
    "pdfSection": "Complex to Simple",
    "pdfRule": "Rule 15 (Infinitive রূপান্তর)",
    "pdfPage": "পৃষ্ঠা ৪",
    "formula": "Subject + V + that + noun + will be + adj → Subject + V + for + noun + to be + adj",
    "summaryBn": "'hope that + noun + will be + adj' কাঠামোকে Simple করতে 'that' ও 'will' তুলে দিয়ে 'for + noun + to be' বসাতে হয়।",
    "whyChangedBn": "'that Bangladesh will be free' অংশটি একটি পূর্ণাঙ্গ subordinate noun clause ছিল। Simple করতে finite 'will be'-কে non-finite infinitive 'to be'-তে নামিয়ে আনা হয়েছে।",
    "trapNoteBn": "'hope' verb-এর পর ভিন্ন subject থাকায় 'for' ব্যবহার করা সবচেয়ে শুদ্ধ (PDF বিকল্পে 'hope Bangladesh to be'-ও দেখানো হয়েছে)।",
    "count": 1,
    "examples": [
      {
        "id": "rS3_4",
        "orderInRule": 1,
        "sourceSection": "rS3",
        "sourceNo": 4,
        "ref": "26 (g) Mymensingh-2024",
        "shortAnswer": "for Bangladesh to be",
        "questionText": "We hope that Bangladesh will be free from this evil.",
        "answerText": "We hope for Bangladesh to be free from this evil.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We hope "
          },
          {
            "t": "mk",
            "w": "that Bangladesh will be",
            "pos": "that-clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " free from this evil."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We hope "
          },
          {
            "t": "mk",
            "w": "for Bangladesh to be",
            "pos": "for + sub + to be",
            "ans": true
          },
          {
            "t": "text",
            "v": " free from this evil."
          }
        ],
        "questionBn": "আমরা আশা করি বাংলাদেশ এই অপশক্তি থেকে মুক্ত হবে।",
        "answerBn": "আমরা আশা করি বাংলাদেশ এই অপশক্তি থেকে মুক্ত হবে।",
        "pdfAlts": [
          {
            "text": "We hope Bangladesh to be free from this evil.",
            "note": ""
          }
        ],
        "explanationBn": "'that Bangladesh will be free' অংশটি 'hope'-এর subordinate clause। Complex to Simple Rule 15-এর infinitive রূপান্তর অনুযায়ী 'that' ও 'will' তুলে দিয়ে 'for Bangladesh to be free' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S19",
    "code": "S-19",
    "targetType": "simple",
    "directionLabel": "Compound → Simple",
    "title": "and (একই Subject, পরপর মূল কাজ) → Present Participle (V-ing)",
    "pdfSection": "Compound to Simple",
    "pdfRule": "Rule 1",
    "pdfPage": "পৃষ্ঠা ৫",
    "formula": "Subject + V1 … and + V2 … → V1-ing …, subject + V2 …",
    "summaryBn": "একই subject-এর দুটি পরপর মূল কাজ 'and' দিয়ে যুক্ত থাকলে প্রথম verb-এর সাথে ing যোগ করে 'and' তুলে দিতে হয়।",
    "whyChangedBn": "মূল Compound বাক্যে 'and'-এর দুই পাশে দুটি সমান finite clause ছিল। একটিমাত্র finite verb রেখে Simple করতে প্রথম কাজটিকে Present Participle (V-ing) করা হয়েছে।",
    "trapNoteBn": "প্রথম verb-টির base form-এ ing যোগ করবে (took → taking, fought → fighting, lay → lying) এবং প্রথম clause-এ থাকা noun subject-কে দ্বিতীয় clause-এ নিয়ে যাবে।",
    "count": 6,
    "examples": [
      {
        "id": "rS4_2",
        "orderInRule": 1,
        "sourceSection": "rS4",
        "sourceNo": 2,
        "ref": "3 (e) Jashore-2026",
        "shortAnswer": "Playing",
        "questionText": "Little boys and girls play in the rain and enjoy themselves.",
        "answerText": "Playing in the rain, little boys and girls enjoy themselves.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Little boys and girls "
          },
          {
            "t": "mk",
            "w": "play in the rain and",
            "pos": "V1 … and",
            "ans": false
          },
          {
            "t": "text",
            "v": " enjoy themselves."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Playing in the rain,",
            "pos": "V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " little boys and girls enjoy themselves."
          }
        ],
        "questionBn": "ছোট ছোট ছেলে-মেয়েরা বৃষ্টির মধ্যে খেলা করে নিজেদের উপভোগ করে।",
        "answerBn": "বৃষ্টিতে খেলতে খেলতে ছোট ছোট ছেলে-মেয়েরা আনন্দ পায়। =বাজানো",
        "pdfAlts": [],
        "explanationBn": "ছেলেমেয়েরা একই সাথে বৃষ্টিতে খেলে ও আনন্দ করে—একই subject-এর দুটি মূল কাজ 'and' দিয়ে যুক্ত। Compound to Simple Rule 1 অনুযায়ী প্রথম verb 'play'-কে 'Playing' করে 'and' বাদ দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS4_6",
        "orderInRule": 2,
        "sourceSection": "rS4",
        "sourceNo": 6,
        "ref": "10 (c) Dhaka-2025",
        "shortAnswer": "Collecting",
        "questionText": "Bees collect nectar from the flowers and make honey.",
        "answerText": "Collecting nectar from the flowers, bees make honey.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Bees "
          },
          {
            "t": "mk",
            "w": "collect nectar from the flowers and",
            "pos": "V1 … and",
            "ans": false
          },
          {
            "t": "text",
            "v": " make honey."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Collecting nectar from the flowers,",
            "pos": "V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " bees make honey."
          }
        ],
        "questionBn": "মৌমাছিরা ফুল থেকে অমৃত সংগ্রহ করে এবং মধু তৈরি করে।",
        "answerBn": "ফুল থেকে অমৃত সংগ্রহ করে মৌমাছিরা মধু তৈরি করে।",
        "pdfAlts": [],
        "explanationBn": "মৌমাছি ফুল থেকে মধু সংগ্রহ করে এবং তা তৈরি করে—দুটি কাজই 'bees'-এর। Compound to Simple Rule 1 অনুযায়ী প্রথম verb 'collect'-কে 'Collecting' করে 'and' বাদ দিয়ে 'bees'-কে মূল clause-এ রাখা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS4_7",
        "orderInRule": 3,
        "sourceSection": "rS4",
        "sourceNo": 7,
        "ref": "13 (i) Cumilla-2025",
        "shortAnswer": "Taking part",
        "questionText": "They took part in the rescue mission and worked very skillfully as the trained workers.",
        "answerText": "Taking part in the rescue mission, they worked very skillfully as the trained workers.",
        "questionTokens": [
          {
            "t": "text",
            "v": "They "
          },
          {
            "t": "mk",
            "w": "took part in the rescue mission and",
            "pos": "V2 … and",
            "ans": false
          },
          {
            "t": "text",
            "v": " worked very skillfully as the trained workers."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Taking part in the rescue mission,",
            "pos": "V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " they worked very skillfully as the trained workers."
          }
        ],
        "questionBn": "তারা উদ্ধার অভিযানে অংশ নেয় এবং প্রশিক্ষিত শ্রমিক হিসেবে অত্যন্ত দক্ষতার সাথে কাজ করে।",
        "answerBn": "উদ্ধার অভিযানে অংশ নিয়ে তারা প্রশিক্ষিত শ্রমিক হিসেবে অত্যন্ত দক্ষতার সাথে কাজ করেছে।",
        "pdfAlts": [],
        "explanationBn": "উদ্ধার অভিযানে অংশ নিয়ে দক্ষতার সাথে কাজ করার দুটি কাজ একই subject 'They'-এর। Compound to Simple Rule 1 অনুসারে 'took'-কে base form-এ নিয়ে 'Taking part...' করা হয়েছে এবং 'and' তুলে দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS4_10",
        "orderInRule": 4,
        "sourceSection": "rS4",
        "sourceNo": 10,
        "ref": "30 (g) Cumilla-2023",
        "shortAnswer": "Fighting",
        "questionText": "They fought very bravely and snatch the red sun of independence.",
        "answerText": "Fighting very bravely, they snatched the red sun of independence.",
        "questionTokens": [
          {
            "t": "text",
            "v": "They "
          },
          {
            "t": "mk",
            "w": "fought very bravely and",
            "pos": "V2 … and",
            "ans": false
          },
          {
            "t": "text",
            "v": " snatch the red sun of independence."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Fighting very bravely,",
            "pos": "V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " they snatched the red sun of independence."
          }
        ],
        "questionBn": "তারা অত্যন্ত সাহসিকতার সাথে যুদ্ধ করে স্বাধীনতার লাল সূর্য ছিনিয়ে আনে।",
        "answerBn": "অত্যন্ত সাহসিকতার সাথে যুদ্ধ করে তারা ছিনিয়ে আনে স্বাধীনতার লাল সূর্য। =মারামারি",
        "pdfAlts": [],
        "explanationBn": "সাহসের সাথে লড়াই করে স্বাধীনতা ছিনিয়ে নেওয়ার দুটি ধারাবাহিক কাজ একই subject 'They'-এর। Compound to Simple Rule 1 অনুযায়ী 'fought'-কে 'Fighting' করে 'and' বাদ দিয়ে অতীত কাল বজায় রেখে 'snatched' লেখা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS4_14",
        "orderInRule": 5,
        "sourceSection": "rS4",
        "sourceNo": 14,
        "ref": "37 (g) Rajshahi-2016",
        "shortAnswer": "Lying",
        "questionText": "He lay down on the ground and feigned death.",
        "answerText": "Lying down on the ground, he feigned death.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "lay down on the ground and",
            "pos": "V2 … and",
            "ans": false
          },
          {
            "t": "text",
            "v": " feigned death."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Lying down on the ground,",
            "pos": "V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " he feigned death."
          }
        ],
        "questionBn": "সে মাটিতে শুয়ে মৃত্যুর ছলনা করল।",
        "answerBn": "মাটিতে শুয়ে তিনি মৃত্যুর ভান করেন। =মিথ্যা কথা",
        "pdfAlts": [],
        "explanationBn": "মাটিতে শুয়ে পড়ে মৃত্যুর ভান করার কাজ দুটিই 'he'-এর। Compound to Simple Rule 1 অনুসারে past verb 'lay'-কে base form 'lie'-এর V-ing রূপে 'Lying' করে 'and' তুলে দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS4_16",
        "orderInRule": 6,
        "sourceSection": "rS4",
        "sourceNo": 16,
        "ref": "40 (f) Sylhet-2016",
        "shortAnswer": "collecting",
        "questionText": "So he collected his things and went to live by himself.",
        "answerText": "So collecting his things, he went to live by himself.",
        "questionTokens": [
          {
            "t": "text",
            "v": "So he "
          },
          {
            "t": "mk",
            "w": "collected his things and",
            "pos": "V2 … and",
            "ans": false
          },
          {
            "t": "text",
            "v": " went to live by himself."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "So "
          },
          {
            "t": "mk",
            "w": "collecting his things,",
            "pos": "V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " he went to live by himself."
          }
        ],
        "questionBn": "তাই সে তার জিনিসপত্র সংগ্রহ করে নিজে থেকে চলে গেল।",
        "answerBn": "তাই তার জিনিসপত্র সংগ্রহ করে সে একাই চলে গেল।",
        "pdfAlts": [],
        "explanationBn": "শুরুতে থাকা 'So' সংযোগটি রেখে একই subject 'he'-এর দুটি কাজ ('collected' ও 'went')-কে Compound to Simple Rule 1 অনুযায়ী 'collecting his things' Present Participle করা হয়েছে এবং 'and' বাদ দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S20",
    "code": "S-20",
    "targetType": "simple",
    "directionLabel": "Compound → Simple",
    "title": "and (একই Subject, be / have verb) → Being / Having",
    "pdfSection": "Compound to Simple",
    "pdfRule": "Rule 1 ও Rule 3 (Being / Having রূপ)",
    "pdfPage": "পৃষ্ঠা ৫–৬",
    "formula": "Subject + be/have … and + clause → Being/Having …, subject + clause",
    "summaryBn": "একই subject-এর প্রথম clause-এ am/is/are/was/were থাকলে 'Being' এবং have/has/had থাকলে 'Having' করে 'and' বাদ দিতে হয়।",
    "whyChangedBn": "কারণ বা অবস্থা বোঝানো প্রথম coordinate clause-টিকে একটি non-finite participle phrase (Being/Having) করে একটিমাত্র finite verb রাখা হয়েছে।",
    "trapNoteBn": "মূল PDF-এ 'He is ill and he cannot move'-এর বিকল্প হিসেবে 'Because of his being ill' (Rule 3) এবং 'He has much money...'-এর বিকল্প হিসেবে 'to buy' দেখানো হয়েছে।",
    "count": 3,
    "examples": [
      {
        "id": "rS4_8",
        "orderInRule": 1,
        "sourceSection": "rS4",
        "sourceNo": 8,
        "ref": "23 (d) Chattogram-2024; Barishal-2019",
        "shortAnswer": "Having",
        "questionText": "A man has an internet connection and gets a link soon.",
        "answerText": "Having an internet connection, a man gets a link soon.",
        "questionTokens": [
          {
            "t": "text",
            "v": "A man "
          },
          {
            "t": "mk",
            "w": "has an internet connection and",
            "pos": "have + and",
            "ans": false
          },
          {
            "t": "text",
            "v": " gets a link soon."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Having an internet connection,",
            "pos": "Having",
            "ans": true
          },
          {
            "t": "text",
            "v": " a man gets a link soon."
          }
        ],
        "questionBn": "একজন ব্যক্তির ইন্টারনেট সংযোগ আছে এবং শীঘ্রই একটি লিঙ্ক পায়।",
        "answerBn": "একটি ইন্টারনেট সংযোগ থাকার ফলে একজন মানুষ শীঘ্রই একটি লিঙ্ক পায়।",
        "pdfAlts": [
          {
            "text": "A man having an internet connection gets a link soon.",
            "note": ""
          }
        ],
        "explanationBn": "প্রথম clause-এ 'has' (have verb) থাকায় এবং উভয় অংশের subject 'a man' হওয়ায় Compound to Simple Rule 1-এর have রূপ অনুযায়ী 'has'-কে 'Having' করে 'and' তুলে দিয়ে Simple করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS4_12",
        "orderInRule": 2,
        "sourceSection": "rS4",
        "sourceNo": 12,
        "ref": "32 (i) Sylhet-2023",
        "shortAnswer": "Being",
        "questionText": "He is ill and he cannot move.",
        "answerText": "Being ill, he cannot move.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "is ill and",
            "pos": "be + and",
            "ans": false
          },
          {
            "t": "text",
            "v": " he cannot move."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Being ill,",
            "pos": "Being",
            "ans": true
          },
          {
            "t": "text",
            "v": " he cannot move."
          }
        ],
        "questionBn": "তিনি অসুস্থ এবং তিনি নড়াচড়া করতে পারেন না।",
        "answerBn": "অসুস্থ থাকায় নড়াচড়া করতে পারছেন না। =হচ্ছে",
        "pdfAlts": [
          {
            "text": "Because of his being ill, he cannot move.",
            "note": "মূল PDF-এ শেষে ফুলস্টপের বদলে কমা আছে"
          }
        ],
        "explanationBn": "প্রথম clause-এ 'is' (be verb) থাকায় এবং উভয় অংশের subject একই ('he') হওয়ায় 'is'-কে 'Being' করে 'and' বাদ দেওয়া হয়েছে। (কারণের ওপর বেশি জোর দিতে PDF উত্তরপত্রে Rule 3 অনুযায়ী 'Because of his being ill'-ও দেওয়া আছে।)",
        "reclassifiedNote": ""
      },
      {
        "id": "rS4_13",
        "orderInRule": 3,
        "sourceSection": "rS4",
        "sourceNo": 13,
        "ref": "33 (i) Barishal-2023",
        "shortAnswer": "Having",
        "questionText": "He has much money and he can buy a car.",
        "answerText": "Having much money, he can buy a car.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "has much money and",
            "pos": "have + and",
            "ans": false
          },
          {
            "t": "text",
            "v": " he can buy a car."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Having much money,",
            "pos": "Having",
            "ans": true
          },
          {
            "t": "text",
            "v": " he can buy a car."
          }
        ],
        "questionBn": "তার অনেক টাকা আছে এবং সে একটি গাড়ি কিনতে পারে।",
        "answerBn": "অনেক টাকা আছে, তিনি একটি গাড়ী কিনতে পারেন. =থাকা",
        "pdfAlts": [
          {
            "text": "He has much money to buy a car.",
            "note": ""
          }
        ],
        "explanationBn": "প্রথম clause-এ 'has' থাকায় এবং দুই অংশের subject একই ('he') হওয়ায় 'has'-কে 'Having' করে 'and' বাদ দেওয়া হয়েছে। (PDF-এ উদ্দেশ্যমূলক বিকল্প হিসেবে 'He has much money to buy a car.'-ও দেওয়া আছে।)",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S21",
    "code": "S-21",
    "targetType": "simple",
    "directionLabel": "Compound → Simple",
    "title": "and (উদ্দেশ্যমূলক কাজ) → to + V1",
    "pdfSection": "Compound to Simple",
    "pdfRule": "Rule 10",
    "pdfPage": "পৃষ্ঠা ৭",
    "formula": "Clause + and + V1 … → Clause + to + V1 …",
    "summaryBn": "'and'-এর পরের কাজটি যদি প্রথম কাজের উদ্দেশ্য বোঝায়, তবে 'and' তুলে দিয়ে সেখানে 'to' (বা 'in order to') বসাতে হয়।",
    "whyChangedBn": "এখানে 'save our students' কোনো আলাদা সমান কাজ নয়, বরং থামানোর উদ্দেশ্য। তাই Compound 'and' বাদ দিয়ে উদ্দেশ্যসূচক Infinitive 'to save' বসানো হয়েছে।",
    "trapNoteBn": "একই subject-এর দুটি সমান ঘটনা হলে V-ing হয়, কিন্তু উদ্দেশ্য বোঝালে অবশ্যই 'to + V1' বসাবে।",
    "count": 1,
    "examples": [
      {
        "id": "rS4_1",
        "orderInRule": 1,
        "sourceSection": "rS4",
        "sourceNo": 1,
        "ref": "2 (g) Rajshahi-2026",
        "shortAnswer": "to save",
        "questionText": "We all should come forward to stop it and save our students.",
        "answerText": "We all should come forward to stop it to save our students.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We all should come forward to stop it "
          },
          {
            "t": "mk",
            "w": "and save",
            "pos": "and + V1 (উদ্দেশ্য)",
            "ans": false
          },
          {
            "t": "text",
            "v": " our students."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We all should come forward to stop it "
          },
          {
            "t": "mk",
            "w": "to save",
            "pos": "to + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " our students."
          }
        ],
        "questionBn": "এটি বন্ধ করতে এবং আমাদের শিক্ষার্থীদের বাঁচাতে আমাদের সকলকে এগিয়ে আসতে হবে।",
        "answerBn": "আমাদের শিক্ষার্থীদের বাঁচাতে এটি বন্ধ করতে আমাদের সকলকে এগিয়ে আসতে হবে।",
        "pdfAlts": [
          {
            "text": "We all should come forword to stop it in order to save our students.",
            "note": "মূল PDF-এ বানান: 'forword' (সঠিক: 'forward'"
          }
        ],
        "explanationBn": "এখানে 'and save our students' অংশটি থামানোর উদ্দেশ্য বোঝাচ্ছে, আলাদা কোনো ঘটনা নয়। তাই Compound to Simple Rule 10 অনুযায়ী 'and' বাদ দিয়ে Infinitive 'to save' (PDF-এ 'in order to save') বসানো হয়েছে।",
        "reclassifiedNote": "মূল HTML-এ এটি 'rS4' মিশ্র রুলে ছিল; 'and'-টি উদ্দেশ্য বোঝায় বলে আলাদা নিয়মে আনা হয়েছে।"
      }
    ]
  },
  {
    "id": "S22",
    "code": "S-22",
    "targetType": "simple",
    "directionLabel": "Compound → Simple",
    "title": "সময়নির্দেশক Clause + and → in + সময় / ঋতু",
    "pdfSection": "Compound to Simple",
    "pdfRule": "Rule 8",
    "pdfPage": "পৃষ্ঠা ৬–৭",
    "formula": "It is + season + and then + clause → Clause + in + season",
    "summaryBn": "সময় বা ঋতু বোঝানো 'It is ... and then' অংশটি তুলে দিয়ে সময়টির আগে 'in' (বা 'on/at') বসিয়ে বাকি clause-টি রাখতে হয়।",
    "whyChangedBn": "প্রথম clause-টি কেবল সময় নির্দেশ করছে, তাই দুটি independent clause ভেঙে Simple করতে সময়টিকে Prepositional Phrase ('in the spring season') করা হয়েছে।",
    "trapNoteBn": "'and then' এবং 'It is' পুরোপুরি বাদ দিতে হবে; নইলে দুটি finite verb থেকে যাবে।",
    "count": 1,
    "examples": [
      {
        "id": "rS4_11",
        "orderInRule": 1,
        "sourceSection": "rS4",
        "sourceNo": 11,
        "ref": "31 (g) Chattogram-2023",
        "shortAnswer": "in the spring season",
        "questionText": "It is the spring season and then the cuckoo sings.",
        "answerText": "The cuckoo sings in the spring season.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "It is the spring season and then",
            "pos": "সময় clause + and",
            "ans": false
          },
          {
            "t": "text",
            "v": " the cuckoo sings."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The cuckoo sings "
          },
          {
            "t": "mk",
            "w": "in the spring season",
            "pos": "in + season",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "এটা বসন্ত ঋতু এবং তারপর কোকিল গান.",
        "answerBn": "বসন্ত ঋতুতে কোকিল গান গায়।",
        "pdfAlts": [
          {
            "text": "In the spring season, the cuckoo sings.",
            "note": ""
          }
        ],
        "explanationBn": "'It is the spring season and then' কেবল ঋতু/সময় নির্দেশ করছে। Compound to Simple Rule 8 অনুযায়ী 'It is' এবং 'and then' বাদ দিয়ে সময়টির আগে 'in' বসিয়ে 'The cuckoo sings in the spring season.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S23",
    "code": "S-23",
    "targetType": "simple",
    "directionLabel": "Compound → Simple",
    "title": "but (বৈপরীত্য) → In spite of + V-ing",
    "pdfSection": "Compound to Simple",
    "pdfRule": "Rule 6",
    "pdfPage": "পৃষ্ঠা ৬",
    "formula": "Subject + V1 … but + clause → In spite of + V1-ing …, subject + clause",
    "summaryBn": "'but' দিয়ে দুটি বিপরীত ভাব যুক্ত থাকলে বাক্যের শুরুতে 'In spite of' (বা 'Despite') বসিয়ে প্রথম verb-এর সাথে ing যোগ করে 'but' তুলে দিতে হয়।",
    "whyChangedBn": "'but' দুটি independent clause-কে বৈপরীত্যে যুক্ত করে Compound বানিয়েছিল। Simple করতে প্রথম অংশটিকে Prepositional Phrase ('In spite of + V-ing') করা হয়েছে।",
    "trapNoteBn": "প্রথম verb-টির base form-এ ing যোগ করবে (tried → trying, ate → eating) এবং একই subject হওয়ায় প্রথম clause-এর subject বাদ দিয়ে 'In spite of'-এর পরেই V-ing বসাবে।",
    "count": 3,
    "examples": [
      {
        "id": "rS4_3",
        "orderInRule": 1,
        "sourceSection": "rS4",
        "sourceNo": 3,
        "ref": "5 (e) Chattogram-2026",
        "shortAnswer": "In spite of trying",
        "questionText": "He tried very hard but he could not save the boy.",
        "answerText": "In spite of trying very hard, he could not save the boy.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "He tried very hard but",
            "pos": "Clause + but",
            "ans": false
          },
          {
            "t": "text",
            "v": " he could not save the boy."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "In spite of trying very hard,",
            "pos": "In spite of + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " he could not save the boy."
          }
        ],
        "questionBn": "সে অনেক চেষ্টা করেও ছেলেটিকে বাঁচাতে পারেনি।",
        "answerBn": "অনেক চেষ্টা করেও ছেলেটিকে বাঁচাতে পারেননি।",
        "pdfAlts": [],
        "explanationBn": "কঠোর চেষ্টা করেও ছেলেটিকে বাঁচাতে না পারার বৈপরীত্য 'but' দিয়ে যুক্ত। Compound to Simple Rule 6 অনুযায়ী শুরুতে 'In spite of' বসিয়ে 'tried'-কে 'trying' করা হয়েছে এবং 'but' ও প্রথম 'he' তুলে দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS4_4",
        "orderInRule": 2,
        "sourceSection": "rS4",
        "sourceNo": 4,
        "ref": "6 (d) Sylhet-2026",
        "shortAnswer": "In spite of knowing",
        "questionText": "Some people know the consequences of telling lies but they continue.",
        "answerText": "In spite of knowing the consequences of telling lies, some people continue.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Some people "
          },
          {
            "t": "mk",
            "w": "know the consequences of telling lies but",
            "pos": "Clause + but",
            "ans": false
          },
          {
            "t": "text",
            "v": " they continue."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "In spite of knowing the consequences of telling lies,",
            "pos": "In spite of + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " some people continue."
          }
        ],
        "questionBn": "কিছু লোক মিথ্যা বলার পরিণতি জানে কিন্তু তারা চালিয়ে যায়।",
        "answerBn": "মিথ্যা বলার পরিণাম জানা সত্ত্বেও কেউ কেউ চালিয়ে যায়।",
        "pdfAlts": [
          {
            "text": "Despite knowing the consequences of telling lies, some people continue it.",
            "note": ""
          }
        ],
        "explanationBn": "মিথ্যার পরিণতি জেনেও চালিয়ে যাওয়ার বৈপরীত্য এখানে 'but' দিয়ে প্রকাশ পেয়েছে। Compound to Simple Rule 6 অনুযায়ী 'In spite of knowing' (PDF বিকল্পে 'Despite knowing') করে 'but' বাদ দেওয়া হয়েছে এবং 'they'-এর বদলে noun subject 'some people' রাখা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rS4_9",
        "orderInRule": 3,
        "sourceSection": "rS4",
        "sourceNo": 9,
        "ref": "29 (i) Jashore-2023",
        "shortAnswer": "In spite of eating",
        "questionText": "She ate a balanced diet but she grew fat.",
        "answerText": "In spite of eating a balanced diet, she grew fat.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "She ate a balanced diet but",
            "pos": "Clause + but",
            "ans": false
          },
          {
            "t": "text",
            "v": " she grew fat."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "In spite of eating a balanced diet,",
            "pos": "In spite of + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " she grew fat."
          }
        ],
        "questionBn": "তিনি একটি সুষম খাদ্য খেয়েছিলেন কিন্তু তিনি মোটা হয়েছিলেন।",
        "answerBn": "সুষম খাবার খাওয়া সত্ত্বেও তিনি মোটা হয়ে যান।",
        "pdfAlts": [],
        "explanationBn": "সুষম খাদ্য খাওয়ার পরও মোটা হওয়ার বিপরীত ফল বোঝাতে 'but' ব্যবহৃত। Compound to Simple Rule 6 অনুযায়ী 'ate'-কে base form 'eat'-এর V-ing রূপে 'In spite of eating' করে 'but' তুলে দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S24",
    "code": "S-24",
    "targetType": "simple",
    "directionLabel": "Compound → Simple",
    "title": "Imperative + otherwise / or → Without + V-ing",
    "pdfSection": "Compound to Simple",
    "pdfRule": "Rule 5",
    "pdfPage": "পৃষ্ঠা ৬",
    "formula": "Be/V1 … otherwise/or + clause → Without + being/V-ing …, clause",
    "summaryBn": "Imperative clause-এর পর 'otherwise' বা 'or' দিয়ে সতর্কবার্তা থাকলে শুরুতে 'Without + verb-ing' বসিয়ে 'otherwise/or' বাদ দিতে হয়।",
    "whyChangedBn": "এখানে না করলে কী হবে তা বোঝাতে Compound 'otherwise' ব্যবহৃত হয়েছে। Simple করতে আদেশমূলক verb 'Be'-কে 'Without being' করে একটি finite clause রাখা হয়েছে।",
    "trapNoteBn": "'Be' verb-এর ing রূপ হলো 'being' এবং 'otherwise' তুলে দিয়ে সেখানে শুধু কমা বসবে।",
    "count": 1,
    "examples": [
      {
        "id": "rS4_5",
        "orderInRule": 1,
        "sourceSection": "rS4",
        "sourceNo": 5,
        "ref": "9 (i) Mymensingh-2026",
        "shortAnswer": "Without being",
        "questionText": "Be wise to plan your life otherwise you will lag behind.",
        "answerText": "Without being wise to plan your life, you will lag behind.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Be wise",
            "pos": "Imperative",
            "ans": false
          },
          {
            "t": "text",
            "v": " to plan your life "
          },
          {
            "t": "mk",
            "w": "otherwise",
            "pos": "otherwise",
            "ans": false
          },
          {
            "t": "text",
            "v": " you will lag behind."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Without being wise",
            "pos": "Without + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " to plan your life, you will lag behind."
          }
        ],
        "questionBn": "আপনার জীবন পরিকল্পনা করতে বুদ্ধিমান হন অন্যথায় আপনি পিছিয়ে পড়বেন।",
        "answerBn": "আপনার জীবন পরিকল্পনা করতে বুদ্ধিমান না হলে, আপনি পিছিয়ে যাবেন। =হচ্ছে ছাড়া",
        "pdfAlts": [],
        "explanationBn": "Imperative 'Be wise...' এর পর 'otherwise' দিয়ে নেতিবাচক পরিণতির সতর্কতা আছে। Compound to Simple Rule 5 অনুযায়ী 'Be' verb-কে 'Without being' করে 'otherwise' বাদ দিয়ে Simple করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "S25",
    "code": "S-25",
    "targetType": "simple",
    "directionLabel": "Compound → Simple",
    "title": "not only … but also → Besides + V-ing / being",
    "pdfSection": "Compound to Simple",
    "pdfRule": "Rule 9",
    "pdfPage": "পৃষ্ঠা ৭",
    "formula": "Subject + is + not only + A + but also + B → Besides being + A, subject + is + B",
    "summaryBn": "'not only ... but also' যুক্ত Compound বাক্যকে Simple করতে শুরুতে 'Besides + verb-ing' বসিয়ে 'not only ... but also' তুলে দিতে হয়।",
    "whyChangedBn": "এখানে দুটি গুণ একসাথে বোঝাতে correlative conjunction ব্যবহৃত হয়েছে। Simple করতে প্রথম গুণটিকে 'Besides being punctual' phrase করে মূল বাক্যে শুধু একটিই verb ('is') রাখা হয়েছে।",
    "trapNoteBn": "মূল বাক্যে verb-টি 'is' (be verb) বলে 'Besides'-এর পরে 'being' বসবে; মূল action verb থাকলে সেই verb-এ ing যোগ হতো।",
    "count": 1,
    "examples": [
      {
        "id": "rS4_15",
        "orderInRule": 1,
        "sourceSection": "rS4",
        "sourceNo": 15,
        "ref": "38 (f) Cumilla-2016",
        "shortAnswer": "Besides being",
        "questionText": "Mr. Rahim is not only punctual but also sincere.",
        "answerText": "Besides being punctual, Mr. Rahim is sincere.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Mr. Rahim "
          },
          {
            "t": "mk",
            "w": "is not only punctual but also sincere",
            "pos": "not only…but also",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Besides being punctual,",
            "pos": "Besides + being",
            "ans": true
          },
          {
            "t": "text",
            "v": " Mr. Rahim is "
          },
          {
            "t": "mk",
            "w": "sincere",
            "pos": "Adj",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "রহিম সাহেব শুধু সময়নিষ্ঠ নন, আন্তরিকও।",
        "answerBn": "সময়নিষ্ঠ হওয়ার পাশাপাশি রহিম সাহেব আন্তরিক।",
        "pdfAlts": [
          {
            "text": "Besides being punctual, Mr. Rahim is also sincere.",
            "note": ""
          },
          {
            "text": "Mr Rahim is punctual and sincere.",
            "note": ""
          }
        ],
        "explanationBn": "'not only punctual but also sincere' দুটি গুণ একসাথে বোঝাচ্ছে এবং মূল verb হলো 'is'। Compound to Simple Rule 9 অনুযায়ী শুরুতে 'Besides being punctual' বসিয়ে 'not only ... but also' তুলে দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C1",
    "code": "C-01",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "By + V-ing → If + Subject + Verb",
    "pdfSection": "Simple to Complex",
    "pdfRule": "PDF ছক পৃ. ১ (Complex to Simple Rule 4-এর বিপরীত)",
    "pdfPage": "পৃষ্ঠা ১ ও ২",
    "formula": "By + V-ing …, clause → If + subject + V1 …, clause",
    "summaryBn": "হ্যাঁ-বোধক শর্ত বা মাধ্যম বোঝাতে থাকা 'By + V-ing' phrase-কে 'If + subject + verb' subordinate clause-এ রূপান্তর করতে হয়।",
    "whyChangedBn": "'By + V-ing' একটি non-finite Gerund phrase হিসেবে ছিল। Complex বাক্যে একটি subordinate clause তৈরি করতে মূল clause-এর subject ও tense অনুযায়ী 'If' clause যোগ করা হয়েছে।",
    "trapNoteBn": "মূল clause-এর subject-টিকেই 'If'-এর পরে subject হিসেবে নেবে এবং V-ing-কে base verb (present indefinite) করবে।",
    "count": 3,
    "examples": [
      {
        "id": "rC1_1",
        "orderInRule": 1,
        "sourceSection": "rC1",
        "sourceNo": 1,
        "ref": "2 (f) Rajshahi-2026",
        "shortAnswer": "If we resist",
        "questionText": "By resisting this malady, we can strengthen our education.",
        "answerText": "If we resist this malady, we can strengthen our education.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "By resisting",
            "pos": "By + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " this malady, we can strengthen our education."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "If we resist",
            "pos": "If + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": " this malady, we can strengthen our education."
          }
        ],
        "questionBn": "এই রোগ প্রতিরোধ করে আমরা আমাদের শিক্ষাকে শক্তিশালী করতে পারি।",
        "answerBn": "আমরা যদি এই রোগ প্রতিরোধ করতে পারি তবে আমরা আমাদের শিক্ষাকে শক্তিশালী করতে পারি।",
        "pdfAlts": [],
        "explanationBn": "এখানে 'By resisting this malady' হ্যাঁ-বোধক উপায়/শর্ত বোঝাচ্ছে এবং মূল clause-এর subject হলো 'we'। PDF-এর ছক (পৃ. ১) ও Complex to Simple Rule 4-এর বিপরীত নিয়মে 'By resisting' বদলে 'If we resist' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC1_4",
        "orderInRule": 2,
        "sourceSection": "rC1",
        "sourceNo": 4,
        "ref": "7 (d) Barishal-2026",
        "shortAnswer": "If you read",
        "questionText": "By reading books, you can learn many things.",
        "answerText": "If you read books, you can learn many things.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "By reading",
            "pos": "By + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " books, you can learn many things."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "If you read",
            "pos": "If + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": " books, you can learn many things."
          }
        ],
        "questionBn": "বই পড়ে আপনি অনেক কিছু জানতে পারবেন।",
        "answerBn": "বই পড়লে অনেক কিছু শেখা যায়।",
        "pdfAlts": [],
        "explanationBn": "'By reading books' পড়ার শর্তে শেখার ফল বোঝাচ্ছে। Simple to Complex রূপান্তরে মূল clause-এর subject 'you' নিয়ে 'By reading' বদলে 'If you read books' subordinate clause বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC1_7",
        "orderInRule": 3,
        "sourceSection": "rC1",
        "sourceNo": 7,
        "ref": "16 (g) Barishal-2025",
        "shortAnswer": "If we visit",
        "questionText": "By visiting the forest, we can enjoy beautiful sights.",
        "answerText": "If we visit the forest, we can enjoy beautiful sights.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "By visiting",
            "pos": "By + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " the forest, we can enjoy beautiful sights."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "If we visit",
            "pos": "If + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": " the forest, we can enjoy beautiful sights."
          }
        ],
        "questionBn": "বনে গিয়ে আমরা সুন্দর দৃশ্য উপভোগ করতে পারি।",
        "answerBn": "আমরা যদি বনে যাই তবে আমরা সুন্দর দৃশ্য উপভোগ করতে পারি।",
        "pdfAlts": [],
        "explanationBn": "'By visiting the forest' ভ্রমণের মাধ্যমে দৃশ্য উপভোগের হ্যাঁ-বোধক শর্ত বোঝাচ্ছে। মূল clause-এর subject 'we' ব্যবহার করে 'By visiting'-কে 'If we visit the forest' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C2",
    "code": "C-02",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "Without + V-ing → Unless / If … not",
    "pdfSection": "Simple to Complex",
    "pdfRule": "PDF ছক পৃ. ১ (Complex to Simple Rule 3-এর বিপরীত)",
    "pdfPage": "পৃষ্ঠা ১ ও ২",
    "formula": "Without + V-ing …, clause → Unless + sub + V(s/es) … / If + sub + do/does not + V1 …",
    "summaryBn": "না-বোধক শর্ত বোঝানো 'Without + V-ing' phrase-কে 'Unless + subject + affirmative verb' অথবা 'If + subject + do/does not + V1' clause-এ বদলাতে হয়।",
    "whyChangedBn": "'Without + V-ing' phrase-টি শর্ত না-মানার ফলাফল প্রকাশ করছিল। Complex বাক্যের subordinate clause গড়তে 'Unless' বা 'If ... not' ব্যবহার করা হয়েছে।",
    "trapNoteBn": "'Unless' নিজেই না-বোধক, তাই Unless-এর পর কখনোই 'not' বসাবে না; আর third person singular (one/he/she) হলে verb-এ s/es যুক্ত হবে।",
    "count": 2,
    "examples": [
      {
        "id": "rC1_2",
        "orderInRule": 1,
        "sourceSection": "rC1",
        "sourceNo": 2,
        "ref": "3 (i) Jashore-2026",
        "shortAnswer": "Unless one experiences",
        "questionText": "Without experiencing the beauty of a rainy day, one cannot describe it.",
        "answerText": "Unless one experiences the beauty of a rainy day, one cannot describe it.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Without experiencing",
            "pos": "Without + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " the beauty of a rainy day, one cannot describe it."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Unless one experiences",
            "pos": "Unless + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": " the beauty of a rainy day, one cannot describe it."
          }
        ],
        "questionBn": "বৃষ্টির দিনের সৌন্দর্য অনুভব না করে বর্ণনা করা যায় না।",
        "answerBn": "বৃষ্টির দিনের সৌন্দর্য অনুভব না করলে তা বর্ণনা করা যায় না। =একজন অভিজ্ঞতা না হলে",
        "pdfAlts": [
          {
            "text": "If one does not experience the beauty of a rainy day, one cannot describe it.",
            "note": ""
          }
        ],
        "explanationBn": "'Without experiencing' না-বোধক শর্ত প্রকাশ করছে এবং subject হলো 'one'। Complex to Simple Rule 3-এর বিপরীত নিয়মে 'Unless one experiences' (verb-এ 's' যোগ করে) বসানো হয়েছে। (PDF-এ 'If one does not experience'-ও আছে।)",
        "reclassifiedNote": ""
      },
      {
        "id": "rC1_9",
        "orderInRule": 2,
        "sourceSection": "rC1",
        "sourceNo": 9,
        "ref": "17 (b) Dinajpur-2025",
        "shortAnswer": "If we do not learn",
        "questionText": "Without learning English, we cannot hope to get any good job.",
        "answerText": "If we do not learn English, we cannot hope to get any good job.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Without learning",
            "pos": "Without + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " English, we cannot hope to get any good job."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "If we do not learn",
            "pos": "If…not + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": " English, we cannot hope to get any good job."
          }
        ],
        "questionBn": "ইংরেজি না শিখলে আমরা ভালো কোনো চাকরি পাওয়ার আশা করতে পারি না।",
        "answerBn": "ইংরেজি না শিখলে ভালো কোনো চাকরি পাবার আশা করা যায় না। =আমরা যদি না শিখি",
        "pdfAlts": [],
        "explanationBn": "'Without learning English' না-বোধক শর্ত বোঝাচ্ছে এবং subject হলো 'we'। এখানে 'Without learning'-কে ভেঙে 'If we do not learn English' না-বোধক subordinate clause করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C3",
    "code": "C-03",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "for + (not) + V-ing (কারণ) → because / as + Clause",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 3",
    "pdfPage": "পৃষ্ঠা ৭",
    "formula": "Clause + for + not + V-ing … → Clause + because/as + sub + does/do not + V1 …",
    "summaryBn": "কারণ বোঝাতে 'for + (not) + V-ing' phrase থাকলে 'for' তুলে দিয়ে 'because/as + subject + finite verb' বসাতে হয়।",
    "whyChangedBn": "এখানে 'for not making fun' অংশটি সমালোচনার কারণ দেখাচ্ছে। Complex বাক্যে পরিণত করতে সেটিকে 'because she does not make fun' subordinate adverb clause-এ রূপান্তর করা হয়েছে।",
    "trapNoteBn": "মূল clause-এ object হিসেবে 'her' থাকলেও নতুন subordinate clause-এর subject হবে 'she' এবং present tense অনুযায়ী 'does not make' বসবে।",
    "count": 1,
    "examples": [
      {
        "id": "rC1_3",
        "orderInRule": 1,
        "sourceSection": "rC1",
        "sourceNo": 3,
        "ref": "4 (g) Cumilla-2026",
        "shortAnswer": "because she does not make",
        "questionText": "They often criticize her for not making fun with them.",
        "answerText": "They often criticize her because she does not make fun with them.",
        "questionTokens": [
          {
            "t": "text",
            "v": "They often criticize her "
          },
          {
            "t": "mk",
            "w": "for not making",
            "pos": "for + not + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " fun with them."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "They often criticize her "
          },
          {
            "t": "mk",
            "w": "because she does not make",
            "pos": "because + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": " fun with them."
          }
        ],
        "questionBn": "তারা প্রায়ই তাদের সাথে মজা না করার জন্য তার সমালোচনা করে।",
        "answerBn": "তারা প্রায়ই তার সমালোচনা করে কারণ সে তাদের সাথে মজা করে না।",
        "pdfAlts": [
          {
            "text": "They often criticize her as she does not make fun with them.",
            "note": "PDF-এ: as/because ('because' HTML-এ মিল আছে"
          }
        ],
        "explanationBn": "'for not making fun with them' হলো সমালোচনা করার কারণ। Simple to Complex Rule 3 অনুযায়ী 'for not making' বদলে 'because she does not make' (PDF-এ 'as'ও আছে) বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C4",
    "code": "C-04",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "for the sake of + Noun (উদ্দেশ্য) → so that + Clause",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 8 (উদ্দেশ্যমূলক ভাব)",
    "pdfPage": "পৃষ্ঠা ৮",
    "formula": "Clause + for the sake of + noun → Clause + so that + noun + is/can be + V3",
    "summaryBn": "কোনো কিছুর স্বার্থে বা উদ্দেশ্যে কাজটি করা বোঝালে 'for the sake of + noun' তুলে দিয়ে 'so that + noun + is/can be maintained' clause গঠন করা যায়।",
    "whyChangedBn": "'for the sake of ecological balance' একটি উদ্দেশ্যসূচক Prepositional phrase ছিল। Complex বাক্যে রূপান্তর করতে 'so that' দিয়ে একটি পূর্ণাঙ্গ subordinate clause তৈরি করা হয়েছে।",
    "trapNoteBn": "Noun-টি নিজে কাজ করতে পারে না বলে passive রূপ 'is maintained' (PDF বিকল্পে 'can be maintained') ব্যবহার করা হয়।",
    "count": 1,
    "examples": [
      {
        "id": "rC1_5",
        "orderInRule": 1,
        "sourceSection": "rC1",
        "sourceNo": 5,
        "ref": "8 (f) Dinajpur-2026",
        "shortAnswer": "so that ecological balance is maintained",
        "questionText": "We must protect all species of birds for the sake of ecological balance.",
        "answerText": "We must protect all species of birds so that ecological balance is maintained.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We must protect all species of birds "
          },
          {
            "t": "mk",
            "w": "for the sake of ecological balance",
            "pos": "for the sake of + noun",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We must protect all species of birds "
          },
          {
            "t": "mk",
            "w": "so that ecological balance is maintained",
            "pos": "so that + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "পরিবেশগত ভারসাম্য রক্ষার জন্য আমাদের সকল প্রজাতির পাখিকে রক্ষা করতে হবে।",
        "answerBn": "আমাদের অবশ্যই সব প্রজাতির পাখিকে রক্ষা করতে হবে যাতে পরিবেশগত ভারসাম্য বজায় থাকে।",
        "pdfAlts": [
          {
            "text": "It is we who must protect all species of birds for the sake of ecological balance.",
            "note": ""
          },
          {
            "text": "We must protect all species of birds so that ecological balance can be maintained.",
            "note": ""
          }
        ],
        "explanationBn": "'for the sake of ecological balance' পাখি সংরক্ষণের উদ্দেশ্য বোঝাচ্ছে। Simple to Complex Rule 8-এর উদ্দেশ্যমূলক ভাব অনুযায়ী 'so that ecological balance is maintained' (PDF বিকল্পে 'can be maintained') clause তৈরি করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C5",
    "code": "C-05",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "Present Participle (V-ing) → When + Subject + Verb",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 1",
    "pdfPage": "পৃষ্ঠা ৭",
    "formula": "V-ing …, subject + V2 … → When + subject + V2 …, subject + V2 …",
    "summaryBn": "বাক্যের শুরুতে Present Participle (V-ing) থাকলে দ্বিতীয় clause-এর subject ও tense অনুযায়ী 'When + subject + finite verb' বসিয়ে Complex করতে হয়।",
    "whyChangedBn": "'Going to Sundarbans' ছিল একটি non-finite participle phrase। Complex করতে সেটিকে মূল clause-এর past tense ('saw') অনুযায়ী 'When we went to Sundarbans' clause করা হয়েছে।",
    "trapNoteBn": "মূল clause-টি past tense ('saw') হওয়ায় 'Going' বদলে 'went' হবে; present হলে 'go' হতো।",
    "count": 1,
    "examples": [
      {
        "id": "rC1_8",
        "orderInRule": 1,
        "sourceSection": "rC1",
        "sourceNo": 8,
        "ref": "16 (j) Barishal-2025",
        "shortAnswer": "When we went",
        "questionText": "Going to Sundarbans, we saw many animals there.",
        "answerText": "When we went to Sundarbans, we saw many animals there.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Going to Sundarbans,",
            "pos": "V-ing phrase",
            "ans": false
          },
          {
            "t": "text",
            "v": " we saw many animals there."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "When we went to Sundarbans,",
            "pos": "When + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": " we saw many animals there."
          }
        ],
        "questionBn": "সুন্দরবনে গিয়ে দেখি সেখানে অনেক প্রাণী।",
        "answerBn": "আমরা যখন সুন্দরবনে গিয়েছিলাম, সেখানে অনেক প্রাণী দেখেছি।",
        "pdfAlts": [],
        "explanationBn": "'Going to Sundarbans' হলো একটি Present Participle phrase এবং মূল clause ('we saw') past tense-এ। Simple to Complex Rule 1 অনুযায়ী এটিকে 'When we went to Sundarbans' subordinate clause করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C6",
    "code": "C-06",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "in / during / at the time of + সময়/ঋতু/কাজ → When + it + be",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 10",
    "pdfPage": "পৃষ্ঠা ৮",
    "formula": "in/during + time → when it is/was + time | at the time of + V-ing → when it was + V-ing",
    "summaryBn": "সময়, ঋতু বা চলমান কাজের phrase ('in spring', 'during the monsoon', 'at the time of raining', 'in the evening') থাকলে সেটিকে 'when it is/was …' subordinate clause-এ পরিণত করতে হয়।",
    "whyChangedBn": "সময়নির্দেশক Prepositional phrase-এ কোনো finite verb না থাকায় বাক্যটি Simple ছিল। Complex করতে dummy subject 'it' ও tense-অনুযায়ী be verb ('is/was') এনে 'when' clause গঠন করা হয়েছে।",
    "trapNoteBn": "মূল clause present হলে 'when it is' এবং past হলে 'when it was' বসবে।",
    "count": 4,
    "examples": [
      {
        "id": "rC1_6",
        "orderInRule": 1,
        "sourceSection": "rC1",
        "sourceNo": 6,
        "ref": "10 (f) Dhaka-2025",
        "shortAnswer": "when it is",
        "questionText": "They work hard in spring.",
        "answerText": "They work hard when it is spring.",
        "questionTokens": [
          {
            "t": "text",
            "v": "They work hard "
          },
          {
            "t": "mk",
            "w": "in spring",
            "pos": "in + season",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "They work hard "
          },
          {
            "t": "mk",
            "w": "when it is spring",
            "pos": "when + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "তারা বসন্তে কঠোর পরিশ্রম করে।",
        "answerBn": "বসন্তকালে তারা কঠোর পরিশ্রম করে। =যখন এটা হয়",
        "pdfAlts": [],
        "explanationBn": "'in spring' একটি ঋতুবাচক phrase এবং মূল verb 'work' present tense-এ। Simple to Complex Rule 10 অনুযায়ী 'in spring' বদলে 'when it is spring' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC1_10",
        "orderInRule": 2,
        "sourceSection": "rC1",
        "sourceNo": 10,
        "ref": "20 (e) Rajshahi-2024",
        "shortAnswer": "when it is",
        "questionText": "We have rain during the monsoon.",
        "answerText": "We have rain when it is the monsoon.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We have rain "
          },
          {
            "t": "mk",
            "w": "during the monsoon",
            "pos": "during + season",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We have rain "
          },
          {
            "t": "mk",
            "w": "when it is the monsoon",
            "pos": "when + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "আমাদের বর্ষাকালে বৃষ্টি হয়।",
        "answerBn": "বর্ষাকালে আমাদের বৃষ্টি হয়। =যখন এটা হয়",
        "pdfAlts": [
          {
            "text": "When it is the monsoon, we have rain.",
            "note": ""
          }
        ],
        "explanationBn": "'during the monsoon' সময়বাচক phrase এবং মূল verb 'have' present tense-এ। Simple to Complex Rule 10 অনুযায়ী 'during the monsoon'-কে 'when it is the monsoon' clause করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC1_12",
        "orderInRule": 3,
        "sourceSection": "rC1",
        "sourceNo": 12,
        "ref": "29 (h) Jashore-2023",
        "shortAnswer": "When it was",
        "questionText": "At the time of raining, he woke up.",
        "answerText": "When it was raining, he woke up.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "At the time of raining,",
            "pos": "at the time of + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " he woke up."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "When it was raining,",
            "pos": "When + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": " he woke up."
          }
        ],
        "questionBn": "বৃষ্টির সময় তার ঘুম ভেঙে যায়।",
        "answerBn": "যখন বৃষ্টি হচ্ছিল, তখন তার ঘুম ভেঙে যায়।",
        "pdfAlts": [],
        "explanationBn": "'At the time of raining' একটি চলমান কাজের সময়সূচক phrase এবং মূল verb 'woke up' past tense-এ। Simple to Complex Rule 10 অনুসারে 'When it was raining' clause গঠন করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC1_13",
        "orderInRule": 4,
        "sourceSection": "rC1",
        "sourceNo": 13,
        "ref": "31 (h) Chattogram-2023",
        "shortAnswer": "when it was",
        "questionText": "We went to the fair in the evening.",
        "answerText": "We went to the fair when it was evening.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We went to the fair "
          },
          {
            "t": "mk",
            "w": "in the evening",
            "pos": "in + time",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We went to the fair "
          },
          {
            "t": "mk",
            "w": "when it was evening",
            "pos": "when + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "আমরা সন্ধ্যায় মেলায় গেলাম।",
        "answerBn": "সন্ধ্যা হলেই আমরা মেলায় গেলাম। =যখন ছিল",
        "pdfAlts": [],
        "explanationBn": "'in the evening' সময়বাচক phrase এবং মূল verb 'went' past tense-এ। Simple to Complex Rule 10 অনুযায়ী 'in the evening' বদলে 'when it was evening' বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C7",
    "code": "C-07",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "ঘটনাবাচক Noun Subject → When there is + Noun",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 10 (সম্প্রসারিত সময়/অবস্থা রূপ)",
    "pdfPage": "পৃষ্ঠা ৮",
    "formula": "Event noun + verb … → When there is + event noun, it + verb …",
    "summaryBn": "কোনো প্রাকৃতিক ঘটনা বা অবস্থা দিয়ে শুরু হওয়া Simple বাক্যকে শর্ত/সময়সূচক Complex করতে 'When there is + noun, it …' কাঠামো ব্যবহার করা হয়।",
    "whyChangedBn": "'Heavy rainfall' নিজেই এখানে সময়/অবস্থার কারণ বোঝাচ্ছে। Complex করতে সেটিকে 'When there is heavy rainfall' subordinate clause এবং পরের অংশে pronoun 'it' যোগ করা হয়েছে।",
    "trapNoteBn": "মূল PDF বিকল্পে জোর দিয়ে cleft রূপ 'It is heavy rainfall which often causes flood.'-ও দেওয়া আছে।",
    "count": 1,
    "examples": [
      {
        "id": "rC1_11",
        "orderInRule": 1,
        "sourceSection": "rC1",
        "sourceNo": 11,
        "ref": "20 (f) Rajshahi-2024",
        "shortAnswer": "When there is",
        "questionText": "Heavy rainfall often causes flood.",
        "answerText": "When there is heavy rainfall, it often causes flood.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Heavy rainfall",
            "pos": "ঘটনামূলক Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " often causes flood."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "When there is heavy rainfall,",
            "pos": "When + there is",
            "ans": true
          },
          {
            "t": "text",
            "v": " it often causes flood."
          }
        ],
        "questionBn": "ভারি বর্ষণে প্রায়ই বন্যা হয়।",
        "answerBn": "ভারী বৃষ্টিপাত হলে প্রায়ই বন্যা হয়। =যখন আছে",
        "pdfAlts": [
          {
            "text": "It is heavy rainfall which often causes flood.",
            "note": ""
          }
        ],
        "explanationBn": "'Heavy rainfall often causes flood' বাক্যে প্রাকৃতিক ঘটনা 'Heavy rainfall' বন্যার সময়/অবস্থা নির্দেশ করছে। Simple to Complex Rule 10-এর সম্প্রসারিত রূপে 'When there is heavy rainfall, it often causes flood.' করা হয়েছে। (PDF-এ cleft বিকল্পও আছে।)",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C8",
    "code": "C-08",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "to / in order to / with a view to → so that + Subject + can / could",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 8",
    "pdfPage": "পৃষ্ঠা ৮",
    "formula": "… to / in order to + V1 (বা with a view to + V-ing) → … so that + sub + can/could + V1",
    "summaryBn": "উদ্দেশ্য বোঝাতে থাকা 'to + V1', 'in order to + V1' বা 'with a view to + V-ing' তুলে দিয়ে 'so that + subject + can/could + V1' বসাতে হয়।",
    "whyChangedBn": "Infinitive বা 'with a view to' phrase-টি উদ্দেশ্য বোঝালেও finite clause নয়। Complex বাক্যে একটি subordinate clause তৈরি করতে 'so that' ও modal 'can/could' ব্যবহার করা হয়েছে।",
    "trapNoteBn": "মূল clause present/future বা passive present ('has been built') হলে 'can', আর past tense ('came', 'extended', 'decided', 'spent') হলে অবশ্যই 'could' বসবে।",
    "count": 14,
    "examples": [
      {
        "id": "rC2_1",
        "orderInRule": 1,
        "sourceSection": "rC2",
        "sourceNo": 1,
        "ref": "4 (d) Cumilla-2026",
        "shortAnswer": "so that they can",
        "questionText": "They also collect a lot of books for her to make her happy.",
        "answerText": "They also collect a lot of books for her so that they can make her happy.",
        "questionTokens": [
          {
            "t": "text",
            "v": "They also collect a lot of books for her "
          },
          {
            "t": "mk",
            "w": "to make",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " her happy."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "They also collect a lot of books for her "
          },
          {
            "t": "mk",
            "w": "so that they can make",
            "pos": "so that + can + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " her happy."
          }
        ],
        "questionBn": "তারা তাকে খুশি করার জন্য তার জন্য অনেক বই সংগ্রহ করে।",
        "answerBn": "তারা তার জন্য অনেক বই সংগ্রহ করে যাতে তারা তাকে খুশি করতে পারে।",
        "pdfAlts": [],
        "explanationBn": "মূল clause-টি present ('collect') এবং উদ্দেশ্যটি হলো 'to make her happy'। Simple to Complex Rule 8 অনুযায়ী 'to make' বদলে 'so that they can make' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC2_2",
        "orderInRule": 2,
        "sourceSection": "rC2",
        "sourceNo": 2,
        "ref": "6 (e) Sylhet-2026",
        "shortAnswer": "so that they can",
        "questionText": "They tell lies with a view to gaining some benefits.",
        "answerText": "They tell lies so that they can gain some benefits.",
        "questionTokens": [
          {
            "t": "text",
            "v": "They tell lies "
          },
          {
            "t": "mk",
            "w": "with a view to gaining",
            "pos": "with a view to + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " some benefits."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "They tell lies "
          },
          {
            "t": "mk",
            "w": "so that they can gain",
            "pos": "so that + can + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " some benefits."
          }
        ],
        "questionBn": "তারা কিছু সুবিধা লাভের লক্ষ্যে মিথ্যা বলে।",
        "answerBn": "তারা মিথ্যা বলে যাতে তারা কিছু সুবিধা পেতে পারে।",
        "pdfAlts": [],
        "explanationBn": "এখানে উদ্দেশ্যটি 'with a view to gaining' (gerund রূপে) এবং মূল verb 'tell' present tense-এ। Rule 8 অনুযায়ী 'with a view to gaining' তুলে 'so that they can gain' (base form) করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC2_3",
        "orderInRule": 3,
        "sourceSection": "rC2",
        "sourceNo": 3,
        "ref": "13 (d) Cumilla-2025",
        "shortAnswer": "so that they could",
        "questionText": "Many conscious people came forward to help the flood victims.",
        "answerText": "Many conscious people came forward so that they could help the flood victims.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Many conscious people came forward "
          },
          {
            "t": "mk",
            "w": "to help",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " the flood victims."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Many conscious people came forward "
          },
          {
            "t": "mk",
            "w": "so that they could help",
            "pos": "so that + could + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " the flood victims."
          }
        ],
        "questionBn": "বন্যার্তদের সাহায্যে এগিয়ে এসেছেন অনেক সচেতন মানুষ।",
        "answerBn": "বন্যার্তদের সাহায্য করতে এগিয়ে আসেন অনেক সচেতন মানুষ। =যাতে তারা পারে",
        "pdfAlts": [
          {
            "text": "Many people who were conscious came forward to help the flood victims.",
            "note": ""
          }
        ],
        "explanationBn": "মূল verb 'came forward' past tense-এ হওয়ায় Rule 8 অনুসারে 'to help' বদলে 'can' নয় বরং past modal 'could' দিয়ে 'so that they could help' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC2_4",
        "orderInRule": 4,
        "sourceSection": "rC2",
        "sourceNo": 4,
        "ref": "13 (f) Cumilla-2025",
        "shortAnswer": "so that they could",
        "questionText": "They extended their helping hands to mitigate the sufferings of the flood victims.",
        "answerText": "They extended their helping hands so that they could mitigate the sufferings of the flood victims.",
        "questionTokens": [
          {
            "t": "text",
            "v": "They extended their helping hands "
          },
          {
            "t": "mk",
            "w": "to mitigate",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " the sufferings of the flood victims."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "They extended their helping hands "
          },
          {
            "t": "mk",
            "w": "so that they could mitigate",
            "pos": "so that + could + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " the sufferings of the flood victims."
          }
        ],
        "questionBn": "বন্যার্তদের দুর্ভোগ লাঘবে তারা সাহায্যের হাত বাড়িয়ে দিয়েছেন।",
        "answerBn": "বন্যার্তদের দুর্ভোগ লাঘব করার জন্য তারা সাহায্যের হাত বাড়িয়ে দিয়েছেন। =যাতে তারা পারে",
        "pdfAlts": [],
        "explanationBn": "মূল verb 'extended' past tense-এ এবং উদ্দেশ্য হলো 'to mitigate'। Simple to Complex Rule 8 অনুযায়ী 'so that they could mitigate' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC2_5",
        "orderInRule": 5,
        "sourceSection": "rC2",
        "sourceNo": 5,
        "ref": "15 (c) Sylhet-2025",
        "shortAnswer": "so that we can",
        "questionText": "We have to be industrious to prosper in life.",
        "answerText": "We have to be industrious so that we can prosper in life.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We have to be industrious "
          },
          {
            "t": "mk",
            "w": "to prosper",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " in life."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We have to be industrious "
          },
          {
            "t": "mk",
            "w": "so that we can prosper",
            "pos": "so that + can + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " in life."
          }
        ],
        "questionBn": "জীবনে উন্নতির জন্য আমাদের পরিশ্রমী হতে হবে।",
        "answerBn": "আমাদের পরিশ্রমী হতে হবে যাতে আমরা জীবনে উন্নতি করতে পারি।",
        "pdfAlts": [],
        "explanationBn": "মূল clause-টি present ('have to be industrious') এবং subject 'We'। Rule 8 অনুযায়ী 'to prosper' বদলে 'so that we can prosper' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC2_6",
        "orderInRule": 6,
        "sourceSection": "rC2",
        "sourceNo": 6,
        "ref": "19 (e) Dhaka-2024",
        "shortAnswer": "so that they can",
        "questionText": "Little boys and girls make merriment to enjoy themselves.",
        "answerText": "Little boys and girls make merriment so that they can enjoy themselves.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Little boys and girls make merriment "
          },
          {
            "t": "mk",
            "w": "to enjoy",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " themselves."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Little boys and girls make merriment "
          },
          {
            "t": "mk",
            "w": "so that they can enjoy",
            "pos": "so that + can + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " themselves."
          }
        ],
        "questionBn": "ছোট ছেলে-মেয়েরা আনন্দে মেতে ওঠে নিজেদের উপভোগ করার জন্য।",
        "answerBn": "ছোট ছেলে মেয়েরা আনন্দ করে যাতে তারা নিজেদের উপভোগ করতে পারে।",
        "pdfAlts": [],
        "explanationBn": "মূল verb 'make merriment' present tense-এ এবং subject 'Little boys and girls' (plural)। Rule 8 অনুযায়ী 'to enjoy' বদলে 'so that they can enjoy' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC2_7",
        "orderInRule": 7,
        "sourceSection": "rC2",
        "sourceNo": 7,
        "ref": "21 (c) Jashore-2024",
        "shortAnswer": "so that we can",
        "questionText": "We drink water to satisfy our thirst.",
        "answerText": "We drink water so that we can satisfy our thirst.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We drink water "
          },
          {
            "t": "mk",
            "w": "to satisfy",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " our thirst."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We drink water "
          },
          {
            "t": "mk",
            "w": "so that we can satisfy",
            "pos": "so that + can + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " our thirst."
          }
        ],
        "questionBn": "আমরা আমাদের তৃষ্ণা মেটানোর জন্য জল পান করি।",
        "answerBn": "আমরা পানি পান করি যাতে আমরা আমাদের তৃষ্ণা মেটাতে পারি।",
        "pdfAlts": [],
        "explanationBn": "মূল verb 'drink' present tense-এ এবং subject 'We'। Rule 8 অনুসারে 'to satisfy' তুলে 'so that we can satisfy' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC2_8",
        "orderInRule": 8,
        "sourceSection": "rC2",
        "sourceNo": 8,
        "ref": "22 (e) Cumilla-2024",
        "shortAnswer": "so that he can",
        "questionText": "A student should try to answer all the questions to do good in the exam.",
        "answerText": "A student should try to answer all the questions so that he can do good in the exam.",
        "questionTokens": [
          {
            "t": "text",
            "v": "A student should try to answer all the questions "
          },
          {
            "t": "mk",
            "w": "to do",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " good in the exam."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "A student should try to answer all the questions "
          },
          {
            "t": "mk",
            "w": "so that he can do",
            "pos": "so that + can + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " good in the exam."
          }
        ],
        "questionBn": "পরীক্ষায় ভালো করার জন্য একজন শিক্ষার্থীকে সব প্রশ্নের উত্তর দেওয়ার চেষ্টা করতে হবে।",
        "answerBn": "একজন শিক্ষার্থীকে সব প্রশ্নের উত্তর দেওয়ার চেষ্টা করা উচিত যাতে সে পরীক্ষায় ভালো করতে পারে।",
        "pdfAlts": [
          {
            "text": "A student should try to answer all the questions so that he/she can do good in the exam.",
            "note": "PDF-এ: he/she ('he' HTML-এ মিল আছে"
          }
        ],
        "explanationBn": "মূল clause-টি 'should try' (present modal) এবং subject 'A student'। Rule 8 অনুযায়ী 'to do good' বদলে 'so that he can do good' (PDF-এ 'he/she') করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC2_9",
        "orderInRule": 9,
        "sourceSection": "rC2",
        "sourceNo": 9,
        "ref": "30 (d) Cumilla-2023",
        "shortAnswer": "so that we can",
        "questionText": "The National Memorial has been built with a view to paying tribute to their memories.",
        "answerText": "The National Memorial has been built so that we can pay tribute to their memories.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The National Memorial has been built "
          },
          {
            "t": "mk",
            "w": "with a view to paying",
            "pos": "with a view to + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " tribute to their memories."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The National Memorial has been built "
          },
          {
            "t": "mk",
            "w": "so that we can pay",
            "pos": "so that + can + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " tribute to their memories."
          }
        ],
        "questionBn": "তাদের স্মৃতির প্রতি শ্রদ্ধা জানাতে জাতীয় স্মৃতিসৌধ নির্মাণ করা হয়েছে।",
        "answerBn": "তাদের স্মৃতির প্রতি শ্রদ্ধা জানাতে জাতীয় স্মৃতিসৌধ নির্মাণ করা হয়েছে। =যাতে আমরা পারি",
        "pdfAlts": [
          {
            "text": "The National Memorial has been built so that people can pay tribute to their memories.",
            "note": "PDF-এ: people/we ('we' HTML-এ মিল আছে"
          }
        ],
        "explanationBn": "মূল বাক্যটি passive present perfect ('has been built') এবং উদ্দেশ্য 'with a view to paying tribute'। Rule 8 অনুযায়ী প্রাসঙ্গিক subject 'we' (PDF-এ 'people') এনে 'so that we can pay tribute' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC2_10",
        "orderInRule": 10,
        "sourceSection": "rC2",
        "sourceNo": 10,
        "ref": "36 (a) Dhaka-2016",
        "shortAnswer": "so that we can",
        "questionText": "We should read books to acquire knowledge.",
        "answerText": "We should read books so that we can acquire knowledge.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We should read books "
          },
          {
            "t": "mk",
            "w": "to acquire",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " knowledge."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We should read books "
          },
          {
            "t": "mk",
            "w": "so that we can acquire",
            "pos": "so that + can + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " knowledge."
          }
        ],
        "questionBn": "জ্ঞান অর্জনের জন্য বই পড়া উচিত।",
        "answerBn": "আমাদের বই পড়া উচিত যাতে আমরা জ্ঞান অর্জন করতে পারি।",
        "pdfAlts": [
          {
            "text": "We should read books so that we may acquire knowledge.",
            "note": ""
          }
        ],
        "explanationBn": "মূল clause-টি 'should read' (present modal) এবং subject 'We'। Rule 8 অনুযায়ী 'to acquire' বদলে 'so that we can acquire' (PDF বিকল্পে 'may acquire') করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC2_11",
        "orderInRule": 11,
        "sourceSection": "rC2",
        "sourceNo": 11,
        "ref": "36 (g) Dhaka-2016",
        "shortAnswer": "so that we can",
        "questionText": "More and more books should be read to enrich our knowledge.",
        "answerText": "More and more books should be read so that we can enrich our knowledge.",
        "questionTokens": [
          {
            "t": "text",
            "v": "More and more books should be read "
          },
          {
            "t": "mk",
            "w": "to enrich",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " our knowledge."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "More and more books should be read "
          },
          {
            "t": "mk",
            "w": "so that we can enrich",
            "pos": "so that + can + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " our knowledge."
          }
        ],
        "questionBn": "আমাদের জ্ঞান সমৃদ্ধ করার জন্য বেশি বেশি বই পড়া উচিত।",
        "answerBn": "বেশি বেশি বই পড়া উচিত যাতে আমরা আমাদের জ্ঞানকে সমৃদ্ধ করতে পারি।",
        "pdfAlts": [],
        "explanationBn": "মূল বাক্যটি passive ('More and more books should be read')—তাই 'our knowledge' থেকে subject 'we' ধরে নিয়ে Rule 8 অনুসারে 'so that we can enrich our knowledge' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC2_12",
        "orderInRule": 12,
        "sourceSection": "rC2",
        "sourceNo": 12,
        "ref": "40 (e) Sylhet-2016",
        "shortAnswer": "so that he could",
        "questionText": "Ruplal decided to go and live alone in the jungle in order to find peace.",
        "answerText": "Ruplal decided to go and live alone in the jungle so that he could find peace.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Ruplal decided to go and live alone in the jungle "
          },
          {
            "t": "mk",
            "w": "in order to find",
            "pos": "in order to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " peace."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Ruplal decided to go and live alone in the jungle "
          },
          {
            "t": "mk",
            "w": "so that he could find",
            "pos": "so that + could + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " peace."
          }
        ],
        "questionBn": "রূপলাল শান্তির জন্য জঙ্গলে গিয়ে একাকী থাকার সিদ্ধান্ত নেয়।",
        "answerBn": "রূপলাল জঙ্গলে গিয়ে একা থাকার সিদ্ধান্ত নেয় যাতে সে শান্তি পায়।",
        "pdfAlts": [],
        "explanationBn": "মূল verb 'decided' past tense-এ এবং উদ্দেশ্য 'in order to find peace'। Rule 8 অনুযায়ী 'in order to find' তুলে past modal 'could' দিয়ে 'so that he could find peace' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC2_13",
        "orderInRule": 13,
        "sourceSection": "rC2",
        "sourceNo": 13,
        "ref": "43 (c) Dhaka-2015",
        "shortAnswer": "so that they could",
        "questionText": "Scientists spent many years and worked hard to invent television.",
        "answerText": "Scientists spent many years and worked hard so that they could invent television.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Scientists spent many years and worked hard "
          },
          {
            "t": "mk",
            "w": "to invent",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " television."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Scientists spent many years and worked hard "
          },
          {
            "t": "mk",
            "w": "so that they could invent",
            "pos": "so that + could + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " television."
          }
        ],
        "questionBn": "বিজ্ঞানীরা বহু বছর ব্যয় করেছেন এবং টেলিভিশন উদ্ভাবনের জন্য কঠোর পরিশ্রম করেছেন।",
        "answerBn": "বিজ্ঞানীরা বহু বছর ব্যয় করেছেন এবং কঠোর পরিশ্রম করেছেন যাতে তারা টেলিভিশন উদ্ভাবন করতে পারে।",
        "pdfAlts": [],
        "explanationBn": "মূল verb 'spent ... and worked' past tense-এ এবং subject 'Scientists' (plural)। Rule 8 অনুযায়ী 'to invent' বদলে 'so that they could invent' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC2_14",
        "orderInRule": 14,
        "sourceSection": "rC2",
        "sourceNo": 14,
        "ref": "44 (e) Rajshahi-2015",
        "shortAnswer": "so that we can",
        "questionText": "We need flowers to decorate a place.",
        "answerText": "We need flowers so that we can decorate a place.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We need flowers "
          },
          {
            "t": "mk",
            "w": "to decorate",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " a place."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We need flowers "
          },
          {
            "t": "mk",
            "w": "so that we can decorate",
            "pos": "so that + can + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " a place."
          }
        ],
        "questionBn": "একটি জায়গা সাজানোর জন্য আমাদের ফুলের প্রয়োজন।",
        "answerBn": "আমাদের ফুল দরকার যাতে আমরা একটি জায়গা সাজাতে পারি।",
        "pdfAlts": [],
        "explanationBn": "মূল verb 'need' present tense-এ এবং subject 'We'। Rule 8 অনুসারে 'to decorate' তুলে দিয়ে 'so that we can decorate' বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C9",
    "code": "C-09",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "জোর দিয়ে বলা (Cleft বাক্য) → It is / was + পদ + who / that / which",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 15",
    "pdfPage": "পৃষ্ঠা ৯",
    "formula": "Subject + verb … → It is/was + emphasized word/phrase + who/that/which + rest",
    "summaryBn": "কোনো ব্যক্তি, বস্তু বা স্থানের ওপর জোর দিয়ে Simple বাক্যকে Complex করতে 'It is/was + সংশ্লিষ্ট পদ + who/that/which …' ব্যবহার করতে হয়।",
    "whyChangedBn": "এই বাক্যগুলোতে অন্য কোনো phrase বা participle না থাকায় নির্দিষ্ট পদকে গুরুত্ব দিতে PDF Rule 15 অনুযায়ী 'It' cleft কাঠামো দিয়ে একটি subordinate relative clause তৈরি করা হয়েছে।",
    "trapNoteBn": "বাক্য present হলে 'It is' এবং past হলে 'It was' বসবে; ব্যক্তির ক্ষেত্রে 'who' এবং বস্তু/ধারণা/স্থানের ক্ষেত্রে 'that/which' বসবে।",
    "count": 5,
    "examples": [
      {
        "id": "rC3_1",
        "orderInRule": 1,
        "sourceSection": "rC3",
        "sourceNo": 1,
        "ref": "1 (c) Dhaka-2026",
        "shortAnswer": "It is … that",
        "questionText": "Hard work leads to success.",
        "answerText": "It is hard work that leads to success.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Hard work",
            "pos": "Subject",
            "ans": false
          },
          {
            "t": "text",
            "v": " leads to success."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "It is hard work that",
            "pos": "Cleft (It is…that)",
            "ans": true
          },
          {
            "t": "text",
            "v": " leads to success."
          }
        ],
        "questionBn": "কঠোর পরিশ্রম সাফল্যের দিকে নিয়ে যায়।",
        "answerBn": "এটি কঠোর পরিশ্রম যা সাফল্যের দিকে নিয়ে যায়। =এটা",
        "pdfAlts": [
          {
            "text": "It is hard work which leads to success.",
            "note": ""
          }
        ],
        "explanationBn": "এখানে কোনো phrase না থাকায় subject 'Hard work'-এর ওপর জোর দিতে Simple to Complex Rule 15 (Cleft) অনুযায়ী 'It is hard work that leads to success.' (PDF-এ 'which'-ও আছে) করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_18",
        "orderInRule": 2,
        "sourceSection": "rC3",
        "sourceNo": 18,
        "ref": "25 (i) Dinajpur-2024",
        "shortAnswer": "that",
        "questionText": "The British Govt. introduced train to us.",
        "answerText": "It was the British Govt. that introduced train to us.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "The British Govt.",
            "pos": "Subject",
            "ans": false
          },
          {
            "t": "text",
            "v": " introduced train to us."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "It was the British Govt. that",
            "pos": "Cleft (It was…that)",
            "ans": true
          },
          {
            "t": "text",
            "v": " introduced train to us."
          }
        ],
        "questionBn": "ব্রিটিশ সরকার আমাদের সাথে ট্রেন পরিচয় করিয়ে দিল।",
        "answerBn": "এটা ছিল ব্রিটিশ সরকার। যে আমাদের সাথে ট্রেন পরিচয় করিয়ে দিয়েছে।",
        "pdfAlts": [],
        "explanationBn": "মূল verb 'introduced' past tense-এ হওয়ায় Rule 15 অনুযায়ী 'It was' এনে 'The British Govt.'-এর ওপর জোর দিয়ে 'It was the British Govt. that introduced train to us.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_20",
        "orderInRule": 3,
        "sourceSection": "rC3",
        "sourceNo": 20,
        "ref": "28 (i) Rajshahi-2023",
        "shortAnswer": "It is … which",
        "questionText": "Knowledge is power.",
        "answerText": "It is knowledge which is power.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Knowledge",
            "pos": "Subject",
            "ans": false
          },
          {
            "t": "text",
            "v": " is power."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "It is knowledge which",
            "pos": "Cleft (It is…which)",
            "ans": true
          },
          {
            "t": "text",
            "v": " is power."
          }
        ],
        "questionBn": "জ্ঞানই শক্তি।",
        "answerBn": "এটি জ্ঞান যা শক্তি। =এটা",
        "pdfAlts": [],
        "explanationBn": "সংক্ষিপ্ত চিরন্তন সত্য 'Knowledge is power' বাক্যে কোনো modifier না থাকায় Rule 15 অনুযায়ী 'It is knowledge which is power.' cleft কাঠামো ব্যবহার করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_34",
        "orderInRule": 4,
        "sourceSection": "rC3",
        "sourceNo": 34,
        "ref": "42 (c) Dinajpur-2016",
        "shortAnswer": "It was at … that",
        "questionText": "He was born at Cumberland on April 4, 1770.",
        "answerText": "It was at Cumberland that he was born on April 4, 1770.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He was born "
          },
          {
            "t": "mk",
            "w": "at Cumberland",
            "pos": "স্থান",
            "ans": false
          },
          {
            "t": "text",
            "v": " on April 4, 1770."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "It was at Cumberland that",
            "pos": "Cleft (It was…that)",
            "ans": true
          },
          {
            "t": "text",
            "v": " he was born on April 4, 1770."
          }
        ],
        "questionBn": "তিনি 4 এপ্রিল, 1770 সালে কাম্বারল্যান্ডে জন্মগ্রহণ করেন।",
        "answerBn": "এটি কাম্বারল্যান্ডে ছিল যে তিনি 4 এপ্রিল, 1770 সালে জন্মগ্রহণ করেছিলেন। =এটা ছিল",
        "pdfAlts": [
          {
            "text": "It is Cumberland where he was born on April 4, 1770.",
            "note": "মূল PDF-এ 'was'-এর বদলে 'is' ছাপা হয়েছে"
          },
          {
            "text": "Cumberland is the place where he was born on April 4, 1770.",
            "note": ""
          }
        ],
        "explanationBn": "জন্মস্থান 'at Cumberland' পদের ওপর জোর দিতে এবং মূল verb 'was born' past tense হওয়ায় Rule 15 অনুসারে 'It was at Cumberland that he was born on April 4, 1770.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC4_4",
        "orderInRule": 5,
        "sourceSection": "rC4",
        "sourceNo": 4,
        "ref": "17 (g) Dinajpur-2025",
        "shortAnswer": "It is … who are",
        "questionText": "Our students are going to practice English more and more.",
        "answerText": "It is our students who are going to practice English more and more.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Our students",
            "pos": "Subject",
            "ans": false
          },
          {
            "t": "text",
            "v": " are going to practice English more and more."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "It is our students who",
            "pos": "Cleft (It is…who)",
            "ans": true
          },
          {
            "t": "text",
            "v": " are going to practice English more and more."
          }
        ],
        "questionBn": "আমাদের শিক্ষার্থীরা আরও বেশি করে ইংরেজি চর্চা করতে যাচ্ছে।",
        "answerBn": "এটা আমাদের ছাত্র যারা আরো এবং আরো ইংরেজি চর্চা যাচ্ছে.",
        "pdfAlts": [],
        "explanationBn": "মূল HTML-এ এটি অন্য রুলে ছিল, কিন্তু ব্যাকরণগতভাবে এটি একটি Cleft বাক্য! ব্যক্তিবাচক subject 'Our students'-এর ওপর জোর দিতে Rule 15 অনুযায়ী 'It is our students who are going to practice...' করা হয়েছে।",
        "reclassifiedNote": "মূল HTML-এ এটি অন্য রুলে ('rC4') ছিল; ব্যাকরণগত মিলের কারণে এখানে Cleft নিয়মে আলাদা করা হয়েছে।"
      }
    ]
  },
  {
    "id": "C10",
    "code": "C-10",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "Subject: Adj + Noun / The + Adj → Noun / Those + who/which + be + Adj",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 9",
    "pdfPage": "পৃষ্ঠা ৮",
    "formula": "Adj + noun + verb … → Noun + who/which + be + adj + verb … | The + adj → Those who are + adj",
    "summaryBn": "Subject-এ থাকা 'adjective + noun' অথবা শ্রেণিবাচক 'The + adjective' ভেঙে 'who/which + be + adjective' relative clause তৈরি করতে হয়।",
    "whyChangedBn": "Subject অংশের adjective-টি একটি noun-কে সংক্ষিপ্তভাবে বর্ণনা করছিল। Complex বাক্যে রূপান্তর করতে সেই adjective-টিকে একটি subordinate relative clause-এ সম্প্রসারিত করা হয়েছে।",
    "trapNoteBn": "ব্যক্তির ক্ষেত্রে 'who', বস্তু/ধারণার ক্ষেত্রে 'which', এবং 'The + adj' (plural শ্রেণি) হলে 'Those who are + adj' বসবে।",
    "count": 9,
    "examples": [
      {
        "id": "rC3_4",
        "orderInRule": 1,
        "sourceSection": "rC3",
        "sourceNo": 4,
        "ref": "7 (g) Barishal-2026",
        "shortAnswer": "which is regular",
        "questionText": "Regular self-study can make you successful in school and in life.",
        "answerText": "Self-study which is regular can make you successful in school and in life.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Regular self-study",
            "pos": "Adj + Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " can make you successful in school and in life."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Self-study which is regular",
            "pos": "which + be + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " can make you successful in school and in life."
          }
        ],
        "questionBn": "নিয়মিত স্ব-অধ্যয়ন আপনাকে স্কুলে এবং জীবনে সফল করতে পারে।",
        "answerBn": "নিয়মিত স্ব-অধ্যয়ন আপনাকে স্কুলে এবং জীবনে সফল করতে পারে।",
        "pdfAlts": [
          {
            "text": "It is regular self-study which can make you successful in school and in life.",
            "note": ""
          }
        ],
        "explanationBn": "Subject-এর adjective 'Regular'-কে আলাদা করতে Simple to Complex Rule 9 অনুযায়ী 'Regular self-study' ভেঙে 'Self-study which is regular' relative clause করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_8",
        "orderInRule": 2,
        "sourceSection": "rC3",
        "sourceNo": 8,
        "ref": "11 (d) Rajshahi-2025; Chattogram-2017; Sylhet-2024",
        "shortAnswer": "Those who are",
        "questionText": "The idle always lag behind.",
        "answerText": "Those who are idle always lag behind.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "The idle",
            "pos": "The + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " always lag behind."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Those who are idle",
            "pos": "Those who are + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " always lag behind."
          }
        ],
        "questionBn": "অলস সবসময় পিছিয়ে থাকে।",
        "answerBn": "যারা অলস তারা সবসময় পিছিয়ে থাকে।",
        "pdfAlts": [],
        "explanationBn": "শ্রেণিবাচক 'The idle' (Rajshahi-2025/Chattogram-2017/Sylhet-2024) অর্থ 'অলস ব্যক্তিরা'। Rule 9 অনুযায়ী 'The idle' বদলে 'Those who are idle' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_9",
        "orderInRule": 3,
        "sourceSection": "rC3",
        "sourceNo": 9,
        "ref": "12 (d) Jashore-2025",
        "shortAnswer": "Those who are",
        "questionText": "The idle always lag behind.",
        "answerText": "Those who are idle always lag behind.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "The idle",
            "pos": "The + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " always lag behind."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Those who are idle",
            "pos": "Those who are + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " always lag behind."
          }
        ],
        "questionBn": "অলস সবসময় পিছিয়ে থাকে।",
        "answerBn": "যারা অলস তারা সবসময় পিছিয়ে থাকে।",
        "pdfAlts": [],
        "explanationBn": "Jashore-2025 বোর্ডের এই প্রশ্নেও 'The idle' পুরো অলস শ্রেণিকে বোঝাচ্ছে। Rule 9 অনুযায়ী plural pronoun 'Those' এনে 'Those who are idle always lag behind.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_10",
        "orderInRule": 4,
        "sourceSection": "rC3",
        "sourceNo": 10,
        "ref": "14 (j) Chattogram-2025",
        "shortAnswer": "who are",
        "questionText": "The evil minded leaders must be avoided.",
        "answerText": "The leaders who are evil minded must be avoided.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "The evil minded leaders",
            "pos": "Adj + Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " must be avoided."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "The leaders who are evil minded",
            "pos": "who + be + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " must be avoided."
          }
        ],
        "questionBn": "দুষ্ট মনের নেতাদের এড়িয়ে চলতে হবে।",
        "answerBn": "দুষ্ট মনের নেতাদের এড়িয়ে চলতে হবে। =যারা",
        "pdfAlts": [],
        "explanationBn": "Subject-এ থাকা 'The evil minded leaders'-এর modifier 'evil minded'-কে আলাদা করে Rule 9 অনুসারে 'The leaders who are evil minded' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_11",
        "orderInRule": 5,
        "sourceSection": "rC3",
        "sourceNo": 11,
        "ref": "15 (d) Sylhet-2025",
        "shortAnswer": "Those who are",
        "questionText": "The idle always lag behind.",
        "answerText": "Those who are idle always lag behind.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "The idle",
            "pos": "The + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " always lag behind."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Those who are idle",
            "pos": "Those who are + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " always lag behind."
          }
        ],
        "questionBn": "অলস সবসময় পিছিয়ে থাকে।",
        "answerBn": "যারা অলস তারা সবসময় পিছিয়ে থাকে।",
        "pdfAlts": [],
        "explanationBn": "Sylhet-2025 বোর্ডের এই প্রশ্নে 'The idle'-কে Rule 9 অনুযায়ী plural শ্রেণিবাচক relative clause 'Those who are idle' করে Complex বানানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_21",
        "orderInRule": 6,
        "sourceSection": "rC3",
        "sourceNo": 21,
        "ref": "28 (j) Rajshahi-2023",
        "shortAnswer": "who is",
        "questionText": "An honest man is free from greed.",
        "answerText": "A man who is honest is free from greed.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "An honest man",
            "pos": "Adj + Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " is free from greed."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "A man who is honest",
            "pos": "who + be + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " is free from greed."
          }
        ],
        "questionBn": "একজন সৎ মানুষ লোভ মুক্ত।",
        "answerBn": "যে মানুষ সৎ সে লোভ মুক্ত। =কে",
        "pdfAlts": [
          {
            "text": "The man who is honest is free from greed.",
            "note": ""
          }
        ],
        "explanationBn": "Subject-এ 'An honest man' আছে। Simple to Complex Rule 9 অনুযায়ী adjective 'honest'-কে আলাদা করে 'A man who is honest' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_27",
        "orderInRule": 7,
        "sourceSection": "rC3",
        "sourceNo": 27,
        "ref": "37 (d) Rajshahi-2016",
        "shortAnswer": "who was",
        "questionText": "The first friend climbed up a tree.",
        "answerText": "The friend who was the first climbed up a tree.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "The first friend",
            "pos": "Adj + Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " climbed up a tree."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "The friend who was the first",
            "pos": "who + be + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " climbed up a tree."
          }
        ],
        "questionBn": "প্রথম বন্ধুটি একটি গাছে উঠেছিল।",
        "answerBn": "যে বন্ধুটি প্রথম সে গাছে উঠেছিল। =কে ছিল",
        "pdfAlts": [
          {
            "text": "It was the first friend who climbed up a tree.",
            "note": ""
          }
        ],
        "explanationBn": "Subject-এ 'The first friend' এবং মূল verb 'climbed' past tense-এ। তাই Rule 9 অনুসারে 'The friend who was the first' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_30",
        "orderInRule": 8,
        "sourceSection": "rC3",
        "sourceNo": 30,
        "ref": "39 (c) Chattogram-2016",
        "shortAnswer": "who is",
        "questionText": "An industrious man will shine in life.",
        "answerText": "A man who is industrious will shine in life.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "An industrious man",
            "pos": "Adj + Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " will shine in life."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "A man who is industrious",
            "pos": "who + be + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " will shine in life."
          }
        ],
        "questionBn": "একজন পরিশ্রমী মানুষ জীবনে উজ্জ্বল হবে।",
        "answerBn": "একজন পরিশ্রমী মানুষ জীবনে উজ্জ্বল হবে। =কে",
        "pdfAlts": [],
        "explanationBn": "Subject-এ 'An industrious man' আছে। Rule 9 অনুযায়ী adjective 'industrious'-কে relative clause-এ নিয়ে 'A man who is industrious' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_31",
        "orderInRule": 9,
        "sourceSection": "rC3",
        "sourceNo": 31,
        "ref": "39 (j) Chattogram-2016",
        "shortAnswer": "who works hard … who is",
        "questionText": "A hard-working man is healthier than an idle man.",
        "answerText": "A man who works hard is healthier than a man who is idle.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "A hard-working man",
            "pos": "Adj + Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " is healthier than "
          },
          {
            "t": "mk",
            "w": "an idle man",
            "pos": "Adj + Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "A man who works hard",
            "pos": "who + verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " is healthier than "
          },
          {
            "t": "mk",
            "w": "a man who is idle",
            "pos": "who + be + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "একজন পরিশ্রমী মানুষ একজন অলস মানুষের চেয়ে সুস্থ।",
        "answerBn": "একজন মানুষ যে কঠোর পরিশ্রম করে সে একজন অলস মানুষের চেয়ে সুস্থ।",
        "pdfAlts": [
          {
            "text": "A man who is hard-working is healthier than an idle man.",
            "note": ""
          }
        ],
        "explanationBn": "এখানে subject ও তুলনামূলক object দুই জায়গাতেই adj + noun ('A hard-working man', 'an idle man') আছে। Rule 9 ও Rule 6 একত্রে প্রয়োগ করে 'A man who works hard' এবং 'a man who is idle' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C11",
    "code": "C-11",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "Object / Complement: Adj + Noun → Noun + who/which + be + Adj",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 6",
    "pdfPage": "পৃষ্ঠা ৮",
    "formula": "… adj + noun → … noun + who/which + be + adj",
    "summaryBn": "বাক্যের object বা complement অংশে থাকা 'adjective + noun' (বা 'one of the + superlative + plural noun') ভেঙে relative pronoun + be + adj করতে হয়।",
    "whyChangedBn": "মূল Simple বাক্যে adjective-টি noun-এর আগে বসেই অর্থ প্রকাশ করছিল। একটি subordinate clause তৈরি করে Complex করতে adjective-টিকে relative clause-এ সরিয়ে নেওয়া হয়েছে।",
    "trapNoteBn": "'one of the + plural noun' কাঠামোতে noun-টি plural বলে relative pronoun-এর পর 'are' বসবে ('which are')।",
    "count": 7,
    "examples": [
      {
        "id": "rC3_3",
        "orderInRule": 1,
        "sourceSection": "rC3",
        "sourceNo": 3,
        "ref": "5 (i) Chattogram-2026",
        "shortAnswer": "which is",
        "questionText": "Dhaka stands on the famous Buriganga river.",
        "answerText": "Dhaka stands on the river which is famous as the Buriganga.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Dhaka stands on "
          },
          {
            "t": "mk",
            "w": "the famous Buriganga river",
            "pos": "Adj + Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Dhaka stands on "
          },
          {
            "t": "mk",
            "w": "the river which is famous as the Buriganga",
            "pos": "which + be + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "ঢাকা বিখ্যাত বুড়িগঙ্গা নদীর তীরে দাঁড়িয়ে আছে।",
        "answerBn": "ঢাকা বুড়িগঙ্গা নামে বিখ্যাত নদীর উপর দাঁড়িয়ে আছে।",
        "pdfAlts": [
          {
            "text": "Dhaka stands on the Buriganga which is a famous river.",
            "note": ""
          }
        ],
        "explanationBn": "Object-এর 'the famous Buriganga river' অংশটিকে Simple to Complex Rule 6 অনুসারে ভেঙে 'the river which is famous as the Buriganga' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_6",
        "orderInRule": 2,
        "sourceSection": "rC3",
        "sourceNo": 6,
        "ref": "9 (d) Mymensingh-2026",
        "shortAnswer": "which is",
        "questionText": "Successful people use their time in the most beneficial way.",
        "answerText": "Successful people use their time in the way which is the most beneficial.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Successful people use their time in "
          },
          {
            "t": "mk",
            "w": "the most beneficial way",
            "pos": "Adj + Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Successful people use their time in "
          },
          {
            "t": "mk",
            "w": "the way which is the most beneficial",
            "pos": "which + be + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "সফল ব্যক্তিরা তাদের সময়কে সবচেয়ে উপকারী উপায়ে ব্যবহার করেন।",
        "answerBn": "সফল ব্যক্তিরা তাদের সময়কে সেভাবে ব্যবহার করেন যা সবচেয়ে উপকারী।",
        "pdfAlts": [
          {
            "text": "The people who are successful use their time in the most beneficial way.",
            "note": ""
          }
        ],
        "explanationBn": "Prepositional object 'in the most beneficial way'-এর superlative adjective-কে Rule 6 অনুযায়ী ভেঙে 'in the way which is the most beneficial' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_12",
        "orderInRule": 3,
        "sourceSection": "rC3",
        "sourceNo": 12,
        "ref": "15 (g) Sylhet-2025",
        "shortAnswer": "who works hard",
        "questionText": "The light of prosperity can be seen by a hard-working person.",
        "answerText": "The light of prosperity can be seen by a person who works hard.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The light of prosperity can be seen by "
          },
          {
            "t": "mk",
            "w": "a hard-working person",
            "pos": "Adj + Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The light of prosperity can be seen by "
          },
          {
            "t": "mk",
            "w": "a person who works hard",
            "pos": "who + verb",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "পরিশ্রমী ব্যক্তির দ্বারা সমৃদ্ধির আলো দেখা যায়।",
        "answerBn": "পরিশ্রমী ব্যক্তিই সমৃদ্ধির আলো দেখতে পান।",
        "pdfAlts": [
          {
            "text": "The light of prosperity can be seen by a person who is hard-working.",
            "note": ""
          }
        ],
        "explanationBn": "Passive agent 'by a hard-working person'-কে Rule 6 অনুযায়ী ভেঙে 'by a person who works hard' (PDF বিকল্পে 'who is hard-working') করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_16",
        "orderInRule": 4,
        "sourceSection": "rC3",
        "sourceNo": 16,
        "ref": "23 (h) Chattogram-2024; Barishal-2019",
        "shortAnswer": "which are",
        "questionText": "E-commerce has become one of the most popular topics to the customers.",
        "answerText": "E-commerce has become one of the topics which are most popular to the customers.",
        "questionTokens": [
          {
            "t": "text",
            "v": "E-commerce has become one of "
          },
          {
            "t": "mk",
            "w": "the most popular topics",
            "pos": "Adj + Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " to the customers."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "E-commerce has become one of "
          },
          {
            "t": "mk",
            "w": "the topics which are most popular",
            "pos": "which + are + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " to the customers."
          }
        ],
        "questionBn": "ই-কমার্স গ্রাহকদের কাছে অন্যতম জনপ্রিয় বিষয় হয়ে উঠেছে।",
        "answerBn": "ই-কমার্স এমন একটি বিষয় হয়ে উঠেছে যা গ্রাহকদের কাছে সবচেয়ে জনপ্রিয়। =যেগুলো",
        "pdfAlts": [
          {
            "text": "It is e-commerce which has become one of the most popular topics to the customers.",
            "note": ""
          }
        ],
        "explanationBn": "Complement অংশে 'one of the most popular topics' থাকায় Rule 6 অনুযায়ী plural noun 'topics'-এর সাথে 'which are most popular' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_17",
        "orderInRule": 5,
        "sourceSection": "rC3",
        "sourceNo": 17,
        "ref": "24 (a) Barishal-2024",
        "shortAnswer": "which are",
        "questionText": "The Padma is one of the mightiest rivers of Bangladesh.",
        "answerText": "The Padma is one of the rivers which are the mightiest in Bangladesh.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The Padma is one of "
          },
          {
            "t": "mk",
            "w": "the mightiest rivers",
            "pos": "Adj + Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " of Bangladesh."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The Padma is one of "
          },
          {
            "t": "mk",
            "w": "the rivers which are the mightiest",
            "pos": "which + are + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " in Bangladesh."
          }
        ],
        "questionBn": "পদ্মা বাংলাদেশের অন্যতম শক্তিশালী নদী।",
        "answerBn": "পদ্মা বাংলাদেশের সবচেয়ে শক্তিশালী নদীগুলির মধ্যে একটি। =যেগুলো",
        "pdfAlts": [
          {
            "text": "It is the Padma which is one of the mightiest rivers of Bangladesh.",
            "note": ""
          }
        ],
        "explanationBn": "Complement-এ 'one of the mightiest rivers' আছে। Rule 6 অনুযায়ী plural noun 'rivers'-এর পর 'which are the mightiest' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_19",
        "orderInRule": 6,
        "sourceSection": "rC3",
        "sourceNo": 19,
        "ref": "26 (a) Mymensingh-2024",
        "shortAnswer": "which are",
        "questionText": "Corruption is one of the worst evils.",
        "answerText": "Corruption is one of the evils which are the worst.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Corruption is one of "
          },
          {
            "t": "mk",
            "w": "the worst evils",
            "pos": "Adj + Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Corruption is one of "
          },
          {
            "t": "mk",
            "w": "the evils which are the worst",
            "pos": "which + are + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "দুর্নীতি অন্যতম খারাপ কাজ।",
        "answerBn": "দুর্নীতি অন্যতম খারাপ যা সবচেয়ে খারাপ। =যেগুলো",
        "pdfAlts": [
          {
            "text": "It is corruption which is one of the worst evils.",
            "note": ""
          }
        ],
        "explanationBn": "Complement-এ 'one of the worst evils' থাকায় Rule 6 অনুযায়ী plural noun 'evils'-এর পর 'which are the worst' ব্যবহার করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_33",
        "orderInRule": 7,
        "sourceSection": "rC3",
        "sourceNo": 33,
        "ref": "41 (j) Barishal-2016",
        "shortAnswer": "which is",
        "questionText": "Dhaka is the most risky city in the earthquake zone.",
        "answerText": "Dhaka is the city which is the most risky in the earthquake zone.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Dhaka is "
          },
          {
            "t": "mk",
            "w": "the most risky city",
            "pos": "Adj + Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " in the earthquake zone."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Dhaka is "
          },
          {
            "t": "mk",
            "w": "the city which is the most risky",
            "pos": "which + is + adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " in the earthquake zone."
          }
        ],
        "questionBn": "ভূমিকম্প অঞ্চলের সবচেয়ে ঝুঁকিপূর্ণ শহর ঢাকা।",
        "answerBn": "ভূমিকম্প অঞ্চলের মধ্যে সবচেয়ে ঝুঁকিপূর্ণ শহর ঢাকা। =যা",
        "pdfAlts": [
          {
            "text": "It is Dhaka which is the most risky city in the earthquake zone.",
            "note": ""
          }
        ],
        "explanationBn": "Complement-এ 'the most risky city' থাকায় Rule 6 অনুযায়ী 'the city which is the most risky' relative clause তৈরি করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C12",
    "code": "C-12",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "Noun Subject / Appositive সম্প্রসারণ → Noun + who + be + Noun",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 9 (Noun / Appositive রূপ)",
    "pdfPage": "পৃষ্ঠা ৮",
    "formula": "Noun/Appositive → Noun + who + is/was/were + noun phrase",
    "summaryBn": "ব্যক্তিবাচক noun বা appositive phrase-কে Complex করতে 'who + tense-অনুযায়ী be verb' দিয়ে একটি relative clause তৈরি করতে হয়।",
    "whyChangedBn": "'A liar', 'two friends' কিংবা appositive 'one of my cousins' অংশগুলোতে আলাদা verb ছিল না। Complex করতে relative pronoun 'who' ও be verb এনে subordinate clause গঠন করা হয়েছে।",
    "trapNoteBn": "বাক্য past tense ('were passing') হলে 'were' এবং present হলে 'is' বসাবে; non-defining appositive-এ কমা দুপাশে থাকবে।",
    "count": 3,
    "examples": [
      {
        "id": "rC3_24",
        "orderInRule": 1,
        "sourceSection": "rC3",
        "sourceNo": 24,
        "ref": "34 (f) Dinajpur-2023",
        "shortAnswer": "who is",
        "questionText": "A liar can't succeed in life.",
        "answerText": "A man who is a liar can't succeed in life.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "A liar",
            "pos": "Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " can't succeed in life."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "A man who is a liar",
            "pos": "who + is + noun",
            "ans": true
          },
          {
            "t": "text",
            "v": " can't succeed in life."
          }
        ],
        "questionBn": "মিথ্যাবাদী জীবনে সফল হতে পারে না।",
        "answerBn": "যে ব্যক্তি মিথ্যাবাদী সে জীবনে সফল হতে পারে না। =কে",
        "pdfAlts": [
          {
            "text": "One who is a liar can't succeed in life.",
            "note": ""
          }
        ],
        "explanationBn": "'A liar' একটি ব্যক্তিবাচক noun subject। সেটিকে সম্প্রসারিত করে Rule 9-এর noun রূপ অনুযায়ী 'A man who is a liar' (PDF বিকল্পে 'One who is a liar') করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_26",
        "orderInRule": 2,
        "sourceSection": "rC3",
        "sourceNo": 26,
        "ref": "37 (a) Rajshahi-2016",
        "shortAnswer": "who were friends",
        "questionText": "Once upon a time two friends were passing by a forest.",
        "answerText": "Once upon a time two persons who were friends were passing by a forest.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Once upon a time "
          },
          {
            "t": "mk",
            "w": "two friends",
            "pos": "Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " were passing by a forest."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Once upon a time "
          },
          {
            "t": "mk",
            "w": "two persons who were friends",
            "pos": "who + were + noun",
            "ans": true
          },
          {
            "t": "text",
            "v": " were passing by a forest."
          }
        ],
        "questionBn": "একবার দুই বন্ধু এক বনের পাশ দিয়ে যাচ্ছিল।",
        "answerBn": "একবার এক বনের পাশ দিয়ে যাচ্ছিল দুজন বন্ধু।",
        "pdfAlts": [
          {
            "text": "Once upon a time there were two friends who were passing by a forest.",
            "note": ""
          }
        ],
        "explanationBn": "'two friends' noun subject-টিকে এবং past tense ('were passing') অনুযায়ী Rule 9-এর noun রূপে 'two persons who were friends' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_28",
        "orderInRule": 3,
        "sourceSection": "rC3",
        "sourceNo": 28,
        "ref": "38 (a) Cumilla-2016",
        "shortAnswer": "who is",
        "questionText": "Mr. Rahim, one of my cousins, is a good teacher.",
        "answerText": "Mr. Rahim, who is one of my cousins, is a good teacher.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Mr. Rahim, "
          },
          {
            "t": "mk",
            "w": "one of my cousins",
            "pos": "Appositive",
            "ans": false
          },
          {
            "t": "text",
            "v": ", is a good teacher."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Mr. Rahim, "
          },
          {
            "t": "mk",
            "w": "who is one of my cousins",
            "pos": "who + is + noun",
            "ans": true
          },
          {
            "t": "text",
            "v": ", is a good teacher."
          }
        ],
        "questionBn": "রহিম সাহেব, আমার এক কাজিন, একজন ভালো শিক্ষক।",
        "answerBn": "রহিম সাহেব, যিনি আমার কাজিনদের একজন, একজন ভালো শিক্ষক। =কে",
        "pdfAlts": [],
        "explanationBn": "Subject-এর পর কমায় থাকা appositive 'one of my cousins'-কে Rule 9 অনুযায়ী non-defining relative clause 'who is one of my cousins,' করে Complex বানানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C13",
    "code": "C-13",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "Present Participle (V-ing) Phrase → Relative Pronoun + Verb",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 4 ও Rule 5",
    "pdfPage": "পৃষ্ঠা ৭–৮",
    "formula": "Noun + V-ing … → Noun + who/which + finite verb …",
    "summaryBn": "কোনো noun-কে বিশেষায়িত করা active Present Participle (V-ing) phrase-কে 'who/which + tense-অনুযায়ী finite verb' relative clause-এ বদলাতে হয়।",
    "whyChangedBn": "Noun-এর সাথে যুক্ত 'falling', 'transmitting', 'living' শব্দগুলো non-finite participle ছিল। Complex করতে relative pronoun এনে সেগুলোকে পূর্ণাঙ্গ finite verb clause করা হয়েছে।",
    "trapNoteBn": "Subject singular হলে verb-এ s/es ('transmits') এবং plural হলে base verb ('fall', 'live') বসবে।",
    "count": 3,
    "examples": [
      {
        "id": "rC3_2",
        "orderInRule": 1,
        "sourceSection": "rC3",
        "sourceNo": 2,
        "ref": "3 (g) Jashore-2026",
        "shortAnswer": "which fall",
        "questionText": "The sound of raindrops falling on leaves makes the day magical.",
        "answerText": "The sound of raindrops which fall on leaves makes the day magical.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The sound of raindrops "
          },
          {
            "t": "mk",
            "w": "falling",
            "pos": "V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " on leaves makes the day magical."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The sound of raindrops "
          },
          {
            "t": "mk",
            "w": "which fall",
            "pos": "which + verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " on leaves makes the day magical."
          }
        ],
        "questionBn": "পাতায় বৃষ্টির ফোঁটার শব্দ দিনটিকে মায়াবী করে তোলে।",
        "answerBn": "পাতায় ঝরে পড়া বৃষ্টির ফোঁটার শব্দ দিনটিকে মায়াবী করে তোলে। =যা পড়ে",
        "pdfAlts": [],
        "explanationBn": "'raindrops falling on leaves' অংশে active participle 'falling' আছে। Simple to Complex Rule 4 অনুযায়ী 'raindrops' (plural) অনুযায়ী 'which fall on leaves' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_14",
        "orderInRule": 2,
        "sourceSection": "rC3",
        "sourceNo": 14,
        "ref": "23 (b) Chattogram-2024; Barishal-2019",
        "shortAnswer": "which transmits",
        "questionText": "It is a speedy transmitting system of information.",
        "answerText": "It is a system which transmits information speedily.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "a speedy transmitting system of information",
            "pos": "Participle phrase",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "a system which transmits information speedily",
            "pos": "which + verb",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "এটি তথ্যের একটি দ্রুত ট্রান্সমিটিং সিস্টেম।",
        "answerBn": "এটি একটি সিস্টেম যা দ্রুত তথ্য প্রেরণ করে।",
        "pdfAlts": [
          {
            "text": "It is a transmitting system of information that is speedy.",
            "note": ""
          },
          {
            "text": "It is a speedy system that transmits information.",
            "note": ""
          }
        ],
        "explanationBn": "'a speedy transmitting system of information' phrase-টিকে Rule 4 অনুযায়ী ভেঙে 'a system which transmits information speedily' (speedy → adverb speedily) করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_32",
        "orderInRule": 3,
        "sourceSection": "rC3",
        "sourceNo": 32,
        "ref": "41 (e) Barishal-2016",
        "shortAnswer": "who live",
        "questionText": "People living in the high land can escape flood.",
        "answerText": "People who live in the high land can escape flood.",
        "questionTokens": [
          {
            "t": "text",
            "v": "People "
          },
          {
            "t": "mk",
            "w": "living",
            "pos": "V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " in the high land can escape flood."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "People "
          },
          {
            "t": "mk",
            "w": "who live",
            "pos": "who + verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " in the high land can escape flood."
          }
        ],
        "questionBn": "উঁচু জমিতে বসবাসকারী মানুষ বন্যা থেকে রক্ষা পেতে পারে।",
        "answerBn": "উঁচু জমিতে বসবাসকারী লোকেরা বন্যা থেকে রক্ষা পেতে পারে।",
        "pdfAlts": [],
        "explanationBn": "'People living in the high land' অংশে active participle 'living' আছে। Rule 4 অনুযায়ী 'People' (plural ব্যক্তি) হওয়ায় 'who live in the high land' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C14",
    "code": "C-14",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "Past Participle (Passive V3) → Relative Pronoun + be + V3",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 4 (Passive রূপ)",
    "pdfPage": "পৃষ্ঠা ৭–৮",
    "formula": "Noun + V3 + by … → Noun + which/who + is/are/was/were + V3 + by …",
    "summaryBn": "Noun-এর পরে passive Past Participle (V3) থাকলে noun-এর পরে 'which/who + tense ও number অনুযায়ী be verb + V3' বসাতে হয়।",
    "whyChangedBn": "'The programmes telecast by television' অংশে 'telecast' ছিল reduced passive participle। Complex করতে 'which are' যোগ করে পূর্ণাঙ্গ passive relative clause করা হয়েছে।",
    "trapNoteBn": "'programmes' plural ও মূল verb 'are' present tense বলে অবশ্যই 'which are telecast' হবে।",
    "count": 1,
    "examples": [
      {
        "id": "rC3_35",
        "orderInRule": 1,
        "sourceSection": "rC3",
        "sourceNo": 35,
        "ref": "43 (f) Dhaka-2015",
        "shortAnswer": "which are telecast",
        "questionText": "The programmes telecast by television are very interesting.",
        "answerText": "The programmes which are telecast by television are very interesting.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The programmes "
          },
          {
            "t": "mk",
            "w": "telecast",
            "pos": "V3 (Passive)",
            "ans": false
          },
          {
            "t": "text",
            "v": " by television are very interesting."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The programmes "
          },
          {
            "t": "mk",
            "w": "which are telecast",
            "pos": "which + are + V3",
            "ans": true
          },
          {
            "t": "text",
            "v": " by television are very interesting."
          }
        ],
        "questionBn": "টেলিভিশনে প্রচারিত অনুষ্ঠানগুলো খুবই আকর্ষণীয়।",
        "answerBn": "টেলিভিশনে প্রচারিত অনুষ্ঠানগুলো খুবই আকর্ষণীয়। =যেগুলো সম্প্রচার করা হয়",
        "pdfAlts": [],
        "explanationBn": "'The programmes telecast by television' অংশে 'telecast' হলো passive Past Participle। Simple to Complex Rule 4 অনুযায়ী 'programmes' (plural, present) দেখে 'which are telecast' বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C15",
    "code": "C-15",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "Prepositional / সময়বাচক Phrase → Relative Clause (which / in which)",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 4 (ভাবগত সম্প্রসারণ)",
    "pdfPage": "পৃষ্ঠা ৭–৮",
    "formula": "Noun + through the use of X → Noun + which use X | Our present house → The house in which we live now",
    "summaryBn": "'through the use of' বা 'Our present house'-এর মতো সংক্ষিপ্ত phrase-কে অর্থ অক্ষুণ্ণ রেখে 'which' বা 'in which' যুক্ত relative clause-এ সম্প্রসারিত করতে হয়।",
    "whyChangedBn": "মূল Simple বাক্যের phrase-টির ভেতরে লুকিয়ে থাকা কাজটিকে ('internet ব্যবহার করে' / 'যেখানে আমরা এখন থাকি') একটি স্পষ্ট subordinate relative clause হিসেবে প্রকাশ করা হয়েছে।",
    "trapNoteBn": "বাসস্থান বা স্থানের ক্ষেত্রে 'in which' (অর্থাৎ 'where') এবং বস্তু/প্রতিষ্ঠান হলে 'which' ব্যবহার করবে।",
    "count": 2,
    "examples": [
      {
        "id": "rC3_15",
        "orderInRule": 1,
        "sourceSection": "rC3",
        "sourceNo": 15,
        "ref": "23 (e) Chattogram-2024; Barishal-2019",
        "shortAnswer": "which use",
        "questionText": "Many educational institutions are greatly benefited through the use of internet.",
        "answerText": "Many educational institutions which use internet are greatly benefited.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Many educational institutions are greatly benefited "
          },
          {
            "t": "mk",
            "w": "through the use of internet",
            "pos": "Prep phrase",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Many educational institutions "
          },
          {
            "t": "mk",
            "w": "which use internet",
            "pos": "which + verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " are greatly benefited."
          }
        ],
        "questionBn": "ইন্টারনেট ব্যবহারের মাধ্যমে অনেক শিক্ষা প্রতিষ্ঠান ব্যাপকভাবে উপকৃত হয়।",
        "answerBn": "ইন্টারনেট ব্যবহার করে এমন অনেক শিক্ষা প্রতিষ্ঠান ব্যাপকভাবে উপকৃত হয়।",
        "pdfAlts": [
          {
            "text": "There are many educational institutions that are greatly benefited though the use of internet.",
            "note": "মূল PDF-এ 'though' ছাপা হয়েছে (সঠিক: 'through'"
          }
        ],
        "explanationBn": "'through the use of internet' phrase-টির অর্থ প্রকাশ করতে Simple to Complex Rule 4-এর ভাবগত সম্প্রসারণে 'Many educational institutions which use internet are greatly benefited.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_23",
        "orderInRule": 2,
        "sourceSection": "rC3",
        "sourceNo": 23,
        "ref": "32 (d) Sylhet-2023",
        "shortAnswer": "in which we live now",
        "questionText": "Our present house suits us.",
        "answerText": "The house in which we live now suits us.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Our present house",
            "pos": "Noun phrase",
            "ans": false
          },
          {
            "t": "text",
            "v": " suits us."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "The house in which we live now",
            "pos": "in which + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": " suits us."
          }
        ],
        "questionBn": "আমাদের বর্তমান বাড়ি আমাদের জন্য উপযুক্ত।",
        "answerBn": "আমরা যে বাড়িতে থাকি তা এখন আমাদের জন্য উপযুক্ত।",
        "pdfAlts": [
          {
            "text": "The house in which we live at present suits us.",
            "note": ""
          }
        ],
        "explanationBn": "'Our present house' বলতে বোঝায় 'আমরা এখন যে বাড়িতে থাকি'। তাই Simple to Complex Rule 4-এর সম্প্রসারিত রূপে 'The house in which we live now suits us.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C16",
    "code": "C-16",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "to + V1 (কর্তব্য / ইচ্ছা / আদেশ) → that + Subject + should + V1",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 11 ও Rule 16(a)",
    "pdfPage": "পৃষ্ঠা ৯",
    "formula": "… obj/duty + to + V1 → … that + subject + should + V1",
    "summaryBn": "কর্তব্য, ইচ্ছা বা আদেশমূলক বাক্যে 'to + V1' infinitive থাকলে 'that + প্রাসঙ্গিক subject + should + V1' noun clause তৈরি করতে হয়।",
    "whyChangedBn": "'to preserve', 'to be', 'to tell' infinitive-গুলো একক verb-এ উদ্দেশ্য/দায়িত্ব প্রকাশ করছিল। Complex করতে 'that' conjunction ও modal 'should' দিয়ে পূর্ণাঙ্গ subordinate clause বানানো হয়েছে।",
    "trapNoteBn": "'should'-এর পরে সর্বদা verb-এর base form (V1) বসবে।",
    "count": 3,
    "examples": [
      {
        "id": "rC3_5",
        "orderInRule": 1,
        "sourceSection": "rC3",
        "sourceNo": 5,
        "ref": "8 (h) Dinajpur-2026",
        "shortAnswer": "that we should",
        "questionText": "It is our moral duty to preserve birds.",
        "answerText": "It is our moral duty that we should preserve birds.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is our moral duty "
          },
          {
            "t": "mk",
            "w": "to preserve",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " birds."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It is our moral duty "
          },
          {
            "t": "mk",
            "w": "that we should preserve",
            "pos": "that + should + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " birds."
          }
        ],
        "questionBn": "পাখি রক্ষা করা আমাদের নৈতিক দায়িত্ব।",
        "answerBn": "পাখি রক্ষা করা আমাদের নৈতিক দায়িত্ব।",
        "pdfAlts": [],
        "explanationBn": "'It is our moral duty to preserve birds' বাক্যে নৈতিক কর্তব্য বোঝাতে 'to preserve' আছে। Simple to Complex Rule 16(a) অনুযায়ী 'that we should preserve birds' noun clause করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_29",
        "orderInRule": 2,
        "sourceSection": "rC3",
        "sourceNo": 29,
        "ref": "38 (c) Cumilla-2016",
        "shortAnswer": "that his students should be",
        "questionText": "He wants his students to be good citizens.",
        "answerText": "He wants that his students should be good citizens.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He wants "
          },
          {
            "t": "mk",
            "w": "his students to be",
            "pos": "obj + to be",
            "ans": false
          },
          {
            "t": "text",
            "v": " good citizens."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He wants "
          },
          {
            "t": "mk",
            "w": "that his students should be",
            "pos": "that + should + be",
            "ans": true
          },
          {
            "t": "text",
            "v": " good citizens."
          }
        ],
        "questionBn": "তিনি চান তার শিক্ষার্থীরা ভালো নাগরিক হোক।",
        "answerBn": "তিনি চান তার শিক্ষার্থীরা যেন ভালো নাগরিক হয়। =যে তার ছাত্র হওয়া উচিত",
        "pdfAlts": [
          {
            "text": "He wants that his students will be good citizens.",
            "note": ""
          }
        ],
        "explanationBn": "'wants his students to be good citizens' বাক্যে ইচ্ছা বোঝাতে infinitive 'to be' আছে। Simple to Complex Rule 11/16(a) অনুযায়ী 'that his students should be good citizens' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC4_3",
        "orderInRule": 3,
        "sourceSection": "rC4",
        "sourceNo": 3,
        "ref": "16 (d) Barishal-2025",
        "shortAnswer": "that he should",
        "questionText": "Tell him to tell a tale.",
        "answerText": "Tell him that he should tell a tale.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Tell him "
          },
          {
            "t": "mk",
            "w": "to tell",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " a tale."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Tell him "
          },
          {
            "t": "mk",
            "w": "that he should tell",
            "pos": "that + should + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " a tale."
          }
        ],
        "questionBn": "তাকে একটি গল্প বলতে বলুন।",
        "answerBn": "তাকে বলুন যে তার একটি গল্প বলা উচিত।",
        "pdfAlts": [],
        "explanationBn": "'Tell him to tell a tale' বাক্যে আদেশ/পরামর্শ বোঝাতে 'to tell' আছে। Rule 16(a) অনুযায়ী 'him'-কে subject 'he' করে 'that he should tell a tale' বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C17",
    "code": "C-17",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "Noun + to + V1 → Noun + which will + V1",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Complex to Simple Rule 22-এর বিপরীত",
    "pdfPage": "পৃষ্ঠা ৫",
    "formula": "Noun + to + V1 … → Noun + which will + V1 …",
    "summaryBn": "কোনো noun-এর পরে ভবিষ্যৎ কর্মনির্দেশক 'to + V1' থাকলে সেটিকে 'which will + V1' relative clause-এ রূপান্তর করা যায়।",
    "whyChangedBn": "'steps to improve their condition' অংশের 'to improve' ভবিষ্যতে পদক্ষেপগুলো কী করবে তা বোঝাচ্ছে। তাই 'which will improve' relative clause করে Complex করা হয়েছে।",
    "trapNoteBn": "মূল PDF বিকল্পে উদ্দেশ্য হিসেবে 'so that it can improve their condition'-ও সঠিক হিসেবে দেওয়া হয়েছে।",
    "count": 1,
    "examples": [
      {
        "id": "rC3_22",
        "orderInRule": 1,
        "sourceSection": "rC3",
        "sourceNo": 22,
        "ref": "30 (j) Cumilla-2023",
        "shortAnswer": "which will",
        "questionText": "The government has taken some steps to improve their condition.",
        "answerText": "The government has taken some steps which will improve their condition.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The government has taken some steps "
          },
          {
            "t": "mk",
            "w": "to improve",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " their condition."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The government has taken some steps "
          },
          {
            "t": "mk",
            "w": "which will improve",
            "pos": "which will + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " their condition."
          }
        ],
        "questionBn": "তাদের অবস্থার উন্নয়নে সরকার কিছু পদক্ষেপ নিয়েছে।",
        "answerBn": "সরকার কিছু পদক্ষেপ নিয়েছে যা তাদের অবস্থার উন্নতি করবে। =যা হবে",
        "pdfAlts": [
          {
            "text": "The government has taken some steps so that it can improve their condition.",
            "note": ""
          }
        ],
        "explanationBn": "'some steps to improve their condition' অংশে 'to improve' ভবিষ্যৎ কার্যকারিতা বোঝাচ্ছে। Complex to Simple Rule 22-এর বিপরীত নিয়মে 'steps which will improve their condition' (PDF-এ 'so that it can improve') করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C18",
    "code": "C-18",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "Noun Phrase Object → how-Clause (Noun Clause)",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 16(d)",
    "pdfPage": "পৃষ্ঠা ১০",
    "formula": "Verb/Prep + noun phrase → Verb/Prep + how + adj/subject + verb",
    "summaryBn": "পরিমাণ, গুরুত্ব, বয়স বা জীবনযাত্রার ধরন বোঝানো noun phrase object-কে 'how' দিয়ে গঠিত subordinate noun clause-এ পরিণত করতে হয়।",
    "whyChangedBn": "'the importance of activity', 'life', 'your age' ছিল একক noun phrase object। Complex করতে সেগুলোকে 'how important activity is', 'how we live', 'how old you are' clause করা হয়েছে।",
    "trapNoteBn": "মনে রাখবে noun clause-টি প্রশ্নবোধক নয়, তাই verb সবসময় subject-এর পরে বসবে ('how old you are', কখনোই 'how old are you' নয়)।",
    "count": 3,
    "examples": [
      {
        "id": "rC3_7",
        "orderInRule": 1,
        "sourceSection": "rC3",
        "sourceNo": 7,
        "ref": "10 (i) Dhaka-2025",
        "shortAnswer": "how important activity is",
        "questionText": "The bees make us think of the importance of activity.",
        "answerText": "The bees make us think of how important activity is.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The bees make us think of "
          },
          {
            "t": "mk",
            "w": "the importance of activity",
            "pos": "Noun phrase",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The bees make us think of "
          },
          {
            "t": "mk",
            "w": "how important activity is",
            "pos": "how-clause",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "মৌমাছিরা আমাদের কার্যকলাপের গুরুত্ব সম্পর্কে চিন্তা করে।",
        "answerBn": "মৌমাছিরা আমাদের ভাবতে বাধ্য করে যে কার্যকলাপ কতটা গুরুত্বপূর্ণ।",
        "pdfAlts": [
          {
            "text": "It is the bees that make us think of the importance of activity.",
            "note": ""
          },
          {
            "text": "What the bees make us think of is the importance of activity.",
            "note": ""
          }
        ],
        "explanationBn": "'the importance of activity' noun phrase-টিকে Simple to Complex Rule 16(d) অনুযায়ী 'how important activity is' (adjective + subject + verb ক্রমে) noun clause করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_13",
        "orderInRule": 2,
        "sourceSection": "rC3",
        "sourceNo": 13,
        "ref": "18 (d) Mymensingh-2025",
        "shortAnswer": "how we live",
        "questionText": "We should be optimistic about life.",
        "answerText": "We should be optimistic about how we live.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We should be optimistic about "
          },
          {
            "t": "mk",
            "w": "life",
            "pos": "Noun",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We should be optimistic about "
          },
          {
            "t": "mk",
            "w": "how we live",
            "pos": "how-clause",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "জীবন সম্পর্কে আমাদের আশাবাদী হওয়া উচিত।",
        "answerBn": "আমরা কিভাবে বেঁচে থাকি সে সম্পর্কে আমাদের আশাবাদী হওয়া উচিত।",
        "pdfAlts": [
          {
            "text": "We should be optimistic when we think about life.",
            "note": ""
          },
          {
            "text": "It is life about which we should be optimistic.",
            "note": ""
          }
        ],
        "explanationBn": "Preposition 'about'-এর পরের noun 'life'-কে ভাবানুযায়ী Rule 16(d) অনুসারে 'about how we live' noun clause-এ সম্প্রসারিত করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC3_25",
        "orderInRule": 3,
        "sourceSection": "rC3",
        "sourceNo": 25,
        "ref": "35 (d) Mymensingh-2023",
        "shortAnswer": "how old you are",
        "questionText": "Tell me your age.",
        "answerText": "Tell me how old you are.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Tell me "
          },
          {
            "t": "mk",
            "w": "your age",
            "pos": "Noun phrase",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Tell me "
          },
          {
            "t": "mk",
            "w": "how old you are",
            "pos": "how-clause",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "তোমার বয়স বলো।",
        "answerBn": "তোমার বয়স কত বলো।",
        "pdfAlts": [
          {
            "text": "Tell me what your age is.",
            "note": ""
          }
        ],
        "explanationBn": "'your age' noun phrase object-টিকে Rule 16(d) অনুযায়ী 'how old you are' (প্রশ্নবোধক নয়, assertive ক্রমে) noun clause করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C19",
    "code": "C-19",
    "targetType": "complex",
    "directionLabel": "Simple → Complex",
    "title": "In spite of + Possessive + being → Though + Subject + be",
    "pdfSection": "Simple to Complex",
    "pdfRule": "Rule 12",
    "pdfPage": "পৃষ্ঠা ৯",
    "formula": "In spite of + possessive + being + adj, clause → Though + subject + is/was + adj, clause",
    "summaryBn": "বৈপরীত্য বোঝাতে থাকা 'In spite of + possessive + being' তুলে দিয়ে 'Though + subject + be verb' subordinate clause তৈরি করতে হয়।",
    "whyChangedBn": "'In spite of his being healthy' একটি Prepositional phrase ছিল। Complex করতে সেটিকে 'Though he is healthy' concessive adverb clause-এ রূপান্তর করা হয়েছে।",
    "trapNoteBn": "'his' possessive রূপটি বদলে subject 'he' হবে এবং পরের clause 'does not work' present tense বলে 'being' বদলে 'is' বসবে।",
    "count": 1,
    "examples": [
      {
        "id": "rC4_7",
        "orderInRule": 1,
        "sourceSection": "rC4",
        "sourceNo": 7,
        "ref": "33 (h) Barishal-2023",
        "shortAnswer": "Though",
        "questionText": "In spite of his being healthy, he does not work at all.",
        "answerText": "Though he is healthy, he does not work at all.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "In spite of his being healthy,",
            "pos": "In spite of + being",
            "ans": false
          },
          {
            "t": "text",
            "v": " he does not work at all."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Though he is healthy,",
            "pos": "Though + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": " he does not work at all."
          }
        ],
        "questionBn": "সুস্থ থাকা সত্বেও সে মোটেও কাজ করে না।",
        "answerBn": "সুস্থ থাকলেও তিনি মোটেও কাজ করেন না। =যদিও",
        "pdfAlts": [],
        "explanationBn": "'In spite of his being healthy' বৈপরীত্যমূলক Prepositional phrase। Simple to Complex Rule 12 অনুযায়ী 'In spite of' তুলে 'Though', 'his' বদলে 'he' ও 'being' বদলে 'is' বসিয়ে 'Though he is healthy' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C20",
    "code": "C-20",
    "targetType": "complex",
    "directionLabel": "Compound → Complex",
    "title": "but (বৈপরীত্য) → Though / Although + Clause",
    "pdfSection": "Compound to Complex",
    "pdfRule": "Rule 3",
    "pdfPage": "পৃষ্ঠা ১০–১১",
    "formula": "Clause 1 + but + Clause 2 → Though/Although + Clause 1, Clause 2",
    "summaryBn": "'but' দিয়ে যুক্ত দুটি বিপরীত coordinate clause-কে Complex করতে প্রথম clause-এর শুরুতে 'Though/Although' বসিয়ে মাঝের 'but' তুলে দিতে হয়।",
    "whyChangedBn": "'but' থাকার কারণে বাক্যের দুটি অংশ সমান স্বাধীন clause (Compound) ছিল। Complex করতে প্রথম অংশটিকে 'Though' দিয়ে subordinate clause বানানো হয়েছে।",
    "trapNoteBn": "'Though' বসানোর পর আর কখনোই 'but' রাখবে না—মাঝে শুধু একটি কমা (,) বসবে।",
    "count": 3,
    "examples": [
      {
        "id": "rC4_2",
        "orderInRule": 1,
        "sourceSection": "rC4",
        "sourceNo": 2,
        "ref": "8 (g) Dinajpur-2026",
        "shortAnswer": "Though",
        "questionText": "The crow is a little ugly bird but it cleans the environment greatly.",
        "answerText": "Though the crow is a little ugly bird, it cleans the environment greatly.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The crow is a little ugly bird "
          },
          {
            "t": "mk",
            "w": "but",
            "pos": "but (Conj)",
            "ans": false
          },
          {
            "t": "text",
            "v": " it cleans the environment greatly."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Though",
            "pos": "Though (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " the crow is a little ugly bird, it cleans the environment greatly."
          }
        ],
        "questionBn": "কাক একটু কুৎসিত পাখি হলেও পরিবেশকে দারুণভাবে পরিষ্কার করে।",
        "answerBn": "কাক একটু কুৎসিত পাখি হলেও পরিবেশকে অনেকটাই পরিষ্কার করে। =যদিও",
        "pdfAlts": [],
        "explanationBn": "কাক দেখতে অসুন্দর হওয়া সত্ত্বেও পরিবেশ পরিষ্কার করে—এই বৈপরীত্য 'but' দিয়ে যুক্ত। Compound to Complex Rule 3 অনুযায়ী শুরুতে 'Though' বসিয়ে 'but' তুলে কমা দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC4_5",
        "orderInRule": 2,
        "sourceSection": "rC4",
        "sourceNo": 5,
        "ref": "24 (i) Barishal-2024",
        "shortAnswer": "Though",
        "questionText": "The river destroys the houses of men but it is still very useful to us.",
        "answerText": "Though the river destroys the houses of men, it is still very useful to us.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The river destroys the houses of men "
          },
          {
            "t": "mk",
            "w": "but",
            "pos": "but (Conj)",
            "ans": false
          },
          {
            "t": "text",
            "v": " it is still very useful to us."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Though",
            "pos": "Though (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " the river destroys the houses of men, it is still very useful to us."
          }
        ],
        "questionBn": "নদী মানুষের ঘরবাড়ি ধ্বংস করে কিন্তু তা আমাদের জন্য খুবই উপকারী।",
        "answerBn": "যদিও নদী মানুষের বাড়িঘর ধ্বংস করে, তবুও এটি আমাদের জন্য খুব দরকারী।",
        "pdfAlts": [],
        "explanationBn": "নদী বাড়িঘর ধ্বংস করলেও আমাদের জন্য উপকারী—দুটি বিপরীত clause 'but' দিয়ে যুক্ত। Compound to Complex Rule 3 অনুযায়ী শুরুতে 'Though' বসিয়ে 'but' বাদ দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rC4_8",
        "orderInRule": 3,
        "sourceSection": "rC4",
        "sourceNo": 8,
        "ref": "40 (c) Sylhet-2016",
        "shortAnswer": "Though",
        "questionText": "It was a beautiful place but there were a lot of problems.",
        "answerText": "Though it was a beautiful place, there were a lot of problems.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It was a beautiful place "
          },
          {
            "t": "mk",
            "w": "but",
            "pos": "but (Conj)",
            "ans": false
          },
          {
            "t": "text",
            "v": " there were a lot of problems."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Though",
            "pos": "Though (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " it was a beautiful place, there were a lot of problems."
          }
        ],
        "questionBn": "এটি একটি সুন্দর জায়গা ছিল কিন্তু অনেক সমস্যা ছিল।",
        "answerBn": "সুন্দর জায়গা হলেও অনেক সমস্যা ছিল। =যদিও",
        "pdfAlts": [],
        "explanationBn": "জায়গাটি সুন্দর হলেও অনেক সমস্যা ছিল—এই বৈপরীত্যে Compound to Complex Rule 3 অনুযায়ী শুরুতে 'Though' বসিয়ে মাঝের 'but' তুলে কমা দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C21",
    "code": "C-21",
    "targetType": "complex",
    "directionLabel": "Compound → Complex",
    "title": "and (কারণ) → As / Since + Clause",
    "pdfSection": "Compound to Complex",
    "pdfRule": "Rule 1",
    "pdfPage": "পৃষ্ঠা ১০",
    "formula": "Cause clause + and + effect clause → As/Since + cause clause, effect clause",
    "summaryBn": "প্রথম clause-টি যদি দ্বিতীয়টির কারণ দেখায়, তবে প্রথম clause-এর শুরুতে 'As' বা 'Since' বসিয়ে মাঝের 'and' তুলে দিয়ে কমা বসাতে হয়।",
    "whyChangedBn": "ট্রেনে শ্রেণিবিভাগ থাকায় মানুষ বিভিন্ন শ্রেণির টিকিট কিনতে পারে—এখানে স্পষ্ট কারণ-ফলের সম্পর্ক। তাই 'and' বাদ দিয়ে 'As' subordinate clause করা হয়েছে।",
    "trapNoteBn": "'As' শুরুতে বসানোর পর 'and' তুলে কমা দিলেই Complex গঠন সম্পন্ন হয়।",
    "count": 1,
    "examples": [
      {
        "id": "rC4_6",
        "orderInRule": 1,
        "sourceSection": "rC4",
        "sourceNo": 6,
        "ref": "25 (f) Dinajpur-2024",
        "shortAnswer": "As",
        "questionText": "There are class distinctions in a train and people can buy tickets of various classes.",
        "answerText": "As there are class distinctions in a train, people can buy tickets of various classes.",
        "questionTokens": [
          {
            "t": "text",
            "v": "There are class distinctions in a train "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (কারণ)",
            "ans": false
          },
          {
            "t": "text",
            "v": " people can buy tickets of various classes."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "As",
            "pos": "As (কারণ)",
            "ans": true
          },
          {
            "t": "text",
            "v": " there are class distinctions in a train, people can buy tickets of various classes."
          }
        ],
        "questionBn": "একটি ট্রেনে শ্রেণীগত পার্থক্য রয়েছে এবং লোকেরা বিভিন্ন শ্রেণীর টিকিট কিনতে পারে।",
        "answerBn": "একটি ট্রেনে যেমন শ্রেণীগত পার্থক্য রয়েছে, মানুষ বিভিন্ন শ্রেণীর টিকিট কিনতে পারে। =হিসাবে",
        "pdfAlts": [],
        "explanationBn": "ট্রেনে শ্রেণিবিভাগ থাকাটা হলো বিভিন্ন শ্রেণির টিকিট কেনার কারণ। Compound to Complex Rule 1 অনুযায়ী প্রথম clause-এর শুরুতে 'As' বসিয়ে মাঝের 'and' তুলে কমা দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "C22",
    "code": "C-22",
    "targetType": "complex",
    "directionLabel": "Compound → Complex",
    "title": "Clause 1 + and everyone knows it → Everyone knows that + Clause 1",
    "pdfSection": "Compound to Complex",
    "pdfRule": "Rule 8",
    "pdfPage": "পৃষ্ঠা ১১",
    "formula": "Clause 1 + and + subject + V + it → Subject + V + that + Clause 1",
    "summaryBn": "দ্বিতীয় clause-এর 'it' pronoun যদি প্রথম পুরো clause-টিকে নির্দেশ করে, তবে দ্বিতীয় clause-টিকে আগে এনে 'that' যোগ করে প্রথম clause-টি শেষে বসাতে হয়।",
    "whyChangedBn": "'and everyone knows it' অংশে 'it' বলতে বোঝানো হয়েছে 'Success requires dedication'-কে। তাই Compound 'and' ও 'it' তুলে দিয়ে সেটিকে 'that' noun clause করা হয়েছে।",
    "trapNoteBn": "প্রথম clause-কে 'that'-এর পরে বসানোর সময় তার প্রথম অক্ষর ছোট হাতের ('success') হবে এবং শেষের 'it' বাদ যাবে।",
    "count": 1,
    "examples": [
      {
        "id": "rC4_1",
        "orderInRule": 1,
        "sourceSection": "rC4",
        "sourceNo": 1,
        "ref": "1 (e) Dhaka-2026",
        "shortAnswer": "that",
        "questionText": "Success requires dedication and everyone knows it.",
        "answerText": "Everyone knows that success requires dedication.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Success requires dedication "
          },
          {
            "t": "mk",
            "w": "and everyone knows it",
            "pos": "and + sub + V + it",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Everyone knows that",
            "pos": "Noun clause (that)",
            "ans": true
          },
          {
            "t": "text",
            "v": " success requires dedication."
          }
        ],
        "questionBn": "সাফল্যের জন্য উত্সর্গের প্রয়োজন এবং সবাই তা জানে।",
        "answerBn": "সকলেই জানেন যে সাফল্যের জন্য উত্সর্গের প্রয়োজন।",
        "pdfAlts": [],
        "explanationBn": "দ্বিতীয় clause-এর 'it' পুরো প্রথম clause ('Success requires dedication')-কে নির্দেশ করছে। Compound to Complex Rule 8 অনুযায়ী 'Everyone knows' আগে এনে 'that' যোগ করে প্রথম clause-টি শেষে বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P1",
    "code": "P-01",
    "targetType": "compound",
    "directionLabel": "Simple → Compound",
    "title": "By + V-ing → Subject / Imperative + and",
    "pdfSection": "Simple to Compound",
    "pdfRule": "Rule 5",
    "pdfPage": "পৃষ্ঠা ১২",
    "formula": "By + V-ing …, sub + can/will + V … → Sub + can + V … and … | V1 … and sub + can/will …",
    "summaryBn": "'By + V-ing' phrase-কে Compound করতে 'By' তুলে দিয়ে প্রথম অংশটিকে পূর্ণ clause বা Imperative বানিয়ে মাঝে 'and' বসাতে হয়।",
    "whyChangedBn": "'By + V-ing' একটি non-finite Gerund phrase ছিল। দুটি সমমানের coordinate clause গঠন করতে সেই কাজটিকে finite verb-এ রূপান্তর করে 'and' দিয়ে যুক্ত করা হয়েছে।",
    "trapNoteBn": "মূল বাক্যে 'we/you + can' থাকলে 'Sub + can + V1 ... and ...' অথবা Imperative 'V1 ... and you can ...' দুভাবেই লেখা যায় (PDF-এর Imperative রূপ বিশেষভাবে প্রচলিত)।",
    "count": 7,
    "examples": [
      {
        "id": "rP1_2",
        "orderInRule": 1,
        "sourceSection": "rP1",
        "sourceNo": 2,
        "ref": "2 (h) Rajshahi-2026",
        "shortAnswer": "moderate … and",
        "questionText": "By moderating our exam system, we can stop copying easily.",
        "answerText": "We can moderate our exam system and stop copying easily.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "By moderating",
            "pos": "By + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " our exam system, we can stop copying easily."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We can "
          },
          {
            "t": "mk",
            "w": "moderate",
            "pos": "Finite verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " our exam system "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " stop copying easily."
          }
        ],
        "questionBn": "আমাদের পরীক্ষা পদ্ধতি সংযত করে আমরা সহজেই নকল বন্ধ করতে পারি।",
        "answerBn": "আমরা আমাদের পরীক্ষা পদ্ধতিকে নিয়ন্ত্রণ করতে পারি এবং সহজেই নকল করা বন্ধ করতে পারি। =মধ্যপন্থী",
        "pdfAlts": [
          {
            "text": "We should moderate our exam system and thus we can stop copying easily.",
            "note": ""
          }
        ],
        "explanationBn": "'By moderating our exam system' উপায়টি হ্যাঁ-বোধক এবং মূল clause-এ 'we can' আছে। Simple to Compound Rule 5 অনুসারে 'By' তুলে দুটি কাজকে 'We can moderate our exam system and stop copying easily.' করা হয়েছে। (PDF-এ 'We should moderate... and thus...'ও আছে।)",
        "reclassifiedNote": ""
      },
      {
        "id": "rP1_5",
        "orderInRule": 2,
        "sourceSection": "rP1",
        "sourceNo": 5,
        "ref": "11 (f) Rajshahi-2025; Chattogram-2017; Sylhet-2024",
        "shortAnswer": "work … and",
        "questionText": "By working hard, we can improve our lot.",
        "answerText": "We can work hard and improve our lot.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "By working",
            "pos": "By + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " hard, we can improve our lot."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We can "
          },
          {
            "t": "mk",
            "w": "work",
            "pos": "Finite verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " hard "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " improve our lot."
          }
        ],
        "questionBn": "কঠোর পরিশ্রম করে, আমরা আমাদের অনেক উন্নতি করতে পারি।",
        "answerBn": "আমরা কঠোর পরিশ্রম করতে পারি এবং আমাদের অনেক উন্নতি করতে পারি। =কাজ",
        "pdfAlts": [],
        "explanationBn": "এই Rajshahi-2025/Chattogram-2017/Sylhet-2024 বোর্ড প্রশ্নে 'By working hard' ও 'we can improve' আছে। Rule 5 অনুযায়ী 'We can work hard and improve our lot.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP1_6",
        "orderInRule": 3,
        "sourceSection": "rP1",
        "sourceNo": 6,
        "ref": "12 (j) Jashore-2025",
        "shortAnswer": "work … and",
        "questionText": "By working hard, you can also change your condition.",
        "answerText": "You can also work hard and change your condition.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "By working",
            "pos": "By + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " hard, you can also change your condition."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "You can also "
          },
          {
            "t": "mk",
            "w": "work",
            "pos": "Finite verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " hard "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " change your condition."
          }
        ],
        "questionBn": "কঠোর পরিশ্রম করে, আপনি আপনার অবস্থা পরিবর্তন করতে পারেন।",
        "answerBn": "আপনি কঠোর পরিশ্রম করতে পারেন এবং আপনার অবস্থা পরিবর্তন করতে পারেন। =কাজ",
        "pdfAlts": [
          {
            "text": "Work hard and change your condition.",
            "note": ""
          }
        ],
        "explanationBn": "'By working hard' এবং 'you can also change' থাকায় Simple to Compound Rule 5 অনুযায়ী 'You can also work hard and change your condition.' করা হয়েছে (PDF বিকল্পে Imperative 'Work hard and change your condition.')।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP1_8",
        "orderInRule": 4,
        "sourceSection": "rP1",
        "sourceNo": 8,
        "ref": "15 (f) Sylhet-2025",
        "shortAnswer": "work … and",
        "questionText": "By working hard, we can improve our lot.",
        "answerText": "We can work hard and improve our lot.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "By working",
            "pos": "By + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " hard, we can improve our lot."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We can "
          },
          {
            "t": "mk",
            "w": "work",
            "pos": "Finite verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " hard "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " improve our lot."
          }
        ],
        "questionBn": "কঠোর পরিশ্রম করে, আমরা আমাদের অনেক উন্নতি করতে পারি।",
        "answerBn": "আমরা কঠোর পরিশ্রম করতে পারি এবং আমাদের অনেক উন্নতি করতে পারি। =কাজ",
        "pdfAlts": [],
        "explanationBn": "Sylhet-2025 বোর্ডের এই প্রশ্নেও 'By working hard, we can improve our lot.' আছে। Rule 5 অনুযায়ী 'By' বাদ দিয়ে দুটি কাজকে 'and' দিয়ে যুক্ত করে 'We can work hard and improve our lot.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP1_13",
        "orderInRule": 5,
        "sourceSection": "rP1",
        "sourceNo": 13,
        "ref": "32 (j) Sylhet-2023",
        "shortAnswer": "Obey … and",
        "questionText": "By obeying social law, you can enjoy peace.",
        "answerText": "Obey social law and you can enjoy peace.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "By obeying",
            "pos": "By + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " social law, you can enjoy peace."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Obey",
            "pos": "Imperative",
            "ans": true
          },
          {
            "t": "text",
            "v": " social law "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " you can enjoy peace."
          }
        ],
        "questionBn": "সামাজিক আইন মেনে আপনি শান্তি উপভোগ করতে পারেন।",
        "answerBn": "সামাজিক আইন মেনে চলুন এবং আপনি শান্তি উপভোগ করতে পারবেন। =আনুগত্য করা",
        "pdfAlts": [
          {
            "text": "Obey social law and enjoy peace.",
            "note": ""
          },
          {
            "text": "Obey social law or you cannot enjoy peace.",
            "note": ""
          }
        ],
        "explanationBn": "'By obeying social law, you can enjoy peace' বাক্যে দ্বিতীয় পুরুষ 'you' থাকায় Rule 5 অনুযায়ী Imperative কাঠামোয় 'Obey social law and you can enjoy peace.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP1_16",
        "orderInRule": 6,
        "sourceSection": "rP1",
        "sourceNo": 16,
        "ref": "36 (d) Dhaka-2016",
        "shortAnswer": "read … and",
        "questionText": "By reading good books, we can enrich our mind.",
        "answerText": "We can read good books and enrich our mind.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "By reading",
            "pos": "By + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " good books, we can enrich our mind."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We can "
          },
          {
            "t": "mk",
            "w": "read",
            "pos": "Finite verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " good books "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " enrich our mind."
          }
        ],
        "questionBn": "ভালো বই পড়ে আমরা আমাদের মনকে সমৃদ্ধ করতে পারি।",
        "answerBn": "আমরা ভালো বই পড়ে আমাদের মনকে সমৃদ্ধ করতে পারি। =পড়া",
        "pdfAlts": [
          {
            "text": "We should read good books and thus we can enrich our mind.",
            "note": ""
          }
        ],
        "explanationBn": "'By reading good books, we can enrich our mind' বাক্যটিকে Rule 5 অনুযায়ী 'We can read good books and enrich our mind.' করা হয়েছে (PDF-এ 'should ... and thus ...' বিকল্পও আছে)।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP1_21",
        "orderInRule": 7,
        "sourceSection": "rP1",
        "sourceNo": 21,
        "ref": "43 (i) Dhaka-2015",
        "shortAnswer": "watch … and",
        "questionText": "People spend their free time by watching television.",
        "answerText": "People watch television and spend their free time.",
        "questionTokens": [
          {
            "t": "text",
            "v": "People spend their free time "
          },
          {
            "t": "mk",
            "w": "by watching",
            "pos": "by + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " television."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "People "
          },
          {
            "t": "mk",
            "w": "watch television and",
            "pos": "Finite verb + and",
            "ans": true
          },
          {
            "t": "text",
            "v": " spend their free time."
          }
        ],
        "questionBn": "মানুষ টেলিভিশন দেখে অবসর সময় কাটায়।",
        "answerBn": "মানুষ টেলিভিশন দেখে এবং তাদের অবসর সময় কাটায়। =ঘড়ি",
        "pdfAlts": [
          {
            "text": "People watch television and thus spend their free time.",
            "note": ""
          }
        ],
        "explanationBn": "বাক্যের শেষে থাকা 'by watching television' কাজের মাধ্যম বোঝাচ্ছে। Rule 5 অনুযায়ী 'watching'-কে আগে এনে 'People watch television and spend their free time.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P2",
    "code": "P-02",
    "targetType": "compound",
    "directionLabel": "Simple → Compound",
    "title": "Present Participle (V-ing) → Subject + Finite Verb + and",
    "pdfSection": "Simple to Compound",
    "pdfRule": "Rule 1",
    "pdfPage": "পৃষ্ঠা ১২",
    "formula": "V-ing …, sub + V2 … → Sub + V1(same tense) … and + V2 …",
    "summaryBn": "Present Participle (V-ing)-এর কাজটিকে মূল clause-এর tense অনুযায়ী finite verb-এ বদলে দুটি clause-কে 'and' দিয়ে যুক্ত করতে হয়।",
    "whyChangedBn": "মূল Simple বাক্যে একটি কাজ ('saving', 'collecting', 'feeling') participle অবস্থায় ছিল। Compound বাক্যে দুটি সমান স্বাধীন clause করতে তাকে finite verb বানানো হয়েছে।",
    "trapNoteBn": "মূল clause present ('buys') হলে present ('saves'), আর past ('bought', 'left') হলে past ('collected', 'felt') বসবে।",
    "count": 3,
    "examples": [
      {
        "id": "rP1_3",
        "orderInRule": 1,
        "sourceSection": "rP1",
        "sourceNo": 3,
        "ref": "4 (e) Cumilla-2026",
        "shortAnswer": "saves … and",
        "questionText": "She usually buys story books saving her pocket allowance.",
        "answerText": "She usually saves her pocket allowance and buys story books.",
        "questionTokens": [
          {
            "t": "text",
            "v": "She usually buys story books "
          },
          {
            "t": "mk",
            "w": "saving",
            "pos": "V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " her pocket allowance."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "She usually "
          },
          {
            "t": "mk",
            "w": "saves",
            "pos": "Finite verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " her pocket allowance "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " buys story books."
          }
        ],
        "questionBn": "সে সাধারণত তার পকেট ভাতা বাঁচিয়ে গল্পের বই কেনে।",
        "answerBn": "সে সাধারণত তার পকেট ভাতা সঞ্চয় করে এবং গল্পের বই কেনে। =সংরক্ষণ করে",
        "pdfAlts": [
          {
            "text": "She saves her pocket allowance and thus she usually buys story books.",
            "note": ""
          },
          {
            "text": "She usually wants to buy story books and so she saves her pocket allowance.",
            "note": ""
          }
        ],
        "explanationBn": "বাক্যের শেষে থাকা 'saving her pocket allowance' মূলত প্রথম কাজ (আগে টাকা জমানো, তারপর বই কেনা)। Simple to Compound Rule 1 অনুযায়ী present tense রেখে 'She usually saves her pocket allowance and buys story books.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP1_7",
        "orderInRule": 2,
        "sourceSection": "rP1",
        "sourceNo": 7,
        "ref": "13 (h) Cumilla-2025",
        "shortAnswer": "collected … and",
        "questionText": "Collecting subscription, they bought relief goods for the flood affected people.",
        "answerText": "They collected subscription and bought relief goods for the flood affected people.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Collecting",
            "pos": "V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " subscription, they bought relief goods for the flood affected people."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "They "
          },
          {
            "t": "mk",
            "w": "collected",
            "pos": "Finite verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " subscription "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " bought relief goods for the flood affected people."
          }
        ],
        "questionBn": "চাঁদা আদায় করে বন্যা দুর্গত মানুষের জন্য ত্রাণসামগ্রী কিনেছেন।",
        "answerBn": "তারা চাঁদা সংগ্রহ করে বন্যা দুর্গত মানুষের জন্য ত্রাণ সামগ্রী কিনেছেন। =সংগৃহীত",
        "pdfAlts": [],
        "explanationBn": "'Collecting subscription' Present Participle এবং মূল verb 'bought' past tense-এ। Rule 1 অনুযায়ী 'Collecting' বদলে 'They collected subscription and bought relief goods...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP1_11",
        "orderInRule": 3,
        "sourceSection": "rP1",
        "sourceNo": 11,
        "ref": "27 (i) Dhaka-2023",
        "shortAnswer": "felt … and",
        "questionText": "Feeling unwell, he left the school.",
        "answerText": "He felt unwell and left the school.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Feeling",
            "pos": "V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " unwell, he left the school."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "felt",
            "pos": "Finite verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " unwell "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " left the school."
          }
        ],
        "questionBn": "অস্বস্তি বোধ করে তিনি স্কুল ছেড়ে দেন।",
        "answerBn": "তিনি অসুস্থ বোধ করেন এবং স্কুল ছেড়ে চলে যান। =অনুভূত",
        "pdfAlts": [
          {
            "text": "He felt unwell and so he left the school.",
            "note": ""
          }
        ],
        "explanationBn": "'Feeling unwell' Present Participle এবং মূল verb 'left' past tense-এ। Rule 1 অনুযায়ী 'He felt unwell and left the school.' (PDF বিকল্পে 'and so') করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P3",
    "code": "P-03",
    "targetType": "compound",
    "directionLabel": "Simple → Compound",
    "title": "Perfect Participle (Having + V3) → Subject + Finite Verb + and",
    "pdfSection": "Simple to Compound",
    "pdfRule": "Rule 2",
    "pdfPage": "পৃষ্ঠা ১২",
    "formula": "Having + V3 …, sub + V2 … → Sub + (had) + V2/V3 … and + V2 …",
    "summaryBn": "'Having + V3' দিয়ে আগে সম্পন্ন হওয়া কাজটিকে tense অনুযায়ী finite clause করে 'and' দিয়ে পরের clause-এর সাথে যুক্ত করতে হয়।",
    "whyChangedBn": "'Having received the news' একটি non-finite perfect participle phrase ছিল। Compound বাক্যে দুটি স্বাধীন clause করতে সেটিকে 'He received the news' (PDF বিকল্পে 'He had received') করা হয়েছে।",
    "trapNoteBn": "মূল clause past tense ('started') হওয়ায় first clause-এ 'received' বা 'had received' দুটোই গ্রহণযোগ্য।",
    "count": 1,
    "examples": [
      {
        "id": "rP1_15",
        "orderInRule": 1,
        "sourceSection": "rP1",
        "sourceNo": 15,
        "ref": "35 (h) Mymensingh-2023",
        "shortAnswer": "received … and",
        "questionText": "Having received the news, he started for the station.",
        "answerText": "He received the news and started for the station.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Having received",
            "pos": "Having + V3",
            "ans": false
          },
          {
            "t": "text",
            "v": " the news, he started for the station."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "received",
            "pos": "Finite verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " the news "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " started for the station."
          }
        ],
        "questionBn": "খবর পেয়ে সে স্টেশনের দিকে রওনা দিল।",
        "answerBn": "সে খবর পেয়ে স্টেশনের উদ্দেশ্যে যাত্রা শুরু করে। =প্রাপ্ত",
        "pdfAlts": [
          {
            "text": "He had received the news and started for the station.",
            "note": ""
          }
        ],
        "explanationBn": "'Having received the news' একটি Perfect Participle phrase এবং মূল verb 'started' past tense-এ। Simple to Compound Rule 2 অনুযায়ী 'He received the news and started for the station.' (PDF বিকল্পে 'He had received') করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P4",
    "code": "P-04",
    "targetType": "compound",
    "directionLabel": "Simple → Compound",
    "title": "Being / Having (কারণ বা বৈশিষ্ট্য) → Subject + be / have + and (so)",
    "pdfSection": "Simple to Compound",
    "pdfRule": "Rule 3",
    "pdfPage": "পৃষ্ঠা ১২",
    "formula": "Being/Having …, sub + V … → Sub + be/have … and (so) + sub + V …",
    "summaryBn": "'Being' থাকলে tense অনুযায়ী am/is/are/was/were এবং 'Having' থাকলে have/has/had বসিয়ে মাঝে 'and' বা 'and so' দিয়ে Compound করতে হয়।",
    "whyChangedBn": "'Being truthful' ও 'Having sweet scent and beauty' ছিল non-finite phrase। Compound করতে তাদের নিজস্ব subject ও finite verb ('was', 'has') বসিয়ে 'and/and so' যুক্ত করা হয়েছে।",
    "trapNoteBn": "দ্বিতীয় বাক্যে 'Having'-এর subject আলাদা ('it' = ফুল, আর মূল subject 'we')—তাই দুটি ভিন্ন subject সতর্কভাবে বসাতে হবে।",
    "count": 2,
    "examples": [
      {
        "id": "rP1_12",
        "orderInRule": 1,
        "sourceSection": "rP1",
        "sourceNo": 12,
        "ref": "28 (h) Rajshahi-2023",
        "shortAnswer": "was … and so",
        "questionText": "Being truthful, he could not tell a lie.",
        "answerText": "He was truthful and so he could not tell a lie.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Being",
            "pos": "Being",
            "ans": false
          },
          {
            "t": "text",
            "v": " truthful, he could not tell a lie."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "was",
            "pos": "be verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " truthful "
          },
          {
            "t": "mk",
            "w": "and so",
            "pos": "and so (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " he could not tell a lie."
          }
        ],
        "questionBn": "সত্যবাদী হওয়ায় তিনি মিথ্যা বলতে পারতেন না।",
        "answerBn": "তিনি সত্যবাদী ছিলেন তাই তিনি মিথ্যা বলতে পারেননি।",
        "pdfAlts": [],
        "explanationBn": "'Being truthful' কারণ বোঝাচ্ছে এবং মূল verb 'could not' past tense-এ। Simple to Compound Rule 3 অনুযায়ী 'Being' বদলে 'He was truthful and so he could not tell a lie.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP1_22",
        "orderInRule": 2,
        "sourceSection": "rP1",
        "sourceNo": 22,
        "ref": "44 (g) Rajshahi-2015",
        "shortAnswer": "has … and",
        "questionText": "Having sweet scent and beauty, we love it very much.",
        "answerText": "It has sweet scent and beauty and we love it very much.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Having",
            "pos": "Having",
            "ans": false
          },
          {
            "t": "text",
            "v": " sweet scent and beauty, we love it very much."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "has",
            "pos": "have verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " sweet scent "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " beauty and we love it very much."
          }
        ],
        "questionBn": "মিষ্টি ঘ্রাণ এবং সৌন্দর্য থাকার কারণে, আমরা এটি খুব পছন্দ করি।",
        "answerBn": "এটিতে মিষ্টি গন্ধ এবং সৌন্দর্য রয়েছে এবং আমরা এটি খুব পছন্দ করি। =আছে",
        "pdfAlts": [
          {
            "text": "It has sweet scent and beauty and so we love it very much.",
            "note": ""
          }
        ],
        "explanationBn": "'Having sweet scent and beauty' বাক্যটিতে ফুল ('it') ও মানুষ ('we') দুটি ভিন্ন subject। Rule 3 অনুযায়ী 'It has sweet scent and beauty and we love it very much.' (PDF-এ 'and so') করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P5",
    "code": "P-05",
    "targetType": "compound",
    "directionLabel": "Simple → Compound",
    "title": "Nominative Absolute (Noun + being) → Noun + be + and",
    "pdfSection": "Simple to Compound",
    "pdfRule": "Rule 8",
    "pdfPage": "পৃষ্ঠা ১৩",
    "formula": "Noun + being …, sub2 + V2 … → Noun + was/were/is/are … and + sub2 + V2 …",
    "summaryBn": "দুটি অংশের subject ভিন্ন হয়ে প্রথম অংশে 'subject + being' থাকলে 'being'-কে tense অনুযায়ী finite be verb করে 'and' দিয়ে যুক্ত করতে হয়।",
    "whyChangedBn": "'The dinner being over' অংশে আলাদা subject ('The dinner') থাকলেও finite verb ছিল না। Compound করতে 'being' বদলে 'was' বসিয়ে দুটি সমান clause তৈরি করা হয়েছে।",
    "trapNoteBn": "দ্বিতীয় clause-টি past ('left') এবং 'The dinner' singular হওয়ায় অবশ্যই 'was' বসবে।",
    "count": 1,
    "examples": [
      {
        "id": "rP1_14",
        "orderInRule": 1,
        "sourceSection": "rP1",
        "sourceNo": 14,
        "ref": "33 (g) Barishal-2023",
        "shortAnswer": "was … and",
        "questionText": "The dinner being over, we left the place.",
        "answerText": "The dinner was over and we left the place.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The dinner "
          },
          {
            "t": "mk",
            "w": "being",
            "pos": "Nominative absolute",
            "ans": false
          },
          {
            "t": "text",
            "v": " over, we left the place."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The dinner "
          },
          {
            "t": "mk",
            "w": "was",
            "pos": "be verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " over "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " we left the place."
          }
        ],
        "questionBn": "রাতের খাবার শেষ, আমরা জায়গা ছেড়ে দিলাম।",
        "answerBn": "রাতের খাবার শেষ হল এবং আমরা জায়গা ছেড়ে দিলাম। =ছিল",
        "pdfAlts": [],
        "explanationBn": "প্রথম অংশের subject 'The dinner' ও দ্বিতীয় অংশের subject 'we' ভিন্ন এবং verb 'left' past tense-এ। Simple to Compound Rule 8 অনুযায়ী 'being' বদলে 'was' বসিয়ে 'The dinner was over and we left the place.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P6",
    "code": "P-06",
    "targetType": "compound",
    "directionLabel": "Simple → Compound",
    "title": "without + V-ing (প্রয়োজন না হওয়া) → and + Subject + need not + V1",
    "pdfSection": "Simple to Compound",
    "pdfRule": "Rule 6 (ভাবগত ইতিবাচক রূপ)",
    "pdfPage": "পৃষ্ঠা ১২–১৩",
    "formula": "Clause + without + V-ing … → Clause + and + subject + need not + V1 …",
    "summaryBn": "যখন 'without + V-ing' সতর্কতা নয় বরং কোনো কাজ না-করার সুবিধা বোঝায়, তখন 'and + subject + need not + V1' দিয়ে Compound করা হয়।",
    "whyChangedBn": "সাধারণ 'or' নিয়ম এখানে অর্থ বদলে ফেলত ('বাজারে যেতে না হলে কিনতে পারবে')। তাই ভাব ঠিক রেখে 'and they need not go to market' coordinate clause করা হয়েছে।",
    "trapNoteBn": "সতর্কতা বোঝালে 'Imperative + or' হয়, কিন্তু সুবিধা/মুক্তি বোঝালে 'and + need not' বসবে।",
    "count": 1,
    "examples": [
      {
        "id": "rP1_9",
        "orderInRule": 1,
        "sourceSection": "rP1",
        "sourceNo": 9,
        "ref": "23 (i) Chattogram-2024; Barishal-2019",
        "shortAnswer": "and they need not go",
        "questionText": "It helps the customers to buy anything easily without going to market.",
        "answerText": "It helps the customers to buy anything easily and they need not go to market.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It helps the customers to buy anything easily "
          },
          {
            "t": "mk",
            "w": "without going",
            "pos": "without + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " to market."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It helps the customers to buy anything easily "
          },
          {
            "t": "mk",
            "w": "and they need not go",
            "pos": "and + need not + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " to market."
          }
        ],
        "questionBn": "এটি গ্রাহকদের বাজারে না গিয়ে সহজেই যেকোনো কিছু কিনতে সাহায্য করে।",
        "answerBn": "এটি গ্রাহকদের সহজে কিছু কিনতে সাহায্য করে এবং তাদের বাজারে যাওয়ার প্রয়োজন হয় না।",
        "pdfAlts": [
          {
            "text": "It helps the customers to buy a thing easily and for this they don't need to go to market.",
            "note": ""
          }
        ],
        "explanationBn": "এখানে 'without going to market' সতর্কতা নয়, বরং ই-কমার্সের সুবিধা ('বাজারে যেতে হয় না') বোঝাচ্ছে। তাই 'or' না দিয়ে ভাবানুযায়ী 'and they need not go to market' coordinate clause করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P7",
    "code": "P-07",
    "targetType": "compound",
    "directionLabel": "Simple → Compound",
    "title": "after + V-ing (ক্রমান্বয়) → Finite Verb + and then + Verb",
    "pdfSection": "Simple to Compound",
    "pdfRule": "Rule 1 (সময়ক্রম রূপ)",
    "pdfPage": "পৃষ্ঠা ১২",
    "formula": "Sub + V2 + after + V1-ing … → Sub + V1 + and then + V2 …",
    "summaryBn": "'after + V-ing' দিয়ে দুটি কাজের ক্রম বোঝালে আগের কাজটি প্রথমে finite verb হিসেবে এনে 'and then' দিয়ে পরের কাজটি যুক্ত করতে হয়।",
    "whyChangedBn": "বাস্তবে কাজটি আগে ঘটে ('takes preparation') তারপর সে ক্লাসে যায় ('goes to class')। Compound বাক্যে তাই সময়ক্রম অনুযায়ী সাজিয়ে 'and then' দিয়ে দুটি স্বাধীন clause যুক্ত করা হয়েছে।",
    "trapNoteBn": "Subject 'He' third person singular ও present tense হওয়ায় 'taking' বদলে 'takes' হবে।",
    "count": 1,
    "examples": [
      {
        "id": "rP1_17",
        "orderInRule": 1,
        "sourceSection": "rP1",
        "sourceNo": 17,
        "ref": "38 (i) Cumilla-2016",
        "shortAnswer": "takes … and then",
        "questionText": "He goes to class after taking preparation.",
        "answerText": "He takes preparation and then goes to class.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He goes to class "
          },
          {
            "t": "mk",
            "w": "after taking",
            "pos": "after + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " preparation."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "takes",
            "pos": "Finite verb",
            "ans": true
          },
          {
            "t": "text",
            "v": " preparation "
          },
          {
            "t": "mk",
            "w": "and then",
            "pos": "and then (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " goes to class."
          }
        ],
        "questionBn": "সে প্রস্তুতি নিয়ে ক্লাসে যায়।",
        "answerBn": "সে প্রস্তুতি নেয় তারপর ক্লাসে যায়। =লাগে",
        "pdfAlts": [],
        "explanationBn": "বাস্তবে প্রস্তুতি নেওয়াটা আগে ঘটে ('after taking preparation') এবং ক্লাসে যাওয়া পরে ('goes to class')। তাই সময়ক্রম ঠিক রেখে 'He takes preparation and then goes to class.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P8",
    "code": "P-08",
    "targetType": "compound",
    "directionLabel": "Simple → Compound",
    "title": "to + V1 (উদ্দেশ্য) → দুটি Clause + and",
    "pdfSection": "Simple to Compound",
    "pdfRule": "Rule 10",
    "pdfPage": "পৃষ্ঠা ১৩",
    "formula": "Sub + V1 … to + V2 … → Sub + V1 … and + V2 … | V1 … and you will …",
    "summaryBn": "উদ্দেশ্যমূলক 'to + V1' infinitive-কে ভেঙে দুটি সমান coordinate clause তৈরি করে মাঝখানে 'and' বসাতে হয়।",
    "whyChangedBn": "'to achieve', 'to be', 'to get' অংশগুলো non-finite infinitive ছিল। Compound করতে এগুলোকে finite verb রূপ দিয়ে 'and' দিয়ে যুক্ত করা হয়েছে।",
    "trapNoteBn": "PDF-এর Rule 10 অনুযায়ী অনেক সময় 'wanted to ... and so ...' রূপও লেখা যায় (যেমন 'He wanted to get fundamental education and so he went to school.')।",
    "count": 3,
    "examples": [
      {
        "id": "rP1_4",
        "orderInRule": 1,
        "sourceSection": "rP1",
        "sourceNo": 4,
        "ref": "10 (j) Dhaka-2025",
        "shortAnswer": "and",
        "questionText": "We should be industrious like the bee to achieve success.",
        "answerText": "We should be industrious like the bee and achieve success.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We should be industrious like the bee "
          },
          {
            "t": "mk",
            "w": "to achieve",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " success."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We should be industrious like the bee "
          },
          {
            "t": "mk",
            "w": "and achieve",
            "pos": "and + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " success."
          }
        ],
        "questionBn": "সাফল্য পেতে মৌমাছির মতো পরিশ্রমী হতে হবে।",
        "answerBn": "আমাদের মৌমাছির মতো পরিশ্রমী হতে হবে এবং সাফল্য অর্জন করতে হবে।",
        "pdfAlts": [
          {
            "text": "We should be industrious like the bee or we cannot achieve success.",
            "note": ""
          }
        ],
        "explanationBn": "'to achieve success' উদ্দেশ্য বোঝাচ্ছে। Simple to Compound Rule 10 অনুযায়ী 'to' তুলে দিয়ে 'We should be industrious like the bee and achieve success.' করা হয়েছে। (PDF-এ 'or we cannot achieve'-ও আছে।)",
        "reclassifiedNote": ""
      },
      {
        "id": "rP1_18",
        "orderInRule": 2,
        "sourceSection": "rP1",
        "sourceNo": 18,
        "ref": "39 (d) Chattogram-2016",
        "shortAnswer": "Work … and",
        "questionText": "You need to work hard to be successful.",
        "answerText": "Work hard and you will be successful.",
        "questionTokens": [
          {
            "t": "text",
            "v": "You need to work hard "
          },
          {
            "t": "mk",
            "w": "to be",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " successful."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Work",
            "pos": "Imperative",
            "ans": true
          },
          {
            "t": "text",
            "v": " hard "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " you will be successful."
          }
        ],
        "questionBn": "সফল হওয়ার জন্য আপনাকে কঠোর পরিশ্রম করতে হবে।",
        "answerBn": "কঠোর পরিশ্রম করুন এবং আপনি সফল হবেন। =কাজ",
        "pdfAlts": [],
        "explanationBn": "'You need to work hard to be successful' বাক্যে দ্বিতীয় পুরুষ 'you'-কে উদ্দেশ্য করে উপদেশ দেওয়া হচ্ছে। Rule 10 অনুযায়ী সংক্ষিপ্ত Imperative রূপে 'Work hard and you will be successful.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP1_20",
        "orderInRule": 3,
        "sourceSection": "rP1",
        "sourceNo": 20,
        "ref": "42 (g) Dinajpur-2016",
        "shortAnswer": "and",
        "questionText": "He went to school to get fundamental education.",
        "answerText": "He went to school and got fundamental education.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He went to school "
          },
          {
            "t": "mk",
            "w": "to get",
            "pos": "to + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " fundamental education."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He went to school "
          },
          {
            "t": "mk",
            "w": "and got",
            "pos": "and + V2",
            "ans": true
          },
          {
            "t": "text",
            "v": " fundamental education."
          }
        ],
        "questionBn": "তিনি প্রাথমিক শিক্ষা লাভের জন্য বিদ্যালয়ে যান।",
        "answerBn": "তিনি স্কুলে গিয়ে মৌলিক শিক্ষা লাভ করেন। =এবং",
        "pdfAlts": [
          {
            "text": "He wanted to get fundamental education and so he went to school.",
            "note": ""
          }
        ],
        "explanationBn": "'He went to school to get fundamental education' বাক্যে past tense ('went') থাকায় Rule 10 অনুযায়ী 'He went to school and got fundamental education.' (PDF-এ 'He wanted to get... and so he went...') করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P9",
    "code": "P-09",
    "targetType": "compound",
    "directionLabel": "Simple → Compound",
    "title": "through + Noun (মাধ্যম) → Imperative + and + Future Clause",
    "pdfSection": "Simple to Compound",
    "pdfRule": "Rule 5 (মাধ্যম রূপ)",
    "pdfPage": "পৃষ্ঠা ১২",
    "formula": "Result is earned through + nouns → Verb1 and verb2, and you will + result",
    "summaryBn": "কোনো গুণের মাধ্যমে কিছু অর্জনের কথা passive Simple বাক্যে থাকলে noun-গুলোকে Imperative verb বানিয়ে 'and' দিয়ে মূল ফলাফলের সাথে যুক্ত করা যায়।",
    "whyChangedBn": "'through perseverance and determination' ছিল একটি Prepositional phrase। Compound করতে 'perseverance' ও 'determination' noun-কে verb ('Persevere and be determined') করে 'and' যুক্ত করা হয়েছে।",
    "trapNoteBn": "PDF বিকল্পে 'not only ... but also' এবং 'and it is through...' রূপও গ্রহণযোগ্য হিসেবে দেখানো হয়েছে।",
    "count": 1,
    "examples": [
      {
        "id": "rP1_1",
        "orderInRule": 1,
        "sourceSection": "rP1",
        "sourceNo": 1,
        "ref": "1 (d) Dhaka-2026",
        "shortAnswer": "Persevere and be determined, and",
        "questionText": "Success is earned through perseverance and determination.",
        "answerText": "Persevere and be determined, and you will earn success.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Success is earned "
          },
          {
            "t": "mk",
            "w": "through perseverance and determination",
            "pos": "through + noun",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Persevere and be determined, and",
            "pos": "Imperative + and",
            "ans": true
          },
          {
            "t": "text",
            "v": " you will earn success."
          }
        ],
        "questionBn": "অধ্যবসায় এবং সংকল্পের মাধ্যমে সাফল্য অর্জিত হয়।",
        "answerBn": "অধ্যবসায় এবং সংকল্পবদ্ধ হন, এবং আপনি সাফল্য অর্জন করবেন।",
        "pdfAlts": [
          {
            "text": "Success is earned not only through perseverance but also through determination.",
            "note": ""
          },
          {
            "text": "Success is earned and it is through perseverance and determination.",
            "note": ""
          }
        ],
        "explanationBn": "'through perseverance and determination' মাধ্যম বোঝানো Prepositional phrase। Rule 5-এর ভাবগত রূপে noun দুটিকে Imperative করে 'Persevere and be determined, and you will earn success.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P10",
    "code": "P-10",
    "targetType": "compound",
    "directionLabel": "Simple → Compound",
    "title": "সময়বাচক Phrase (during / At the same year) → দুটি Clause + and",
    "pdfSection": "Simple to Compound",
    "pdfRule": "Compound to Simple Rule 8-এর বিপরীত",
    "pdfPage": "পৃষ্ঠা ৬–৭",
    "formula": "During + season, clause → Season comes and clause | At the same year, clause → Clause and that happened in the same year",
    "summaryBn": "সময়বাচক Prepositional phrase-টিকে আলাদা একটি স্বাধীন clause ('comes' বা 'that happened in...') বানিয়ে মূল বাক্যের সাথে 'and' দিয়ে যুক্ত করতে হয়।",
    "whyChangedBn": "'during the rainy season' ও 'At the same year' শুধু phrase হিসেবে ছিল। Compound বাক্যে দুটি finite clause বানাতে সময়টিকে আলাদা clause-এ পরিণত করা হয়েছে।",
    "trapNoteBn": "'But' যদি বাক্যের শুরুতে মূল সংযোগ হিসেবে থাকে তবে সেটি অক্ষুণ্ণ রাখতে হবে; আর অতীত ঘটনায় 'happened' বসবে।",
    "count": 2,
    "examples": [
      {
        "id": "rP1_10",
        "orderInRule": 1,
        "sourceSection": "rP1",
        "sourceNo": 10,
        "ref": "24 (d) Barishal-2024",
        "shortAnswer": "the rainy season comes and",
        "questionText": "But during the rainy season, the river assumes a terrible shape.",
        "answerText": "But the rainy season comes and the river assumes a terrible shape.",
        "questionTokens": [
          {
            "t": "text",
            "v": "But "
          },
          {
            "t": "mk",
            "w": "during the rainy season,",
            "pos": "during + season",
            "ans": false
          },
          {
            "t": "text",
            "v": " the river assumes a terrible shape."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "But "
          },
          {
            "t": "mk",
            "w": "the rainy season comes and",
            "pos": "Clause + and",
            "ans": true
          },
          {
            "t": "text",
            "v": " the river assumes a terrible shape."
          }
        ],
        "questionBn": "কিন্তু বর্ষাকালে নদীটি ভয়াবহ আকার ধারণ করে।",
        "answerBn": "কিন্তু বর্ষাকাল এসে নদী ভয়ঙ্কর রূপ ধারণ করে।",
        "pdfAlts": [
          {
            "text": "The river assumes a terrible shape and it is in the rainy season.",
            "note": ""
          }
        ],
        "explanationBn": "'during the rainy season' সময়বাচক phrase এবং মূল verb 'assumes' present tense-এ। Compound to Simple Rule 8-এর বিপরীতে 'But the rainy season comes and the river assumes a terrible shape.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP1_19",
        "orderInRule": 2,
        "sourceSection": "rP1",
        "sourceNo": 19,
        "ref": "42 (e) Dinajpur-2016",
        "shortAnswer": "and that happened",
        "questionText": "At the same year he was sent to the Grammar School of Hawkshead for education.",
        "answerText": "He was sent to the Grammar School of Hawkshead for education and that happened in the same year.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "At the same year",
            "pos": "সময় phrase",
            "ans": false
          },
          {
            "t": "text",
            "v": " he was sent to the Grammar School of Hawkshead for education."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He was sent to the Grammar School of Hawkshead for education "
          },
          {
            "t": "mk",
            "w": "and that happened in the same year",
            "pos": "and + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "একই বছর তাকে শিক্ষার জন্য হকসহেডের গ্রামার স্কুলে পাঠানো হয়।",
        "answerBn": "তাকে শিক্ষার জন্য হকসহেডের গ্রামার স্কুলে পাঠানো হয়েছিল এবং এটি একই বছরে ঘটেছিল। =এবং যে ঘটেছে",
        "pdfAlts": [
          {
            "text": "He was sent to the Grammar School of Hawkshead for education and it was in the same year.",
            "note": ""
          }
        ],
        "explanationBn": "'At the same year' অতীতের একটি নির্দিষ্ট সময়ের কথা বলছে ('was sent')। তাই মূল ঘটনাটি আগে রেখে 'and that happened in the same year' (PDF-এ 'and it was in the same year') যুক্ত করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P11",
    "code": "P-11",
    "targetType": "compound",
    "directionLabel": "Complex → Compound",
    "title": "If / When (you + present শর্ত) → Imperative (V1) + and",
    "pdfSection": "Complex to Compound",
    "pdfRule": "Rule 2",
    "pdfPage": "পৃষ্ঠা ১৪",
    "formula": "If/When you + V1 …, you will/can … → V1 … and you will/can …",
    "summaryBn": "দ্বিতীয় পুরুষ ('you') ও present tense-এ হ্যাঁ-বোধক শর্তমূলক clause থাকলে 'If/When you' তুলে দিয়ে verb-এর base form (Imperative) বসিয়ে 'and' যুক্ত করতে হয়।",
    "whyChangedBn": "'If/When' যুক্ত অংশটি ছিল একটি subordinate শর্তমূলক clause। Compound করতে সেটিকে স্বাধীন Imperative clause বানিয়ে 'and' দিয়ে মূল ফলাফলের সাথে যুক্ত করা হয়েছে।",
    "trapNoteBn": "'If' clause-টি শেষে থাকলেও Compound করার সময় শর্তের Imperative অংশটি অবশ্যই শুরুতে আনবে।",
    "count": 3,
    "examples": [
      {
        "id": "rP2_1",
        "orderInRule": 1,
        "sourceSection": "rP2",
        "sourceNo": 1,
        "ref": "7 (f) Barishal-2026",
        "shortAnswer": "Read … and",
        "questionText": "When you read alone, you can choose the area of your study.",
        "answerText": "Read alone and you can choose the area of your study.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "When you read",
            "pos": "When + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " alone, you can choose the area of your study."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Read",
            "pos": "Imperative",
            "ans": true
          },
          {
            "t": "text",
            "v": " alone "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " you can choose the area of your study."
          }
        ],
        "questionBn": "আপনি যখন একা পড়েন, তখন আপনি আপনার অধ্যয়নের ক্ষেত্রটি বেছে নিতে পারেন।",
        "answerBn": "একা পড়ুন এবং আপনি আপনার অধ্যয়নের এলাকা বেছে নিতে পারেন।",
        "pdfAlts": [],
        "explanationBn": "'When you read alone' এখানে শর্ত হিসেবে 'তুমি একাকী পড়লে' অর্থ দিচ্ছে। Complex to Compound Rule 2 অনুযায়ী 'When you' বাদ দিয়ে Imperative 'Read alone and you can choose the area of your study.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP2_3",
        "orderInRule": 2,
        "sourceSection": "rP2",
        "sourceNo": 3,
        "ref": "9 (j) Mymensingh-2026",
        "shortAnswer": "Use … and",
        "questionText": "You will find a beautiful life if you use your wisdom to shape it.",
        "answerText": "Use your wisdom to shape your life and you will find it beautiful.",
        "questionTokens": [
          {
            "t": "text",
            "v": "You will find a beautiful life "
          },
          {
            "t": "mk",
            "w": "if you use",
            "pos": "if + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " your wisdom to shape it."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Use",
            "pos": "Imperative",
            "ans": true
          },
          {
            "t": "text",
            "v": " your wisdom to shape your life "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " you will find it beautiful."
          }
        ],
        "questionBn": "আপনি একটি সুন্দর জীবন পাবেন যদি আপনি আপনার জ্ঞানকে এটিকে রূপ দিতে ব্যবহার করেন।",
        "answerBn": "আপনার জীবন গঠন করতে আপনার জ্ঞান ব্যবহার করুন এবং আপনি এটি সুন্দর পাবেন।",
        "pdfAlts": [
          {
            "text": "Use your wisdom to shape life and you will find it beautiful.",
            "note": ""
          }
        ],
        "explanationBn": "শর্ত 'if you use your wisdom to shape it' বাক্যের শেষে আছে। Rule 2 অনুযায়ী Imperative অংশটিকে শুরুতে এনে 'Use your wisdom to shape your life and you will find it beautiful.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP2_4",
        "orderInRule": 3,
        "sourceSection": "rP2",
        "sourceNo": 4,
        "ref": "17 (j) Dinajpur-2025",
        "shortAnswer": "Study … and",
        "questionText": "If you study well, you will be able to learn it.",
        "answerText": "Study well and you will be able to learn it.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "If you study",
            "pos": "If + clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " well, you will be able to learn it."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Study",
            "pos": "Imperative",
            "ans": true
          },
          {
            "t": "text",
            "v": " well "
          },
          {
            "t": "mk",
            "w": "and",
            "pos": "and (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " you will be able to learn it."
          }
        ],
        "questionBn": "ভালোভাবে পড়ালেখা করলেই শিখতে পারবেন।",
        "answerBn": "ভালভাবে অধ্যয়ন করুন এবং আপনি এটি শিখতে সক্ষম হবেন।",
        "pdfAlts": [],
        "explanationBn": "হ্যাঁ-বোধক শর্ত 'If you study well' শুরুতেই আছে। Complex to Compound Rule 2 অনুযায়ী 'If you' তুলে দিয়ে 'Study well and you will be able to learn it.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P12",
    "code": "P-12",
    "targetType": "compound",
    "directionLabel": "Complex → Compound",
    "title": "Though / Although → but",
    "pdfSection": "Complex to Compound",
    "pdfRule": "Rule 3",
    "pdfPage": "পৃষ্ঠা ১৪",
    "formula": "Though/Although + Clause 1, Clause 2 → Clause 1 + but + Clause 2",
    "summaryBn": "বৈপরীত্যমূলক 'Though/Although' তুলে দিয়ে দুটি clause-এর মাঝের কমার স্থানে 'but' বসিয়ে Compound করতে হয়।",
    "whyChangedBn": "'Though' প্রথম অংশটিকে subordinate করে রেখেছিল। Compound করতে 'Though' বাদ দিয়ে coordinating conjunction 'but' ব্যবহার করা হয়েছে।",
    "trapNoteBn": "'Though' এবং 'but' কখনোই একসাথে একই বাক্যে রাখবে না।",
    "count": 3,
    "examples": [
      {
        "id": "rP2_2",
        "orderInRule": 1,
        "sourceSection": "rP2",
        "sourceNo": 2,
        "ref": "9 (f) Mymensingh-2026",
        "shortAnswer": "but",
        "questionText": "Though we all know this, we waste our valuable time being indifferent to it.",
        "answerText": "We all know this but we waste our valuable time being indifferent to it.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Though",
            "pos": "Though (Conj)",
            "ans": false
          },
          {
            "t": "text",
            "v": " we all know this, we waste our valuable time being indifferent to it."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We all know this "
          },
          {
            "t": "mk",
            "w": "but",
            "pos": "but (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " we waste our valuable time being indifferent to it."
          }
        ],
        "questionBn": "যদিও আমরা সবাই এটি জানি, আমরা এটি সম্পর্কে উদাসীন হয়ে আমাদের মূল্যবান সময় নষ্ট করি।",
        "answerBn": "এটা আমরা সবাই জানি কিন্তু আমরা আমাদের মূল্যবান সময় নষ্ট করি সে ব্যাপারে উদাসীন হয়ে।",
        "pdfAlts": [],
        "explanationBn": "জেনেও সময় নষ্ট করার বৈপরীত্য 'Though' দিয়ে শুরু হয়েছে। Complex to Compound Rule 3 অনুযায়ী 'Though' বাদ দিয়ে মাঝে 'but' বসিয়ে Compound করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP2_5",
        "orderInRule": 2,
        "sourceSection": "rP2",
        "sourceNo": 5,
        "ref": "19 (g) Dhaka-2024",
        "shortAnswer": "but",
        "questionText": "Though the moon gives us light, it does not have the light of its own.",
        "answerText": "The moon gives us light but it does not have the light of its own.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Though",
            "pos": "Though (Conj)",
            "ans": false
          },
          {
            "t": "text",
            "v": " the moon gives us light, it does not have the light of its own."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The moon gives us light "
          },
          {
            "t": "mk",
            "w": "but",
            "pos": "but (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " it does not have the light of its own."
          }
        ],
        "questionBn": "চাঁদ আমাদের আলো দিলেও তার নিজস্ব আলো নেই।",
        "answerBn": "চাঁদ আমাদের আলো দেয় কিন্তু তার নিজস্ব আলো নেই।",
        "pdfAlts": [],
        "explanationBn": "চাঁদ আলো দেয় কিন্তু নিজের আলো নেই—এই বৈপরীত্যে 'Though' তুলে দিয়ে Rule 3 অনুযায়ী মাঝের কমার স্থানে 'but' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP2_8",
        "orderInRule": 3,
        "sourceSection": "rP2",
        "sourceNo": 8,
        "ref": "26 (e) Mymensingh-2024",
        "shortAnswer": "but",
        "questionText": "Though we have strict laws, we are still affected by this evil.",
        "answerText": "We have strict laws but we are still affected by this evil.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Though",
            "pos": "Though (Conj)",
            "ans": false
          },
          {
            "t": "text",
            "v": " we have strict laws, we are still affected by this evil."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We have strict laws "
          },
          {
            "t": "mk",
            "w": "but",
            "pos": "but (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " we are still affected by this evil."
          }
        ],
        "questionBn": "যদিও আমাদের কঠোর আইন রয়েছে, তবুও আমরা এই মন্দ দ্বারা প্রভাবিত।",
        "answerBn": "আমাদের কঠোর আইন আছে কিন্তু আমরা এখনও এই মন্দ দ্বারা প্রভাবিত।",
        "pdfAlts": [],
        "explanationBn": "কঠোর আইন থাকা সত্ত্বেও দুর্নীতিগ্রস্ত হওয়ার বৈপরীত্যে Rule 3 অনুযায়ী 'Though' বাদ দিয়ে 'but' বসিয়ে দুটি স্বাধীন clause করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P13",
    "code": "P-13",
    "targetType": "compound",
    "directionLabel": "Complex → Compound",
    "title": "As (কারণ) → and so",
    "pdfSection": "Complex to Compound",
    "pdfRule": "Rule 1",
    "pdfPage": "পৃষ্ঠা ১৪",
    "formula": "As + Cause clause, Effect clause → Cause clause + and so + Effect clause",
    "summaryBn": "কারণবাচক 'As' তুলে দিয়ে কারণের clause-টি আগে ও ফলাফলের clause-টি পরে রেখে মাঝে 'and so' বসাতে হয়।",
    "whyChangedBn": "'As' যুক্ত clause-টি subordinate ছিল। দুটি স্বাধীন coordinate clause গড়তে 'As' বাদ দিয়ে কারণ→ফল সম্পর্ক স্পষ্ট করতে 'and so' যোগ করা হয়েছে।",
    "trapNoteBn": "প্রশ্নে যদি 'as' clause-টি শেষে থাকে ('People like it as it is cheap'), তবে Compound-এ কারণের অংশটি আগে আনতে হবে।",
    "count": 3,
    "examples": [
      {
        "id": "rP2_6",
        "orderInRule": 1,
        "sourceSection": "rP2",
        "sourceNo": 6,
        "ref": "24 (g) Barishal-2024",
        "shortAnswer": "and so",
        "questionText": "As our farmers use its water for irrigation purpose, they can grow plenty of crops.",
        "answerText": "Our farmers use its water for irrigation purpose and so they can grow plenty of crops.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "As",
            "pos": "As (কারণ)",
            "ans": false
          },
          {
            "t": "text",
            "v": " our farmers use its water for irrigation purpose, they can grow plenty of crops."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Our farmers use its water for irrigation purpose "
          },
          {
            "t": "mk",
            "w": "and so",
            "pos": "and so (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " they can grow plenty of crops."
          }
        ],
        "questionBn": "যেহেতু আমাদের কৃষকরা এর পানি সেচের কাজে ব্যবহার করে, তারা প্রচুর ফসল ফলাতে পারে।",
        "answerBn": "আমাদের কৃষকরা এর জল সেচের উদ্দেশ্যে ব্যবহার করে এবং তাই তারা প্রচুর ফসল ফলাতে পারে।",
        "pdfAlts": [],
        "explanationBn": "কৃষকরা নদীর পানি সেচে ব্যবহার করে বলে প্রচুর ফসল হয়। Complex to Compound Rule 1 অনুযায়ী 'As' তুলে দিয়ে মাঝে 'and so' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP2_7",
        "orderInRule": 2,
        "sourceSection": "rP2",
        "sourceNo": 7,
        "ref": "25 (e) Dinajpur-2024",
        "shortAnswer": "and so",
        "questionText": "People like it as it is cheap.",
        "answerText": "It is cheap and so people like it.",
        "questionTokens": [
          {
            "t": "text",
            "v": "People like it "
          },
          {
            "t": "mk",
            "w": "as",
            "pos": "as (কারণ)",
            "ans": false
          },
          {
            "t": "text",
            "v": " it is cheap."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It is cheap "
          },
          {
            "t": "mk",
            "w": "and so",
            "pos": "and so (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " people like it."
          }
        ],
        "questionBn": "সস্তা হওয়ায় মানুষ এটি পছন্দ করে।",
        "answerBn": "এটি সস্তা এবং তাই লোকেরা এটি পছন্দ করে।",
        "pdfAlts": [],
        "explanationBn": "এখানে কারণটি ('as it is cheap') বাক্যের শেষে আছে। Rule 1 অনুযায়ী কারণটিকে আগে এনে 'It is cheap and so people like it.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP2_12",
        "orderInRule": 3,
        "sourceSection": "rP2",
        "sourceNo": 12,
        "ref": "37 (j) Rajshahi-2016",
        "shortAnswer": "and so",
        "questionText": "As the bear went away, he escaped himself.",
        "answerText": "The bear went away and so he escaped himself.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "As",
            "pos": "As (কারণ)",
            "ans": false
          },
          {
            "t": "text",
            "v": " the bear went away, he escaped himself."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The bear went away "
          },
          {
            "t": "mk",
            "w": "and so",
            "pos": "and so (Conj)",
            "ans": true
          },
          {
            "t": "text",
            "v": " he escaped himself."
          }
        ],
        "questionBn": "ভালুক চলে যেতেই সে নিজেই পালিয়ে গেল।",
        "answerBn": "ভালুকটি চলে গেল এবং সে নিজেই পালিয়ে গেল। =এবং তাই",
        "pdfAlts": [
          {
            "text": "The bear went away and he escaped himself.",
            "note": ""
          }
        ],
        "explanationBn": "ভাল্লুক চলে যাওয়ার কারণে সে নিজেকে রক্ষা করতে পেরেছিল। Rule 1 অনুযায়ী 'As' বাদ দিয়ে মাঝে 'and so' (PDF বিকল্পে শুধু 'and') বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P14",
    "code": "P-14",
    "targetType": "compound",
    "directionLabel": "Complex → Compound",
    "title": "so … that → very … and so",
    "pdfSection": "Complex to Compound",
    "pdfRule": "Rule 9",
    "pdfPage": "পৃষ্ঠা ১৫",
    "formula": "Subject + be + so + adj + that + clause → Subject + be + very + adj + and so + clause",
    "summaryBn": "Complex বাক্যে 'so ... that' থাকলে 'so'-এর স্থানে 'very' এবং 'that'-এর স্থানে 'and so' (বা 'and') বসিয়ে Compound করতে হয়।",
    "whyChangedBn": "'that she cannot stand' একটি subordinate adverb clause of result ছিল। Compound বাক্যে দুটি সমান clause বানাতে 'so ... that' বদলে 'very ... and so' করা হয়েছে।",
    "trapNoteBn": "এটি Simple 'too...to' নয়, বরং Complex 'so...that'—তাই এখানে সরাসরি PDF Complex to Compound Rule 9 প্রযোজ্য।",
    "count": 1,
    "examples": [
      {
        "id": "rP2_9",
        "orderInRule": 1,
        "sourceSection": "rP2",
        "sourceNo": 9,
        "ref": "29 (j) Jashore-2023",
        "shortAnswer": "and so",
        "questionText": "She is so weak that she cannot stand.",
        "answerText": "She is very weak and so she cannot stand.",
        "questionTokens": [
          {
            "t": "text",
            "v": "She is "
          },
          {
            "t": "mk",
            "w": "so weak that",
            "pos": "so … that",
            "ans": false
          },
          {
            "t": "text",
            "v": " she cannot stand."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "She is "
          },
          {
            "t": "mk",
            "w": "very weak and so",
            "pos": "very … and so",
            "ans": true
          },
          {
            "t": "text",
            "v": " she cannot stand."
          }
        ],
        "questionBn": "সে এতটাই দুর্বল যে সে দাঁড়াতে পারে না।",
        "answerBn": "সে খুব দুর্বল তাই সে দাঁড়াতে পারে না।",
        "pdfAlts": [],
        "explanationBn": "এটি Complex 'so ... that' কাঠামো ('so weak that she cannot stand')। Complex to Compound Rule 9 অনুযায়ী 'so' বদলে 'very' এবং 'that' বদলে 'and so' বসিয়ে 'She is very weak and so she cannot stand.' করা হয়েছে।",
        "reclassifiedNote": "মূল HTML-এ এটি 'rP2' মিশ্র রুলে ছিল; এটি 'too…to' নয়, বরং Complex 'so…that' হওয়ায় আলাদা করা হয়েছে।"
      }
    ]
  },
  {
    "id": "P15",
    "code": "P-15",
    "targetType": "compound",
    "directionLabel": "Simple → Compound",
    "title": "too … to → very … and so + cannot / could not",
    "pdfSection": "Simple to Compound",
    "pdfRule": "Rule 4",
    "pdfPage": "পৃষ্ঠা ১২",
    "formula": "Sub + be + too + adj + to + V1 → Sub + be + very + adj + and so + sub + cannot/could not + V1",
    "summaryBn": "Simple বাক্যে 'too ... to' থাকলে 'too' বদলে 'very' এবং 'to' বদলে 'and so + subject + cannot/could not' বসাতে হয়।",
    "whyChangedBn": "'too ... to' একটি না-বোধক ভাব বহনকারী Simple কাঠামো। Compound করতে না-বোধক ফলটিকে 'and so + cannot/could not' দিয়ে একটি স্বাধীন clause করা হয়েছে।",
    "trapNoteBn": "মূল verb present ('is') হলে 'cannot' এবং past ('was') হলে অবশ্যই 'could not' বসবে।",
    "count": 2,
    "examples": [
      {
        "id": "rP2_10",
        "orderInRule": 1,
        "sourceSection": "rP2",
        "sourceNo": 10,
        "ref": "31 (f) Chattogram-2023",
        "shortAnswer": "and so",
        "questionText": "He was too poor to buy this food.",
        "answerText": "He was very poor and so he could not buy this food.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He was "
          },
          {
            "t": "mk",
            "w": "too poor to buy",
            "pos": "too … to",
            "ans": false
          },
          {
            "t": "text",
            "v": " this food."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He was "
          },
          {
            "t": "mk",
            "w": "very poor and so he could not buy",
            "pos": "very … and so couldn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " this food."
          }
        ],
        "questionBn": "তিনি এই খাবার কেনার জন্য খুব দরিদ্র ছিল.",
        "answerBn": "সে খুবই দরিদ্র ছিল তাই সে এই খাবার কিনতে পারেনি।",
        "pdfAlts": [],
        "explanationBn": "এখানে 'too poor to buy' এবং মূল verb 'was' past tense-এ। Simple to Compound Rule 4 অনুযায়ী 'He was very poor and so he could not buy this food.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP2_11",
        "orderInRule": 2,
        "sourceSection": "rP2",
        "sourceNo": 11,
        "ref": "33 (a) Barishal-2023",
        "shortAnswer": "and so",
        "questionText": "He is too poor to buy a pen.",
        "answerText": "He is very poor and so he cannot buy a pen.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He is "
          },
          {
            "t": "mk",
            "w": "too poor to buy",
            "pos": "too … to",
            "ans": false
          },
          {
            "t": "text",
            "v": " a pen."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He is "
          },
          {
            "t": "mk",
            "w": "very poor and so he cannot buy",
            "pos": "very … and so cannot",
            "ans": true
          },
          {
            "t": "text",
            "v": " a pen."
          }
        ],
        "questionBn": "তিনি একটি কলম কিনতে খুব গরীব.",
        "answerBn": "সে খুবই গরীব তাই সে কলম কিনতে পারে না।",
        "pdfAlts": [],
        "explanationBn": "এখানে 'too poor to buy' এবং মূল verb 'is' present tense-এ। Simple to Compound Rule 4 অনুযায়ী 'He is very poor and so he cannot buy a pen.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P16",
    "code": "P-16",
    "targetType": "compound",
    "directionLabel": "Complex → Compound",
    "title": "Relative Pronoun (who / which / that) → and + Pronoun",
    "pdfSection": "Complex to Compound",
    "pdfRule": "Rule 8",
    "pdfPage": "পৃষ্ঠা ১৫",
    "formula": "… noun + who/which/that + clause → Two clauses joined by 'and + he/it/they'",
    "summaryBn": "Relative pronoun ('who/which/that') যুক্ত subordinate clause-কে ভেঙে দুটি স্বাধীন clause বানিয়ে মাঝে 'and + প্রাসঙ্গিক pronoun' বসাতে হয়।",
    "whyChangedBn": "Relative pronoun মূল বাক্যটিকে Complex বানিয়েছিল। Compound করতে সেটিকে তুলে দিয়ে পূর্ববর্তী noun-এর সাথে মিলিয়ে personal pronoun ('he', 'it', 'they') ও 'and' যুক্ত করা হয়েছে।",
    "trapNoteBn": "Singular ব্যক্তির ক্ষেত্রে 'he', singular বস্তু হলে 'it', আর plural হলে 'they' বসাবে।",
    "count": 3,
    "examples": [
      {
        "id": "rP3_4",
        "orderInRule": 1,
        "sourceSection": "rP3",
        "sourceNo": 4,
        "ref": "8 (d) Dinajpur-2026",
        "shortAnswer": "and",
        "questionText": "The insects which are harmful to our crops are eaten up by birds.",
        "answerText": "Some insects are harmful to our crops and they are eaten up by birds.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The insects "
          },
          {
            "t": "mk",
            "w": "which are",
            "pos": "Relative clause",
            "ans": false
          },
          {
            "t": "text",
            "v": " harmful to our crops are eaten up by birds."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Some insects are harmful to our crops "
          },
          {
            "t": "mk",
            "w": "and they are",
            "pos": "and + pronoun",
            "ans": true
          },
          {
            "t": "text",
            "v": " eaten up by birds."
          }
        ],
        "questionBn": "আমাদের ফসলের জন্য ক্ষতিকর পোকামাকড় পাখি খেয়ে ফেলে।",
        "answerBn": "কিছু পোকামাকড় আমাদের ফসলের জন্য ক্ষতিকারক এবং তারা পাখি খেয়ে ফেলে।",
        "pdfAlts": [],
        "explanationBn": "'The insects which are harmful' অংশে 'insects' plural। Complex to Compound Rule 8 অনুযায়ী ভেঙে দুটি স্বাধীন clause করে 'Some insects are harmful to our crops and they are eaten up by birds.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP3_8",
        "orderInRule": 2,
        "sourceSection": "rP3",
        "sourceNo": 8,
        "ref": "20 (d) Rajshahi-2024",
        "shortAnswer": "and it",
        "questionText": "Its main source is the rain that creates streams, lakes and rivers.",
        "answerText": "Its main source is the rain and it creates streams, lakes and rivers.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Its main source is the rain "
          },
          {
            "t": "mk",
            "w": "that creates",
            "pos": "Relative pronoun",
            "ans": false
          },
          {
            "t": "text",
            "v": " streams, lakes and rivers."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Its main source is the rain "
          },
          {
            "t": "mk",
            "w": "and it creates",
            "pos": "and + pronoun",
            "ans": true
          },
          {
            "t": "text",
            "v": " streams, lakes and rivers."
          }
        ],
        "questionBn": "এর প্রধান উৎস হল বৃষ্টি যা স্রোত, হ্রদ এবং নদী সৃষ্টি করে।",
        "answerBn": "এর প্রধান উৎস বৃষ্টি এবং এটি স্রোত, হ্রদ এবং নদী সৃষ্টি করে। =এবং এটা",
        "pdfAlts": [
          {
            "text": "Its main source is the rain and the rain creates streams, lakes and rivers.",
            "note": ""
          }
        ],
        "explanationBn": "'the rain that creates...' অংশে 'that' বলতে 'the rain' (singular)-কে বোঝাচ্ছে। Rule 8 অনুযায়ী 'that' বদলে 'and it' বসিয়ে 'Its main source is the rain and it creates streams, lakes and rivers.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP3_10",
        "orderInRule": 3,
        "sourceSection": "rP3",
        "sourceNo": 10,
        "ref": "34 (i) Dinajpur-2023",
        "shortAnswer": "and he",
        "questionText": "I helped a man who was blind.",
        "answerText": "I helped a man and he was blind.",
        "questionTokens": [
          {
            "t": "text",
            "v": "I helped a man "
          },
          {
            "t": "mk",
            "w": "who was",
            "pos": "Relative pronoun",
            "ans": false
          },
          {
            "t": "text",
            "v": " blind."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "I helped a man "
          },
          {
            "t": "mk",
            "w": "and he was",
            "pos": "and + pronoun",
            "ans": true
          },
          {
            "t": "text",
            "v": " blind."
          }
        ],
        "questionBn": "আমি একজন অন্ধকে সাহায্য করেছি।",
        "answerBn": "আমি একজন লোককে সাহায্য করেছি এবং সে অন্ধ ছিল। =এবং তিনি",
        "pdfAlts": [],
        "explanationBn": "'a man who was blind' অংশে 'who' বলতে 'a man'-কে বোঝাচ্ছে। Rule 8 অনুযায়ী 'who' তুলে 'and he' বসিয়ে 'I helped a man and he was blind.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P17",
    "code": "P-17",
    "targetType": "compound",
    "directionLabel": "Complex → Compound",
    "title": "Noun Clause (that) → [২য় অংশ] + and + [১ম অংশ + it]",
    "pdfSection": "Complex to Compound",
    "pdfRule": "Rule 7",
    "pdfPage": "পৃষ্ঠা ১৫",
    "formula": "Sub + V + that + Clause 2 → Clause 2 + and + Sub + V + it/this",
    "summaryBn": "'We know/remember that ...' কাঠামোতে 'that'-এর পরের clause-টি প্রথমে এনে 'and' যোগ করে প্রথম clause-টি শেষে লিখে object হিসেবে 'it' বসাতে হয়।",
    "whyChangedBn": "'that'-এর পরের clause-টি একটি subordinate noun clause ছিল। Compound বাক্যে দুটি সমান স্বাধীন clause করতে 'that' বাদ দিয়ে ক্রম উল্টে 'and ... it' বসানো হয়েছে।",
    "trapNoteBn": "প্রথম clause-টিকে শেষে নিলে transitive verb ('know', 'remember')-এর পর অবশ্যই 'it' (বা 'this') বসাতে হবে।",
    "count": 4,
    "examples": [
      {
        "id": "rP3_1",
        "orderInRule": 1,
        "sourceSection": "rP3",
        "sourceNo": 1,
        "ref": "3 (f) Jashore-2026",
        "shortAnswer": "and",
        "questionText": "We know that poets of all ages have described the beauty of rainy days.",
        "answerText": "Poets of all ages have described the beauty of rainy days and we know it.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "We know that",
            "pos": "Noun clause (that)",
            "ans": false
          },
          {
            "t": "text",
            "v": " poets of all ages have described the beauty of rainy days."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Poets of all ages have described the beauty of rainy days "
          },
          {
            "t": "mk",
            "w": "and we know it",
            "pos": "and + clause + it",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "আমরা জানি সব বয়সের কবিরা বর্ষার দিনের সৌন্দর্য বর্ণনা করেছেন।",
        "answerBn": "সব বয়সের কবিরা বর্ষার দিনের সৌন্দর্য বর্ণনা করেছেন এবং আমরা তা জানি।",
        "pdfAlts": [],
        "explanationBn": "Complex বাক্যে 'that'-এর পরের clause-টি আগে এনে Rule 7 অনুযায়ী 'Poets of all ages have described the beauty of rainy days and we know it.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP3_3",
        "orderInRule": 2,
        "sourceSection": "rP3",
        "sourceNo": 3,
        "ref": "6 (c) Sylhet-2026",
        "shortAnswer": "and",
        "questionText": "We know that a lie breeds thousands of lies.",
        "answerText": "A lie breeds thousands of lies and we know it.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "We know that",
            "pos": "Noun clause (that)",
            "ans": false
          },
          {
            "t": "text",
            "v": " a lie breeds thousands of lies."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "A lie breeds thousands of lies "
          },
          {
            "t": "mk",
            "w": "and we know it",
            "pos": "and + clause + it",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "আমরা জানি যে একটি মিথ্যা হাজার হাজার মিথ্যার জন্ম দেয়।",
        "answerBn": "একটি মিথ্যা হাজার হাজার মিথ্যার জন্ম দেয় এবং আমরা তা জানি।",
        "pdfAlts": [],
        "explanationBn": "'We know that a lie breeds thousands of lies.' বাক্যটিকে Rule 7 অনুযায়ী উল্টে 'A lie breeds thousands of lies and we know it.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP3_5",
        "orderInRule": 3,
        "sourceSection": "rP3",
        "sourceNo": 5,
        "ref": "11 (i) Rajshahi-2025; Chattogram-2017; Sylhet-2024",
        "shortAnswer": "and",
        "questionText": "We should remember that industry is the key to success.",
        "answerText": "Industry is the key to success and we should remember it.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "We should remember that",
            "pos": "Noun clause (that)",
            "ans": false
          },
          {
            "t": "text",
            "v": " industry is the key to success."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Industry is the key to success "
          },
          {
            "t": "mk",
            "w": "and we should remember it",
            "pos": "and + clause + it",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "আমাদের মনে রাখা উচিত যে শিল্প সাফল্যের চাবিকাঠি।",
        "answerBn": "শিল্প সাফল্যের চাবিকাঠি এবং আমাদের এটি মনে রাখা উচিত।",
        "pdfAlts": [],
        "explanationBn": "এই Rajshahi-2025/Chattogram-2017/Sylhet-2024 বোর্ড প্রশ্নে 'We should remember that ...' থাকায় Rule 7 অনুযায়ী 'Industry is the key to success and we should remember it.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP3_6",
        "orderInRule": 4,
        "sourceSection": "rP3",
        "sourceNo": 6,
        "ref": "15 (i) Sylhet-2025",
        "shortAnswer": "and",
        "questionText": "We should remember that industry is the key to success.",
        "answerText": "Industry is the key to success and we should remember it.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "We should remember that",
            "pos": "Noun clause (that)",
            "ans": false
          },
          {
            "t": "text",
            "v": " industry is the key to success."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Industry is the key to success "
          },
          {
            "t": "mk",
            "w": "and we should remember it",
            "pos": "and + clause + it",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "আমাদের মনে রাখা উচিত যে শিল্প সাফল্যের চাবিকাঠি।",
        "answerBn": "শিল্প সাফল্যের চাবিকাঠি এবং আমাদের এটি মনে রাখা উচিত।",
        "pdfAlts": [
          {
            "text": "Industry is the key to success and we should remember this.",
            "note": ""
          }
        ],
        "explanationBn": "Sylhet-2025 বোর্ডের এই প্রশ্নেও Rule 7 অনুযায়ী 'that' বাদ দিয়ে মূল বক্তব্য আগে এনে 'Industry is the key to success and we should remember it.' (PDF বিকল্পে 'this') করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P18",
    "code": "P-18",
    "targetType": "compound",
    "directionLabel": "Simple → Compound",
    "title": "Adjective + Noun / Participle (called) → দুটি Clause + and",
    "pdfSection": "Simple to Compound",
    "pdfRule": "Rule 1 ও PDF ছক পৃ. ১",
    "pdfPage": "পৃষ্ঠা ১ ও ১২",
    "formula": "Sub + is + adj + noun → Sub + is + noun + and + it is + adj | Noun + called X → Noun + and he was called X",
    "summaryBn": "Noun-এর আগে থাকা adjective বা পরের past participle ('called')-কে আলাদা একটি স্বাধীন clause বানিয়ে 'and + pronoun + be' দিয়ে যুক্ত করতে হয়।",
    "whyChangedBn": "মূল Simple বাক্যে মাত্র একটিই finite verb ছিল। Compound করতে modifier-টিকে ('destructive', 'great', 'called Ruplal') আলাদা finite clause হিসেবে প্রকাশ করা হয়েছে।",
    "trapNoteBn": "বাক্য present ('is') হলে 'it is', আর অতীত গল্প ('there lived') হলে 'he was called' বসবে।",
    "count": 3,
    "examples": [
      {
        "id": "rP3_2",
        "orderInRule": 1,
        "sourceSection": "rP3",
        "sourceNo": 2,
        "ref": "5 (g) Chattogram-2026",
        "shortAnswer": "and",
        "questionText": "Earthquake is a destructive natural phenomenon.",
        "answerText": "Earthquake is a natural phenomenon and it is destructive.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Earthquake is a "
          },
          {
            "t": "mk",
            "w": "destructive",
            "pos": "Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " natural phenomenon."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Earthquake is a natural phenomenon "
          },
          {
            "t": "mk",
            "w": "and it is destructive",
            "pos": "and + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "ভূমিকম্প একটি ধ্বংসাত্মক প্রাকৃতিক ঘটনা।",
        "answerBn": "ভূমিকম্প একটি প্রাকৃতিক ঘটনা এবং এটি ধ্বংসাত্মক।",
        "pdfAlts": [],
        "explanationBn": "'a destructive natural phenomenon' phrase-এর adjective 'destructive'-কে আলাদা করে 'Earthquake is a natural phenomenon and it is destructive.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP3_7",
        "orderInRule": 2,
        "sourceSection": "rP3",
        "sourceNo": 7,
        "ref": "18 (a) Mymensingh-2025",
        "shortAnswer": "and",
        "questionText": "Optimism is a great quality.",
        "answerText": "Optimism is a quality and it is great.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Optimism is a "
          },
          {
            "t": "mk",
            "w": "great",
            "pos": "Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " quality."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Optimism is a quality "
          },
          {
            "t": "mk",
            "w": "and it is great",
            "pos": "and + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "আশাবাদ একটি মহান গুণ.",
        "answerBn": "আশাবাদ একটি গুণ এবং এটি মহান.",
        "pdfAlts": [],
        "explanationBn": "'a great quality' phrase-এর adjective 'great'-কে আলাদা clause বানিয়ে 'Optimism is a quality and it is great.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rP3_11",
        "orderInRule": 3,
        "sourceSection": "rP3",
        "sourceNo": 11,
        "ref": "40 (a) Sylhet-2016",
        "shortAnswer": "and he",
        "questionText": "Long time ago, there lived a young man called Ruplal.",
        "answerText": "Long time ago, there lived a young man and he was called Ruplal.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Long time ago, there lived a young man "
          },
          {
            "t": "mk",
            "w": "called Ruplal",
            "pos": "Past Participle",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Long time ago, there lived a young man "
          },
          {
            "t": "mk",
            "w": "and he was called Ruplal",
            "pos": "and + clause",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "বহুকাল আগে সেখানে বাস করত রূপলাল নামে এক যুবক।",
        "answerBn": "বহুকাল আগে, সেখানে এক যুবক বাস করত, তার নাম রূপলাল। =এবং তিনি",
        "pdfAlts": [],
        "explanationBn": "'a young man called Ruplal' অংশে 'called' past participle ও মূল verb 'lived' past tense-এ। তাই আলাদা clause বানিয়ে 'Long time ago, there lived a young man and he was called Ruplal.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "P19",
    "code": "P-19",
    "targetType": "compound",
    "directionLabel": "Simple → Compound",
    "title": "Object / Prepositional Phrase → There are … and …",
    "pdfSection": "Simple to Compound",
    "pdfRule": "PDF ছক পৃ. ১ (দুটি স্বাধীন Clause + and)",
    "pdfPage": "পৃষ্ঠা ১",
    "formula": "Sub + V + noun phrase → There are + noun phrase + and + sub + V + them",
    "summaryBn": "একটিমাত্র finite verb-যুক্ত বাক্যে object বা prepositional phrase থাকলে 'There are ...' দিয়ে অস্তিত্বসূচক প্রথম clause গড়ে 'and' ও pronoun ('them') দিয়ে দ্বিতীয় clause যুক্ত করা হয়।",
    "whyChangedBn": "এখানে কোনো participle, to-infinitive বা by/without phrase নেই। তাই Compound বাক্যের দুটি সমান স্বাধীন clause গড়তে 'There are' ব্যবহার করা হয়েছে।",
    "trapNoteBn": "মূল বাক্যে noun-টি plural ('tube-wells and fountains', 'educative programmes') বলে 'There are' ও শেষে pronoun 'them' বসেছে।",
    "count": 2,
    "examples": [
      {
        "id": "rP3_9",
        "orderInRule": 1,
        "sourceSection": "rP3",
        "sourceNo": 9,
        "ref": "21 (f) Jashore-2024",
        "shortAnswer": "and",
        "questionText": "We drink water from tube-wells and fountains.",
        "answerText": "There are tube-wells and fountains and we drink water from them.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We drink water "
          },
          {
            "t": "mk",
            "w": "from tube-wells and fountains",
            "pos": "Prep phrase",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "There are tube-wells and fountains and",
            "pos": "There are…and",
            "ans": true
          },
          {
            "t": "text",
            "v": " we drink water "
          },
          {
            "t": "mk",
            "w": "from them",
            "pos": "Pronoun",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "আমরা নলকূপ ও ফোয়ারা থেকে পানি পান করি।",
        "answerBn": "সেখানে নলকূপ ও ফোয়ারা রয়েছে এবং আমরা সেগুলো থেকে পানি পান করি।",
        "pdfAlts": [
          {
            "text": "We drink water not only from tubewells but also from fountains.",
            "note": ""
          }
        ],
        "explanationBn": "'from tube-wells and fountains' phrase-টি থাকায় অস্তিত্বসূচক clause তৈরি করে 'There are tube-wells and fountains and we drink water from them.' করা হয়েছে। (PDF-এ 'not only...but also' বিকল্পও আছে।)",
        "reclassifiedNote": ""
      },
      {
        "id": "rP3_12",
        "orderInRule": 2,
        "sourceSection": "rP3",
        "sourceNo": 12,
        "ref": "43 (g) Dhaka-2015",
        "shortAnswer": "and",
        "questionText": "Television should telecast educative programmes.",
        "answerText": "There are educative programmes and television should telecast them.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Television should telecast "
          },
          {
            "t": "mk",
            "w": "educative programmes",
            "pos": "Object phrase",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "There are educative programmes and",
            "pos": "There are…and",
            "ans": true
          },
          {
            "t": "text",
            "v": " television should telecast "
          },
          {
            "t": "mk",
            "w": "them",
            "pos": "Pronoun",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "টেলিভিশনে শিক্ষামূলক অনুষ্ঠান সম্প্রচার করা উচিত।",
        "answerBn": "শিক্ষামূলক অনুষ্ঠান আছে এবং টেলিভিশনে সেগুলো প্রচার করা উচিত।",
        "pdfAlts": [
          {
            "text": "Television telecast programmes and they should be educative.",
            "note": "মূল PDF-এ 'should telecast'-এর বদলে 'telecast' ছাপা হয়েছে"
          }
        ],
        "explanationBn": "'educative programmes' object-টিকে অস্তিত্বসূচক clause বানিয়ে 'There are educative programmes and television should telecast them.' করা হয়েছে। (PDF বিকল্পে 'Television telecast programmes and they should be educative.' মুদ্রিত আছে।)",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "E1",
    "code": "E-01",
    "targetType": "exclamatory",
    "directionLabel": "Assertive → Exclamatory",
    "title": "a / an + (very/great) + Adj + Noun → What a / an …!",
    "pdfSection": "Assertive to Exclamatory",
    "pdfRule": "Rule 1",
    "pdfPage": "বইয়ের Rule 27",
    "formula": "Sub + verb + a/an + (very/great) + adj + noun → What a/an + adj + noun + sub + verb!",
    "summaryBn": "বাক্যে 'a / an'-এর পর adjective ও noun থাকলে শুরুতে 'What a / an' বসিয়ে noun পর্যন্ত এনে শেষে subject ও verb লিখে বিস্ময়চিহ্ন (!) দিতে হয়।",
    "whyChangedBn": "সাধারণ বর্ণনামূলক বাক্যকে বিস্ময়সূচক করতে noun phrase-টিকে জোর দিয়ে শুরুতে আনা হয়েছে এবং 'very / great' বাদ দিয়ে 'What a / an' ব্যবহার করা হয়েছে।",
    "trapNoteBn": "Adj-এর প্রথম ধ্বনি vowel হলে 'What an', consonant হলে 'What a' এবং uncountable noun (যেমন news) হলে কোনো article না বসিয়ে শুধু 'What' বসবে।",
    "count": 25,
    "examples": [
      {
        "id": "rE1_2",
        "orderInRule": 1,
        "sourceSection": "rE1",
        "sourceNo": 2,
        "ref": "2 (b) Rajshahi-2026",
        "shortAnswer": "What",
        "questionText": "It is an extremely serious crime.",
        "answerText": "What an extremely serious crime it is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "an extremely",
            "pos": "Article + Adv",
            "ans": false
          },
          {
            "t": "text",
            "v": " serious crime."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What an",
            "pos": "What an",
            "ans": true
          },
          {
            "t": "text",
            "v": " extremely serious crime it is!"
          }
        ],
        "questionBn": "এটি একটি অত্যন্ত গুরুতর অপরাধ।",
        "answerBn": "এটা কি চরম অপরাধ!",
        "pdfAlts": [],
        "explanationBn": "এখানে 'an extremely serious crime' একটি singular noun phrase। Rule 1 অনুযায়ী শুরুতে 'What an' বসিয়ে noun phrase সামনে ও 'it is!' শেষে দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_3",
        "orderInRule": 2,
        "sourceSection": "rE1",
        "sourceNo": 3,
        "ref": "3 (b) Jashore-2026",
        "shortAnswer": "What a",
        "questionText": "It creates a very calm and refreshing atmosphere.",
        "answerText": "What a calm and refreshing atmosphere it creates!",
        "questionTokens": [
          {
            "t": "text",
            "v": "It creates "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " calm and refreshing atmosphere."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " calm and refreshing atmosphere it creates!"
          }
        ],
        "questionBn": "এটি একটি খুব শান্ত এবং সতেজ পরিবেশ তৈরি করে।",
        "answerBn": "এটা কী এক শান্ত ও সতেজ পরিবেশ সৃষ্টি করে! =কি ক",
        "pdfAlts": [],
        "explanationBn": "'a very calm and refreshing atmosphere' noun phrase-এ article 'a' আছে। তাই 'very' বাদ দিয়ে শুরুতে 'What a' ও শেষে 'it creates!' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_4",
        "orderInRule": 3,
        "sourceSection": "rE1",
        "sourceNo": 4,
        "ref": "4 (h) Cumilla-2026",
        "shortAnswer": "What a",
        "questionText": "They think she is a very boring girl.",
        "answerText": "What a boring girl they think she is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "They think she is "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " boring girl."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " boring girl they think she is!"
          }
        ],
        "questionBn": "তারা মনে করে সে খুব বিরক্তিকর মেয়ে।",
        "answerBn": "তারা কি এক বিরক্তিকর মেয়ে মনে করে! =কি ক",
        "pdfAlts": [],
        "explanationBn": "এখানে মূল noun phrase হলো 'a very boring girl' ('they think'-এর পরে)। তাই 'very' তুলে 'What a boring girl' শুরুতে এনে শেষে 'they think she is!' রাখা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_7",
        "orderInRule": 4,
        "sourceSection": "rE1",
        "sourceNo": 7,
        "ref": "7 (h) Barishal-2026",
        "shortAnswer": "What an",
        "questionText": "It is a very effective way of knowing something.",
        "answerText": "What an effective way of knowing something it is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " effective way of knowing something."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What an",
            "pos": "What an",
            "ans": true
          },
          {
            "t": "text",
            "v": " effective way of knowing something it is!"
          }
        ],
        "questionBn": "এটি কিছু জানার একটি খুব কার্যকর উপায়।",
        "answerBn": "এটা কিছু জানার কি একটি কার্যকর উপায়!",
        "pdfAlts": [],
        "explanationBn": "'effective' vowel ধ্বনি দিয়ে শুরু হওয়ায় 'very' বাদ দিয়ে 'What an effective way...' করা হয়েছে এবং শেষে 'it is!' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_11",
        "orderInRule": 5,
        "sourceSection": "rE1",
        "sourceNo": 11,
        "ref": "11 (j) Rajshahi-2025; Chattogram-2017; Sylhet-2024",
        "shortAnswer": "What a",
        "questionText": "An idle man leads a very miserable life.",
        "answerText": "What a miserable life an idle man leads!",
        "questionTokens": [
          {
            "t": "text",
            "v": "An idle man leads "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " miserable life."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " miserable life an idle man leads!"
          }
        ],
        "questionBn": "একজন অলস মানুষ খুব দুঃখজনক জীবনযাপন করে।",
        "answerBn": "একজন অলস মানুষ কতই না দুঃখজনক জীবনযাপন করে! =কি ক",
        "pdfAlts": [],
        "explanationBn": "'a very miserable life' noun phrase-এ 'a' থাকায় 'very' তুলে 'What a miserable life' শুরুতে এনে শেষে 'an idle man leads!' দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_12",
        "orderInRule": 6,
        "sourceSection": "rE1",
        "sourceNo": 12,
        "ref": "12 (h) Jashore-2025",
        "shortAnswer": "What a",
        "questionText": "An idle student leads a very miserable life.",
        "answerText": "What a miserable life an idle student leads!",
        "questionTokens": [
          {
            "t": "text",
            "v": "An idle student leads "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " miserable life."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " miserable life an idle student leads!"
          }
        ],
        "questionBn": "একজন অলস ছাত্র খুব দুঃখজনক জীবনযাপন করে।",
        "answerBn": "একজন অলস ছাত্রের জীবন কত দুঃখজনক! =কি ক",
        "pdfAlts": [],
        "explanationBn": "আগের মতোই 'a very miserable life' থাকায় 'very' বাদ দিয়ে 'What a miserable life' শুরুতে এবং 'an idle student leads!' শেষে বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_13",
        "orderInRule": 7,
        "sourceSection": "rE1",
        "sourceNo": 13,
        "ref": "13 (a) Cumilla-2025",
        "shortAnswer": "What a",
        "questionText": "We have faced a very severe flood recently.",
        "answerText": "What a severe flood we have faced recently!",
        "questionTokens": [
          {
            "t": "text",
            "v": "We have faced "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " severe flood recently."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " severe flood we have faced recently!"
          }
        ],
        "questionBn": "সম্প্রতি আমরা খুব ভয়াবহ বন্যার সম্মুখীন হয়েছি।",
        "answerBn": "সম্প্রতি আমরা কী ভয়াবহ বন্যার মুখোমুখি হয়েছি! =কি ক",
        "pdfAlts": [],
        "explanationBn": "'a very severe flood' থাকায় 'very' বাদ দিয়ে শুরুতে 'What a severe flood' এবং শেষে 'we have faced recently!' রাখা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_14",
        "orderInRule": 8,
        "sourceSection": "rE1",
        "sourceNo": 14,
        "ref": "15 (j) Sylhet-2025",
        "shortAnswer": "What a",
        "questionText": "An idle man leads a very miserable life.",
        "answerText": "What a miserable life an idle man leads!",
        "questionTokens": [
          {
            "t": "text",
            "v": "An idle man leads "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " miserable life."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " miserable life an idle man leads!"
          }
        ],
        "questionBn": "একজন অলস মানুষ খুব দুঃখজনক জীবনযাপন করে।",
        "answerBn": "একজন অলস মানুষ কতই না দুঃখজনক জীবনযাপন করে! =কি ক",
        "pdfAlts": [],
        "explanationBn": "'a very miserable life' noun phrase-কে Rule 1 অনুসারে 'What a miserable life' করে শুরুতে আনা হয়েছে এবং 'an idle man leads!' শেষে গেছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_15",
        "orderInRule": 9,
        "sourceSection": "rE1",
        "sourceNo": 15,
        "ref": "17 (d) Dinajpur-2025",
        "shortAnswer": "What a",
        "questionText": "He becomes a very valuable person.",
        "answerText": "What a valuable person he becomes!",
        "questionTokens": [
          {
            "t": "text",
            "v": "He becomes "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " valuable person."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " valuable person he becomes!"
          }
        ],
        "questionBn": "সে খুব মূল্যবান ব্যক্তি হয়ে ওঠে।",
        "answerBn": "সে কী মূল্যবান ব্যক্তি হয়ে ওঠে! =কি ক",
        "pdfAlts": [],
        "explanationBn": "'a very valuable person' থাকায় 'very' বাদ দিয়ে 'What a valuable person' শুরুতে এবং 'he becomes!' শেষে বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_16",
        "orderInRule": 10,
        "sourceSection": "rE1",
        "sourceNo": 16,
        "ref": "18 (i) Mymensingh-2025",
        "shortAnswer": "What a",
        "questionText": "It is a vivid quality.",
        "answerText": "What a vivid quality it is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "a",
            "pos": "Article",
            "ans": false
          },
          {
            "t": "text",
            "v": " vivid quality."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " vivid quality it is!"
          }
        ],
        "questionBn": "এটি একটি প্রাণবন্ত গুণ।",
        "answerBn": "এটা কি একটি প্রাণবন্ত গুণ! =কি ক",
        "pdfAlts": [],
        "explanationBn": "এখানে 'very' নেই, কিন্তু noun phrase 'a vivid quality'-তে article 'a' আছে। তাই Rule 1 অনুযায়ী শুরুতে 'What a vivid quality' এবং শেষে 'it is!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_17",
        "orderInRule": 11,
        "sourceSection": "rE1",
        "sourceNo": 17,
        "ref": "19 (b) Dhaka-2024",
        "shortAnswer": "What a",
        "questionText": "It presents a very beautiful sight.",
        "answerText": "What a beautiful sight it presents!",
        "questionTokens": [
          {
            "t": "text",
            "v": "It presents "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " beautiful sight."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " beautiful sight it presents!"
          }
        ],
        "questionBn": "এটি একটি খুব সুন্দর দৃশ্য উপস্থাপন করে.",
        "answerBn": "এটা কি সুন্দর দৃশ্য উপস্থাপন করে! =কি ক",
        "pdfAlts": [],
        "explanationBn": "'a very beautiful sight' noun phrase-এ 'a' থাকায় 'very' তুলে 'What a beautiful sight' শুরুতে ও 'it presents!' শেষে বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_18",
        "orderInRule": 12,
        "sourceSection": "rE1",
        "sourceNo": 18,
        "ref": "20 (b) Rajshahi-2024",
        "shortAnswer": "What an",
        "questionText": "It is a very important asset.",
        "answerText": "What an important asset it is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " important asset."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What an",
            "pos": "What an",
            "ans": true
          },
          {
            "t": "text",
            "v": " important asset it is!"
          }
        ],
        "questionBn": "এটি একটি অত্যন্ত গুরুত্বপূর্ণ সম্পদ।",
        "answerBn": "এটা কি একটি গুরুত্বপূর্ণ সম্পদ!",
        "pdfAlts": [],
        "explanationBn": "'important' vowel ধ্বনি দিয়ে শুরু হওয়ায় 'very' বাদ দিয়ে 'What a' নয় বরং 'What an important asset it is!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_21",
        "orderInRule": 13,
        "sourceSection": "rE1",
        "sourceNo": 21,
        "ref": "23 (g) Chattogram-2024; Barishal-2019",
        "shortAnswer": "What an",
        "questionText": "It plays an effective role in the field of trade and commerce.",
        "answerText": "What an effective role it plays in the field of trade and commerce!",
        "questionTokens": [
          {
            "t": "text",
            "v": "It plays "
          },
          {
            "t": "mk",
            "w": "an",
            "pos": "Article",
            "ans": false
          },
          {
            "t": "text",
            "v": " effective role in the field of trade and commerce."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What an",
            "pos": "What an",
            "ans": true
          },
          {
            "t": "text",
            "v": " effective role it plays in the field of trade and commerce!"
          }
        ],
        "questionBn": "ব্যবসা-বাণিজ্যের ক্ষেত্রে এটি কার্যকর ভূমিকা পালন করে।",
        "answerBn": "ব্যবসা-বাণিজ্যের ক্ষেত্রে এটি কী কার্যকর ভূমিকা পালন করে! =কি একটি",
        "pdfAlts": [],
        "explanationBn": "এখানে 'very' নেই, কিন্তু 'an effective role' singular noun phrase থাকায় শুরুতে 'What an effective role' এনে বাকি অংশ শেষে বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_22",
        "orderInRule": 14,
        "sourceSection": "rE1",
        "sourceNo": 22,
        "ref": "24 (b) Barishal-2024",
        "shortAnswer": "What a",
        "questionText": "It is a very turbulent river.",
        "answerText": "What a turbulent river it is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " turbulent river."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " turbulent river it is!"
          }
        ],
        "questionBn": "এটি একটি অত্যন্ত উত্তাল নদী।",
        "answerBn": "সে কী উত্তাল নদী! =কি ক",
        "pdfAlts": [],
        "explanationBn": "'a very turbulent river' noun phrase থাকায় 'very' বাদ দিয়ে 'What a turbulent river it is!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_24",
        "orderInRule": 15,
        "sourceSection": "rE1",
        "sourceNo": 24,
        "ref": "26 (i) Mymensingh-2024",
        "shortAnswer": "What an",
        "questionText": "A corrupt person leads a very unhappy life.",
        "answerText": "What an unhappy life a corrupt person leads!",
        "questionTokens": [
          {
            "t": "text",
            "v": "A corrupt person leads "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " unhappy life."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What an",
            "pos": "What an",
            "ans": true
          },
          {
            "t": "text",
            "v": " unhappy life a corrupt person leads!"
          }
        ],
        "questionBn": "একজন দুর্নীতিগ্রস্ত ব্যক্তি খুব অসুখী জীবনযাপন করে।",
        "answerBn": "একজন দুর্নীতিপরায়ণ ব্যক্তি কী অসুখী জীবনযাপন করে! =কি একটি",
        "pdfAlts": [],
        "explanationBn": "'unhappy' vowel ধ্বনি দিয়ে শুরু হওয়ায় 'very' তুলে দিয়ে 'What an unhappy life a corrupt person leads!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_26",
        "orderInRule": 16,
        "sourceSection": "rE1",
        "sourceNo": 26,
        "ref": "28 (e) Rajshahi-2023",
        "shortAnswer": "What",
        "questionText": "It is a very good news.",
        "answerText": "What good news it is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " good news."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What",
            "pos": "What (no 'a')",
            "ans": true
          },
          {
            "t": "text",
            "v": " good news it is!"
          }
        ],
        "questionBn": "এটি একটি খুব ভাল খবর.",
        "answerBn": "এটা কি ভালো খবর!",
        "pdfAlts": [
          {
            "text": "What a good news it is!",
            "note": "মূল PDF-এ 'news'-এর আগে 'a' ছাপা হয়েছে"
          }
        ],
        "explanationBn": "'news' একটি uncountable noun—তাই ব্যাকরণগতভাবে 'a' বাদ দিয়ে শুধু 'What good news it is!' করা হয়েছে। (মূল PDF-এ 'What a good news' মুদ্রিত ছিল।)",
        "reclassifiedNote": "মূল PDF-এ 'What a good news' ছাপা থাকলেও 'news' uncountable হওয়ায় শুদ্ধ রূপে 'a' বাদ দেওয়া হয়েছে।"
      },
      {
        "id": "rE1_28",
        "orderInRule": 17,
        "sourceSection": "rE1",
        "sourceNo": 28,
        "ref": "31 (b) Chattogram-2023",
        "shortAnswer": "What a",
        "questionText": "It is a very serious crime.",
        "answerText": "What a serious crime it is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " serious crime."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " serious crime it is!"
          }
        ],
        "questionBn": "এটা খুবই গুরুতর অপরাধ।",
        "answerBn": "এটা কি গুরুতর অপরাধ! =কি ক",
        "pdfAlts": [],
        "explanationBn": "'a very serious crime' থাকায় 'very' বাদ দিয়ে শুরুতে 'What a serious crime' ও শেষে 'it is!' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_29",
        "orderInRule": 18,
        "sourceSection": "rE1",
        "sourceNo": 29,
        "ref": "32 (g) Sylhet-2023",
        "shortAnswer": "What a",
        "questionText": "He is a great fool.",
        "answerText": "What a fool he is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "He is "
          },
          {
            "t": "mk",
            "w": "a great",
            "pos": "a + great",
            "ans": false
          },
          {
            "t": "text",
            "v": " fool."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " fool he is!"
          }
        ],
        "questionBn": "সে বড় বোকা।",
        "answerBn": "সে কী বোকা! =কি ক",
        "pdfAlts": [],
        "explanationBn": "এখানে 'great' শব্দটি তীব্রতা বোঝাচ্ছে ('a great fool')। তাই 'great' বাদ দিয়ে শুধু 'What a fool he is!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_31",
        "orderInRule": 19,
        "sourceSection": "rE1",
        "sourceNo": 31,
        "ref": "34 (d) Dinajpur-2023",
        "shortAnswer": "What an",
        "questionText": "Loving country is a very essential virtue.",
        "answerText": "What an essential virtue loving country is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "Loving country is "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " essential virtue."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What an",
            "pos": "What an",
            "ans": true
          },
          {
            "t": "text",
            "v": " essential virtue loving country is!"
          }
        ],
        "questionBn": "দেশ প্রেম একটি অত্যন্ত প্রয়োজনীয় গুণ।",
        "answerBn": "কি একটি অপরিহার্য পুণ্য প্রেমময় দেশ!",
        "pdfAlts": [],
        "explanationBn": "'essential' vowel ধ্বনি দিয়ে শুরু হওয়ায় 'very' তুলে 'What an essential virtue loving country is!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_32",
        "orderInRule": 20,
        "sourceSection": "rE1",
        "sourceNo": 32,
        "ref": "35 (a) Mymensingh-2023",
        "shortAnswer": "What a",
        "questionText": "Simplicity is a great virtue.",
        "answerText": "What a great virtue simplicity is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "Simplicity is "
          },
          {
            "t": "mk",
            "w": "a",
            "pos": "Article",
            "ans": false
          },
          {
            "t": "text",
            "v": " great virtue."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " great virtue simplicity is!"
          }
        ],
        "questionBn": "সরলতা একটি মহান গুণ.",
        "answerBn": "সরলতা কত বড় গুণ! =কি ক",
        "pdfAlts": [],
        "explanationBn": "এখানে 'great' অর্থগত বিশেষণ ('মহৎ গুণ'), তাই 'great' রেখেই শুরুতে 'What a great virtue simplicity is!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_33",
        "orderInRule": 21,
        "sourceSection": "rE1",
        "sourceNo": 33,
        "ref": "35 (g) Mymensingh-2023",
        "shortAnswer": "What a",
        "questionText": "A simple man leads a very carefree life.",
        "answerText": "What a carefree life a simple man leads!",
        "questionTokens": [
          {
            "t": "text",
            "v": "A simple man leads "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " carefree life."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " carefree life a simple man leads!"
          }
        ],
        "questionBn": "একজন সাধারণ মানুষ খুব চিন্তাহীন জীবনযাপন করে।",
        "answerBn": "একজন সাধারণ মানুষ কী নির্লিপ্ত জীবনযাপন করে! =কি ক",
        "pdfAlts": [],
        "explanationBn": "'a very carefree life' থাকায় 'very' বাদ দিয়ে 'What a carefree life a simple man leads!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_34",
        "orderInRule": 22,
        "sourceSection": "rE1",
        "sourceNo": 34,
        "ref": "36 (e) Dhaka-2016",
        "shortAnswer": "What a",
        "questionText": "Reading books is a very good habit.",
        "answerText": "What a good habit reading books is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "Reading books is "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " good habit."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " good habit reading books is!"
          }
        ],
        "questionBn": "বই পড়া খুব ভালো অভ্যাস।",
        "answerBn": "বই পড়ার কি ভালো অভ্যাস! =কি ক",
        "pdfAlts": [],
        "explanationBn": "'a very good habit' noun phrase-এ 'a' থাকায় 'very' তুলে 'What a good habit reading books is!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_38",
        "orderInRule": 23,
        "sourceSection": "rE1",
        "sourceNo": 38,
        "ref": "40 (g) Sylhet-2016",
        "shortAnswer": "What a",
        "questionText": "Ruplal made a very nice hut for himself in the jungle.",
        "answerText": "What a nice hut Ruplal made for himself in the jungle!",
        "questionTokens": [
          {
            "t": "text",
            "v": "Ruplal made "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " nice hut for himself in the jungle."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " nice hut Ruplal made for himself in the jungle!"
          }
        ],
        "questionBn": "রূপলাল জঙ্গলে নিজের জন্য খুব সুন্দর একটা কুঁড়েঘর বানিয়েছে।",
        "answerBn": "রূপলাল জঙ্গলে নিজের জন্য কী সুন্দর কুঁড়েঘর বানিয়েছে! =কি ক",
        "pdfAlts": [],
        "explanationBn": "'a very nice hut' object phrase-টিকে শুরুতে এনে 'very' বাদ দিয়ে 'What a nice hut Ruplal made for himself in the jungle!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_40",
        "orderInRule": 24,
        "sourceSection": "rE1",
        "sourceNo": 40,
        "ref": "42 (j) Dinajpur-2016",
        "shortAnswer": "What a",
        "questionText": "This book brought a huge name and fame in his life.",
        "answerText": "What a huge name and fame this book brought in his life!",
        "questionTokens": [
          {
            "t": "text",
            "v": "This book brought "
          },
          {
            "t": "mk",
            "w": "a",
            "pos": "Article",
            "ans": false
          },
          {
            "t": "text",
            "v": " huge name and fame in his life."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " huge name and fame this book brought in his life!"
          }
        ],
        "questionBn": "এই বইটি তার জীবনে একটি বিশাল নাম এবং খ্যাতি এনে দেয়।",
        "answerBn": "এই বইটি তার জীবনে কী বিশাল নাম ও খ্যাতি এনে দিয়েছে! =কি ক",
        "pdfAlts": [
          {
            "text": "What a name and fame this book brought in his life!",
            "note": ""
          }
        ],
        "explanationBn": "'a huge name and fame' phrase-টি শুরুতে এনে 'What a huge name and fame this book brought in his life!' করা হয়েছে। (PDF বিকল্পে 'huge' বাদ দিয়েও দেখানো হয়েছে।)",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_41",
        "orderInRule": 25,
        "sourceSection": "rE1",
        "sourceNo": 41,
        "ref": "43 (a) Dhaka-2015",
        "shortAnswer": "What a",
        "questionText": "Television is a very wonderful invention of modern science.",
        "answerText": "What a wonderful invention of modern science television is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "Television is "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "Article + very",
            "ans": false
          },
          {
            "t": "text",
            "v": " wonderful invention of modern science."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": true
          },
          {
            "t": "text",
            "v": " wonderful invention of modern science television is!"
          }
        ],
        "questionBn": "টেলিভিশন আধুনিক বিজ্ঞানের একটি অত্যন্ত বিস্ময়কর আবিষ্কার।",
        "answerBn": "আধুনিক বিজ্ঞান টেলিভিশনের কী বিস্ময়কর আবিষ্কার! =কি ক",
        "pdfAlts": [],
        "explanationBn": "'a very wonderful invention of modern science' থাকায় 'very' তুলে 'What a wonderful invention of modern science television is!' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "E2",
    "code": "E-02",
    "targetType": "exclamatory",
    "directionLabel": "Assertive → Exclamatory",
    "title": "Article ছাড়া Adj / Adv → How + Adj / Adv + Sub + Verb!",
    "pdfSection": "Assertive to Exclamatory",
    "pdfRule": "Rule 2",
    "pdfPage": "বইয়ের Rule 27",
    "formula": "Sub + verb + (very/greatly/most) + adj/adv → How + adj/adv + sub + verb!",
    "summaryBn": "Adjective বা adverb-এর আগে কোনো article ('a/an') না থাকলে শুরুতে 'How' বসিয়ে সেই adj/adv এবং শেষে subject ও verb লিখে বিস্ময়চিহ্ন (!) দিতে হয়।",
    "whyChangedBn": "এখানে বিস্ময়ের মূল জোরটা কোনো noun phrase-এর বদলে সরাসরি গুণ বা কাজের মাত্রা (adjective/adverb)-র ওপর বলে 'What'-এর পরিবর্তে 'How' ব্যবহৃত হয়েছে।",
    "trapNoteBn": "'very', 'greatly', 'most' ইত্যাদি তীব্রতাবাচক শব্দ তুলে দিয়েই 'How' বসাবে; বাক্যের শেষে অবশ্যই (!) চিহ্ন দেবে।",
    "count": 16,
    "examples": [
      {
        "id": "rE1_1",
        "orderInRule": 1,
        "sourceSection": "rE1",
        "sourceNo": 1,
        "ref": "1 (h) Dhaka-2026",
        "shortAnswer": "How difficult",
        "questionText": "The journey to success is very difficult.",
        "answerText": "How difficult the journey to success is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "The journey to success is "
          },
          {
            "t": "mk",
            "w": "very difficult",
            "pos": "very + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How difficult",
            "pos": "How + Adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " the journey to success is!"
          }
        ],
        "questionBn": "সফলতার যাত্রা খুবই কঠিন।",
        "answerBn": "সাফল্যের যাত্রা কত কঠিন!",
        "pdfAlts": [],
        "explanationBn": "এখানে 'difficult'-এর আগে কোনো article ('a/an') নেই। তাই Rule 2 অনুযায়ী 'very' তুলে শুরুতে 'How difficult' এবং শেষে 'the journey to success is!' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_5",
        "orderInRule": 2,
        "sourceSection": "rE1",
        "sourceNo": 5,
        "ref": "5 (h) Chattogram-2026",
        "shortAnswer": "How rich",
        "questionText": "The history of Dhaka is very rich.",
        "answerText": "How rich the history of Dhaka is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "The history of Dhaka is "
          },
          {
            "t": "mk",
            "w": "very rich",
            "pos": "very + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How rich",
            "pos": "How + Adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " the history of Dhaka is!"
          }
        ],
        "questionBn": "ঢাকার ইতিহাস অনেক সমৃদ্ধ।",
        "answerBn": "ঢাকার ইতিহাস কত সমৃদ্ধ! =কত ধনী",
        "pdfAlts": [],
        "explanationBn": "'rich'-এর আগে article না থাকায় 'very' বাদ দিয়ে শুরুতে 'How rich' ও শেষে 'the history of Dhaka is!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_6",
        "orderInRule": 3,
        "sourceSection": "rE1",
        "sourceNo": 6,
        "ref": "6 (f) Sylhet-2026",
        "shortAnswer": "How unfortunate",
        "questionText": "They are very unfortunate.",
        "answerText": "How unfortunate they are!",
        "questionTokens": [
          {
            "t": "text",
            "v": "They are "
          },
          {
            "t": "mk",
            "w": "very unfortunate",
            "pos": "very + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How unfortunate",
            "pos": "How + Adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " they are!"
          }
        ],
        "questionBn": "তারা খুবই দুর্ভাগা।",
        "answerBn": "কত দুর্ভাগা তারা! =কত দুর্ভাগ্যজনক",
        "pdfAlts": [],
        "explanationBn": "'unfortunate' adjective-এর আগে article নেই। তাই Rule 2 অনুযায়ী 'How unfortunate they are!' হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_8",
        "orderInRule": 4,
        "sourceSection": "rE1",
        "sourceNo": 8,
        "ref": "8 (e) Dinajpur-2026",
        "shortAnswer": "How greatly",
        "questionText": "Birds beautify nature greatly.",
        "answerText": "How greatly birds beautify nature!",
        "questionTokens": [
          {
            "t": "text",
            "v": "Birds beautify nature "
          },
          {
            "t": "mk",
            "w": "greatly",
            "pos": "Adv",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How greatly",
            "pos": "How + Adv",
            "ans": true
          },
          {
            "t": "text",
            "v": " birds beautify nature!"
          }
        ],
        "questionBn": "পাখিরা প্রকৃতিকে অনেক সুন্দর করে।",
        "answerBn": "পাখিরা প্রকৃতিকে কত সুন্দর করে! =কত মহান",
        "pdfAlts": [],
        "explanationBn": "এখানে verb-কে বিশেষায়িত করছে adverb 'greatly' (article নেই)। তাই 'How greatly' শুরুতে এনে 'birds beautify nature!' শেষে রাখা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_9",
        "orderInRule": 5,
        "sourceSection": "rE1",
        "sourceNo": 9,
        "ref": "9 (h) Mymensingh-2026",
        "shortAnswer": "How difficult",
        "questionText": "Life becomes very difficult then.",
        "answerText": "How difficult life becomes then!",
        "questionTokens": [
          {
            "t": "text",
            "v": "Life becomes "
          },
          {
            "t": "mk",
            "w": "very difficult",
            "pos": "very + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " then."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How difficult",
            "pos": "How + Adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " life becomes then!"
          }
        ],
        "questionBn": "জীবনটা তখন খুব কঠিন হয়ে যায়।",
        "answerBn": "জীবন তখন কত কঠিন হয়ে যায়!",
        "pdfAlts": [],
        "explanationBn": "'very difficult'-এ article না থাকায় 'very' তুলে 'How difficult life becomes then!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_10",
        "orderInRule": 6,
        "sourceSection": "rE1",
        "sourceNo": 10,
        "ref": "10 (d) Dhaka-2025",
        "shortAnswer": "How vigorously",
        "questionText": "They dance most vigorously to find the nectar plentiful.",
        "answerText": "How vigorously they dance to find the nectar plentiful!",
        "questionTokens": [
          {
            "t": "text",
            "v": "They dance "
          },
          {
            "t": "mk",
            "w": "most vigorously",
            "pos": "most + Adv",
            "ans": false
          },
          {
            "t": "text",
            "v": " to find the nectar plentiful."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How vigorously",
            "pos": "How + Adv",
            "ans": true
          },
          {
            "t": "text",
            "v": " they dance to find the nectar plentiful!"
          }
        ],
        "questionBn": "তারা অমৃত প্রচুর খুঁজে পেতে সবচেয়ে জোরালোভাবে নাচ.",
        "answerBn": "অমৃত প্রচুর খুঁজে পেতে তারা কত জোরে নাচে! =কত জোরেশোরে",
        "pdfAlts": [],
        "explanationBn": "এখানে তীব্রতাসূচক 'most' বাদ দিয়ে adverb 'vigorously'-কে 'How vigorously' করে শুরুতে আনা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_19",
        "orderInRule": 7,
        "sourceSection": "rE1",
        "sourceNo": 19,
        "ref": "21 (g) Jashore-2024",
        "shortAnswer": "How dangerous",
        "questionText": "Polluted water is very dangerous for our life.",
        "answerText": "How dangerous polluted water is for our life!",
        "questionTokens": [
          {
            "t": "text",
            "v": "Polluted water is "
          },
          {
            "t": "mk",
            "w": "very dangerous",
            "pos": "very + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " for our life."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How dangerous",
            "pos": "How + Adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " polluted water is for our life!"
          }
        ],
        "questionBn": "দূষিত পানি আমাদের জীবনের জন্য খুবই বিপজ্জনক।",
        "answerBn": "দূষিত পানি আমাদের জীবনের জন্য কতটা বিপজ্জনক!",
        "pdfAlts": [],
        "explanationBn": "'dangerous'-এর আগে article নেই; তাই 'very' বাদ দিয়ে 'How dangerous polluted water is for our life!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_20",
        "orderInRule": 8,
        "sourceSection": "rE1",
        "sourceNo": 20,
        "ref": "22 (b) Cumilla-2024",
        "shortAnswer": "How unnecessary",
        "questionText": "Elaborating answer in the exam is very unnecessary.",
        "answerText": "How unnecessary elaborating answer in the exam is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "Elaborating answer in the exam is "
          },
          {
            "t": "mk",
            "w": "very unnecessary",
            "pos": "very + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How unnecessary",
            "pos": "How + Adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " elaborating answer in the exam is!"
          }
        ],
        "questionBn": "পরীক্ষায় বিস্তারিত উত্তর খুবই অপ্রয়োজনীয়।",
        "answerBn": "পরীক্ষায় কত অপ্রয়োজনীয় বিস্তারিত উত্তর!",
        "pdfAlts": [],
        "explanationBn": "'unnecessary'-এর আগে article না থাকায় Rule 2 অনুযায়ী 'How unnecessary elaborating answer in the exam is!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_23",
        "orderInRule": 9,
        "sourceSection": "rE1",
        "sourceNo": 23,
        "ref": "25 (j) Dinajpur-2024",
        "shortAnswer": "How safe",
        "questionText": "A train journey is very safe.",
        "answerText": "How safe a train journey is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "A train journey is "
          },
          {
            "t": "mk",
            "w": "very safe",
            "pos": "very + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How safe",
            "pos": "How + Adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " a train journey is!"
          }
        ],
        "questionBn": "ট্রেন যাত্রা খুবই নিরাপদ।",
        "answerBn": "ট্রেন যাত্রা কতটা নিরাপদ!",
        "pdfAlts": [],
        "explanationBn": "'safe'-এর আগে article নেই। তাই 'very' তুলে শুরুতে 'How safe' ও শেষে 'a train journey is!' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_25",
        "orderInRule": 10,
        "sourceSection": "rE1",
        "sourceNo": 25,
        "ref": "27 (b) Dhaka-2023",
        "shortAnswer": "How charming",
        "questionText": "It is very charming to look at.",
        "answerText": "How charming it is to look at!",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "very charming",
            "pos": "very + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " to look at."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How charming",
            "pos": "How + Adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " it is to look at!"
          }
        ],
        "questionBn": "এটি দেখতে খুব কমনীয়।",
        "answerBn": "দেখতে কেমন মোহনীয়!",
        "pdfAlts": [],
        "explanationBn": "'charming'-এর আগে article না থাকায় 'How charming it is to look at!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_27",
        "orderInRule": 11,
        "sourceSection": "rE1",
        "sourceNo": 27,
        "ref": "29 (d) Jashore-2023",
        "shortAnswer": "How miserably",
        "questionText": "The lazy suffer miserably in the long run.",
        "answerText": "How miserably the lazy suffer in the long run!",
        "questionTokens": [
          {
            "t": "text",
            "v": "The lazy suffer "
          },
          {
            "t": "mk",
            "w": "miserably",
            "pos": "Adv",
            "ans": false
          },
          {
            "t": "text",
            "v": " in the long run."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How miserably",
            "pos": "How + Adv",
            "ans": true
          },
          {
            "t": "text",
            "v": " the lazy suffer in the long run!"
          }
        ],
        "questionBn": "অলস দীর্ঘমেয়াদে শোচনীয়ভাবে ভোগে।",
        "answerBn": "অলসদের দীর্ঘমেয়াদে কতটা দুর্ভোগ পোহাতে হয়! =কত নিদারুণ",
        "pdfAlts": [],
        "explanationBn": "কাজের ধরন বোঝানো adverb 'miserably' (article নেই)-কে শুরুতে এনে 'How miserably the lazy suffer in the long run!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_30",
        "orderInRule": 12,
        "sourceSection": "rE1",
        "sourceNo": 30,
        "ref": "33 (b) Barishal-2023",
        "shortAnswer": "How juicy",
        "questionText": "The fruit is very juicy.",
        "answerText": "How juicy the fruit is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "The fruit is "
          },
          {
            "t": "mk",
            "w": "very juicy",
            "pos": "very + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How juicy",
            "pos": "How + Adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " the fruit is!"
          }
        ],
        "questionBn": "ফলটি খুবই রসালো।",
        "answerBn": "ফল কত রসালো!",
        "pdfAlts": [],
        "explanationBn": "'juicy'-এর আগে article না থাকায় 'very' বাদ দিয়ে 'How juicy the fruit is!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_35",
        "orderInRule": 13,
        "sourceSection": "rE1",
        "sourceNo": 35,
        "ref": "37 (h) Rajshahi-2016",
        "shortAnswer": "How thoroughly",
        "questionText": "The bear smelt him very thoroughly.",
        "answerText": "How thoroughly the bear smelt him!",
        "questionTokens": [
          {
            "t": "text",
            "v": "The bear smelt him "
          },
          {
            "t": "mk",
            "w": "very thoroughly",
            "pos": "very + Adv",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How thoroughly",
            "pos": "How + Adv",
            "ans": true
          },
          {
            "t": "text",
            "v": " the bear smelt him!"
          }
        ],
        "questionBn": "ভালুক তাকে খুব ভালো করে গলিয়ে নিল।",
        "answerBn": "ভাল্লুকটা তাকে কতটা ভালো করে গলিয়ে নিল! =কিভাবে পুঙ্খানুপুঙ্খভাবে",
        "pdfAlts": [],
        "explanationBn": "Adverb 'thoroughly'-র আগে 'very' আছে (article নেই)। তাই 'How thoroughly the bear smelt him!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_36",
        "orderInRule": 14,
        "sourceSection": "rE1",
        "sourceNo": 36,
        "ref": "38 (e) Cumilla-2016",
        "shortAnswer": "How happy",
        "questionText": "He becomes very happy when the students achieve good results in public examinations.",
        "answerText": "How happy he becomes when the students achieve good results in public examinations!",
        "questionTokens": [
          {
            "t": "text",
            "v": "He becomes "
          },
          {
            "t": "mk",
            "w": "very happy",
            "pos": "very + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " when the students achieve good results in public examinations."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How happy",
            "pos": "How + Adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " he becomes when the students achieve good results in public examinations!"
          }
        ],
        "questionBn": "পাবলিক পরীক্ষায় শিক্ষার্থীরা ভালো ফলাফল করলে তিনি খুব খুশি হন।",
        "answerBn": "পাবলিক পরীক্ষায় শিক্ষার্থীরা ভালো ফল করলে তিনি কত খুশি হন!",
        "pdfAlts": [],
        "explanationBn": "প্রধান clause-এর 'very happy' (article নেই)-কে শুরুতে নিয়ে 'How happy he becomes when...' করা হয়েছে; পরের 'when' clause অপরিবর্তিত থাকে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_37",
        "orderInRule": 15,
        "sourceSection": "rE1",
        "sourceNo": 37,
        "ref": "39 (h) Chattogram-2016",
        "shortAnswer": "How happy",
        "questionText": "A successful man is very happy.",
        "answerText": "How happy a successful man is!",
        "questionTokens": [
          {
            "t": "text",
            "v": "A successful man is "
          },
          {
            "t": "mk",
            "w": "very happy",
            "pos": "very + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How happy",
            "pos": "How + Adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " a successful man is!"
          }
        ],
        "questionBn": "একজন সফল মানুষ খুব খুশি হয়।",
        "answerBn": "একজন সফল মানুষ কত সুখী! =কত খুশি",
        "pdfAlts": [],
        "explanationBn": "'happy'-এর আগে article না থাকায় 'very' তুলে 'How happy a successful man is!' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE1_39",
        "orderInRule": 16,
        "sourceSection": "rE1",
        "sourceNo": 39,
        "ref": "41 (h) Barishal-2016",
        "shortAnswer": "How devastating",
        "questionText": "The recent flood was very devastating.",
        "answerText": "How devastating the recent flood was!",
        "questionTokens": [
          {
            "t": "text",
            "v": "The recent flood was "
          },
          {
            "t": "mk",
            "w": "very devastating",
            "pos": "very + Adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "How devastating",
            "pos": "How + Adj",
            "ans": true
          },
          {
            "t": "text",
            "v": " the recent flood was!"
          }
        ],
        "questionBn": "সাম্প্রতিক বন্যা ছিল খুবই বিধ্বংসী।",
        "answerBn": "সাম্প্রতিক বন্যা কত বিধ্বংসী ছিল!",
        "pdfAlts": [],
        "explanationBn": "'devastating'-এর আগে article নেই। তাই 'How devastating the recent flood was!' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "E3",
    "code": "E-03",
    "targetType": "exclamatory",
    "directionLabel": "Exclamatory → Assertive",
    "title": "What a / an + Adj + Noun …! → Sub + Verb + a very + Adj + Noun.",
    "pdfSection": "Exclamatory to Assertive",
    "pdfRule": "Rule 1",
    "pdfPage": "বইয়ের Rule 23",
    "formula": "What a/an + adj + noun + sub + verb! → Sub + verb + a very + adj + noun.",
    "summaryBn": "'What a / an' যুক্ত বিস্ময়সূচক বাক্যকে বর্ণনামূলক করতে শেষের subject ও verb শুরুতে এনে 'a/an very' যোগ করে adj + noun বসাতে হয়।",
    "whyChangedBn": "বিস্ময়ের আবেগ ভেঙে স্বাভাবিক বর্ণনামূলক ক্রম (Subject + Verb + Object/Complement) ফেরাতে 'What' বাদ দিয়ে 'very' বসানো হয়েছে।",
    "trapNoteBn": "অনেক সময় 'very'-এর পর vowel ধ্বনি থাকলেও article সবসময় 'a' হবে ('an amazing' → 'a very amazing')—কারণ 'v' consonant!",
    "count": 6,
    "examples": [
      {
        "id": "rE2_1",
        "orderInRule": 1,
        "sourceSection": "rE2",
        "sourceNo": 1,
        "ref": "2 (e) Rajshahi-2026",
        "shortAnswer": "very",
        "questionText": "What a shameful practice it is!",
        "answerText": "It is a very shameful practice.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": false
          },
          {
            "t": "text",
            "v": " shameful practice it is!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "a very",
            "ans": true
          },
          {
            "t": "text",
            "v": " shameful practice."
          }
        ],
        "questionBn": "এটা কি লজ্জাজনক অভ্যাস!",
        "answerBn": "এটা খুবই লজ্জাজনক অভ্যাস।",
        "pdfAlts": [],
        "explanationBn": "'What a shameful practice it is!' থেকে subject 'It' ও verb 'is' আগে এনে 'What a' বদলে 'a very' বসিয়ে Assertive করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_3",
        "orderInRule": 2,
        "sourceSection": "rE2",
        "sourceNo": 3,
        "ref": "4 (i) Cumilla-2026",
        "shortAnswer": "very",
        "questionText": "What a wrong notion about her they possess!",
        "answerText": "They possess a very wrong notion about her.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": false
          },
          {
            "t": "text",
            "v": " wrong notion about her they possess!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "They possess "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "a very",
            "ans": true
          },
          {
            "t": "text",
            "v": " wrong notion about her."
          }
        ],
        "questionBn": "তার সম্পর্কে তাদের কী ভুল ধারণা!",
        "answerBn": "তারা তার সম্পর্কে খুব ভুল ধারণা পোষণ করে।",
        "pdfAlts": [
          {
            "text": "They possess a quite wrong notion about her.",
            "note": ""
          }
        ],
        "explanationBn": "শেষের subject ও verb 'they possess' শুরুতে এনে 'What a' বদলে 'a very' বসিয়ে 'They possess a very wrong notion about her.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_11",
        "orderInRule": 3,
        "sourceSection": "rE2",
        "sourceNo": 11,
        "ref": "21 (b) Jashore-2024",
        "shortAnswer": "very",
        "questionText": "What a useful element it is in our daily life!",
        "answerText": "It is a very useful element in our daily life.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": false
          },
          {
            "t": "text",
            "v": " useful element it is in our daily life!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "a very",
            "ans": true
          },
          {
            "t": "text",
            "v": " useful element in our daily life."
          }
        ],
        "questionBn": "এটা আমাদের দৈনন্দিন জীবনে কি একটি দরকারী উপাদান!",
        "answerBn": "এটি আমাদের দৈনন্দিন জীবনে একটি খুব দরকারী উপাদান।",
        "pdfAlts": [],
        "explanationBn": "'it is' আগে এনে 'What a' বদলে 'a very' বসিয়ে 'It is a very useful element in our daily life.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_13",
        "orderInRule": 4,
        "sourceSection": "rE2",
        "sourceNo": 13,
        "ref": "23 (j) Chattogram-2024; Barishal-2019",
        "shortAnswer": "very",
        "questionText": "What an amazing milestone it is in the modern world of communication!",
        "answerText": "It is a very amazing milestone in the modern world of communication.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "What an",
            "pos": "What an",
            "ans": false
          },
          {
            "t": "text",
            "v": " amazing milestone it is in the modern world of communication!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "a very",
            "ans": true
          },
          {
            "t": "text",
            "v": " amazing milestone in the modern world of communication."
          }
        ],
        "questionBn": "যোগাযোগের আধুনিক বিশ্বে এটি কী একটি আশ্চর্যজনক মাইলফলক!",
        "answerBn": "যোগাযোগের আধুনিক বিশ্বে এটি একটি খুব আশ্চর্যজনক মাইলফলক।",
        "pdfAlts": [],
        "explanationBn": "'amazing'-এর আগে 'an' থাকলেও Assertive-এ 'very' আসায় consonant ধ্বনির কারণে 'an' বদলে 'a very amazing milestone' হবে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_14",
        "orderInRule": 5,
        "sourceSection": "rE2",
        "sourceNo": 14,
        "ref": "27 (h) Dhaka-2023",
        "shortAnswer": "very",
        "questionText": "What an exciting scene the full-moon presents!",
        "answerText": "The full-moon presents a very exciting scene.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "What an",
            "pos": "What an",
            "ans": false
          },
          {
            "t": "text",
            "v": " exciting scene the full-moon presents!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The full-moon presents "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "a very",
            "ans": true
          },
          {
            "t": "text",
            "v": " exciting scene."
          }
        ],
        "questionBn": "পূর্ণিমা কী এক উত্তেজনাপূর্ণ দৃশ্য উপস্থাপন করে!",
        "answerBn": "পূর্ণিমা একটি খুব উত্তেজনাপূর্ণ দৃশ্য উপস্থাপন করে।",
        "pdfAlts": [],
        "explanationBn": "'the full-moon presents' আগে এনে 'What an' বদলে 'a very' (কারণ 'very' consonant ধ্বনি) বসিয়ে Assertive করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_17",
        "orderInRule": 6,
        "sourceSection": "rE2",
        "sourceNo": 17,
        "ref": "31 (e) Chattogram-2023",
        "shortAnswer": "very",
        "questionText": "What a shameful practice it is!",
        "answerText": "It is a very shameful practice.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "What a",
            "pos": "What a",
            "ans": false
          },
          {
            "t": "text",
            "v": " shameful practice it is!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "a very",
            "pos": "a very",
            "ans": true
          },
          {
            "t": "text",
            "v": " shameful practice."
          }
        ],
        "questionBn": "এটা কি লজ্জাজনক অভ্যাস!",
        "answerBn": "এটা খুবই লজ্জাজনক অভ্যাস।",
        "pdfAlts": [],
        "explanationBn": "Chattogram-2023 বোর্ডের এই প্রশ্নে 'it is' শুরুতে এনে 'What a' বদলে 'a very' বসিয়ে 'It is a very shameful practice.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "E4",
    "code": "E-04",
    "targetType": "exclamatory",
    "directionLabel": "Exclamatory → Assertive",
    "title": "How + Adj / Adv + Sub + Verb! → Sub + Verb + very + Adj / Adv.",
    "pdfSection": "Exclamatory to Assertive",
    "pdfRule": "Rule 2",
    "pdfPage": "বইয়ের Rule 23",
    "formula": "How + adj/adv + sub + verb! → Sub + verb + very + adj/adv.",
    "summaryBn": "'How' যুক্ত বিস্ময়সূচক বাক্যকে Assertive করতে শেষের subject ও verb আগে এনে 'How' বাদ দিয়ে adj/adv-এর আগে 'very' বসাতে হয়।",
    "whyChangedBn": "বিস্ময়সূচক উল্টো পদক্রম সোজা করে স্বাভাবিক Subject + Verb + Modifier গঠনে আনার জন্য 'How' তুলে 'very' বসানো হয়েছে।",
    "trapNoteBn": "শেষে বিস্ময়চিহ্ন (!) বাদ দিয়ে অবশ্যই ফুলস্টপ (.) বসাবে; 'very' বসবে ঠিক adj বা adv-এর আগে।",
    "count": 13,
    "examples": [
      {
        "id": "rE2_2",
        "orderInRule": 1,
        "sourceSection": "rE2",
        "sourceNo": 2,
        "ref": "3 (a) Jashore-2026",
        "shortAnswer": "very",
        "questionText": "How pleasant a rainy day is!",
        "answerText": "A rainy day is very pleasant.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "How",
            "pos": "How",
            "ans": false
          },
          {
            "t": "text",
            "v": " pleasant a rainy day is!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "A rainy day is "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": true
          },
          {
            "t": "text",
            "v": " pleasant."
          }
        ],
        "questionBn": "বৃষ্টির দিন কতই না সুন্দর!",
        "answerBn": "একটি বৃষ্টির দিন খুব মনোরম।",
        "pdfAlts": [],
        "explanationBn": "'a rainy day is' আগে এনে 'How' বদলে 'very' বসিয়ে 'A rainy day is very pleasant.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_4",
        "orderInRule": 2,
        "sourceSection": "rE2",
        "sourceNo": 4,
        "ref": "7 (j) Barishal-2026",
        "shortAnswer": "very",
        "questionText": "How important self-study is!",
        "answerText": "Self-study is very important.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "How",
            "pos": "How",
            "ans": false
          },
          {
            "t": "text",
            "v": " important self-study is!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Self-study is "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": true
          },
          {
            "t": "text",
            "v": " important."
          }
        ],
        "questionBn": "স্ব-অধ্যয়ন কত গুরুত্বপূর্ণ!",
        "answerBn": "স্ব-অধ্যয়ন খুবই গুরুত্বপূর্ণ।",
        "pdfAlts": [],
        "explanationBn": "'Self-study is' আগে এনে 'How' বদলে 'very' বসিয়ে 'Self-study is very important.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_5",
        "orderInRule": 3,
        "sourceSection": "rE2",
        "sourceNo": 5,
        "ref": "8 (c) Dinajpur-2026",
        "shortAnswer": "very greatly",
        "questionText": "How greatly birds help to keep ecological balance!",
        "answerText": "Birds help very greatly to keep ecological balance.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "How",
            "pos": "How",
            "ans": false
          },
          {
            "t": "text",
            "v": " greatly birds help to keep ecological balance!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Birds help "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": true
          },
          {
            "t": "text",
            "v": " greatly to keep ecological balance."
          }
        ],
        "questionBn": "পাখিরা পরিবেশের ভারসাম্য রক্ষায় কতটা সাহায্য করে!",
        "answerBn": "পরিবেশগত ভারসাম্য রক্ষায় পাখিরা অনেক সাহায্য করে। =খুব ব্যাপকভাবে",
        "pdfAlts": [
          {
            "text": "Birds help greatly to keep ecological balance.",
            "note": ""
          }
        ],
        "explanationBn": "'birds help' আগে এনে 'How' বদলে 'very' বসিয়ে 'Birds help very greatly to keep ecological balance.' (PDF-এ 'very' ছাড়াও) করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_6",
        "orderInRule": 4,
        "sourceSection": "rE2",
        "sourceNo": 6,
        "ref": "9 (e) Mymensingh-2026",
        "shortAnswer": "very",
        "questionText": "How fast time flies!",
        "answerText": "Time flies very fast.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "How",
            "pos": "How",
            "ans": false
          },
          {
            "t": "text",
            "v": " fast time flies!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Time flies "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": true
          },
          {
            "t": "text",
            "v": " fast."
          }
        ],
        "questionBn": "সময় কত দ্রুত উড়ে যায়!",
        "answerBn": "সময় খুব দ্রুত উড়ে যায়।",
        "pdfAlts": [],
        "explanationBn": "'Time flies' আগে এনে 'How' বদলে 'very' বসিয়ে 'Time flies very fast.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_7",
        "orderInRule": 5,
        "sourceSection": "rE2",
        "sourceNo": 7,
        "ref": "10 (h) Dhaka-2025",
        "shortAnswer": "very greatly",
        "questionText": "How greatly they inspire us to work hard!",
        "answerText": "They inspire us very greatly to work hard.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "How",
            "pos": "How",
            "ans": false
          },
          {
            "t": "text",
            "v": " greatly they inspire us to work hard!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "They inspire us "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": true
          },
          {
            "t": "text",
            "v": " greatly to work hard."
          }
        ],
        "questionBn": "তারা আমাদের কঠোর পরিশ্রম করতে কতটা অনুপ্রাণিত করে!",
        "answerBn": "তারা আমাদের কঠোর পরিশ্রম করতে অনুপ্রাণিত করে। =খুব ব্যাপকভাবে",
        "pdfAlts": [
          {
            "text": "They greatly inspire us to work hard.",
            "note": ""
          }
        ],
        "explanationBn": "'They inspire us' আগে এনে 'How' বদলে 'very' বসিয়ে 'They inspire us very greatly to work hard.' (PDF-এ 'They greatly inspire') করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_8",
        "orderInRule": 6,
        "sourceSection": "rE2",
        "sourceNo": 8,
        "ref": "14 (h) Chattogram-2025",
        "shortAnswer": "very",
        "questionText": "How devastating the war is!",
        "answerText": "The war is very devastating.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "How",
            "pos": "How",
            "ans": false
          },
          {
            "t": "text",
            "v": " devastating the war is!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The war is "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": true
          },
          {
            "t": "text",
            "v": " devastating."
          }
        ],
        "questionBn": "যুদ্ধ কত বিধ্বংসী!",
        "answerBn": "যুদ্ধ খুবই বিধ্বংসী।",
        "pdfAlts": [],
        "explanationBn": "'The war is' শুরুতে এনে 'How' বদলে 'very' বসিয়ে 'The war is very devastating.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_9",
        "orderInRule": 7,
        "sourceSection": "rE2",
        "sourceNo": 9,
        "ref": "16 (b) Barishal-2025",
        "shortAnswer": "very",
        "questionText": "How nice the forest is!",
        "answerText": "The forest is very nice.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "How",
            "pos": "How",
            "ans": false
          },
          {
            "t": "text",
            "v": " nice the forest is!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The forest is "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": true
          },
          {
            "t": "text",
            "v": " nice."
          }
        ],
        "questionBn": "কত সুন্দর বন!",
        "answerBn": "বনটা খুব সুন্দর।",
        "pdfAlts": [],
        "explanationBn": "'The forest is' আগে এনে 'How' বদলে 'very' বসিয়ে 'The forest is very nice.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_10",
        "orderInRule": 8,
        "sourceSection": "rE2",
        "sourceNo": 10,
        "ref": "19 (a) Dhaka-2024",
        "shortAnswer": "very",
        "questionText": "How charming a moonlit night is!",
        "answerText": "A moonlit night is very charming.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "How",
            "pos": "How",
            "ans": false
          },
          {
            "t": "text",
            "v": " charming a moonlit night is!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "A moonlit night is "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": true
          },
          {
            "t": "text",
            "v": " charming."
          }
        ],
        "questionBn": "চাঁদনী রাত কতই না মোহনীয়!",
        "answerBn": "একটি চাঁদনী রাত খুব মনোমুগ্ধকর।",
        "pdfAlts": [],
        "explanationBn": "'A moonlit night is' আগে এনে 'How' বদলে 'very' বসিয়ে 'A moonlit night is very charming.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_12",
        "orderInRule": 9,
        "sourceSection": "rE2",
        "sourceNo": 12,
        "ref": "22 (h) Cumilla-2024",
        "shortAnswer": "very",
        "questionText": "How irritated the examiners become to see such irrelevant answers!",
        "answerText": "The examiners become very irritated to see such irrelevant answers.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "How",
            "pos": "How",
            "ans": false
          },
          {
            "t": "text",
            "v": " irritated the examiners become to see such irrelevant answers!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The examiners become "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": true
          },
          {
            "t": "text",
            "v": " irritated to see such irrelevant answers."
          }
        ],
        "questionBn": "এমন অপ্রাসঙ্গিক উত্তর দেখে পরীক্ষার্থীরা কতটা বিরক্ত!",
        "answerBn": "এমন অপ্রাসঙ্গিক উত্তর দেখে পরীক্ষকরা খুবই বিরক্ত হয়ে ওঠেন।",
        "pdfAlts": [],
        "explanationBn": "'The examiners become' আগে এনে 'How' বদলে 'very' বসিয়ে বাকি infinitive অংশ অপরিবর্তিত রাখা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_18",
        "orderInRule": 10,
        "sourceSection": "rE2",
        "sourceNo": 18,
        "ref": "32 (h) Sylhet-2023",
        "shortAnswer": "very",
        "questionText": "How bright the student is!",
        "answerText": "The student is very bright.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "How",
            "pos": "How",
            "ans": false
          },
          {
            "t": "text",
            "v": " bright the student is!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The student is "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": true
          },
          {
            "t": "text",
            "v": " bright."
          }
        ],
        "questionBn": "ছাত্র কত উজ্জ্বল!",
        "answerBn": "ছাত্রটি খুব উজ্জ্বল।",
        "pdfAlts": [],
        "explanationBn": "'The student is' শুরুতে এনে 'How' বদলে 'very' বসিয়ে 'The student is very bright.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_19",
        "orderInRule": 11,
        "sourceSection": "rE2",
        "sourceNo": 19,
        "ref": "33 (j) Barishal-2023",
        "shortAnswer": "very",
        "questionText": "How beautiful jackfruits look in the trees!",
        "answerText": "Jackfruits look very beautiful in the trees.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "How",
            "pos": "How",
            "ans": false
          },
          {
            "t": "text",
            "v": " beautiful jackfruits look in the trees!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Jackfruits look "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": true
          },
          {
            "t": "text",
            "v": " beautiful in the trees."
          }
        ],
        "questionBn": "গাছে কাঁঠাল দেখতে কত সুন্দর!",
        "answerBn": "গাছে কাঁঠাল দেখতে খুব সুন্দর লাগে।",
        "pdfAlts": [],
        "explanationBn": "'Jackfruits look' শুরুতে এনে 'How' বদলে 'very' বসিয়ে 'Jackfruits look very beautiful in the trees.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_20",
        "orderInRule": 12,
        "sourceSection": "rE2",
        "sourceNo": 20,
        "ref": "34 (g) Dinajpur-2023",
        "shortAnswer": "very",
        "questionText": "How attentive she was to her study!",
        "answerText": "She was very attentive to her study.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "How",
            "pos": "How",
            "ans": false
          },
          {
            "t": "text",
            "v": " attentive she was to her study!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "She was "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": true
          },
          {
            "t": "text",
            "v": " attentive to her study."
          }
        ],
        "questionBn": "সে তার পড়াশোনায় কতটা মনোযোগী ছিল!",
        "answerBn": "সে তার পড়াশোনায় খুব মনোযোগী ছিল।",
        "pdfAlts": [],
        "explanationBn": "'She was' আগে এনে 'How' বদলে 'very' বসিয়ে 'She was very attentive to her study.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rE2_21",
        "orderInRule": 13,
        "sourceSection": "rE2",
        "sourceNo": 21,
        "ref": "40 (h) Sylhet-2016",
        "shortAnswer": "very",
        "questionText": "How happy I am now!",
        "answerText": "I am very happy now.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "How",
            "pos": "How",
            "ans": false
          },
          {
            "t": "text",
            "v": " happy I am now!"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "I am "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": true
          },
          {
            "t": "text",
            "v": " happy now."
          }
        ],
        "questionBn": "আমি এখন কত খুশি!",
        "answerBn": "আমি এখন খুব খুশি।",
        "pdfAlts": [],
        "explanationBn": "'I am' আগে এনে 'How' বদলে 'very' বসিয়ে 'I am very happy now.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "E5",
    "code": "E-05",
    "targetType": "exclamatory",
    "directionLabel": "Exclamatory → Assertive",
    "title": "Alas! … → It is a matter of sorrow that …",
    "pdfSection": "Exclamatory to Assertive",
    "pdfRule": "Rule 3",
    "pdfPage": "বইয়ের Rule 24",
    "formula": "Alas! + clause → It is a matter of sorrow that + clause.",
    "summaryBn": "দুঃখপ্রকাশক 'Alas!' তুলে দিয়ে শুরুতে 'It is a matter of sorrow that' বসিয়ে পরের অংশ ছোট হাতের অক্ষরে লিখতে হয়।",
    "whyChangedBn": "'Alas!' একটি আবেগসূচক interjection। বর্ণনামূলক Assertive বাক্যে দুঃখের ভাব প্রকাশ করতে সেটিকে 'It is a matter of sorrow that' clause-এ বদলানো হয়েছে।",
    "trapNoteBn": "'that'-এর পরের subject-টি (He → he) ছোট হাতের অক্ষরে হবে এবং শেষে ফুলস্টপ বসবে।",
    "count": 1,
    "examples": [
      {
        "id": "rE2_15",
        "orderInRule": 1,
        "sourceSection": "rE2",
        "sourceNo": 15,
        "ref": "28 (f) Rajshahi-2023",
        "shortAnswer": "It is a matter of sorrow that",
        "questionText": "Alas! He is undone.",
        "answerText": "It is a matter of sorrow that he is undone.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Alas!",
            "pos": "Interjection",
            "ans": false
          },
          {
            "t": "text",
            "v": " He is undone."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "It is a matter of sorrow that",
            "pos": "Assertive phrase",
            "ans": true
          },
          {
            "t": "text",
            "v": " he is undone."
          }
        ],
        "questionBn": "হায়রে! তিনি পূর্বাবস্থায় আছে.",
        "answerBn": "এটা দুঃখের বিষয় যে তিনি পূর্বাবস্থায় আছেন।",
        "pdfAlts": [],
        "explanationBn": "দুঃখপ্রকাশক 'Alas!' তুলে দিয়ে Rule 3 অনুযায়ী 'It is a matter of sorrow that' বসানো হয়েছে এবং 'He' ছোট হাতের 'he' হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "E6",
    "code": "E-06",
    "targetType": "exclamatory",
    "directionLabel": "Exclamatory → Assertive",
    "title": "Would that + Clause! → I wish + Clause.",
    "pdfSection": "Exclamatory to Assertive",
    "pdfRule": "Rule 4",
    "pdfPage": "বইয়ের Rule 24",
    "formula": "Would that + subject + could + V1! → I wish + subject + could + V1.",
    "summaryBn": "অপূর্ণ ইচ্ছা বোঝানো 'Would that!' তুলে দিয়ে শুরুতে 'I wish' বসাতে হয় এবং বাকি অংশ অপরিবর্তিত রেখে শেষে ফুলস্টপ দিতে হয়।",
    "whyChangedBn": "'Would that' বিস্ময়সূচক ইচ্ছার গঠন। স্বাভাবিক Assertive রূপে আনার জন্য সেটিকে 'I wish' clause দিয়ে প্রতিস্থাপন করা হয়েছে।",
    "trapNoteBn": "'I wish'-এর পর past modal 'could' অক্ষুণ্ণ থাকবে।",
    "count": 1,
    "examples": [
      {
        "id": "rE2_16",
        "orderInRule": 1,
        "sourceSection": "rE2",
        "sourceNo": 16,
        "ref": "29 (e) Jashore-2023",
        "shortAnswer": "I wish",
        "questionText": "Would that I could fly!",
        "answerText": "I wish I could fly.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Would that",
            "pos": "Wish phrase",
            "ans": false
          },
          {
            "t": "text",
            "v": " I could fly!"
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "I wish",
            "pos": "I wish",
            "ans": true
          },
          {
            "t": "text",
            "v": " I could fly."
          }
        ],
        "questionBn": "আমি যদি উড়তে পারতাম!",
        "answerBn": "আমি যদি উড়তে পারতাম। =আমার ইচ্ছা",
        "pdfAlts": [],
        "explanationBn": "অপূর্ণ ইচ্ছাসূচক 'Would that' তুলে দিয়ে Rule 4 অনুযায়ী 'I wish' বসানো হয়েছে এবং শেষে ফুলস্টপ দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "I1",
    "code": "I-01",
    "targetType": "interrogative",
    "directionLabel": "Assertive → Interrogative",
    "title": "হ্যাঁ-বোধক Auxiliary / Be / Modal → Aux + n't + Subject …?",
    "pdfSection": "Assertive to Interrogative",
    "pdfRule": "Rule 1",
    "pdfPage": "বইয়ের Rule 17, 19",
    "formula": "Sub + aux/be/modal + … → Aux/be/modal + n't + sub + …?",
    "summaryBn": "হ্যাঁ-বোধক বাক্যে be verb, auxiliary বা modal (is, are, was, were, can, should, must) থাকলে সেটিকে সংক্ষিপ্ত না-বোধক রূপে (Isn't, Aren't, Shouldn't…) শুরুতে এনে শেষে (?) বসাতে হয়।",
    "whyChangedBn": "বাক্যের অর্থ ঠিক রেখে প্রশ্নবোধক (Rhetorical Question) করতে হ্যাঁ-বোধক বাক্যকে না-বোধক প্রশ্নে রূপান্তর করা হয়েছে।",
    "trapNoteBn": "Contracted রূপ (`Isn't`, `Weren't`, `Can't`, `Mustn't`) সর্বদা subject-এর আগে বসবে এবং শেষে প্রশ্নবোধক চিহ্ন (?) দিতে ভুলবে না।",
    "count": 28,
    "examples": [
      {
        "id": "rI1_1",
        "orderInRule": 1,
        "sourceSection": "rI1",
        "sourceNo": 1,
        "ref": "1 (a) Dhaka-2026",
        "shortAnswer": "Isn't",
        "questionText": "Success is the result of hard work.",
        "answerText": "Isn't success the result of hard work?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Success "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " the result of hard work."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " success the result of hard work?"
          }
        ],
        "questionBn": "সফলতা কঠোর পরিশ্রমের ফল।",
        "answerBn": "সফলতা কি পরিশ্রমের ফল নয়? =হয় না",
        "pdfAlts": [],
        "explanationBn": "বাক্যটি হ্যাঁ-বোধক এবং be verb 'is' আছে। Rule 1 অনুযায়ী শুরুতে 'Isn't' এনে প্রশ্নবোধক করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_4",
        "orderInRule": 2,
        "sourceSection": "rI1",
        "sourceNo": 4,
        "ref": "5 (d) Chattogram-2026",
        "shortAnswer": "Shouldn't",
        "questionText": "We should develop the habit of buying books.",
        "answerText": "Shouldn't we develop the habit of buying books?",
        "questionTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "should",
            "pos": "Modal",
            "ans": false
          },
          {
            "t": "text",
            "v": " develop the habit of buying books."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Shouldn't",
            "pos": "Shouldn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " we develop the habit of buying books?"
          }
        ],
        "questionBn": "বই কেনার অভ্যাস গড়ে তুলতে হবে।",
        "answerBn": "আমাদের কি বই কেনার অভ্যাস গড়ে তোলা উচিত নয়?",
        "pdfAlts": [],
        "explanationBn": "হ্যাঁ-বোধক modal 'should' থাকায় সেটিকে 'Shouldn't' করে subject 'we'-এর আগে আনা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_5",
        "orderInRule": 3,
        "sourceSection": "rI1",
        "sourceNo": 5,
        "ref": "5 (f) Chattogram-2026",
        "shortAnswer": "Isn't",
        "questionText": "Earthquake is a natural disaster.",
        "answerText": "Isn't earthquake a natural disaster?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Earthquake "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " a natural disaster."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " earthquake a natural disaster?"
          }
        ],
        "questionBn": "ভূমিকম্প একটি প্রাকৃতিক দুর্যোগ।",
        "answerBn": "ভূমিকম্প কি প্রাকৃতিক দুর্যোগ নয়? =হয় না",
        "pdfAlts": [],
        "explanationBn": "be verb 'is' হ্যাঁ-বোধক হওয়ায় শুরুতে 'Isn't' বসিয়ে শেষে (?) চিহ্ন দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_7",
        "orderInRule": 4,
        "sourceSection": "rI1",
        "sourceNo": 7,
        "ref": "6 (g) Sylhet-2026",
        "shortAnswer": "Shouldn't",
        "questionText": "They should realize the fact.",
        "answerText": "Shouldn't they realize the fact?",
        "questionTokens": [
          {
            "t": "text",
            "v": "They "
          },
          {
            "t": "mk",
            "w": "should",
            "pos": "Modal",
            "ans": false
          },
          {
            "t": "text",
            "v": " realize the fact."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Shouldn't",
            "pos": "Shouldn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " they realize the fact?"
          }
        ],
        "questionBn": "তাদের বাস্তবতা উপলব্ধি করা উচিত।",
        "answerBn": "তাদের কি বাস্তবতা উপলব্ধি করা উচিত নয়?",
        "pdfAlts": [],
        "explanationBn": "modal 'should' থাকায় সেটিকে 'Shouldn't' রূপে subject 'they'-এর আগে নেওয়া হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_9",
        "orderInRule": 5,
        "sourceSection": "rI1",
        "sourceNo": 9,
        "ref": "10 (a) Dhaka-2025",
        "shortAnswer": "Isn't",
        "questionText": "The bee is one of the busiest insects.",
        "answerText": "Isn't the bee one of the busiest insects?",
        "questionTokens": [
          {
            "t": "text",
            "v": "The bee "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " one of the busiest insects."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " the bee one of the busiest insects?"
          }
        ],
        "questionBn": "মৌমাছি ব্যস্ততম পোকামাকড়গুলির মধ্যে একটি।",
        "answerBn": "মৌমাছি কি ব্যস্ততম পোকামাকড় নয়? =হয় না",
        "pdfAlts": [],
        "explanationBn": "be verb 'is' হ্যাঁ-বোধক হওয়ায় শুরুতে 'Isn't' এনে প্রশ্ন করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_10",
        "orderInRule": 6,
        "sourceSection": "rI1",
        "sourceNo": 10,
        "ref": "10 (e) Dhaka-2025",
        "shortAnswer": "Isn't",
        "questionText": "Honey is stored in the hive by bees.",
        "answerText": "Isn't honey stored in the hive by bees?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Honey "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " stored in the hive by bees."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " honey stored in the hive by bees?"
          }
        ],
        "questionBn": "মৌমাছিরা মৌচাকে মধু সংরক্ষণ করে।",
        "answerBn": "মৌমাছিরা কি মৌচাকে মধু জমা করে না? =হয় না",
        "pdfAlts": [],
        "explanationBn": "Passive বাক্যে auxiliary 'is' থাকায় 'Isn't honey stored...' করে প্রশ্নবোধক করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_11",
        "orderInRule": 7,
        "sourceSection": "rI1",
        "sourceNo": 11,
        "ref": "11 (h) Rajshahi-2025; Chattogram-2017; Sylhet-2024",
        "shortAnswer": "Shouldn't",
        "questionText": "Women should work as much as men.",
        "answerText": "Shouldn't women work as much as men?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Women "
          },
          {
            "t": "mk",
            "w": "should",
            "pos": "Modal",
            "ans": false
          },
          {
            "t": "text",
            "v": " work as much as men."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Shouldn't",
            "pos": "Shouldn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " women work as much as men?"
          }
        ],
        "questionBn": "নারীদের পুরুষদের মতোই কাজ করা উচিত।",
        "answerBn": "নারীদের কি পুরুষের মতো কাজ করা উচিত নয়?",
        "pdfAlts": [],
        "explanationBn": "হ্যাঁ-বোধক modal 'should' বদলে শুরুতে 'Shouldn't women work...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_12",
        "orderInRule": 8,
        "sourceSection": "rI1",
        "sourceNo": 12,
        "ref": "12 (g) Jashore-2025",
        "shortAnswer": "Shouldn't",
        "questionText": "Students should also observe the rules of health.",
        "answerText": "Shouldn't students also observe the rules of health?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Students "
          },
          {
            "t": "mk",
            "w": "should",
            "pos": "Modal",
            "ans": false
          },
          {
            "t": "text",
            "v": " also observe the rules of health."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Shouldn't",
            "pos": "Shouldn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " students also observe the rules of health?"
          }
        ],
        "questionBn": "শিক্ষার্থীদেরও স্বাস্থ্যবিধি মেনে চলতে হবে।",
        "answerBn": "শিক্ষার্থীদেরও কি স্বাস্থ্যবিধি পালন করা উচিত নয়?",
        "pdfAlts": [],
        "explanationBn": "modal 'should' হ্যাঁ-বোধক হওয়ায় 'Shouldn't students also observe...' হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_13",
        "orderInRule": 9,
        "sourceSection": "rI1",
        "sourceNo": 13,
        "ref": "13 (j) Cumilla-2025",
        "shortAnswer": "Weren't",
        "questionText": "They were praised highly by the people of the whole country.",
        "answerText": "Weren't they praised highly by the people of the whole country?",
        "questionTokens": [
          {
            "t": "text",
            "v": "They "
          },
          {
            "t": "mk",
            "w": "were",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " praised highly by the people of the whole country."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Weren't",
            "pos": "Weren't",
            "ans": true
          },
          {
            "t": "text",
            "v": " they praised highly by the people of the whole country?"
          }
        ],
        "questionBn": "সারা দেশের মানুষের কাছে তারা প্রশংসিত হয়।",
        "answerBn": "সারা দেশের মানুষের কাছে কি তারা প্রশংসিত হয়নি? =ছিল না",
        "pdfAlts": [],
        "explanationBn": "Past passive auxiliary 'were' থাকায় শুরুতে 'Weren't they praised...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_14",
        "orderInRule": 10,
        "sourceSection": "rI1",
        "sourceNo": 14,
        "ref": "15 (h) Sylhet-2025",
        "shortAnswer": "Shouldn't",
        "questionText": "Women should work as much as men.",
        "answerText": "Shouldn't women work as much as men?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Women "
          },
          {
            "t": "mk",
            "w": "should",
            "pos": "Modal",
            "ans": false
          },
          {
            "t": "text",
            "v": " work as much as men."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Shouldn't",
            "pos": "Shouldn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " women work as much as men?"
          }
        ],
        "questionBn": "নারীদের পুরুষদের মতোই কাজ করা উচিত।",
        "answerBn": "নারীদের কি পুরুষের মতো কাজ করা উচিত নয়?",
        "pdfAlts": [],
        "explanationBn": "modal 'should' থাকায় এই বোর্ড প্রশ্নেও 'Shouldn't women work...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_15",
        "orderInRule": 11,
        "sourceSection": "rI1",
        "sourceNo": 15,
        "ref": "16 (a) Barishal-2025",
        "shortAnswer": "Isn't",
        "questionText": "Sundarbans is one of the largest mangrove forests in the world.",
        "answerText": "Isn't Sundarbans one of the largest mangrove forests in the world?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Sundarbans "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " one of the largest mangrove forests in the world."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " Sundarbans one of the largest mangrove forests in the world?"
          }
        ],
        "questionBn": "সুন্দরবন বিশ্বের বৃহত্তম ম্যানগ্রোভ বনের একটি।",
        "answerBn": "সুন্দরবন কি পৃথিবীর বৃহত্তম ম্যানগ্রোভ বন নয়? =হয় না",
        "pdfAlts": [],
        "explanationBn": "be verb 'is' থাকায় শুরুতে 'Isn't Sundarbans...' বসিয়ে প্রশ্ন করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_16",
        "orderInRule": 12,
        "sourceSection": "rI1",
        "sourceNo": 16,
        "ref": "18 (h) Mymensingh-2025",
        "shortAnswer": "Isn't",
        "questionText": "Optimism is one of the greatest qualities.",
        "answerText": "Isn't optimism one of the greatest qualities?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Optim"
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": "m is one of the greatest qualities."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " optimism one of the greatest qualities?"
          }
        ],
        "questionBn": "আশাবাদ সবচেয়ে বড় গুণগুলির মধ্যে একটি।",
        "answerBn": "আশাবাদ কি সর্বশ্রেষ্ঠ গুণগুলির মধ্যে একটি নয়? =হয় না",
        "pdfAlts": [
          {
            "text": "Who else than the foolish can disobey the true importance of English?",
            "note": "⚠ PDF-এর মুদ্রণ ত্রুটি: ১৭(h) থেকে ভুলবশত এখানে ছাপা হয়েছে"
          }
        ],
        "explanationBn": "be verb 'is' হ্যাঁ-বোধক হওয়ায় শুরুতে 'Isn't optimism...' আনা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_18",
        "orderInRule": 13,
        "sourceSection": "rI1",
        "sourceNo": 18,
        "ref": "21 (a) Jashore-2024",
        "shortAnswer": "Isn't",
        "questionText": "Water is a liquid substance.",
        "answerText": "Isn't water a liquid substance?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Water "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " a liquid substance."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " water a liquid substance?"
          }
        ],
        "questionBn": "পানি একটি তরল পদার্থ।",
        "answerBn": "পানি কি তরল পদার্থ নয়? =হয় না",
        "pdfAlts": [],
        "explanationBn": "be verb 'is' হ্যাঁ-বোধক হওয়ায় শুরুতে 'Isn't water...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_20",
        "orderInRule": 14,
        "sourceSection": "rI1",
        "sourceNo": 20,
        "ref": "23 (a) Chattogram-2024; Barishal-2019",
        "shortAnswer": "Isn't",
        "questionText": "Internet is a computer-based networking system.",
        "answerText": "Isn't internet a computer-based networking system?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Internet "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " a computer-based networking system."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " internet a computer-based networking system?"
          }
        ],
        "questionBn": "ইন্টারনেট একটি কম্পিউটার-ভিত্তিক নেটওয়ার্কিং সিস্টেম।",
        "answerBn": "ইন্টারনেট কি কম্পিউটার-ভিত্তিক নেটওয়ার্কিং সিস্টেম নয়? =হয় না",
        "pdfAlts": [],
        "explanationBn": "be verb 'is' থাকায় শুরুতে 'Isn't internet...' বসিয়ে শেষে (?) দেওয়া হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_21",
        "orderInRule": 15,
        "sourceSection": "rI1",
        "sourceNo": 21,
        "ref": "23 (f) Chattogram-2024; Barishal-2019",
        "shortAnswer": "Can't",
        "questionText": "A student can visit all the renowned libraries of the world without going there.",
        "answerText": "Can't a student visit all the renowned libraries of the world without going there?",
        "questionTokens": [
          {
            "t": "text",
            "v": "A student "
          },
          {
            "t": "mk",
            "w": "can",
            "pos": "Modal",
            "ans": false
          },
          {
            "t": "text",
            "v": " visit all the renowned libraries of the world without going there."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Can't",
            "pos": "Can't",
            "ans": true
          },
          {
            "t": "text",
            "v": " a student visit all the renowned libraries of the world without going there?"
          }
        ],
        "questionBn": "একজন শিক্ষার্থী সেখানে না গিয়েও বিশ্বের নামকরা সব লাইব্রেরি ঘুরে দেখতে পারেন।",
        "answerBn": "একজন শিক্ষার্থী কি সেখানে না গিয়ে বিশ্বের নামকরা সব লাইব্রেরি ঘুরে দেখতে পারে না?",
        "pdfAlts": [],
        "explanationBn": "হ্যাঁ-বোধক modal 'can' থাকায় সেটিকে 'Can't' করে 'a student'-এর আগে নেওয়া হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_22",
        "orderInRule": 16,
        "sourceSection": "rI1",
        "sourceNo": 22,
        "ref": "25 (b) Dinajpur-2024",
        "shortAnswer": "Aren't",
        "questionText": "People are fond of a journey by train.",
        "answerText": "Aren't people fond of a journey by train?",
        "questionTokens": [
          {
            "t": "text",
            "v": "People "
          },
          {
            "t": "mk",
            "w": "are",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " fond of a journey by train."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Aren't",
            "pos": "Aren't",
            "ans": true
          },
          {
            "t": "text",
            "v": " people fond of a journey by train?"
          }
        ],
        "questionBn": "মানুষ ট্রেনে ভ্রমণ পছন্দ করে।",
        "answerBn": "মানুষ কি ট্রেনে যাত্রা পছন্দ করে না?",
        "pdfAlts": [],
        "explanationBn": "plural be verb 'are' থাকায় শুরুতে 'Aren't people fond...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_23",
        "orderInRule": 17,
        "sourceSection": "rI1",
        "sourceNo": 23,
        "ref": "25 (g) Dinajpur-2024",
        "shortAnswer": "Isn't",
        "questionText": "Train is one of the most comfortable vehicles.",
        "answerText": "Isn't train one of the most comfortable vehicles?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Train "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " one of the most comfortable vehicles."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " train one of the most comfortable vehicles?"
          }
        ],
        "questionBn": "ট্রেন সবচেয়ে আরামদায়ক যানবাহন এক.",
        "answerBn": "ট্রেন কি সবচেয়ে আরামদায়ক বাহন নয়? =হয় না",
        "pdfAlts": [],
        "explanationBn": "be verb 'is' থাকায় শুরুতে 'Isn't train...' বসিয়ে প্রশ্ন করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_24",
        "orderInRule": 18,
        "sourceSection": "rI1",
        "sourceNo": 24,
        "ref": "27 (a) Dhaka-2023",
        "shortAnswer": "Isn't",
        "questionText": "The moon is the only sub-planet of the Earth.",
        "answerText": "Isn't the moon the only sub-planet of the Earth?",
        "questionTokens": [
          {
            "t": "text",
            "v": "The moon "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " the only sub-planet of the Earth."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " the moon the only sub-planet of the Earth?"
          }
        ],
        "questionBn": "চাঁদ পৃথিবীর একমাত্র উপ-গ্রহ।",
        "answerBn": "চাঁদই কি পৃথিবীর একমাত্র উপ-গ্রহ নয়? =হয় না",
        "pdfAlts": [
          {
            "text": "Isn't the moon only sub-planet of the Earth?",
            "note": "মূল PDF-এ 'only'-এর আগে 'the' বাদ পড়েছে"
          }
        ],
        "explanationBn": "be verb 'is' থাকায় শুরুতে 'Isn't the moon...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_25",
        "orderInRule": 19,
        "sourceSection": "rI1",
        "sourceNo": 25,
        "ref": "29 (c) Jashore-2023",
        "shortAnswer": "Mustn't",
        "questionText": "Every man must die.",
        "answerText": "Mustn't every man die?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Every man "
          },
          {
            "t": "mk",
            "w": "must",
            "pos": "Modal",
            "ans": false
          },
          {
            "t": "text",
            "v": " die."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Mustn't",
            "pos": "Mustn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " every man die?"
          }
        ],
        "questionBn": "প্রত্যেক মানুষকে মরতে হবে।",
        "answerBn": "প্রত্যেক মানুষকে মরতে হবে না?",
        "pdfAlts": [
          {
            "text": "Is there any man who will not die?",
            "note": ""
          },
          {
            "text": "Who mustn't die?",
            "note": ""
          },
          {
            "text": "Can any man escape death?",
            "note": ""
          }
        ],
        "explanationBn": "modal 'must' থাকায় সেটিকে 'Mustn't' রূপে subject 'every man'-এর আগে আনা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_26",
        "orderInRule": 20,
        "sourceSection": "rI1",
        "sourceNo": 26,
        "ref": "30 (b) Cumilla-2023",
        "shortAnswer": "Isn't",
        "questionText": "Their contribution is greater than any other thing.",
        "answerText": "Isn't their contribution greater than any other thing?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Their contribution "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " greater than any other thing."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " their contribution greater than any other thing?"
          }
        ],
        "questionBn": "তাদের অবদান অন্য যেকোনো বিষয়ের চেয়ে বেশি।",
        "answerBn": "তাদের অবদান কি অন্য কোন বিষয়ের চেয়ে বেশি নয়? =হয় না",
        "pdfAlts": [],
        "explanationBn": "be verb 'is' থাকায় শুরুতে 'Isn't their contribution...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_27",
        "orderInRule": 21,
        "sourceSection": "rI1",
        "sourceNo": 27,
        "ref": "31 (i) Chattogram-2023",
        "shortAnswer": "Shouldn't",
        "questionText": "Our examination system should be modified.",
        "answerText": "Shouldn't our examination system be modified?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Our examination system "
          },
          {
            "t": "mk",
            "w": "should",
            "pos": "Modal",
            "ans": false
          },
          {
            "t": "text",
            "v": " be modified."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Shouldn't",
            "pos": "Shouldn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " our examination system be modified?"
          }
        ],
        "questionBn": "আমাদের পরীক্ষা পদ্ধতি পরিবর্তন করা উচিত।",
        "answerBn": "আমাদের পরীক্ষা পদ্ধতি কি পরিবর্তন করা উচিত নয়?",
        "pdfAlts": [],
        "explanationBn": "Passive modal 'should be modified'-এর 'should'-কে 'Shouldn't' করে শুরুতে নেওয়া হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_28",
        "orderInRule": 22,
        "sourceSection": "rI1",
        "sourceNo": 28,
        "ref": "32 (b) Sylhet-2023",
        "shortAnswer": "Isn't",
        "questionText": "Asif is working hard.",
        "answerText": "Isn't Asif working hard?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Asif "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " working hard."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " Asif working hard?"
          }
        ],
        "questionBn": "আসিফ কঠোর পরিশ্রম করছে।",
        "answerBn": "আসিফ কি পরিশ্রম করছে না? =হয় না",
        "pdfAlts": [],
        "explanationBn": "Continuous tense-এর auxiliary 'is' থাকায় 'Isn't Asif working hard?' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_30",
        "orderInRule": 23,
        "sourceSection": "rI1",
        "sourceNo": 30,
        "ref": "37 (b) Rajshahi-2016",
        "shortAnswer": "Weren't",
        "questionText": "They were talking about their love for each other.",
        "answerText": "Weren't they talking about their love for each other?",
        "questionTokens": [
          {
            "t": "text",
            "v": "They "
          },
          {
            "t": "mk",
            "w": "were",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " talking about their love for each other."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Weren't",
            "pos": "Weren't",
            "ans": true
          },
          {
            "t": "text",
            "v": " they talking about their love for each other?"
          }
        ],
        "questionBn": "তারা একে অপরের প্রতি তাদের ভালবাসার কথা বলছিলেন।",
        "answerBn": "তারা কি একে অপরের প্রতি তাদের ভালবাসার কথা বলছিলেন না? =ছিল না",
        "pdfAlts": [],
        "explanationBn": "Past continuous auxiliary 'were' থাকায় 'Weren't they talking...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_31",
        "orderInRule": 24,
        "sourceSection": "rI1",
        "sourceNo": 31,
        "ref": "38 (b) Cumilla-2016",
        "shortAnswer": "Isn't",
        "questionText": "He is older than I.",
        "answerText": "Isn't he older than I?",
        "questionTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " older than I."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " he older than I?"
          }
        ],
        "questionBn": "সে আমার চেয়ে বয়সে বড়।",
        "answerBn": "সে কি আমার চেয়ে বড় নয়? =হয় না",
        "pdfAlts": [],
        "explanationBn": "be verb 'is' থাকায় শুরুতে 'Isn't he older than I?' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_33",
        "orderInRule": 25,
        "sourceSection": "rI1",
        "sourceNo": 33,
        "ref": "41 (a) Barishal-2016",
        "shortAnswer": "Isn't",
        "questionText": "Bangladesh is a low-lying country.",
        "answerText": "Isn't Bangladesh a low-lying country?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Bangladesh "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " a low-lying country."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " Bangladesh a low-lying country?"
          }
        ],
        "questionBn": "বাংলাদেশ একটি নিম্নভূমির দেশ।",
        "answerBn": "বাংলাদেশ কি নিম্নভূমির দেশ নয়? =হয় না",
        "pdfAlts": [],
        "explanationBn": "be verb 'is' থাকায় শুরুতে 'Isn't Bangladesh...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_34",
        "orderInRule": 26,
        "sourceSection": "rI1",
        "sourceNo": 34,
        "ref": "41 (f) Barishal-2016",
        "shortAnswer": "Aren't",
        "questionText": "Crops are damaged by this flood.",
        "answerText": "Aren't crops damaged by this flood?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Crops "
          },
          {
            "t": "mk",
            "w": "are",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " damaged by this flood."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Aren't",
            "pos": "Aren't",
            "ans": true
          },
          {
            "t": "text",
            "v": " crops damaged by this flood?"
          }
        ],
        "questionBn": "এই বন্যায় ফসলের ক্ষতি হয়েছে।",
        "answerBn": "এই বন্যায় ফসলের ক্ষতি হচ্ছে না?",
        "pdfAlts": [],
        "explanationBn": "Passive plural auxiliary 'are' থাকায় 'Aren't crops damaged...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_35",
        "orderInRule": 27,
        "sourceSection": "rI1",
        "sourceNo": 35,
        "ref": "42 (f) Dinajpur-2016",
        "shortAnswer": "Wasn't",
        "questionText": "He was only 13 years old when his father died.",
        "answerText": "Wasn't he only 13 years old when his father died?",
        "questionTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "was",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " only 13 years old when his father died."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Wasn't",
            "pos": "Wasn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " he only 13 years old when his father died?"
          }
        ],
        "questionBn": "তার বাবা মারা যাওয়ার সময় তার বয়স ছিল মাত্র 13 বছর।",
        "answerBn": "তার বাবা মারা যাওয়ার সময় তার বয়স কি মাত্র 13 বছর ছিল না?",
        "pdfAlts": [],
        "explanationBn": "Past be verb 'was' থাকায় শুরুতে 'Wasn't he only 13 years old...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_36",
        "orderInRule": 28,
        "sourceSection": "rI1",
        "sourceNo": 36,
        "ref": "44 (a) Rajshahi-2015",
        "shortAnswer": "Isn't",
        "questionText": "A flower is a glowing gift of nature.",
        "answerText": "Isn't a flower a glowing gift of nature?",
        "questionTokens": [
          {
            "t": "text",
            "v": "A flower "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "be verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " a glowing gift of nature."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " a flower a glowing gift of nature?"
          }
        ],
        "questionBn": "একটি ফুল প্রকৃতির একটি উজ্জ্বল উপহার।",
        "answerBn": "ফুল কি প্রকৃতির এক উজ্জ্বল উপহার নয়? =হয় না",
        "pdfAlts": [],
        "explanationBn": "be verb 'is' হ্যাঁ-বোধক হওয়ায় শুরুতে 'Isn't a flower...' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "I2",
    "code": "I-02",
    "targetType": "interrogative",
    "directionLabel": "Assertive → Interrogative",
    "title": "না-বোধক Auxiliary (cannot / should not / don't) → হ্যাঁ-বোধক Aux + Sub …?",
    "pdfSection": "Assertive to Interrogative",
    "pdfRule": "Rule 2",
    "pdfPage": "বইয়ের Rule 17, 19",
    "formula": "Sub + aux + not … → Aux + sub …?",
    "summaryBn": "বাক্যটি আগে থেকেই না-বোধক হলে 'not' বাদ দিয়ে শুধু auxiliary/modal verb-টি subject-এর আগে এনে শেষে প্রশ্নবোধক চিহ্ন (?) দিতে হয়।",
    "whyChangedBn": "অর্থ অক্ষুণ্ণ রাখতে না-বোধক Assertive বাক্যকে হ্যাঁ-বোধক প্রশ্নবোধক বাক্যে রূপান্তর করা হয়েছে।",
    "trapNoteBn": "না-বোধক বাক্যে প্রশ্ন করার সময় কখনোই আবার `n't` বসাবে না।",
    "count": 6,
    "examples": [
      {
        "id": "rI1_2",
        "orderInRule": 1,
        "sourceSection": "rI1",
        "sourceNo": 2,
        "ref": "2 (d) Rajshahi-2026",
        "shortAnswer": "Can",
        "questionText": "Copying in the exam cannot bring any benefit.",
        "answerText": "Can copying in the exam bring any benefit?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Copying in the exam "
          },
          {
            "t": "mk",
            "w": "cannot",
            "pos": "cannot",
            "ans": false
          },
          {
            "t": "text",
            "v": " bring any benefit."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Can",
            "pos": "Can",
            "ans": true
          },
          {
            "t": "text",
            "v": " copying in the exam bring any benefit?"
          }
        ],
        "questionBn": "পরীক্ষায় নকল করে কোনো লাভ হবে না।",
        "answerBn": "পরীক্ষায় নকল করলে কি কোনো লাভ হবে? =পারে",
        "pdfAlts": [],
        "explanationBn": "বাক্যটি না-বোধক ('cannot') হওয়ায় 'not' বাদ দিয়ে শুধু 'Can' শুরুতে আনা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_3",
        "orderInRule": 2,
        "sourceSection": "rI1",
        "sourceNo": 3,
        "ref": "4 (a) Cumilla-2026",
        "shortAnswer": "Can",
        "questionText": "Jui cannot pass a single day without reading books.",
        "answerText": "Can Jui pass a single day without reading books?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Jui "
          },
          {
            "t": "mk",
            "w": "cannot",
            "pos": "cannot",
            "ans": false
          },
          {
            "t": "text",
            "v": " pass a single day without reading books."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Can",
            "pos": "Can",
            "ans": true
          },
          {
            "t": "text",
            "v": " Jui pass a single day without reading books?"
          }
        ],
        "questionBn": "জুঁই বই না পড়ে একটা দিনও পার করতে পারে না।",
        "answerBn": "জুঁই কি বই না পড়ে একদিন পার করতে পারে?",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'cannot' থাকায় 'not' তুলে দিয়ে 'Can Jui pass...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_17",
        "orderInRule": 3,
        "sourceSection": "rI1",
        "sourceNo": 17,
        "ref": "20 (c) Rajshahi-2024",
        "shortAnswer": "Can",
        "questionText": "We cannot pass a single day without water.",
        "answerText": "Can we pass a single day without water?",
        "questionTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "cannot",
            "pos": "cannot",
            "ans": false
          },
          {
            "t": "text",
            "v": " pass a single day without water."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Can",
            "pos": "Can",
            "ans": true
          },
          {
            "t": "text",
            "v": " we pass a single day without water?"
          }
        ],
        "questionBn": "পানি ছাড়া আমরা একটি দিনও পার করতে পারি না।",
        "answerBn": "আমরা কি পানি ছাড়া একটি দিন পার করতে পারি? =পারে",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'cannot' থাকায় 'not' বাদ দিয়ে 'Can we pass...' প্রশ্নবোধক করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_19",
        "orderInRule": 4,
        "sourceSection": "rI1",
        "sourceNo": 19,
        "ref": "22 (i) Cumilla-2024",
        "shortAnswer": "Should",
        "questionText": "The examinee should not waste time by doing so.",
        "answerText": "Should the examinee waste time by doing so?",
        "questionTokens": [
          {
            "t": "text",
            "v": "The examinee "
          },
          {
            "t": "mk",
            "w": "should not",
            "pos": "should not",
            "ans": false
          },
          {
            "t": "text",
            "v": " waste time by doing so."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Should",
            "pos": "Should",
            "ans": true
          },
          {
            "t": "text",
            "v": " the examinee waste time by doing so?"
          }
        ],
        "questionBn": "পরীক্ষার্থীর এমন করে সময় নষ্ট করা উচিত নয়।",
        "answerBn": "পরীক্ষার্থীদের কি এমন করে সময় নষ্ট করা উচিত?",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'should not' থাকায় 'not' বাদ দিয়ে 'Should the examinee waste...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_29",
        "orderInRule": 5,
        "sourceSection": "rI1",
        "sourceNo": 29,
        "ref": "34 (e) Dinajpur-2023",
        "shortAnswer": "Do",
        "questionText": "We don't measure our life by months or years.",
        "answerText": "Do we measure our life by months or years?",
        "questionTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "don't",
            "pos": "don't",
            "ans": false
          },
          {
            "t": "text",
            "v": " measure our life by months or years."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Do",
            "pos": "Do",
            "ans": true
          },
          {
            "t": "text",
            "v": " we measure our life by months or years?"
          }
        ],
        "questionBn": "আমরা আমাদের জীবনকে মাস বা বছর দিয়ে পরিমাপ করি না।",
        "answerBn": "আমরা কি আমাদের জীবনকে মাস বা বছর দিয়ে পরিমাপ করি? =করবেন",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'don't' থাকায় 'not' তুলে দিয়ে শুধু 'Do we measure...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_32",
        "orderInRule": 6,
        "sourceSection": "rI1",
        "sourceNo": 32,
        "ref": "39 (g) Chattogram-2016",
        "shortAnswer": "Can",
        "questionText": "One can't be successful without it.",
        "answerText": "Can one be successful without it?",
        "questionTokens": [
          {
            "t": "text",
            "v": "One "
          },
          {
            "t": "mk",
            "w": "can't",
            "pos": "can't",
            "ans": false
          },
          {
            "t": "text",
            "v": " be successful without it."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Can",
            "pos": "Can",
            "ans": true
          },
          {
            "t": "text",
            "v": " one be successful without it?"
          }
        ],
        "questionBn": "এটা ছাড়া কেউ সফল হতে পারে না।",
        "answerBn": "এটা ছাড়া কেউ কি সফল হতে পারে?",
        "pdfAlts": [
          {
            "text": "Can anyone be successful without it?",
            "note": ""
          }
        ],
        "explanationBn": "না-বোধক 'can't' থাকায় 'not' বাদ দিয়ে শুধু 'Can one be successful...' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "I3",
    "code": "I-03",
    "targetType": "interrogative",
    "directionLabel": "Assertive → Interrogative",
    "title": "never → ever এবং nothing but → anything but",
    "pdfSection": "Assertive to Interrogative",
    "pdfRule": "Rule 3",
    "pdfPage": "বইয়ের Rule 19",
    "formula": "never → Aux + sub + ever …? | nothing but → Aux + sub + anything but …?",
    "summaryBn": "বাক্যে 'never' থাকলে প্রশ্ন করার সময় 'never' বদলে 'ever' এবং 'nothing' থাকলে 'anything' বসাতে হয়।",
    "whyChangedBn": "না-বোধক শব্দ দুটিকে প্রশ্নবোধক রূপে হ্যাঁ-বোধক অর্থের সমতুল্য করতে 'ever' ও 'anything' ব্যবহার করা হয়েছে।",
    "trapNoteBn": "একই বাক্যে 'never' ও 'not' কখনোই একসাথে রাখবে না।",
    "count": 2,
    "examples": [
      {
        "id": "rI1_6",
        "orderInRule": 1,
        "sourceSection": "rI1",
        "sourceNo": 6,
        "ref": "6 (b) Sylhet-2026",
        "shortAnswer": "Can … ever",
        "questionText": "A liar can never get any permanent success.",
        "answerText": "Can a liar ever get any permanent success?",
        "questionTokens": [
          {
            "t": "text",
            "v": "A liar "
          },
          {
            "t": "mk",
            "w": "can never",
            "pos": "can never",
            "ans": false
          },
          {
            "t": "text",
            "v": " get any permanent success."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Can",
            "pos": "Can",
            "ans": true
          },
          {
            "t": "text",
            "v": " a liar "
          },
          {
            "t": "mk",
            "w": "ever",
            "pos": "ever",
            "ans": true
          },
          {
            "t": "text",
            "v": " get any permanent success?"
          }
        ],
        "questionBn": "মিথ্যাবাদী কখনো স্থায়ী সফলতা পেতে পারে না।",
        "answerBn": "মিথ্যাবাদী কি কখনো স্থায়ী সফলতা পেতে পারে?",
        "pdfAlts": [],
        "explanationBn": "'can never' থাকায় 'Can' শুরুতে এনে না-বোধক 'never'-কে 'ever' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI1_8",
        "orderInRule": 2,
        "sourceSection": "rI1",
        "sourceNo": 8,
        "ref": "9 (a) Mymensingh-2026",
        "shortAnswer": "Is … anything but",
        "questionText": "Life is nothing but a struggle.",
        "answerText": "Is life anything but a struggle?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Life "
          },
          {
            "t": "mk",
            "w": "is nothing but",
            "pos": "is nothing but",
            "ans": false
          },
          {
            "t": "text",
            "v": " a struggle."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Is",
            "pos": "Is",
            "ans": true
          },
          {
            "t": "text",
            "v": " life "
          },
          {
            "t": "mk",
            "w": "anything but",
            "pos": "anything but",
            "ans": true
          },
          {
            "t": "text",
            "v": " a struggle?"
          }
        ],
        "questionBn": "জীবন সংগ্রাম ছাড়া আর কিছুই নয়।",
        "answerBn": "জীবন কি সংগ্রাম ছাড়া আর কিছু? =হয়",
        "pdfAlts": [
          {
            "text": "What is life but a struggle?",
            "note": ""
          }
        ],
        "explanationBn": "'is nothing but' থাকায় 'Is' শুরুতে এনে না-বোধক 'nothing'-কে 'anything' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "I4",
    "code": "I-04",
    "targetType": "interrogative",
    "directionLabel": "Assertive → Interrogative",
    "title": "মূল Verb (Present: V1 / V+s/es) → Don't / Doesn't + Sub + V1 …?",
    "pdfSection": "Assertive to Interrogative",
    "pdfRule": "Rule 4",
    "pdfPage": "বইয়ের Rule 19, 33",
    "formula": "Sub + V1 … → Don't + sub + V1 …? | Sub + V(s/es) … → Doesn't + sub + V1 …?",
    "summaryBn": "Present Indefinite tense-এ auxiliary না থাকলে plural/I/you/we/they subject-এ 'Don't' এবং third person singular subject-এ 'Doesn't' শুরুতে এনে মূল verb-এর base form (V1) বসাতে হয়।",
    "whyChangedBn": "মূল verb-এ আলাদা auxiliary না থাকায় প্রশ্ন করতে do-support ('Don't' / 'Doesn't') আনা হয়েছে।",
    "trapNoteBn": "'Doesn't' বসানোর পর মূল verb থেকে অবশ্যই s/es তুলে base form (V1) লিখবে ('rejuvenates' → 'rejuvenate', 'pleases' → 'please')।",
    "count": 16,
    "examples": [
      {
        "id": "rI2_1",
        "orderInRule": 1,
        "sourceSection": "rI2",
        "sourceNo": 1,
        "ref": "3 (c) Jashore-2026",
        "shortAnswer": "Doesn't",
        "questionText": "It rejuvenates nature and pleases the soul.",
        "answerText": "Doesn't it rejuvenate nature and please the soul?",
        "questionTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "rejuvenates",
            "pos": "V+s",
            "ans": false
          },
          {
            "t": "text",
            "v": " nature and "
          },
          {
            "t": "mk",
            "w": "pleases",
            "pos": "V+s",
            "ans": false
          },
          {
            "t": "text",
            "v": " the soul."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Doesn't",
            "pos": "Doesn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " it "
          },
          {
            "t": "mk",
            "w": "rejuvenate",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " nature and "
          },
          {
            "t": "mk",
            "w": "please",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " the soul?"
          }
        ],
        "questionBn": "এটি প্রকৃতিকে পুনরুজ্জীবিত করে এবং আত্মাকে খুশি করে।",
        "answerBn": "এটা কি প্রকৃতিকে পুনরুজ্জীবিত করে না এবং আত্মাকে খুশি করে না?",
        "pdfAlts": [],
        "explanationBn": "Singular subject 'It'-এর দুটি V+s verb থাকায় 'Doesn't' এনে দুটিকেই base form ('rejuvenate', 'please') করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_2",
        "orderInRule": 2,
        "sourceSection": "rI2",
        "sourceNo": 2,
        "ref": "3 (d) Jashore-2026",
        "shortAnswer": "Don't",
        "questionText": "People of all ages enjoy a rainy day.",
        "answerText": "Don't people of all ages enjoy a rainy day?",
        "questionTokens": [
          {
            "t": "text",
            "v": "People of all ages "
          },
          {
            "t": "mk",
            "w": "enjoy",
            "pos": "V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " a rainy day."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": true
          },
          {
            "t": "text",
            "v": " people of all ages "
          },
          {
            "t": "mk",
            "w": "enjoy",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " a rainy day?"
          }
        ],
        "questionBn": "সব বয়সের মানুষ বৃষ্টির দিন উপভোগ করে।",
        "answerBn": "সব বয়সের মানুষ কি বৃষ্টির দিন উপভোগ করে না? =করবেন না",
        "pdfAlts": [],
        "explanationBn": "Plural subject 'People of all ages' ও V1 'enjoy' থাকায় শুরুতে 'Don't' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_3",
        "orderInRule": 3,
        "sourceSection": "rI2",
        "sourceNo": 3,
        "ref": "7 (a) Barishal-2026",
        "shortAnswer": "Doesn't",
        "questionText": "Self-study means learning something by yourself.",
        "answerText": "Doesn't self-study mean learning something by yourself?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Self-study "
          },
          {
            "t": "mk",
            "w": "means",
            "pos": "V+s",
            "ans": false
          },
          {
            "t": "text",
            "v": " learning something by yourself."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Doesn't",
            "pos": "Doesn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " self-study "
          },
          {
            "t": "mk",
            "w": "mean",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " learning something by yourself?"
          }
        ],
        "questionBn": "স্ব-অধ্যয়ন মানে নিজে নিজে কিছু শেখা।",
        "answerBn": "স্ব-অধ্যয়নের অর্থ কি নিজে নিজে কিছু শেখা নয়? =করে না",
        "pdfAlts": [],
        "explanationBn": "Singular subject 'Self-study' ও V+s 'means' থাকায় 'Doesn't' এনে 'mean' (V1) করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_4",
        "orderInRule": 4,
        "sourceSection": "rI2",
        "sourceNo": 4,
        "ref": "8 (i) Dinajpur-2026",
        "shortAnswer": "Don't",
        "questionText": "Farmers get a lot of benefits from birds.",
        "answerText": "Don't farmers get a lot of benefits from birds?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Farmers "
          },
          {
            "t": "mk",
            "w": "get",
            "pos": "V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " a lot of benefits from birds."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": true
          },
          {
            "t": "text",
            "v": " farmers "
          },
          {
            "t": "mk",
            "w": "get",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " a lot of benefits from birds?"
          }
        ],
        "questionBn": "পাখিদের কাছ থেকে কৃষকরা অনেক সুবিধা পান।",
        "answerBn": "কৃষকরা কি পাখি থেকে অনেক সুবিধা পায় না? =করবেন না",
        "pdfAlts": [],
        "explanationBn": "Plural subject 'Farmers' ও V1 'get' থাকায় শুরুতে 'Don't' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_6",
        "orderInRule": 5,
        "sourceSection": "rI2",
        "sourceNo": 6,
        "ref": "14 (c) Chattogram-2025",
        "shortAnswer": "Doesn't",
        "questionText": "It destroys civilization.",
        "answerText": "Doesn't it destroy civilization?",
        "questionTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "destroys",
            "pos": "V+s",
            "ans": false
          },
          {
            "t": "text",
            "v": " civilization."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Doesn't",
            "pos": "Doesn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " it "
          },
          {
            "t": "mk",
            "w": "destroy",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " civilization?"
          }
        ],
        "questionBn": "এটি সভ্যতাকে ধ্বংস করে।",
        "answerBn": "এটা কি সভ্যতাকে ধ্বংস করে না?",
        "pdfAlts": [],
        "explanationBn": "Singular subject 'It' ও V+s 'destroys' থাকায় 'Doesn't' এনে 'destroy' (V1) করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_7",
        "orderInRule": 6,
        "sourceSection": "rI2",
        "sourceNo": 7,
        "ref": "14 (f) Chattogram-2025",
        "shortAnswer": "Don't",
        "questionText": "We know that war brings destructions.",
        "answerText": "Don't we know that war brings destructions?",
        "questionTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "know",
            "pos": "V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " that war brings destructions."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": true
          },
          {
            "t": "text",
            "v": " we "
          },
          {
            "t": "mk",
            "w": "know",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " that war brings destructions?"
          }
        ],
        "questionBn": "আমরা জানি যুদ্ধ ধ্বংস ডেকে আনে।",
        "answerBn": "আমরা কি জানি না যে যুদ্ধ ধ্বংস ডেকে আনে? =করবেন না",
        "pdfAlts": [],
        "explanationBn": "Subject 'We' ও V1 'know' থাকায় শুরুতে 'Don't' বসিয়ে বাকি clause ঠিক রাখা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_8",
        "orderInRule": 7,
        "sourceSection": "rI2",
        "sourceNo": 8,
        "ref": "18 (b) Mymensingh-2025",
        "shortAnswer": "Doesn't",
        "questionText": "It leads one to be happy.",
        "answerText": "Doesn't it lead one to be happy?",
        "questionTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "leads",
            "pos": "V+s",
            "ans": false
          },
          {
            "t": "text",
            "v": " one to be happy."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Doesn't",
            "pos": "Doesn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " it "
          },
          {
            "t": "mk",
            "w": "lead",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " one to be happy?"
          }
        ],
        "questionBn": "এটি একজনকে সুখী হওয়ার দিকে নিয়ে যায়।",
        "answerBn": "এটা কি একজনকে সুখী হতে পরিচালিত করে না?",
        "pdfAlts": [],
        "explanationBn": "Singular subject 'It' ও V+s 'leads' থাকায় 'Doesn't' এনে 'lead' (V1) করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_9",
        "orderInRule": 8,
        "sourceSection": "rI2",
        "sourceNo": 9,
        "ref": "19 (d) Dhaka-2024",
        "shortAnswer": "Don't",
        "questionText": "People of all ages enjoy a moonlit night.",
        "answerText": "Don't people of all ages enjoy a moonlit night?",
        "questionTokens": [
          {
            "t": "text",
            "v": "People of all ages "
          },
          {
            "t": "mk",
            "w": "enjoy",
            "pos": "V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " a moonlit night."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": true
          },
          {
            "t": "text",
            "v": " people of all ages "
          },
          {
            "t": "mk",
            "w": "enjoy",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " a moonlit night?"
          }
        ],
        "questionBn": "সব বয়সের মানুষ একটি চাঁদনী রাত উপভোগ করে।",
        "answerBn": "সব বয়সের মানুষ কি চাঁদনি রাত উপভোগ করে না? =করবেন না",
        "pdfAlts": [],
        "explanationBn": "এখানেও plural subject 'People of all ages' ও present verb 'enjoy' থাকায় 'Don't people of all ages enjoy a moonlit night?' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_10",
        "orderInRule": 9,
        "sourceSection": "rI2",
        "sourceNo": 10,
        "ref": "20 (g) Rajshahi-2024",
        "shortAnswer": "Don't",
        "questionText": "Crops get damaged.",
        "answerText": "Don't crops get damaged?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Crops "
          },
          {
            "t": "mk",
            "w": "get",
            "pos": "V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " damaged."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": true
          },
          {
            "t": "text",
            "v": " crops "
          },
          {
            "t": "mk",
            "w": "get",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " damaged?"
          }
        ],
        "questionBn": "ফসলের ক্ষতি হয়।",
        "answerBn": "ফসল নষ্ট হয় না? =করবেন না",
        "pdfAlts": [],
        "explanationBn": "Plural subject 'Crops' ও V1 'get' থাকায় শুরুতে 'Don't' বসিয়ে প্রশ্ন করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_11",
        "orderInRule": 10,
        "sourceSection": "rI2",
        "sourceNo": 11,
        "ref": "21 (d) Jashore-2024",
        "shortAnswer": "Don't",
        "questionText": "We get water from many sources.",
        "answerText": "Don't we get water from many sources?",
        "questionTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "get",
            "pos": "V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " water from many sources."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": true
          },
          {
            "t": "text",
            "v": " we "
          },
          {
            "t": "mk",
            "w": "get",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " water from many sources?"
          }
        ],
        "questionBn": "আমরা অনেক উৎস থেকে পানি পাই।",
        "answerBn": "আমরা কি অনেক উৎস থেকে পানি পাই না? =করবেন না",
        "pdfAlts": [],
        "explanationBn": "Subject 'We' ও V1 'get' থাকায় শুরুতে 'Don't' আনা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_12",
        "orderInRule": 11,
        "sourceSection": "rI2",
        "sourceNo": 12,
        "ref": "22 (a) Cumilla-2024",
        "shortAnswer": "Don't",
        "questionText": "We need strategy for the examination.",
        "answerText": "Don't we need strategy for the examination?",
        "questionTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "need",
            "pos": "V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " strategy for the examination."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": true
          },
          {
            "t": "text",
            "v": " we "
          },
          {
            "t": "mk",
            "w": "need",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " strategy for the examination?"
          }
        ],
        "questionBn": "পরীক্ষার জন্য আমাদের কৌশল দরকার।",
        "answerBn": "পরীক্ষার জন্য আমাদের কি কৌশল লাগবে না? =করবেন না",
        "pdfAlts": [],
        "explanationBn": "Subject 'We' ও V1 'need' থাকায় শুরুতে 'Don't' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_13",
        "orderInRule": 12,
        "sourceSection": "rI2",
        "sourceNo": 13,
        "ref": "27 (g) Dhaka-2023",
        "shortAnswer": "Don't",
        "questionText": "Poets compose many poems about the beauty of it.",
        "answerText": "Don't poets compose many poems about the beauty of it?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Poets "
          },
          {
            "t": "mk",
            "w": "compose",
            "pos": "V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " many poems about the beauty of it."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": true
          },
          {
            "t": "text",
            "v": " poets "
          },
          {
            "t": "mk",
            "w": "compose",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " many poems about the beauty of it?"
          }
        ],
        "questionBn": "এর সৌন্দর্য নিয়ে কবিরা অনেক কবিতা রচনা করেছেন।",
        "answerBn": "এর সৌন্দর্য নিয়ে কবিরা কি অনেক কবিতা রচনা করেন না? =করবেন না",
        "pdfAlts": [
          {
            "text": "Don't the poets compose many poems about the beauty of it?",
            "note": ""
          }
        ],
        "explanationBn": "Plural subject 'Poets' ও V1 'compose' থাকায় শুরুতে 'Don't' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_14",
        "orderInRule": 13,
        "sourceSection": "rI2",
        "sourceNo": 14,
        "ref": "28 (c) Rajshahi-2023",
        "shortAnswer": "Doesn't",
        "questionText": "It reflects the whole world like a mirror.",
        "answerText": "Doesn't it reflect the whole world like a mirror?",
        "questionTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "reflects",
            "pos": "V+s",
            "ans": false
          },
          {
            "t": "text",
            "v": " the whole world like a mirror."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Doesn't",
            "pos": "Doesn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " it "
          },
          {
            "t": "mk",
            "w": "reflect",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " the whole world like a mirror?"
          }
        ],
        "questionBn": "এটি আয়নার মতো সমগ্র বিশ্বকে প্রতিফলিত করে।",
        "answerBn": "এটা কি আয়নার মত পুরো পৃথিবীকে প্রতিফলিত করে না?",
        "pdfAlts": [],
        "explanationBn": "Singular subject 'It' ও V+s 'reflects' থাকায় 'Doesn't' এনে 'reflect' (V1) করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_16",
        "orderInRule": 14,
        "sourceSection": "rI2",
        "sourceNo": 16,
        "ref": "31 (d) Chattogram-2023",
        "shortAnswer": "Don't",
        "questionText": "You know me well.",
        "answerText": "Don't you know me well?",
        "questionTokens": [
          {
            "t": "text",
            "v": "You "
          },
          {
            "t": "mk",
            "w": "know",
            "pos": "V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " me well."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": true
          },
          {
            "t": "text",
            "v": " you "
          },
          {
            "t": "mk",
            "w": "know",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " me well?"
          }
        ],
        "questionBn": "আপনি আমাকে ভাল জানেন.",
        "answerBn": "তুমি কি আমাকে ভালো করে জানো না? =করবেন না",
        "pdfAlts": [],
        "explanationBn": "Subject 'You' ও V1 'know' থাকায় শুরুতে 'Don't' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_20",
        "orderInRule": 15,
        "sourceSection": "rI2",
        "sourceNo": 20,
        "ref": "36 (c) Dhaka-2016",
        "shortAnswer": "Don't",
        "questionText": "The books of great writers contain noble thoughts and great ideas.",
        "answerText": "Don't the books of great writers contain noble thoughts and great ideas?",
        "questionTokens": [
          {
            "t": "text",
            "v": "The books of great writers "
          },
          {
            "t": "mk",
            "w": "contain",
            "pos": "V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " noble thoughts and great ideas."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": true
          },
          {
            "t": "text",
            "v": " the books of great writers "
          },
          {
            "t": "mk",
            "w": "contain",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " noble thoughts and great ideas?"
          }
        ],
        "questionBn": "মহান লেখকদের বইগুলিতে মহৎ চিন্তা এবং মহান ধারণা রয়েছে।",
        "answerBn": "মহান লেখকদের বইয়ে কি মহৎ চিন্তা ও মহৎ চিন্তা থাকে না? =করবেন না",
        "pdfAlts": [],
        "explanationBn": "Plural subject 'The books of great writers' ও V1 'contain' থাকায় 'Don't' আনা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_22",
        "orderInRule": 16,
        "sourceSection": "rI2",
        "sourceNo": 22,
        "ref": "43 (e) Dhaka-2015",
        "shortAnswer": "Don't",
        "questionText": "People of all ages like to watch television.",
        "answerText": "Don't people of all ages like to watch television?",
        "questionTokens": [
          {
            "t": "text",
            "v": "People of all ages "
          },
          {
            "t": "mk",
            "w": "like",
            "pos": "V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " to watch television."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": true
          },
          {
            "t": "text",
            "v": " people of all ages "
          },
          {
            "t": "mk",
            "w": "like",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " to watch television?"
          }
        ],
        "questionBn": "সব বয়সের মানুষই টেলিভিশন দেখতে পছন্দ করে।",
        "answerBn": "সব বয়সের মানুষ কি টেলিভিশন দেখতে পছন্দ করে না? =করবেন না",
        "pdfAlts": [],
        "explanationBn": "Plural subject 'People of all ages' ও V1 'like' থাকায় শুরুতে 'Don't' বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "I5",
    "code": "I-05",
    "targetType": "interrogative",
    "directionLabel": "Assertive → Interrogative",
    "title": "মূল Verb (Past: V2) → Didn't + Subject + V1 …?",
    "pdfSection": "Assertive to Interrogative",
    "pdfRule": "Rule 5",
    "pdfPage": "বইয়ের Rule 19, 33",
    "formula": "Sub + V2 … → Didn't + sub + V1 …?",
    "summaryBn": "Past Indefinite tense-এ মূল verb (V2) থাকলে শুরুতে 'Didn't' বসিয়ে সেই verb-টিকে অবশ্যই base form (V1) করতে হয়।",
    "whyChangedBn": "অতীতকালের মূল verb-এ কোনো auxiliary না থাকায় না-বোধক প্রশ্ন গড়তে 'Didn't' আনা হয়েছে।",
    "trapNoteBn": "'Didn't'-এর পর কখনোই V2 বসাবে না ('became' → 'become', 'got' → 'get', 'saw' → 'see', 'left' → 'leave', 'worked' → 'work')।",
    "count": 6,
    "examples": [
      {
        "id": "rI2_5",
        "orderInRule": 1,
        "sourceSection": "rI2",
        "sourceNo": 5,
        "ref": "13 (c) Cumilla-2025",
        "shortAnswer": "Didn't",
        "questionText": "Many people of the flood affected area became homeless.",
        "answerText": "Didn't many people of the flood affected area become homeless?",
        "questionTokens": [
          {
            "t": "text",
            "v": "Many people of the flood affected area "
          },
          {
            "t": "mk",
            "w": "became",
            "pos": "V2",
            "ans": false
          },
          {
            "t": "text",
            "v": " homeless."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Didn't",
            "pos": "Didn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " many people of the flood affected area "
          },
          {
            "t": "mk",
            "w": "become",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " homeless?"
          }
        ],
        "questionBn": "বন্যা কবলিত এলাকার বহু মানুষ গৃহহীন হয়ে পড়েছে।",
        "answerBn": "বন্যা কবলিত এলাকার বহু মানুষ কি গৃহহীন হয়ে পড়েনি? =করেনি",
        "pdfAlts": [],
        "explanationBn": "Past verb 'became' থাকায় শুরুতে 'Didn't' এনে base form 'become' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_15",
        "orderInRule": 2,
        "sourceSection": "rI2",
        "sourceNo": 15,
        "ref": "30 (f) Cumilla-2023",
        "shortAnswer": "Didn't",
        "questionText": "We got our independence for their sacrifice.",
        "answerText": "Didn't we get our independence for their sacrifice?",
        "questionTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "got",
            "pos": "V2",
            "ans": false
          },
          {
            "t": "text",
            "v": " our independence for their sacrifice."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Didn't",
            "pos": "Didn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " we "
          },
          {
            "t": "mk",
            "w": "get",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " our independence for their sacrifice?"
          }
        ],
        "questionBn": "তাদের আত্মত্যাগের বিনিময়ে আমরা পেয়েছি স্বাধীনতা।",
        "answerBn": "তাদের আত্মত্যাগের বিনিময়ে কি আমরা স্বাধীনতা পাইনি? =করেনি",
        "pdfAlts": [],
        "explanationBn": "Past verb 'got' থাকায় 'Didn't' এনে base form 'get' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_17",
        "orderInRule": 3,
        "sourceSection": "rI2",
        "sourceNo": 17,
        "ref": "32 (e) Sylhet-2023",
        "shortAnswer": "Didn't",
        "questionText": "I saw him going to market.",
        "answerText": "Didn't I see him going to market?",
        "questionTokens": [
          {
            "t": "text",
            "v": "I "
          },
          {
            "t": "mk",
            "w": "saw",
            "pos": "V2",
            "ans": false
          },
          {
            "t": "text",
            "v": " him going to market."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Didn't",
            "pos": "Didn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " I "
          },
          {
            "t": "mk",
            "w": "see",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " him going to market?"
          }
        ],
        "questionBn": "তাকে বাজারে যেতে দেখেছি।",
        "answerBn": "আমি কি তাকে বাজারে যেতে দেখিনি? =করেনি",
        "pdfAlts": [],
        "explanationBn": "Past verb 'saw' থাকায় 'Didn't' এনে base form 'see' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_18",
        "orderInRule": 4,
        "sourceSection": "rI2",
        "sourceNo": 18,
        "ref": "34 (b) Dinajpur-2023",
        "shortAnswer": "Didn't",
        "questionText": "He accepted the invitation.",
        "answerText": "Didn't he accept the invitation?",
        "questionTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "accepted",
            "pos": "V2",
            "ans": false
          },
          {
            "t": "text",
            "v": " the invitation."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Didn't",
            "pos": "Didn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " he "
          },
          {
            "t": "mk",
            "w": "accept",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " the invitation?"
          }
        ],
        "questionBn": "তিনি আমন্ত্রণ গ্রহণ করেন।",
        "answerBn": "তিনি কি আমন্ত্রণ গ্রহণ করেননি? =করেনি",
        "pdfAlts": [],
        "explanationBn": "Past verb 'accepted' থাকায় 'Didn't' এনে base form 'accept' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_19",
        "orderInRule": 5,
        "sourceSection": "rI2",
        "sourceNo": 19,
        "ref": "35 (i) Mymensingh-2023",
        "shortAnswer": "Didn't",
        "questionText": "He left the house.",
        "answerText": "Didn't he leave the house?",
        "questionTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "left",
            "pos": "V2",
            "ans": false
          },
          {
            "t": "text",
            "v": " the house."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Didn't",
            "pos": "Didn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " he "
          },
          {
            "t": "mk",
            "w": "leave",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " the house?"
          }
        ],
        "questionBn": "সে ঘর ছেড়ে চলে গেল।",
        "answerBn": "সে কি বাড়ি থেকে বের হয় নি? =করেনি",
        "pdfAlts": [],
        "explanationBn": "Past verb 'left' থাকায় 'Didn't' এনে base form 'leave' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI2_21",
        "orderInRule": 6,
        "sourceSection": "rI2",
        "sourceNo": 21,
        "ref": "40 (b) Sylhet-2016",
        "shortAnswer": "Didn't",
        "questionText": "He lived with his family and worked on a farm.",
        "answerText": "Didn't he live with his family and work on a farm?",
        "questionTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "lived",
            "pos": "V2",
            "ans": false
          },
          {
            "t": "text",
            "v": " with his family and "
          },
          {
            "t": "mk",
            "w": "worked",
            "pos": "V2",
            "ans": false
          },
          {
            "t": "text",
            "v": " on a farm."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Didn't",
            "pos": "Didn't",
            "ans": true
          },
          {
            "t": "text",
            "v": " he "
          },
          {
            "t": "mk",
            "w": "live",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " with his family and "
          },
          {
            "t": "mk",
            "w": "work",
            "pos": "V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " on a farm?"
          }
        ],
        "questionBn": "তিনি তার পরিবারের সাথে থাকতেন এবং একটি খামারে কাজ করতেন।",
        "answerBn": "সে কি তার পরিবার নিয়ে খামারে কাজ করত না? =করেনি",
        "pdfAlts": [],
        "explanationBn": "Past tense-এর দুটি verb 'lived' ও 'worked' থাকায় 'Didn't' এনে দুটিকেই base form ('live', 'work') করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "I6",
    "code": "I-06",
    "targetType": "interrogative",
    "directionLabel": "Assertive → Interrogative",
    "title": "Everybody / Everyone + V(s/es) → Who doesn't + V1 …?",
    "pdfSection": "Assertive to Interrogative",
    "pdfRule": "Rule 6",
    "pdfPage": "বইয়ের Rule 21",
    "formula": "Everybody/Everyone + V(s/es) … → Who doesn't + V1 …?",
    "summaryBn": "বাক্যের শুরুতে 'Everybody' বা 'Everyone' থাকলে সেটির পরিবর্তে 'Who doesn't' বসিয়ে মূল verb-এর base form (V1) লিখতে হয়।",
    "whyChangedBn": "'কে না … করে?'—এভাবে প্রশ্নবোধক রূপে সবার সম্মতি বোঝাতে 'Everybody/Everyone' বদলে 'Who doesn't' বসানো হয়েছে।",
    "trapNoteBn": "'doesn't' আসার পর verb-এর শেষে থাকা 's/es' অবশ্যই তুলে দেবে।",
    "count": 8,
    "examples": [
      {
        "id": "rI3_1",
        "orderInRule": 1,
        "sourceSection": "rI3",
        "sourceNo": 1,
        "ref": "12 (a) Jashore-2025",
        "shortAnswer": "Who doesn't",
        "questionText": "Everybody wants to make a good result in the examination.",
        "answerText": "Who doesn't want to make a good result in the examination?",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everybody wants",
            "pos": "Everybody + V+s",
            "ans": false
          },
          {
            "t": "text",
            "v": " to make a good result in the examination."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Who doesn't want",
            "pos": "Who doesn't + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " to make a good result in the examination?"
          }
        ],
        "questionBn": "সবাই পরীক্ষায় ভালো ফল করতে চায়।",
        "answerBn": "পরীক্ষায় ভালো ফল করতে কে না চায়?",
        "pdfAlts": [],
        "explanationBn": "'Everybody' বদলে 'Who doesn't' বসিয়ে 'wants' থেকে 's' তুলে 'want' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI3_2",
        "orderInRule": 2,
        "sourceSection": "rI3",
        "sourceNo": 2,
        "ref": "16 (e) Barishal-2025",
        "shortAnswer": "Who doesn't",
        "questionText": "Everybody knows this.",
        "answerText": "Who doesn't know this?",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everybody knows",
            "pos": "Everybody + V+s",
            "ans": false
          },
          {
            "t": "text",
            "v": " this."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Who doesn't know",
            "pos": "Who doesn't + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " this?"
          }
        ],
        "questionBn": "এটা সবাই জানে।",
        "answerBn": "এটা কে না জানে?",
        "pdfAlts": [],
        "explanationBn": "'Everybody' বদলে 'Who doesn't' বসিয়ে 'knows' বদলে 'know' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI3_3",
        "orderInRule": 3,
        "sourceSection": "rI3",
        "sourceNo": 3,
        "ref": "17 (f) Dinajpur-2025",
        "shortAnswer": "Who doesn't",
        "questionText": "Everybody knows this truth.",
        "answerText": "Who doesn't know this truth?",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everybody knows",
            "pos": "Everybody + V+s",
            "ans": false
          },
          {
            "t": "text",
            "v": " this truth."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Who doesn't know",
            "pos": "Who doesn't + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " this truth?"
          }
        ],
        "questionBn": "এই সত্যটা সবাই জানে।",
        "answerBn": "এই সত্য কে না জানে?",
        "pdfAlts": [],
        "explanationBn": "'Everybody' বদলে 'Who doesn't' বসিয়ে 'know this truth?' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI3_5",
        "orderInRule": 4,
        "sourceSection": "rI3",
        "sourceNo": 5,
        "ref": "19 (f) Dhaka-2024",
        "shortAnswer": "Who doesn't",
        "questionText": "Everybody likes a moonlit night.",
        "answerText": "Who doesn't like a moonlit night?",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everybody likes",
            "pos": "Everybody + V+s",
            "ans": false
          },
          {
            "t": "text",
            "v": " a moonlit night."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Who doesn't like",
            "pos": "Who doesn't + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " a moonlit night?"
          }
        ],
        "questionBn": "চাঁদনী রাত সবাই পছন্দ করে।",
        "answerBn": "চাঁদনী রাত কার না ভালো লাগে? =কে না",
        "pdfAlts": [],
        "explanationBn": "'Everybody' বদলে 'Who doesn't' এনে 'likes' বদলে 'like' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI3_6",
        "orderInRule": 5,
        "sourceSection": "rI3",
        "sourceNo": 6,
        "ref": "24 (e) Barishal-2024",
        "shortAnswer": "Who doesn't",
        "questionText": "Everybody knows this.",
        "answerText": "Who doesn't know this?",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everybody knows",
            "pos": "Everybody + V+s",
            "ans": false
          },
          {
            "t": "text",
            "v": " this."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Who doesn't know",
            "pos": "Who doesn't + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " this?"
          }
        ],
        "questionBn": "এটা সবাই জানে।",
        "answerBn": "এটা কে না জানে?",
        "pdfAlts": [],
        "explanationBn": "এই বোর্ড প্রশ্নেও 'Everybody knows' বদলে 'Who doesn't know' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI3_9",
        "orderInRule": 6,
        "sourceSection": "rI3",
        "sourceNo": 9,
        "ref": "33 (e) Barishal-2023",
        "shortAnswer": "Who doesn't",
        "questionText": "Everyone knows it as our national fruit.",
        "answerText": "Who doesn't know it as our national fruit?",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everyone knows",
            "pos": "Everyone + V+s",
            "ans": false
          },
          {
            "t": "text",
            "v": " it as our national fruit."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Who doesn't know",
            "pos": "Who doesn't + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " it as our national fruit?"
          }
        ],
        "questionBn": "এটাকে আমাদের জাতীয় ফল হিসেবে সবাই চেনে।",
        "answerBn": "আমাদের জাতীয় ফল কে না জানে?",
        "pdfAlts": [],
        "explanationBn": "'Everyone' বদলে 'Who doesn't' এনে 'knows' বদলে 'know' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI3_10",
        "orderInRule": 7,
        "sourceSection": "rI3",
        "sourceNo": 10,
        "ref": "35 (c) Mymensingh-2023",
        "shortAnswer": "Who doesn't",
        "questionText": "Everybody loves flower.",
        "answerText": "Who doesn't love flower?",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everybody loves",
            "pos": "Everybody + V+s",
            "ans": false
          },
          {
            "t": "text",
            "v": " flower."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Who doesn't love",
            "pos": "Who doesn't + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " flower?"
          }
        ],
        "questionBn": "ফুল সবাই ভালোবাসে।",
        "answerBn": "ফুল কে না ভালোবাসে?",
        "pdfAlts": [],
        "explanationBn": "'Everybody' বদলে 'Who doesn't' এনে 'loves' বদলে 'love' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI3_11",
        "orderInRule": 8,
        "sourceSection": "rI3",
        "sourceNo": 11,
        "ref": "39 (b) Chattogram-2016",
        "shortAnswer": "Who doesn't",
        "questionText": "Everybody wants success.",
        "answerText": "Who doesn't want success?",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everybody wants",
            "pos": "Everybody + V+s",
            "ans": false
          },
          {
            "t": "text",
            "v": " success."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Who doesn't want",
            "pos": "Who doesn't + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " success?"
          }
        ],
        "questionBn": "সবাই সফলতা চায়।",
        "answerBn": "সফলতা কে না চায়?",
        "pdfAlts": [],
        "explanationBn": "'Everybody' বদলে 'Who doesn't' এনে 'wants' বদলে 'want' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "I7",
    "code": "I-07",
    "targetType": "interrogative",
    "directionLabel": "Assertive → Interrogative",
    "title": "Nobody + Verb → Who + Verb …?",
    "pdfSection": "Assertive to Interrogative",
    "pdfRule": "Rule 7",
    "pdfPage": "বইয়ের Rule 22",
    "formula": "Nobody + V … → Who + V …?",
    "summaryBn": "বাক্যের শুরুতে 'Nobody' থাকলে শুধু 'Nobody' তুলে দিয়ে 'Who' বসিয়ে বাকি অংশ অপরিবর্তিত রাখতে হয়।",
    "whyChangedBn": "'Nobody' নিজেই না-বোধক; তাই হ্যাঁ-বোধক 'Who' দিয়ে প্রশ্ন করলেই ('কে তাকে সম্মান করে?' = কেউ না) অর্থ ঠিক থাকে।",
    "trapNoteBn": "এখানে আবার 'doesn't' বসালে অর্থ সম্পূর্ণ উল্টে যাবে!",
    "count": 2,
    "examples": [
      {
        "id": "rI3_7",
        "orderInRule": 1,
        "sourceSection": "rI3",
        "sourceNo": 7,
        "ref": "26 (d) Mymensingh-2024",
        "shortAnswer": "Who",
        "questionText": "Nobody respects him.",
        "answerText": "Who respects him?",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Nobody",
            "pos": "Nobody",
            "ans": false
          },
          {
            "t": "text",
            "v": " respects him."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Who",
            "pos": "Who",
            "ans": true
          },
          {
            "t": "text",
            "v": " respects him?"
          }
        ],
        "questionBn": "তাকে কেউ সম্মান করে না।",
        "answerBn": "কে তাকে সম্মান করে?",
        "pdfAlts": [],
        "explanationBn": "'Nobody' নিজেই না-বোধক; তাই Rule 7 অনুযায়ী শুধু 'Nobody' বদলে 'Who' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rI3_8",
        "orderInRule": 2,
        "sourceSection": "rI3",
        "sourceNo": 8,
        "ref": "33 (c) Barishal-2023",
        "shortAnswer": "Who likes",
        "questionText": "Nobody likes a liar.",
        "answerText": "Who likes a liar?",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Nobody",
            "pos": "Nobody",
            "ans": false
          },
          {
            "t": "text",
            "v": " likes a liar."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Who",
            "pos": "Who",
            "ans": true
          },
          {
            "t": "text",
            "v": " likes a liar?"
          }
        ],
        "questionBn": "মিথ্যাবাদীকে কেউ পছন্দ করে না।",
        "answerBn": "কে মিথ্যাবাদী পছন্দ করে?",
        "pdfAlts": [],
        "explanationBn": "'Nobody' তুলে দিয়ে সরাসরি 'Who likes a liar?' প্রশ্নবোধক করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "I8",
    "code": "I-08",
    "targetType": "interrogative",
    "directionLabel": "Assertive → Interrogative",
    "title": "Only + ব্যক্তি → Who but …?",
    "pdfSection": "Assertive to Interrogative",
    "pdfRule": "Rule 8",
    "pdfPage": "বইয়ের Rule 22",
    "formula": "Only + person + clause → Who but + person + clause?",
    "summaryBn": "বাক্যের শুরুতে 'Only' ও ব্যক্তিবাচক subject থাকলে 'Only' বদলে 'Who but' বসিয়ে শেষে (?) চিহ্ন দিতে হয়।",
    "whyChangedBn": "'কেবল বোকারাই পারে → বোকারা ছাড়া আর কে পারে?'—একই অর্থ ধরে রেখে প্রশ্ন করতে 'Who but' ব্যবহার করা হয়েছে।",
    "trapNoteBn": "'Who but'-এর পর subject অপরিবর্তিত থাকবে এবং শেষে প্রশ্নবোধক চিহ্ন বসবে।",
    "count": 1,
    "examples": [
      {
        "id": "rI3_4",
        "orderInRule": 1,
        "sourceSection": "rI3",
        "sourceNo": 4,
        "ref": "17 (h) Dinajpur-2025",
        "shortAnswer": "Who but",
        "questionText": "Only the foolish can disobey the true importance of English.",
        "answerText": "Who but the foolish can disobey the true importance of English?",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Only",
            "pos": "Only",
            "ans": false
          },
          {
            "t": "text",
            "v": " the foolish can disobey the true importance of English."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Who but",
            "pos": "Who but",
            "ans": true
          },
          {
            "t": "text",
            "v": " the foolish can disobey the true importance of English?"
          }
        ],
        "questionBn": "শুধুমাত্র মূর্খরাই ইংরেজির প্রকৃত গুরুত্ব অমান্য করতে পারে।",
        "answerBn": "মূর্খ ছাড়া আর কে ইংরাজের প্রকৃত গুরুত্ব অমান্য করতে পারে? =কে কিন্তু",
        "pdfAlts": [
          {
            "text": "Who can disobey the true importance of English other than the foolish?",
            "note": ""
          }
        ],
        "explanationBn": "শুরুতে ব্যক্তিবাচক 'Only' থাকায় Rule 8 অনুসারে 'Only' বদলে 'Who but' বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "R1",
    "code": "R-01",
    "targetType": "assertive",
    "directionLabel": "Interrogative → Assertive",
    "title": "না-বোধক প্রশ্ন (Aux + n't) → হ্যাঁ-বোধক Assertive",
    "pdfSection": "Interrogative to Assertive",
    "pdfRule": "Rule 1",
    "pdfPage": "বইয়ের Rule 17",
    "formula": "Aux/Don't/Doesn't/Haven't/Isn't + sub + …? → Sub + aux/V … .",
    "summaryBn": "প্রশ্নটি না-বোধক হলে 'n't' তুলে দিয়ে হ্যাঁ-বোধক Assertive বাক্যে রূপান্তর করতে হয় এবং শেষে ফুলস্টপ (.) বসাতে হয়।",
    "whyChangedBn": "Rhetorical না-বোধক প্রশ্নগুলোর আসল অর্থ হলো হ্যাঁ-বোধক জোরালো বিবৃতি; তাই 'not' বাদ দিয়ে স্বাভাবিক Subject + Verb ক্রমে আনা হয়েছে।",
    "trapNoteBn": "'Doesn't' তুলে দিলে third person singular subject-এ verb-এ আবার s/es যোগ করতে হবে ('borrow' → 'borrows')।",
    "count": 12,
    "examples": [
      {
        "id": "rR_1",
        "orderInRule": 1,
        "sourceSection": "rR",
        "sourceNo": 1,
        "ref": "6 (i) Sylhet-2026",
        "shortAnswer": "want",
        "questionText": "Don't we want everyone to speak the truth?",
        "answerText": "We want everyone to speak the truth.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": false
          },
          {
            "t": "text",
            "v": " we want everyone to speak the truth?"
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "We want",
            "pos": "Affirmative",
            "ans": true
          },
          {
            "t": "text",
            "v": " everyone to speak the truth."
          }
        ],
        "questionBn": "আমরা কি চাই না সবাই সত্য কথা বলুক?",
        "answerBn": "আমরা চাই সবাই সত্য কথা বলুক।",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'Don't' তুলে দিয়ে হ্যাঁ-বোধক 'We want everyone to speak the truth.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_3",
        "orderInRule": 2,
        "sourceSection": "rR",
        "sourceNo": 3,
        "ref": "12 (f) Jashore-2025",
        "shortAnswer": "can",
        "questionText": "Can't girls work as much as boys?",
        "answerText": "Girls can work as much as boys.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Can't",
            "pos": "Can't",
            "ans": false
          },
          {
            "t": "text",
            "v": " girls work as much as boys?"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Girls "
          },
          {
            "t": "mk",
            "w": "can",
            "pos": "Affirmative",
            "ans": true
          },
          {
            "t": "text",
            "v": " work as much as boys."
          }
        ],
        "questionBn": "মেয়েরা কি ছেলেদের মতো কাজ করতে পারে না?",
        "answerBn": "মেয়েরা ছেলেদের মতো কাজ করতে পারে।",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'Can't' বদলে 'Girls can work as much as boys.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_4",
        "orderInRule": 3,
        "sourceSection": "rR",
        "sourceNo": 4,
        "ref": "13 (b) Cumilla-2025",
        "shortAnswer": "was",
        "questionText": "Wasn't it one of the most devastating floods in our country?",
        "answerText": "It was one of the most devastating floods in our country.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Wasn't",
            "pos": "Wasn't",
            "ans": false
          },
          {
            "t": "text",
            "v": " it one of the most devastating floods in our country?"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "was",
            "pos": "Affirmative",
            "ans": true
          },
          {
            "t": "text",
            "v": " one of the most devastating floods in our country."
          }
        ],
        "questionBn": "এটা কি আমাদের দেশের সবচেয়ে ভয়াবহ বন্যা ছিল না?",
        "answerBn": "এটি ছিল আমাদের দেশের সবচেয়ে ভয়াবহ বন্যার একটি।",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'Wasn't' বদলে 'It was one of the most devastating floods...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_5",
        "orderInRule": 4,
        "sourceSection": "rR",
        "sourceNo": 5,
        "ref": "14 (g) Chattogram-2025",
        "shortAnswer": "should",
        "questionText": "Shouldn't a man learn to live in peace?",
        "answerText": "A man should learn to live in peace.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Shouldn't",
            "pos": "Shouldn't",
            "ans": false
          },
          {
            "t": "text",
            "v": " a man learn to live in peace?"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "A man "
          },
          {
            "t": "mk",
            "w": "should",
            "pos": "Affirmative",
            "ans": true
          },
          {
            "t": "text",
            "v": " learn to live in peace."
          }
        ],
        "questionBn": "একজন মানুষের কি শান্তিতে থাকতে শেখা উচিত নয়?",
        "answerBn": "একজন মানুষকে শান্তিতে থাকতে শিখতে হবে। =উচিত",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'Shouldn't' বদলে 'A man should learn to live in peace.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_7",
        "orderInRule": 5,
        "sourceSection": "rR",
        "sourceNo": 7,
        "ref": "19 (h) Dhaka-2024",
        "shortAnswer": "borrows",
        "questionText": "Doesn't the moon borrow light from the sun?",
        "answerText": "The moon borrows light from the sun.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Doesn't",
            "pos": "Doesn't",
            "ans": false
          },
          {
            "t": "text",
            "v": " the moon borrow light from the sun?"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The moon "
          },
          {
            "t": "mk",
            "w": "borrows",
            "pos": "V+s",
            "ans": true
          },
          {
            "t": "text",
            "v": " light from the sun."
          }
        ],
        "questionBn": "চাঁদ কি সূর্য থেকে আলো ধার করে না?",
        "answerBn": "চাঁদ সূর্য থেকে আলো ধার করে।",
        "pdfAlts": [],
        "explanationBn": "'Doesn't' তুলে দিয়ে singular subject 'The moon'-এর সাথে verb-এ 's' যোগ করে 'borrows' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_10",
        "orderInRule": 6,
        "sourceSection": "rR",
        "sourceNo": 10,
        "ref": "25 (h) Dinajpur-2024",
        "shortAnswer": "can",
        "questionText": "Can't a man enjoy a train journey?",
        "answerText": "A man can enjoy a train journey.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Can't",
            "pos": "Can't",
            "ans": false
          },
          {
            "t": "text",
            "v": " a man enjoy a train journey?"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "A man "
          },
          {
            "t": "mk",
            "w": "can",
            "pos": "Affirmative",
            "ans": true
          },
          {
            "t": "text",
            "v": " enjoy a train journey."
          }
        ],
        "questionBn": "একজন মানুষ কি ট্রেন যাত্রা উপভোগ করতে পারে না?",
        "answerBn": "একজন মানুষ ট্রেন ভ্রমণ উপভোগ করতে পারে।",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'Can't' বাদ দিয়ে 'A man can enjoy a train journey.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_14",
        "orderInRule": 7,
        "sourceSection": "rR",
        "sourceNo": 14,
        "ref": "36 (b) Dhaka-2016",
        "shortAnswer": "introduce",
        "questionText": "Don't books introduce us to the realm of knowledge?",
        "answerText": "Books introduce us to the realm of knowledge.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": false
          },
          {
            "t": "text",
            "v": " books introduce us to the realm of knowledge?"
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Books introduce",
            "pos": "Affirmative",
            "ans": true
          },
          {
            "t": "text",
            "v": " us to the realm of knowledge."
          }
        ],
        "questionBn": "বই কি আমাদের জ্ঞানের জগতের সাথে পরিচয় করিয়ে দেয় না?",
        "answerBn": "বই আমাদের জ্ঞানের জগতের সাথে পরিচয় করিয়ে দেয়।",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'Don't' তুলে 'Books introduce us to the realm of knowledge.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_17",
        "orderInRule": 8,
        "sourceSection": "rR",
        "sourceNo": 17,
        "ref": "38 (j) Cumilla-2016",
        "shortAnswer": "respect",
        "questionText": "Don't the students respect him very much?",
        "answerText": "The students respect him very much.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": false
          },
          {
            "t": "text",
            "v": " the students respect him very much?"
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "The students respect",
            "pos": "Affirmative",
            "ans": true
          },
          {
            "t": "text",
            "v": " him very much."
          }
        ],
        "questionBn": "ছাত্ররা কি তাকে খুব সম্মান করে না?",
        "answerBn": "ছাত্ররা তাকে খুব সম্মান করে।",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'Don't' বাদ দিয়ে 'The students respect him very much.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_20",
        "orderInRule": 9,
        "sourceSection": "rR",
        "sourceNo": 20,
        "ref": "42 (a) Dinajpur-2016",
        "shortAnswer": "have heard",
        "questionText": "Haven't you heard the name of William Wordsworth?",
        "answerText": "You have heard the name of William Wordsworth.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Haven't",
            "pos": "Haven't",
            "ans": false
          },
          {
            "t": "text",
            "v": " you heard the name of William Wordsworth?"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "You "
          },
          {
            "t": "mk",
            "w": "have",
            "pos": "Affirmative",
            "ans": true
          },
          {
            "t": "text",
            "v": " heard the name of William Wordsworth."
          }
        ],
        "questionBn": "উইলিয়াম ওয়ার্ডসওয়ার্থের নাম শোনেননি?",
        "answerBn": "আপনি উইলিয়াম ওয়ার্ডসওয়ার্থের নাম শুনেছেন। =শুনেছি",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'Haven't' বদলে 'You have heard the name of William Wordsworth.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_21",
        "orderInRule": 10,
        "sourceSection": "rR",
        "sourceNo": 21,
        "ref": "43 (j) Dhaka-2015",
        "shortAnswer": "is",
        "questionText": "Isn't it more useful than many things?",
        "answerText": "It is more useful than many things.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": false
          },
          {
            "t": "text",
            "v": " it more useful than many things?"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "Affirmative",
            "ans": true
          },
          {
            "t": "text",
            "v": " more useful than many things."
          }
        ],
        "questionBn": "এটা কি অনেক কিছুর চেয়ে বেশি উপকারী নয়?",
        "answerBn": "এটা অনেক কিছুর চেয়ে বেশি উপকারী। =হয়",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'Isn't' বদলে 'It is more useful than many things.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_22",
        "orderInRule": 11,
        "sourceSection": "rR",
        "sourceNo": 22,
        "ref": "44 (b) Rajshahi-2015",
        "shortAnswer": "is",
        "questionText": "Isn't it the symbol of love and beauty?",
        "answerText": "It is the symbol of love and beauty.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Isn't",
            "pos": "Isn't",
            "ans": false
          },
          {
            "t": "text",
            "v": " it the symbol of love and beauty?"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "is",
            "pos": "Affirmative",
            "ans": true
          },
          {
            "t": "text",
            "v": " the symbol of love and beauty."
          }
        ],
        "questionBn": "এটা কি প্রেম ও সৌন্দর্যের প্রতীক নয়?",
        "answerBn": "এটি প্রেম এবং সৌন্দর্যের প্রতীক। =হয়",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'Isn't' বদলে 'It is the symbol of love and beauty.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_23",
        "orderInRule": 12,
        "sourceSection": "rR",
        "sourceNo": 23,
        "ref": "44 (d) Rajshahi-2015",
        "shortAnswer": "present",
        "questionText": "Don't we present flower to our nearest and dearest persons?",
        "answerText": "We present flower to our nearest and dearest persons.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Don't",
            "pos": "Don't",
            "ans": false
          },
          {
            "t": "text",
            "v": " we present flower to our nearest and dearest persons?"
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "We present",
            "pos": "Affirmative",
            "ans": true
          },
          {
            "t": "text",
            "v": " flower to our nearest and dearest persons."
          }
        ],
        "questionBn": "আমরা কি আমাদের নিকটতম এবং প্রিয় ব্যক্তিদের ফুল উপহার দিই না?",
        "answerBn": "আমরা আমাদের নিকটতম এবং প্রিয় ব্যক্তিদের ফুল উপহার দিই। =বর্তমান",
        "pdfAlts": [],
        "explanationBn": "না-বোধক 'Don't' তুলে দিয়ে 'We present flower to our nearest and dearest persons.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "R2",
    "code": "R-02",
    "targetType": "assertive",
    "directionLabel": "Interrogative → Assertive",
    "title": "হ্যাঁ-বোধক প্রশ্ন (Does / Are / Did) → না-বোধক Assertive",
    "pdfSection": "Interrogative to Assertive",
    "pdfRule": "Rule 2",
    "pdfPage": "বইয়ের Rule 17",
    "formula": "Does/Did + sub + V1 …? → Sub + does/did not + V1 … . | Are there any …? → There are no … .",
    "summaryBn": "প্রশ্নটি হ্যাঁ-বোধক হলে উত্তর হবে না-বোধক Assertive ('does not', 'did not', বা 'There are no')।",
    "whyChangedBn": "'বৃষ্টিহীন শীত কি ভালো ফসল আনে?'—এর প্রকৃত অর্থ হলো 'আনে না'। তাই Assertive করতে না-বোধক রূপ বসানো হয়েছে।",
    "trapNoteBn": "'Are there any' প্রশ্নে 'any' বাদ দিয়ে 'There are no' করলেই শুদ্ধ না-বোধক বিবৃতি তৈরি হয়।",
    "count": 3,
    "examples": [
      {
        "id": "rR_8",
        "orderInRule": 1,
        "sourceSection": "rR",
        "sourceNo": 8,
        "ref": "20 (i) Rajshahi-2024",
        "shortAnswer": "does not bring",
        "questionText": "Does rainless winter bring good harvest?",
        "answerText": "Rainless winter does not bring good harvest.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Does",
            "pos": "Does (Aff)",
            "ans": false
          },
          {
            "t": "text",
            "v": " rainless winter bring good harvest?"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Rainless winter "
          },
          {
            "t": "mk",
            "w": "does not bring",
            "pos": "does not + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " good harvest."
          }
        ],
        "questionBn": "বৃষ্টিহীন শীত কি ভাল ফসল নিয়ে আসে?",
        "answerBn": "বৃষ্টিহীন শীত ভালো ফসল বয়ে আনে না। =নিয়ে আসে না",
        "pdfAlts": [],
        "explanationBn": "হ্যাঁ-বোধক 'Does' প্রশ্নটির অর্থ না-বোধক; তাই 'Rainless winter does not bring good harvest.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_15",
        "orderInRule": 2,
        "sourceSection": "rR",
        "sourceNo": 15,
        "ref": "36 (j) Dhaka-2016",
        "shortAnswer": "no",
        "questionText": "Are there any friends as great as a good book?",
        "answerText": "There are no friends as great as a good book.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Are there any",
            "pos": "Are there any",
            "ans": false
          },
          {
            "t": "text",
            "v": " friends as great as a good book?"
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "There are no",
            "pos": "There are no",
            "ans": true
          },
          {
            "t": "text",
            "v": " friends as great as a good book."
          }
        ],
        "questionBn": "একটি ভাল বই হিসাবে মহান কোন বন্ধু আছে?",
        "answerBn": "ভালো বইয়ের মতো মহান বন্ধু আর নেই। =না",
        "pdfAlts": [
          {
            "text": "No other friend is as great as a good book.",
            "note": ""
          }
        ],
        "explanationBn": "হ্যাঁ-বোধক 'Are there any' বদলে 'There are no friends as great as a good book.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_16",
        "orderInRule": 3,
        "sourceSection": "rR",
        "sourceNo": 16,
        "ref": "37 (f) Rajshahi-2016",
        "shortAnswer": "did not find any",
        "questionText": "Did he find any way?",
        "answerText": "He did not find any way.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Did",
            "pos": "Did (Aff)",
            "ans": false
          },
          {
            "t": "text",
            "v": " he find any way?"
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "did not find",
            "pos": "did not + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " any way."
          }
        ],
        "questionBn": "সে কি কোনো উপায় খুঁজে পেয়েছে?",
        "answerBn": "কোনো উপায় খুঁজে পাননি তিনি।",
        "pdfAlts": [],
        "explanationBn": "হ্যাঁ-বোধক 'Did' প্রশ্নটির অর্থ না-বোধক; তাই 'He did not find any way.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "R3",
    "code": "R-03",
    "targetType": "assertive",
    "directionLabel": "Interrogative → Assertive",
    "title": "Who doesn't / didn't → Everyone / Everybody + Verb",
    "pdfSection": "Interrogative to Assertive",
    "pdfRule": "Rule 3",
    "pdfPage": "বইয়ের Rule 21",
    "formula": "Who doesn't + V1 …? → Everyone/Everybody + V(s/es) … . | Who didn't + V1 …? → Everybody + V2 … .",
    "summaryBn": "'Who doesn't' থাকলে 'Everyone/Everybody' বসিয়ে verb-এ s/es যোগ করতে হয়; আর 'Who didn't' থাকলে verb-এর past রূপ (V2) বসাতে হয়।",
    "whyChangedBn": "'কে না … করে?' এর প্রকৃত অর্থ হলো 'সবাই … করে'। তাই প্রশ্ন ভেঙে 'Everyone/Everybody' দিয়ে হ্যাঁ-বোধক বিবৃতি করা হয়েছে।",
    "trapNoteBn": "'Everyone/Everybody' singular subject হওয়ায় present tense-এ অবশ্যই verb-এ s/es বসবে।",
    "count": 5,
    "examples": [
      {
        "id": "rR_2",
        "orderInRule": 1,
        "sourceSection": "rR",
        "sourceNo": 2,
        "ref": "11 (a) Rajshahi-2025; Chattogram-2017; Sylhet-2024",
        "shortAnswer": "Everyone wants",
        "questionText": "Who does not want to succeed in life?",
        "answerText": "Everyone wants to succeed in life.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Who does not",
            "pos": "Who does not",
            "ans": false
          },
          {
            "t": "text",
            "v": " want to succeed in life?"
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Everyone wants",
            "pos": "Everyone + V+s",
            "ans": true
          },
          {
            "t": "text",
            "v": " to succeed in life."
          }
        ],
        "questionBn": "জীবনে সফল হতে কে না চায়?",
        "answerBn": "সবাই জীবনে সফল হতে চায়।",
        "pdfAlts": [
          {
            "text": "Everybody wants to succeed in life.",
            "note": ""
          }
        ],
        "explanationBn": "'Who does not' বদলে 'Everyone' এবং 'want' বদলে 'wants' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_6",
        "orderInRule": 2,
        "sourceSection": "rR",
        "sourceNo": 6,
        "ref": "18 (j) Mymensingh-2025",
        "shortAnswer": "Everybody believes",
        "questionText": "Who does not believe this truth?",
        "answerText": "Everybody believes this truth.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Who does not",
            "pos": "Who does not",
            "ans": false
          },
          {
            "t": "text",
            "v": " believe this truth?"
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Everybody believes",
            "pos": "Everybody + V+s",
            "ans": true
          },
          {
            "t": "text",
            "v": " this truth."
          }
        ],
        "questionBn": "এই সত্য কে না বিশ্বাস করে?",
        "answerBn": "এই সত্যকে সবাই বিশ্বাস করে।",
        "pdfAlts": [
          {
            "text": "Everyone believes this truth.",
            "note": ""
          }
        ],
        "explanationBn": "'Who does not' বদলে 'Everybody' এবং 'believe' বদলে 'believes' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_11",
        "orderInRule": 3,
        "sourceSection": "rR",
        "sourceNo": 11,
        "ref": "27 (d) Dhaka-2023",
        "shortAnswer": "Everyone likes",
        "questionText": "Who doesn't like the moon?",
        "answerText": "Everyone likes the moon.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Who doesn't",
            "pos": "Who doesn't",
            "ans": false
          },
          {
            "t": "text",
            "v": " like the moon?"
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Everyone likes",
            "pos": "Everyone + V+s",
            "ans": true
          },
          {
            "t": "text",
            "v": " the moon."
          }
        ],
        "questionBn": "চাঁদ কে না পছন্দ করে?",
        "answerBn": "সবাই চাঁদ পছন্দ করে।",
        "pdfAlts": [
          {
            "text": "Everybody likes the moon.",
            "note": ""
          }
        ],
        "explanationBn": "'Who doesn't' বদলে 'Everyone' এবং 'like' বদলে 'likes' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_13",
        "orderInRule": 4,
        "sourceSection": "rR",
        "sourceNo": 13,
        "ref": "32 (c) Sylhet-2023",
        "shortAnswer": "Everybody joined",
        "questionText": "Who didn't join the party?",
        "answerText": "Everybody joined the party.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Who didn't",
            "pos": "Who didn't",
            "ans": false
          },
          {
            "t": "text",
            "v": " join the party?"
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Everybody joined",
            "pos": "Everybody + V2",
            "ans": true
          },
          {
            "t": "text",
            "v": " the party."
          }
        ],
        "questionBn": "কারা দলে যোগ দেননি?",
        "answerBn": "সবাই দলে যোগ দিল।",
        "pdfAlts": [
          {
            "text": "Everyone joined the party.",
            "note": ""
          }
        ],
        "explanationBn": "Past 'Who didn't join' বদলে 'Everybody joined' (V2) করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_19",
        "orderInRule": 5,
        "sourceSection": "rR",
        "sourceNo": 19,
        "ref": "41 (g) Barishal-2016",
        "shortAnswer": "Everyone knows",
        "questionText": "Who does not know the consequence of Tsunami?",
        "answerText": "Everyone knows the consequence of Tsunami.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Who does not",
            "pos": "Who does not",
            "ans": false
          },
          {
            "t": "text",
            "v": " know the consequence of Tsunami?"
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Everyone knows",
            "pos": "Everyone + V+s",
            "ans": true
          },
          {
            "t": "text",
            "v": " the consequence of Tsunami."
          }
        ],
        "questionBn": "সুনামির পরিণতি কে না জানে?",
        "answerBn": "সুনামির পরিণতি সবারই জানা। =সবাই জানে",
        "pdfAlts": [
          {
            "text": "Everybody knows the consequence of Tsunami.",
            "note": ""
          }
        ],
        "explanationBn": "'Who does not' বদলে 'Everyone' এবং 'know' বদলে 'knows' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "R4",
    "code": "R-04",
    "targetType": "assertive",
    "directionLabel": "Interrogative → Assertive",
    "title": "Is there anybody who does not …? → Everybody …",
    "pdfSection": "Interrogative to Assertive",
    "pdfRule": "Rule 4",
    "pdfPage": "বইয়ের Rule 21",
    "formula": "Is there anybody who does not + V1 …? → Everybody + V(s/es) … .",
    "summaryBn": "'Is there anybody who does not' পুরো অংশটি তুলে দিয়ে শুধু 'Everybody' বসিয়ে verb-এর সাথে s/es যোগ করতে হয়।",
    "whyChangedBn": "'এমন কেউ কি আছে যে চায় না?'—এর সরাসরি Assertive অর্থ হলো 'সবাই চায়'।",
    "trapNoteBn": "'want' বদলে 'wants' লিখতে ভুলবে না, কারণ 'Everybody' singular।",
    "count": 1,
    "examples": [
      {
        "id": "rR_18",
        "orderInRule": 1,
        "sourceSection": "rR",
        "sourceNo": 18,
        "ref": "39 (a) Chattogram-2016",
        "shortAnswer": "Everybody wants",
        "questionText": "Is there anybody who does not want to succeed in life?",
        "answerText": "Everybody wants to succeed in life.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Is there anybody who does not",
            "pos": "Is there anybody who…not",
            "ans": false
          },
          {
            "t": "text",
            "v": " want to succeed in life?"
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Everybody wants",
            "pos": "Everybody + V+s",
            "ans": true
          },
          {
            "t": "text",
            "v": " to succeed in life."
          }
        ],
        "questionBn": "এমন কেউ কি আছে যে জীবনে সফল হতে চায় না?",
        "answerBn": "সবাই জীবনে সফল হতে চায়।",
        "pdfAlts": [],
        "explanationBn": "'Is there anybody who does not' পুরোটা তুলে দিয়ে 'Everybody wants' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "R5",
    "code": "R-05",
    "targetType": "assertive",
    "directionLabel": "Interrogative → Assertive",
    "title": "Who + হ্যাঁ-বোধক Verb → None / Nobody + Verb",
    "pdfSection": "Interrogative to Assertive",
    "pdfRule": "Rule 5",
    "pdfPage": "বইয়ের Rule 22",
    "formula": "Who + verb …? → None/Nobody + verb … .",
    "summaryBn": "হ্যাঁ-বোধক 'Who' যুক্ত Rhetorical প্রশ্নকে Assertive করতে 'Who' বদলে 'None' বা 'Nobody' বসিয়ে শেষে ফুলস্টপ দিতে হয়।",
    "whyChangedBn": "'মিথ্যাবাদীকে কে ভালোবাসে?'—এর প্রকৃত অর্থ 'কেউই ভালোবাসে না'। তাই 'Who' বদলে 'Nobody/None' ব্যবহার করা হয়েছে।",
    "trapNoteBn": "বাকি verb ও অংশ অপরিবর্তিত থাকে।",
    "count": 2,
    "examples": [
      {
        "id": "rR_9",
        "orderInRule": 1,
        "sourceSection": "rR",
        "sourceNo": 9,
        "ref": "21 (j) Jashore-2024",
        "shortAnswer": "None",
        "questionText": "Who can live without water?",
        "answerText": "None can live without water.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Who",
            "pos": "Who (Aff)",
            "ans": false
          },
          {
            "t": "text",
            "v": " can live without water?"
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "None",
            "pos": "None",
            "ans": true
          },
          {
            "t": "text",
            "v": " can live without water."
          }
        ],
        "questionBn": "পানি ছাড়া কে বাঁচতে পারে?",
        "answerBn": "পানি ছাড়া কেউ বাঁচতে পারে না। =কোনোটিই নয়",
        "pdfAlts": [
          {
            "text": "Nobody can live without water.",
            "note": "PDF-এ: Nobody/None ('None' HTML-এ মিল আছে"
          }
        ],
        "explanationBn": "হ্যাঁ-বোধক 'Who can live' এর অর্থ 'কেউই পারে না'; তাই 'None can live without water.' (PDF বিকল্পে 'Nobody') করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rR_12",
        "orderInRule": 2,
        "sourceSection": "rR",
        "sourceNo": 12,
        "ref": "28 (a) Rajshahi-2023",
        "shortAnswer": "Nobody loves",
        "questionText": "Who loves a liar?",
        "answerText": "Nobody loves a liar.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Who",
            "pos": "Who (Aff)",
            "ans": false
          },
          {
            "t": "text",
            "v": " loves a liar?"
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Nobody",
            "pos": "Nobody",
            "ans": true
          },
          {
            "t": "text",
            "v": " loves a liar."
          }
        ],
        "questionBn": "মিথ্যাবাদী কে ভালোবাসে?",
        "answerBn": "মিথ্যাবাদীকে কেউ ভালোবাসে না।",
        "pdfAlts": [],
        "explanationBn": "হ্যাঁ-বোধক 'Who loves a liar?' বদলে 'Nobody loves a liar.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "N1",
    "code": "N-01",
    "targetType": "negative",
    "directionLabel": "Affirmative → Negative",
    "title": "Only / Alone (ব্যক্তি / আল্লাহ) → None but",
    "pdfSection": "Affirmative to Negative",
    "pdfRule": "Rule 1",
    "pdfPage": "বইয়ের Rule 1",
    "formula": "Only/Alone + person → None but + person",
    "summaryBn": "ব্যক্তি বা আল্লাহকে বোঝাতে 'Only' বা 'Alone' থাকলে (বা ভাবগত 'only' হলে) তার বদলে 'None but' বসাতে হয়।",
    "whyChangedBn": "একমাত্র ব্যক্তিকে বোঝানো হ্যাঁ-বোধক ভাবকে অর্থ অপরিবর্তিত রেখে না-বোধক করতে 'None but' ব্যবহার করা হয়েছে।",
    "trapNoteBn": "ব্যক্তি ছাড়া বস্তু বা ধারণা হলে 'None but' না হয়ে 'Nothing but' বসবে।",
    "count": 5,
    "examples": [
      {
        "id": "rN1_2",
        "orderInRule": 1,
        "sourceSection": "rN1",
        "sourceNo": 2,
        "ref": "11 (g) Rajshahi-2025; Chattogram-2017; Sylhet-2024",
        "shortAnswer": "None but",
        "questionText": "The light of prosperity can be seen by a hard-working person.",
        "answerText": "None but a hard-working person can see the light of prosperity.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The light of prosperity can be seen by "
          },
          {
            "t": "mk",
            "w": "a hard-working person",
            "pos": "ব্যক্তি (ভাবগত only)",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "None but a hard-working person",
            "pos": "None but",
            "ans": true
          },
          {
            "t": "text",
            "v": " can see the light of prosperity."
          }
        ],
        "questionBn": "পরিশ্রমী ব্যক্তির দ্বারা সমৃদ্ধির আলো দেখা যায়।",
        "answerBn": "একজন পরিশ্রমী মানুষ ছাড়া আর কেউ সমৃদ্ধির আলো দেখতে পারে না। =কোনোটিই নয় কিন্তু",
        "pdfAlts": [
          {
            "text": "The light of prosperity cannot be seen by a lazy person.",
            "note": ""
          }
        ],
        "explanationBn": "ভাবগতভাবে 'একমাত্র পরিশ্রমী ব্যক্তিই দেখতে পারে' বোঝায়; তাই Rule 1 অনুযায়ী active করে 'None but a hard-working person can see...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN1_3",
        "orderInRule": 2,
        "sourceSection": "rN1",
        "sourceNo": 3,
        "ref": "12 (i) Jashore-2025",
        "shortAnswer": "None but",
        "questionText": "The light of prosperity can be seen by a hard working person.",
        "answerText": "None but a hard working person can see the light of prosperity.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The light of prosperity can be seen by "
          },
          {
            "t": "mk",
            "w": "a hard working person",
            "pos": "ব্যক্তি (ভাবগত only)",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "None but a hard working person",
            "pos": "None but",
            "ans": true
          },
          {
            "t": "text",
            "v": " can see the light of prosperity."
          }
        ],
        "questionBn": "পরিশ্রমী ব্যক্তিই সমৃদ্ধির আলো দেখতে পায়।",
        "answerBn": "একজন পরিশ্রমী মানুষ ছাড়া আর কেউ সমৃদ্ধির আলো দেখতে পারে না। =কোনোটিই নয় কিন্তু",
        "pdfAlts": [
          {
            "text": "The light of prosperity cannot be seen by a lazy person.",
            "note": ""
          }
        ],
        "explanationBn": "এখানেও 'a hard working person' একমাত্র যোগ্য ব্যক্তি বোঝায় বলে শুরুতে 'None but a hard working person can see...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN1_4",
        "orderInRule": 3,
        "sourceSection": "rN1",
        "sourceNo": 4,
        "ref": "18 (c) Mymensingh-2025",
        "shortAnswer": "None but",
        "questionText": "Only the optimistic people are accepted by all.",
        "answerText": "None but the optimistic people are accepted by all.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Only",
            "pos": "Only (ব্যক্তি)",
            "ans": false
          },
          {
            "t": "text",
            "v": " the optimistic people are accepted by all."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "None but",
            "pos": "None but",
            "ans": true
          },
          {
            "t": "text",
            "v": " the optimistic people are accepted by all."
          }
        ],
        "questionBn": "শুধুমাত্র আশাবাদী মানুষই সবাই মেনে নেয়।",
        "answerBn": "আশাবাদী মানুষ ছাড়া আর কেউই সবাই মেনে নেয় না। =কোনোটিই নয় কিন্তু",
        "pdfAlts": [],
        "explanationBn": "'the optimistic people' ব্যক্তিবাচক হওয়ায় 'Only' বদলে 'None but' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN1_7",
        "orderInRule": 4,
        "sourceSection": "rN1",
        "sourceNo": 7,
        "ref": "31 (a) Chattogram-2023",
        "shortAnswer": "None but",
        "questionText": "Allah can alone save us from danger.",
        "answerText": "None but Allah can save us from danger.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Allah can "
          },
          {
            "t": "mk",
            "w": "alone",
            "pos": "alone (সৃষ্টিকর্তা)",
            "ans": false
          },
          {
            "t": "text",
            "v": " save us from danger."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "None but",
            "pos": "None but",
            "ans": true
          },
          {
            "t": "text",
            "v": " Allah can save us from danger."
          }
        ],
        "questionBn": "আল্লাহই পারেন আমাদের বিপদ থেকে রক্ষা করতে।",
        "answerBn": "আল্লাহ ছাড়া কেউ আমাদের বিপদ থেকে রক্ষা করতে পারে না। =কোনোটিই নয় কিন্তু",
        "pdfAlts": [],
        "explanationBn": "সৃষ্টিকর্তা 'Allah'-এর সাথে 'alone' থাকায় শুরুতে 'None but Allah can save...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN1_8",
        "orderInRule": 5,
        "sourceSection": "rN1",
        "sourceNo": 8,
        "ref": "31 (c) Chattogram-2023",
        "shortAnswer": "none but",
        "questionText": "A student copying in the exam only deceives himself.",
        "answerText": "A student copying in the exam deceives none but himself.",
        "questionTokens": [
          {
            "t": "text",
            "v": "A student copying in the exam "
          },
          {
            "t": "mk",
            "w": "only deceives himself",
            "pos": "only + verb + pron",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "A student copying in the exam "
          },
          {
            "t": "mk",
            "w": "deceives none but himself",
            "pos": "none but",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "একজন শিক্ষার্থী পরীক্ষায় নকল করে নিজেকে প্রতারিত করে।",
        "answerBn": "পরীক্ষায় নকল করা একজন শিক্ষার্থী নিজেকে ছাড়া কাউকে প্রতারিত করে না। =কোনটাই কিন্তু",
        "pdfAlts": [],
        "explanationBn": "ব্যক্তিবাচক 'himself'-এর ওপর জোর থাকায় 'only' সরিয়ে 'none but himself' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "N2",
    "code": "N-02",
    "targetType": "negative",
    "directionLabel": "Affirmative → Negative",
    "title": "Only (বস্তু / ধারণা) → Nothing but",
    "pdfSection": "Affirmative to Negative",
    "pdfRule": "Rule 2",
    "pdfPage": "বইয়ের Rule 2",
    "formula": "Only + thing/idea → Nothing but + thing/idea",
    "summaryBn": "বস্তু, ঘটনা বা বিমূর্ত ধারণার ক্ষেত্রে 'Only' থাকলে তার পরিবর্তে 'Nothing but' বসাতে হয়।",
    "whyChangedBn": "বস্তুবাচক 'only'-কে অর্থ ঠিক রেখে না-বোধক রূপ দিতে 'Nothing but' ব্যবহৃত হয়েছে।",
    "trapNoteBn": "'Only' যদি বাক্যের মাঝে verb-এর পরে থাকে তবে 'Nothing but'-ও সেই একই জায়গায় বসবে।",
    "count": 3,
    "examples": [
      {
        "id": "rN1_1",
        "orderInRule": 1,
        "sourceSection": "rN1",
        "sourceNo": 1,
        "ref": "9 (g) Mymensingh-2026",
        "shortAnswer": "nothing but",
        "questionText": "In the consequence, we invite only problems in our life.",
        "answerText": "In the consequence, we invite nothing but problems in our life.",
        "questionTokens": [
          {
            "t": "text",
            "v": "In the consequence, we invite "
          },
          {
            "t": "mk",
            "w": "only",
            "pos": "only (বস্তু)",
            "ans": false
          },
          {
            "t": "text",
            "v": " problems in our life."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "In the consequence, we invite "
          },
          {
            "t": "mk",
            "w": "nothing but",
            "pos": "nothing but",
            "ans": true
          },
          {
            "t": "text",
            "v": " problems in our life."
          }
        ],
        "questionBn": "ফলস্বরূপ, আমরা আমাদের জীবনে কেবল সমস্যাগুলিকে আমন্ত্রণ জানাই।",
        "answerBn": "ফলস্বরূপ, আমরা আমাদের জীবনে সমস্যা ছাড়া আর কিছুই আমন্ত্রণ জানাই না।",
        "pdfAlts": [],
        "explanationBn": "'problems' ব্যক্তি নয় বলে 'only' বদলে 'nothing but' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN1_5",
        "orderInRule": 2,
        "sourceSection": "rN1",
        "sourceNo": 5,
        "ref": "27 (f) Dhaka-2023",
        "shortAnswer": "Nothing but",
        "questionText": "Only the moon shines at night.",
        "answerText": "Nothing but the moon shines at night.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Only",
            "pos": "Only (বস্তু)",
            "ans": false
          },
          {
            "t": "text",
            "v": " the moon shines at night."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "Nothing but",
            "pos": "Nothing but",
            "ans": true
          },
          {
            "t": "text",
            "v": " the moon shines at night."
          }
        ],
        "questionBn": "রাতে শুধু চাঁদ জ্বলে।",
        "answerBn": "রাতে চাঁদ ছাড়া আর কিছুই দেখা যায় না।",
        "pdfAlts": [],
        "explanationBn": "'the moon' বস্তু/জ্যোতিষ্ক হওয়ায় শুরুতে 'Only' বদলে 'Nothing but' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN1_6",
        "orderInRule": 3,
        "sourceSection": "rN1",
        "sourceNo": 6,
        "ref": "29 (f) Jashore-2023",
        "shortAnswer": "nothing but",
        "questionText": "Our life is only a sum total of hours, days and years.",
        "answerText": "Our life is nothing but a sum total of hours, days and years.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Our life is "
          },
          {
            "t": "mk",
            "w": "only",
            "pos": "only (ধারণা)",
            "ans": false
          },
          {
            "t": "text",
            "v": " a sum total of hours, days and years."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Our life is "
          },
          {
            "t": "mk",
            "w": "nothing but",
            "pos": "nothing but",
            "ans": true
          },
          {
            "t": "text",
            "v": " a sum total of hours, days and years."
          }
        ],
        "questionBn": "আমাদের জীবন ঘন্টা, দিন এবং বছরের মোট যোগফল মাত্র।",
        "answerBn": "আমাদের জীবন মোট ঘন্টা, দিন এবং বছর ছাড়া আর কিছুই নয়।",
        "pdfAlts": [],
        "explanationBn": "'a sum total...' বিমূর্ত ধারণা হওয়ায় 'only' বদলে 'nothing but' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "N3",
    "code": "N-03",
    "targetType": "negative",
    "directionLabel": "Affirmative → Negative",
    "title": "Everyone / Everybody / Every + Noun → There is no … but",
    "pdfSection": "Affirmative to Negative",
    "pdfRule": "Rule 3",
    "pdfPage": "বইয়ের Rule 7, 8",
    "formula": "Every + noun + verb … → There is no + noun + but + verb …",
    "summaryBn": "'Everyone / Everybody' হলে 'There is no one / nobody but' এবং 'Every + noun' হলে 'There is no + noun + but' বসিয়ে বাকি অংশ অপরিবর্তিত রাখতে হয়।",
    "whyChangedBn": "'প্রত্যেকেই … করে'—এই সর্বজনীন হ্যাঁ-বোধক ভাবটিকে না-বোধক রূপে ('এমন কেউ নেই যে … না করে') প্রকাশ করা হয়েছে।",
    "trapNoteBn": "বাক্যের শুরুতে 'Being industrious,' বা 'By following…,' জাতীয় phrase থাকলে সেটি সামনেই থাকবে; 'There is no… but' বসবে 'Every'-র জায়গায়।",
    "count": 14,
    "examples": [
      {
        "id": "rN2_1",
        "orderInRule": 1,
        "sourceSection": "rN2",
        "sourceNo": 1,
        "ref": "1 (b) Dhaka-2026",
        "shortAnswer": "There is no one but",
        "questionText": "Everyone wants success.",
        "answerText": "There is no one but wants success.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everyone",
            "pos": "Everyone",
            "ans": false
          },
          {
            "t": "text",
            "v": " wants success."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "There is no one but",
            "pos": "There is no one but",
            "ans": true
          },
          {
            "t": "text",
            "v": " wants success."
          }
        ],
        "questionBn": "সবাই সফলতা চায়।",
        "answerBn": "কেউ নেই কিন্তু সাফল্য চায়।",
        "pdfAlts": [
          {
            "text": "There is no one who doesn't want success.",
            "note": ""
          },
          {
            "text": "No one wants failure.",
            "note": ""
          }
        ],
        "explanationBn": "'Everyone' থাকায় Rule 3 অনুযায়ী 'There is no one but wants success.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN2_2",
        "orderInRule": 2,
        "sourceSection": "rN2",
        "sourceNo": 2,
        "ref": "5 (j) Chattogram-2026",
        "shortAnswer": "There is nobody but",
        "questionText": "Everybody avoids a corrupt man.",
        "answerText": "There is nobody but avoids a corrupt man.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everybody",
            "pos": "Everybody",
            "ans": false
          },
          {
            "t": "text",
            "v": " avoids a corrupt man."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "There is nobody but",
            "pos": "There is nobody but",
            "ans": true
          },
          {
            "t": "text",
            "v": " avoids a corrupt man."
          }
        ],
        "questionBn": "দুর্নীতিবাজকে সবাই এড়িয়ে চলে।",
        "answerBn": "দুর্নীতিবাজকে এড়িয়ে যাওয়া ছাড়া কেউ নেই।",
        "pdfAlts": [],
        "explanationBn": "'Everybody' থাকায় 'There is nobody but avoids a corrupt man.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN2_3",
        "orderInRule": 3,
        "sourceSection": "rN2",
        "sourceNo": 3,
        "ref": "7 (i) Barishal-2026",
        "shortAnswer": "There is no … but should",
        "questionText": "Every student should practise self-study regularly.",
        "answerText": "There is no student but should practise self-study regularly.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Every student",
            "pos": "Every + noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " should practise self-study regularly."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "There is no student but",
            "pos": "There is no…but",
            "ans": true
          },
          {
            "t": "text",
            "v": " should practise self-study regularly."
          }
        ],
        "questionBn": "প্রত্যেক শিক্ষার্থীর উচিত নিয়মিত স্ব-অধ্যয়নের অভ্যাস করা।",
        "answerBn": "কোন ছাত্র নেই তবে নিয়মিত স্ব-অধ্যয়নের অনুশীলন করা উচিত।",
        "pdfAlts": [
          {
            "text": "There is no student who shouldn't practise self-study regularly.",
            "note": ""
          },
          {
            "text": "No student should avoid practising self-study regularly.",
            "note": ""
          }
        ],
        "explanationBn": "'Every student' থাকায় 'There is no student but should practise...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN2_4",
        "orderInRule": 4,
        "sourceSection": "rN2",
        "sourceNo": 4,
        "ref": "8 (a) Dinajpur-2026",
        "shortAnswer": "There is no one but",
        "questionText": "Everyone appreciates the beauty of birds.",
        "answerText": "There is no one but appreciates the beauty of birds.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everyone",
            "pos": "Everyone",
            "ans": false
          },
          {
            "t": "text",
            "v": " appreciates the beauty of birds."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "There is no one but",
            "pos": "There is no one but",
            "ans": true
          },
          {
            "t": "text",
            "v": " appreciates the beauty of birds."
          }
        ],
        "questionBn": "সবাই পাখিদের সৌন্দর্যের প্রশংসা করে।",
        "answerBn": "পাখিদের সৌন্দর্যের কদর ছাড়া কেউ নেই।",
        "pdfAlts": [
          {
            "text": "None criticises the beauty of birds.",
            "note": ""
          }
        ],
        "explanationBn": "'Everyone' বদলে 'There is no one but appreciates the beauty of birds.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN2_5",
        "orderInRule": 5,
        "sourceSection": "rN2",
        "sourceNo": 5,
        "ref": "11 (b) Rajshahi-2025; Chattogram-2017; Sylhet-2024",
        "shortAnswer": "there is no one but can",
        "questionText": "Being industrious, everyone can prosper in life.",
        "answerText": "Being industrious, there is no one but can prosper in life.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Being industrious, "
          },
          {
            "t": "mk",
            "w": "everyone",
            "pos": "everyone",
            "ans": false
          },
          {
            "t": "text",
            "v": " can prosper in life."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Being industrious, "
          },
          {
            "t": "mk",
            "w": "there is no one but",
            "pos": "there is no one but",
            "ans": true
          },
          {
            "t": "text",
            "v": " can prosper in life."
          }
        ],
        "questionBn": "পরিশ্রমী হলে প্রত্যেকেই জীবনে উন্নতি করতে পারে।",
        "answerBn": "পরিশ্রমী হওয়ায় জীবনে উন্নতি করতে পারলেও কেউ নেই।",
        "pdfAlts": [
          {
            "text": "Nobody can prosper in life without being industrious.",
            "note": ""
          },
          {
            "text": "Without being industrious, none can prosper in life.",
            "note": ""
          }
        ],
        "explanationBn": "শুরুতে 'Being industrious,' রেখেই 'everyone' বদলে 'there is no one but' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN2_6",
        "orderInRule": 6,
        "sourceSection": "rN2",
        "sourceNo": 6,
        "ref": "12 (c) Jashore-2025",
        "shortAnswer": "there is no … but can",
        "questionText": "Being industrious, every student can make a good result.",
        "answerText": "Being industrious, there is no student but can make a good result.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Being industrious, "
          },
          {
            "t": "mk",
            "w": "every student",
            "pos": "every + noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " can make a good result."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Being industrious, "
          },
          {
            "t": "mk",
            "w": "there is no student but",
            "pos": "there is no…but",
            "ans": true
          },
          {
            "t": "text",
            "v": " can make a good result."
          }
        ],
        "questionBn": "পরিশ্রমী হওয়ায় প্রত্যেক শিক্ষার্থী ভালো ফলাফল করতে পারে।",
        "answerBn": "পরিশ্রমী হওয়ায় কোন ছাত্র নেই কিন্তু ভালো রেজাল্ট করতে পারে।",
        "pdfAlts": [
          {
            "text": "Without being industrious, no student can make a good result.",
            "note": ""
          }
        ],
        "explanationBn": "'Being industrious,' রেখে 'every student' বদলে 'there is no student but' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN2_7",
        "orderInRule": 7,
        "sourceSection": "rN2",
        "sourceNo": 7,
        "ref": "22 (j) Cumilla-2024",
        "shortAnswer": "there is no … but can",
        "questionText": "By following the process, every student can achieve a good result in an examination.",
        "answerText": "By following the process, there is no student but can achieve a good result in an examination.",
        "questionTokens": [
          {
            "t": "text",
            "v": "By following the process, "
          },
          {
            "t": "mk",
            "w": "every student",
            "pos": "every + noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " can achieve a good result in an examination."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "By following the process, "
          },
          {
            "t": "mk",
            "w": "there is no student but",
            "pos": "there is no…but",
            "ans": true
          },
          {
            "t": "text",
            "v": " can achieve a good result in an examination."
          }
        ],
        "questionBn": "প্রক্রিয়া অনুসরণ করে, প্রতিটি শিক্ষার্থী একটি পরীক্ষায় ভাল ফলাফল অর্জন করতে পারে।",
        "answerBn": "প্রক্রিয়া অনুসরণ করে, কোন ছাত্র নেই কিন্তু একটি পরীক্ষায় একটি ভাল ফলাফল অর্জন করতে পারেন.",
        "pdfAlts": [
          {
            "text": "No student can achieve a good result in an examination without following the process.",
            "note": ""
          }
        ],
        "explanationBn": "'By following the process,' রেখে 'every student' বদলে 'there is no student but' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN2_8",
        "orderInRule": 8,
        "sourceSection": "rN2",
        "sourceNo": 8,
        "ref": "24 (h) Barishal-2024",
        "shortAnswer": "There is no one but",
        "questionText": "Everyone likes the Hilsa fish of the river.",
        "answerText": "There is no one but likes the Hilsa fish of the river.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everyone",
            "pos": "Everyone",
            "ans": false
          },
          {
            "t": "text",
            "v": " likes the Hilsa fish of the river."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "There is no one but",
            "pos": "There is no one but",
            "ans": true
          },
          {
            "t": "text",
            "v": " likes the Hilsa fish of the river."
          }
        ],
        "questionBn": "নদীর ইলিশ মাছ সবাই পছন্দ করে।",
        "answerBn": "নদীর ইলিশ মাছ কিন্তু কেউই পছন্দ করে না।",
        "pdfAlts": [],
        "explanationBn": "'Everyone' বদলে 'There is no one but likes the Hilsa fish of the river.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN2_9",
        "orderInRule": 9,
        "sourceSection": "rN2",
        "sourceNo": 9,
        "ref": "26 (h) Mymensingh-2024",
        "shortAnswer": "There is nobody but",
        "questionText": "Everybody avoids a corrupt person.",
        "answerText": "There is nobody but avoids a corrupt person.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everybody",
            "pos": "Everybody",
            "ans": false
          },
          {
            "t": "text",
            "v": " avoids a corrupt person."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "There is nobody but",
            "pos": "There is nobody but",
            "ans": true
          },
          {
            "t": "text",
            "v": " avoids a corrupt person."
          }
        ],
        "questionBn": "দুর্নীতিবাজকে সবাই এড়িয়ে চলে।",
        "answerBn": "দুর্নীতিবাজকে এড়িয়ে যাওয়া ছাড়া কেউ নেই।",
        "pdfAlts": [
          {
            "text": "There is nobody who does not avoid a corrupt person.",
            "note": ""
          }
        ],
        "explanationBn": "'Everybody' বদলে 'There is nobody but avoids a corrupt person.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN2_10",
        "orderInRule": 10,
        "sourceSection": "rN2",
        "sourceNo": 10,
        "ref": "32 (a) Sylhet-2023",
        "shortAnswer": "There is no one but",
        "questionText": "Everyone hates a liar.",
        "answerText": "There is no one but hates a liar.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everyone",
            "pos": "Everyone",
            "ans": false
          },
          {
            "t": "text",
            "v": " hates a liar."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "There is no one but",
            "pos": "There is no one but",
            "ans": true
          },
          {
            "t": "text",
            "v": " hates a liar."
          }
        ],
        "questionBn": "মিথ্যাবাদীকে সবাই ঘৃণা করে।",
        "answerBn": "মিথ্যাবাদীকে ঘৃণা ছাড়া কেউ নেই।",
        "pdfAlts": [
          {
            "text": "No one loves a liar.",
            "note": ""
          }
        ],
        "explanationBn": "'Everyone' বদলে 'There is no one but hates a liar.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN2_11",
        "orderInRule": 11,
        "sourceSection": "rN2",
        "sourceNo": 11,
        "ref": "34 (j) Dinajpur-2023",
        "shortAnswer": "There is nobody but",
        "questionText": "Everybody is fond of glittering things.",
        "answerText": "There is nobody but is fond of glittering things.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everybody",
            "pos": "Everybody",
            "ans": false
          },
          {
            "t": "text",
            "v": " is fond of glittering things."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "There is nobody but",
            "pos": "There is nobody but",
            "ans": true
          },
          {
            "t": "text",
            "v": " is fond of glittering things."
          }
        ],
        "questionBn": "সকলেই চকচকে জিনিসের শৌখিন।",
        "answerBn": "কেউ নেই কিন্তু চাকচিক্যময় জিনিসের শৌখিন।",
        "pdfAlts": [
          {
            "text": "There is nobody who is not fond of glittering things.",
            "note": ""
          }
        ],
        "explanationBn": "'Everybody' বদলে 'There is nobody but is fond of glittering things.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN2_12",
        "orderInRule": 12,
        "sourceSection": "rN2",
        "sourceNo": 12,
        "ref": "35 (b) Mymensingh-2023",
        "shortAnswer": "There is nobody but",
        "questionText": "Everybody appreciates this quality.",
        "answerText": "There is nobody but appreciates this quality.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Everybody",
            "pos": "Everybody",
            "ans": false
          },
          {
            "t": "text",
            "v": " appreciates this quality."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "There is nobody but",
            "pos": "There is nobody but",
            "ans": true
          },
          {
            "t": "text",
            "v": " appreciates this quality."
          }
        ],
        "questionBn": "সবাই এই গুণের প্রশংসা করে।",
        "answerBn": "এই গুণের প্রশংসা করার মতো কেউ নেই।",
        "pdfAlts": [],
        "explanationBn": "'Everybody' বদলে 'There is nobody but appreciates this quality.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN2_13",
        "orderInRule": 13,
        "sourceSection": "rN2",
        "sourceNo": 13,
        "ref": "35 (f) Mymensingh-2023",
        "shortAnswer": "no one but can",
        "questionText": "By practising simplicity, one can earn people's favour.",
        "answerText": "By practising simplicity, there is no one but can earn people's favour.",
        "questionTokens": [
          {
            "t": "text",
            "v": "By practising simplicity, "
          },
          {
            "t": "mk",
            "w": "one",
            "pos": "one (সর্বজনীন)",
            "ans": false
          },
          {
            "t": "text",
            "v": " can earn people's favour."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "By practising simplicity, "
          },
          {
            "t": "mk",
            "w": "there is no one but",
            "pos": "there is no one but",
            "ans": true
          },
          {
            "t": "text",
            "v": " can earn people's favour."
          }
        ],
        "questionBn": "সরলতা চর্চার মাধ্যমে, কেউ মানুষের অনুগ্রহ অর্জন করতে পারে।",
        "answerBn": "সরলতা চর্চা করে মানুষের আনুকূল্য অর্জন করার মতো কেউ নেই।",
        "pdfAlts": [
          {
            "text": "Without practising simplicity, one cannot earn people's favour.",
            "note": ""
          }
        ],
        "explanationBn": "এখানে 'one' অর্থ 'যে কেউ/প্রত্যেকে'; তাই 'there is no one but can earn...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN2_14",
        "orderInRule": 14,
        "sourceSection": "rN2",
        "sourceNo": 14,
        "ref": "41 (b) Barishal-2016",
        "shortAnswer": "There is no … but",
        "questionText": "Every year natural disasters visit us.",
        "answerText": "There is no year but natural disasters visit us.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Every year",
            "pos": "Every + noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " natural disasters visit us."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "There is no year but",
            "pos": "There is no…but",
            "ans": true
          },
          {
            "t": "text",
            "v": " natural disasters visit us."
          }
        ],
        "questionBn": "প্রতি বছর প্রাকৃতিক দুর্যোগ আমাদের পরিদর্শন করে।",
        "answerBn": "কোন বছর নেই কিন্তু প্রাকৃতিক দুর্যোগ আমাদের পরিদর্শন করে।",
        "pdfAlts": [
          {
            "text": "There is not a single year when natural disasters don't visit us.",
            "note": ""
          }
        ],
        "explanationBn": "'Every year' থাকায় 'There is no year but natural disasters visit us.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "N4",
    "code": "N-04",
    "targetType": "negative",
    "directionLabel": "Affirmative → Negative",
    "title": "almost every + Noun → there is hardly any + Noun + that does not",
    "pdfSection": "Affirmative to Negative",
    "pdfRule": "Rule 3 (প্রায় অর্থে)",
    "pdfPage": "বইয়ের Rule 8",
    "formula": "almost every + noun + has … → there is hardly any + noun + that does not have …",
    "summaryBn": "'almost every' (প্রায় প্রতিটি) থাকলে 'There is no' না করে 'there is hardly any … that does not + V1' লিখতে হয়।",
    "whyChangedBn": "এখানে 'সব' নয় বরং 'প্রায় সব' বলা হয়েছে—তাই অর্থ পুরোপুরি ঠিক রাখতে 'hardly any ... that does not' বসানো হয়েছে।",
    "trapNoteBn": "'does not'-এর পর 'has' বদলে অবশ্যই base form 'have' বসবে।",
    "count": 1,
    "examples": [
      {
        "id": "rN2_15",
        "orderInRule": 1,
        "sourceSection": "rN2",
        "sourceNo": 15,
        "ref": "43 (d) Dhaka-2015",
        "shortAnswer": "hardly any … that does not have",
        "questionText": "Nowadays, almost every family has a television set.",
        "answerText": "Nowadays, there is hardly any family that does not have a television set.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Nowadays, "
          },
          {
            "t": "mk",
            "w": "almost every family has",
            "pos": "almost every",
            "ans": false
          },
          {
            "t": "text",
            "v": " a television set."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Nowadays, "
          },
          {
            "t": "mk",
            "w": "there is hardly any family that does not have",
            "pos": "hardly any…does not",
            "ans": true
          },
          {
            "t": "text",
            "v": " a television set."
          }
        ],
        "questionBn": "আজকাল, প্রায় প্রতিটি পরিবারে একটি টেলিভিশন সেট আছে।",
        "answerBn": "আজকাল, এমন পরিবার কমই আছে যাদের একটি টেলিভিশন সেট নেই।",
        "pdfAlts": [
          {
            "text": "Nowadays there is almost no family without a television set.",
            "note": ""
          }
        ],
        "explanationBn": "'almost every' থাকায় 'There is no' না করে 'there is hardly any family that does not have' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "N5",
    "code": "N-05",
    "targetType": "negative",
    "directionLabel": "Affirmative → Negative",
    "title": "Must → Cannot but + V1",
    "pdfSection": "Affirmative to Negative",
    "pdfRule": "Rule 4",
    "pdfPage": "বইয়ের Rule 4",
    "formula": "Sub + must + V1 … → Sub + cannot but + V1 …",
    "summaryBn": "বাধ্যবাধকতামূলক 'must' থাকলে সেটিকে তুলে দিয়ে 'cannot but + V1' (অথবা 'cannot help + V-ing') বসাতে হয়।",
    "whyChangedBn": "'অবশ্যই করতে হবে' ভাবটিকে না-বোধক রূপে 'না করে পারে না' করতে 'cannot but' ব্যবহার করা হয়েছে।",
    "trapNoteBn": "'cannot but'-এর পর সর্বদা V1 এবং 'cannot help' লিখলে V-ing বসবে।",
    "count": 4,
    "examples": [
      {
        "id": "rN3_1",
        "orderInRule": 1,
        "sourceSection": "rN3",
        "sourceNo": 1,
        "ref": "8 (j) Dinajpur-2026",
        "shortAnswer": "cannot but",
        "questionText": "We must be kind to them.",
        "answerText": "We cannot but be kind to them.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "must",
            "pos": "must",
            "ans": false
          },
          {
            "t": "text",
            "v": " be kind to them."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "cannot but",
            "pos": "cannot but",
            "ans": true
          },
          {
            "t": "text",
            "v": " be kind to them."
          }
        ],
        "questionBn": "আমাদের অবশ্যই তাদের প্রতি সদয় হতে হবে।",
        "answerBn": "আমরা তাদের প্রতি সদয় হতে পারি না। =পারে না কিন্তু",
        "pdfAlts": [],
        "explanationBn": "'must' বদলে Rule 4 অনুযায়ী 'We cannot but be kind to them.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN3_2",
        "orderInRule": 2,
        "sourceSection": "rN3",
        "sourceNo": 2,
        "ref": "9 (c) Mymensingh-2026",
        "shortAnswer": "cannot but",
        "questionText": "We must make proper plans in every stage of life.",
        "answerText": "We cannot but make proper plans in every stage of life.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "must",
            "pos": "must",
            "ans": false
          },
          {
            "t": "text",
            "v": " make proper plans in every stage of life."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "cannot but",
            "pos": "cannot but",
            "ans": true
          },
          {
            "t": "text",
            "v": " make proper plans in every stage of life."
          }
        ],
        "questionBn": "জীবনের প্রতিটি পর্যায়ে আমাদের সঠিক পরিকল্পনা করতে হবে।",
        "answerBn": "জীবনের প্রতিটি পর্যায়ে আমরা সঠিক পরিকল্পনা করতে পারি না। =পারে না কিন্তু",
        "pdfAlts": [],
        "explanationBn": "'must' বদলে 'We cannot but make proper plans...' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN3_3",
        "orderInRule": 3,
        "sourceSection": "rN3",
        "sourceNo": 3,
        "ref": "17 (e) Dinajpur-2025",
        "shortAnswer": "cannot but",
        "questionText": "You must learn English.",
        "answerText": "You cannot but learn English.",
        "questionTokens": [
          {
            "t": "text",
            "v": "You "
          },
          {
            "t": "mk",
            "w": "must",
            "pos": "must",
            "ans": false
          },
          {
            "t": "text",
            "v": " learn English."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "You "
          },
          {
            "t": "mk",
            "w": "cannot but",
            "pos": "cannot but",
            "ans": true
          },
          {
            "t": "text",
            "v": " learn English."
          }
        ],
        "questionBn": "ইংরেজি শিখতে হবে।",
        "answerBn": "আপনি ইংরেজি শিখতে পারবেন না। =পারে না কিন্তু",
        "pdfAlts": [],
        "explanationBn": "'must' বদলে 'You cannot but learn English.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN3_4",
        "orderInRule": 4,
        "sourceSection": "rN3",
        "sourceNo": 4,
        "ref": "27 (j) Dhaka-2023",
        "shortAnswer": "cannot but",
        "questionText": "He must do this.",
        "answerText": "He cannot but do this.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "must",
            "pos": "must",
            "ans": false
          },
          {
            "t": "text",
            "v": " do this."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "cannot but",
            "pos": "cannot but",
            "ans": true
          },
          {
            "t": "text",
            "v": " do this."
          }
        ],
        "questionBn": "তাকে এটা করতেই হবে।",
        "answerBn": "তিনি এই কাজটি করতে পারবেন না। =পারে না কিন্তু",
        "pdfAlts": [],
        "explanationBn": "'must' বদলে 'He cannot but do this.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "N6",
    "code": "N-06",
    "targetType": "negative",
    "directionLabel": "Affirmative → Negative",
    "title": "Both … and / and → Not only … but also",
    "pdfSection": "Affirmative to Negative",
    "pdfRule": "Rule 5",
    "pdfPage": "বইয়ের Rule 6",
    "formula": "both + A + and + B → not only + A + but also + B",
    "summaryBn": "'both ... and' (বা দুটি verb-এর মাঝে 'and') থাকলে প্রথম অংশের আগে 'not only' এবং 'and'-এর জায়গায় 'but also' বসাতে হয়।",
    "whyChangedBn": "দুটি গুণ বা কাজ একসাথে বোঝানো হ্যাঁ-বোধক বাক্যকে অর্থ না বদলে না-বোধক রূপ দিতে correlative 'not only ... but also' বসানো হয়েছে।",
    "trapNoteBn": "'not only' এবং 'but also'-এর পরে সর্বদা একই ধরনের পদ (noun/adj/verb) বসবে।",
    "count": 3,
    "examples": [
      {
        "id": "rN4_1",
        "orderInRule": 1,
        "sourceSection": "rN4",
        "sourceNo": 1,
        "ref": "1 (j) Dhaka-2026",
        "shortAnswer": "not only … but also",
        "questionText": "Success requires both patience and effort.",
        "answerText": "Success requires not only patience but also effort.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Success requires "
          },
          {
            "t": "mk",
            "w": "both patience and effort",
            "pos": "both…and",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Success requires "
          },
          {
            "t": "mk",
            "w": "not only patience but also effort",
            "pos": "not only…but also",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "সাফল্যের জন্য ধৈর্য এবং প্রচেষ্টা উভয়ই প্রয়োজন।",
        "answerBn": "সাফল্যের জন্য শুধু ধৈর্য নয়, প্রচেষ্টাও প্রয়োজন। =না শুধুমাত্র",
        "pdfAlts": [],
        "explanationBn": "'both ... and' বদলে Rule 5 অনুযায়ী 'not only patience but also effort' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN4_2",
        "orderInRule": 2,
        "sourceSection": "rN4",
        "sourceNo": 2,
        "ref": "19 (c) Dhaka-2024",
        "shortAnswer": "not only … but also",
        "questionText": "It dazzles our eyes and soothes our heart.",
        "answerText": "It not only dazzles our eyes but also soothes our heart.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "dazzles our eyes and soothes",
            "pos": "V1 … and … V2",
            "ans": false
          },
          {
            "t": "text",
            "v": " our heart."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "not only dazzles our eyes but also soothes",
            "pos": "not only…but also",
            "ans": true
          },
          {
            "t": "text",
            "v": " our heart."
          }
        ],
        "questionBn": "এটি আমাদের চোখকে আলোকিত করে এবং আমাদের হৃদয়কে প্রশান্তি দেয়।",
        "answerBn": "এটি কেবল আমাদের চোখকে চকচক করে না, আমাদের হৃদয়কেও প্রশান্তি দেয়। =না শুধুমাত্র",
        "pdfAlts": [
          {
            "text": "It not only dazzles our eyes but also soothes our hearts.",
            "note": ""
          }
        ],
        "explanationBn": "একই subject-এর দুটি verb 'and' দিয়ে যুক্ত থাকায় 'not only ... but also' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN4_3",
        "orderInRule": 3,
        "sourceSection": "rN4",
        "sourceNo": 3,
        "ref": "28 (b) Rajshahi-2023",
        "shortAnswer": "not only … but also",
        "questionText": "It carries both local and international news.",
        "answerText": "It carries not only local but also international news.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It carries "
          },
          {
            "t": "mk",
            "w": "both local and international",
            "pos": "both…and",
            "ans": false
          },
          {
            "t": "text",
            "v": " news."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It carries "
          },
          {
            "t": "mk",
            "w": "not only local but also international",
            "pos": "not only…but also",
            "ans": true
          },
          {
            "t": "text",
            "v": " news."
          }
        ],
        "questionBn": "এটি স্থানীয় এবং আন্তর্জাতিক উভয় সংবাদ বহন করে।",
        "answerBn": "এটি কেবল স্থানীয় নয়, আন্তর্জাতিক সংবাদও বহন করে। =না শুধুমাত্র",
        "pdfAlts": [
          {
            "text": "It carries not only local news but also international news.",
            "note": ""
          }
        ],
        "explanationBn": "'both local and international' বদলে 'not only local but also international' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "N7",
    "code": "N-07",
    "targetType": "negative",
    "directionLabel": "Affirmative → Negative",
    "title": "As soon as → No sooner had … than",
    "pdfSection": "Affirmative to Negative",
    "pdfRule": "Rule 6",
    "pdfPage": "বইয়ের Rule 11",
    "formula": "As soon as + sub + V2 …, sub + V2 … → No sooner had + sub + V3 … than + sub + V2 …",
    "summaryBn": "'As soon as' তুলে দিয়ে 'No sooner had + subject + V3' বসাতে হয় এবং মাঝের কমার স্থানে 'than' দিয়ে পরের clause (past indefinite) লিখতে হয়।",
    "whyChangedBn": "তাৎক্ষণিক দুটি ঘটনা বোঝানো হ্যাঁ-বোধক বাক্যকে না-বোধক রূপ দিতে 'No sooner had ... than' ব্যবহার করা হয়েছে।",
    "trapNoteBn": "মাঝে 'then' নয় বরং অবশ্যই 'than' বসবে এবং প্রথম verb-টি V3 ('saw' → 'seen') হবে।",
    "count": 1,
    "examples": [
      {
        "id": "rN5_1",
        "orderInRule": 1,
        "sourceSection": "rN5",
        "sourceNo": 1,
        "ref": "16 (c) Barishal-2025",
        "shortAnswer": "No sooner had … than",
        "questionText": "As soon as I saw the tiger, I climbed upon the tree.",
        "answerText": "No sooner had I seen the tiger than I climbed upon the tree.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "As soon as I saw",
            "pos": "As soon as + V2",
            "ans": false
          },
          {
            "t": "text",
            "v": " the tiger"
          },
          {
            "t": "mk",
            "w": ",",
            "pos": "comma",
            "ans": false
          },
          {
            "t": "text",
            "v": " I climbed upon the tree."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "No sooner had I seen",
            "pos": "No sooner had + V3",
            "ans": true
          },
          {
            "t": "text",
            "v": " the tiger "
          },
          {
            "t": "mk",
            "w": "than",
            "pos": "than",
            "ans": true
          },
          {
            "t": "text",
            "v": " I climbed upon the tree."
          }
        ],
        "questionBn": "বাঘ দেখা মাত্রই গাছে উঠে গেলাম।",
        "answerBn": "যত তাড়াতাড়ি আমি গাছে আরোহণ করার চেয়ে বাঘটিকে দেখতে পেলাম না। =এর আগে ছিল না",
        "pdfAlts": [],
        "explanationBn": "'As soon as' বদলে 'No sooner had', 'saw' বদলে V3 'seen' এবং কমার স্থানে 'than' বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "N8",
    "code": "N-08",
    "targetType": "negative",
    "directionLabel": "Affirmative → Negative",
    "title": "very + Adj → not a little + Adj",
    "pdfSection": "Affirmative to Negative",
    "pdfRule": "Rule 7",
    "pdfPage": "বইয়ের Rule 15",
    "formula": "very + adj → not a little + adj",
    "summaryBn": "'very' (খুব) শব্দটিকে অর্থ অপরিবর্তিত রেখে না-বোধক করতে 'not a little' (অল্প নয় = অনেক) ব্যবহার করা হয়।",
    "whyChangedBn": "'খুবই' ভাবটিকে বিপরীতমুখী না-বোধক গঠন দিয়ে প্রকাশ করতে 'very' বদলে 'not a little' বসানো হয়েছে।",
    "trapNoteBn": "লক্ষ্য করো, verb আগে থেকে না থাকলে ('showed very positive') 'not a little' সরাসরি adj-এর আগেই বসে।",
    "count": 3,
    "examples": [
      {
        "id": "rN6_1",
        "orderInRule": 1,
        "sourceSection": "rN6",
        "sourceNo": 1,
        "ref": "3 (j) Jashore-2026",
        "shortAnswer": "not a little",
        "questionText": "In a word, a rainy day is very refreshing.",
        "answerText": "In a word, a rainy day is not a little refreshing.",
        "questionTokens": [
          {
            "t": "text",
            "v": "In a word, a rainy day is "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": false
          },
          {
            "t": "text",
            "v": " refreshing."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "In a word, a rainy day is "
          },
          {
            "t": "mk",
            "w": "not a little",
            "pos": "not a little",
            "ans": true
          },
          {
            "t": "text",
            "v": " refreshing."
          }
        ],
        "questionBn": "এক কথায়, একটি বৃষ্টির দিন খুবই সতেজ।",
        "answerBn": "এক কথায়, একটি বৃষ্টির দিন একটু সতেজ নয়। =সামান্য না",
        "pdfAlts": [
          {
            "text": "In a word, a rainy day is not boring at all.",
            "note": ""
          }
        ],
        "explanationBn": "'very refreshing' বদলে অর্থ ঠিক রেখে 'not a little refreshing' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_5",
        "orderInRule": 2,
        "sourceSection": "rN6",
        "sourceNo": 5,
        "ref": "13 (e) Cumilla-2025",
        "shortAnswer": "not a little",
        "questionText": "The young generation showed very positive attitude in this regard.",
        "answerText": "The young generation showed not a little positive attitude in this regard.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The young generation showed "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": false
          },
          {
            "t": "text",
            "v": " positive attitude in this regard."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The young generation showed "
          },
          {
            "t": "mk",
            "w": "not a little",
            "pos": "not a little",
            "ans": true
          },
          {
            "t": "text",
            "v": " positive attitude in this regard."
          }
        ],
        "questionBn": "তরুণ প্রজন্ম এ ব্যাপারে খুবই ইতিবাচক মনোভাব দেখিয়েছে।",
        "answerBn": "তরুণ প্রজন্ম এ ব্যাপারে একটুও ইতিবাচক মনোভাব দেখায়নি। =সামান্য না",
        "pdfAlts": [
          {
            "text": "The young generation didn't show negative attitude at all in this regard.",
            "note": ""
          }
        ],
        "explanationBn": "'very positive' বদলে Rule 7 অনুযায়ী 'not a little positive' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_9",
        "orderInRule": 3,
        "sourceSection": "rN6",
        "sourceNo": 9,
        "ref": "19 (j) Dhaka-2024",
        "shortAnswer": "not a little",
        "questionText": "In fact, a moonlit night is very pleasant.",
        "answerText": "In fact, a moonlit night is not a little pleasant.",
        "questionTokens": [
          {
            "t": "text",
            "v": "In fact, a moonlit night is "
          },
          {
            "t": "mk",
            "w": "very",
            "pos": "very",
            "ans": false
          },
          {
            "t": "text",
            "v": " pleasant."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "In fact, a moonlit night is "
          },
          {
            "t": "mk",
            "w": "not a little",
            "pos": "not a little",
            "ans": true
          },
          {
            "t": "text",
            "v": " pleasant."
          }
        ],
        "questionBn": "আসলে একটি চাঁদনী রাত খুবই মনোরম।",
        "answerBn": "আসলে চাঁদনি রাত একটু সুখকর নয়। =সামান্য না",
        "pdfAlts": [
          {
            "text": "In fact, a moonlit night is not unpleasant at all.",
            "note": ""
          }
        ],
        "explanationBn": "'very pleasant' বদলে 'not a little pleasant' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "N9",
    "code": "N-09",
    "targetType": "negative",
    "directionLabel": "Affirmative → Negative",
    "title": "always + শব্দ → never + বিপরীত শব্দ (Antonym)",
    "pdfSection": "Affirmative to Negative",
    "pdfRule": "Rule 8",
    "pdfPage": "বইয়ের Rule 10",
    "formula": "always + word → never + antonym",
    "summaryBn": "বাক্যে 'always' থাকলে সেটিকে 'never' করে এবং মূল বিশেষণ/ক্রিয়াকে তার বিপরীত শব্দে (antonym) বদলে না-বোধক করতে হয়।",
    "whyChangedBn": "শুধু 'never' বসালে অর্থ উল্টে যেত; তাই অর্থ ঠিক রাখতে 'always → never' এর সাথে অবশ্যই বিপরীত শব্দ বসাতে হয়।",
    "trapNoteBn": "'encourage → discourage', 'dislikes → likes', 'enjoyable → unpleasant', 'punctual → late'।",
    "count": 4,
    "examples": [
      {
        "id": "rN6_2",
        "orderInRule": 1,
        "sourceSection": "rN6",
        "sourceNo": 2,
        "ref": "4 (c) Cumilla-2026",
        "shortAnswer": "never discourage",
        "questionText": "Her parents always encourage her to read more books.",
        "answerText": "Her parents never discourage her from reading more books.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Her parents "
          },
          {
            "t": "mk",
            "w": "always encourage",
            "pos": "always + verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " her to read more books."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Her parents "
          },
          {
            "t": "mk",
            "w": "never discourage",
            "pos": "never + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " her from reading more books."
          }
        ],
        "questionBn": "তার বাবা-মা সবসময় তাকে আরও বই পড়তে উত্সাহিত করেন।",
        "answerBn": "তার বাবা-মা তাকে বেশি বই পড়তে নিরুৎসাহিত করেন না।",
        "pdfAlts": [
          {
            "text": "Her parents never discourage her to read more books.",
            "note": ""
          }
        ],
        "explanationBn": "'always' → 'never' এবং 'encourage'-এর বিপরীত 'discourage' (সাথে preposition 'from reading') বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_4",
        "orderInRule": 2,
        "sourceSection": "rN6",
        "sourceNo": 4,
        "ref": "6 (h) Sylhet-2026",
        "shortAnswer": "never likes",
        "questionText": "The creator always dislikes a liar.",
        "answerText": "The creator never likes a liar.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The creator "
          },
          {
            "t": "mk",
            "w": "always dislikes",
            "pos": "always + verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " a liar."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The creator "
          },
          {
            "t": "mk",
            "w": "never likes",
            "pos": "never + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " a liar."
          }
        ],
        "questionBn": "সৃষ্টিকর্তা সবসময় মিথ্যাবাদীকে অপছন্দ করেন।",
        "answerBn": "সৃষ্টিকর্তা কখনো মিথ্যাবাদীকে পছন্দ করেন না।",
        "pdfAlts": [],
        "explanationBn": "'always' → 'never' এবং 'dislikes'-এর বিপরীত 'likes' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_13",
        "orderInRule": 3,
        "sourceSection": "rN6",
        "sourceNo": 13,
        "ref": "25 (a) Dinajpur-2024",
        "shortAnswer": "never unpleasant",
        "questionText": "A journey by train is always enjoyable.",
        "answerText": "A journey by train is never unpleasant.",
        "questionTokens": [
          {
            "t": "text",
            "v": "A journey by train is "
          },
          {
            "t": "mk",
            "w": "always enjoyable",
            "pos": "always + adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "A journey by train is "
          },
          {
            "t": "mk",
            "w": "never unpleasant",
            "pos": "never + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "ট্রেনে ভ্রমণ সবসময়ই উপভোগ্য।",
        "answerBn": "ট্রেনে ভ্রমণ কখনই অপ্রীতিকর নয়।",
        "pdfAlts": [
          {
            "text": "A journey by train is never boring/monotonous.",
            "note": ""
          }
        ],
        "explanationBn": "'always' → 'never' এবং 'enjoyable'-এর বিপরীত 'unpleasant' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_19",
        "orderInRule": 4,
        "sourceSection": "rN6",
        "sourceNo": 19,
        "ref": "32 (f) Sylhet-2023",
        "shortAnswer": "never late",
        "questionText": "My friend is always punctual.",
        "answerText": "My friend is never late.",
        "questionTokens": [
          {
            "t": "text",
            "v": "My friend is "
          },
          {
            "t": "mk",
            "w": "always punctual",
            "pos": "always + adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "My friend is "
          },
          {
            "t": "mk",
            "w": "never late",
            "pos": "never + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "আমার বন্ধু সবসময় সময়নিষ্ঠ.",
        "answerBn": "আমার বন্ধু কখনো দেরি করে না।",
        "pdfAlts": [],
        "explanationBn": "'always' → 'never' এবং 'punctual'-এর বিপরীত 'late' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "N10",
    "code": "N-10",
    "targetType": "negative",
    "directionLabel": "Affirmative → Negative",
    "title": "বিপরীত শব্দ (Antonym) + not / do not",
    "pdfSection": "Affirmative to Negative",
    "pdfRule": "Rule 9",
    "pdfPage": "বইয়ের Rule 10, 15",
    "formula": "Aux/modal + word → Aux/modal + not + antonym | V → do/does/did not + antonym",
    "summaryBn": "মূল শব্দের আগে 'not' (বা 'do/does not') বসিয়ে সেই মূল শব্দটিকে তার বিপরীত শব্দে (antonym) পরিবর্তন করতে হয়।",
    "whyChangedBn": "অর্থ অক্ষুণ্ণ রেখে Affirmative বাক্যকে Negative করার এটি সবচেয়ে সাধারণ পদ্ধতি (ডবল নেগেটিভ প্রভাব)।",
    "trapNoteBn": "'sincere → not insincere' (rA1_2) এবং 'lives together → does not live alone' (rA1_6) মূল HTML-এ ভুলভাবে Negative→Affirmative অংশে ছিল; এখানে সঠিক জায়গায় আনা হয়েছে।",
    "count": 21,
    "examples": [
      {
        "id": "rN6_3",
        "orderInRule": 1,
        "sourceSection": "rN6",
        "sourceNo": 3,
        "ref": "4 (f) Cumilla-2026",
        "shortAnswer": "do not like",
        "questionText": "Her friends dislike that work very much.",
        "answerText": "Her friends do not like that work at all.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Her friends "
          },
          {
            "t": "mk",
            "w": "dislike",
            "pos": "verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " that work "
          },
          {
            "t": "mk",
            "w": "very much",
            "pos": "adv",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Her friends "
          },
          {
            "t": "mk",
            "w": "do not like",
            "pos": "do not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " that work "
          },
          {
            "t": "mk",
            "w": "at all",
            "pos": "at all",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "তার বন্ধুরা এই কাজটি খুব অপছন্দ করে।",
        "answerBn": "তার বন্ধুরা এই কাজটি মোটেই পছন্দ করে না।",
        "pdfAlts": [],
        "explanationBn": "'dislike' → 'do not like' এবং শেষে 'very much' → 'at all' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_6",
        "orderInRule": 2,
        "sourceSection": "rN6",
        "sourceNo": 6,
        "ref": "14 (a) Chattogram-2025",
        "shortAnswer": "not a blessing",
        "questionText": "War is a curse for the human civilization.",
        "answerText": "War is not a blessing for the human civilization.",
        "questionTokens": [
          {
            "t": "text",
            "v": "War is a "
          },
          {
            "t": "mk",
            "w": "curse",
            "pos": "noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " for the human civilization."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "War is "
          },
          {
            "t": "mk",
            "w": "not a blessing",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " for the human civilization."
          }
        ],
        "questionBn": "যুদ্ধ মানব সভ্যতার জন্য অভিশাপ।",
        "answerBn": "যুদ্ধ মানব সভ্যতার জন্য আশীর্বাদ নয়।",
        "pdfAlts": [
          {
            "text": "War is not a boon for the human civilization.",
            "note": "PDF-এ: boon/blessing ('blessing' HTML-এ মিল আছে"
          }
        ],
        "explanationBn": "'a curse' বদলে 'not a blessing' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_7",
        "orderInRule": 3,
        "sourceSection": "rN6",
        "sourceNo": 7,
        "ref": "15 (b) Sylhet-2025",
        "shortAnswer": "not a simple",
        "questionText": "However, being a successful man is a complicated task.",
        "answerText": "However, being a successful man is not a simple task.",
        "questionTokens": [
          {
            "t": "text",
            "v": "However, being a successful man is a "
          },
          {
            "t": "mk",
            "w": "complicated",
            "pos": "adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " task."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "However, being a successful man is "
          },
          {
            "t": "mk",
            "w": "not a simple",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " task."
          }
        ],
        "questionBn": "তবে একজন সফল মানুষ হওয়া একটি জটিল কাজ।",
        "answerBn": "তবে একজন সফল মানুষ হওয়া সহজ কাজ নয়।",
        "pdfAlts": [
          {
            "text": "However, being a successful man is not an easy task.",
            "note": "PDF-এ: easy/simple ('simple' HTML-এ মিল আছে"
          }
        ],
        "explanationBn": "'a complicated task' বদলে 'not a simple task' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_8",
        "orderInRule": 4,
        "sourceSection": "rN6",
        "sourceNo": 8,
        "ref": "16 (h) Barishal-2025",
        "shortAnswer": "not destroy",
        "questionText": "So, we should save the useful forest.",
        "answerText": "So, we should not destroy the useful forest.",
        "questionTokens": [
          {
            "t": "text",
            "v": "So, we should "
          },
          {
            "t": "mk",
            "w": "save",
            "pos": "verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " the useful forest."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "So, we should "
          },
          {
            "t": "mk",
            "w": "not destroy",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " the useful forest."
          }
        ],
        "questionBn": "সুতরাং, আমাদের দরকারী বন সংরক্ষণ করা উচিত.",
        "answerBn": "সুতরাং, আমাদের দরকারী বন ধ্বংস করা উচিত নয়।",
        "pdfAlts": [
          {
            "text": "So, we should not harm/ruin the useful forest.",
            "note": "PDF-এ: harm/ruin/destroy ('destroy' HTML-এ মিল আছে"
          }
        ],
        "explanationBn": "'save'-এর বিপরীত 'destroy' নিয়ে 'should not destroy' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_10",
        "orderInRule": 5,
        "sourceSection": "rN6",
        "sourceNo": 10,
        "ref": "20 (h) Rajshahi-2024",
        "shortAnswer": "not wet and rainy",
        "questionText": "Our winter is dry and rainless.",
        "answerText": "Our winter is not wet and rainy.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Our winter is "
          },
          {
            "t": "mk",
            "w": "dry and rainless",
            "pos": "adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Our winter is "
          },
          {
            "t": "mk",
            "w": "not wet and rainy",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "আমাদের শীত শুষ্ক এবং বৃষ্টিহীন।",
        "answerBn": "আমাদের শীত বৃষ্টি ভেজা নয়।",
        "pdfAlts": [
          {
            "text": "Our winter is neither moist nor rainy.",
            "note": ""
          },
          {
            "text": "Our winter is not only dry but also rainless.",
            "note": ""
          }
        ],
        "explanationBn": "'dry' → 'wet' ও 'rainless' → 'rainy' করে 'not wet and rainy' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_11",
        "orderInRule": 6,
        "sourceSection": "rN6",
        "sourceNo": 11,
        "ref": "22 (d) Cumilla-2024",
        "shortAnswer": "not seem easy",
        "questionText": "Initially the questions may seem difficult.",
        "answerText": "Initially the questions may not seem easy.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Initially the questions may seem "
          },
          {
            "t": "mk",
            "w": "difficult",
            "pos": "adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Initially the questions may "
          },
          {
            "t": "mk",
            "w": "not seem easy",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "প্রাথমিকভাবে প্রশ্নগুলো কঠিন মনে হতে পারে।",
        "answerBn": "প্রাথমিকভাবে প্রশ্নগুলো সহজ মনে নাও হতে পারে।",
        "pdfAlts": [],
        "explanationBn": "'difficult'-এর বিপরীত 'easy' নিয়ে 'may not seem easy' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_12",
        "orderInRule": 7,
        "sourceSection": "rN6",
        "sourceNo": 12,
        "ref": "24 (f) Barishal-2024",
        "shortAnswer": "not left unused",
        "questionText": "The river is used for different purposes.",
        "answerText": "The river is not left unused for different purposes.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The river is "
          },
          {
            "t": "mk",
            "w": "used",
            "pos": "V3",
            "ans": false
          },
          {
            "t": "text",
            "v": " for different purposes."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The river is "
          },
          {
            "t": "mk",
            "w": "not left unused",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " for different purposes."
          }
        ],
        "questionBn": "নদী বিভিন্ন কাজে ব্যবহৃত হয়।",
        "answerBn": "নদীটিকে বিভিন্ন কাজে অব্যবহৃত রাখা হয় না।",
        "pdfAlts": [
          {
            "text": "The river is not used for a single purpose only.",
            "note": ""
          }
        ],
        "explanationBn": "Passive 'is used' বদলে 'is not left unused' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_15",
        "orderInRule": 8,
        "sourceSection": "rN6",
        "sourceNo": 15,
        "ref": "28 (g) Rajshahi-2023",
        "shortAnswer": "are not unable to",
        "questionText": "By reading newspaper, we can enrich our knowledge.",
        "answerText": "By reading newspaper, we are not unable to enrich our knowledge.",
        "questionTokens": [
          {
            "t": "text",
            "v": "By reading newspaper, we "
          },
          {
            "t": "mk",
            "w": "can",
            "pos": "modal",
            "ans": false
          },
          {
            "t": "text",
            "v": " enrich our knowledge."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "By reading newspaper, we "
          },
          {
            "t": "mk",
            "w": "are not unable to",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " enrich our knowledge."
          }
        ],
        "questionBn": "সংবাদপত্র পড়ে আমরা আমাদের জ্ঞানকে সমৃদ্ধ করতে পারি।",
        "answerBn": "সংবাদপত্র পড়ে আমরা আমাদের জ্ঞানকে সমৃদ্ধ করতে পারি না।",
        "pdfAlts": [
          {
            "text": "Without reading newspaper, we cannot enrich our knowledge.",
            "note": ""
          }
        ],
        "explanationBn": "'can enrich' বদলে সমার্থক ডবল-নেগেটিভ 'are not unable to enrich' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_17",
        "orderInRule": 9,
        "sourceSection": "rN6",
        "sourceNo": 17,
        "ref": "30 (a) Cumilla-2023",
        "shortAnswer": "not ungrateful",
        "questionText": "We are grateful to the freedom fighters.",
        "answerText": "We are not ungrateful to the freedom fighters.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We are "
          },
          {
            "t": "mk",
            "w": "grateful",
            "pos": "adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " to the freedom fighters."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We are "
          },
          {
            "t": "mk",
            "w": "not ungrateful",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " to the freedom fighters."
          }
        ],
        "questionBn": "আমরা মুক্তিযোদ্ধাদের কাছে কৃতজ্ঞ।",
        "answerBn": "আমরা মুক্তিযোদ্ধাদের প্রতি অকৃতজ্ঞ নই।",
        "pdfAlts": [],
        "explanationBn": "'grateful'-এর বিপরীত 'ungrateful' নিয়ে 'are not ungrateful' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_18",
        "orderInRule": 10,
        "sourceSection": "rN6",
        "sourceNo": 18,
        "ref": "31 (j) Chattogram-2023",
        "shortAnswer": "not insincere",
        "questionText": "The government is sincere in removing this crime.",
        "answerText": "The government is not insincere in removing this crime.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The government is "
          },
          {
            "t": "mk",
            "w": "sincere",
            "pos": "adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " in removing this crime."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The government is "
          },
          {
            "t": "mk",
            "w": "not insincere",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " in removing this crime."
          }
        ],
        "questionBn": "সরকার এ অপরাধ দূর করতে আন্তরিক।",
        "answerBn": "সরকার এই অপরাধ দূর করতে উদাসীন নয়। =অবিশ্বাসী না",
        "pdfAlts": [],
        "explanationBn": "'sincere'-এর বিপরীত 'insincere' নিয়ে 'is not insincere' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_20",
        "orderInRule": 11,
        "sourceSection": "rN6",
        "sourceNo": 20,
        "ref": "33 (d) Barishal-2023",
        "shortAnswer": "not contain low",
        "questionText": "It contains high calories.",
        "answerText": "It does not contain low calories.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "contains high",
            "pos": "verb + adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " calories."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "does not contain low",
            "pos": "does not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " calories."
          }
        ],
        "questionBn": "এতে উচ্চ ক্যালোরি রয়েছে।",
        "answerBn": "এতে কম ক্যালোরি থাকে না।",
        "pdfAlts": [],
        "explanationBn": "'high'-এর বিপরীত 'low' নিয়ে 'does not contain low' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_21",
        "orderInRule": 12,
        "sourceSection": "rN6",
        "sourceNo": 21,
        "ref": "33 (f) Barishal-2023",
        "shortAnswer": "not at all scarce",
        "questionText": "In summer, this fruit is very available.",
        "answerText": "In summer, this fruit is not at all scarce.",
        "questionTokens": [
          {
            "t": "text",
            "v": "In summer, this fruit is "
          },
          {
            "t": "mk",
            "w": "very available",
            "pos": "very + adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "In summer, this fruit is "
          },
          {
            "t": "mk",
            "w": "not at all scarce",
            "pos": "not at all + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "গ্রীষ্মকালে এই ফলটি খুব পাওয়া যায়।",
        "answerBn": "গ্রীষ্মকালে এই ফলটি একেবারেই দুষ্প্রাপ্য নয়।",
        "pdfAlts": [
          {
            "text": "In summer, this fruit is not unavailable at all.",
            "note": ""
          }
        ],
        "explanationBn": "'very available' বদলে 'not at all scarce' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_22",
        "orderInRule": 13,
        "sourceSection": "rN6",
        "sourceNo": 22,
        "ref": "34 (a) Dinajpur-2023",
        "shortAnswer": "not incapable of opening",
        "questionText": "Honesty can open a door of peace before a person.",
        "answerText": "Honesty is not incapable of opening a door of peace before a person.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Honesty "
          },
          {
            "t": "mk",
            "w": "can open",
            "pos": "modal + verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " a door of peace before a person."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Honesty "
          },
          {
            "t": "mk",
            "w": "is not incapable of opening",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " a door of peace before a person."
          }
        ],
        "questionBn": "সততা একজন মানুষের সামনে শান্তির দরজা খুলে দিতে পারে।",
        "answerBn": "সততা একজন ব্যক্তির সামনে শান্তির দরজা খুলতে অক্ষম নয়।",
        "pdfAlts": [
          {
            "text": "Can't honesty open a door of peace before a person?",
            "note": "PDF-এ এই বিকল্পটি Interrogative রূপে দেওয়া হয়েছে"
          },
          {
            "text": "Dishonesty can't open a door of peace before a person.",
            "note": ""
          }
        ],
        "explanationBn": "'can open' বদলে 'is not incapable of opening' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_23",
        "orderInRule": 14,
        "sourceSection": "rN6",
        "sourceNo": 23,
        "ref": "36 (f) Dhaka-2016",
        "shortAnswer": "not often",
        "questionText": "This habit is rarely disliked.",
        "answerText": "This habit is not often disliked.",
        "questionTokens": [
          {
            "t": "text",
            "v": "This habit is "
          },
          {
            "t": "mk",
            "w": "rarely",
            "pos": "adv",
            "ans": false
          },
          {
            "t": "text",
            "v": " disliked."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "This habit is "
          },
          {
            "t": "mk",
            "w": "not often",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " disliked."
          }
        ],
        "questionBn": "এই অভ্যাস খুব কমই অপছন্দ হয়।",
        "answerBn": "এই অভ্যাস প্রায়ই অপছন্দ হয় না।",
        "pdfAlts": [
          {
            "text": "This habit is not usually disliked.",
            "note": ""
          }
        ],
        "explanationBn": "'rarely' (কদাচিৎ) বদলে 'not often' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_24",
        "orderInRule": 15,
        "sourceSection": "rN6",
        "sourceNo": 24,
        "ref": "37 (i) Rajshahi-2016",
        "shortAnswer": "not thought to be alive",
        "questionText": "He was thought to be dead.",
        "answerText": "He was not thought to be alive.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He was thought to be "
          },
          {
            "t": "mk",
            "w": "dead",
            "pos": "adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He was "
          },
          {
            "t": "mk",
            "w": "not thought to be alive",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "তাকে মৃত বলে ধারণা করা হয়েছিল।",
        "answerBn": "তাকে জীবিত ভাবা হয়নি।",
        "pdfAlts": [],
        "explanationBn": "'dead'-এর বিপরীত 'alive' নিয়ে 'was not thought to be alive' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_25",
        "orderInRule": 16,
        "sourceSection": "rN6",
        "sourceNo": 25,
        "ref": "39 (e) Chattogram-2016",
        "shortAnswer": "not an unreal",
        "questionText": "A life with an assignment is an actual life.",
        "answerText": "A life with an assignment is not an unreal life.",
        "questionTokens": [
          {
            "t": "text",
            "v": "A life with an assignment is "
          },
          {
            "t": "mk",
            "w": "an actual",
            "pos": "adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " life."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "A life with an assignment is "
          },
          {
            "t": "mk",
            "w": "not an unreal",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " life."
          }
        ],
        "questionBn": "একটি অ্যাসাইনমেন্ট সহ একটি জীবন একটি বাস্তব জীবন।",
        "answerBn": "একটি অ্যাসাইনমেন্ট সহ একটি জীবন একটি অবাস্তব জীবন নয়।",
        "pdfAlts": [
          {
            "text": "A life without an assignment is not an actual life.",
            "note": ""
          }
        ],
        "explanationBn": "'actual'-এর বিপরীত 'unreal' নিয়ে 'is not an unreal' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_26",
        "orderInRule": 17,
        "sourceSection": "rN6",
        "sourceNo": 26,
        "ref": "40 (d) Sylhet-2016",
        "shortAnswer": "not peaceful",
        "questionText": "The village people were quarrelsome.",
        "answerText": "The village people were not peaceful.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The village people were "
          },
          {
            "t": "mk",
            "w": "quarrelsome",
            "pos": "adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The village people were "
          },
          {
            "t": "mk",
            "w": "not peaceful",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "গ্রামের মানুষ ছিল ঝগড়াটে।",
        "answerBn": "গ্রামের মানুষ শান্তিতে ছিল না। =শান্তিপূর্ণ নয়",
        "pdfAlts": [
          {
            "text": "The village people were not peace loving.",
            "note": ""
          }
        ],
        "explanationBn": "'quarrelsome'-এর বিপরীত 'peaceful' নিয়ে 'were not peaceful' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_27",
        "orderInRule": 18,
        "sourceSection": "rN6",
        "sourceNo": 27,
        "ref": "41 (i) Barishal-2016",
        "shortAnswer": "not outside",
        "questionText": "Bangladesh is in the active earthquake zone.",
        "answerText": "Bangladesh is not outside the active earthquake zone.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Bangladesh is "
          },
          {
            "t": "mk",
            "w": "in",
            "pos": "prep",
            "ans": false
          },
          {
            "t": "text",
            "v": " the active earthquake zone."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Bangladesh is "
          },
          {
            "t": "mk",
            "w": "not outside",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " the active earthquake zone."
          }
        ],
        "questionBn": "বাংলাদেশ সক্রিয় ভূমিকম্প অঞ্চলে রয়েছে।",
        "answerBn": "বাংলাদেশ সক্রিয় ভূমিকম্প অঞ্চলের বাইরে নয়।",
        "pdfAlts": [
          {
            "text": "Bangladesh is not in the inactive earthquake zone.",
            "note": ""
          }
        ],
        "explanationBn": "'in the active earthquake zone' বদলে 'not outside the active earthquake zone' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_30",
        "orderInRule": 19,
        "sourceSection": "rN6",
        "sourceNo": 30,
        "ref": "44 (c) Rajshahi-2015",
        "shortAnswer": "not left unused",
        "questionText": "Flowers are used on different occasions.",
        "answerText": "Flowers are not left unused on different occasions.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Flowers are "
          },
          {
            "t": "mk",
            "w": "used",
            "pos": "V3",
            "ans": false
          },
          {
            "t": "text",
            "v": " on different occasions."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Flowers are "
          },
          {
            "t": "mk",
            "w": "not left unused",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " on different occasions."
          }
        ],
        "questionBn": "বিভিন্ন অনুষ্ঠানে ফুল ব্যবহার করা হয়।",
        "answerBn": "বিভিন্ন অনুষ্ঠানে ফুল অব্যবহৃত থাকে না।",
        "pdfAlts": [
          {
            "text": "Flowers are not used only on a single occasion.",
            "note": ""
          }
        ],
        "explanationBn": "Passive 'Flowers are used' বদলে 'Flowers are not left unused' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_2",
        "orderInRule": 20,
        "sourceSection": "rA1",
        "sourceNo": 2,
        "ref": "2 (j) Rajshahi-2026",
        "shortAnswer": "not insincere",
        "questionText": "The Government is sincere in removing this crime.",
        "answerText": "The Government is not insincere in removing this crime.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The Government is "
          },
          {
            "t": "mk",
            "w": "sincere",
            "pos": "adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " in removing this crime."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The Government is "
          },
          {
            "t": "mk",
            "w": "not insincere",
            "pos": "not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " in removing this crime."
          }
        ],
        "questionBn": "সরকার এই অপরাধ দূর করতে আন্তরিক।",
        "answerBn": "সরকার এই অপরাধ দূর করতে উদাসীন নয়। =অবিশ্বাসী না",
        "pdfAlts": [],
        "explanationBn": "মূল HTML-এ এটি ভুলভাবে Negative→Affirmative-এ ছিল; আসলে এটি Affirmative→Negative! 'sincere' বদলে 'not insincere' করা হয়েছে।",
        "reclassifiedNote": "সংশোধন নোট: মূল HTML-এ এটি ভুলভাবে 'Negative → Affirmative' অংশে ছিল; প্রকৃতপক্ষে এটি 'Affirmative → Negative'।"
      },
      {
        "id": "rA1_6",
        "orderInRule": 21,
        "sourceSection": "rA1",
        "sourceNo": 6,
        "ref": "10 (b) Dhaka-2025",
        "shortAnswer": "does not live alone",
        "questionText": "It lives together.",
        "answerText": "It does not live alone.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "lives together",
            "pos": "verb + adv",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "does not live alone",
            "pos": "does not + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "এটি একসাথে বসবাস করে।",
        "answerBn": "এটা একা বাস করে না।",
        "pdfAlts": [
          {
            "text": "It doesn't live separately.",
            "note": "PDF-এ: doesn't live alone/separately ('alone' HTML-এ মিল আছে"
          }
        ],
        "explanationBn": "মূল HTML-এ এটি ভুলভাবে Negative→Affirmative-এ ছিল; আসলে এটি Affirmative→Negative! 'together'-এর বিপরীত 'alone' নিয়ে 'does not live alone' করা হয়েছে।",
        "reclassifiedNote": "সংশোধন নোট: মূল HTML-এ এটি ভুলভাবে 'Negative → Affirmative' অংশে ছিল; প্রকৃতপক্ষে এটি 'Affirmative → Negative'।"
      }
    ]
  },
  {
    "id": "N11",
    "code": "N-11",
    "targetType": "negative",
    "directionLabel": "Affirmative → Negative",
    "title": "বিশেষ ভাবগত না-বোধক (Idiomatic / Structural Negative)",
    "pdfSection": "Affirmative to Negative",
    "pdfRule": "Rule 10 (বিশেষ)",
    "pdfPage": "বইয়ের Rule 15",
    "formula": "am sure → have no doubt | can do anything → nothing…cannot do | V2 → did not fail to V1 | the second → none other than the second",
    "summaryBn": "যেসব বাক্যে সরাসরি এক-শব্দের বিপরীত শব্দ বসে না, সেগুলোকে প্রচলিত না-বোধক ভাবগত কাঠামো দিয়ে রূপান্তর করতে হয়।",
    "whyChangedBn": "এখানে অর্থের স্বাভাবিকতা ও শুদ্ধতা বজায় রাখতে বিশেষ না-বোধক গঠন ব্যবহার করা হয়েছে।",
    "trapNoteBn": "'did not fail to'-এর পর verb-এর base form ('call') বসবে।",
    "count": 4,
    "examples": [
      {
        "id": "rN6_14",
        "orderInRule": 1,
        "sourceSection": "rN6",
        "sourceNo": 14,
        "ref": "26 (b) Mymensingh-2024",
        "shortAnswer": "nothing … that … cannot",
        "questionText": "A corrupt person can do anything against morality.",
        "answerText": "There is nothing against morality that a corrupt person cannot do.",
        "questionTokens": [
          {
            "t": "text",
            "v": "A corrupt person "
          },
          {
            "t": "mk",
            "w": "can do anything",
            "pos": "anything",
            "ans": false
          },
          {
            "t": "text",
            "v": " against morality."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "There is nothing",
            "pos": "nothing",
            "ans": true
          },
          {
            "t": "text",
            "v": " against morality that a corrupt person "
          },
          {
            "t": "mk",
            "w": "cannot do",
            "pos": "cannot do",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "একজন দুর্নীতিবাজ ব্যক্তি নৈতিকতার বিরুদ্ধে যে কোনো কাজ করতে পারে।",
        "answerBn": "নৈতিকতার বিরুদ্ধে এমন কিছু নেই যা একজন দুর্নীতিবাজ ব্যক্তি করতে পারে না। =কিছুই না",
        "pdfAlts": [
          {
            "text": "A corrupt person can't do anything in favour of morality.",
            "note": ""
          },
          {
            "text": "A corrupt person cannot do anything beyond immorality.",
            "note": ""
          }
        ],
        "explanationBn": "'anything against morality' থাকায় 'There is nothing against morality that a corrupt person cannot do.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_16",
        "orderInRule": 2,
        "sourceSection": "rN6",
        "sourceNo": 16,
        "ref": "29 (a) Jashore-2023",
        "shortAnswer": "have no doubt",
        "questionText": "I am sure that man is the maker of his own fortune.",
        "answerText": "I have no doubt that man is the maker of his own fortune.",
        "questionTokens": [
          {
            "t": "text",
            "v": "I "
          },
          {
            "t": "mk",
            "w": "am sure",
            "pos": "be + sure",
            "ans": false
          },
          {
            "t": "text",
            "v": " that man is the maker of his own fortune."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "I "
          },
          {
            "t": "mk",
            "w": "have no doubt",
            "pos": "no doubt",
            "ans": true
          },
          {
            "t": "text",
            "v": " that man is the maker of his own fortune."
          }
        ],
        "questionBn": "আমি নিশ্চিত যে মানুষ তার নিজের ভাগ্যের নির্মাতা।",
        "answerBn": "আমার কোন সন্দেহ নেই যে মানুষ তার নিজের ভাগ্যের নির্মাতা।",
        "pdfAlts": [
          {
            "text": "I am not doubtful/unsure that man is the maker of his own fortune.",
            "note": ""
          }
        ],
        "explanationBn": "'I am sure' বদলে ভাবগত সমার্থক 'I have no doubt' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_28",
        "orderInRule": 3,
        "sourceSection": "rN6",
        "sourceNo": 28,
        "ref": "42 (b) Dinajpur-2016",
        "shortAnswer": "none other than",
        "questionText": "He was the second of his father's five sons.",
        "answerText": "He was none other than the second of his father's five sons.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "was the second",
            "pos": "was + ordinal",
            "ans": false
          },
          {
            "t": "text",
            "v": " of his father's five sons."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "was none other than the second",
            "pos": "none other than",
            "ans": true
          },
          {
            "t": "text",
            "v": " of his father's five sons."
          }
        ],
        "questionBn": "পিতার পাঁচ পুত্রের মধ্যে তিনি ছিলেন দ্বিতীয়।",
        "answerBn": "তিনি আর কেউ ছিলেন না তার পিতার পাঁচ পুত্রের মধ্যে দ্বিতীয়।",
        "pdfAlts": [
          {
            "text": "Wasn't he the second of his father's five sons?",
            "note": "⚠ PDF-এ এটি Interrogative রূপে আছে (HTML-এ Negative রূপে"
          }
        ],
        "explanationBn": "জোর দিয়ে সংখ্যাবাচক অবস্থান বোঝাতে 'none other than' ব্যবহার করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rN6_29",
        "orderInRule": 4,
        "sourceSection": "rN6",
        "sourceNo": 29,
        "ref": "42 (i) Dinajpur-2016",
        "shortAnswer": "did not fail to call",
        "questionText": "The readers called for a new edition of his famous book \"The Lyrical Ballads\" in 1800.",
        "answerText": "The readers did not fail to call for a new edition of his famous book \"The Lyrical Ballads\" in 1800.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The readers "
          },
          {
            "t": "mk",
            "w": "called for",
            "pos": "V2",
            "ans": false
          },
          {
            "t": "text",
            "v": " a new edition of his famous book \"The Lyrical Ballads\" in 1800."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The readers "
          },
          {
            "t": "mk",
            "w": "did not fail to call for",
            "pos": "did not fail to + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " a new edition of his famous book \"The Lyrical Ballads\" in 1800."
          }
        ],
        "questionBn": "পাঠকরা 1800 সালে তার বিখ্যাত বই \"দ্য লিরিক্যাল ব্যালাডস\" এর একটি নতুন সংস্করণের জন্য আহ্বান জানান।",
        "answerBn": "পাঠকরা 1800 সালে তার বিখ্যাত বই \"দ্য লিরিক্যাল ব্যালাডস\" এর একটি নতুন সংস্করণের জন্য আহ্বান জানাতে ব্যর্থ হননি।",
        "pdfAlts": [
          {
            "text": "The readers could not but call for a new edition of his famous book \"The Lyrical Ballads\" in 1800.",
            "note": ""
          }
        ],
        "explanationBn": "Past verb 'called for' বদলে 'did not fail to call for' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "A1",
    "code": "A-01",
    "targetType": "affirmative",
    "directionLabel": "Negative → Affirmative",
    "title": "not / do not + শব্দ → বিপরীত শব্দ (Antonym)",
    "pdfSection": "Negative to Affirmative",
    "pdfRule": "Rule 1",
    "pdfPage": "বইয়ের Rule 10, 15",
    "formula": "not/do not/could not + word → affirmative antonym",
    "summaryBn": "'not / don't / could not' তুলে দিয়ে মূল adjective/verb/noun-টিকে তার উপযুক্ত বিপরীত শব্দে (antonym) রূপান্তর করতে হয়।",
    "whyChangedBn": "না-বোধক বাক্যকে অর্থ অক্ষুণ্ণ রেখে হ্যাঁ-বোধক করতে 'not' বাদ দিয়ে বিপরীত শব্দ ব্যবহার করা হয়েছে।",
    "trapNoteBn": "'not an easy' → 'a difficult' হলে 'an' বদলে 'a' হবে; আর 'unsafe' শুরু হওয়ায় article না থাকলে সরাসরি 'unsafe' বসবে।",
    "count": 16,
    "examples": [
      {
        "id": "rA1_3",
        "orderInRule": 1,
        "sourceSection": "rA1",
        "sourceNo": 3,
        "ref": "4 (j) Cumilla-2026",
        "shortAnswer": "continue",
        "questionText": "However, she should not give up her good habit.",
        "answerText": "However, she should continue her good habit.",
        "questionTokens": [
          {
            "t": "text",
            "v": "However, she "
          },
          {
            "t": "mk",
            "w": "should not give up",
            "pos": "not + phrasal verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " her good habit."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "However, she "
          },
          {
            "t": "mk",
            "w": "should continue",
            "pos": "antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " her good habit."
          }
        ],
        "questionBn": "যাইহোক, তার ভাল অভ্যাস ছেড়ে দেওয়া উচিত নয়।",
        "answerBn": "যাইহোক, তার ভাল অভ্যাস চালিয়ে যাওয়া উচিত।",
        "pdfAlts": [],
        "explanationBn": "'not give up' (ছেড়ে দেওয়া উচিত নয়) বদলে 'continue' (চালিয়ে যাওয়া উচিত) করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_5",
        "orderInRule": 2,
        "sourceSection": "rA1",
        "sourceNo": 5,
        "ref": "8 (b) Dinajpur-2026",
        "shortAnswer": "quite harmless",
        "questionText": "Birds do not harm us at all.",
        "answerText": "Birds are quite harmless to us.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Birds "
          },
          {
            "t": "mk",
            "w": "do not harm",
            "pos": "do not + verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " us "
          },
          {
            "t": "mk",
            "w": "at all",
            "pos": "at all",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Birds "
          },
          {
            "t": "mk",
            "w": "are quite harmless",
            "pos": "antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " to us."
          }
        ],
        "questionBn": "পাখিরা আমাদের কোনো ক্ষতি করে না।",
        "answerBn": "পাখি আমাদের জন্য বেশ নিরীহ।",
        "pdfAlts": [
          {
            "text": "Birds help us very much.",
            "note": ""
          }
        ],
        "explanationBn": "'do not harm ... at all' বদলে হ্যাঁ-বোধক 'are quite harmless' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_7",
        "orderInRule": 3,
        "sourceSection": "rA1",
        "sourceNo": 7,
        "ref": "11 (c) Rajshahi-2025; Chattogram-2017; Sylhet-2024",
        "shortAnswer": "difficult",
        "questionText": "It is not an easy thing.",
        "answerText": "It is a difficult thing.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "not an easy",
            "pos": "not + adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " thing."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "a difficult",
            "pos": "antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " thing."
          }
        ],
        "questionBn": "এটি একটি সহজ জিনিস নয়.",
        "answerBn": "এটা একটা কঠিন বিষয়।",
        "pdfAlts": [
          {
            "text": "It is a tough thing.",
            "note": "PDF-এ: difficult/tough ('difficult' HTML-এ মিল আছে"
          }
        ],
        "explanationBn": "'not an easy' বদলে 'a difficult' (consonant ধ্বনির কারণে 'a') করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_8",
        "orderInRule": 4,
        "sourceSection": "rA1",
        "sourceNo": 8,
        "ref": "12 (b) Jashore-2025",
        "shortAnswer": "difficult",
        "questionText": "It is not an easy task.",
        "answerText": "It is a difficult task.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "not an easy",
            "pos": "not + adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " task."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "a difficult",
            "pos": "antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " task."
          }
        ],
        "questionBn": "এটি একটি সহজ কাজ নয়.",
        "answerBn": "এটি একটি কঠিন কাজ।",
        "pdfAlts": [
          {
            "text": "It is a tough task.",
            "note": "PDF-এ: tough/difficult ('difficult' HTML-এ মিল আছে"
          }
        ],
        "explanationBn": "'not an easy task' বদলে 'a difficult task' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_9",
        "orderInRule": 5,
        "sourceSection": "rA1",
        "sourceNo": 9,
        "ref": "14 (b) Chattogram-2025",
        "shortAnswer": "destructive",
        "questionText": "It is not constructive.",
        "answerText": "It is destructive.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "not constructive",
            "pos": "not + adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "destructive",
            "pos": "antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "এটা গঠনমূলক নয়।",
        "answerBn": "এটা ধ্বংসাত্মক।",
        "pdfAlts": [],
        "explanationBn": "'not constructive'-এর বিপরীত 'destructive' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_10",
        "orderInRule": 6,
        "sourceSection": "rA1",
        "sourceNo": 10,
        "ref": "17 (a) Dinajpur-2025",
        "shortAnswer": "foreign",
        "questionText": "English is not a native language.",
        "answerText": "English is a foreign language.",
        "questionTokens": [
          {
            "t": "text",
            "v": "English is "
          },
          {
            "t": "mk",
            "w": "not a native",
            "pos": "not + adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " language."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "English is "
          },
          {
            "t": "mk",
            "w": "a foreign",
            "pos": "antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " language."
          }
        ],
        "questionBn": "ইংরেজি একটি স্থানীয় ভাষা নয়।",
        "answerBn": "ইংরেজি একটি বিদেশী ভাষা।",
        "pdfAlts": [],
        "explanationBn": "'not a native' বদলে 'a foreign' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_11",
        "orderInRule": 7,
        "sourceSection": "rA1",
        "sourceNo": 11,
        "ref": "17 (i) Dinajpur-2025",
        "shortAnswer": "make the best use of",
        "questionText": "So, we should not waste time.",
        "answerText": "So, we should make the best use of time.",
        "questionTokens": [
          {
            "t": "text",
            "v": "So, we "
          },
          {
            "t": "mk",
            "w": "should not waste",
            "pos": "not + verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " time."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "So, we "
          },
          {
            "t": "mk",
            "w": "should make the best use of",
            "pos": "antonym phrase",
            "ans": true
          },
          {
            "t": "text",
            "v": " time."
          }
        ],
        "questionBn": "সুতরাং, আমাদের সময় নষ্ট করা উচিত নয়।",
        "answerBn": "সুতরাং, আমাদের উচিত সময়ের সর্বোত্তম ব্যবহার করা।",
        "pdfAlts": [
          {
            "text": "So, we should make the proper use of time.",
            "note": ""
          }
        ],
        "explanationBn": "'not waste time' বদলে সমার্থক 'make the best use of time' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_12",
        "orderInRule": 8,
        "sourceSection": "rA1",
        "sourceNo": 12,
        "ref": "18 (e) Mymensingh-2025",
        "shortAnswer": "pessimistic",
        "questionText": "Most of the people are not optimistic.",
        "answerText": "Most of the people are pessimistic.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Most of the people are "
          },
          {
            "t": "mk",
            "w": "not optimistic",
            "pos": "not + adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Most of the people are "
          },
          {
            "t": "mk",
            "w": "pessimistic",
            "pos": "antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "অধিকাংশ মানুষ আশাবাদী নয়।",
        "answerBn": "বেশিরভাগ মানুষই হতাশাবাদী।",
        "pdfAlts": [],
        "explanationBn": "'not optimistic'-এর বিপরীত 'pessimistic' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_13",
        "orderInRule": 9,
        "sourceSection": "rA1",
        "sourceNo": 13,
        "ref": "21 (e) Jashore-2024",
        "shortAnswer": "unsafe",
        "questionText": "Surface water is not safe for drinking.",
        "answerText": "Surface water is unsafe for drinking.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Surface water is "
          },
          {
            "t": "mk",
            "w": "not safe",
            "pos": "not + adj",
            "ans": false
          },
          {
            "t": "text",
            "v": " for drinking."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Surface water is "
          },
          {
            "t": "mk",
            "w": "unsafe",
            "pos": "antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " for drinking."
          }
        ],
        "questionBn": "ভূপৃষ্ঠের পানি পানের জন্য নিরাপদ নয়।",
        "answerBn": "ভূপৃষ্ঠের পানি পানের জন্য অনিরাপদ।",
        "pdfAlts": [],
        "explanationBn": "'not safe'-এর বিপরীত 'unsafe' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_14",
        "orderInRule": 10,
        "sourceSection": "rA1",
        "sourceNo": 14,
        "ref": "22 (g) Cumilla-2024",
        "shortAnswer": "avoid writing",
        "questionText": "A student should not write irrelevant answers.",
        "answerText": "A student should avoid writing irrelevant answers.",
        "questionTokens": [
          {
            "t": "text",
            "v": "A student "
          },
          {
            "t": "mk",
            "w": "should not write",
            "pos": "not + verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " irrelevant answers."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "A student "
          },
          {
            "t": "mk",
            "w": "should avoid writing",
            "pos": "antonym + V-ing",
            "ans": true
          },
          {
            "t": "text",
            "v": " irrelevant answers."
          }
        ],
        "questionBn": "একজন শিক্ষার্থীর অপ্রাসঙ্গিক উত্তর লেখা উচিত নয়।",
        "answerBn": "একজন শিক্ষার্থীকে অপ্রাসঙ্গিক উত্তর লেখা থেকে বিরত থাকতে হবে।",
        "pdfAlts": [
          {
            "text": "A student should write relevant answers.",
            "note": ""
          }
        ],
        "explanationBn": "'not write' বদলে 'avoid writing' (avoid-এর পর V-ing) করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_16",
        "orderInRule": 11,
        "sourceSection": "rA1",
        "sourceNo": 16,
        "ref": "24 (j) Barishal-2024",
        "shortAnswer": "save",
        "questionText": "We should not destroy the river.",
        "answerText": "We should save the river.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "should not destroy",
            "pos": "not + verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " the river."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "should save",
            "pos": "antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " the river."
          }
        ],
        "questionBn": "আমাদের নদী ধ্বংস করা উচিত নয়।",
        "answerBn": "নদীকে বাঁচাতে হবে। =সংরক্ষণ",
        "pdfAlts": [
          {
            "text": "We should protect the river.",
            "note": ""
          }
        ],
        "explanationBn": "'not destroy'-এর বিপরীত 'save' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_17",
        "orderInRule": 12,
        "sourceSection": "rA1",
        "sourceNo": 17,
        "ref": "25 (c) Dinajpur-2024",
        "shortAnswer": "pleasant",
        "questionText": "It is not unpleasant.",
        "answerText": "It is pleasant.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "not unpleasant",
            "pos": "not + adj",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "pleasant",
            "pos": "antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "এটা অপ্রীতিকর নয়.",
        "answerBn": "এটা আনন্দদায়ক.",
        "pdfAlts": [],
        "explanationBn": "'not unpleasant' বদলে হ্যাঁ-বোধক 'pleasant' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_18",
        "orderInRule": 13,
        "sourceSection": "rA1",
        "sourceNo": 18,
        "ref": "26 (c) Mymensingh-2024",
        "shortAnswer": "dislike",
        "questionText": "People don't like a corrupt person.",
        "answerText": "People dislike a corrupt person.",
        "questionTokens": [
          {
            "t": "text",
            "v": "People "
          },
          {
            "t": "mk",
            "w": "don't like",
            "pos": "don't + verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " a corrupt person."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "People "
          },
          {
            "t": "mk",
            "w": "dislike",
            "pos": "antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " a corrupt person."
          }
        ],
        "questionBn": "দুর্নীতিবাজকে মানুষ পছন্দ করে না।",
        "answerBn": "দুর্নীতিবাজকে মানুষ অপছন্দ করে।",
        "pdfAlts": [
          {
            "text": "People hate a corrupt person.",
            "note": "PDF-এ: dislike/hate ('dislike' HTML-এ মিল আছে"
          }
        ],
        "explanationBn": "'don't like' বদলে সরাসরি 'dislike' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_19",
        "orderInRule": 14,
        "sourceSection": "rA1",
        "sourceNo": 19,
        "ref": "26 (j) Mymensingh-2024",
        "shortAnswer": "together",
        "questionText": "We should not work alone to make Bangladesh a corruption free country.",
        "answerText": "We should work together to make Bangladesh a corruption free country.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We should "
          },
          {
            "t": "mk",
            "w": "not work alone",
            "pos": "not + adv",
            "ans": false
          },
          {
            "t": "text",
            "v": " to make Bangladesh a corruption free country."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We should "
          },
          {
            "t": "mk",
            "w": "work together",
            "pos": "antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " to make Bangladesh a corruption free country."
          }
        ],
        "questionBn": "বাংলাদেশকে দুর্নীতিমুক্ত দেশ হিসেবে গড়ে তুলতে আমাদের একা কাজ করা উচিত নয়।",
        "answerBn": "বাংলাদেশকে দুর্নীতিমুক্ত দেশ হিসেবে গড়ে তুলতে ঐক্যবদ্ধভাবে কাজ করতে হবে। =একসাথে",
        "pdfAlts": [],
        "explanationBn": "'not work alone' বদলে 'work together' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_20",
        "orderInRule": 15,
        "sourceSection": "rA1",
        "sourceNo": 20,
        "ref": "29 (b) Jashore-2023",
        "shortAnswer": "little",
        "questionText": "He has not much money left.",
        "answerText": "He has little money left.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He has "
          },
          {
            "t": "mk",
            "w": "not much",
            "pos": "not + quantifier",
            "ans": false
          },
          {
            "t": "text",
            "v": " money left."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He has "
          },
          {
            "t": "mk",
            "w": "little",
            "pos": "antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " money left."
          }
        ],
        "questionBn": "তার কাছে বেশি টাকা অবশিষ্ট নেই।",
        "answerBn": "তার সামান্য টাকা বাকি আছে।",
        "pdfAlts": [
          {
            "text": "He has a little money left.",
            "note": ""
          }
        ],
        "explanationBn": "'not much money' বদলে 'little money' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_23",
        "orderInRule": 16,
        "sourceSection": "rA1",
        "sourceNo": 23,
        "ref": "37 (e) Rajshahi-2016",
        "shortAnswer": "failed to",
        "questionText": "The later could not climb up a tree.",
        "answerText": "The latter failed to climb up a tree.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The later "
          },
          {
            "t": "mk",
            "w": "could not climb",
            "pos": "could not + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " up a tree."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The latter "
          },
          {
            "t": "mk",
            "w": "failed to climb",
            "pos": "antonym + to V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " up a tree."
          }
        ],
        "questionBn": "পরে আর গাছে উঠতে পারেননি।",
        "answerBn": "পরেরটি একটি গাছে উঠতে ব্যর্থ হয়েছিল।",
        "pdfAlts": [
          {
            "text": "The later was unable to climb up a tree.",
            "note": "মূল PDF-এ 'later' ছাপা হয়েছে (সঠিক: 'latter'"
          }
        ],
        "explanationBn": "'could not climb' বদলে 'failed to climb' (এবং বানান 'later' → 'latter' সংশোধন) করা হয়েছে।",
        "reclassifiedNote": "সংশোধন নোট: প্রশ্নে মুদ্রিত 'later'-এর সঠিক বানান 'latter' (উত্তরে তা ঠিক করা হয়েছে)।"
      }
    ]
  },
  {
    "id": "A2",
    "code": "A-02",
    "targetType": "affirmative",
    "directionLabel": "Negative → Affirmative",
    "title": "not … without → only with",
    "pdfSection": "Negative to Affirmative",
    "pdfRule": "Rule 1 (শর্ত)",
    "pdfPage": "বইয়ের Rule 15",
    "formula": "not + V3 + without + noun → V3 + only with + noun",
    "summaryBn": "'not ... without' (ছাড়া নয়) থাকলে 'not' ও 'without' তুলে দিয়ে 'only with' (কেবল … এর সাথে) বসাতে হয়।",
    "whyChangedBn": "'চেষ্টা ছাড়া নিশ্চিত নয়' কথাটিকে হ্যাঁ-বোধক রূপে 'কেবল চেষ্টার সাথেই নিশ্চিত' করা হয়েছে।",
    "trapNoteBn": "দুটি না-বোধক অংশ ('not' ও 'without') একসাথে তুলে দিতে হবে।",
    "count": 1,
    "examples": [
      {
        "id": "rA1_1",
        "orderInRule": 1,
        "sourceSection": "rA1",
        "sourceNo": 1,
        "ref": "1 (g) Dhaka-2026",
        "shortAnswer": "only with",
        "questionText": "Success is not assured without effort.",
        "answerText": "Success is assured only with effort.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Success is "
          },
          {
            "t": "mk",
            "w": "not assured without",
            "pos": "not … without",
            "ans": false
          },
          {
            "t": "text",
            "v": " effort."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Success is "
          },
          {
            "t": "mk",
            "w": "assured only with",
            "pos": "only with",
            "ans": true
          },
          {
            "t": "text",
            "v": " effort."
          }
        ],
        "questionBn": "পরিশ্রম ছাড়া সাফল্য নিশ্চিত নয়।",
        "answerBn": "সাফল্য শুধুমাত্র প্রচেষ্টার দ্বারা নিশ্চিত করা হয়.",
        "pdfAlts": [
          {
            "text": "Success is assured through effort.",
            "note": ""
          }
        ],
        "explanationBn": "'not assured without effort' বদলে দুটি না-বোধক তুলে 'assured only with effort' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "A3",
    "code": "A-03",
    "targetType": "affirmative",
    "directionLabel": "Negative → Affirmative",
    "title": "never + শব্দ → always + বিপরীত শব্দ",
    "pdfSection": "Negative to Affirmative",
    "pdfRule": "Rule 2",
    "pdfPage": "বইয়ের Rule 10",
    "formula": "never + word → always + antonym",
    "summaryBn": "'never' থাকলে সেটিকে 'always' করে এবং মূল verb-টিকে বিপরীত শব্দে ('tell a lie → avoid telling a lie', 'forget → remember') বদলাতে হয়।",
    "whyChangedBn": "'কখনোই ভুলো না' = 'সবসময় মনে রাখো'—তাই 'never → always' ও antonym দুটোই প্রয়োজন।",
    "trapNoteBn": "Passive বাক্যে ('will never be forgotten') বিপরীত verb-টিও passive রূপে ('will always be remembered') বসবে।",
    "count": 3,
    "examples": [
      {
        "id": "rA1_4",
        "orderInRule": 1,
        "sourceSection": "rA1",
        "sourceNo": 4,
        "ref": "6 (j) Sylhet-2026",
        "shortAnswer": "always avoid telling",
        "questionText": "So, we should never tell a lie.",
        "answerText": "So, we should always avoid telling a lie.",
        "questionTokens": [
          {
            "t": "text",
            "v": "So, we should "
          },
          {
            "t": "mk",
            "w": "never tell",
            "pos": "never + verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " a lie."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "So, we should "
          },
          {
            "t": "mk",
            "w": "always avoid telling",
            "pos": "always + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " a lie."
          }
        ],
        "questionBn": "সুতরাং, আমাদের কখনই মিথ্যা বলা উচিত নয়।",
        "answerBn": "তাই, আমাদের সবসময় মিথ্যা বলা থেকে বিরত থাকতে হবে।",
        "pdfAlts": [
          {
            "text": "So, we should always speak the truth.",
            "note": ""
          }
        ],
        "explanationBn": "'never tell a lie' বদলে 'always avoid telling a lie' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_21",
        "orderInRule": 2,
        "sourceSection": "rA1",
        "sourceNo": 21,
        "ref": "30 (c) Cumilla-2023",
        "shortAnswer": "always remember",
        "questionText": "You should never forget our martyrs.",
        "answerText": "You should always remember our martyrs.",
        "questionTokens": [
          {
            "t": "text",
            "v": "You should "
          },
          {
            "t": "mk",
            "w": "never forget",
            "pos": "never + verb",
            "ans": false
          },
          {
            "t": "text",
            "v": " our martyrs."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "You should "
          },
          {
            "t": "mk",
            "w": "always remember",
            "pos": "always + antonym",
            "ans": true
          },
          {
            "t": "text",
            "v": " our martyrs."
          }
        ],
        "questionBn": "আপনারা আমাদের শহীদদের কখনো ভুলবেন না।",
        "answerBn": "আমাদের শহীদদের সবসময় মনে রাখতে হবে।",
        "pdfAlts": [
          {
            "text": "You should always respect or remember our martyrs.",
            "note": ""
          }
        ],
        "explanationBn": "'never forget' বদলে 'always remember' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_22",
        "orderInRule": 3,
        "sourceSection": "rA1",
        "sourceNo": 22,
        "ref": "30 (i) Cumilla-2023",
        "shortAnswer": "always be remembered",
        "questionText": "Their contribution will never be forgotten.",
        "answerText": "Their contribution will always be remembered.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Their contribution will "
          },
          {
            "t": "mk",
            "w": "never be forgotten",
            "pos": "never + V3",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Their contribution will "
          },
          {
            "t": "mk",
            "w": "always be remembered",
            "pos": "always + antonym V3",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "তাদের অবদান কখনো ভোলার নয়।",
        "answerBn": "তাদের অবদান চিরস্মরণীয় হয়ে থাকবে। =সবসময় মনে রাখা",
        "pdfAlts": [],
        "explanationBn": "Passive 'never be forgotten' বদলে 'always be remembered' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "A4",
    "code": "A-04",
    "targetType": "affirmative",
    "directionLabel": "Negative → Affirmative",
    "title": "not only … but also → both … and",
    "pdfSection": "Negative to Affirmative",
    "pdfRule": "Rule 3",
    "pdfPage": "বইয়ের Rule 6",
    "formula": "not only + A + but also + B → both + A + and + B",
    "summaryBn": "'not only' তুলে দিয়ে 'both' এবং 'but also' তুলে দিয়ে 'and' বসাতে হয়।",
    "whyChangedBn": "না-বোধক correlative কাঠামোকে সমার্থক হ্যাঁ-বোধক কাঠামোয় ফিরিয়ে আনা হয়েছে।",
    "trapNoteBn": "অন্যান্য পদ ও tense অপরিবর্তিত থাকে।",
    "count": 1,
    "examples": [
      {
        "id": "rA1_15",
        "orderInRule": 1,
        "sourceSection": "rA1",
        "sourceNo": 15,
        "ref": "23 (c) Chattogram-2024; Barishal-2019",
        "shortAnswer": "both … and",
        "questionText": "Its functions are not only smooth but also rapid.",
        "answerText": "Its functions are both smooth and rapid.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Its functions are "
          },
          {
            "t": "mk",
            "w": "not only smooth but also rapid",
            "pos": "not only…but also",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Its functions are "
          },
          {
            "t": "mk",
            "w": "both smooth and rapid",
            "pos": "both…and",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "এর ফাংশনগুলি কেবল মসৃণই নয় দ্রুত।",
        "answerBn": "এর কাজগুলি মসৃণ এবং দ্রুত উভয়ই।",
        "pdfAlts": [],
        "explanationBn": "'not only ... but also' তুলে দিয়ে হ্যাঁ-বোধক 'both ... and' বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "A5",
    "code": "A-05",
    "targetType": "affirmative",
    "directionLabel": "Negative → Affirmative",
    "title": "বিশেষ প্রবাদ ও ভাবগত না-বোধক → সমার্থক হ্যাঁ-বোধক",
    "pdfSection": "Negative to Affirmative",
    "pdfRule": "Rule 4 (ভাবগত)",
    "pdfPage": "বইয়ের Rule 15",
    "formula": "leaves no stone unturned → tries his best | cannot remain sitting → always moves about | not invented overnight → took a long time",
    "summaryBn": "প্রবাদ বা বিশেষ না-বোধক বাক্যে সরাসরি এক শব্দের বিপরীত শব্দ না বসিয়ে সমার্থক স্বাভাবিক হ্যাঁ-বোধক প্রকাশভঙ্গি ব্যবহার করতে হয়।",
    "whyChangedBn": "ভাব ও বাগধারার সৌন্দর্য অক্ষুণ্ণ রেখে শুদ্ধ হ্যাঁ-বোধক বাক্য তৈরি করা হয়েছে।",
    "trapNoteBn": "মূল verb-এর tense ('leaves', 'cannot', 'was not invented') অনুযায়ী নতুন হ্যাঁ-বোধক verb বসাবে।",
    "count": 3,
    "examples": [
      {
        "id": "rA1_24",
        "orderInRule": 1,
        "sourceSection": "rA1",
        "sourceNo": 24,
        "ref": "38 (d) Cumilla-2016",
        "shortAnswer": "tries his best",
        "questionText": "He leaves no stone unturned to teach them morality.",
        "answerText": "He tries his best to teach them morality.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "leaves no stone unturned",
            "pos": "বাগধারা",
            "ans": false
          },
          {
            "t": "text",
            "v": " to teach them morality."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "tries his best",
            "pos": "সমার্থক হ্যাঁ-বোধক",
            "ans": true
          },
          {
            "t": "text",
            "v": " to teach them morality."
          }
        ],
        "questionBn": "তাদেরকে নৈতিকতা শেখাতে তিনি কোন কসরত রাখেন না।",
        "answerBn": "তিনি তাদের নৈতিকতা শেখানোর জন্য যথাসাধ্য চেষ্টা করেন।",
        "pdfAlts": [
          {
            "text": "He tries by his all means to teach them morality.",
            "note": ""
          }
        ],
        "explanationBn": "'leaves no stone unturned' বাগধারার হ্যাঁ-বোধক সমার্থক 'tries his best' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_25",
        "orderInRule": 2,
        "sourceSection": "rA1",
        "sourceNo": 25,
        "ref": "38 (h) Cumilla-2016",
        "shortAnswer": "always moves about",
        "questionText": "He cannot remain sitting in the class.",
        "answerText": "He always moves about in the class.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "cannot remain sitting",
            "pos": "cannot + phrase",
            "ans": false
          },
          {
            "t": "text",
            "v": " in the class."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "He "
          },
          {
            "t": "mk",
            "w": "always moves about",
            "pos": "সমার্থক হ্যাঁ-বোধক",
            "ans": true
          },
          {
            "t": "text",
            "v": " in the class."
          }
        ],
        "questionBn": "সে ক্লাসে বসে থাকতে পারে না।",
        "answerBn": "সে সবসময় ক্লাসে চলাফেরা করে।",
        "pdfAlts": [
          {
            "text": "He remains active in the class.",
            "note": ""
          }
        ],
        "explanationBn": "'cannot remain sitting' (বসে থাকতে পারে না) বদলে 'always moves about' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA1_26",
        "orderInRule": 3,
        "sourceSection": "rA1",
        "sourceNo": 26,
        "ref": "43 (b) Dhaka-2015",
        "shortAnswer": "took a long time",
        "questionText": "It was not invented overnight.",
        "answerText": "It took a long time to invent it.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "was not invented overnight",
            "pos": "not + idiom",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "It "
          },
          {
            "t": "mk",
            "w": "took a long time to invent it",
            "pos": "সমার্থক হ্যাঁ-বোধক",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "এটি রাতারাতি উদ্ভাবিত হয়নি।",
        "answerBn": "এটি উদ্ভাবন করতে অনেক সময় লেগেছে।",
        "pdfAlts": [
          {
            "text": "It was invented gradually.",
            "note": ""
          },
          {
            "text": "It took a long time for its invention.",
            "note": ""
          }
        ],
        "explanationBn": "'রাতারাতি আবিষ্কৃত হয়নি' বদলে 'আবিষ্কার করতে দীর্ঘ সময় লেগেছিল' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "A6",
    "code": "A-06",
    "targetType": "affirmative",
    "directionLabel": "Negative → Affirmative",
    "title": "nothing but → only",
    "pdfSection": "Negative to Affirmative",
    "pdfRule": "Rule 5",
    "pdfPage": "বইয়ের Rule 2",
    "formula": "nothing but + noun → only + noun",
    "summaryBn": "'nothing but' তুলে দিয়ে ঠিক সেই জায়গায় 'only' বসালেই Affirmative হয়ে যায়।",
    "whyChangedBn": "'Nothing but' হলো 'only'-এর বস্তুবাচক না-বোধক রূপ।",
    "trapNoteBn": "অন্য কোনো শব্দ বা verb বদলাতে হয় না।",
    "count": 2,
    "examples": [
      {
        "id": "rA2_1",
        "orderInRule": 1,
        "sourceSection": "rA2",
        "sourceNo": 1,
        "ref": "2 (a) Rajshahi-2026",
        "shortAnswer": "only",
        "questionText": "Copying in the exam is nothing but a social crime.",
        "answerText": "Copying in the exam is only a social crime.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Copying in the exam is "
          },
          {
            "t": "mk",
            "w": "nothing but",
            "pos": "nothing but",
            "ans": false
          },
          {
            "t": "text",
            "v": " a social crime."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Copying in the exam is "
          },
          {
            "t": "mk",
            "w": "only",
            "pos": "only",
            "ans": true
          },
          {
            "t": "text",
            "v": " a social crime."
          }
        ],
        "questionBn": "পরীক্ষায় নকল করা সামাজিক অপরাধ ছাড়া আর কিছুই নয়।",
        "answerBn": "পরীক্ষায় নকল করা সামাজিক অপরাধ মাত্র। =শুধুমাত্র",
        "pdfAlts": [],
        "explanationBn": "'nothing but' তুলে দিয়ে শুধু 'only' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA2_3",
        "orderInRule": 2,
        "sourceSection": "rA2",
        "sourceNo": 3,
        "ref": "21 (i) Jashore-2024",
        "shortAnswer": "only",
        "questionText": "We should drink nothing but pure water.",
        "answerText": "We should drink only pure water.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We should drink "
          },
          {
            "t": "mk",
            "w": "nothing but",
            "pos": "nothing but",
            "ans": false
          },
          {
            "t": "text",
            "v": " pure water."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We should drink "
          },
          {
            "t": "mk",
            "w": "only",
            "pos": "only",
            "ans": true
          },
          {
            "t": "text",
            "v": " pure water."
          }
        ],
        "questionBn": "আমাদের বিশুদ্ধ পানি ছাড়া আর কিছুই পান করা উচিত নয়।",
        "answerBn": "আমাদের শুধুমাত্র বিশুদ্ধ পানি পান করা উচিত।",
        "pdfAlts": [],
        "explanationBn": "'nothing but pure water' বদলে 'only pure water' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "A7",
    "code": "A-07",
    "targetType": "affirmative",
    "directionLabel": "Negative → Affirmative",
    "title": "could not but / cannot help → had to / must",
    "pdfSection": "Negative to Affirmative",
    "pdfRule": "Rule 6",
    "pdfPage": "বইয়ের Rule 5",
    "formula": "could not but + V1 → had to + V1 | cannot help + V-ing → must + V1",
    "summaryBn": "অতীতে 'could not but + V1' থাকলে 'had to + V1' এবং বর্তমানে 'cannot help + V-ing' থাকলে 'must + V1' বসাতে হয়।",
    "whyChangedBn": "বাধ্যবাধকতার না-বোধক গঠনকে tense অনুযায়ী সমার্থক হ্যাঁ-বোধক modal/semi-modal করা হয়েছে।",
    "trapNoteBn": "'must' ও 'had to'-এর পরে সর্বদা verb-এর base form (V1) বসবে ('reading' → 'read')।",
    "count": 2,
    "examples": [
      {
        "id": "rA2_2",
        "orderInRule": 1,
        "sourceSection": "rA2",
        "sourceNo": 2,
        "ref": "13 (g) Cumilla-2025",
        "shortAnswer": "had to",
        "questionText": "In fact, they could not but come forward.",
        "answerText": "In fact, they had to come forward.",
        "questionTokens": [
          {
            "t": "text",
            "v": "In fact, they "
          },
          {
            "t": "mk",
            "w": "could not but come",
            "pos": "could not but + V1",
            "ans": false
          },
          {
            "t": "text",
            "v": " forward."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "In fact, they "
          },
          {
            "t": "mk",
            "w": "had to come",
            "pos": "had to + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " forward."
          }
        ],
        "questionBn": "আসলে তারা এগিয়ে আসতে পারেনি।",
        "answerBn": "আসলে তাদের এগিয়ে আসতে হয়েছিল।",
        "pdfAlts": [],
        "explanationBn": "Past 'could not but come' বদলে Rule 6 অনুযায়ী 'had to come' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rA2_4",
        "orderInRule": 2,
        "sourceSection": "rA2",
        "sourceNo": 4,
        "ref": "28 (d) Rajshahi-2023",
        "shortAnswer": "must read",
        "questionText": "We cannot help reading newspaper daily.",
        "answerText": "We must read newspaper daily.",
        "questionTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "cannot help reading",
            "pos": "cannot help + V-ing",
            "ans": false
          },
          {
            "t": "text",
            "v": " newspaper daily."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "We "
          },
          {
            "t": "mk",
            "w": "must read",
            "pos": "must + V1",
            "ans": true
          },
          {
            "t": "text",
            "v": " newspaper daily."
          }
        ],
        "questionBn": "আমরা প্রতিদিন সংবাদপত্র পড়তে সাহায্য করতে পারি না।",
        "answerBn": "আমাদের প্রতিদিন সংবাদপত্র পড়তে হবে।",
        "pdfAlts": [],
        "explanationBn": "'cannot help reading' বদলে 'must read' (base form) করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "D1",
    "code": "D-01",
    "targetType": "degree",
    "directionLabel": "Positive → Superlative",
    "title": "No other / Nothing … as + Adj + as → Sub + be + the + Superlative",
    "pdfSection": "Degree Change",
    "pdfRule": "Positive to Superlative",
    "pdfPage": "বইয়ের Rule 12, 16",
    "formula": "No other / Nothing + (noun) + be + as + pos adj + as + X → X + be + the + sup adj + (noun/thing).",
    "summaryBn": "'No other / Nothing ... as + positive + as' থাকলে শেষের subject-টি আগে এনে 'the + superlative adjective' ও প্রাসঙ্গিক noun/thing বসাতে হয়।",
    "whyChangedBn": "অন্য সবার/সবকিছুর সাথে সমতা অস্বীকার করার বদলে একটি বিষয়কে সবার মধ্যে সর্বোচ্চ স্তরে দেখাতে Superlative রূপ ব্যবহার করা হয়েছে।",
    "trapNoteBn": "প্রশ্নে 'Nothing' থাকলে উত্তরের শেষে 'thing' (বা 'of all things') যোগ করবে; আর 'No other man' থাকলে শেষে 'man' বসবে।",
    "count": 8,
    "examples": [
      {
        "id": "rD_1",
        "orderInRule": 1,
        "sourceSection": "rD",
        "sourceNo": 1,
        "ref": "2 (i) Rajshahi-2026",
        "shortAnswer": "the most harmful",
        "questionText": "Nothing is as harmful as copying in the exam.",
        "answerText": "Copying in the exam is the most harmful thing.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Nothing",
            "pos": "Nothing",
            "ans": false
          },
          {
            "t": "text",
            "v": " is "
          },
          {
            "t": "mk",
            "w": "as harmful as",
            "pos": "as + pos + as",
            "ans": false
          },
          {
            "t": "text",
            "v": " copying in the exam."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Copying in the exam is "
          },
          {
            "t": "mk",
            "w": "the most harmful",
            "pos": "the + sup",
            "ans": true
          },
          {
            "t": "text",
            "v": " "
          },
          {
            "t": "mk",
            "w": "thing",
            "pos": "thing",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "পরীক্ষায় নকল করার মতো ক্ষতিকর আর কিছুই নয়।",
        "answerBn": "পরীক্ষায় নকল করা সবচেয়ে ক্ষতিকর।",
        "pdfAlts": [
          {
            "text": "Copying in the exam is more harmful than anything.",
            "note": ""
          }
        ],
        "explanationBn": "'Nothing is as harmful as' থাকায় শেষের subject 'Copying in the exam' আগে এনে 'the most harmful thing' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_5",
        "orderInRule": 2,
        "sourceSection": "rD",
        "sourceNo": 5,
        "ref": "7 (c) Barishal-2026",
        "shortAnswer": "the best",
        "questionText": "So, no other way of learning is so good as self-study.",
        "answerText": "So, self-study is the best way of learning.",
        "questionTokens": [
          {
            "t": "text",
            "v": "So, "
          },
          {
            "t": "mk",
            "w": "no other",
            "pos": "no other",
            "ans": false
          },
          {
            "t": "text",
            "v": " way of learning is "
          },
          {
            "t": "mk",
            "w": "so good as",
            "pos": "so + pos + as",
            "ans": false
          },
          {
            "t": "text",
            "v": " self-study."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "So, self-study is "
          },
          {
            "t": "mk",
            "w": "the best",
            "pos": "the + sup",
            "ans": true
          },
          {
            "t": "text",
            "v": " way of learning."
          }
        ],
        "questionBn": "সুতরাং, স্ব-অধ্যয়নের মতো শেখার অন্য কোনও উপায় এত ভাল নয়।",
        "answerBn": "সুতরাং, স্ব-অধ্যয়ন শেখার সর্বোত্তম উপায়। =সেরা",
        "pdfAlts": [],
        "explanationBn": "'So,' রেখেই 'self-study' আগে এনে 'so good as'-এর বদলে Superlative 'the best' বসানো হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_6",
        "orderInRule": 3,
        "sourceSection": "rD",
        "sourceNo": 6,
        "ref": "10 (g) Dhaka-2025",
        "shortAnswer": "the most industrious",
        "questionText": "No insect is as industrious as the bee.",
        "answerText": "The bee is the most industrious insect.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "No insect",
            "pos": "No + noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " is "
          },
          {
            "t": "mk",
            "w": "as industrious as",
            "pos": "as + pos + as",
            "ans": false
          },
          {
            "t": "text",
            "v": " the bee."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The bee is "
          },
          {
            "t": "mk",
            "w": "the most industrious",
            "pos": "the + sup",
            "ans": true
          },
          {
            "t": "text",
            "v": " insect."
          }
        ],
        "questionBn": "কোন পোকাই মৌমাছির মত পরিশ্রমী নয়।",
        "answerBn": "মৌমাছি সবচেয়ে পরিশ্রমী পোকা।",
        "pdfAlts": [
          {
            "text": "The bee is more industrious than any other insect.",
            "note": ""
          }
        ],
        "explanationBn": "'The bee' আগে এনে 'as industrious as' বদলে 'the most industrious insect' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_8",
        "orderInRule": 4,
        "sourceSection": "rD",
        "sourceNo": 8,
        "ref": "14 (i) Chattogram-2025",
        "shortAnswer": "the most corrosive",
        "questionText": "Nothing is as corrosive as the war.",
        "answerText": "The war is the most corrosive thing.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Nothing",
            "pos": "Nothing",
            "ans": false
          },
          {
            "t": "text",
            "v": " is "
          },
          {
            "t": "mk",
            "w": "as corrosive as",
            "pos": "as + pos + as",
            "ans": false
          },
          {
            "t": "text",
            "v": " the war."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "The war is "
          },
          {
            "t": "mk",
            "w": "the most corrosive",
            "pos": "the + sup",
            "ans": true
          },
          {
            "t": "text",
            "v": " "
          },
          {
            "t": "mk",
            "w": "thing",
            "pos": "thing",
            "ans": true
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "questionBn": "যুদ্ধের মতো ক্ষয়কারী কিছুই নেই।",
        "answerBn": "যুদ্ধ সবচেয়ে ক্ষয়কারী জিনিস।",
        "pdfAlts": [
          {
            "text": "The war is the most corrosive of all things.",
            "note": ""
          }
        ],
        "explanationBn": "'Nothing' থাকায় 'The war' আগে এনে 'the most corrosive thing' (PDF-এ 'of all things') করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_12",
        "orderInRule": 5,
        "sourceSection": "rD",
        "sourceNo": 12,
        "ref": "26 (f) Mymensingh-2024",
        "shortAnswer": "the most hated",
        "questionText": "No other person is as hated as a corrupt person.",
        "answerText": "A corrupt person is the most hated person.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "No other",
            "pos": "No other",
            "ans": false
          },
          {
            "t": "text",
            "v": " person is "
          },
          {
            "t": "mk",
            "w": "as hated as",
            "pos": "as + pos + as",
            "ans": false
          },
          {
            "t": "text",
            "v": " a corrupt person."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "A corrupt person is "
          },
          {
            "t": "mk",
            "w": "the most hated",
            "pos": "the + sup",
            "ans": true
          },
          {
            "t": "text",
            "v": " person."
          }
        ],
        "questionBn": "একজন দুর্নীতিবাজের মতো ঘৃণা আর কেউ নয়।",
        "answerBn": "একজন দুর্নীতিগ্রস্ত ব্যক্তি সবচেয়ে ঘৃণিত ব্যক্তি।",
        "pdfAlts": [],
        "explanationBn": "'A corrupt person' আগে এনে 'No other ... as hated as' বদলে 'the most hated person' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_16",
        "orderInRule": 6,
        "sourceSection": "rD",
        "sourceNo": 16,
        "ref": "36 (h) Dhaka-2016",
        "shortAnswer": "the most interesting",
        "questionText": "No other thing is as interesting as reading books.",
        "answerText": "Reading books is the most interesting thing.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "No other thing",
            "pos": "No other + noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " is "
          },
          {
            "t": "mk",
            "w": "as interesting as",
            "pos": "as + pos + as",
            "ans": false
          },
          {
            "t": "text",
            "v": " reading books."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Reading books is "
          },
          {
            "t": "mk",
            "w": "the most interesting",
            "pos": "the + sup",
            "ans": true
          },
          {
            "t": "text",
            "v": " thing."
          }
        ],
        "questionBn": "বই পড়ার মত মজার অন্য কোন জিনিস নেই।",
        "answerBn": "বই পড়া সবচেয়ে আকর্ষণীয় জিনিস।",
        "pdfAlts": [],
        "explanationBn": "'Reading books' আগে এনে 'the most interesting thing' Superlative করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_18",
        "orderInRule": 7,
        "sourceSection": "rD",
        "sourceNo": 18,
        "ref": "39 (i) Chattogram-2016",
        "shortAnswer": "the happiest",
        "questionText": "No other man is as happy as a successful man.",
        "answerText": "A successful man is the happiest man.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "No other man",
            "pos": "No other + noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " is "
          },
          {
            "t": "mk",
            "w": "as happy as",
            "pos": "as + pos + as",
            "ans": false
          },
          {
            "t": "text",
            "v": " a successful man."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "A successful man is "
          },
          {
            "t": "mk",
            "w": "the happiest",
            "pos": "the + sup",
            "ans": true
          },
          {
            "t": "text",
            "v": " man."
          }
        ],
        "questionBn": "একজন সফল মানুষের মতো সুখী আর কোনো মানুষ নেই।",
        "answerBn": "একজন সফল মানুষই সবচেয়ে সুখী মানুষ।",
        "pdfAlts": [
          {
            "text": "A successful man is happier than any other man.",
            "note": ""
          }
        ],
        "explanationBn": "'A successful man' আগে এনে 'happy'-র Superlative 'the happiest man' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_19",
        "orderInRule": 8,
        "sourceSection": "rD",
        "sourceNo": 19,
        "ref": "40 (i) Sylhet-2016",
        "shortAnswer": "the most peaceful",
        "questionText": "No other hut is as peaceful as his.",
        "answerText": "His hut is the most peaceful one.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "No other hut",
            "pos": "No other + noun",
            "ans": false
          },
          {
            "t": "text",
            "v": " is "
          },
          {
            "t": "mk",
            "w": "as peaceful as",
            "pos": "as + pos + as",
            "ans": false
          },
          {
            "t": "text",
            "v": " his."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "His hut is "
          },
          {
            "t": "mk",
            "w": "the most peaceful",
            "pos": "the + sup",
            "ans": true
          },
          {
            "t": "text",
            "v": " one."
          }
        ],
        "questionBn": "অন্য কোন কুঁড়েঘর তার মত শান্তিপূর্ণ নয়।",
        "answerBn": "তার কুঁড়েঘরটি সবচেয়ে শান্তিপূর্ণ।",
        "pdfAlts": [
          {
            "text": "His hut is the most peaceful hut.",
            "note": ""
          }
        ],
        "explanationBn": "'his' বলতে 'His hut' বুঝিয়েছে; তাই 'His hut is the most peaceful one.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "D2",
    "code": "D-02",
    "targetType": "degree",
    "directionLabel": "Superlative → Positive",
    "title": "the + Superlative (+ of all) → No other + Noun + as + Pos + as + Sub",
    "pdfSection": "Degree Change",
    "pdfRule": "Superlative to Positive",
    "pdfPage": "বইয়ের Rule 12, 16",
    "formula": "Sub + be + the + sup adj + noun (+ of all) → No other + singular noun + be + as + pos adj + as + sub.",
    "summaryBn": "সাধারণ Superlative ('the + sup')-কে Positive করতে শুরুতে 'No other + singular noun' এনে 'as + positive adj + as + subject' বসাতে হয়।",
    "whyChangedBn": "সর্বোচ্চ গুণ বোঝানো Superlative বাক্যটিকে অর্থ বদলে না দিয়ে সমতুল্য না-বোধক Positive তুলনায় প্রকাশ করা হয়েছে।",
    "trapNoteBn": "'of all' ও plural noun ('sins', 'flowers') থাকলে 'No other'-এর পর সর্বদা singular noun ('sin', 'flower') ও singular verb ('is') বসবে।",
    "count": 7,
    "examples": [
      {
        "id": "rD_2",
        "orderInRule": 1,
        "sourceSection": "rD",
        "sourceNo": 2,
        "ref": "3 (h) Jashore-2026",
        "shortAnswer": "no other … as enchanting as",
        "questionText": "During the monsoon, a rainy day seems the most enchanting.",
        "answerText": "During the monsoon, no other day seems as enchanting as a rainy day.",
        "questionTokens": [
          {
            "t": "text",
            "v": "During the monsoon, a rainy day seems "
          },
          {
            "t": "mk",
            "w": "the most enchanting",
            "pos": "the + sup",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "During the monsoon, "
          },
          {
            "t": "mk",
            "w": "no other",
            "pos": "no other",
            "ans": true
          },
          {
            "t": "text",
            "v": " day seems "
          },
          {
            "t": "mk",
            "w": "as enchanting as",
            "pos": "as + pos + as",
            "ans": true
          },
          {
            "t": "text",
            "v": " a rainy day."
          }
        ],
        "questionBn": "বর্ষাকালে, একটি বৃষ্টির দিন সবচেয়ে মায়াবী মনে হয়।",
        "answerBn": "বর্ষাকালে, বৃষ্টির দিনের মতো মায়াবী আর কোনো দিন মনে হয় না।",
        "pdfAlts": [
          {
            "text": "During the monsoon, nothing seems so enchanting as a rainy day.",
            "note": ""
          }
        ],
        "explanationBn": "'During the monsoon,' রেখেই শুরুতে 'no other day' এনে 'as enchanting as a rainy day' Positive করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_4",
        "orderInRule": 2,
        "sourceSection": "rD",
        "sourceNo": 4,
        "ref": "6 (a) Sylhet-2026",
        "shortAnswer": "No other … as great as",
        "questionText": "Telling lies is the greatest of all sins.",
        "answerText": "No other sin is as great as telling lies.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Telling lies is "
          },
          {
            "t": "mk",
            "w": "the greatest of all",
            "pos": "the + sup + of all",
            "ans": false
          },
          {
            "t": "text",
            "v": " sins."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "No other",
            "pos": "No other",
            "ans": true
          },
          {
            "t": "text",
            "v": " sin is "
          },
          {
            "t": "mk",
            "w": "as great as",
            "pos": "as + pos + as",
            "ans": true
          },
          {
            "t": "text",
            "v": " telling lies."
          }
        ],
        "questionBn": "মিথ্যা বলা সব পাপের মধ্যে সবচেয়ে বড়।",
        "answerBn": "মিথ্যা বলার মত অন্য কোন পাপ নেই।",
        "pdfAlts": [],
        "explanationBn": "'of all sins' singular হয়ে 'No other sin' হয়েছে এবং 'as great as telling lies' Positive রূপে বসেছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_7",
        "orderInRule": 3,
        "sourceSection": "rD",
        "sourceNo": 7,
        "ref": "14 (d) Chattogram-2025",
        "shortAnswer": "No other … as bad as",
        "questionText": "It is the worst evil in civilization.",
        "answerText": "No other evil in civilization is as bad as it.",
        "questionTokens": [
          {
            "t": "text",
            "v": "It is "
          },
          {
            "t": "mk",
            "w": "the worst",
            "pos": "the + sup",
            "ans": false
          },
          {
            "t": "text",
            "v": " evil in civilization."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "No other",
            "pos": "No other",
            "ans": true
          },
          {
            "t": "text",
            "v": " evil in civilization is "
          },
          {
            "t": "mk",
            "w": "as bad as",
            "pos": "as + pos + as",
            "ans": true
          },
          {
            "t": "text",
            "v": " it."
          }
        ],
        "questionBn": "এটা সভ্যতার সবচেয়ে খারাপ কাজ।",
        "answerBn": "সভ্যতার অন্য কোন মন্দ এর মত খারাপ নয়।",
        "pdfAlts": [],
        "explanationBn": "'worst'-এর Positive রূপ হলো 'bad'। তাই 'No other evil in civilization is as bad as it.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_10",
        "orderInRule": 4,
        "sourceSection": "rD",
        "sourceNo": 10,
        "ref": "18 (f) Mymensingh-2025",
        "shortAnswer": "No other … as fortunate as",
        "questionText": "An optimistic person is the most fortunate of all.",
        "answerText": "No other person is as fortunate as an optimistic person.",
        "questionTokens": [
          {
            "t": "text",
            "v": "An optimistic person is "
          },
          {
            "t": "mk",
            "w": "the most fortunate of all",
            "pos": "the + sup + of all",
            "ans": false
          },
          {
            "t": "text",
            "v": "."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "No other",
            "pos": "No other",
            "ans": true
          },
          {
            "t": "text",
            "v": " person is "
          },
          {
            "t": "mk",
            "w": "as fortunate as",
            "pos": "as + pos + as",
            "ans": true
          },
          {
            "t": "text",
            "v": " an optimistic person."
          }
        ],
        "questionBn": "একজন আশাবাদী ব্যক্তি সবার মধ্যে সবচেয়ে ভাগ্যবান।",
        "answerBn": "আশাবাদী ব্যক্তির মতো সৌভাগ্যবান আর কোনো ব্যক্তি নেই। =অন্য কেউ না",
        "pdfAlts": [],
        "explanationBn": "'of all' থাকায় প্রাসঙ্গিক noun 'person' নিয়ে 'No other person is as fortunate as an optimistic person.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_13",
        "orderInRule": 5,
        "sourceSection": "rD",
        "sourceNo": 13,
        "ref": "30 (e) Cumilla-2023",
        "shortAnswer": "No other … as great as",
        "questionText": "A freedom fighter is the greatest son of the soil.",
        "answerText": "No other son of the soil is as great as a freedom fighter.",
        "questionTokens": [
          {
            "t": "text",
            "v": "A freedom fighter is "
          },
          {
            "t": "mk",
            "w": "the greatest",
            "pos": "the + sup",
            "ans": false
          },
          {
            "t": "text",
            "v": " son of the soil."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "No other",
            "pos": "No other",
            "ans": true
          },
          {
            "t": "text",
            "v": " son of the soil is "
          },
          {
            "t": "mk",
            "w": "as great as",
            "pos": "as + pos + as",
            "ans": true
          },
          {
            "t": "text",
            "v": " a freedom fighter."
          }
        ],
        "questionBn": "একজন মুক্তিযোদ্ধা মাটির সর্বশ্রেষ্ঠ সন্তান।",
        "answerBn": "মুক্তিযোদ্ধার মতো মহান মাটির সন্তান আর কেউ নেই।",
        "pdfAlts": [
          {
            "text": "No other son of the soil is so great as a freedom fighter.",
            "note": "PDF-এ: as/so ('as' HTML-এ মিল আছে"
          }
        ],
        "explanationBn": "'the greatest son of the soil' ভেঙে 'No other son of the soil is as great as a freedom fighter.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_17",
        "orderInRule": 6,
        "sourceSection": "rD",
        "sourceNo": 17,
        "ref": "38 (g) Cumilla-2016",
        "shortAnswer": "No other … as good as",
        "questionText": "He is the best teacher in our area.",
        "answerText": "No other teacher in our area is as good as he.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He is "
          },
          {
            "t": "mk",
            "w": "the best",
            "pos": "the + sup",
            "ans": false
          },
          {
            "t": "text",
            "v": " teacher in our area."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "No other",
            "pos": "No other",
            "ans": true
          },
          {
            "t": "text",
            "v": " teacher in our area is "
          },
          {
            "t": "mk",
            "w": "as good as",
            "pos": "as + pos + as",
            "ans": true
          },
          {
            "t": "text",
            "v": " he."
          }
        ],
        "questionBn": "তিনি আমাদের এলাকার সেরা শিক্ষক।",
        "answerBn": "আমাদের এলাকায় তার মতো ভালো শিক্ষক আর কেউ নেই।",
        "pdfAlts": [],
        "explanationBn": "'best'-এর Positive রূপ 'good'। তাই 'No other teacher in our area is as good as he.' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_21",
        "orderInRule": 7,
        "sourceSection": "rD",
        "sourceNo": 21,
        "ref": "44 (f) Rajshahi-2015",
        "shortAnswer": "No other … as good as",
        "questionText": "The rose is the best of all flowers.",
        "answerText": "No other flower is as good as the rose.",
        "questionTokens": [
          {
            "t": "text",
            "v": "The rose is "
          },
          {
            "t": "mk",
            "w": "the best of all",
            "pos": "the + sup + of all",
            "ans": false
          },
          {
            "t": "text",
            "v": " flowers."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "No other",
            "pos": "No other",
            "ans": true
          },
          {
            "t": "text",
            "v": " flower is "
          },
          {
            "t": "mk",
            "w": "as good as",
            "pos": "as + pos + as",
            "ans": true
          },
          {
            "t": "text",
            "v": " the rose."
          }
        ],
        "questionBn": "গোলাপ সব ফুলের মধ্যে শ্রেষ্ঠ।",
        "answerBn": "গোলাপের মতো সুন্দর আর কোনো ফুল নেই। =অন্য কেউ না",
        "pdfAlts": [
          {
            "text": "No other flower is so good as the rose.",
            "note": ""
          }
        ],
        "explanationBn": "'of all flowers' singular হয়ে 'No other flower' হয়েছে এবং 'best' বদলে 'as good as the rose' বসেছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "D3",
    "code": "D-03",
    "targetType": "degree",
    "directionLabel": "Comparative → Positive",
    "title": "Comparative + than any other → No other + Noun + as + Pos + as + Sub",
    "pdfSection": "Degree Change",
    "pdfRule": "Comparative to Positive",
    "pdfPage": "বইয়ের Rule 12, 16",
    "formula": "Sub + be + comp adj + than any other + noun → No other + noun + be + as + pos adj + as + sub.",
    "summaryBn": "'than any other' যুক্ত Comparative-কে Positive করতে শুরুতে 'No other + singular noun' বসিয়ে 'as + positive adj + as + subject' লিখতে হয়।",
    "whyChangedBn": "একটি বিষয়কে অন্য যেকোনো বিষয়ের চেয়ে বড় দেখানোর তুলনাটিকে 'No other ... as ... as' Positive গঠনে রূপান্তর করা হয়েছে।",
    "trapNoteBn": "Comparative 'greater'/'nobler' বদলে Positive 'great'/'noble' হবে এবং 'than any other' পুরোপুরি বাদ যাবে।",
    "count": 2,
    "examples": [
      {
        "id": "rD_9",
        "orderInRule": 1,
        "sourceSection": "rD",
        "sourceNo": 9,
        "ref": "15 (a) Sylhet-2025",
        "shortAnswer": "No other … as great as",
        "questionText": "A successful man is greater than any other asset to a country.",
        "answerText": "No other asset to a country is as great as a successful man.",
        "questionTokens": [
          {
            "t": "text",
            "v": "A successful man is "
          },
          {
            "t": "mk",
            "w": "greater than any other",
            "pos": "comp + than any other",
            "ans": false
          },
          {
            "t": "text",
            "v": " asset to a country."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "No other",
            "pos": "No other",
            "ans": true
          },
          {
            "t": "text",
            "v": " asset to a country is "
          },
          {
            "t": "mk",
            "w": "as great as",
            "pos": "as + pos + as",
            "ans": true
          },
          {
            "t": "text",
            "v": " a successful man."
          }
        ],
        "questionBn": "একজন সফল মানুষ একটি দেশের অন্য যেকোনো সম্পদের চেয়ে বড়।",
        "answerBn": "একটি দেশের জন্য অন্য কোনো সম্পদ একজন সফল মানুষের মতো মহান নয়।",
        "pdfAlts": [],
        "explanationBn": "'than any other asset' তুলে 'No other asset to a country' শুরুতে এনে 'as great as a successful man' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_15",
        "orderInRule": 2,
        "sourceSection": "rD",
        "sourceNo": 15,
        "ref": "34 (c) Dinajpur-2023",
        "shortAnswer": "No other … as noble as",
        "questionText": "Reading books is nobler than any other habit.",
        "answerText": "No other habit is as noble as reading books.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Reading books is "
          },
          {
            "t": "mk",
            "w": "nobler than any other",
            "pos": "comp + than any other",
            "ans": false
          },
          {
            "t": "text",
            "v": " habit."
          }
        ],
        "answerTokens": [
          {
            "t": "mk",
            "w": "No other",
            "pos": "No other",
            "ans": true
          },
          {
            "t": "text",
            "v": " habit is "
          },
          {
            "t": "mk",
            "w": "as noble as",
            "pos": "as + pos + as",
            "ans": true
          },
          {
            "t": "text",
            "v": " reading books."
          }
        ],
        "questionBn": "বই পড়া অন্য যে কোন অভ্যাসের চেয়ে মহৎ।",
        "answerBn": "অন্য কোন অভ্যাস বই পড়ার মত মহৎ নয়।",
        "pdfAlts": [
          {
            "text": "No other habit is as noble as reading book.",
            "note": "মূল PDF-এ 'books'-এর বদলে একবচন 'book' ছাপা হয়েছে"
          }
        ],
        "explanationBn": "'nobler' বদলে 'noble' এবং 'than any other habit' বদলে 'No other habit ... as noble as reading books.' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "D4",
    "code": "D-04",
    "targetType": "degree",
    "directionLabel": "Comparative → Superlative",
    "title": "Nothing is + more + Adj + than + X → X is the most + Adj + thing",
    "pdfSection": "Degree Change",
    "pdfRule": "Comparative to Superlative",
    "pdfPage": "বইয়ের Rule 16",
    "formula": "Nothing is + more + adj + (phrase) + than + X → X + is + the most + adj + thing + (phrase).",
    "summaryBn": "'Nothing is more + adj + than + X' বাক্যকে Superlative করতে 'X'-কে subject করে 'is the most + adj + thing' বসাতে হয়।",
    "whyChangedBn": "অন্য কোনো কিছুর চেয়ে বেশি উপকারী বলাটাকে এককভাবে সর্বোচ্চ ('the most useful thing') রূপে প্রকাশ করা হয়েছে।",
    "trapNoteBn": "প্রশ্নে 'Nothing' থাকলে উত্তরের শেষে 'thing' যুক্ত করা আবশ্যক।",
    "count": 1,
    "examples": [
      {
        "id": "rD_11",
        "orderInRule": 1,
        "sourceSection": "rD",
        "sourceNo": 11,
        "ref": "20 (a) Rajshahi-2024",
        "shortAnswer": "the most useful",
        "questionText": "Nothing is more useful in nature than water.",
        "answerText": "Water is the most useful thing in nature.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "Nothing",
            "pos": "Nothing",
            "ans": false
          },
          {
            "t": "text",
            "v": " is "
          },
          {
            "t": "mk",
            "w": "more useful",
            "pos": "comp",
            "ans": false
          },
          {
            "t": "text",
            "v": " in nature "
          },
          {
            "t": "mk",
            "w": "than",
            "pos": "than",
            "ans": false
          },
          {
            "t": "text",
            "v": " water."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Water is "
          },
          {
            "t": "mk",
            "w": "the most useful",
            "pos": "the + sup",
            "ans": true
          },
          {
            "t": "text",
            "v": " "
          },
          {
            "t": "mk",
            "w": "thing",
            "pos": "thing",
            "ans": true
          },
          {
            "t": "text",
            "v": " in nature."
          }
        ],
        "questionBn": "প্রকৃতিতে পানির চেয়ে বেশি উপকারী আর কিছুই নেই।",
        "answerBn": "জল প্রকৃতির সবচেয়ে দরকারী জিনিস।",
        "pdfAlts": [],
        "explanationBn": "'Nothing is more useful ... than water' বাক্যে 'water' আগে এনে 'the most useful thing in nature' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "D5",
    "code": "D-05",
    "targetType": "degree",
    "directionLabel": "Positive → Comparative",
    "title": "No other + Noun + V + as many … as → Sub + V + more … than any other",
    "pdfSection": "Degree Change",
    "pdfRule": "Positive to Comparative",
    "pdfPage": "বইয়ের Rule 12",
    "formula": "No other + noun + V + as many + plural + as + X → X + V + more + plural + than any other + noun.",
    "summaryBn": "Action verb-সহ 'as many + plural noun + as' থাকলে subject উল্টে দিয়ে 'more + plural noun + than any other' বসাতে হয়।",
    "whyChangedBn": "'many' এর Comparative রূপ 'more' এবং 'No other ... as ... as' বদলে 'than any other' ব্যবহার করা হয়েছে।",
    "trapNoteBn": "'ours' (আমাদের দেশ) subject হিসেবে বসলে 'Our country' লেখা সবচেয়ে স্পষ্ট।",
    "count": 1,
    "examples": [
      {
        "id": "rD_20",
        "orderInRule": 1,
        "sourceSection": "rD",
        "sourceNo": 20,
        "ref": "41 (c) Barishal-2016",
        "shortAnswer": "more … than any other",
        "questionText": "No other country faces as many natural disasters as ours.",
        "answerText": "Our country faces more natural disasters than any other country.",
        "questionTokens": [
          {
            "t": "mk",
            "w": "No other",
            "pos": "No other",
            "ans": false
          },
          {
            "t": "text",
            "v": " country faces "
          },
          {
            "t": "mk",
            "w": "as many",
            "pos": "as many",
            "ans": false
          },
          {
            "t": "text",
            "v": " natural dis"
          },
          {
            "t": "mk",
            "w": "as",
            "pos": "as",
            "ans": false
          },
          {
            "t": "text",
            "v": "ters as ours."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Our country faces "
          },
          {
            "t": "mk",
            "w": "more",
            "pos": "comp (more)",
            "ans": true
          },
          {
            "t": "text",
            "v": " natural disasters "
          },
          {
            "t": "mk",
            "w": "than any other",
            "pos": "than any other",
            "ans": true
          },
          {
            "t": "text",
            "v": " country."
          }
        ],
        "questionBn": "আমাদের মতো এত প্রাকৃতিক দুর্যোগ অন্য কোনো দেশে নেই।",
        "answerBn": "আমাদের দেশ অন্যান্য দেশের তুলনায় বেশি প্রাকৃতিক দুর্যোগের সম্মুখীন। =আরো",
        "pdfAlts": [
          {
            "text": "Our country faces the natural disasters most.",
            "note": ""
          }
        ],
        "explanationBn": "'ours' বদলে 'Our country' আগে এনে 'as many' এর Comparative 'more' এবং 'No other' বদলে 'than any other country' বসানো হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  },
  {
    "id": "D6",
    "code": "D-06",
    "targetType": "degree",
    "directionLabel": "Positive ⇄ Comparative (দুটির তুলনা)",
    "title": "দুটি ব্যক্তি/বস্তুর তুলনা: not as … as ⇄ Comparative + than",
    "pdfSection": "Degree Change",
    "pdfRule": "Interchange of 2 items",
    "pdfPage": "বইয়ের Rule 12",
    "formula": "A + be not + as + pos + as + B ⇄ B + be + comp + than + A",
    "summaryBn": "মাত্র দুটি ব্যক্তি বা বস্তুর তুলনায় Positive থেকে Comparative (বা উল্টো) করলে subject দুটির স্থান বদলাতে হয় এবং না-বোধক/হ্যাঁ-বোধক ভাব উল্টে যায়।",
    "whyChangedBn": "অর্থ অক্ষুণ্ণ রাখতে 'A, B-এর মতো নয়' ⇄ 'B, A-এর চেয়ে বেশি' সমীকরণে দুটি subject অদলবদল ও affirmative/negative পরিবর্তন করা হয়েছে।",
    "trapNoteBn": "দুটি বস্তু/ব্যক্তির মধ্যে কখনোই Superlative বা 'any other' ব্যবহার করবে না।",
    "count": 2,
    "examples": [
      {
        "id": "rD_3",
        "orderInRule": 1,
        "sourceSection": "rD",
        "sourceNo": 3,
        "ref": "5 (c) Chattogram-2026",
        "shortAnswer": "younger than",
        "questionText": "He was not as young as Raihan.",
        "answerText": "Raihan was younger than he.",
        "questionTokens": [
          {
            "t": "text",
            "v": "He was "
          },
          {
            "t": "mk",
            "w": "not as young as",
            "pos": "not as + pos + as",
            "ans": false
          },
          {
            "t": "text",
            "v": " Raihan."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Raihan was "
          },
          {
            "t": "mk",
            "w": "younger than",
            "pos": "comp + than",
            "ans": true
          },
          {
            "t": "text",
            "v": " he."
          }
        ],
        "questionBn": "তিনি রায়হানের মতো তরুণ ছিলেন না।",
        "answerBn": "রায়হান তার চেয়ে বয়সে ছোট ছিল।",
        "pdfAlts": [],
        "explanationBn": "দুটি ব্যক্তির তুলনায় 'Raihan' ও 'He' অদলবদল করে না-বোধক 'not as young as' বদলে হ্যাঁ-বোধক 'younger than' করা হয়েছে।",
        "reclassifiedNote": ""
      },
      {
        "id": "rD_14",
        "orderInRule": 2,
        "sourceSection": "rD",
        "sourceNo": 14,
        "ref": "30 (h) Cumilla-2023",
        "shortAnswer": "not as powerful as",
        "questionText": "Their courage was more powerful than their weapons.",
        "answerText": "Their weapons were not as powerful as their courage.",
        "questionTokens": [
          {
            "t": "text",
            "v": "Their courage was "
          },
          {
            "t": "mk",
            "w": "more powerful than",
            "pos": "comp + than",
            "ans": false
          },
          {
            "t": "text",
            "v": " their weapons."
          }
        ],
        "answerTokens": [
          {
            "t": "text",
            "v": "Their weapons were "
          },
          {
            "t": "mk",
            "w": "not as powerful as",
            "pos": "not as + pos + as",
            "ans": true
          },
          {
            "t": "text",
            "v": " their courage."
          }
        ],
        "questionBn": "তাদের সাহস ছিল অস্ত্রের চেয়েও বেশি শক্তিশালী।",
        "answerBn": "তাদের অস্ত্র তাদের সাহসের মত শক্তিশালী ছিল না।",
        "pdfAlts": [
          {
            "text": "Their weapons were not so powerful as their courage.",
            "note": "PDF-এ: so/as ('as' HTML-এ মিল আছে"
          }
        ],
        "explanationBn": "দুটির তুলনায় 'Their weapons' ও 'Their courage' অদলবদল করে হ্যাঁ-বোধক 'more powerful than' বদলে না-বোধক 'not as powerful as' করা হয়েছে।",
        "reclassifiedNote": ""
      }
    ]
  }
];

export const TOTAL_COUNTS = {
  total: 437,
  totalRules: 109,
  simple: 55,
  simpleRules: 25,
  complex: 70,
  complexRules: 22,
  compound: 46,
  compoundRules: 19,
  exclamatory: 62,
  exclamatoryRules: 6,
  interrogative: 69,
  interrogativeRules: 8,
  assertive: 23,
  assertiveRules: 5,
  negative: 63,
  negativeRules: 11,
  affirmative: 28,
  affirmativeRules: 7,
  degree: 21,
  degreeRules: 6,
};
