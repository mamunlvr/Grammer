import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Sparkles,
  Loader2,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Plus,
  Trash2,
  FileText,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import {
  PAPER1_SAMPLE_QUESTION_META,
  PAPER1_UNITS,
  type Paper1McqItem,
  type Paper1Passage,
  type Paper1ShortQItem,
} from '../data/paper1Types';
import { PAPER1_MATCHING_ALL, PAPER1_PASSAGES } from '../data/paper1PassagesB';
import { ScrollEdgeButton } from './ScrollEdgeButton';
import { PrintTemplateButton, SettingsButton } from './PrintControls';
import { getApiUrl, isNativeOfflineApi, NATIVE_API_MISSING_MESSAGE } from '../utils/apiUrl';

interface Paper1WorkspaceProps {
  onBackHome: () => void;
}

interface CustomPassageMap {
  [unitNumber: number]: {
    titleEn: string;
    rawText: string;
  };
}

const STORAGE_KEY = 'ssc_paper1_custom_passages_v1';
const OPT_LABELS = ['i.', 'ii.', 'iii.', 'iv.'];

function splitCustomParagraphs(rawText: string): Array<{ id: string; labelBn: string; en: string; bn: string }> {
  const chunks = rawText
    .split(/\n\s*\n/)
    .map((c) => c.trim())
    .filter(Boolean);
  if (chunks.length === 0) return [];
  const bnNums = ['১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯', '১০', '১১', '১২'];
  return chunks.map((chunk, idx) => ({
    id: `cp-${idx + 1}`,
    labelBn: `প্যারা ${bnNums[idx] || idx + 1}`,
    en: chunk,
    bn: '',
  }));
}

export function Paper1Workspace({ onBackHome }: Paper1WorkspaceProps) {
  const [activeUnit, setActiveUnit] = useState<number | 'sample' | 'matching'>(2);
  const [activePassageId, setActivePassageId] = useState<string>(PAPER1_PASSAGES[0].id);
  const [activeSection, setActiveSection] = useState<'passage' | 'mcq' | 'q2' | 'q3' | 'vocab'>('passage');

  // Custom pasted textbook passages persisted in localStorage
  const [customMap, setCustomMap] = useState<CustomPassageMap>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CustomPassageMap) : {};
    } catch {
      return {};
    }
  });
  const [pasteDrawerOpen, setPasteDrawerOpen] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftText, setDraftText] = useState('');

  // Reveal states for answers
  const [revealedMcqIds, setRevealedMcqIds] = useState<Record<string, boolean>>({});
  const [selectedChoices, setSelectedChoices] = useState<Record<string, number>>({});
  const [revealedQ2Ids, setRevealedQ2Ids] = useState<Record<string, boolean>>({});
  const [revealedQ3Ids, setRevealedQ3Ids] = useState<Record<string, boolean>>({});
  const [revealedMatchIds, setRevealedMatchIds] = useState<Record<string, boolean>>({});
  const [showAllMcqAnswers, setShowAllMcqAnswers] = useState(false);
  const [showAllQ2Answers, setShowAllQ2Answers] = useState(false);
  const [showAllMatchAnswers, setShowAllMatchAnswers] = useState(false);
  const [matchingRange, setMatchingRange] = useState<'all' | '1-10' | '11-20' | '21-30'>('all');
  const [vocabOpen, setVocabOpen] = useState(true);
  const [mcqSetFilter, setMcqSetFilter] = useState<string>('all');
  const [shortQSetFilter, setShortQSetFilter] = useState<string>('all');
  const [gapSetFilter, setGapSetFilter] = useState<string>('all');

  // AI Generated MCQs & Q2 per passage key
  const [mcqCount, setMcqCount] = useState<10 | 15 | 20>(10);
  const [q2Count, setQ2Count] = useState<5 | 8 | 10 | 15>(5);
  const [genMcqsByKey, setGenMcqsByKey] = useState<Record<string, Paper1McqItem[]>>({});
  const [genQ2ByKey, setGenQ2ByKey] = useState<Record<string, Paper1ShortQItem[]>>({});
  const [mcqGenLoading, setMcqGenLoading] = useState(false);
  const [q2GenLoading, setQ2GenLoading] = useState(false);
  const [mcqGenError, setMcqGenError] = useState('');
  const [q2GenError, setQ2GenError] = useState('');

  const abortMcqRef = useRef<AbortController | null>(null);
  const abortQ2Ref = useRef<AbortController | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customMap));
    } catch {
      // ignore quota error
    }
  }, [customMap]);

  const activeUnitMeta = useMemo(
    () => (typeof activeUnit !== 'number' ? null : PAPER1_UNITS.find((u) => u.unitNumber === activeUnit) || null),
    [activeUnit],
  );

  const unitPassages = useMemo(
    () => (typeof activeUnit !== 'number' ? [] : PAPER1_PASSAGES.filter((p) => p.unitNumber === activeUnit)),
    [activeUnit],
  );

  const activeCustom = typeof activeUnit !== 'number' ? undefined : customMap[activeUnit];

  const activePassage: Paper1Passage | null = useMemo(() => {
    if (typeof activeUnit !== 'number') return null;
    if (activePassageId === `custom-${activeUnit}` && activeCustom?.rawText.trim()) {
      return {
        id: `custom-${activeUnit}`,
        unitNumber: activeUnit,
        seenCode: 'Custom',
        lessonLabel: 'নিজের যোগ করা প্যাসেজ',
        titleEn: activeCustom.titleEn || `Unit ${activeUnit} Passage`,
        titleBn: activeUnitMeta?.titleBn || '',
        textbookPage: activeUnitMeta ? `Pages ${activeUnitMeta.pages}` : '',
        boardInfo: 'বই থেকে সংরক্ষিত প্যাসেজ',
        paragraphs: splitCustomParagraphs(activeCustom.rawText),
        vocabulary: [],
        mcqs: [],
        shortQuestions: [],
        gapFills: [],
      };
    }
    const found = unitPassages.find((p) => p.id === activePassageId);
    if (found) return found;
    if (unitPassages.length > 0) return unitPassages[0];
    if (activeCustom?.rawText.trim()) {
      return {
        id: `custom-${activeUnit}`,
        unitNumber: activeUnit,
        seenCode: 'Custom',
        lessonLabel: 'নিজের যোগ করা প্যাসেজ',
        titleEn: activeCustom.titleEn || `Unit ${activeUnit} Passage`,
        titleBn: activeUnitMeta?.titleBn || '',
        textbookPage: activeUnitMeta ? `Pages ${activeUnitMeta.pages}` : '',
        boardInfo: 'বই থেকে সংরক্ষিত প্যাসেজ',
        paragraphs: splitCustomParagraphs(activeCustom.rawText),
        vocabulary: [],
        mcqs: [],
        shortQuestions: [],
        gapFills: [],
      };
    }
    return null;
  }, [activeUnit, activePassageId, unitPassages, activeCustom, activeUnitMeta]);

  const handleSelectUnit = (uNum: number | 'sample' | 'matching') => {
    setActiveUnit(uNum);
    setMcqGenError('');
    setQ2GenError('');
    setPasteDrawerOpen(false);
    if (typeof uNum === 'number') {
      const ps = PAPER1_PASSAGES.filter((p) => p.unitNumber === uNum);
      if (ps.length > 0) {
        setActivePassageId(ps[0].id);
      } else if (customMap[uNum]) {
        setActivePassageId(`custom-${uNum}`);
      } else {
        setActivePassageId('');
      }
      setDraftTitle(customMap[uNum]?.titleEn || '');
      setDraftText(customMap[uNum]?.rawText || '');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveCustomPassage = () => {
    if (typeof activeUnit !== 'number' || !draftText.trim()) return;
    setCustomMap((prev) => ({
      ...prev,
      [activeUnit]: {
        titleEn: draftTitle.trim() || `${activeUnitMeta?.titleEn || 'Unit'} Passage`,
        rawText: draftText.trim(),
      },
    }));
    setActivePassageId(`custom-${activeUnit}`);
    setPasteDrawerOpen(false);
  };

  const handleDeleteCustomPassage = (uNum: number) => {
    setCustomMap((prev) => {
      const next = { ...prev };
      delete next[uNum];
      return next;
    });
    const ps = PAPER1_PASSAGES.filter((p) => p.unitNumber === uNum);
    setActivePassageId(ps[0]?.id || '');
    setDraftTitle('');
    setDraftText('');
  };

  const buildPassagePayloadText = (p: Paper1Passage): string => {
    return p.paragraphs.map((para) => `[${para.labelBn}]\n${para.en}`).join('\n\n');
  };

  const handleGenerateMcqs = async () => {
    if (!activePassage) return;
    if (isNativeOfflineApi()) {
      setMcqGenError(NATIVE_API_MISSING_MESSAGE);
      setActiveSection('mcq');
      return;
    }
    abortMcqRef.current?.abort();
    const controller = new AbortController();
    abortMcqRef.current = controller;
    let timedOut = false;
    const timer = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 60000);

    setMcqGenLoading(true);
    setMcqGenError('');
    setActiveSection('mcq');

    try {
      const res = await fetch(getApiUrl('/api/generate-paper1-questions'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passageTitle: activePassage.titleEn,
          passageText: buildPassagePayloadText(activePassage),
          mode: 'mcq',
          count: mcqCount,
        }),
        signal: controller.signal,
      });
      const rawText = await res.text();
      let data: { mcqs?: Array<Record<string, unknown>>; error?: string } | null = null;
      try {
        data = rawText ? (JSON.parse(rawText) as { mcqs?: Array<Record<string, unknown>>; error?: string }) : null;
      } catch {
        data = null;
      }
      if (!res.ok) throw new Error(data?.error || 'MCQ তৈরি করা যায়নি।');
      const items = Array.isArray(data?.mcqs) ? data.mcqs : [];
      if (items.length === 0) throw new Error('কোনো MCQ পাওয়া যায়নি। আবার চেষ্টা করুন।');

      const stamp = Date.now();
      const mapped: Paper1McqItem[] = items.map((m, idx) => {
        const opts = Array.isArray(m.options) ? m.options.slice(0, 4).map(String) : ['', '', '', ''];
        const optsBn = Array.isArray(m.optionsBn) ? m.optionsBn.slice(0, 4).map(String) : ['', '', '', ''];
        const ci = Math.min(3, Math.max(0, Number(m.correctIndex) || 0)) as 0 | 1 | 2 | 3;
        return {
          id: `ai-mcq-${stamp}-${idx}`,
          boardRef: `AI · ${idx + 1}`,
          questionEn: String(m.questionEn || ''),
          questionBn: String(m.questionBn || ''),
          options: [opts[0] || '', opts[1] || '', opts[2] || '', opts[3] || ''],
          optionsBn: [optsBn[0] || '', optsBn[1] || '', optsBn[2] || '', optsBn[3] || ''],
          correctIndex: ci,
          paraRef: String(m.paraRef || 'প্যাসেজ'),
          evidenceEn: String(m.evidenceEn || ''),
          evidenceBn: String(m.evidenceBn || ''),
          explanationBn: String(m.explanationBn || ''),
        };
      });

      setGenMcqsByKey((prev) => ({ ...prev, [activePassage.id]: mapped }));
      setTimeout(() => {
        document.getElementById('p1-mcq-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } catch (err: unknown) {
      if ((err as { name?: string })?.name === 'AbortError') {
        if (timedOut) {
          setMcqGenError('সময় বেশি লাগায় অনুরোধটি বাতিল হয়েছে। কম সংখ্যা দিয়ে (যেমন ১০টি) আবার চেষ্টা করুন।');
        }
        return;
      }
      setMcqGenError(err instanceof Error ? err.message : 'MCQ তৈরি করতে সমস্যা হয়েছে।');
    } finally {
      window.clearTimeout(timer);
      setMcqGenLoading(false);
    }
  };

  const handleGenerateQ2 = async () => {
    if (!activePassage) return;
    if (isNativeOfflineApi()) {
      setQ2GenError(NATIVE_API_MISSING_MESSAGE);
      setActiveSection('q2');
      return;
    }
    abortQ2Ref.current?.abort();
    const controller = new AbortController();
    abortQ2Ref.current = controller;
    let timedOut = false;
    const timer = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 60000);

    setQ2GenLoading(true);
    setQ2GenError('');
    setActiveSection('q2');

    try {
      const res = await fetch(getApiUrl('/api/generate-paper1-questions'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passageTitle: activePassage.titleEn,
          passageText: buildPassagePayloadText(activePassage),
          mode: 'short_q',
          count: q2Count,
        }),
        signal: controller.signal,
      });
      const rawText = await res.text();
      let data: {
        shortQuestions?: Array<Record<string, unknown>>;
        questions?: Array<Record<string, unknown>>;
        error?: string;
      } | null = null;
      try {
        data = rawText
          ? (JSON.parse(rawText) as {
              shortQuestions?: Array<Record<string, unknown>>;
              questions?: Array<Record<string, unknown>>;
              error?: string;
            })
          : null;
      } catch {
        data = null;
      }
      if (!res.ok) throw new Error(data?.error || '২ দাগের প্রশ্ন তৈরি করা যায়নি।');
      const items = Array.isArray(data?.shortQuestions)
        ? data.shortQuestions
        : Array.isArray(data?.questions)
          ? data.questions
          : [];
      if (items.length === 0) throw new Error('কোনো প্রশ্ন পাওয়া যায়নি। আবার চেষ্টা করুন।');

      const stamp = Date.now();
      const mapped: Paper1ShortQItem[] = items.map((q, idx) => ({
        id: `ai-q2-${stamp}-${idx}`,
        boardRef: `AI · ${idx + 1}`,
        questionEn: String(q.questionEn || ''),
        questionBn: String(q.questionBn || ''),
        answerEn: String(q.answerEn || ''),
        answerBn: String(q.answerBn || ''),
        paraRef: String(q.paraRef || 'প্যাসেজ'),
        evidenceEn: String(q.evidenceEn || ''),
        evidenceBn: String(q.evidenceBn || ''),
        explanationBn: String(q.explanationBn || ''),
      }));

      setGenQ2ByKey((prev) => ({ ...prev, [activePassage.id]: mapped }));
      setTimeout(() => {
        document.getElementById('p1-q2-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } catch (err: unknown) {
      if ((err as { name?: string })?.name === 'AbortError') {
        if (timedOut) {
          setQ2GenError('সময় বেশি লাগায় অনুরোধটি বাতিল হয়েছে। কম সংখ্যা দিয়ে (যেমন ৫টি) আবার চেষ্টা করুন।');
        }
        return;
      }
      setQ2GenError(err instanceof Error ? err.message : 'প্রশ্ন তৈরি করতে সমস্যা হয়েছে।');
    } finally {
      window.clearTimeout(timer);
      setQ2GenLoading(false);
    }
  };

  const activeAiMcqs = activePassage ? genMcqsByKey[activePassage.id] || [] : [];
  const activeAiQ2s = activePassage ? genQ2ByKey[activePassage.id] || [] : [];
  const allDisplayMcqs = activePassage ? [...activeAiMcqs, ...activePassage.mcqs] : [];
  const allDisplayQ2s = activePassage ? [...activeAiQ2s, ...activePassage.shortQuestions] : [];

  useEffect(() => {
    setMcqSetFilter('all');
    setShortQSetFilter('all');
    setGapSetFilter('all');
  }, [activePassage?.id]);

  const mcqSetOptions = useMemo(() => {
    if (!activePassage) return [];
    const seen = new Map<string, number>();
    for (const m of activePassage.mcqs) {
      if (m.setLabel) seen.set(m.setLabel, (seen.get(m.setLabel) || 0) + 1);
    }
    return Array.from(seen.entries());
  }, [activePassage]);

  const shortQSetOptions = useMemo(() => {
    if (!activePassage) return [];
    const seen = new Map<string, number>();
    for (const q of activePassage.shortQuestions) {
      if (q.setLabel) seen.set(q.setLabel, (seen.get(q.setLabel) || 0) + 1);
    }
    return Array.from(seen.entries());
  }, [activePassage]);

  const gapSetOptions = useMemo(() => {
    if (!activePassage) return [];
    const seen = new Map<string, number>();
    for (const g of activePassage.gapFills) {
      if (g.setLabel) seen.set(g.setLabel, (seen.get(g.setLabel) || 0) + 1);
    }
    return Array.from(seen.entries());
  }, [activePassage]);

  const filteredBookMcqs = useMemo(() => {
    if (!activePassage) return [];
    if (mcqSetFilter === 'all') return activePassage.mcqs;
    return activePassage.mcqs.filter((m) => m.setLabel === mcqSetFilter);
  }, [activePassage, mcqSetFilter]);

  const filteredBookQ2s = useMemo(() => {
    if (!activePassage) return [];
    if (shortQSetFilter === 'all') return activePassage.shortQuestions;
    return activePassage.shortQuestions.filter((q) => q.setLabel === shortQSetFilter);
  }, [activePassage, shortQSetFilter]);

  const filteredBookGaps = useMemo(() => {
    if (!activePassage) return [];
    if (gapSetFilter === 'all') return activePassage.gapFills;
    return activePassage.gapFills.filter((g) => g.setLabel === gapSetFilter);
  }, [activePassage, gapSetFilter]);

  const filteredMatchings = useMemo(() => {
    if (matchingRange === '1-10') return PAPER1_MATCHING_ALL.filter((m) => m.number >= 1 && m.number <= 10);
    if (matchingRange === '11-20') return PAPER1_MATCHING_ALL.filter((m) => m.number >= 11 && m.number <= 20);
    if (matchingRange === '21-30') return PAPER1_MATCHING_ALL.filter((m) => m.number >= 21 && m.number <= 30);
    return PAPER1_MATCHING_ALL;
  }, [matchingRange]);

  const renderMcqCard = (mcq: Paper1McqItem, idx: number, isAi: boolean) => {
    const isRevealed = showAllMcqAnswers || Boolean(revealedMcqIds[mcq.id]);
    const picked = selectedChoices[mcq.id];

    return (
      <div
        key={mcq.id}
        className={`rounded-lg border p-4 space-y-3 ${
          isAi ? 'bg-[#FDFCFF] border-[#DDD6FE]' : 'bg-white border-[#E2E4E9]'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-en font-bold text-[14.5px] text-[#0F172A]">
                ({idx + 1})
              </span>
              {mcq.setLabel ? (
                <span className="font-en text-[11.5px] font-bold text-[#1E3A8A] bg-[#EEF2FF] px-1.5 py-0.5 rounded">
                  {mcq.setLabel}
                </span>
              ) : null}
              {mcq.boardRef ? (
                <span
                  className={`text-[12px] font-bold ${
                    isAi ? 'text-[#6D28D9]' : 'text-[#0F766E]'
                  }`}
                >
                  {mcq.boardRef}
                </span>
              ) : null}
            </div>
            <p className="font-en font-bold text-[17px] text-[#0F172A] leading-snug">
              {mcq.questionEn}
            </p>
            {isRevealed && mcq.questionBn ? (
              <p className="text-[14.5px] text-[#475569]">বাংলা অর্থ: {mcq.questionBn}</p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() =>
              setRevealedMcqIds((prev) => ({ ...prev, [mcq.id]: !prev[mcq.id] }))
            }
            className={`no-print shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border text-[12.5px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
              isRevealed
                ? 'bg-[#0F766E] text-white border-[#0F766E]'
                : 'bg-white text-[#0F766E] border-[#0F766E]/40 hover:bg-[#F0FDFA]'
            }`}
          >
            {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{isRevealed ? 'লুকান' : 'উত্তর'}</span>
          </button>
        </div>

        {/* 4 Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {mcq.options.map((opt, optIdx) => {
            const isCorrect = optIdx === mcq.correctIndex;
            const isUserPick = picked === optIdx;
            const showCorrect = isRevealed && isCorrect;
            const showWrong = isUserPick && !isCorrect;

            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => {
                  setSelectedChoices((prev) => ({ ...prev, [mcq.id]: optIdx }));
                  setRevealedMcqIds((prev) => ({ ...prev, [mcq.id]: true }));
                }}
                className={`text-left px-3 py-2 rounded-md border transition-colors cursor-pointer flex items-start gap-2 ${
                  showCorrect
                    ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                    : showWrong
                      ? 'bg-[#FEF2F2] border-[#EF4444] text-[#991B1B]'
                      : 'bg-[#FAFAF8] border-[#E2E4E9] hover:border-[#94A3B8] text-[#1E293B]'
                }`}
              >
                <span className="font-en font-bold text-[14.5px] shrink-0 mt-[1px]">
                  {OPT_LABELS[optIdx]}
                </span>
                <div className="min-w-0">
                  <div className="font-en text-[15.5px] font-semibold leading-snug flex items-center gap-1.5">
                    <span>{opt}</span>
                    {showCorrect ? <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" /> : null}
                    {showWrong ? <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" /> : null}
                  </div>
                  {isRevealed && mcq.optionsBn[optIdx] ? (
                    <div className="text-[13.5px] opacity-85 mt-0.5">{mcq.optionsBn[optIdx]}</div>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>

        {/* Full Answer + Line-by-Line Passage Evidence */}
        {isRevealed && (
          <div className="pt-3 border-t border-[#E2E4E9] bg-[#F8FAFC] -mx-4 -mb-4 px-4 py-3 rounded-b-lg space-y-2">
            <div className="text-[14.5px] font-bold text-[#065F46]">
              সঠিক উত্তর: <span className="font-en">{OPT_LABELS[mcq.correctIndex]} {mcq.options[mcq.correctIndex]}</span>
              {mcq.optionsBn[mcq.correctIndex] ? (
                <span className="font-normal text-[#047857]"> ({mcq.optionsBn[mcq.correctIndex]})</span>
              ) : null}
            </div>
            <div className="text-[13.5px] text-[#334155] space-y-1">
              <p>
                <strong className="text-[#1E3A8A]">প্যাসেজের সূত্র ({mcq.paraRef}):</strong>{' '}
                <span className="font-en italic text-[#0F172A]">&ldquo;{mcq.evidenceEn}&rdquo;</span>
              </p>
              {mcq.evidenceBn ? (
                <p className="text-[#475569]">বাংলা অনুবাদ: {mcq.evidenceBn}</p>
              ) : null}
              <p className="pt-0.5 leading-relaxed">
                <strong className="text-[#0F172A]">ব্যাখ্যা:</strong> {mcq.explanationBn}
              </p>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderQ2Card = (q: Paper1ShortQItem, idx: number, isAi: boolean) => {
    const isRevealed = showAllQ2Answers || Boolean(revealedQ2Ids[q.id]);

    return (
      <div
        key={q.id}
        className={`rounded-lg border p-4 space-y-2.5 ${
          isAi ? 'bg-[#FDFCFF] border-[#DDD6FE]' : 'bg-white border-[#E2E4E9]'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-en font-bold text-[14.5px] text-[#0F172A]">({idx + 1})</span>
              {q.setLabel ? (
                <span className="font-en text-[11.5px] font-bold text-[#0F766E] bg-[#F0FDFA] px-1.5 py-0.5 rounded">
                  {q.setLabel}
                </span>
              ) : null}
              {q.boardRef ? (
                <span className={`text-[12px] font-bold ${isAi ? 'text-[#6D28D9]' : 'text-[#1E3A8A]'}`}>
                  {q.boardRef}
                </span>
              ) : null}
            </div>
            <p className="font-en font-bold text-[17px] text-[#0F172A] leading-snug">{q.questionEn}</p>
            <p className="text-[14.5px] text-[#475569]">বাংলা প্রশ্ন: {q.questionBn}</p>
          </div>
          <button
            type="button"
            onClick={() => setRevealedQ2Ids((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
            className={`no-print shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border text-[12.5px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
              isRevealed
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                : 'bg-white text-[#1E3A8A] border-[#1E3A8A]/40 hover:bg-[#EEF2FF]'
            }`}
          >
            {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{isRevealed ? 'লুকান' : 'উত্তর'}</span>
          </button>
        </div>

        {isRevealed && (
          <div className="pt-3 border-t border-[#E2E4E9] bg-[#F8FAFC] -mx-4 -mb-4 px-4 py-3 rounded-b-lg space-y-2">
            <div>
              <p className="text-[12.5px] font-bold text-[#0F766E] mb-0.5">আদর্শ উত্তর (English):</p>
              <p className="font-en text-[16.5px] text-[#0F172A] leading-relaxed">{q.answerEn}</p>
            </div>
            <p className="text-[14.5px] text-[#334155]">
              <strong className="text-[#0F172A]">বাংলা অর্থ:</strong> {q.answerBn}
            </p>
            <div className="pt-1.5 border-t border-[#E2E8F0] text-[13.5px] text-[#334155] space-y-1">
              <p>
                <strong className="text-[#1E3A8A]">প্যাসেজের সূত্র ({q.paraRef}):</strong>{' '}
                <span className="font-en italic text-[#0F172A]">&ldquo;{q.evidenceEn}&rdquo;</span>
              </p>
              {q.evidenceBn ? <p className="text-[#475569]">বাংলা অনুবাদ: {q.evidenceBn}</p> : null}
              <p className="leading-relaxed">
                <strong className="text-[#0F172A]">ব্যাখ্যা:</strong> {q.explanationBn}
              </p>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F6F6F2] text-[#141923] flex flex-col">
      {/* Sticky Top Header */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2E4E9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-13 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#334155] hover:text-[#0F172A] whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>হোম</span>
            </button>
            <span className="text-[#CBD5E1]" aria-hidden="true">|</span>
            <span className="font-en font-bold text-[18px] text-[#0F172A] truncate">
              English 1st Paper — Class 10
            </span>
            <span className="hidden sm:inline text-[13.5px] font-semibold text-[#0F766E]">
              · ১৬টি ইউনিট সূচি ও AI প্রশ্ন জেনারেটর
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <SettingsButton />
            <PrintTemplateButton variant="icon" title="টেম্পলেট বেছে নিয়ে প্রিন্ট বা PDF সেভ করুন" />
          </div>
        </div>

        {/* Horizontal Scrollable 16-Unit Strip (Matching Contents Screenshot) */}
        <div className="border-t border-[#EEF0F3] bg-[#FAFAF8]">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex items-center gap-1.5 overflow-x-auto">
            {PAPER1_UNITS.map((u) => {
              const active = activeUnit === u.unitNumber;
              const hasPdf = u.status === 'complete_pdf' || u.status === 'partial_pdf';
              const hasCustom = Boolean(customMap[u.unitNumber]);
              return (
                <button
                  key={u.unitNumber}
                  type="button"
                  onClick={() => handleSelectUnit(u.unitNumber)}
                  className={`px-3 py-1 rounded-md text-[13px] font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-colors inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#0F766E] text-white border-[#0F766E]'
                      : hasPdf || hasCustom
                        ? 'bg-white text-[#0F172A] border-[#99D6CE] hover:border-[#0F766E]'
                        : 'bg-white text-[#64748B] border-[#E2E4E9] hover:border-[#CBD5E1]'
                  }`}
                >
                  <span className="font-en">U{u.unitNumber}</span>
                  <span className="hidden md:inline font-en">{u.titleEn.split(' ')[0]}</span>
                  {hasPdf || hasCustom ? (
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-white' : 'bg-[#0F766E]'}`}
                    />
                  ) : null}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelectUnit('matching')}
              className={`px-3 py-1 rounded-md text-[13px] font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeUnit === 'matching'
                  ? 'bg-[#9A3412] text-white border-[#9A3412]'
                  : 'bg-white text-[#9A3412] border-[#FED7AA] hover:bg-[#FFF7ED]'
              }`}
            >
              Q6 · Matching ({PAPER1_MATCHING_ALL.length})
            </button>
            <button
              type="button"
              onClick={() => handleSelectUnit('sample')}
              className={`px-3 py-1 rounded-md text-[13px] font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeUnit === 'sample'
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                  : 'bg-white text-[#1E3A8A] border-[#C7D2FE] hover:bg-[#EEF2FF]'
              }`}
            >
              Sample Q (201–208)
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT: Full 16-Unit Contents Table (Desktop Sidebar) */}
          <aside className="no-print hidden lg:block lg:col-span-3 sticky top-[6.8rem] max-h-[calc(100vh-7.8rem)] overflow-y-auto rule-scroll bg-white border border-[#DFE2E7] rounded-xl p-3 space-y-2">
            <div className="px-1.5 pb-2 border-b border-[#EEF0F3]">
              <h2 className="font-en font-bold text-[15px] text-[#0F172A]">Contents (All 16 Units)</h2>
              <p className="text-[12.5px] text-[#64748B]">স্ক্রিনশট অনুযায়ী সম্পূর্ণ সূচি</p>
            </div>
            <ul className="space-y-1">
              {PAPER1_UNITS.map((u) => {
                const active = activeUnit === u.unitNumber;
                const countPdf = PAPER1_PASSAGES.filter((p) => p.unitNumber === u.unitNumber).length;
                const hasCustom = Boolean(customMap[u.unitNumber]);
                return (
                  <li key={u.unitNumber}>
                    <button
                      type="button"
                      onClick={() => handleSelectUnit(u.unitNumber)}
                      className={`w-full text-left px-2.5 py-2 rounded-md transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                        active ? 'bg-[#F0FDFA] text-[#0F766E]' : 'hover:bg-[#F4F5F7] text-[#1E293B]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-en font-bold text-[12.5px] shrink-0">
                            {u.unitNumber < 10 ? `0${u.unitNumber}` : u.unitNumber}
                          </span>
                          <span className="font-en font-bold text-[14px] leading-snug line-clamp-1">
                            {u.titleEn}
                          </span>
                        </div>
                        <p className="text-[12px] text-[#64748B] truncate">
                          {u.titleBn} · pp. {u.pages}
                        </p>
                      </div>
                      <span
                        className={`text-[11px] font-bold shrink-0 mt-0.5 ${
                          countPdf > 0 || hasCustom ? 'text-[#0F766E]' : 'text-[#94A3B8]'
                        }`}
                      >
                        {countPdf > 0 ? `${countPdf}টি` : hasCustom ? 'যোগ' : '—'}
                      </span>
                    </button>
                  </li>
                );
              })}
              <li className="pt-1.5 border-t border-[#EEF0F3]">
                <button
                  type="button"
                  onClick={() => handleSelectUnit('matching')}
                  className={`w-full text-left px-2.5 py-2 rounded-md transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                    activeUnit === 'matching' ? 'bg-[#FFF7ED] text-[#9A3412]' : 'hover:bg-[#F4F5F7] text-[#9A3412]'
                  }`}
                >
                  <div>
                    <p className="font-en font-bold text-[14px]">Q6 · Matching Sentences</p>
                    <p className="text-[12px] text-[#64748B]">বোর্ড প্রশ্ন অনুশীলন · pp. 237–244</p>
                  </div>
                  <span className="text-[11px] font-bold shrink-0">{PAPER1_MATCHING_ALL.length}টি</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSelectUnit('sample')}
                  className={`w-full text-left px-2.5 py-2 rounded-md transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                    activeUnit === 'sample' ? 'bg-[#EEF2FF] text-[#1E3A8A]' : 'hover:bg-[#F4F5F7] text-[#1E3A8A]'
                  }`}
                >
                  <div>
                    <p className="font-en font-bold text-[14px]">{PAPER1_SAMPLE_QUESTION_META.titleEn}</p>
                    <p className="text-[12px] text-[#64748B]">pp. {PAPER1_SAMPLE_QUESTION_META.pages}</p>
                  </div>
                </button>
              </li>
            </ul>
          </aside>

          {/* RIGHT: Main Reading & Interactive Generator Workspace */}
          <div className="lg:col-span-9 space-y-4">
            {activeUnit === 'matching' ? (
              <div className="space-y-4">
                <section className="bg-white border border-[#DFE2E7] rounded-xl p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-[13px] font-bold text-[#9A3412]">
                        Part-A (Reading Test) · Question No. 6 · pp. 237–244
                      </p>
                      <h1 className="font-en text-[25px] font-bold text-[#0F172A]">
                        Matching Sentences (Column A, B &amp; C)
                      </h1>
                      <p className="text-[14px] text-[#475569] mt-0.5">
                        বোর্ড ও শীর্ষ স্কুলগুলোর ৩০টি পূর্ণাঙ্গ Matching টেবিল — প্রতিটি প্রশ্নের পাশে “উত্তর ও অনুবাদ” ক্লিক করলে ৫টি পূর্ণ বাক্য ও বাংলা অনুবাদ দেখাবে।
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAllMatchAnswers((v) => !v)}
                      className="no-print px-3 py-1.5 rounded-lg border border-[#9A3412]/40 bg-[#FFF7ED] text-[#9A3412] text-[13px] font-bold hover:bg-[#FFEDD5] cursor-pointer whitespace-nowrap"
                    >
                      {showAllMatchAnswers ? 'সব উত্তর লুকান' : 'সব উত্তর দেখুন'}
                    </button>
                  </div>

                  <div className="no-print flex flex-wrap items-center gap-1.5 pt-1">
                    {(
                      [
                        ['all', `সবগুলো (${PAPER1_MATCHING_ALL.length})`],
                        ['1-10', '১–১০ নং'],
                        ['11-20', '১১–২০ নং'],
                        ['21-30', '২১–৩০ নং'],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setMatchingRange(key)}
                        className={`px-3 py-1 rounded-md text-[12.5px] font-bold border cursor-pointer transition-colors ${
                          matchingRange === key
                            ? 'bg-[#9A3412] text-white border-[#9A3412]'
                            : 'bg-[#FAFAF8] text-[#334155] border-[#D8DCE3] hover:bg-white'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </section>

                {filteredMatchings.map((item) => {
                  const isRevealed = showAllMatchAnswers || Boolean(revealedMatchIds[item.id]);
                  return (
                    <section
                      key={item.id}
                      className="bg-white border border-[#DFE2E7] rounded-xl overflow-hidden shadow-sm"
                    >
                      <div className="px-4 sm:px-5 py-3 bg-[#FAFAF8] border-b border-[#E2E4E9] flex items-start justify-between gap-3">
                        <div className="space-y-0.5 min-w-0">
                          <h2 className="font-en font-bold text-[17.5px] text-[#0F172A]">
                            {item.number}. {item.boardTitle}
                          </h2>
                          {item.schoolInfo ? (
                            <p className="font-en text-[12px] text-[#64748B] leading-snug">
                              {item.schoolInfo}
                            </p>
                          ) : null}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedMatchIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                          }
                          className={`no-print shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-md border text-[12.5px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
                            isRevealed
                              ? 'bg-[#9A3412] text-white border-[#9A3412]'
                              : 'bg-white text-[#9A3412] border-[#9A3412]/40 hover:bg-[#FFF7ED]'
                          }`}
                        >
                          {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span>{isRevealed ? 'লুকান' : 'উত্তর ও অনুবাদ'}</span>
                        </button>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-[#F8FAFC] border-b border-[#E2E4E9] font-en text-[14px] text-[#0F172A]">
                              <th className="py-2 px-4 w-1/3 border-r border-[#E2E4E9]">Column &lsquo;A&rsquo;</th>
                              <th className="py-2 px-4 w-1/3 border-r border-[#E2E4E9]">Column &lsquo;B&rsquo;</th>
                              <th className="py-2 px-4 w-1/3">Column &lsquo;C&rsquo;</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#F1F5F9] font-en text-[15px] text-[#1E293B]">
                            {[0, 1, 2, 3, 4].map((rowIdx) => (
                              <tr key={rowIdx} className="align-top hover:bg-[#FAFAF8]">
                                <td className="py-2 px-4 border-r border-[#E2E4E9]">{item.colA[rowIdx]}</td>
                                <td className="py-2 px-4 border-r border-[#E2E4E9]">{item.colB[rowIdx]}</td>
                                <td className="py-2 px-4">{item.colC[rowIdx]}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {isRevealed && (
                        <div className="p-4 sm:px-5 bg-[#F8FAFC] border-t border-[#E2E4E9] space-y-2.5">
                          <div className="flex flex-wrap items-center gap-2 text-[13px] font-en font-bold text-[#065F46]">
                            <span className="font-sans text-[#0F172A]">সঠিক ক্রম:</span>
                            {item.answers.map((ans) => (
                              <span
                                key={ans.label}
                                className="px-2 py-0.5 rounded bg-[#ECFDF5] border border-[#A7F3D0]"
                              >
                                {ans.combo}
                              </span>
                            ))}
                          </div>
                          <div className="space-y-1.5 pt-1">
                            {item.answers.map((ans) => (
                              <div key={ans.label} className="text-[14.5px] leading-relaxed">
                                <p className="font-en text-[#0F172A]">
                                  <strong className="text-[#9A3412]">{ans.label}</strong> {ans.sentenceEn}
                                </p>
                                <p className="text-[#475569] text-[13.5px] pl-5">{ans.sentenceBn}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            ) : activeUnit === 'sample' ? (
              <section className="bg-white border border-[#DFE2E7] rounded-xl p-5 sm:p-7 space-y-4">
                <div className="pb-3 border-b border-[#EEF0F3]">
                  <p className="text-[13px] font-bold text-[#1E3A8A]">
                    পৃষ্ঠা {PAPER1_SAMPLE_QUESTION_META.pages} · SSC English 1st Paper
                  </p>
                  <h1 className="font-en text-[26px] font-bold text-[#0F172A]">
                    Sample Question — Marks Distribution
                  </h1>
                  <p className="text-[14.5px] text-[#475569] mt-1">
                    ক্লাস টেন ইংরেজি ১ম পত্রের সম্পূর্ণ পরীক্ষার মানবণ্টন ও প্রশ্ন-কাঠামো।
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[15px]">
                    <thead>
                      <tr className="border-b-2 border-[#0F172A] text-[#0F172A]">
                        <th className="py-2 pr-4 font-en">Q. No.</th>
                        <th className="py-2 pr-4">প্রশ্নের ধরন</th>
                        <th className="py-2 text-right font-en">Marks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EEF0F3]">
                      <tr><td className="py-2.5 font-en font-bold">1</td><td>Multiple Choice Questions (Seen Passage) — ৭টি × ১</td><td className="text-right font-en font-bold tabular-nums">7</td></tr>
                      <tr><td className="py-2.5 font-en font-bold">2</td><td>Answering Short Questions (Seen Passage) — ৫টি × ২</td><td className="text-right font-en font-bold tabular-nums">10</td></tr>
                      <tr><td className="py-2.5 font-en font-bold">3</td><td>Fill in the Gaps without Clues (Seen Passage) — ৫টি × ১</td><td className="text-right font-en font-bold tabular-nums">5</td></tr>
                      <tr><td className="py-2.5 font-en font-bold">4</td><td>Information Transfer (Unseen Passage)</td><td className="text-right font-en font-bold tabular-nums">5</td></tr>
                      <tr><td className="py-2.5 font-en font-bold">5</td><td>Summarizing (Unseen Passage)</td><td className="text-right font-en font-bold tabular-nums">10</td></tr>
                      <tr><td className="py-2.5 font-en font-bold">6</td><td>Matching (Column A, B, C)</td><td className="text-right font-en font-bold tabular-nums">5</td></tr>
                      <tr><td className="py-2.5 font-en font-bold">7</td><td>Rearranging Sentences</td><td className="text-right font-en font-bold tabular-nums">8</td></tr>
                      <tr><td className="py-2.5 font-en font-bold">8–12</td><td>Writing Part: Paragraph, Completing Story, Graph/Chart, Letter/E-mail, Dialogue (আমাদের Auto Writing Studio দেখুন)</td><td className="text-right font-en font-bold tabular-nums">50</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>
            ) : (
              <>
                {/* Unit Header + Lesson Selector + Custom Passage Add Button */}
                <section className="bg-white border border-[#DFE2E7] rounded-xl p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-[13px] font-bold text-[#0F766E]">
                        {activeUnitMeta?.unitLabelBn} · <span className="font-en">{activeUnitMeta?.unitLabelEn}</span> · Pages {activeUnitMeta?.pages}
                      </p>
                      <h1 className="font-en text-[24px] sm:text-[26px] font-bold text-[#0F172A] leading-tight">
                        {activeUnitMeta?.titleEn}
                      </h1>
                      <p className="text-[14.5px] text-[#475569]">{activeUnitMeta?.titleBn}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setPasteDrawerOpen((v) => !v);
                        setDraftTitle(activeCustom?.titleEn || '');
                        setDraftText(activeCustom?.rawText || '');
                      }}
                      className="no-print inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#0F766E]/40 bg-[#F0FDFA] text-[#0F766E] hover:bg-[#CCFBF1] text-[13px] font-bold cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{activeCustom ? 'নিজের প্যাসেজ সম্পাদনা' : 'বইয়ের প্যাসেজ পেস্ট করুন'}</span>
                    </button>
                  </div>

                  {activeUnitMeta?.pdfNoteBn && (
                    <p className="text-[13.5px] text-[#475569] bg-[#FAFAF8] border border-[#E2E4E9] rounded-lg px-3.5 py-2 leading-relaxed">
                      {activeUnitMeta.pdfNoteBn}
                    </p>
                  )}

                  {/* Lesson Tabs inside the Unit */}
                  {(unitPassages.length > 0 || activeCustom) && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {unitPassages.map((p) => {
                        const selected = activePassage?.id === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setActivePassageId(p.id)}
                            className={`px-3 py-1.5 rounded-lg border text-[13.5px] font-semibold cursor-pointer transition-colors ${
                              selected
                                ? 'bg-[#0F172A] text-white border-[#0F172A]'
                                : 'bg-[#FAFAF8] text-[#334155] border-[#D8DCE3] hover:bg-white'
                            }`}
                          >
                            <span className="font-en">{p.seenCode}</span> · {p.lessonLabel}: {p.titleEn.split(' (')[0]}
                          </button>
                        );
                      })}
                      {activeCustom && (
                        <button
                          type="button"
                          onClick={() => setActivePassageId(`custom-${activeUnit}`)}
                          className={`px-3 py-1.5 rounded-lg border text-[13.5px] font-semibold cursor-pointer transition-colors ${
                            activePassage?.id === `custom-${activeUnit}`
                              ? 'bg-[#6D28D9] text-white border-[#6D28D9]'
                              : 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]'
                          }`}
                        >
                          নিজের প্যাসেজ: {activeCustom.titleEn}
                        </button>
                      )}
                    </div>
                  )}

                  {/* Custom Passage Paste Drawer */}
                  {pasteDrawerOpen && (
                    <div className="pt-3 border-t border-[#EEF0F3] space-y-2.5">
                      <div className="flex items-center justify-between">
                        <p className="text-[13.5px] font-bold text-[#0F172A]">
                          আপনার বই বা PDF থেকে যেকোনো প্যাসেজ এখানে পেস্ট করুন (অটো সেভ হবে)
                        </p>
                        {activeCustom && typeof activeUnit === 'number' && (
                          <button
                            type="button"
                            onClick={() => handleDeleteCustomPassage(activeUnit)}
                            className="inline-flex items-center gap-1 text-[12.5px] text-[#B91C1C] font-semibold hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            মুছে ফেলুন
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={draftTitle}
                        onChange={(e) => setDraftTitle(e.target.value)}
                        placeholder="প্যাসেজের শিরোনাম (যেমন: Good Citizens)"
                        className="w-full h-9.5 px-3 rounded-lg border border-[#CBD5E1] font-en text-[15px]"
                      />
                      <textarea
                        rows={6}
                        value={draftText}
                        onChange={(e) => setDraftText(e.target.value)}
                        placeholder="এখানে প্যাসেজের ইংরেজি টেক্সট পেস্ট করুন। প্রতিটি প্যারার মাঝে একটি ফাঁকা লাইন দিন যাতে প্যারা ১, প্যারা ২ সুন্দরভাবে ভাগ হয়..."
                        className="w-full p-3 rounded-lg border border-[#CBD5E1] font-en text-[15px] leading-relaxed"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleSaveCustomPassage}
                          disabled={draftText.trim().length < 20}
                          className="px-4 py-2 rounded-lg bg-[#0F766E] text-white text-[13.5px] font-bold hover:bg-[#0D9488] disabled:opacity-50 cursor-pointer"
                        >
                          সংরক্ষণ করে প্রশ্ন জেনারেট করুন
                        </button>
                        <button
                          type="button"
                          onClick={() => setPasteDrawerOpen(false)}
                          className="px-3 py-2 rounded-lg border border-[#D8DCE3] text-[13.5px] text-[#475569] cursor-pointer"
                        >
                          বাতিল
                        </button>
                      </div>
                    </div>
                  )}
                </section>

                {/* Active Passage Content */}
                {!activePassage ? (
                  <section className="bg-white border border-dashed border-[#CBD5E1] rounded-xl p-8 text-center space-y-3">
                    <FileText className="w-9 h-9 text-[#94A3B8] mx-auto" />
                    <h2 className="text-[18px] font-bold text-[#0F172A]">
                      {activeUnitMeta?.titleEn} — প্যাসেজ এখনো যুক্ত হয়নি
                    </h2>
                    <p className="text-[14.5px] text-[#64748B] max-w-lg mx-auto leading-relaxed">
                      সংযুক্ত ৩৯ পৃষ্ঠার PDF-এ এই ইউনিটের পাতা নেই। ওপরের <strong>“বইয়ের প্যাসেজ পেস্ট করুন”</strong> বাটনে ক্লিক করে পাঠ্যবইয়ের প্যাসেজটি দিলে সাথে সাথেই ১০/১৫/২০টি MCQ এবং ২ দাগের প্রশ্ন (বাংলা অর্থ ও লাইন-সূত্রসহ) তৈরি করতে পারবেন।
                    </p>
                  </section>
                ) : (
                  <div className="space-y-5">
                    {/* Quick Section Jump Strip */}
                    <div className="no-print flex flex-wrap items-center gap-2">
                      {(
                        [
                          ['passage', 'প্যাসেজ ও অনুবাদ', 'p1-passage-section'],
                          ['mcq', `Q1 · MCQ (${allDisplayMcqs.length})`, 'p1-mcq-section'],
                          ['q2', `Q2 · প্রশ্নোত্তর (${allDisplayQ2s.length})`, 'p1-q2-section'],
                          ...(activePassage.gapFills.length > 0
                            ? [['q3', `Q3 · শূন্যস্থান (${activePassage.gapFills.length})`, 'p1-q3-section'] as const]
                            : []),
                          ...(activePassage.vocabulary.length > 0
                            ? [['vocab', `শব্দভান্ডার (${activePassage.vocabulary.length})`, 'p1-vocab-section'] as const]
                            : []),
                        ] as Array<[typeof activeSection, string, string]>
                      ).map(([sec, label, targetId]) => (
                        <button
                          key={sec}
                          type="button"
                          onClick={() => {
                            setActiveSection(sec);
                            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }}
                          className={`px-3 py-1.5 rounded-md border text-[13px] font-semibold cursor-pointer transition-colors ${
                            activeSection === sec
                              ? 'bg-[#0F172A] text-white border-[#0F172A]'
                              : 'bg-white text-[#334155] border-[#D8DCE3] hover:bg-[#F8FAFC]'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    {/* 1. Side-by-Side Passage View */}
                    <section id="p1-passage-section" className="bg-white border border-[#D4D9E1] rounded-xl overflow-hidden shadow-sm">
                      <div className="px-5 py-3.5 bg-[#FAFAF8] border-b border-[#E2E4E9] flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h2 className="font-en text-[20px] font-bold text-[#0F172A]">
                            {activePassage.titleEn}
                          </h2>
                          <p className="text-[13.5px] text-[#475569]">
                            {activePassage.titleBn} · {activePassage.textbookPage} ·{' '}
                            <span className="font-en text-[12.5px]">{activePassage.boardInfo}</span>
                          </p>
                        </div>
                        <span className="text-[12.5px] font-semibold text-[#0F766E] inline-flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5" />
                          {activePassage.paragraphs.length}টি অনুচ্ছেদ
                        </span>
                      </div>

                      {activePassage.partialNoteBn && (
                        <div className="px-5 py-2.5 bg-[#FFFBEB] border-b border-[#FDE68A] text-[13px] text-[#78350F]">
                          {activePassage.partialNoteBn}
                        </div>
                      )}

                      <div className="divide-y divide-[#E2E4E9]">
                        {activePassage.paragraphs.map((para) => (
                          <div key={para.id} className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#EEF0F3]">
                            <div className="p-4 sm:p-5 space-y-1.5">
                              <span className="text-[12px] font-bold text-[#0F766E]">{para.labelBn}</span>
                              <p className="font-en text-[17.5px] leading-[1.85] text-[#141923] text-justify">
                                {para.en}
                              </p>
                            </div>
                            <div className="p-4 sm:p-5 bg-[#FCFCFA] space-y-1.5">
                              <span className="text-[12px] font-bold text-[#64748B]">বাংলা অনুবাদ</span>
                              {para.bn ? (
                                <p className="text-[15.5px] leading-[1.85] text-[#334155] text-justify">
                                  {para.bn}
                                </p>
                              ) : (
                                <p className="text-[14px] text-[#94A3B8]">
                                  নিচে MCQ বা প্রশ্ন জেনারেট করলে প্রতিটি প্রশ্নের ও উত্তরের পূর্ণ বাংলা অর্থ এবং লাইনের অনুবাদ স্বয়ংক্রিয়ভাবে দেখাবে।
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* 2. Vocabulary Table */}
                    {activePassage.vocabulary.length > 0 && (
                      <section id="p1-vocab-section" className="bg-white border border-[#DFE2E7] rounded-xl overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setVocabOpen((v) => !v)}
                          className="w-full px-5 py-3 bg-[#FAFAF8] border-b border-[#E2E4E9] flex items-center justify-between text-left cursor-pointer"
                        >
                          <span className="font-bold text-[15px] text-[#0F172A]">
                            Vocabulary (শব্দভান্ডার) · {activePassage.vocabulary.length}টি গুরুত্বপূর্ণ শব্দ
                          </span>
                          {vocabOpen ? <ChevronUp className="w-4 h-4 text-[#64748B]" /> : <ChevronDown className="w-4 h-4 text-[#64748B]" />}
                        </button>
                        {vocabOpen && (
                          <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse text-[14.5px]">
                              <thead>
                                <tr className="bg-[#F8FAFC] border-b border-[#E2E4E9] text-[#334155] text-[13px]">
                                  <th className="py-2.5 px-4 font-en">Word</th>
                                  <th className="py-2.5 px-3">বাংলা অর্থ</th>
                                  <th className="py-2.5 px-3 font-en">English Meaning</th>
                                  <th className="py-2.5 px-3 font-en">Synonym</th>
                                  <th className="py-2.5 px-4 font-en">Antonym</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#F1F5F9]">
                                {activePassage.vocabulary.map((v) => (
                                  <tr key={v.word} className="hover:bg-[#FAFAF8]">
                                    <td className="py-2 px-4 font-en font-bold text-[#0F172A] whitespace-nowrap">
                                      {v.word} <span className="font-normal text-[#64748B] text-[12.5px]">({v.pos})</span>
                                    </td>
                                    <td className="py-2 px-3 text-[#334155]">{v.bn}</td>
                                    <td className="py-2 px-3 font-en text-[#475569]">{v.enMeaning}</td>
                                    <td className="py-2 px-3 font-en text-[#0F766E]">{v.synonym}</td>
                                    <td className="py-2 px-4 font-en text-[#9A3412]">{v.antonym}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </section>
                    )}

                    {/* 3. Q1: MCQ Section + Compact AI Generator (10 / 15 / 20) */}
                    <section id="p1-mcq-section" className="bg-white border border-[#DFE2E7] rounded-xl overflow-hidden">
                      <div className="px-4 sm:px-5 py-3.5 bg-[#FAFAF8] border-b border-[#E2E4E9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h2 className="font-en text-[19px] font-bold text-[#0F172A]">
                            1. Choose the best answer (MCQ)
                          </h2>
                          <p className="text-[13px] text-[#64748B]">
                            প্রতিটি প্রশ্নের পাশে <strong>“উত্তর”</strong> ক্লিক করলে বাংলা অর্থ, ৪ অপশনের অর্থ ও প্যাসেজের লাইন-সূত্র দেখাবে।
                          </p>
                        </div>

                        <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
                          {/* Compact Generator Control right beside MCQ */}
                          <div className="inline-flex items-center gap-1 bg-white border border-[#DDD6FE] rounded-lg p-1">
                            {([10, 15, 20] as const).map((cnt) => (
                              <button
                                key={cnt}
                                type="button"
                                onClick={() => setMcqCount(cnt)}
                                className={`px-2 py-1 rounded text-[12.5px] font-en font-bold cursor-pointer ${
                                  mcqCount === cnt
                                    ? 'bg-[#6D28D9] text-white'
                                    : 'text-[#475569] hover:bg-[#F5F3FF]'
                                }`}
                              >
                                {cnt}
                              </button>
                            ))}
                            <button
                              type="button"
                              onClick={() => void handleGenerateMcqs()}
                              disabled={mcqGenLoading}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-[12.5px] font-bold disabled:opacity-60 cursor-pointer whitespace-nowrap"
                            >
                              {mcqGenLoading ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <Sparkles className="w-3.5 h-3.5" />
                              )}
                              <span>MCQ জেনারেট</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => setShowAllMcqAnswers((v) => !v)}
                            className="px-2.5 py-1.5 rounded-lg border border-[#D8DCE3] bg-white text-[12.5px] font-semibold text-[#334155] hover:bg-[#F8FAFC] cursor-pointer whitespace-nowrap"
                          >
                            {showAllMcqAnswers ? 'সব উত্তর লুকান' : 'সব উত্তর দেখুন'}
                          </button>
                        </div>
                      </div>

                      <div className="p-4 sm:p-5 space-y-3.5">
                        {mcqGenError && (
                          <p className="text-[13.5px] text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
                            {mcqGenError}
                          </p>
                        )}

                        {activeAiMcqs.length > 0 && (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between text-[13px]">
                              <span className="font-bold text-[#6D28D9]">
                                AI জেনারেট করা নতুন MCQ ({activeAiMcqs.length}টি)
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setGenMcqsByKey((prev) => {
                                    const next = { ...prev };
                                    delete next[activePassage.id];
                                    return next;
                                  })
                                }
                                className="inline-flex items-center gap-1 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                              >
                                <RotateCcw className="w-3 h-3" /> মুছে ফেলুন
                              </button>
                            </div>
                            {activeAiMcqs.map((m, i) => renderMcqCard(m, i, true))}
                          </div>
                        )}

                        {activePassage.mcqs.length > 0 && (
                          <div className="space-y-3">
                            {mcqSetOptions.length > 1 && (
                              <div className="no-print flex items-center gap-1.5 overflow-x-auto pb-1">
                                <button
                                  type="button"
                                  onClick={() => setMcqSetFilter('all')}
                                  className={`px-2.5 py-1 rounded-md text-[12.5px] font-bold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                                    mcqSetFilter === 'all'
                                      ? 'bg-[#0F766E] text-white border-[#0F766E]'
                                      : 'bg-[#FAFAF8] text-[#334155] border-[#D8DCE3] hover:bg-white'
                                  }`}
                                >
                                  সবগুলো ({activePassage.mcqs.length})
                                </button>
                                {mcqSetOptions.map(([lbl, count]) => (
                                  <button
                                    key={lbl}
                                    type="button"
                                    onClick={() => setMcqSetFilter(lbl)}
                                    className={`px-2.5 py-1 rounded-md text-[12.5px] font-en font-bold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                                      mcqSetFilter === lbl
                                        ? 'bg-[#0F766E] text-white border-[#0F766E]'
                                        : 'bg-white text-[#334155] border-[#D8DCE3] hover:bg-[#F0FDFA]'
                                    }`}
                                  >
                                    {lbl} ({count})
                                  </button>
                                ))}
                              </div>
                            )}
                            {activeAiMcqs.length > 0 && (
                              <p className="text-[13px] font-bold text-[#0F766E] pt-2 border-t border-[#EEF0F3]">
                                বোর্ড ও PDF অনুশীলন MCQ ({filteredBookMcqs.length}টি)
                              </p>
                            )}
                            {filteredBookMcqs.map((m, i) => renderMcqCard(m, i, false))}
                          </div>
                        )}

                        {allDisplayMcqs.length === 0 && !mcqGenLoading && (
                          <p className="text-center text-[14.5px] text-[#64748B] py-6">
                            ওপরের <strong>MCQ জেনারেট</strong> বাটনে ক্লিক করে ১০, ১৫ বা ২০টি MCQ তৈরি করুন।
                          </p>
                        )}
                      </div>
                    </section>

                    {/* 4. Q2: Open-Ended Short Questions + Compact AI Generator */}
                    <section id="p1-q2-section" className="bg-white border border-[#DFE2E7] rounded-xl overflow-hidden">
                      <div className="px-4 sm:px-5 py-3.5 bg-[#FAFAF8] border-b border-[#E2E4E9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h2 className="font-en text-[19px] font-bold text-[#0F172A]">
                            2. Answer the following questions (২ দাগ)
                          </h2>
                          <p className="text-[13px] text-[#64748B]">
                            পাশের <strong>“উত্তর”</strong> বাটনে বাংলা অর্থসহ আদর্শ উত্তর ও প্যাসেজের সংশ্লিষ্ট লাইন দেখাবে।
                          </p>
                        </div>

                        <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
                          <div className="inline-flex items-center gap-1 bg-white border border-[#C7D2FE] rounded-lg p-1">
                            {([5, 8, 10, 15] as const).map((cnt) => (
                              <button
                                key={cnt}
                                type="button"
                                onClick={() => setQ2Count(cnt)}
                                className={`px-2 py-1 rounded text-[12.5px] font-en font-bold cursor-pointer ${
                                  q2Count === cnt
                                    ? 'bg-[#1E3A8A] text-white'
                                    : 'text-[#475569] hover:bg-[#EEF2FF]'
                                }`}
                              >
                                {cnt}
                              </button>
                            ))}
                            <button
                              type="button"
                              onClick={() => void handleGenerateQ2()}
                              disabled={q2GenLoading}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#1E3A8A] hover:bg-[#1E40AF] text-white text-[12.5px] font-bold disabled:opacity-60 cursor-pointer whitespace-nowrap"
                            >
                              {q2GenLoading ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <Sparkles className="w-3.5 h-3.5" />
                              )}
                              <span>প্রশ্ন জেনারেট</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => setShowAllQ2Answers((v) => !v)}
                            className="px-2.5 py-1.5 rounded-lg border border-[#D8DCE3] bg-white text-[12.5px] font-semibold text-[#334155] hover:bg-[#F8FAFC] cursor-pointer whitespace-nowrap"
                          >
                            {showAllQ2Answers ? 'সব উত্তর লুকান' : 'সব উত্তর দেখুন'}
                          </button>
                        </div>
                      </div>

                      <div className="p-4 sm:p-5 space-y-3.5">
                        {q2GenError && (
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[13.5px] text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
                            <span>{q2GenError}</span>
                            <button
                              type="button"
                              onClick={() => void handleGenerateQ2()}
                              className="px-2.5 py-1 rounded bg-[#B91C1C] text-white text-[12px] font-bold hover:bg-[#991B1B] cursor-pointer whitespace-nowrap"
                            >
                              আবার চেষ্টা করুন
                            </button>
                          </div>
                        )}

                        {activeAiQ2s.length > 0 && (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between text-[13px]">
                              <span className="font-bold text-[#6D28D9]">
                                AI জেনারেট করা ২ দাগের প্রশ্ন ({activeAiQ2s.length}টি)
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setGenQ2ByKey((prev) => {
                                    const next = { ...prev };
                                    delete next[activePassage.id];
                                    return next;
                                  })
                                }
                                className="inline-flex items-center gap-1 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                              >
                                <RotateCcw className="w-3 h-3" /> মুছে ফেলুন
                              </button>
                            </div>
                            {activeAiQ2s.map((q, i) => renderQ2Card(q, i, true))}
                          </div>
                        )}

                        {activePassage.shortQuestions.length > 0 && (
                          <div className="space-y-3">
                            {shortQSetOptions.length > 1 && (
                              <div className="no-print flex items-center gap-1.5 overflow-x-auto pb-1">
                                <button
                                  type="button"
                                  onClick={() => setShortQSetFilter('all')}
                                  className={`px-2.5 py-1 rounded-md text-[12.5px] font-bold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                                    shortQSetFilter === 'all'
                                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                                      : 'bg-[#FAFAF8] text-[#334155] border-[#D8DCE3] hover:bg-white'
                                  }`}
                                >
                                  সবগুলো ({activePassage.shortQuestions.length})
                                </button>
                                {shortQSetOptions.map(([lbl, count]) => (
                                  <button
                                    key={lbl}
                                    type="button"
                                    onClick={() => setShortQSetFilter(lbl)}
                                    className={`px-2.5 py-1 rounded-md text-[12.5px] font-en font-bold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                                      shortQSetFilter === lbl
                                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                                        : 'bg-white text-[#334155] border-[#D8DCE3] hover:bg-[#EEF2FF]'
                                    }`}
                                  >
                                    {lbl} ({count})
                                  </button>
                                ))}
                              </div>
                            )}
                            {activeAiQ2s.length > 0 && (
                              <p className="text-[13px] font-bold text-[#1E3A8A] pt-2 border-t border-[#EEF0F3]">
                                বোর্ড ও PDF প্রশ্নোত্তর ({filteredBookQ2s.length}টি)
                              </p>
                            )}
                            {filteredBookQ2s.map((q, i) => renderQ2Card(q, i, false))}
                          </div>
                        )}

                        {allDisplayQ2s.length === 0 && !q2GenLoading && (
                          <p className="text-center text-[14.5px] text-[#64748B] py-6">
                            ওপরের <strong>প্রশ্ন জেনারেট</strong> বাটনে ক্লিক করে ৫, ৮, ১০ বা ১৫টি ২ দাগের প্রশ্ন ও উত্তর তৈরি করুন।
                          </p>
                        )}
                      </div>
                    </section>

                    {/* 5. Q3: Fill in the Gaps */}
                    {activePassage.gapFills.length > 0 && (
                      <section id="p1-q3-section" className="bg-white border border-[#DFE2E7] rounded-xl overflow-hidden">
                        <div className="px-4 sm:px-5 py-3.5 bg-[#FAFAF8] border-b border-[#E2E4E9] space-y-2.5">
                          <h2 className="font-en text-[19px] font-bold text-[#0F172A]">
                            3. Fill in each gap with a suitable word (৩ দাগ)
                          </h2>
                          {gapSetOptions.length > 1 && (
                            <div className="no-print flex items-center gap-1.5 overflow-x-auto pb-0.5">
                              <button
                                type="button"
                                onClick={() => setGapSetFilter('all')}
                                className={`px-2.5 py-1 rounded-md text-[12.5px] font-bold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                                  gapSetFilter === 'all'
                                    ? 'bg-[#9A3412] text-white border-[#9A3412]'
                                    : 'bg-white text-[#334155] border-[#D8DCE3] hover:bg-[#FFF7ED]'
                                }`}
                              >
                                সবগুলো ({activePassage.gapFills.length})
                              </button>
                              {gapSetOptions.map(([lbl, count]) => (
                                <button
                                  key={lbl}
                                  type="button"
                                  onClick={() => setGapSetFilter(lbl)}
                                  className={`px-2.5 py-1 rounded-md text-[12.5px] font-en font-bold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                                    gapSetFilter === lbl
                                      ? 'bg-[#9A3412] text-white border-[#9A3412]'
                                      : 'bg-white text-[#334155] border-[#D8DCE3] hover:bg-[#FFF7ED]'
                                  }`}
                                >
                                  {lbl} ({count})
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="p-4 sm:p-5 space-y-3">
                          {filteredBookGaps.map((g, i) => {
                            const showAns = Boolean(revealedQ3Ids[g.id]);
                            return (
                              <div key={g.id} className="rounded-lg border border-[#E2E4E9] p-4 space-y-2.5">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[12.5px] font-bold text-[#9A3412]">
                                    {g.setLabel || `Set ${i + 1}`} · {g.boardRef || 'Board Practice'}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setRevealedQ3Ids((prev) => ({ ...prev, [g.id]: !prev[g.id] }))
                                    }
                                    className="no-print px-2.5 py-1 rounded-md border border-[#9A3412]/40 text-[#9A3412] text-[12.5px] font-bold hover:bg-[#FFF7ED] cursor-pointer"
                                  >
                                    {showAns ? 'উত্তর লুকান' : 'উত্তর'}
                                  </button>
                                </div>
                                <p className="font-en text-[17px] leading-[1.9] text-[#141923]">{g.textEn}</p>
                                {showAns && (
                                  <div className="pt-2.5 border-t border-[#E2E4E9] space-y-1.5 text-[14.5px]">
                                    <p className="font-en font-bold text-[#065F46]">
                                      Answers:{' '}
                                      {g.answers.map((a, idx) => `(${String.fromCharCode(97 + idx)}) ${a}`).join('  |  ')}
                                    </p>
                                    <p className="text-[#334155] text-[14px]">{g.explanationBn}</p>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </section>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>

      <ScrollEdgeButton />
    </div>
  );
}
