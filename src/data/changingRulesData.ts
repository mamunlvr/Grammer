import type { SentenceTarget } from './grammarData';

export interface GlanceLink {
  ruleId: string;
  code: string;
  targetType: SentenceTarget;
  label?: string;
}

export interface StructuralGlanceRow {
  simple: string;
  simpleLinks: GlanceLink[];
  complex: string;
  complexLinks: GlanceLink[];
  compound: string;
  compoundLinks: GlanceLink[];
  noteBn: string;
}

export interface OtherGlanceRow {
  fromLabel: string;
  toLabel: string;
  category: SentenceTarget;
  links: GlanceLink[];
  noteBn: string;
}

export interface RuleExamplePair {
  items: { label: string; text: string }[];
}

export interface RuleBookItem {
  variant: 'def' | 'num' | 'star' | 'letter';
  badge: string;
  titleUnderline?: string;
  bodyBn: string;
  structureLine?: string;
  extraNoteBn?: string;
  examples?: RuleExamplePair[];
  linkedRules?: GlanceLink[];
}

export interface RuleBookSection {
  id: string;
  heading: string;
  subNoteBn?: string;
  targetCategories: SentenceTarget[];
  subgroups?: {
    subHeading?: string;
    items: RuleBookItem[];
  }[];
  items?: RuleBookItem[];
}

export const SENTENCE_DEFINITIONS: RuleBookItem[] = [
  {
    variant: 'def',
    badge: 'i',
    titleUnderline: 'Simple Sentence',
    bodyBn:
      'যে sentence-এ একটি মাত্র finite verb থাকে তাকে simple sentence বলে। তাই Simple sentence-এ একটি মাত্র finite verb থাকে। যেমন:',
    examples: [{ items: [{ label: 'Example', text: 'He finished his duty.' }] }],
  },
  {
    variant: 'def',
    badge: 'ii',
    titleUnderline: 'Complex Sentence',
    bodyBn:
      'যে sentence-এ একটি মাত্র principal clause এবং এক বা একাধিক sub-ordinate clause থাকে তাকে Complex sentence বলে। যেমন:',
    examples: [
      {
        items: [
          { label: 'Example', text: 'Although he worked hard, he could not shine in life.' },
        ],
      },
    ],
  },
  {
    variant: 'def',
    badge: 'iii',
    titleUnderline: 'Compound Sentence',
    bodyBn:
      'যে sentence-এ একাধিক principal বা Independent clause থাকে তাকে Compound Sentence বলে। যেমন:',
    examples: [{ items: [{ label: 'Example', text: 'He went to school and met my friend.' }] }],
  },
];

export const STRUCTURAL_GLANCE_ROWS: StructuralGlanceRow[] = [
  {
    simple: 'Because of বা due to বা owing to বা for + (not) + Possessive বা V-ing বা Noun, Clause',
    simpleLinks: [{ ruleId: 'S8', code: 'S-08', targetType: 'simple' }],
    complex: 'As বা Since বা Because + Cause Clause, Effect Clause',
    complexLinks: [
      { ruleId: 'C3', code: 'C-03', targetType: 'complex' },
      { ruleId: 'C21', code: 'C-21', targetType: 'complex' },
    ],
    compound: 'Cause Clause + and বা and so + Effect Clause',
    compoundLinks: [{ ruleId: 'P13', code: 'P-13', targetType: 'compound' }],
    noteBn: 'কারণ বোঝায়',
  },
  {
    simple: 'Being + Adj বা Having + Noun বা V3 …, Subject + Verb …',
    simpleLinks: [{ ruleId: 'S20', code: 'S-20', targetType: 'simple' }],
    complex: 'As বা Since + Subject + be বা have …, Subject + Verb …',
    complexLinks: [{ ruleId: 'C3', code: 'C-03', targetType: 'complex' }],
    compound: 'Subject + be বা have … + and (so) + Subject + Verb …',
    compoundLinks: [{ ruleId: 'P4', code: 'P-04', targetType: 'compound' }],
    noteBn: 'কারণ বা অবস্থা (একই Subject)',
  },
  {
    simple: 'Noun বা Subject 1 + being বা having …, Subject 2 + V2 …',
    simpleLinks: [{ ruleId: 'S5', code: 'S-05', targetType: 'simple' }],
    complex: 'When বা As + Subject 1 + be বা have …, Subject 2 + V2 …',
    complexLinks: [{ ruleId: 'C5', code: 'C-05', targetType: 'complex' }],
    compound: 'Subject 1 + be বা had … + and + Subject 2 + V2 …',
    compoundLinks: [{ ruleId: 'P5', code: 'P-05', targetType: 'compound' }],
    noteBn: 'ভিন্ন Subject-এর অবস্থা',
  },
  {
    simple: 'In spite of বা Despite + Possessive + being বা V-ing বা Noun, Clause',
    simpleLinks: [{ ruleId: 'S23', code: 'S-23', targetType: 'simple' }],
    complex: 'Though বা Although + Clause 1, Clause 2',
    complexLinks: [
      { ruleId: 'C19', code: 'C-19', targetType: 'complex' },
      { ruleId: 'C20', code: 'C-20', targetType: 'complex' },
    ],
    compound: 'Clause 1 + but + Clause 2',
    compoundLinks: [{ ruleId: 'P12', code: 'P-12', targetType: 'compound' }],
    noteBn: 'বৈপরীত্য বোঝায়',
  },
  {
    simple: 'Clause + to বা in order to + V1 বা with a view to + V-ing বা for the sake of + Noun',
    simpleLinks: [
      { ruleId: 'S1', code: 'S-01', targetType: 'simple' },
      { ruleId: 'S3', code: 'S-03', targetType: 'simple' },
      { ruleId: 'S21', code: 'S-21', targetType: 'simple' },
    ],
    complex: 'Clause + so that বা in order that + Subject + can বা could বা may + V1',
    complexLinks: [
      { ruleId: 'C4', code: 'C-04', targetType: 'complex' },
      { ruleId: 'C8', code: 'C-08', targetType: 'complex' },
    ],
    compound: 'Subject + want(s) to + V1 … + and (so) + Clause বা Clause + and + V2 …',
    compoundLinks: [{ ruleId: 'P8', code: 'P-08', targetType: 'compound' }],
    noteBn: 'উদ্দেশ্য বোঝায়',
  },
  {
    simple: 'It is + Object বা Duty + to + V1 বা Clause + to + V1',
    simpleLinks: [],
    complex: 'It is + Object বা Duty + that + Subject + should + V1',
    complexLinks: [{ ruleId: 'C16', code: 'C-16', targetType: 'complex' }],
    compound: 'Subject + should + V1 + and it is + Object বা Duty',
    compoundLinks: [],
    noteBn: 'দায়িত্ব বা কর্তব্য (should)',
  },
  {
    simple: 'Subject + be + too + Adj + to + V1',
    simpleLinks: [],
    complex: 'Subject + be + so + Adj + that + Subject + cannot বা could not + V1',
    complexLinks: [],
    compound: 'Subject + be + very + Adj + and so + Subject + cannot বা could not + V1',
    compoundLinks: [{ ruleId: 'P15', code: 'P-15', targetType: 'compound' }],
    noteBn: 'নেতিবাচক ফলাফল (too … to)',
  },
  {
    simple: 'Subject + be + Adj + enough + to + V1',
    simpleLinks: [],
    complex: 'Subject + be + so + Adj + that + Subject + can বা could + V1',
    complexLinks: [],
    compound: 'Subject + be + very + Adj + and so + Clause',
    compoundLinks: [{ ruleId: 'P14', code: 'P-14', targetType: 'compound' }],
    noteBn: 'হ্যাঁ-বোধক ফলাফল (so … that)',
  },
  {
    simple: 'By + V-ing …, Subject + can বা will + V1',
    simpleLinks: [{ ruleId: 'S2', code: 'S-02', targetType: 'simple' }],
    complex: 'If + Subject + V1 …, Subject + will বা can + V1 …',
    complexLinks: [{ ruleId: 'C1', code: 'C-01', targetType: 'complex' }],
    compound: 'Imperative (V1) … + and + Subject + will বা can + V1 …',
    compoundLinks: [
      { ruleId: 'P1', code: 'P-01', targetType: 'compound' },
      { ruleId: 'P11', code: 'P-11', targetType: 'compound' },
    ],
    noteBn: 'হ্যাঁ-বোধক শর্ত বা মাধ্যম',
  },
  {
    simple: 'Result + is earned through + Nouns',
    simpleLinks: [],
    complex: 'If you + Verb 1 and Verb 2, you will + Result',
    complexLinks: [],
    compound: 'Verb 1 + and + Verb 2, and you will + Result',
    compoundLinks: [{ ruleId: 'P9', code: 'P-09', targetType: 'compound' }],
    noteBn: 'মাধ্যম ও ফলাফল অর্জন',
  },
  {
    simple: 'Without + being বা V-ing …, Clause',
    simpleLinks: [
      { ruleId: 'S4', code: 'S-04', targetType: 'simple' },
      { ruleId: 'S24', code: 'S-24', targetType: 'simple' },
    ],
    complex: 'Unless + Subject + V … বা If + Subject + do not বা does not + V1 …, Clause',
    complexLinks: [{ ruleId: 'C2', code: 'C-02', targetType: 'complex' }],
    compound: 'Imperative (V1 বা Be …) + or বা otherwise + Clause',
    compoundLinks: [],
    noteBn: 'না-বোধক শর্ত (সতর্কতা)',
  },
  {
    simple: 'Clause + without + V-ing … (প্রয়োজন না হওয়া)',
    simpleLinks: [],
    complex: 'Clause + where বা so that + Subject + need not + V1 …',
    complexLinks: [],
    compound: 'Clause + and + Subject + need not + V1 …',
    compoundLinks: [{ ruleId: 'P6', code: 'P-06', targetType: 'compound' }],
    noteBn: 'প্রয়োজন না হওয়ার সুবিধা',
  },
  {
    simple: '(On) + V-ing …, Subject + Finite Verb …',
    simpleLinks: [
      { ruleId: 'S5', code: 'S-05', targetType: 'simple' },
      { ruleId: 'S19', code: 'S-19', targetType: 'simple' },
    ],
    complex: 'When বা As + Subject + Verb …, Subject + Verb …',
    complexLinks: [{ ruleId: 'C5', code: 'C-05', targetType: 'complex' }],
    compound: 'Subject + Verb 1 … + and + (Subject) + Verb 2 …',
    compoundLinks: [{ ruleId: 'P2', code: 'P-02', targetType: 'compound' }],
    noteBn: 'পরপর কাজ (একই Subject)',
  },
  {
    simple: 'Having + V3 …, Subject + V2 …',
    simpleLinks: [{ ruleId: 'S5', code: 'S-05', targetType: 'simple' }],
    complex: 'When বা After + Subject + had + V3 …, Subject + V2 …',
    complexLinks: [{ ruleId: 'C5', code: 'C-05', targetType: 'complex' }],
    compound: 'Subject + (had) + V2 বা V3 … + and + (Subject) + V2 …',
    compoundLinks: [{ ruleId: 'P3', code: 'P-03', targetType: 'compound' }],
    noteBn: 'এক কাজ শেষে অন্য কাজ',
  },
  {
    simple: 'Subject + V2 + after + V1-ing …',
    simpleLinks: [],
    complex: 'Subject + V2 + after + Subject + had + V3 …',
    complexLinks: [],
    compound: 'Subject + V1 + and then + V2 …',
    compoundLinks: [{ ruleId: 'P7', code: 'P-07', targetType: 'compound' }],
    noteBn: 'কাজের ধারাবাহিকতা (then)',
  },
  {
    simple: 'In বা During + সময় বা ঋতু বা At the age of + বয়স',
    simpleLinks: [
      { ruleId: 'S6', code: 'S-06', targetType: 'simple' },
      { ruleId: 'S22', code: 'S-22', targetType: 'simple' },
    ],
    complex: 'When it is বা was + সময় বা ঋতু বা When Subject was + বয়স',
    complexLinks: [{ ruleId: 'C6', code: 'C-06', targetType: 'complex' }],
    compound: 'It is + ঋতু + and then + Clause বা Season comes + and + Clause বা Clause + and that happened in …',
    compoundLinks: [{ ruleId: 'P10', code: 'P-10', targetType: 'compound' }],
    noteBn: 'সময়, ঋতু ও বয়স',
  },
  {
    simple: 'While + V-ing, Clause বা Event Noun + Verb …',
    simpleLinks: [{ ruleId: 'S7', code: 'S-07', targetType: 'simple' }],
    complex: 'While + Subject + be + V-ing, Clause বা When there is + Event Noun, it + Verb …',
    complexLinks: [
      { ruleId: 'C6', code: 'C-06', targetType: 'complex' },
      { ruleId: 'C7', code: 'C-07', targetType: 'complex' },
    ],
    compound: 'Subject + be + V-ing + and + Clause বা There is + Event Noun + and + it + Verb …',
    compoundLinks: [],
    noteBn: 'চলমান কাজ ও ঘটনা',
  },
  {
    simple: 'Noun + V-ing … (Relative Pronoun ও Aux বাদ)',
    simpleLinks: [
      { ruleId: 'S11', code: 'S-11', targetType: 'simple' },
      { ruleId: 'S12', code: 'S-12', targetType: 'simple' },
    ],
    complex: 'Noun + who বা which বা that + (be) + Finite Verb …',
    complexLinks: [{ ruleId: 'C13', code: 'C-13', targetType: 'complex' }],
    compound: 'Clause 1 (Noun) + and + he বা it বা they + Verb …',
    compoundLinks: [{ ruleId: 'P16', code: 'P-16', targetType: 'compound' }],
    noteBn: 'সক্রিয় বর্ণনা (Active)',
  },
  {
    simple: 'Noun + V3 + (by বা Phrase) …',
    simpleLinks: [{ ruleId: 'S14', code: 'S-14', targetType: 'simple' }],
    complex: 'Noun + who বা which বা that + am বা is বা are বা was বা were + V3 …',
    complexLinks: [{ ruleId: 'C14', code: 'C-14', targetType: 'complex' }],
    compound: 'Clause 1 (Noun) + and + it বা they + am বা is বা are বা was বা were + V3 …',
    compoundLinks: [],
    noteBn: 'Passive বর্ণনা (V3)',
  },
  {
    simple: 'Noun + through the use of X বা Our present + Noun বা Noun + to + V1',
    simpleLinks: [],
    complex: 'Noun + which use X বা Noun + in which + Clause বা Noun + which will + V1',
    complexLinks: [
      { ruleId: 'C15', code: 'C-15', targetType: 'complex' },
      { ruleId: 'C17', code: 'C-17', targetType: 'complex' },
    ],
    compound: 'Clause + uses X + and + Noun বা Subject + takes Noun + and it will + V1',
    compoundLinks: [],
    noteBn: 'Noun-এর বিশেষণীয় সম্প্রসারণ',
  },
  {
    simple: 'Adj + Noun বা The + Adj (শ্রেণি) বা Noun, Appositive',
    simpleLinks: [{ ruleId: 'S15', code: 'S-15', targetType: 'simple' }],
    complex: 'Noun + who বা which + be + Adj বা Those who are + Adj বা Noun + who + be + Noun',
    complexLinks: [
      { ruleId: 'C10', code: 'C-10', targetType: 'complex' },
      { ruleId: 'C11', code: 'C-11', targetType: 'complex' },
      { ruleId: 'C12', code: 'C-12', targetType: 'complex' },
    ],
    compound: 'Subject + be + Noun + and + it বা he + be + Adj বা Noun + and he was called X',
    compoundLinks: [{ ruleId: 'P18', code: 'P-18', targetType: 'compound' }],
    noteBn: 'বিশেষণ, শ্রেণি ও পরিচয়',
  },
  {
    simple: 'X + Verb … (সরাসরি মূল Subject বা পদ)',
    simpleLinks: [{ ruleId: 'S16', code: 'S-16', targetType: 'simple' }],
    complex: 'It is বা was + X + who বা which বা that + Verb …',
    complexLinks: [{ ruleId: 'C9', code: 'C-09', targetType: 'complex' }],
    compound: 'Clause 1 + and + it is বা was + X',
    compoundLinks: [],
    noteBn: 'কোনো পদকে জোর দেওয়া (Cleft)',
  },
  {
    simple: 'Subject + see বা hear + Object + V-ing বা Clause',
    simpleLinks: [{ ruleId: 'S13', code: 'S-13', targetType: 'simple' }],
    complex: 'Subject + Verb + that + Clause 2',
    complexLinks: [{ ruleId: 'C22', code: 'C-22', targetType: 'complex' }],
    compound: 'Clause 2 + and + Subject + Verb + it বা this',
    compoundLinks: [{ ruleId: 'P17', code: 'P-17', targetType: 'compound' }],
    noteBn: 'Noun Clause (that)',
  },
  {
    simple: 'Subject + Verb + for + Noun + to be + Adj',
    simpleLinks: [{ ruleId: 'S18', code: 'S-18', targetType: 'simple' }],
    complex: 'Subject + Verb + that + Noun + will be + Adj',
    complexLinks: [],
    compound: 'Noun + will be + Adj + and + Subject + Verb + it',
    compoundLinks: [],
    noteBn: 'ভবিষ্যৎ প্রত্যাশা বা ধারণা',
  },
  {
    simple: 'Subject + Verb + Noun Phrase',
    simpleLinks: [{ ruleId: 'S17', code: 'S-17', targetType: 'simple' }],
    complex: 'Subject + Verb + what + Noun Phrase + be বা how + Adj + Subject + Verb',
    complexLinks: [{ ruleId: 'C18', code: 'C-18', targetType: 'complex' }],
    compound: 'Subject + Verb + Noun Phrase + and + Subject + knows how it is',
    compoundLinks: [],
    noteBn: 'Noun Clause (what বা how)',
  },
  {
    simple: 'Clause + according to + Possessive + V-ing বা Noun',
    simpleLinks: [{ ruleId: 'S9', code: 'S-09', targetType: 'simple' }],
    complex: 'Clause + as + Subject + Verb …',
    complexLinks: [],
    compound: 'Subject + Verb … + and accordingly + Clause',
    compoundLinks: [],
    noteBn: 'অনুযায়ী বা অনুসারে',
  },
  {
    simple: 'Clause + until + Possessive + Noun',
    simpleLinks: [{ ruleId: 'S10', code: 'S-10', targetType: 'simple' }],
    complex: 'Clause + until + Subject + had + V3 …',
    complexLinks: [],
    compound: 'Clause + till then + Clause',
    compoundLinks: [],
    noteBn: 'নির্দিষ্ট সময় পর্যন্ত (until)',
  },
  {
    simple: 'Subject + Verb + Noun Phrase (অবস্থান বা অস্তিত্ব)',
    simpleLinks: [],
    complex: 'There are + Noun Phrase + which + Subject + Verb',
    complexLinks: [],
    compound: 'There are + Noun Phrase + and + Subject + Verb + them',
    compoundLinks: [{ ruleId: 'P19', code: 'P-19', targetType: 'compound' }],
    noteBn: 'বিশেষ বস্তু বা বিষয় উল্লেখ',
  },
  {
    simple: 'Besides + being বা V-ing + A, Subject + Verb + B',
    simpleLinks: [{ ruleId: 'S25', code: 'S-25', targetType: 'simple' }],
    complex: 'Subject + who is বা does + A + also + does + B',
    complexLinks: [],
    compound: 'Subject + be বা Verb + not only + A + but also + B',
    compoundLinks: [],
    noteBn: 'একসাথে দুটি গুণ বা কাজ',
  },
];

export const OTHER_GLANCE_ROWS: Record<
  'negative' | 'affirmative' | 'interrogative' | 'assertive' | 'exclamatory' | 'degree',
  OtherGlanceRow[]
> = {
  negative: [
    { fromLabel: 'Only / Alone (ব্যক্তি / আল্লাহ)', toLabel: 'None but', category: 'negative', links: [{ ruleId: 'N1', code: 'N-01', targetType: 'negative' }], noteBn: 'ব্যক্তি বা স্রষ্টার ক্ষেত্রে' },
    { fromLabel: 'Only (বস্তু / ধারণা / সংখ্যা)', toLabel: 'Nothing but / Not more than', category: 'negative', links: [{ ruleId: 'N2', code: 'N-02', targetType: 'negative' }], noteBn: 'বস্তু বা সংখ্যা বোঝালে' },
    { fromLabel: 'Everyone / Everybody / Every + Noun', toLabel: 'There is no + Noun + but …', category: 'negative', links: [{ ruleId: 'N3', code: 'N-03', targetType: 'negative' }], noteBn: 'সবাই/প্রতিটি অর্থে' },
    { fromLabel: 'Almost every + Noun', toLabel: 'There is hardly any + Noun + that does not …', category: 'negative', links: [{ ruleId: 'N4', code: 'N-04', targetType: 'negative' }], noteBn: 'প্রায় অর্থে' },
    { fromLabel: 'Must / Have to / Has to', toLabel: 'Cannot but + V1 / Cannot help + V-ing', category: 'negative', links: [{ ruleId: 'N5', code: 'N-05', targetType: 'negative' }], noteBn: 'বাধ্যবাধকতা' },
    { fromLabel: 'Both … and / and', toLabel: 'Not only … but also', category: 'negative', links: [{ ruleId: 'N6', code: 'N-06', targetType: 'negative' }], noteBn: 'উভয়ই বোঝালে' },
    { fromLabel: 'As soon as', toLabel: 'No sooner had + Sub + V3 … than', category: 'negative', links: [{ ruleId: 'N7', code: 'N-07', targetType: 'negative' }], noteBn: 'সাথে সাথেই অর্থে' },
    { fromLabel: 'Very + Adjective', toLabel: 'not a little + Adjective', category: 'negative', links: [{ ruleId: 'N8', code: 'N-08', targetType: 'negative' }], noteBn: 'তীব্রতা বোঝাতে' },
    { fromLabel: 'Always + শব্দ', toLabel: 'Never + বিপরীত শব্দ (Antonym)', category: 'negative', links: [{ ruleId: 'N9', code: 'N-09', targetType: 'negative' }], noteBn: 'সর্বদা অর্থে' },
    { fromLabel: 'Auxiliary / Verb + শব্দ', toLabel: 'not / do not / does not / did not + Antonym', category: 'negative', links: [{ ruleId: 'N10', code: 'N-10', targetType: 'negative' }], noteBn: 'বিপরীত শব্দ যোগে' },
  ],
  affirmative: [
    { fromLabel: 'not / do not / did not + Antonym', toLabel: 'মূল হ্যাঁ-বোধক শব্দ (Affirmative Word)', category: 'affirmative', links: [{ ruleId: 'A1', code: 'A-01', targetType: 'affirmative' }], noteBn: 'বিপরীত শব্দ তুলে দিয়ে' },
    { fromLabel: 'not … without', toLabel: 'only with', category: 'affirmative', links: [{ ruleId: 'A2', code: 'A-02', targetType: 'affirmative' }], noteBn: 'শর্তমূলক' },
    { fromLabel: 'never + Antonym', toLabel: 'always + Affirmative Word', category: 'affirmative', links: [{ ruleId: 'A3', code: 'A-03', targetType: 'affirmative' }], noteBn: 'চিরন্তন/সর্বদা অর্থে' },
    { fromLabel: 'not only … but also', toLabel: 'both … and', category: 'affirmative', links: [{ ruleId: 'A4', code: 'A-04', targetType: 'affirmative' }], noteBn: 'যুগল সংযোগ' },
    { fromLabel: 'nothing but', toLabel: 'only', category: 'affirmative', links: [{ ruleId: 'A6', code: 'A-06', targetType: 'affirmative' }], noteBn: 'একক সীমাবদ্ধতা' },
    { fromLabel: 'could not but / cannot help', toLabel: 'had to / must', category: 'affirmative', links: [{ ruleId: 'A7', code: 'A-07', targetType: 'affirmative' }], noteBn: 'বাধ্যবাধকতা' },
  ],
  interrogative: [
    { fromLabel: 'Sub + Auxiliary (is/was/can) …', toLabel: "Aux + n't + Sub …?", category: 'interrogative', links: [{ ruleId: 'I1', code: 'I-01', targetType: 'interrogative' }], noteBn: 'হ্যাঁ-বোধক Auxiliary' },
    { fromLabel: "Sub + Aux + not / don't …", toLabel: 'Aux + Sub …?', category: 'interrogative', links: [{ ruleId: 'I2', code: 'I-02', targetType: 'interrogative' }], noteBn: 'না-বোধক Auxiliary' },
    { fromLabel: 'never / nothing but', toLabel: 'Aux + Sub + ever / anything but …?', category: 'interrogative', links: [{ ruleId: 'I3', code: 'I-03', targetType: 'interrogative' }], noteBn: 'never → ever' },
    { fromLabel: 'Sub + V1 / V(s/es)', toLabel: "Don't / Doesn't + Sub + V1 …?", category: 'interrogative', links: [{ ruleId: 'I4', code: 'I-04', targetType: 'interrogative' }], noteBn: 'Present Simple' },
    { fromLabel: 'Sub + V2 (Past)', toLabel: "Didn't + Sub + V1 …?", category: 'interrogative', links: [{ ruleId: 'I5', code: 'I-05', targetType: 'interrogative' }], noteBn: 'Past Simple' },
    { fromLabel: 'Everybody / Everyone / All + Verb', toLabel: "Who doesn't / didn't + V1 …?", category: 'interrogative', links: [{ ruleId: 'I6', code: 'I-06', targetType: 'interrogative' }], noteBn: 'সবাই বোঝালে' },
    { fromLabel: 'Nobody / No one / None + Verb', toLabel: 'Who + Verb …?', category: 'interrogative', links: [{ ruleId: 'I7', code: 'I-07', targetType: 'interrogative' }], noteBn: 'কেউ না বোঝালে' },
    { fromLabel: 'Only + ব্যক্তি', toLabel: 'Who but + ব্যক্তি …?', category: 'interrogative', links: [{ ruleId: 'I8', code: 'I-08', targetType: 'interrogative' }], noteBn: 'শুধু ব্যক্তি' },
  ],
  assertive: [
    { fromLabel: "Aux + n't + Sub …?", toLabel: 'Sub + Aux (হ্যাঁ-বোধক) … .', category: 'assertive', links: [{ ruleId: 'R1', code: 'R-01', targetType: 'assertive' }], noteBn: 'না-বোধক প্রশ্ন' },
    { fromLabel: 'Does / Did / Are + Sub …?', toLabel: 'Sub + does/did not / are no … .', category: 'assertive', links: [{ ruleId: 'R2', code: 'R-02', targetType: 'assertive' }], noteBn: 'হ্যাঁ-বোধক প্রশ্ন' },
    { fromLabel: "Who doesn't / didn't …?", toLabel: 'Everyone / Everybody + Verb … .', category: 'assertive', links: [{ ruleId: 'R3', code: 'R-03', targetType: 'assertive' }], noteBn: 'Who doesn’t রূপ' },
    { fromLabel: 'Is there anybody who does not …?', toLabel: 'Everybody + Verb … .', category: 'assertive', links: [{ ruleId: 'R4', code: 'R-04', targetType: 'assertive' }], noteBn: 'বিশেষ গঠন' },
    { fromLabel: 'Who + হ্যাঁ-বোধক Verb …?', toLabel: 'None / Nobody + Verb … .', category: 'assertive', links: [{ ruleId: 'R5', code: 'R-05', targetType: 'assertive' }], noteBn: 'Who + হ্যাঁ-বোধক' },
  ],
  exclamatory: [
    { fromLabel: 'Sub + Verb + a/an + (very/great) + Adj + Noun.', toLabel: 'What a/an + Adj + Noun + Sub + Verb!', category: 'exclamatory', links: [{ ruleId: 'E1', code: 'E-01', targetType: 'exclamatory' }], noteBn: 'Article (a/an) যুক্ত' },
    { fromLabel: 'Sub + Verb + (very) + Adj / Adv.', toLabel: 'How + Adj / Adv + Sub + Verb!', category: 'exclamatory', links: [{ ruleId: 'E2', code: 'E-02', targetType: 'exclamatory' }], noteBn: 'Article ছাড়া' },
    { fromLabel: 'What a/an + Adj + Noun + Sub + Verb!', toLabel: 'Sub + Verb + a very + Adj + Noun.', category: 'exclamatory', links: [{ ruleId: 'E3', code: 'E-03', targetType: 'exclamatory' }], noteBn: 'What a/an → Assertive' },
    { fromLabel: 'How + Adj + Sub + Verb!', toLabel: 'Sub + Verb + very + Adj.', category: 'exclamatory', links: [{ ruleId: 'E4', code: 'E-04', targetType: 'exclamatory' }], noteBn: 'How → Assertive' },
    { fromLabel: 'Alas! + Clause', toLabel: 'It is a matter of sorrow that + Clause.', category: 'exclamatory', links: [{ ruleId: 'E5', code: 'E-05', targetType: 'exclamatory' }], noteBn: 'দুঃখ প্রকাশ' },
    { fromLabel: 'Would that / Had + Clause!', toLabel: 'I wish + Clause.', category: 'exclamatory', links: [{ ruleId: 'E6', code: 'E-06', targetType: 'exclamatory' }], noteBn: 'ইচ্ছা প্রকাশ' },
  ],
  degree: [
    { fromLabel: 'No other + Noun + as + Pos + as + X', toLabel: 'X + be + the + Superlative + Noun.', category: 'degree', links: [{ ruleId: 'D1', code: 'D-01', targetType: 'degree' }], noteBn: 'Positive → Superlative' },
    { fromLabel: 'Sub + be + the + Superlative + Noun', toLabel: 'No other + Noun + be + as + Pos + as + Sub.', category: 'degree', links: [{ ruleId: 'D2', code: 'D-02', targetType: 'degree' }], noteBn: 'Superlative → Positive' },
    { fromLabel: 'Sub + be + Comparative + than any other + Noun', toLabel: 'No other + Noun + be + as + Pos + as + Sub.', category: 'degree', links: [{ ruleId: 'D3', code: 'D-03', targetType: 'degree' }], noteBn: 'Comparative → Positive' },
    { fromLabel: 'Nothing is + more + Adj + than + X', toLabel: 'X + is + the most + Adj + thing.', category: 'degree', links: [{ ruleId: 'D4', code: 'D-04', targetType: 'degree' }], noteBn: 'Comparative → Superlative' },
    { fromLabel: 'No other + Noun + V + as many + Plural + as + X', toLabel: 'X + V + more + Plural + than any other + Noun.', category: 'degree', links: [{ ruleId: 'D5', code: 'D-05', targetType: 'degree' }], noteBn: 'Positive → Comparative' },
    { fromLabel: 'A + be not + as + Pos + as + B', toLabel: 'B + be + Comparative + than + A.', category: 'degree', links: [{ ruleId: 'D6', code: 'D-06', targetType: 'degree' }], noteBn: 'দুটির তুলনা' },
  ],
};

export const CHANGING_RULE_BOOK_SECTIONS: RuleBookSection[] = [
  // 1. Complex to Simple (HTML Pages 2–5)
  {
    id: 'sec-complex-to-simple',
    heading: 'Complex to Simple',
    targetCategories: ['simple', 'complex'],
    items: [
      {
        variant: 'num',
        badge: '1',
        bodyBn:
          'Since/ as/ when যুক্ত Complex Sentence-এর দুটি clause-এ যদি মূল verb থাকে তবে simple sentence-এ পরিবর্তন করার সময় since/as/when বাদ দিয়ে ১ম clause-এর মূল verb-এর base form-এর সাথে ing + ১ম clause-এর বাকি অংশ + দ্বিতীয় clause-এর subject-এর জায়গায় ১ম clause-এর subject + দ্বিতীয় clause-এর বাকি অংশ লিখতে হবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'When I went to class, I met my friends.' },
              { label: 'Simple', text: 'Going to class, I met my friends.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S5', code: 'S-05', targetType: 'simple' }],
      },
      {
        variant: 'star',
        badge: '★',
        bodyBn:
          'কিন্তু দুটি clause-এর subject যদি ভিন্ন হয় তাহলে since/as/when বাদ দিতে হবে + প্রথম clause-এর subject দিয়ে sentence শুরু করতে হবে + am, is, are, was, were-এর পরিবর্তে being এবং have, has, had-এর পরিবর্তে having বসাতে হবে। Sentence-এ আর কোনো পরিবর্তন হবে না।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'When the meeting was over, all the teachers were going home.' },
              { label: 'Simple', text: 'The meeting being over, all the teachers were going home.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S5', code: 'S-05', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '2',
        bodyBn:
          'Since/ as যুক্ত Complex Sentence-এর কোনো clause দ্বারা যদি কারণ বোঝায় তাহলে ঐ clause-এর পূর্বে because of/ due to/ owing to/ on account of + subject-এর Possessive form + am, is, are, was, were থাকলে being এবং have, has, had থাকলে having + কারণ যুক্ত clause-এর বাকি অংশ + অপর clause অপরিবর্তিত অবস্থায় বসাতে হয়।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'As he was meritorious, he stood first in the competition.' },
              { label: 'Simple', text: 'Because of his being meritorious, he stood first in the competition.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S8', code: 'S-08', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '3',
        bodyBn:
          'If দ্বারা সূচিত Negative Complex Sentence-এর দুটি clause-এর subject ভিন্ন হলে: If-এর পরিবর্তে Without + subject-এর possessive form + মূল verb-এর base form-এর সাথে ing যোগ (auxiliary verb ও not উঠে যাবে) + বাকি অংশ (যদি থাকে) পরবর্তী clause বসিয়ে Simple sentence-এ পরিবর্তন করতে হবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'If you do not work hard, I cannot help you.' },
              { label: 'Simple', text: 'Without your working hard, I cannot help you.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S4', code: 'S-04', targetType: 'simple' }],
      },
      {
        variant: 'star',
        badge: '★',
        bodyBn: 'কিন্তু দুটি clause-এর subject একই হলে Without এরপর subject প্রয়োজন নেই।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'If you do not work hard, you will not succeed in life.' },
              { label: 'Simple', text: 'Without working hard, you will not succeed in life.' },
            ],
          },
        ],
      },
      {
        variant: 'star',
        badge: '★',
        bodyBn: 'Unless যুক্ত Complex sentence-কে simple করতে একই নিয়ম প্রয়োগ করতে হয়।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'Unless you try heart and soul, you cannot cut a good figure in the exam.' },
              { label: 'Simple', text: 'Without trying heart and soul, you cannot cut a good figure in the exam.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S4', code: 'S-04', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '4',
        bodyBn: 'If যুক্ত শর্তমূলক Complex sentence-টি affirmative হলে Without-এর পরিবর্তে শুধু by বসাতে হবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'If you worked hard, you would shine in life.' },
              { label: 'Simple', text: 'By working hard, you would shine in life.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S2', code: 'S-02', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '5',
        bodyBn:
          'So that/ in order that যুক্ত Complex sentence-কে simple-এ পরিবর্তন করতে হলে Sentence-এর প্রথম থেকে so that-এর পূর্ব পর্যন্ত বসবে + so that স্থানে to/ in order to + so that-এর পরের subject ও Aux. V. উঠে যাবে + মূল verb-এর present form + verb-এর পরের অংশ বসাতে হবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'He studies hard so that he can make a brilliant result.' },
              { label: 'Simple', text: 'He studies hard in order to make a brilliant result.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'S1', code: 'S-01', targetType: 'simple' },
          { ruleId: 'S3', code: 'S-03', targetType: 'simple' },
        ],
      },
      {
        variant: 'num',
        badge: '6',
        bodyBn: 'So ........ that যুক্ত Negative complex sentence-কে simple-এ পরিবর্তন করতে হলে—',
        structureLine: 'Subject + verb + so স্থানে too + adjective + that স্থানে to + subject হতে মূল verb-এর present form + বাকি অংশ।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'He is so weak that he cannot carry the load.' },
              { label: 'Simple', text: 'He is too weak to carry the load.' },
            ],
          },
        ],
      },
      {
        variant: 'star',
        badge: '★',
        bodyBn: 'উভয় clause-এর Subject ভিন্ন হলে দ্বিতীয় অংশের Subject-কে object-এ পরিণত করে তার পূর্বে for বসাতে হয়।',
      },
      {
        variant: 'num',
        badge: '7',
        bodyBn: 'Though/ Although যুক্ত Complex sentence-কে simple-এ পরিবর্তন করার সময়—',
        structureLine:
          'Though/ Although-এর পরিবর্তে In spite of/ Despite/ notwithstanding + subject-এর possessive form + মূল verb-এর সাথে ing যোগ (কিন্তু am/is/are/was/were থাকলে being এবং have/has/had থাকলে having) + ১ম clause-এর বাকি অংশ + ২য় clause বসাতে হবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'Though he worked hard, he could not succeed.' },
              { label: 'Simple', text: 'In spite of his working hard, he could not succeed.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '8',
        bodyBn:
          'Relative pronoun + মূল verb থাকলে simple করার সময় Relative pronoun বাদ দিয়ে শুধু মূল verb-এর base form-এর সাথে ing যোগ করতে হয়।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'The students who work hard in student life become successful in future.' },
              { label: 'Simple', text: 'The students working hard in student life become successful in future.' },
              { label: 'Complex', text: 'The writer lived in a cabin that belonged to the orphanage.' },
              { label: 'Simple', text: 'The writer lived in a cabin belonging to the orphanage.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S11', code: 'S-11', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '9',
        bodyBn:
          'Relative pronoun + auxiliary verb + মূল verb (present participle বাদে) থাকলে simple করার সময় Relative pronoun ও Auxiliary verb বাদ দিয়ে মূল verb-এর base form-এর সাথে ing যোগ করতে হয়।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'This is the man who is begging from door to door.' },
              { label: 'Simple', text: 'This is the man begging from door to door.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S12', code: 'S-12', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '10',
        bodyBn:
          'Relative pronoun + aux. V + P. verb-এর Past participle যুক্ত বাক্যকে simple করতে Relative pronoun সহ Past participle-এর পূর্ববর্তী সবকিছু বাদ দিতে হবে। আর কোনো পরিবর্তন হবে না।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'The bi-cycle which was imported from India is out of date now.' },
              { label: 'Simple', text: 'The bi-cycle imported from India is out of date now.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S14', code: 'S-14', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '11',
        bodyBn:
          'Relative pronoun + be verb + adjective যুক্ত বাক্যকে simple করতে Relative pronoun ও adjective-এর পূর্ববর্তী verb উঠিয়ে দিয়ে adjective-টিকে subject-এ ব্যবহৃত noun-এর পূর্বে বসাতে হবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'The boy who is industrious can shine in life.' },
              { label: 'Simple', text: 'An industrious boy can shine in life.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S15', code: 'S-15', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '12',
        bodyBn:
          'When + সময়, বয়স বা চলমান কাজ প্রকাশক Complex sentence-কে simple করতে when ও when পরবর্তী subject ও verb উঠে গিয়ে ছোট সময়ের পূর্বে at এবং বড় সময় বা ঋতুর পূর্বে in, বয়সের পূর্বে at the age of ও চলমান কাজের পূর্বে at the time of বসাতে হবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'When it was daylight, I was half awakened by the sound of chopping.' },
              { label: 'Simple', text: 'At daylight, I was half awakened by the sound of chopping.' },
              { label: 'Complex', text: 'When it was 1997, I passed the SSC exam.' },
              { label: 'Simple', text: 'In 1997, I passed the SSC exam.' },
              { label: 'Complex', text: 'When he was twelve, he came to school.' },
              { label: 'Simple', text: 'At the age of twelve, he came to school.' },
              { label: 'Complex', text: 'When I was reading, Zahid came to me.' },
              { label: 'Simple', text: 'At the time of my reading, Zahid came to me.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'S6', code: 'S-06', targetType: 'simple' },
          { ruleId: 'S7', code: 'S-07', targetType: 'simple' },
        ],
      },
      {
        variant: 'star',
        badge: '★',
        bodyBn: 'When যুক্ত clause-এ কোনো personal object থাকলে তার possessive করতে হয়।',
      },
      {
        variant: 'num',
        badge: '13',
        bodyBn:
          "What যুক্ত 'কী' অর্থ প্রকাশক clause-এর শেষে verb থাকলে simple করার সময় what-এর পূর্ব পর্যন্ত বসে + what ও বাক্যের শেষে ব্যবহৃত to be verb বাদ দিয়ে বাকি অংশের শুধু possessive ও noun অংশ বসে।",
        examples: [
          {
            items: [
              { label: 'Complex', text: 'I know what his address is.' },
              { label: 'Simple', text: 'I know his address.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S17', code: 'S-17', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '14',
        bodyBn:
          'Complex sentence-এ it is certain, it is sudden, it is sure + that থাকলে Simple sentence-এ পরিণত করার সময় তাদেরকে adverb অর্থাৎ certainly, suddenly, surely-তে পরিণত করতে হয়।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'It is sure that he has done it.' },
              { label: 'Simple', text: 'Surely he has done it.' },
              { label: 'Complex', text: 'It was sudden that his mother died.' },
              { label: 'Simple', text: 'Suddenly his mother died.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '15',
        bodyBn:
          'Complex sentence-এ subordinate clause-এ sub এরপর be verb + noun/adjective থাকলে simple sentence-এ পরিণত করার সময় subordinate conjunction বাদ দিয়ে এর পরবর্তী subject-এর objective form + to be + noun/adjective বসবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'I know that he is a poet.' },
              { label: 'Simple', text: 'I know him to be a poet.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'S13', code: 'S-13', targetType: 'simple' },
          { ruleId: 'S18', code: 'S-18', targetType: 'simple' },
        ],
      },
      {
        variant: 'num',
        badge: '16',
        bodyBn:
          'After/before/till/until যুক্ত subordinate clause-কে after/before/till/until + possessive + gerund/noun-এ পরিণত করে simple করা যায়। তবে উভয় clause-এর subject একই হলে possessive অর্থাৎ his/her না লিখলেও চলে। যেমন:',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'The patient had died before the doctor came.' },
              { label: 'Simple', text: "The patient had died before the doctor's coming." },
              { label: 'Complex', text: 'Wait here until I return.' },
              { label: 'Simple', text: 'Wait here until my return.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S10', code: 'S-10', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '17',
        bodyBn:
          'As if/ As though যুক্ত subordinate adverb clause of manner-কে like বিশিষ্ট prepositional phrase-এ পরিণত করে complex sentence-কে simple করা যায়।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'He speaks as if he were mad.' },
              { label: 'Simple', text: 'He speaks like a mad man.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '18',
        bodyBn:
          'Such .... that যুক্ত adverb clause-কে because of + possessive + gerund/noun-এ পরিণত করে complex sentence-কে simple করা যায়।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'He is such a fool that he cannot understand this.' },
              { label: 'Simple', text: 'Because of his foolishness, he cannot understand this.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '19',
        bodyBn:
          'No sooner ... than / As soon as .. / Hardly ... when/before / Scarcely .... when বিশিষ্ট adverb clause-এর পরিবর্তে just after / Immediately after + (possessive) + gerund/noun ব্যবহার করে simple sentence করা যায়।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'No sooner had we reached the station than the train left.' },
              { label: 'Simple', text: 'Just after our reaching the station, the train left.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '20',
        bodyBn: 'As + clause, so + clause-এর ক্ষেত্রে according to যোগে complex sentence-কে simple করা যায়।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'As you sow, so (will) you reap.' },
              { label: 'Simple', text: 'You will reap according to your sowing.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S9', code: 'S-09', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '21',
        bodyBn: 'As much as + clause-এর ক্ষেত্রে according to যোগে complex sentence-কে simple করা যায়।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'You can take as much as you need.' },
              { label: 'Simple', text: 'You can take according to your need.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '22',
        bodyBn: 'Relative pronoun-এর পরে subject থাকলে তাকে to + infinitive-এ পরিণত করে simple করা যায়।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'He would have enough food with which he could feed his family.' },
              { label: 'Simple', text: 'He would have enough food to feed his family.' },
            ],
          },
        ],
      },
      {
        variant: 'star',
        badge: '★',
        bodyBn:
          'Relative pronoun object হিসেবে ব্যবহৃত হলে কোনো সময় সে clause-টিকে past participle + by + object-এ পরিণত করে simple করা যায়।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'The pen which I bought is lost.' },
              { label: 'Simple', text: 'The pen bought by me is lost.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S14', code: 'S-14', targetType: 'simple' }],
      },
    ],
  },

  // 2. Compound to Simple (HTML Pages 5–7)
  {
    id: 'sec-compound-to-simple',
    heading: 'Compound to Simple',
    targetCategories: ['simple', 'compound'],
    items: [
      {
        variant: 'num',
        badge: '1',
        bodyBn:
          'And যুক্ত Compound Sentence-এর উভয় অংশের Subject একই হলে এবং উভয় অংশে মূল verb থাকলে simple sentence-এ পরিবর্তন করার সময় প্রথম clause-এর verb-এর present form-এর সাথে ing যোগ (present participle) করতে হবে + ১ম clause-এর বাকি অংশ বসবে এবং and উঠে যাবে + ১ম clause-এর subject বসবে এবং দ্বিতীয় বাক্যের বাকি অংশ বসবে।',
        examples: [
          {
            items: [
              { label: 'Compound', text: 'He closed the door and (he) went back to sleep.' },
              { label: 'Simple', text: 'Closing the door, he went back to sleep.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'S19', code: 'S-19', targetType: 'simple' },
          { ruleId: 'S20', code: 'S-20', targetType: 'simple' },
        ],
      },
      {
        variant: 'num',
        badge: '2',
        bodyBn:
          'And যুক্ত Compound Sentence-এর উভয় অংশের subject ভিন্ন হলে প্রথম clause-এর subject দিয়ে sentence শুরু করতে হবে। অতঃপর প্রথম clause-এর am/is/are/was/were থাকলে being এবং have/has/had থাকলে having বসবে। এরপর প্রথম clause-এর বাকি অংশ + and উঠে গিয়ে comma + ২য় clause বসবে।',
        examples: [
          {
            items: [
              { label: 'Compound', text: 'The sun had set and I came back home.' },
              { label: 'Simple', text: 'The sun having set, I came back home.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '3',
        bodyBn:
          'And যুক্ত Compound Sentence-এর উভয় clause-এর subject এক হলে এবং একটি যখন অপরটির কারণ হয় তখন because of বসিয়ে তারপর প্রথম clause-এর subject-এর possessive form + verb-এর present form-এর সাথে ing + ১ম clause-এর বাকি অংশ + and উঠে যাবে এবং comma বসবে + ২য় clause-টি বসবে।',
        examples: [
          {
            items: [
              { label: 'Compound', text: 'He studied hard and so he got GPA-5 in SSC examination.' },
              { label: 'Simple', text: 'Because of his studying hard, he got GPA-5 in SSC examination.' },
              { label: 'Compound', text: 'He has much money and he can buy a car.' },
              { label: 'Simple', text: 'Because of his having much money, he can buy a car.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S20', code: 'S-20', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '4',
        bodyBn:
          'And যুক্ত Compound Sentence-এর and-এর আগের clause-টি Imperative হলে simple করার সময় ঐ clause-এর আগে by বসবে তারপর verb-এর সাথে ing যোগ হবে ও and উঠে যাবে এবং sentence-এর বাকি অংশ বসবে।',
        examples: [
          {
            items: [
              { label: 'Compound', text: 'Study hard and you will prosper in life.' },
              { label: 'Simple', text: 'By studying hard you will prosper in life.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '5',
        bodyBn:
          'Or/otherwise যুক্ত compound sentence-এর প্রথম clause-টি imperative হলে simple sentence-এ পরিবর্তন করার সময় প্রথমেই without বসবে এবং প্রথম clause-এর (verb-এর) সাথে ing যোগ হবে, Or/otherwise উঠে যাবে এবং sentence-এর বাকি অংশ বসবে।',
        examples: [
          {
            items: [
              { label: 'Compound', text: 'Work hard or you will not prosper.' },
              { label: 'Simple', text: 'Without working hard, you will not prosper.' },
              { label: 'Compound', text: 'Do or die.' },
              { label: 'Simple', text: 'Without doing, you will die.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S24', code: 'S-24', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '6',
        bodyBn:
          'But যুক্ত Compound Sentence-কে simple sentence-এ পরিবর্তন করার সময় but-এর পূর্বের clause-এর আগে in spite of/ despite + subject-এর possessive form এবং verb + ing / adjective-এর noun form + প্রথম clause-এর বাকি অংশ বসবে + but উঠে গিয়ে প্রথম clause-এর subject বসবে + ২য় clause-এর বাকি অংশ বসবে।',
        examples: [
          {
            items: [
              { label: 'Compound', text: 'He is poor but honest.' },
              { label: 'Simple', text: 'In spite of his poverty, he is honest.' },
              { label: 'Or,', text: 'In spite of his being poor, he is honest.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S23', code: 'S-23', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '7',
        bodyBn:
          'But যুক্ত sentence there দ্বারা শুরু হলে there এবং তার সাথের verb উঠে গিয়ে In spite of বসবে এবং তারপর but এরপর থেকে sentence-এর শেষ পর্যন্ত বসবে।',
        examples: [
          {
            items: [
              { label: 'Compound', text: 'There are a lot of rivers in Bangladesh but we lack water for cultivation.' },
              { label: 'Simple', text: 'In spite of a lot of rivers in Bangladesh, we lack water for cultivation.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '8',
        bodyBn:
          'সময় নির্দেশক compound sentence-কে simple করার সময় সময়বাচক clause-এর subject ও verb উঠে গিয়ে সময়বাচক অংশটির পূর্বে in/on/at অবস্থা অনুযায়ী বসবে ও and উঠে গিয়ে বাকি অংশ বসবে।',
        examples: [
          {
            items: [
              { label: 'Compound', text: 'It was 1999 and I passed the HSC exam.' },
              { label: 'Simple', text: 'In 1999, I passed the HSC exam.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S22', code: 'S-22', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '9',
        bodyBn: "'Not only ......... but also' যুক্ত compound sentence-কে simple করার নিয়ম:",
        structureLine:
          'প্রথমে Besides বসে + not only যুক্ত বাক্যের মূল verb-এর সাথে ing যোগ হয় + not only উঠে যাবে + but also-এর পূর্ব পর্যন্ত + কমা ( , ) বসে + মূল subject + but also অংশে verb না থাকলে প্রথম অংশের verb + but-এর পরের অংশ।',
        examples: [
          {
            items: [
              { label: 'Compound', text: 'Our teachers not only teach us but also guide us.' },
              { label: 'Simple', text: 'Besides teaching us, our teachers guide us.' },
              { label: 'Compound', text: 'We gave him not only food but also shelter.' },
              { label: 'Simple', text: 'Besides giving food, we gave him shelter.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S25', code: 'S-25', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '10',
        bodyBn: 'And দ্বারা যুক্ত উদ্দেশ্যমূলক compound sentence-কে Infinitive দ্বারা simple sentence করা হয়।',
        examples: [
          {
            items: [
              { label: 'Compound', text: 'Sinha reads attentively and she can make a good result.' },
              { label: 'Simple', text: 'Sinha reads attentively to make a good result.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'S21', code: 'S-21', targetType: 'simple' }],
      },
      {
        variant: 'num',
        badge: '11',
        bodyBn: 'And যুক্ত cause and effect জ্ঞাপক/নির্দেশক compound sentence-কে Too .... to দ্বারা simple sentence করা হয়।',
        examples: [
          {
            items: [
              { label: 'Compound', text: 'Reza is very lazy and he cannot prosper in life.' },
              { label: 'Simple', text: 'Reza is too lazy to prosper in life.' },
            ],
          },
        ],
      },
    ],
  },

  // 3. Simple to Complex (HTML Pages 7–10)
  {
    id: 'sec-simple-to-complex',
    heading: 'Simple to Complex',
    targetCategories: ['complex', 'simple'],
    items: [
      {
        variant: 'num',
        badge: '1',
        bodyBn:
          'Present Participle যুক্ত simple sentence-কে Complex sentence-এ পরিবর্তন করার সময় Present Participle-এর পরের অংশের tense ও subject অনুসারে নিম্নোক্ত structure অনুযায়ী বাক্য পরিবর্তন করতে হবে।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'Finishing the work, I went to bed.' },
              { label: 'Complex', text: 'When I finished the work, I went to bed.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'C5', code: 'C-05', targetType: 'complex' }],
      },
      {
        variant: 'num',
        badge: '2',
        bodyBn:
          'Being/having যুক্ত simple sentence-কে Complex sentence-এ পরিণত করার সময় tense মোতাবেক Being স্থানে am/is/are/was/were এবং having স্থানে have/has/had বসাতে হয় এবং উক্ত clause-এর প্রথমে Since/As (কারণ বোঝালে) কিংবা when (সময় বোঝালে) ব্যবহৃত হয়। উল্লেখ্য, Being/having যুক্ত clause-এ subject না থাকলে একই subject দুটি clause-এ বসে।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'The water being very salty, the mariners could not drink it.' },
              { label: 'Complex', text: 'Since the water was very salty, the mariners could not drink it.' },
              { label: 'Simple', text: 'Being very poor, the man could not buy a new shirt.' },
              { label: 'Complex', text: 'Since the man was poor, he could not buy a new shirt.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '3',
        bodyBn:
          'Sentence-এর প্রথমে Because of / owing to / Due to / On account of / For ইত্যাদি থাকলে Complex sentence-এ পরিবর্তন করার সময় structure নিম্নরূপ:',
        structureLine: 'উপর্যুক্ত preposition গুলোর পরিবর্তে since/as + subject + verb + adjective/noun + sentence-এর বাকি অংশ।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'Because of his being ill, he could not attend the meeting.' },
              { label: 'Complex', text: 'As he was ill, he could not attend the meeting.' },
              { label: 'Simple', text: 'Because of his honesty, he was rewarded.' },
              { label: 'Complex', text: 'Since he was honest, he was rewarded.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'C3', code: 'C-03', targetType: 'complex' }],
      },
      {
        variant: 'num',
        badge: '4',
        bodyBn:
          'Subject + Participle যুক্ত Simple Sentence-কে complex করার সময় প্রথমে subject + relative pronoun + tense অনুযায়ী aux. verb + প্রদত্ত Participle + sentence-এর বাকি অংশ।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'The boy running fast is my brother.' },
              { label: 'Complex', text: 'The boy who is running fast is my brother.' },
              { label: 'Simple', text: 'The car imported from Japan is running well.' },
              { label: 'Complex', text: 'The car which has been imported from Japan is running well.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'C13', code: 'C-13', targetType: 'complex' },
          { ruleId: 'C14', code: 'C-14', targetType: 'complex' },
          { ruleId: 'C15', code: 'C-15', targetType: 'complex' },
        ],
      },
      {
        variant: 'num',
        badge: '5',
        bodyBn: 'Subject + verb + object + present participle এরূপ structure বিশিষ্ট simple sentence-কে complex sentence-এ পরিবর্তন করতে হলে—',
        structureLine: 'Subject + verb + object এরপর relative pronoun + tense অনুযায়ী to be verb + present participle সহ বাকি অংশ বসাতে হবে।',
        extraNoteBn:
          'আবার simple sentence-এ Pronominal object (me, you, him, her) থাকলে প্রথমে Subject + verb + that/when + object-এর subjective form + to be verb + present participle সহ বাকি অংশ বসাতে হবে।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'I saw a man working in the field.' },
              { label: 'Complex', text: 'I saw a man who was working in the field.' },
              { label: 'Simple', text: 'I saw them working in the field.' },
              { label: 'Complex', text: 'I saw that they were working in the field.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'C13', code: 'C-13', targetType: 'complex' }],
      },
      {
        variant: 'num',
        badge: '6',
        bodyBn: 'Subject + verb + adjective + noun এরূপ structure বিশিষ্ট simple sentence-কে Complex Sentence-এ পরিবর্তন করার সময়—',
        structureLine: 'Subject + verb + noun + relative pronoun + verb + বাদপড়া adjective বসাতে হবে।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'He is an expert worker.' },
              { label: 'Complex', text: 'He is a worker who is expert.' },
              { label: 'Simple', text: 'Alam is an honest man.' },
              { label: 'Complex', text: 'Alam is a man who is honest.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'C11', code: 'C-11', targetType: 'complex' }],
      },
      {
        variant: 'num',
        badge: '7',
        bodyBn: 'Too ....... to যুক্ত simple sentence-কে complex sentence-এ পরিবর্তন করার সময়—',
        structureLine: 'Subject + verb + so + adjective + that + আবার subject + too/so পূর্ববর্তী verb মোতাবেক cannot/could not + verb.',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'He is too weak to walk.' },
              { label: 'Complex', text: 'He is so weak that he cannot walk.' },
              { label: 'Simple', text: 'He was too dull to understand it.' },
              { label: 'Complex', text: 'He was so dull that he could not understand it.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '8',
        bodyBn:
          'To/In order to যুক্ত উদ্দেশ্যমূলক sentence হলে to-এর পূর্ব পর্যন্ত অপরিবর্তিত রেখে to বা in order to-এর পরিবর্তে so that + প্রথম subject + tense অনুযায়ী can/could, may/might + পরের অংশ বসাতে হয়।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'We study in order to make a good result.' },
              { label: 'Complex', text: 'We study so that we can make a good result.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'C4', code: 'C-04', targetType: 'complex' },
          { ruleId: 'C8', code: 'C-08', targetType: 'complex' },
        ],
      },
      {
        variant: 'num',
        badge: '9',
        bodyBn:
          'Adjective + noun যুক্ত simple sentence-কে complex sentence-এ পরিণত করার সময় adjective-কে বাদ দিয়ে noun পর্যন্ত + উক্ত noun মোতাবেক relative pronoun + tense অনুযায়ী be verb + প্রদত্ত adjective + বাকি অংশ বসে।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'An industrious boy shines in life.' },
              { label: 'Complex', text: 'A boy who is industrious shines in life.' },
              { label: 'Simple', text: 'A dishonest man is hated by all.' },
              { label: 'Complex', text: 'A man who is dishonest is hated by all.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'C10', code: 'C-10', targetType: 'complex' },
          { ruleId: 'C12', code: 'C-12', targetType: 'complex' },
        ],
      },
      {
        variant: 'num',
        badge: '10',
        bodyBn:
          'কোনো Simple sentence-এ in the evening, in the morning, at night, in (the) spring, in winter, at the time of, at the age of থাকলে Complex-এ পরিণত করার সময় এদের স্থানে When + উপযুক্ত subject (he, she, it) + tense মোতাবেক be verb + সময়/বয়স/চলমান verb-টি বসে।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'I woke up at the time of raining.' },
              { label: 'Complex', text: 'I woke up when it was raining.' },
              { label: 'Simple', text: 'He came here at the age of 4.' },
              { label: 'Complex', text: 'He came here when he was 4.' },
              { label: 'Simple', text: 'They heard her at the time of shouting.' },
              { label: 'Complex', text: 'They heard her when she was shouting.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'C6', code: 'C-06', targetType: 'complex' },
          { ruleId: 'C7', code: 'C-07', targetType: 'complex' },
        ],
      },
      {
        variant: 'num',
        badge: '11',
        bodyBn:
          'Subject + verb + Object + to be যুক্ত Simple sentence-কে Complex sentence-এ পরিণত করার সময় object-এর পূর্ব পর্যন্ত বসে + that + object-এর subjective রূপ + to be স্থানে tense অনুযায়ী be verb + বাকি অংশ বসে।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'We knew him to be honest.' },
              { label: 'Complex', text: 'We knew that he was honest.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'C16', code: 'C-16', targetType: 'complex' }],
      },
      {
        variant: 'num',
        badge: '12',
        bodyBn:
          'In spite of/ Despite/ Notwithstanding/ For বা with (সত্ত্বেও অর্থে) যুক্ত simple sentence-কে complex sentence-এ পরিণত করার জন্য এ word/words উঠিয়ে দিয়ে এ অংশে although + subject + finite verb ব্যবহার করবে + principal clause বসাবে।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'In spite of/ Despite/ For/ With/ Notwithstanding his riches, he is unhappy.' },
              { label: 'Complex', text: 'Although he has riches/ is rich, he is unhappy.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'C19', code: 'C-19', targetType: 'complex' }],
      },
      {
        variant: 'num',
        badge: '13',
        bodyBn:
          'Until/till/before/after + gerund/noun-এর পরিবর্তে Until/till/before/after + clause ব্যবহার করে simple sentence-কে complex-এ পরিণত করা যায়।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'We waited there until his arrival.' },
              { label: 'Complex', text: 'We waited there until he arrived.' },
              { label: 'Simple', text: "The son left the place after his father's coming there." },
              { label: 'Complex', text: 'The son left the place after his father had come there.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '14',
        bodyBn:
          'Just after + gerund/noun-এর ক্ষেত্রে As soon as clause / No sooner had + subject + past participle + than + clause ব্যবহার করা যায়।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'Just after reaching there, we started our work.' },
              { label: 'Complex', text: 'As soon as we reached there, we started our work.' },
              { label: 'Or:', text: 'No sooner had we reached there than we started our work.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '15',
        bodyBn:
          'It-এর arbitrary ব্যবহার বলতে বোঝায় যেকোনো gender, person ও number-এর ক্ষেত্রে emphasis (জোর) বোঝাতে It-এর ব্যবহারকে। যেমন: তুমি কাজটি করেছ— You have done this. কিন্তু তুমিই কাজটি করেছ— It is you who/that have done this.',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'Health is wealth.' },
              { label: 'Complex', text: 'It is health that is wealth.' },
              { label: 'Simple', text: 'You cannot live on bread only.' },
              { label: 'Complex', text: 'It is only bread that you cannot live on.' },
              { label: 'Simple', text: 'He was stopped in the middle of his speech.' },
              { label: 'Complex', text: 'It was in the middle of his speech that he was stopped.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'C9', code: 'C-09', targetType: 'complex' }],
      },
      {
        variant: 'num',
        badge: '16',
        bodyBn: 'Subject + verb + noun phrase বিশিষ্ট object যুক্ত simple sentence-কে complex করার কিছু নিয়ম নিচে দেওয়া হলো:',
      },
      {
        variant: 'letter',
        badge: '(a)',
        bodyBn: 'Subject + verb + that-clause',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'His silence proves his guilt.' },
              { label: 'Complex', text: 'His silence proves that he is guilty.' },
              { label: 'Simple', text: 'He confessed his guilt.' },
              { label: 'Complex', text: 'He confessed that he was guilty.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'C16', code: 'C-16', targetType: 'complex' }],
      },
      {
        variant: 'letter',
        badge: '(b)',
        bodyBn: 'Subject + verb + what-clause',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'He asked me my name.' },
              { label: 'Complex', text: 'He asked me what my name was.' },
              { label: 'Simple', text: 'I know his address.' },
              { label: 'Complex', text: 'I know what his address is.' },
            ],
          },
        ],
      },
      {
        variant: 'letter',
        badge: '(c)',
        bodyBn: 'Subject + verb + where-clause',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'I know his birthplace.' },
              { label: 'Complex', text: 'I know where he was born.' },
              { label: 'Simple', text: 'Tell me the location of the clinic.' },
              { label: 'Complex', text: 'Tell me where the clinic is.' },
            ],
          },
        ],
      },
      {
        variant: 'letter',
        badge: '(d)',
        bodyBn: 'Subject + verb + how-clause',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'Can you tell me the process of doing the sum?' },
              { label: 'Complex', text: 'Can you tell me how I should/can do the sum?' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'C18', code: 'C-18', targetType: 'complex' }],
      },
      {
        variant: 'letter',
        badge: '(e)',
        bodyBn: 'Subject + verb + why-clause',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'He informed me of the reason of his doing this.' },
              { label: 'Complex', text: 'He informed me why he had done this.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '17',
        bodyBn:
          'Adverb বিশিষ্ট simple sentence-কে কোনো কোনো সময় It + be + adjective/with + noun/ noun phrase-এ পরিণত করে complex করা যায়।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'Unfortunately he failed.' },
              { label: 'Complex', text: 'It was unfortunate that he failed.' },
              { label: 'Simple', text: 'Luckily he passed the examination.' },
              { label: 'Complex', text: 'It was his luck that he passed the examination.' },
              { label: 'Simple', text: 'He left the place silently.' },
              { label: 'Complex', text: 'It was with silence that he left the place.' },
              { label: 'Simple', text: 'I faced the problem bravely.' },
              { label: 'Complex', text: 'It was with bravery that I faced the problem.' },
            ],
          },
        ],
      },
    ],
  },

  // 4. Compound to Complex (HTML Pages 10–11)
  {
    id: 'sec-compound-to-complex',
    heading: 'Compound to Complex',
    targetCategories: ['complex', 'compound'],
    subgroups: [
      {
        subHeading: 'সাধারণ নিয়ম:',
        items: [
          {
            variant: 'num',
            badge: '•',
            bodyBn:
              'Compound sentence-এর অন্তর্ভুক্ত clause গুলো co-ordinate clause। এ sentence-কে complex sentence-এ পরিণত করতে হলে যেকোনো একটি co-ordinate-কে sub-ordinate clause-এ পরিণত করতে হবে।',
          },
        ],
      },
      {
        subHeading: 'বিশেষ নিয়ম:',
        items: [
          {
            variant: 'num',
            badge: '1',
            bodyBn:
              'And যুক্ত compound sentence-এর অন্তর্ভুক্ত clause-টি যদি পরবর্তী clause-এর কারণ দর্শায় তবে প্রথম clause-এর শুরুতে as/since/because বসাবে এবং and উঠিয়ে দিয়ে তদস্থলে comma ( , ) বসাবে।',
            examples: [
              {
                items: [
                  { label: 'Compound', text: 'They gave it food and water and it became very tame.' },
                  { label: 'Complex', text: 'As they gave it food and water, it became very tame.' },
                ],
              },
            ],
            linkedRules: [{ ruleId: 'C21', code: 'C-21', targetType: 'complex' }],
          },
          {
            variant: 'num',
            badge: '2',
            bodyBn:
              'And যুক্ত compound sentence-এর প্রথম অংশ সময় নির্দেশ করলে ভাবার্থানুযায়ী ঐ clause-এর শুরুতে when, while, as soon as ব্যবহার করবে এবং দ্বিতীয়াংশের পূর্বে comma ( , ) বসাবে। (স্মরণ রাখা দরকার যে, complex sentence-এর সব কটি clause-এ subject ও finite verb থাকতে হবে।)',
            examples: [
              {
                items: [
                  { label: 'Compound', text: 'Della reached home and her intoxication gave way a little to prudence and reason.' },
                  { label: 'Complex', text: 'When Della reached home, her intoxication gave way a little to prudence and reason.' },
                ],
              },
            ],
          },
          {
            variant: 'num',
            badge: '3',
            bodyBn:
              'But/yet যুক্ত clause-এর পূর্বে clause-টির প্রথমে although/though ব্যবহার করবে এবং but/yet উঠিয়ে দিবে। তবে yet না উঠালেও চলে।',
            examples: [
              {
                items: [
                  { label: 'Compound', text: 'It is difficult to explain but it exists.' },
                  { label: 'Complex', text: 'Although it is difficult to explain, it exists.' },
                  { label: 'Compound', text: 'I did much for him, yet he was not pleased.' },
                  { label: 'Complex', text: 'Although I did much for him, he was not pleased.' },
                ],
              },
            ],
            linkedRules: [{ ruleId: 'C20', code: 'C-20', targetType: 'complex' }],
          },
          {
            variant: 'num',
            badge: '4',
            bodyBn:
              'Very ......... and (+negative clause/affirmative clause)-এর পরে ব্যবহৃত clause-টি যদি পূর্ববর্তী clause-এর effect বা ফল বোঝায় তবে very ....... and-এর স্থলে so .... that ব্যবহার করবে।',
            examples: [
              {
                items: [
                  { label: 'Compound', text: 'The old sailor spoke very strangely and the guest stood still.' },
                  { label: 'Complex', text: 'The old sailor spoke so strangely that the guest stood still.' },
                ],
              },
            ],
          },
          {
            variant: 'num',
            badge: '5',
            bodyBn: 'And যুক্ত compound sentence যদি Imperative হয় তবে প্রথমাংশে If + subject (you) ব্যবহার করবে।',
            examples: [
              {
                items: [
                  { label: 'Compound', text: 'Give them something without a label and you will find them lost.' },
                  { label: 'Complex', text: 'If you give them something without a label, you will find them lost.' },
                  { label: 'Compound', text: 'Do and die.' },
                  { label: 'Complex', text: 'If you do, you will die.' },
                ],
              },
            ],
          },
          {
            variant: 'num',
            badge: '6',
            bodyBn: 'Or যুক্ত compound sentence যদি imperative হয় তবে প্রথমাংশে If + subject + negative verb ব্যবহার করবে।',
            examples: [
              {
                items: [
                  { label: 'Compound', text: 'Read or fail.' },
                  { label: 'Complex', text: 'If you do not read, you will fail.' },
                ],
              },
            ],
          },
          {
            variant: 'num',
            badge: '7',
            bodyBn:
              'And যুক্ত Compound sentence-এর দ্বিতীয় co-ordinate clause-এ যদি এমন কোনো noun/pronoun থাকে যার উল্লেখ প্রথম clause-এ আছে, তবে দ্বিতীয় clause থেকে noun/pronoun-টি উঠিয়ে দিয়ে তার পরিবর্তে relative pronoun ব্যবহার করে sentence-টি complex করা যায়।',
            examples: [
              {
                items: [
                  { label: 'Compound', text: 'I had killed the bird and it made the winds blow.' },
                  { label: 'Complex', text: 'I had killed the bird that made the winds blow.' },
                ],
              },
            ],
          },
          {
            variant: 'num',
            badge: '8',
            bodyBn:
              "And যুক্ত Compound sentence-এর দ্বিতীয় clause-টিতে ব্যবহৃত pronoun (it/this ইত্যাদি) যদি প্রথম clause-টিকেই নির্দেশ করে তবে প্রথমে দ্বিতীয় clause-এর subject + verb + প্রয়োজনীয় word/words লিখে conjunction 'that' লিখে প্রথম clause-টি লেখা যায়।",
            examples: [
              {
                items: [
                  { label: 'Compound', text: 'He will succeed and I am sure of it.' },
                  { label: 'Complex', text: 'I am sure that he will succeed.' },
                ],
              },
            ],
            linkedRules: [{ ruleId: 'C22', code: 'C-22', targetType: 'complex' }],
          },
          {
            variant: 'num',
            badge: '9',
            bodyBn: 'For যুক্ত Compound-এর ক্ষেত্রে because + clause ব্যবহার করবে।',
            examples: [
              {
                items: [
                  { label: 'Compound', text: 'I punished the boy, for he stole a watch.' },
                  { label: 'Complex', text: 'I punished the boy because he stole a watch.' },
                ],
              },
            ],
          },
          {
            variant: 'num',
            badge: '10',
            bodyBn: 'So যুক্ত Compound sentence-এর প্রথম clause-টির পূর্বে as/ since/ because ব্যবহার করে sentence-টিকে complex করা যায়।',
            examples: [
              {
                items: [
                  { label: 'Compound', text: 'Kalam stole a watch, so he was punished.' },
                  { label: 'Complex', text: 'Since Kalam stole a watch, he was punished.' },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // 5. Simple to Compound (HTML Pages 12–13)
  {
    id: 'sec-simple-to-compound',
    heading: 'Simple to Compound',
    targetCategories: ['compound', 'simple'],
    items: [
      {
        variant: 'num',
        badge: '1',
        bodyBn:
          'Present participle যুক্ত simple sentence-কে compound sentence-এ রূপান্তর করার সময় participle যুক্ত অংশের আগে subject বসিয়ে অন্য অংশের tense অনুযায়ী participle-এর পরিবর্তিত রূপ বসাতে হয় এবং দুই অংশের মাঝখানে and বসে।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'Writing books, he wanted to earn money.' },
              { label: 'Compound', text: 'He wrote books and wanted to earn money.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'P2', code: 'P-02', targetType: 'compound' },
          { ruleId: 'P7', code: 'P-07', targetType: 'compound' },
          { ruleId: 'P18', code: 'P-18', targetType: 'compound' },
        ],
      },
      {
        variant: 'num',
        badge: '2',
        bodyBn:
          'Perfect participle বা having যুক্ত sentence-এর ক্ষেত্রে প্রথমে subject তারপর tense অনুযায়ী having-কে have/ has/ had-এ পরিবর্তন করে প্রথম অংশের বাকি অংশ লিখে and বসিয়ে দ্বিতীয় অংশ বসাতে হয়।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'Having gone there, I met him.' },
              { label: 'Compound', text: 'I had gone there and met him.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'P3', code: 'P-03', targetType: 'compound' }],
      },
      {
        variant: 'num',
        badge: '3',
        bodyBn:
          'Being ও having যুক্ত sentence-এর ক্ষেত্রে subject বসিয়ে tense অনুযায়ী being-কে be verb (am/is/are/was/were) এবং having-কে have/has/had-এ পরিবর্তন করে তারপর and বসিয়ে অন্য অংশটি লিখতে হয়।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'Having forgotten the answer, he started crying in the exam hall.' },
              { label: 'Compound', text: 'He had forgotten the answer and started crying in the exam hall.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'P4', code: 'P-04', targetType: 'compound' }],
      },
      {
        variant: 'num',
        badge: '4',
        bodyBn:
          'Too.... to যুক্ত simple sentence-কে compound-এ পরিণত করার সময় too স্থানে very বসে + to-এর পূর্ব পর্যন্ত + and + পুনরায় subject + tense অনুযায়ী cannot/could not + to পরবর্তী অংশ।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'The man is too weak to move.' },
              { label: 'Compound', text: 'The man is very weak and he cannot move.' },
              { label: 'Simple', text: 'The watch is too costly for me to buy.' },
              { label: 'Compound', text: 'The watch is very costly and I cannot buy it.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'P15', code: 'P-15', targetType: 'compound' }],
      },
      {
        variant: 'num',
        badge: '5',
        bodyBn:
          "By + ing verb যুক্ত simple sentence-কে compound-এ পরিণত করতে by বাদ দিয়ে 'ing' verb-টির present form + বাকি অংশ (২য় clause-এর subject-এর পূর্ব পর্যন্ত) + and + ২য় clause-টি।",
        examples: [
          {
            items: [
              { label: 'Simple', text: 'By working hard, you will be successful.' },
              { label: 'Compound', text: 'Work hard and you will be successful.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'P1', code: 'P-01', targetType: 'compound' },
          { ruleId: 'P9', code: 'P-09', targetType: 'compound' },
        ],
      },
      {
        variant: 'num',
        badge: '6',
        bodyBn:
          "Without + 'ing' যুক্ত simple sentence-কে compound-এ পরিণত করতে without বাদ দিয়ে 'ing' verb-এর present form + বাকি অংশ (২য় clause-এর subject-এর পূর্ব পর্যন্ত) + or + ২য় clause-টি।",
        examples: [
          {
            items: [
              { label: 'Simple', text: 'Without practicing English, you cannot be proficient in English.' },
              { label: 'Compound', text: 'Practice English or you cannot be proficient in English.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'P6', code: 'P-06', targetType: 'compound' }],
      },
      {
        variant: 'num',
        badge: '7',
        bodyBn: 'Besides থাকলে And, also, both .......... and, as well as, not only ......... but also ইত্যাদি ব্যবহার করে compound sentence করা যায়।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'Besides giving us advice, he helped us with money.' },
              { label: 'Compound', text: 'He not only gave us advice but also helped us with money.' },
              { label: 'Simple', text: 'People choose jobs for other reasons besides money.' },
              { label: 'Compound', text: 'People choose jobs not only for other reasons but also for money.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '8',
        bodyBn:
          "Nominative absolute বা participle phrase যুক্ত অংশটিকে clause-এ পরিণত করতে হবে। নিয়ম হলো sentence-এ উল্লিখিত subject-কে প্রথম co-ordinate clause-এর subject ধরে নিয়ে nominative absolute-এর participle বা participle phrase-এর participle-কে sentence-এ উল্লিখিত finite verb-এ রূপান্তর করে দুই clause-এর মাঝে co-ordinate conjunction 'and' ব্যবহার করবে।",
        examples: [
          {
            items: [
              { label: 'Simple', text: 'The weather being rough, we dared not go out.' },
              { label: 'Compound', text: 'The weather was rough and we dared not go out.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'P5', code: 'P-05', targetType: 'compound' }],
      },
      {
        variant: 'num',
        badge: '9',
        bodyBn:
          'In spite of / Despite / Notwithstanding + gerund/noun বা For/with + noun phrase-এর পরিবর্তে subject + verb ......... + but + (subject) + verb ব্যবহার করে simple sentence-কে compound sentence-এ পরিণত করবে।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'In spite of poverty, the man is happy.' },
              { label: 'Compound', text: 'The man is poor but (he) is happy.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '10',
        bodyBn:
          'To infinitive (phrase) বিশিষ্ট simple sentence-কে compound sentence-এ পরিণত করার সময় sentence-এ বর্ণিত subject-কে প্রথমে লিখবে এবং তারপর sentence-এর tense অনুযায়ী want to / wanted to / wish to + infinitive-এর verb লিখবে। তারপর and/so যোগে sentence-এর subject + উল্লিখিত finite verb লিখবে।',
        structureLine: 'সংক্ষিপ্ত নিয়ম: subject + want to + verb-এর present form..... and (so) + subject + verb',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'He works hard to prosper in life.' },
              { label: 'Compound', text: 'He wants to prosper in life and (so) works hard.' },
              { label: 'Or,', text: 'He wants to prosper in life, so he works hard.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'P8', code: 'P-08', targetType: 'compound' }],
      },
      {
        variant: 'num',
        badge: '11',
        bodyBn:
          'Because of + (possessive) + gerund/ noun বা for + noun phrase যুক্ত simple-কে compound করার সময় এগুলোর স্থলে possessive-কে subject অনুযায়ী হয় তবে ঐ subject-টিই লিখবে + gerund-কে finite verb-এ রূপান্তর করবে আর gerund না থাকলে ভাবার্থানুযায়ী verb-এর সাহায্য নিবে। তারপর and / and so বসিয়ে বাকি অংশ লিখবে।',
        examples: [
          {
            items: [
              { label: 'Simple', text: 'Because of its being a very tough task, he could not do it.' },
              { label: 'Compound', text: 'It was a very tough task and so he could not do it.' },
            ],
          },
        ],
      },
    ],
  },

  // 6. Complex to Compound (HTML Pages 14–15)
  {
    id: 'sec-complex-to-compound',
    heading: 'Complex to Compound',
    targetCategories: ['compound', 'complex'],
    items: [
      {
        variant: 'num',
        badge: '1',
        bodyBn:
          'As/Since/Because/When যুক্ত Complex sentence-কে compound করার সময় এ শব্দগুলো উঠিয়ে দিয়ে প্রথমে এ clause-টি লিখবে। তারপর and যোগ করে principal clause-টি লিখবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'As he was a meritorious student, he passed the examination.' },
              { label: 'Compound', text: 'He was a meritorious student and (so) passed the examination.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'P13', code: 'P-13', targetType: 'compound' }],
      },
      {
        variant: 'num',
        badge: '2',
        bodyBn: 'If + affirmative clause (you সহ present tense)-এর ক্ষেত্রে and যোগ করে compound করবে। clause-টি imperative হবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'If you read attentively, you will pass.' },
              { label: 'Compound', text: 'Read attentively and pass.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'P11', code: 'P-11', targetType: 'compound' }],
      },
      {
        variant: 'num',
        badge: '3',
        bodyBn:
          'Although/though যুক্ত Complex sentence-কে compound করার সময় এ word-টি উঠিয়ে দিয়ে প্রথম এ clause-টি লিখে but যোগে main clause-টি লিখবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'Though the man tried hard, he could not succeed.' },
              { label: 'Compound', text: 'The man tried hard but (he) could not succeed.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'P12', code: 'P-12', targetType: 'compound' }],
      },
      {
        variant: 'num',
        badge: '4',
        bodyBn:
          'If + clause-টি negative হলে (subject second person ও verb-টি present tense হলে) If থেকে not পর্যন্ত সব বাদ যাবে। তারপর verb + or + বাকি clause-টি বসবে। তবে বাকি clause-টি সম্পূর্ণ না লিখে শুধু principal verb-এর present form লেখা যায়।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'If you do not walk fast, you will miss the train.' },
              { label: 'Compound', text: 'Walk fast or you will miss the train / miss the train.' },
            ],
          },
        ],
      },
      {
        variant: 'star',
        badge: '★',
        bodyBn: 'Note: Unless + clause-এর ক্ষেত্রে unless + you উঠিয়ে দিয়ে পূর্বের নিয়ম মেনে চলবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'Unless you study, you will fail.' },
              { label: 'Compound', text: 'Study or fail / you will fail.' },
            ],
          },
        ],
      },
      {
        variant: 'star',
        badge: '★',
        bodyBn: 'Or-এর শেষে শুধুমাত্র মূল verb বসিয়েও compound করা যায়।',
      },
      {
        variant: 'num',
        badge: '5',
        bodyBn:
          'If + past indefinite ........... would/could + verb-এর present form-এর ক্ষেত্রে ভাবার্থানুযায়ী sentence-এর গঠন বিপরীত হবে অর্থাৎ affirmative হলে negative করতে হবে, negative হলে affirmative করতে হবে। দুই clause-এর মাঝে and/ and so ইত্যাদি ব্যবহার করা যায়।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'If he came, I would help him.' },
              { label: 'Compound', text: 'He did not come and so I did not help him.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '6',
        bodyBn:
          'So that/ in order that/ that + subject + may/might বা can/could যুক্ত complex-কে compound করার সময় subject + want to/ wanted to + may/can বা might/could-এর পরিবর্তে to লিখে and/and so + প্রথম clause লিখবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'He came home in order that he might see you.' },
              { label: 'Compound', text: 'He wanted to see you and so came home.' },
            ],
          },
        ],
      },
      {
        variant: 'num',
        badge: '7',
        bodyBn:
          "Conjunction that বিশিষ্ট noun clause যুক্ত complex-এর ক্ষেত্রে that-এর পরে ব্যবহৃত clause-টি প্রথমে লিখে 'and' যোগে প্রথম clause অর্থাৎ main clause-টি লিখে শেষে object হিসেবে it/this লিখবে যদি main clause verb-টি transitive হয়।",
        examples: [
          {
            items: [
              { label: 'Complex', text: 'Everybody knows that he is honest.' },
              { label: 'Compound', text: 'He is honest and everybody knows it.' },
              { label: 'Complex', text: 'I believe that Karim is innocent.' },
              { label: 'Compound', text: 'Karim is innocent and I believe it.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'P17', code: 'P-17', targetType: 'compound' }],
      },
      {
        variant: 'num',
        badge: '8',
        bodyBn:
          'Relative pronoun যদি পূর্ববর্তী clause-এর যেকোনো প্রকার object-কে নির্দেশ করে যা পূর্ববর্তী clause-কেই নির্দেশ করে তবে তার পরিবর্তে subjective personal pronoun ব্যবহার করবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'Karim has failed in the examination which has made his parents unhappy.' },
              { label: 'Compound', text: 'Karim has failed in the examination and it/this made his parents unhappy.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'P16', code: 'P-16', targetType: 'compound' }],
      },
      {
        variant: 'num',
        badge: '9',
        bodyBn: 'So..... that যুক্ত Complex Sentence-কে compound sentence-এ পরিবর্তন করার সময়—',
        structureLine: 'So-এর পরিবর্তে very বসবে এবং that-এর পরিবর্তে and/ and so/ and therefore ইত্যাদি বসবে।',
        examples: [
          {
            items: [
              { label: 'Complex', text: 'The roof is so high that we cannot touch it.' },
              { label: 'Compound', text: 'The roof is very high and we cannot touch it.' },
              { label: 'Complex', text: 'He is so weak that he cannot walk.' },
              { label: 'Compound', text: 'He is very weak and so he cannot walk.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'P14', code: 'P-14', targetType: 'compound' }],
      },
    ],
  },

  // 7. Affirmative to Negative
  {
    id: 'sec-affirmative-to-negative',
    heading: 'Affirmative to Negative',
    targetCategories: ['negative', 'affirmative'],
    items: [
      {
        variant: 'num',
        badge: '1',
        bodyBn:
          'Only বা Alone কোনো ব্যক্তি বা আল্লাহকে বোঝালে Negative করার সময় বাক্যের শুরুতে তার পরিবর্তে None but বসবে। বাকি অংশ অপরিবর্তিত থাকবে।',
        examples: [
          {
            items: [
              { label: 'Affirmative', text: 'Only Allah can help us.' },
              { label: 'Negative', text: 'None but Allah can help us.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'N1', code: 'N-01', targetType: 'negative' }],
      },
      {
        variant: 'num',
        badge: '2',
        bodyBn:
          'Only কোনো বস্তু বা ধারণা বোঝালে তার স্থানে Nothing but বসবে। তবে বয়স বা সংখ্যা বোঝালে Not more than / Not less than বসে।',
        examples: [
          {
            items: [
              { label: 'Affirmative', text: 'He likes only sweets.' },
              { label: 'Negative', text: 'He likes nothing but sweets.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'N2', code: 'N-02', targetType: 'negative' }],
      },
      {
        variant: 'num',
        badge: '3',
        bodyBn:
          'Everyone / Everybody / Every + Noun থাকলে Negative করার সময় Every-র পরিবর্তে There is no + পরের Noun + but + বাকি অংশ বসবে।',
        extraNoteBn: 'তবে Almost every + Noun থাকলে: There is hardly any + Noun + that does not + verb বসে।',
        examples: [
          {
            items: [
              { label: 'Affirmative', text: 'Every mother loves her child.' },
              { label: 'Negative', text: 'There is no mother but loves her child.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'N3', code: 'N-03', targetType: 'negative' },
          { ruleId: 'N4', code: 'N-04', targetType: 'negative' },
        ],
      },
      {
        variant: 'num',
        badge: '4',
        bodyBn: 'Must / Have to / Has to থাকলে তার স্থানে Cannot but + V1 অথবা Cannot help + (V1 + ing) বসাতে হয়।',
        examples: [
          {
            items: [
              { label: 'Affirmative', text: 'We must obey our parents.' },
              { label: 'Negative', text: 'We cannot but obey our parents.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'N5', code: 'N-05', targetType: 'negative' }],
      },
      {
        variant: 'num',
        badge: '5',
        bodyBn: 'Both ... and বা শুধু and দ্বারা দুটি পদ যুক্ত থাকলে Negative-এ Not only ... but also বসাতে হয়।',
        examples: [
          {
            items: [
              { label: 'Affirmative', text: 'Both Rahim and Karim were present.' },
              { label: 'Negative', text: 'Not only Rahim but also Karim were present.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'N6', code: 'N-06', targetType: 'negative' }],
      },
      {
        variant: 'num',
        badge: '6',
        bodyBn: 'As soon as যুক্ত Affirmative বাক্যকে Negative করতে হলে As soon as স্থানে No sooner had + Subject + V3 ... than + ২য় clause বসে।',
        examples: [
          {
            items: [
              { label: 'Affirmative', text: 'As soon as the thief saw the police, he ran away.' },
              { label: 'Negative', text: 'No sooner had the thief seen the police than he ran away.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'N7', code: 'N-07', targetType: 'negative' }],
      },
      {
        variant: 'num',
        badge: '7',
        bodyBn: 'বাক্যে Very + Adjective থাকলে অর্থ ঠিক রেখে Negative করতে not a little + Adjective বসাতে হয়।',
        examples: [
          {
            items: [
              { label: 'Affirmative', text: 'He was very happy.' },
              { label: 'Negative', text: 'He was not a little happy.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'N8', code: 'N-08', targetType: 'negative' }],
      },
      {
        variant: 'num',
        badge: '8',
        bodyBn: 'Always থাকলে তার পরিবর্তে Never বসিয়ে মূল Adjective/Verb-টির বিপরীত শব্দ (Antonym) বসাতে হয়।',
        examples: [
          {
            items: [
              { label: 'Affirmative', text: 'Always speak the truth.' },
              { label: 'Negative', text: 'Never tell a lie.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'N9', code: 'N-09', targetType: 'negative' }],
      },
      {
        variant: 'num',
        badge: '9',
        bodyBn: 'Auxiliary / Modal বা মূল Verb-এর পর মূল শব্দের পূর্বে not / do not / does not / did not বসিয়ে মূল শব্দটির বিপরীত শব্দ (Antonym) লিখতে হয়।',
        examples: [
          {
            items: [
              { label: 'Affirmative', text: 'Man is mortal.' },
              { label: 'Negative', text: 'Man is not immortal.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'N10', code: 'N-10', targetType: 'negative' },
          { ruleId: 'N11', code: 'N-11', targetType: 'negative' },
        ],
      },
    ],
  },

  // 8. Negative to Affirmative
  {
    id: 'sec-negative-to-affirmative',
    heading: 'Negative to Affirmative',
    targetCategories: ['affirmative', 'negative'],
    items: [
      {
        variant: 'num',
        badge: '1',
        bodyBn:
          'not / do not / does not / did not তুলে দিয়ে মূল শব্দটির বিপরীত শব্দ (Antonym) বসালে বাক্যটি Affirmative হয়। Tense অনুযায়ী verb-এর রূপ ঠিক রাখতে হয়।',
        examples: [
          {
            items: [
              { label: 'Negative', text: 'He is not an active boy.' },
              { label: 'Affirmative', text: 'He is a lazy boy.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'A1', code: 'A-01', targetType: 'affirmative' },
          { ruleId: 'A2', code: 'A-02', targetType: 'affirmative' },
        ],
      },
      {
        variant: 'num',
        badge: '2',
        bodyBn: 'Never থাকলে Always বসিয়ে পরবর্তী শব্দটির বিপরীত শব্দ (Antonym) লিখতে হয়।',
        examples: [
          {
            items: [
              { label: 'Negative', text: 'We should never tell a lie.' },
              { label: 'Affirmative', text: 'We should always speak the truth.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'A3', code: 'A-03', targetType: 'affirmative' }],
      },
      {
        variant: 'num',
        badge: '3',
        bodyBn: 'Not only ... but also থাকলে তার পরিবর্তে Both ... and বসিয়ে Affirmative করতে হয়।',
        examples: [
          {
            items: [
              { label: 'Negative', text: 'He is not only a poet but also a philosopher.' },
              { label: 'Affirmative', text: 'He is both a poet and a philosopher.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'A4', code: 'A-04', targetType: 'affirmative' }],
      },
      {
        variant: 'num',
        badge: '4',
        bodyBn: 'Nothing but / None but থাকলে সেগুলো তুলে দিয়ে সরাসরি Only / Alone বসাতে হয়।',
        examples: [
          {
            items: [
              { label: 'Negative', text: 'Life is nothing but a walking shadow.' },
              { label: 'Affirmative', text: 'Life is only a walking shadow.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'A6', code: 'A-06', targetType: 'affirmative' }],
      },
      {
        variant: 'num',
        badge: '5',
        bodyBn: 'Could not but + V1 থাকলে had to + V1 এবং Cannot help + V-ing / Cannot but + V1 থাকলে must + V1 বসাতে হয়।',
        examples: [
          {
            items: [
              { label: 'Negative', text: 'We cannot help obeying our elders.' },
              { label: 'Affirmative', text: 'We must obey our elders.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'A7', code: 'A-07', targetType: 'affirmative' },
          { ruleId: 'A5', code: 'A-05', targetType: 'affirmative' },
        ],
      },
    ],
  },

  // 9. Assertive to Interrogative & Vice Versa
  {
    id: 'sec-interrogative-assertive',
    heading: 'Assertive ⇄ Interrogative',
    targetCategories: ['interrogative', 'assertive'],
    items: [
      {
        variant: 'num',
        badge: '1',
        bodyBn:
          "Assertive বাক্যটি হ্যাঁ-বোধক এবং তাতে Auxiliary Verb (am, is, are, was, were, can, should ইত্যাদি) থাকলে প্রথমে Aux + n't + Subject + বাকি অংশ + (?) বসাতে হয়।",
        examples: [
          {
            items: [
              { label: 'Assertive', text: 'Honesty is the best policy.' },
              { label: 'Interrogative', text: "Isn't honesty the best policy?" },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'I1', code: 'I-01', targetType: 'interrogative' },
          { ruleId: 'R1', code: 'R-01', targetType: 'assertive' },
        ],
      },
      {
        variant: 'num',
        badge: '2',
        bodyBn: 'বাক্যটি না-বোধক হলে not তুলে দিয়ে শুধু Auxiliary Verb প্রথমে এনে Subject + বাকি অংশ + (?) বসাতে হয়।',
        examples: [
          {
            items: [
              { label: 'Assertive', text: 'He is not a great fool.' },
              { label: 'Interrogative', text: 'Is he a great fool?' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'I2', code: 'I-02', targetType: 'interrogative' },
          { ruleId: 'R2', code: 'R-02', targetType: 'assertive' },
        ],
      },
      {
        variant: 'num',
        badge: '3',
        bodyBn: 'Never থাকলে Ever এবং Nothing থাকলে Anything বসিয়ে Auxiliary Verb-কে Subject-এর আগে আনতে হয়।',
        examples: [
          {
            items: [
              { label: 'Assertive', text: 'I never drink tea.' },
              { label: 'Interrogative', text: 'Do I ever drink tea?' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'I3', code: 'I-03', targetType: 'interrogative' }],
      },
      {
        variant: 'num',
        badge: '4',
        bodyBn:
          "বাক্যে Auxiliary Verb না থেকে মূল Verb-এর Present Form থাকলে Don't / Doesn't এবং Past Form থাকলে Didn't বসিয়ে তারপর Subject + মূল Verb-এর Base Form (V1) + (?) হয়।",
        examples: [
          {
            items: [
              { label: 'Assertive', text: 'He plays cricket well.' },
              { label: 'Interrogative', text: "Doesn't he play cricket well?" },
              { label: 'Assertive', text: 'They helped the poor.' },
              { label: 'Interrogative', text: "Didn't they help the poor?" },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'I4', code: 'I-04', targetType: 'interrogative' },
          { ruleId: 'I5', code: 'I-05', targetType: 'interrogative' },
        ],
      },
      {
        variant: 'num',
        badge: '5',
        bodyBn:
          "Everybody / Everyone / All থাকলে Interrogative করার সময় তার পরিবর্তে Who doesn't / Who didn't + V1 + (?) বসবে।",
        examples: [
          {
            items: [
              { label: 'Assertive', text: 'Everybody loves flowers.' },
              { label: 'Interrogative', text: "Who doesn't love flowers?" },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'I6', code: 'I-06', targetType: 'interrogative' },
          { ruleId: 'R3', code: 'R-03', targetType: 'assertive' },
          { ruleId: 'R4', code: 'R-04', targetType: 'assertive' },
        ],
      },
      {
        variant: 'num',
        badge: '6',
        bodyBn: 'Nobody / No one / None থাকলে তার পরিবর্তে Who + বাকি অংশ + (?) বসালেই Interrogative হয়। Only + ব্যক্তি থাকলে Who but বসে।',
        examples: [
          {
            items: [
              { label: 'Assertive', text: 'Nobody trusts a liar.' },
              { label: 'Interrogative', text: 'Who trusts a liar?' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'I7', code: 'I-07', targetType: 'interrogative' },
          { ruleId: 'I8', code: 'I-08', targetType: 'interrogative' },
          { ruleId: 'R5', code: 'R-05', targetType: 'assertive' },
        ],
      },
    ],
  },

  // 10. Assertive ⇄ Exclamatory
  {
    id: 'sec-exclamatory',
    heading: 'Assertive ⇄ Exclamatory',
    targetCategories: ['exclamatory', 'assertive'],
    items: [
      {
        variant: 'num',
        badge: '1',
        bodyBn:
          'Assertive বাক্যে a/an + (very/great) + Adjective + Noun থাকলে Exclamatory করতে শুরুতে What a / What an + Adj + Noun + Subject + Verb + (!) বসে।',
        examples: [
          {
            items: [
              { label: 'Assertive', text: 'It is a very nice bird.' },
              { label: 'Exclamatory', text: 'What a nice bird it is!' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'E1', code: 'E-01', targetType: 'exclamatory' },
          { ruleId: 'E3', code: 'E-03', targetType: 'exclamatory' },
        ],
      },
      {
        variant: 'num',
        badge: '2',
        bodyBn:
          'Assertive বাক্যে a/an না থেকে শুধু very + Adjective/Adverb থাকলে Exclamatory করতে শুরুতে How + Adjective/Adverb + Subject + Verb + (!) বসে।',
        examples: [
          {
            items: [
              { label: 'Assertive', text: 'The scenery looks very charming.' },
              { label: 'Exclamatory', text: 'How charming the scenery looks!' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'E2', code: 'E-02', targetType: 'exclamatory' },
          { ruleId: 'E4', code: 'E-04', targetType: 'exclamatory' },
        ],
      },
      {
        variant: 'num',
        badge: '3',
        bodyBn:
          'Alas! থাকলে Assertive-এ It is a matter of sorrow that এবং Hurrah! থাকলে It is a matter of joy that বসিয়ে পরের অংশ অপরিবর্তিত থাকে।',
        examples: [
          {
            items: [
              { label: 'Exclamatory', text: 'Alas! I am undone.' },
              { label: 'Assertive', text: 'It is a matter of sorrow that I am undone.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'E5', code: 'E-05', targetType: 'exclamatory' }],
      },
      {
        variant: 'num',
        badge: '4',
        bodyBn: 'Would that / O that / If / Had দিয়ে শুরু Exclamatory বাক্যকে Assertive করতে Subject + wish + বাকি অংশ বসাতে হয়।',
        examples: [
          {
            items: [
              { label: 'Exclamatory', text: 'Would that I were a king!' },
              { label: 'Assertive', text: 'I wish I were a king.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'E6', code: 'E-06', targetType: 'exclamatory' }],
      },
    ],
  },

  // 11. Degree Change
  {
    id: 'sec-degree-change',
    heading: 'Degree Change (Positive · Comparative · Superlative)',
    targetCategories: ['degree'],
    items: [
      {
        variant: 'num',
        badge: '1',
        bodyBn: 'No other + Noun + as + Positive + as + X-কে Superlative করতে: X + be + the + Superlative + (singular Noun) বসে।',
        examples: [
          {
            items: [
              { label: 'Positive', text: 'No other city in Bangladesh is as big as Dhaka.' },
              { label: 'Superlative', text: 'Dhaka is the biggest city in Bangladesh.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'D1', code: 'D-01', targetType: 'degree' },
          { ruleId: 'D2', code: 'D-02', targetType: 'degree' },
        ],
      },
      {
        variant: 'num',
        badge: '2',
        bodyBn:
          'Comparative + than any other + Noun-কে Positive করতে: No other + singular Noun + Verb + as + Positive Adj + as + প্রথম Subject বসে।',
        examples: [
          {
            items: [
              { label: 'Comparative', text: 'He is better than any other boy in the class.' },
              { label: 'Positive', text: 'No other boy in the class is as good as he.' },
            ],
          },
        ],
        linkedRules: [
          { ruleId: 'D3', code: 'D-03', targetType: 'degree' },
          { ruleId: 'D5', code: 'D-05', targetType: 'degree' },
        ],
      },
      {
        variant: 'num',
        badge: '3',
        bodyBn: 'Nothing is + more + Adj + than + X-কে Superlative করতে: X + is + the most + Adj + thing বসে।',
        examples: [
          {
            items: [
              { label: 'Comparative', text: 'Nothing is more precious than honesty.' },
              { label: 'Superlative', text: 'Honesty is the most precious thing.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'D4', code: 'D-04', targetType: 'degree' }],
      },
      {
        variant: 'num',
        badge: '4',
        bodyBn:
          'দুটি ব্যক্তি বা বস্তুর মধ্যে তুলনা থাকলে: A + be not + as + Positive + as + B ⇄ B + be + Comparative + than + A হয়। (হ্যাঁ-বোধক হলে না-বোধক, না-বোধক হলে হ্যাঁ-বোধক করতে হয়।)',
        examples: [
          {
            items: [
              { label: 'Positive', text: 'Karim is not as tall as Rahim.' },
              { label: 'Comparative', text: 'Rahim is taller than Karim.' },
            ],
          },
        ],
        linkedRules: [{ ruleId: 'D6', code: 'D-06', targetType: 'degree' }],
      },
    ],
  },
];
