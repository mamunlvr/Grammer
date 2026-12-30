import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  X,
  Sparkles,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Star,
  Award,
  Zap,
  BookOpen,
  Volume2,
  ChevronRight,
  Flame,
  Check,
} from 'lucide-react';
import { RFV_GROUPS } from '../data/rightFormVerbData';
import { RULE_GROUPS } from '../data/grammarData';
import { getRfvAnswerMeaningBn } from '../data/rfvWordBox';
import { BookmarkButton } from './BookmarkButton';
import type { BookmarkItem } from '../utils/bookmarkStore';

export type QuizTopic = 'verbs' | 'changing' | 'mixed';

export interface QuizQuestion {
  id: string;
  topic: 'verbs' | 'changing';
  topicLabel: string;
  ruleCode: string;
  ruleTitle: string;
  formula?: string;
  questionPrompt: string; // The sentence to display
  instructionBn: string; // What to do (e.g., "সঠিক Verb রূপটি নির্বাচন করুন" or "Simple Sentence-এ রূপান্তর করুন")
  ref: string;
  correctAnswer: string;
  options: string[];
  explanationBn: string;
  bookmarkItem: BookmarkItem;
}

interface GrammarQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTopic?: QuizTopic;
  onOpenFavorites?: () => void;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Generate 3 plausible distractors for Right Form of Verbs
function generateRfvDistractors(answer: string, allGroupAnswers: string[]): string[] {
  const ans = answer.trim();
  const lower = ans.toLowerCase();
  const { base } = getRfvAnswerMeaningBn(ans);
  const options = new Set<string>([ans]);

  if (base === 'be') {
    ['is', 'are', 'was', 'were', 'have been', 'being', 'be'].forEach((cand) => {
      if (cand.toLowerCase() !== lower) options.add(cand);
    });
  } else if (base === 'have') {
    ['has', 'have', 'had', 'having'].forEach((cand) => {
      if (cand.toLowerCase() !== lower) options.add(cand);
    });
  } else if (base === 'do') {
    ['do', 'does', 'did', 'doing', 'done'].forEach((cand) => {
      if (cand.toLowerCase() !== lower) options.add(cand);
    });
  } else {
    // Standard verb variations
    const isPast = ans.endsWith('ed') || ans.endsWith('t') || ans.endsWith('en');
    const isIng = ans.endsWith('ing');
    const isSingular = ans.endsWith('s') && !ans.endsWith('ss');
    const isModal = /^(can|could|should|would|will|must|may|might)\b/i.test(ans);
    const isNegative = /^(does not|do not|did not|cannot)\b/i.test(ans);

    if (isNegative) {
      options.add(`do not ${base}`);
      options.add(`does not ${base}`);
      options.add(`did not ${base}`);
      options.add(`cannot ${base}`);
      options.add(`${base}ed`);
    } else if (isModal) {
      options.add(`can ${base}`);
      options.add(`should ${base}`);
      options.add(`will ${base}`);
      options.add(`would ${base}`);
      options.add(base);
    } else {
      // General inflections
      options.add(base);
      options.add(base.endsWith('e') ? `${base}d` : `${base}ed`);
      options.add(base.endsWith('e') ? `${base.slice(0, -1)}ing` : `${base}ing`);
      options.add(base.endsWith('s') || base.endsWith('ch') || base.endsWith('sh') ? `${base}es` : `${base}s`);
      options.add(`to ${base}`);
      options.add(`is ${base}ing`);
      options.add(`has ${base.endsWith('e') ? `${base}d` : `${base}ed`}`);
    }
  }

  // If still fewer than 4, sample from other answers in dataset
  for (const fallback of allGroupAnswers) {
    if (options.size >= 4) break;
    if (fallback && fallback.toLowerCase() !== lower) {
      options.add(fallback);
    }
  }

  const distractors = Array.from(options).filter((o) => o.toLowerCase() !== lower).slice(0, 3);
  return distractors;
}

// Generate questions pool
function buildQuestionPool(topic: QuizTopic, count: number): QuizQuestion[] {
  const allRfvAns = RFV_GROUPS.flatMap((g) => g.examples.map((e) => e.answer));
  const questions: QuizQuestion[] = [];

  const includeRfv = topic === 'verbs' || topic === 'mixed';
  const includeChanging = topic === 'changing' || topic === 'mixed';

  // Pool for RFV
  if (includeRfv) {
    const rfvExamples = RFV_GROUPS.flatMap((g) =>
      g.examples.map((ex) => ({
        group: g,
        ex,
      })),
    );
    const shuffledRfv = shuffleArray(rfvExamples);
    const rfvCount = topic === 'mixed' ? Math.ceil(count / 2) : count;

    for (let i = 0; i < Math.min(rfvCount, shuffledRfv.length); i++) {
      const { group, ex } = shuffledRfv[i];
      const distractors = generateRfvDistractors(ex.answer, allRfvAns);
      const options = shuffleArray([ex.answer, ...distractors]);

      const bookmarkItem: BookmarkItem = {
        id: `sentence:${ex.id}`,
        type: 'sentence',
        topic: 'verbs',
        topicTitle: 'Right Form of Verbs',
        code: ex.ruleCode,
        title: `${ex.ruleCode} · (${ex.blankLabel}) ${ex.answer}`,
        questionText: ex.questionText,
        answerText: ex.answerText,
        shortAnswer: ex.answer,
        explanationBn: ex.explanationBn,
        ref: ex.ref,
        dateAdded: Date.now(),
      };

      questions.push({
        id: `quiz-rfv-${ex.id}`,
        topic: 'verbs',
        topicLabel: 'Right Form of Verbs',
        ruleCode: ex.ruleCode,
        ruleTitle: group.title,
        formula: group.formula,
        questionPrompt: ex.questionText,
        instructionBn: `(${ex.blankLabel}) শূন্যস্থানের জন্য সঠিক Verb রূপটি বেছে নিন:`,
        ref: ex.ref,
        correctAnswer: ex.answer,
        options,
        explanationBn: ex.explanationBn,
        bookmarkItem,
      });
    }
  }

  // Pool for Changing Sentences
  if (includeChanging) {
    const changingList = RULE_GROUPS.flatMap((g) =>
      g.examples.map((ex) => ({
        group: g,
        ex,
      })),
    );
    const shuffledChanging = shuffleArray(changingList);
    const changingCount = topic === 'mixed' ? Math.floor(count / 2) : count;

    for (let i = 0; i < Math.min(changingCount, shuffledChanging.length); i++) {
      const { group, ex } = shuffledChanging[i];

      // Distractors from same category
      const sameCategoryAnswers = RULE_GROUPS.filter((g) => g.targetType === group.targetType)
        .flatMap((g) => g.examples.map((e) => e.answerText))
        .filter((txt) => txt !== ex.answerText);

      const shuffledDistractors = shuffleArray(sameCategoryAnswers).slice(0, 3);
      // Fallback if not enough
      while (shuffledDistractors.length < 3) {
        shuffledDistractors.push(`None of the above`);
      }

      const options = shuffleArray([ex.answerText, ...shuffledDistractors]);

      const bookmarkItem: BookmarkItem = {
        id: `sentence:${ex.id}`,
        type: 'sentence',
        topic: 'changing',
        topicTitle: 'Changing Sentences',
        code: group.code,
        title: `${group.code} · ${group.directionLabel}`,
        questionText: ex.questionText,
        answerText: ex.answerText,
        shortAnswer: ex.shortAnswer,
        explanationBn: ex.explanationBn,
        ref: ex.ref,
        dateAdded: Date.now(),
      };

      questions.push({
        id: `quiz-changing-${ex.id}`,
        topic: 'changing',
        topicLabel: 'Changing Sentences',
        ruleCode: group.code,
        ruleTitle: `${group.directionLabel}: ${group.title}`,
        formula: group.formula,
        questionPrompt: ex.questionText,
        instructionBn: `নির্দেশনা অনুযায়ী সঠিক রূপান্তরটি বেছে নিন [${group.directionLabel}]:`,
        ref: ex.ref,
        correctAnswer: ex.answerText,
        options,
        explanationBn: ex.explanationBn,
        bookmarkItem,
      });
    }
  }

  return shuffleArray(questions).slice(0, count);
}

export function GrammarQuizModal({
  isOpen,
  onClose,
  defaultTopic = 'verbs',
  onOpenFavorites,
}: GrammarQuizModalProps) {
  const [screen, setScreen] = useState<'setup' | 'playing' | 'results'>('setup');
  const [topic, setTopic] = useState<QuizTopic>(defaultTopic);
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [history, setHistory] = useState<
    Array<{
      question: QuizQuestion;
      selected: string;
      isCorrect: boolean;
    }>
  >([]);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'mistakes'>('all');

  // Reset to default topic when reopened
  useEffect(() => {
    if (isOpen) {
      setTopic(defaultTopic);
      setScreen('setup');
      setSelectedOption(null);
      setCurrentIndex(0);
      setStreak(0);
      setBestStreak(0);
      setHistory([]);
    }
  }, [isOpen, defaultTopic]);

  const handleStartQuiz = () => {
    const qList = buildQuestionPool(topic, questionCount);
    if (qList.length === 0) return;
    setQuestions(qList);
    setCurrentIndex(0);
    setSelectedOption(null);
    setStreak(0);
    setBestStreak(0);
    setHistory([]);
    setScreen('playing');
  };

  const currentQ = questions[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCurrentCorrect = hasAnswered && selectedOption === currentQ?.correctAnswer;

  const handleSelectOption = (opt: string) => {
    if (hasAnswered) return;
    setSelectedOption(opt);
    const correct = opt === currentQ.correctAnswer;
    const newStreak = correct ? streak + 1 : 0;
    setStreak(newStreak);
    if (newStreak > bestStreak) setBestStreak(newStreak);

    setHistory((prev) => [
      ...prev,
      {
        question: currentQ,
        selected: opt,
        isCorrect: correct,
      },
    ]);
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setScreen('results');
    }
  };

  const handleRestart = () => {
    handleStartQuiz();
  };

  const handlePracticeMistakes = () => {
    const mistakeQuestions = history
      .filter((h) => !h.isCorrect)
      .map((h) => ({
        ...h.question,
        options: shuffleArray(h.question.options),
      }));

    if (mistakeQuestions.length > 0) {
      setQuestions(mistakeQuestions);
      setCurrentIndex(0);
      setSelectedOption(null);
      setStreak(0);
      setBestStreak(0);
      setHistory([]);
      setScreen('playing');
    }
  };

  // Keyboard shortcut support (1-4, a-d, Enter/Space)
  useEffect(() => {
    if (!isOpen || screen !== 'playing' || !currentQ) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (!hasAnswered) {
        if (e.key === '1' || e.key.toLowerCase() === 'a') {
          handleSelectOption(currentQ.options[0]);
        } else if (e.key === '2' || e.key.toLowerCase() === 'b') {
          handleSelectOption(currentQ.options[1]);
        } else if (e.key === '3' || e.key.toLowerCase() === 'c') {
          handleSelectOption(currentQ.options[2]);
        } else if (e.key === '4' || e.key.toLowerCase() === 'd') {
          handleSelectOption(currentQ.options[3]);
        }
      } else {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNextQuestion();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, screen, currentQ, hasAnswered, handleNextQuestion]);

  if (!isOpen) return null;

  const totalScore = history.filter((h) => h.isCorrect).length;
  const percentage = questions.length > 0 ? Math.round((totalScore / questions.length) * 100) : 0;
  const mistakesCount = history.filter((h) => !h.isCorrect).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#131B2E] border border-[#CBD5E1] dark:border-[#222F43] rounded-2xl shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden text-[#0F172A] dark:text-[#F8FAFC]">
        {/* Top Header */}
        <div className="px-5 py-3.5 border-b border-[#E2E4E9] dark:border-[#1F2C42] flex items-center justify-between gap-3 bg-[#FAFAF8] dark:bg-[#0E1626]">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#0F766E]/10 dark:bg-[#0F766E]/30 text-[#0F766E] dark:text-[#2DD4BF]">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-[18px] sm:text-[20px] font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-snug">
                ইন্টারেক্টিভ কুইজ মোড (Interactive Quiz)
              </h2>
              <p className="text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                Right Form of Verbs ও Changing Sentences রুল যাচাই
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {streak >= 2 && screen === 'playing' ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FEF3C7] dark:bg-[#78350F]/40 text-[#D97706] dark:text-[#FBBF24] text-[12.5px] font-bold animate-pulse">
                <Flame className="w-3.5 h-3.5 fill-current" />
                <span>{streak} Streak!</span>
              </span>
            ) : null}

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer transition-colors"
              aria-label="বন্ধ করুন"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ============================================================== */}
        {/* SCREEN 1: SETUP */}
        {/* ============================================================== */}
        {screen === 'setup' ? (
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 bg-white dark:bg-[#131B2E]">
            {/* Topic Selection */}
            <div className="space-y-3">
              <label className="text-[15px] font-bold text-[#0F172A] dark:text-[#F8FAFC] block">
                ১. কোন বিষয়ের ওপর কুইজ দিতে চান?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setTopic('verbs')}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    topic === 'verbs'
                      ? 'border-[#0F766E] bg-[#F0FDFA] dark:bg-[#064E3B]/25 ring-2 ring-[#0F766E]/40'
                      : 'border-[#E2E4E9] dark:border-[#222F43] bg-[#FAFAF8] dark:bg-[#0E1626] hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-en font-bold text-[17px] text-[#0F766E] dark:text-[#2DD4BF]">
                      Right Form of Verbs
                    </span>
                    {topic === 'verbs' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    ) : null}
                  </div>
                  <p className="text-[13px] text-[#475569] dark:text-[#94A3B8] leading-[1.6]">
                    ১৩টি বিশুদ্ধ নিয়মের ৭৩৪টি বোর্ড প্রশ্ন
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setTopic('changing')}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    topic === 'changing'
                      ? 'border-[#1E3A8A] bg-[#EFF6FF] dark:bg-[#1E3A8A]/25 ring-2 ring-[#1E3A8A]/40'
                      : 'border-[#E2E4E9] dark:border-[#222F43] bg-[#FAFAF8] dark:bg-[#0E1626] hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-en font-bold text-[17px] text-[#1E3A8A] dark:text-[#93C5FD]">
                      Changing Sentences
                    </span>
                    {topic === 'changing' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#1E3A8A] dark:text-[#93C5FD]" />
                    ) : null}
                  </div>
                  <p className="text-[13px] text-[#475569] dark:text-[#94A3B8] leading-[1.6]">
                    ৯টি ক্যাটাগরির ৪৩৭টি পূর্ণ বাক্য রূপান্তর
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setTopic('mixed')}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    topic === 'mixed'
                      ? 'border-[#7C3AED] bg-[#F5F3FF] dark:bg-[#5B21B6]/25 ring-2 ring-[#7C3AED]/40'
                      : 'border-[#E2E4E9] dark:border-[#222F43] bg-[#FAFAF8] dark:bg-[#0E1626] hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-en font-bold text-[17px] text-[#7C3AED] dark:text-[#C4B5FD]">
                      উভয় বিষয় (Mixed)
                    </span>
                    {topic === 'mixed' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#7C3AED] dark:text-[#C4B5FD]" />
                    ) : null}
                  </div>
                  <p className="text-[13px] text-[#475569] dark:text-[#94A3B8] leading-[1.6]">
                    Verbs ও Changing Sentences মিলিয়ে মিশ্র টেস্ট
                  </p>
                </button>
              </div>
            </div>

            {/* Question Count Selection */}
            <div className="space-y-3">
              <label className="text-[15px] font-bold text-[#0F172A] dark:text-[#F8FAFC] block">
                ২. কতটি প্রশ্ন অনুশীলন করতে চান?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[5, 10, 15, 20].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuestionCount(num)}
                    className={`py-3 px-4 rounded-xl border text-center cursor-pointer transition-all ${
                      questionCount === num
                        ? 'border-[#0F766E] bg-[#0F766E] text-white font-bold shadow-xs'
                        : 'border-[#E2E4E9] dark:border-[#222F43] bg-[#FAFAF8] dark:bg-[#0E1626] text-[#334155] dark:text-[#CBD5E1] hover:border-[#CBD5E1] font-semibold'
                    }`}
                  >
                    <span className="font-en text-[18px] block">{num}টি প্রশ্ন</span>
                    <span className="text-[12px] opacity-85 block mt-0.5">
                      {num === 5 ? 'দ্রুত যাচাই (২ মিনিট)' : num === 10 ? 'স্ট্যান্ডার্ড প্র্যাকটিস' : num === 15 ? 'গভীর টেস্ট' : 'পূর্ণ মক টেস্ট'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Feature Highlights */}
            <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#0E1626] border border-[#E2E4E9] dark:border-[#1F2C42] space-y-2 text-[13.5px] text-[#475569] dark:text-[#94A3B8]">
              <div className="font-bold text-[#0F172A] dark:text-[#F8FAFC] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                <span>কুইজের বিশেষ সুবিধাসমূহ:</span>
              </div>
              <ul className="space-y-1 list-disc list-inside">
                <li>উত্তর দেওয়ার সাথে সাথে ইনস্ট্যান্ট ফিডব্যাক ও কেন হলো তার সম্পূর্ণ বাংলা ব্যাখ্যা।</li>
                <li>কীবোর্ডের <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#1E293B] border border-[#CBD5E1] text-[12px] font-mono">1, 2, 3, 4</kbd> চেপে সরাসরি অপশন সিলেক্ট করা যাবে।</li>
                <li>যেকোনো ট্রিকি প্রশ্ন তাৎক্ষণিকভাবে ⭐ বাটনে চেপে ‘পছন্দের তালিকায়’ সেভ করতে পারবেন।</li>
              </ul>
            </div>

            {/* Start Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleStartQuiz}
                className="w-full py-3.5 px-6 rounded-xl bg-[#0F766E] hover:bg-[#0D9488] text-white text-[16px] font-bold shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>কুইজ শুরু করুন</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : null}

        {/* ============================================================== */}
        {/* SCREEN 2: PLAYING */}
        {/* ============================================================== */}
        {screen === 'playing' && currentQ ? (
          <div className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-[#131B2E]">
            {/* Progress Bar & Header */}
            <div className="px-5 py-3 border-b border-[#EEF0F3] dark:border-[#1F2C42] bg-[#FAFAF8] dark:bg-[#0E1626] flex items-center justify-between gap-3 text-[13.5px]">
              <div className="flex items-center gap-3">
                <span className="font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                  প্রশ্ন {currentIndex + 1} / {questions.length}
                </span>
                <span className="text-[#CBD5E1] dark:text-[#334155]">·</span>
                <span className="font-en text-[13px] text-[#64748B] dark:text-[#94A3B8] truncate max-w-[200px] sm:max-w-[300px]">
                  {currentQ.ref}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[13px] font-semibold text-[#047857] dark:text-[#34D399]">
                  সঠিক: {totalScore}
                </span>
                <BookmarkButton item={currentQ.bookmarkItem} showLabel={false} />
              </div>
            </div>

            {/* Slim Animated Progress Track */}
            <div className="w-full bg-[#E2E4E9] dark:bg-[#1F2C42] h-1.5">
              <div
                className="bg-[#0F766E] h-1.5 transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>

            {/* Question Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
              {/* Question metadata badge */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded-md text-[12px] font-bold font-en bg-[#0F766E]/10 dark:bg-[#0F766E]/30 text-[#0F766E] dark:text-[#2DD4BF]">
                  {currentQ.ruleCode}
                </span>
                <span className="text-[13px] font-semibold text-[#475569] dark:text-[#94A3B8]">
                  {currentQ.ruleTitle}
                </span>
              </div>

              {/* Instruction */}
              <p className="text-[14.5px] font-semibold text-[#334155] dark:text-[#CBD5E1]">
                {currentQ.instructionBn}
              </p>

              {/* Question Sentence Prompt Box */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#0E1626] border border-[#CBD5E1] dark:border-[#1F2C42] shadow-xs">
                <p className="font-en text-[19px] sm:text-[21px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] leading-[1.6]">
                  {currentQ.questionPrompt}
                </p>
              </div>

              {/* Multiple Choice Options */}
              <div className="space-y-2.5 pt-1">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedOption === opt;
                  const isCorrect = opt === currentQ.correctAnswer;
                  const keyLetter = ['A', 'B', 'C', 'D'][idx];

                  let buttonStyles =
                    'border-[#CBD5E1] dark:border-[#222F43] bg-white dark:bg-[#131B2E] text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0F766E] hover:bg-[#F0FDFA]/50 dark:hover:bg-[#0F766E]/15';

                  if (hasAnswered) {
                    if (isCorrect) {
                      buttonStyles =
                        'border-[#059669] bg-[#ECFDF5] dark:bg-[#064E3B]/40 text-[#064E3B] dark:text-[#A7F3D0] ring-2 ring-[#059669]/40';
                    } else if (isSelected && !isCorrect) {
                      buttonStyles =
                        'border-[#DC2626] bg-[#FEF2F2] dark:bg-[#7F1D1D]/40 text-[#991B1B] dark:text-[#FCA5A5] ring-2 ring-[#DC2626]/40';
                    } else {
                      buttonStyles =
                        'border-[#E2E4E9] dark:border-[#1F2C42] bg-[#FAFAF8] dark:bg-[#0E1626] text-[#94A3B8] opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(opt)}
                      className={`w-full p-3.5 sm:p-4 rounded-xl border text-left flex items-start justify-between gap-3 transition-all cursor-pointer ${buttonStyles}`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="font-en font-bold text-[13.5px] px-2 py-0.5 rounded-md bg-[#F1F5F9] dark:bg-[#1E293B] text-[#475569] dark:text-[#CBD5E1] shrink-0 mt-0.5">
                          {keyLetter}
                        </span>
                        <span className="font-en text-[16.5px] sm:text-[17.5px] font-semibold leading-snug break-words">
                          {opt}
                        </span>
                      </div>

                      {hasAnswered ? (
                        <div className="shrink-0 mt-0.5">
                          {isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-[#059669] dark:text-[#34D399]" />
                          ) : isSelected ? (
                            <XCircle className="w-5 h-5 text-[#DC2626] dark:text-[#F87171]" />
                          ) : null}
                        </div>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              {/* Instant Explanation Box (Revealed on Answer) */}
              {hasAnswered ? (
                <div
                  className={`p-4 sm:p-5 rounded-xl border animate-in fade-in slide-in-from-top-2 duration-300 space-y-2.5 ${
                    isCurrentCorrect
                      ? 'border-[#A7F3D0] bg-[#ECFDF5] dark:bg-[#064E3B]/25 text-[#064E3B] dark:text-[#A7F3D0]'
                      : 'border-[#FECACA] bg-[#FEF2F2] dark:bg-[#7F1D1D]/25 text-[#991B1B] dark:text-[#FCA5A5]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 border-b border-current/15 pb-2">
                    <div className="flex items-center gap-1.5 text-[14px] font-bold">
                      {isCurrentCorrect ? (
                        <>
                          <CheckCircle2 className="w-4.5 h-4.5 text-[#059669] dark:text-[#34D399]" />
                          <span>সঠিক উত্তর! চমৎকার হয়েছে।</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4.5 h-4.5 text-[#DC2626] dark:text-[#F87171]" />
                          <span>ভুল হয়েছে! সঠিক উত্তর: {currentQ.correctAnswer}</span>
                        </>
                      )}
                    </div>
                    <BookmarkButton item={currentQ.bookmarkItem} showLabel size="sm" />
                  </div>

                  {currentQ.formula ? (
                    <div className="text-[13.5px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      <strong>সূত্র: </strong>
                      <span className="font-en">{currentQ.formula}</span>
                    </div>
                  ) : null}

                  <p className="text-[14.5px] leading-[1.72] text-[#1E293B] dark:text-[#E2E8F0]">
                    <strong className="text-[#0F172A] dark:text-[#F8FAFC]">ব্যাখ্যা: </strong>
                    {currentQ.explanationBn}
                  </p>
                </div>
              ) : null}
            </div>

            {/* Bottom Controls */}
            {hasAnswered ? (
              <div className="p-4 border-t border-[#E2E4E9] dark:border-[#1F2C42] bg-[#FAFAF8] dark:bg-[#0E1626] flex items-center justify-between gap-3">
                <span className="text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                  কীবোর্ডে <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#1E293B] border border-[#CBD5E1] text-[11.5px] font-mono">Enter</kbd> চাপুন
                </span>
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="px-6 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D9488] text-white font-bold text-[15px] cursor-pointer transition-colors inline-flex items-center gap-2 shadow-sm"
                >
                  <span>{currentIndex + 1 < questions.length ? 'পরবর্তী প্রশ্ন' : 'ফলাফল দেখুন'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* ============================================================== */}
        {/* SCREEN 3: RESULTS & MASTERY */}
        {/* ============================================================== */}
        {screen === 'results' ? (
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 bg-white dark:bg-[#131B2E]">
            {/* Scorecard Hero */}
            <div className="text-center p-6 rounded-2xl bg-gradient-to-b from-[#F0FDFA] to-[#F8FAFC] dark:from-[#064E3B]/20 dark:to-[#0E1626] border border-[#99F6E4] dark:border-[#1F2C42] space-y-3">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#0F766E] text-white flex items-center justify-center shadow-md">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-[22px] sm:text-[24px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                কুইজ সমাপ্ত হয়েছে!
              </h3>
              <div className="text-[36px] sm:text-[42px] font-bold text-[#0F766E] dark:text-[#2DD4BF] font-en leading-none">
                {totalScore} / {questions.length}
                <span className="text-[20px] text-[#64748B] dark:text-[#94A3B8] font-normal ml-2">
                  ({percentage}%)
                </span>
              </div>
              <p className="text-[15px] font-medium text-[#334155] dark:text-[#CBD5E1] max-w-md mx-auto">
                {percentage >= 90
                  ? 'অসাধারণ পারফরম্যান্স! আপনি গ্রামারের এই নিয়মগুলোতে পুরোপুরি দক্ষ।'
                  : percentage >= 70
                    ? 'খুব ভালো ফলাফল! কিছু নিয়মে সামান্য রিভিশন দিলে ১০০% স্কোর অর্জন করতে পারবেন।'
                    : 'ভালো চেষ্টা! ভুল হওয়া প্রশ্নগুলো নিচে ভালো করে রিভিশন দিন ও নিয়মে নজর দিন।'}
              </p>

              {bestStreak >= 2 ? (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] dark:bg-[#78350F]/40 text-[#D97706] dark:text-[#FBBF24] text-[13px] font-bold">
                  <Flame className="w-4 h-4 fill-current" />
                  <span>সর্বোচ্চ স্ট্রিক: {bestStreak}টি টানা সঠিক!</span>
                </div>
              ) : null}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRestart}
                className="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D9488] text-white font-bold text-[14.5px] cursor-pointer transition-colors inline-flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>নতুন কুইজ শুরু করুন</span>
              </button>

              {mistakesCount > 0 ? (
                <button
                  type="button"
                  onClick={handlePracticeMistakes}
                  className="px-5 py-2.5 rounded-xl border border-[#DC2626] text-[#DC2626] dark:text-[#F87171] hover:bg-[#FEF2F2] dark:hover:bg-[#7F1D1D]/30 font-bold text-[14.5px] cursor-pointer transition-colors inline-flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>ভুল প্রশ্নগুলো প্র্যাকটিস করুন ({mistakesCount})</span>
                </button>
              ) : null}

              {onOpenFavorites ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenFavorites();
                  }}
                  className="px-5 py-2.5 rounded-xl border border-[#D8DCE3] dark:border-[#334155] hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B] font-semibold text-[14.5px] cursor-pointer transition-colors inline-flex items-center gap-2"
                >
                  <Star className="w-4 h-4 text-[#D97706]" />
                  <span>পছন্দের তালিকা দেখুন</span>
                </button>
              ) : null}
            </div>

            {/* Question Review Section */}
            <div className="border-t border-[#EEF0F3] dark:border-[#1F2C42] pt-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-[17px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  প্রশ্নোত্তর বিশ্লেষণ ও রিভিশন
                </h4>
                <div className="inline-flex items-center rounded-lg border border-[#D8DCE3] dark:border-[#334155] p-0.5 bg-[#F8FAFC] dark:bg-[#0E1626] text-[13px]">
                  <button
                    type="button"
                    onClick={() => setReviewFilter('all')}
                    className={`px-3 py-1 rounded-md font-medium cursor-pointer ${
                      reviewFilter === 'all'
                        ? 'bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] shadow-xs'
                        : 'text-[#64748B] dark:text-[#94A3B8]'
                    }`}
                  >
                    সব ({history.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewFilter('mistakes')}
                    className={`px-3 py-1 rounded-md font-medium cursor-pointer ${
                      reviewFilter === 'mistakes'
                        ? 'bg-white dark:bg-[#1E293B] text-[#DC2626] dark:text-[#F87171] shadow-xs font-bold'
                        : 'text-[#64748B] dark:text-[#94A3B8]'
                    }`}
                  >
                    ভুল উত্তর ({mistakesCount})
                  </button>
                </div>
              </div>

              {/* Review Cards */}
              <div className="space-y-3">
                {history
                  .filter((h) => (reviewFilter === 'mistakes' ? !h.isCorrect : true))
                  .map((h, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl border border-[#DFE2E7] dark:border-[#1F2C42] bg-[#FAFAF8] dark:bg-[#0E1626] space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-[12.5px]">
                          <span
                            className={`font-bold px-2 py-0.5 rounded-md ${
                              h.isCorrect
                                ? 'bg-[#DCFCE7] text-[#15803D] dark:bg-[#064E3B]/40 dark:text-[#A7F3D0]'
                                : 'bg-[#FEE2E2] text-[#B91C1C] dark:bg-[#7F1D1D]/40 dark:text-[#FCA5A5]'
                            }`}
                          >
                            {h.isCorrect ? 'সঠিক' : 'ভুল'}
                          </span>
                          <span className="font-en font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                            {h.question.ruleCode}
                          </span>
                          <span className="text-[#64748B] dark:text-[#94A3B8] font-en truncate max-w-[200px]">
                            {h.question.ref}
                          </span>
                        </div>
                        <BookmarkButton item={h.question.bookmarkItem} showLabel={false} />
                      </div>

                      <p className="font-en text-[16.5px] font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                        {h.question.questionPrompt}
                      </p>

                      <div className="text-[14px] space-y-1">
                        {!h.isCorrect ? (
                          <p className="text-[#DC2626] dark:text-[#F87171]">
                            <strong>আপনার উত্তর: </strong>
                            <span className="font-en font-semibold">{h.selected}</span>
                          </p>
                        ) : null}
                        <p className="text-[#059669] dark:text-[#34D399]">
                          <strong>সঠিক উত্তর: </strong>
                          <span className="font-en font-bold">{h.question.correctAnswer}</span>
                        </p>
                      </div>

                      <p className="text-[14px] text-[#334155] dark:text-[#CBD5E1] leading-[1.68] pt-1 border-t border-[#EEF0F3] dark:border-[#1F2C42]">
                        <strong className="text-[#0F766E] dark:text-[#2DD4BF]">ব্যাখ্যা: </strong>
                        {h.question.explanationBn}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
