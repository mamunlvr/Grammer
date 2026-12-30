export interface Paper1Paragraph {
  id: string;
  labelBn: string;
  en: string;
  bn: string;
}

export interface Paper1VocabItem {
  word: string;
  pos: string;
  bn: string;
  enMeaning: string;
  synonym: string;
  antonym: string;
}

export interface Paper1McqItem {
  id: string;
  setLabel?: string;
  boardRef?: string;
  questionEn: string;
  questionBn: string;
  options: [string, string, string, string];
  optionsBn: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  paraRef: string;
  evidenceEn: string;
  evidenceBn: string;
  explanationBn: string;
}

export interface Paper1ShortQItem {
  id: string;
  setLabel?: string;
  boardRef?: string;
  questionEn: string;
  questionBn: string;
  answerEn: string;
  answerBn: string;
  paraRef: string;
  evidenceEn: string;
  evidenceBn: string;
  explanationBn: string;
}

export interface Paper1GapItem {
  id: string;
  setLabel?: string;
  boardRef?: string;
  textEn: string;
  answers: string[];
  explanationBn: string;
}

export interface Paper1MatchingAnswer {
  label: string;
  combo: string;
  sentenceEn: string;
  sentenceBn: string;
}

export interface Paper1MatchingItem {
  id: string;
  number: number;
  boardTitle: string;
  schoolInfo?: string;
  colA: [string, string, string, string, string];
  colB: [string, string, string, string, string];
  colC: [string, string, string, string, string];
  answers: Paper1MatchingAnswer[];
}

export interface Paper1Passage {
  id: string;
  unitNumber: number;
  seenCode: string;
  lessonLabel: string;
  titleEn: string;
  titleBn: string;
  textbookPage: string;
  boardInfo: string;
  isPartialFromPdf?: boolean;
  partialNoteBn?: string;
  paragraphs: Paper1Paragraph[];
  vocabulary: Paper1VocabItem[];
  mcqs: Paper1McqItem[];
  shortQuestions: Paper1ShortQItem[];
  gapFills: Paper1GapItem[];
}

export interface Paper1UnitMeta {
  unitNumber: number;
  unitLabelEn: string;
  unitLabelBn: string;
  titleEn: string;
  titleBn: string;
  pages: string;
  status: 'complete_pdf' | 'partial_pdf' | 'pending_text';
  pdfNoteBn?: string;
}

export const PAPER1_UNITS: Paper1UnitMeta[] = [
  {
    unitNumber: 1,
    unitLabelEn: 'Unit One',
    unitLabelBn: 'ইউনিট ০১',
    titleEn: 'Sense of Self',
    titleBn: 'আত্মপরিচয় / নিজেকে জানা',
    pages: '1–7',
    status: 'pending_text',
    pdfNoteBn: 'সংযুক্ত ৩৯ পৃষ্ঠার PDF-এ এই ইউনিটের পাতা নেই। বইয়ের প্যাসেজ যোগ করে সাথে সাথেই MCQ ও ২ দাগের প্রশ্ন তৈরি করতে পারবেন।',
  },
  {
    unitNumber: 2,
    unitLabelEn: 'Unit Two',
    unitLabelBn: 'ইউনিট ০২',
    titleEn: 'Climate Change',
    titleBn: 'জলবায়ু পরিবর্তন',
    pages: '8–22',
    status: 'complete_pdf',
    pdfNoteBn: 'PDF থেকে ৩টি পূর্ণ Seen Comprehension (Meherjan: ৪৯ MCQ + ৪২ Q2 + ৮ Q3; Climate: ৪৯ MCQ + ৪০ Q2 + ১১ Q3; Earth: ৩৩ MCQ + ১০ Q2) ও SC 03 (সূচনা) যুক্ত।',
  },
  {
    unitNumber: 3,
    unitLabelEn: 'Unit Three',
    unitLabelBn: 'ইউনিট ০৩',
    titleEn: 'Pastimes',
    titleBn: 'অবসর বিনোদন',
    pages: '23–37',
    status: 'complete_pdf',
    pdfNoteBn: 'PDF থেকে SC 05-এর অবশিষ্ট অংশ, SC 06 Pastimes (২৬ MCQ + ১৮ Q2 + ২ Q3) এবং SC 07 Change in Pastime (প্যারা ও ২ Q3) সম্পূর্ণ যুক্ত।',
  },
  {
    unitNumber: 4,
    unitLabelEn: 'Unit Four',
    unitLabelBn: 'ইউনিট ০৪',
    titleEn: 'Events and Festivals',
    titleBn: 'অনুষ্ঠান ও উৎসবসমূহ',
    pages: '38–49',
    status: 'complete_pdf',
    pdfNoteBn: 'PDF থেকে May Day (৩৫ MCQ + ২৫ Q2 + ৮ Q3), Independence Day (৪২ MCQ + ২৫ Q2 + ৮ Q3) এবং IMLD-1 ও Pahela Baishakh সূচনা সম্পূর্ণ যুক্ত।',
  },
  {
    unitNumber: 5,
    unitLabelEn: 'Unit Five',
    unitLabelBn: 'ইউনিট ০৫',
    titleEn: 'Problems Around Us',
    titleBn: 'আমাদের চারপাশের সমস্যা',
    pages: '50–63',
    status: 'pending_text',
    pdfNoteBn: 'সংযুক্ত PDF-এ এই ইউনিটের পাতা নেই। বইয়ের প্যাসেজ যোগ করে সাথে সাথেই অনুশীলন ও প্রশ্ন তৈরি করা যাবে।',
  },
  {
    unitNumber: 6,
    unitLabelEn: 'Unit Six',
    unitLabelBn: 'ইউনিট ০৬',
    titleEn: 'Our Neighbours',
    titleBn: 'আমাদের প্রতিবেশী দেশসমূহ',
    pages: '64–83',
    status: 'pending_text',
    pdfNoteBn: 'সংযুক্ত PDF-এ এই ইউনিটের পাতা নেই। বইয়ের প্যাসেজ যোগ করে MCQ ও ২ দাগের প্রশ্ন তৈরি করা যাবে।',
  },
  {
    unitNumber: 7,
    unitLabelEn: 'Unit Seven',
    unitLabelBn: 'ইউনিট ০৭',
    titleEn: 'People Who Stand Out',
    titleBn: 'অনন্য ব্যক্তিত্বসমূহ',
    pages: '84–101',
    status: 'complete_pdf',
    pdfNoteBn: 'PDF থেকে SC 19 Mother Teresa সূচনা (৪ Q3) ও SC 20 Love for Humanity (১৭ শব্দার্থ, ৩৫ MCQ, ২৫ Q2 ও ৭ Q3) সম্পূর্ণ যুক্ত।',
  },
  {
    unitNumber: 8,
    unitLabelEn: 'Unit Eight',
    unitLabelBn: 'ইউনিট ০৮',
    titleEn: 'World Heritage',
    titleBn: 'বিশ্ব ঐতিহ্য',
    pages: '102–112',
    status: 'complete_pdf',
    pdfNoteBn: 'PDF থেকে Lake Baikal (৩৫ MCQ + ২৫ Q2 + ৫ Q3) এবং Shat Gambuj Mosque (Q2 Set-3 ও ৫টি Q3) সম্পূর্ণ যুক্ত।',
  },
  {
    unitNumber: 9,
    unitLabelEn: 'Unit Nine',
    unitLabelBn: 'ইউনিট ০৯',
    titleEn: 'Unconventional Jobs',
    titleBn: 'গতানুগতিকতার বাইরের পেশা',
    pages: '113–121',
    status: 'partial_pdf',
    pdfNoteBn: 'PDF-এর ২৯নং পাতায় Floral Career-এর প্রথম ২টি প্যারাগ্রাফ ও শব্দার্থ পাওয়া গেছে।',
  },
  {
    unitNumber: 10,
    unitLabelEn: 'Unit Ten',
    unitLabelBn: 'ইউনিট ১০',
    titleEn: 'Dreams',
    titleBn: 'স্বপ্নসমূহ',
    pages: '122–131',
    status: 'pending_text',
    pdfNoteBn: 'সংযুক্ত PDF-এ এই ইউনিটের পাতা নেই। বইয়ের প্যাসেজ যোগ করে MCQ ও প্রশ্ন তৈরি করা যাবে।',
  },
  {
    unitNumber: 11,
    unitLabelEn: 'Unit Eleven',
    unitLabelBn: 'ইউনিট ১১',
    titleEn: 'Reading from English Literature',
    titleBn: 'ইংরেজি সাহিত্য থেকে পাঠ',
    pages: '132–150',
    status: 'partial_pdf',
    pdfNoteBn: 'PDF থেকে The Merchant of Venice (১০ Q2 ও ৩ Q3) যুক্ত হয়েছে। সম্পূর্ণ প্যাসেজ পেস্ট করে আরও MCQ তৈরি করা যাবে।',
  },
  {
    unitNumber: 12,
    unitLabelEn: 'Unit Twelve',
    unitLabelBn: 'ইউনিট ১২',
    titleEn: 'Roots',
    titleBn: 'শিকড় / নিজস্ব ঐতিহ্য',
    pages: '151–163',
    status: 'complete_pdf',
    pdfNoteBn: 'PDF থেকে SC 30 My Roots (২৫ MCQ + ২০ Q2 + ৪ Q3), SC 31 Mainul Islam (৩১ MCQ + ২০ Q2 + ৬ Q3) ও SC 32 Madhusudan Dutt (৪৫ MCQ + ২০ Q2 + ৮ Q3) সম্পূর্ণ যুক্ত।',
  },
  {
    unitNumber: 13,
    unitLabelEn: 'Unit Thirteen',
    unitLabelBn: 'ইউনিট ১৩',
    titleEn: 'Loneliness',
    titleBn: 'একাকিত্ব',
    pages: '164–174',
    status: 'partial_pdf',
    pdfNoteBn: 'PDF-এর ২৩নং পাতায় SC 33 Loneliness (Lesson-1B)-এর সূচনা অংশ যুক্ত রয়েছে। বাকি অংশ পেস্ট করে প্রশ্ন তৈরি করা যাবে।',
  },
  {
    unitNumber: 14,
    unitLabelEn: 'Unit Fourteen',
    unitLabelBn: 'ইউনিট ১৪',
    titleEn: 'Renewable Energy',
    titleBn: 'নবায়নযোগ্য শক্তি',
    pages: '175–184',
    status: 'complete_pdf',
    pdfNoteBn: 'PDF থেকে SC 36 (৩৫ MCQ + ২৫ Q2 + ৭ Q3) এবং SC 37 (১৪ MCQ + ১০ Q2 + ৩ Q3) সম্পূর্ণ যুক্ত।',
  },
  {
    unitNumber: 15,
    unitLabelEn: 'Unit Fifteen',
    unitLabelBn: 'ইউনিট ১৫',
    titleEn: 'Media and Modes of E-communication',
    titleBn: 'গণমাধ্যম ও ই-যোগাযোগ',
    pages: '185–195',
    status: 'complete_pdf',
    pdfNoteBn: 'PDF থেকে Social Network Services (SC 38)-এর ১৯টি শব্দার্থ, ৪২টি MCQ (Set-1..6), ২৫টি Q2 (Set-1..5) ও ৮টি Q3 সম্পূর্ণ যুক্ত।',
  },
  {
    unitNumber: 16,
    unitLabelEn: 'Unit Sixteen',
    unitLabelBn: 'ইউনিট ১৬',
    titleEn: 'Graffiti',
    titleBn: 'গ্রাফিতি / দেয়ালচিত্র',
    pages: '196–200',
    status: 'partial_pdf',
    pdfNoteBn: 'PDF-এর ৩৫নং পাতায় Graffiti-এর দৃশ্যমান প্রারম্ভিক প্যারাগ্রাফসমূহ যুক্ত করা হয়েছে।',
  },
];

export const PAPER1_SAMPLE_QUESTION_META = {
  titleEn: 'Sample Question',
  titleBn: 'নমুনা প্রশ্নপত্র ও মানবণ্টন',
  pages: '201–208',
};
