import { useMemo, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronsDownUp,
  ChevronsUpDown,
  Eye,
  EyeOff,
  FileText,
  Info,
  List,
  Search,
  AlertTriangle,
  BarChart3,
  X,
  Star,
  Sparkles,
} from 'lucide-react';
import type { BoardPassage, GapExample, GapRuleGroup } from '../data/prepositionData';
import { buildRfvWordBox, getRfvAnswerMeaningBn } from '../data/rfvWordBox';
import { BoardStatsModal } from './BoardStatsModal';
import { PracticeGeneratorPanel } from './PracticeGeneratorPanel';
import { TopicRulesBook } from './TopicRulesBook';
import { TopicAlternativeRulesPanel } from './TopicAlternativeRulesPanel';
import { ScrollEdgeButton } from './ScrollEdgeButton';
import { ThemeToggle } from '../utils/themeContext';
import { BookmarkButton } from './BookmarkButton';
import { useBookmarks } from '../utils/bookmarkStore';
import { highlightText } from '../utils/highlightText';
import { PrintTemplateButton, SettingsButton } from './PrintControls';

export type TopicThemeKey =
  | 'ocean'
  | 'plum'
  | 'emerald'
  | 'amber'
  | 'crimson'
  | 'teal'
  | 'wine'
  | 'slate';

interface ThemeTokens {
  accentText: string;
  accentBg: string;
  accentBorder: string;
  accentSolid: string;
  accentSoftBg: string;
  accentSoftBorder: string;
  highlightMark: string;
  triggerUnderline: string;
  numBg: string;
  focusRing: string;
}

const THEMES: Record<TopicThemeKey, ThemeTokens> = {
  ocean: {
    accentText: 'text-[#0369A1]',
    accentBg: 'bg-[#F0F9FF]',
    accentBorder: 'border-[#BAE6FD]',
    accentSolid: 'bg-[#0369A1] text-white border-[#0369A1]',
    accentSoftBg: 'bg-[#F0F9FF]/75',
    accentSoftBorder: 'border-[#E0F2FE]',
    highlightMark: 'border-b-2 border-[#0369A1] text-[#0C4A6E] bg-[#E0F2FE]/65 font-bold px-1 rounded-t-sm',
    triggerUnderline: 'border-b-2 border-dotted border-[#0284C7] text-[#0F172A] font-semibold',
    numBg: 'bg-[#0369A1]/10 text-[#0369A1]',
    focusRing: 'focus:ring-[#0369A1]/20 focus:border-[#0369A1]',
  },
  plum: {
    accentText: 'text-[#6D28D9]',
    accentBg: 'bg-[#F5F3FF]',
    accentBorder: 'border-[#DDD6FE]',
    accentSolid: 'bg-[#6D28D9] text-white border-[#6D28D9]',
    accentSoftBg: 'bg-[#F5F3FF]/80',
    accentSoftBorder: 'border-[#EDE9FE]',
    highlightMark: 'border-b-2 border-[#6D28D9] text-[#4C1D95] bg-[#EDE9FE]/75 font-bold px-1 rounded-t-sm',
    triggerUnderline: 'border-b-2 border-dotted border-[#7C3AED] text-[#0F172A] font-semibold',
    numBg: 'bg-[#6D28D9]/10 text-[#6D28D9]',
    focusRing: 'focus:ring-[#6D28D9]/20 focus:border-[#6D28D9]',
  },
  emerald: {
    accentText: 'text-[#047857]',
    accentBg: 'bg-[#ECFDF5]',
    accentBorder: 'border-[#A7F3D0]',
    accentSolid: 'bg-[#047857] text-white border-[#047857]',
    accentSoftBg: 'bg-[#ECFDF5]/75',
    accentSoftBorder: 'border-[#D1FAE5]',
    highlightMark: 'border-b-2 border-[#047857] text-[#064E3B] bg-[#D1FAE5]/70 font-bold px-1 rounded-t-sm',
    triggerUnderline: 'border-b-2 border-dotted border-[#059669] text-[#0F172A] font-semibold',
    numBg: 'bg-[#047857]/10 text-[#047857]',
    focusRing: 'focus:ring-[#047857]/20 focus:border-[#047857]',
  },
  amber: {
    accentText: 'text-[#92400E]',
    accentBg: 'bg-[#FFFBEB]',
    accentBorder: 'border-[#FDE68A]',
    accentSolid: 'bg-[#92400E] text-white border-[#92400E]',
    accentSoftBg: 'bg-[#FFFBEB]/80',
    accentSoftBorder: 'border-[#FEF3C7]',
    highlightMark: 'border-b-2 border-[#B45309] text-[#78350F] bg-[#FEF3C7]/75 font-bold px-1 rounded-t-sm',
    triggerUnderline: 'border-b-2 border-dotted border-[#D97706] text-[#0F172A] font-semibold',
    numBg: 'bg-[#92400E]/10 text-[#92400E]',
    focusRing: 'focus:ring-[#92400E]/20 focus:border-[#92400E]',
  },
  crimson: {
    accentText: 'text-[#9D174D]',
    accentBg: 'bg-[#FDF2F8]',
    accentBorder: 'border-[#FBCFE8]',
    accentSolid: 'bg-[#9D174D] text-white border-[#9D174D]',
    accentSoftBg: 'bg-[#FDF2F8]/80',
    accentSoftBorder: 'border-[#FCE7F3]',
    highlightMark: 'border-b-2 border-[#BE185D] text-[#831843] bg-[#FCE7F3]/75 font-bold px-1 rounded-t-sm',
    triggerUnderline: 'border-b-2 border-dotted border-[#DB2777] text-[#0F172A] font-semibold',
    numBg: 'bg-[#9D174D]/10 text-[#9D174D]',
    focusRing: 'focus:ring-[#9D174D]/20 focus:border-[#9D174D]',
  },
  teal: {
    accentText: 'text-[#0F766E]',
    accentBg: 'bg-[#F0FDFA]',
    accentBorder: 'border-[#99F6E4]',
    accentSolid: 'bg-[#0F766E] text-white border-[#0F766E]',
    accentSoftBg: 'bg-[#F0FDFA]/80',
    accentSoftBorder: 'border-[#CCFBF1]',
    highlightMark: 'border-b-2 border-[#0F766E] text-[#115E59] bg-[#CCFBF1]/70 font-bold px-1 rounded-t-sm',
    triggerUnderline: 'border-b-2 border-dotted border-[#0D9488] text-[#0F172A] font-semibold',
    numBg: 'bg-[#0F766E]/10 text-[#0F766E]',
    focusRing: 'focus:ring-[#0F766E]/20 focus:border-[#0F766E]',
  },
  wine: {
    accentText: 'text-[#881337]',
    accentBg: 'bg-[#FFF1F2]',
    accentBorder: 'border-[#FECDD3]',
    accentSolid: 'bg-[#881337] text-white border-[#881337]',
    accentSoftBg: 'bg-[#FFF1F2]/80',
    accentSoftBorder: 'border-[#FFE4E6]',
    highlightMark: 'border-b-2 border-[#9F1239] text-[#881337] bg-[#FFE4E6]/80 font-bold px-1 rounded-t-sm',
    triggerUnderline: 'border-b-2 border-dotted border-[#BE123C] text-[#0F172A] font-semibold',
    numBg: 'bg-[#881337]/10 text-[#881337]',
    focusRing: 'focus:ring-[#881337]/20 focus:border-[#881337]',
  },
  slate: {
    accentText: 'text-[#334155]',
    accentBg: 'bg-[#F1F5F9]',
    accentBorder: 'border-[#CBD5E1]',
    accentSolid: 'bg-[#1E293B] text-white border-[#1E293B]',
    accentSoftBg: 'bg-[#F1F5F9]/85',
    accentSoftBorder: 'border-[#E2E8F0]',
    highlightMark: 'border-b-2 border-[#334155] text-[#0F172A] bg-[#E2E8F0]/80 font-bold px-1 rounded-t-sm',
    triggerUnderline: 'border-b-2 border-dotted border-[#475569] text-[#0F172A] font-semibold',
    numBg: 'bg-[#334155]/10 text-[#334155]',
    focusRing: 'focus:ring-[#334155]/20 focus:border-[#334155]',
  },
};

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function renderQuestionText(
  text: string,
  blankLabel: string,
  trigger: string,
  theme: ThemeTokens,
  prevSentence: string,
  searchQuery?: string,
): ReactNode {
  // Special case: Substitution Table 3-column row (Col 1 | Col 2 | Col 3)
  if (blankLabel === 'table' && text.includes('|')) {
    const cols = text.split('|').map((c) => c.trim());
    if (cols.length === 3) {
      return (
        <span className="grid grid-cols-1 sm:grid-cols-3 rounded-lg border border-[#D8DCE3] overflow-hidden text-[16.5px] leading-snug bg-white">
          <span className="px-3 py-2 border-b sm:border-b-0 sm:border-r border-[#E2E4E9] bg-[#FAFAF8] text-[#0F172A] font-semibold">
            {highlightText(cols[0], searchQuery)}
          </span>
          <span className={`px-3 py-2 border-b sm:border-b-0 sm:border-r border-[#E2E4E9] font-bold ${theme.accentText} ${theme.accentSoftBg}`}>
            {highlightText(cols[1], searchQuery)}
          </span>
          <span className="px-3 py-2 text-[#1E293B]">{highlightText(cols[2], searchQuery)}</span>
        </span>
      );
    }
  }

  const targetToken = `(${blankLabel}) ____`;
  const blankIdx = blankLabel ? text.indexOf(targetToken) : -1;

  // Highlight trigger only if it appears inside THIS sentence (not solely in prevSentence)
  const cleanTrigger = trigger?.trim() || '';
  const triggerOnlyInPrev =
    cleanTrigger &&
    prevSentence &&
    prevSentence.toLowerCase().includes(cleanTrigger.toLowerCase()) &&
    !text.toLowerCase().includes(cleanTrigger.toLowerCase());

  if (blankIdx === -1 && (!cleanTrigger || triggerOnlyInPrev)) {
    return highlightText(text, searchQuery);
  }

  // Split by the target blank first so trigger highlight never breaks blank
  const parts = blankIdx !== -1 ? [text.slice(0, blankIdx), targetToken, text.slice(blankIdx + targetToken.length)] : [text];

  const highlightTriggerInSegment = (seg: string, keyPrefix: string): ReactNode[] => {
    if (!cleanTrigger || triggerOnlyInPrev) return [highlightText(seg, searchQuery)];
    // Skip overly generic single-letter/punctuation triggers
    if (cleanTrigger.length < 2) return [highlightText(seg, searchQuery)];
    // Special case: Suffixes & Prefixes root word shown right after blank as [word]
    const bracketRe = new RegExp(`(\\[${escapeRegExp(cleanTrigger)}\\])`, 'i');
    const bm = seg.match(bracketRe);
    if (bm && bm.index !== undefined) {
      return [
        highlightText(seg.slice(0, bm.index), searchQuery),
        <span
          key={`${keyPrefix}-root`}
          className="inline-flex flex-col items-center align-top mx-[2px]"
        >
          <span className={`${theme.triggerUnderline} leading-snug`}>{highlightText(bm[1], searchQuery)}</span>
          <span className="font-bn text-[11.5px] italic text-[#475569] leading-tight mt-[1px] select-none">
            মূল শব্দ
          </span>
        </span>,
        highlightText(seg.slice(bm.index + bm[1].length), searchQuery),
      ];
    }

    const re = new RegExp(`(\\b${escapeRegExp(cleanTrigger)}\\b)`, 'i');
    const match = seg.match(re);
    if (!match || match.index === undefined) return [highlightText(seg, searchQuery)];
    const before = seg.slice(0, match.index);
    const matched = match[0];
    const after = seg.slice(match.index + matched.length);
    return [
      highlightText(before, searchQuery),
      <span
        key={`${keyPrefix}-trg`}
        className="inline-flex flex-col items-center align-top mx-[1px]"
      >
        <span className={`${theme.triggerUnderline} leading-snug`}>{highlightText(matched, searchQuery)}</span>
        <span className="font-bn text-[11.5px] italic text-[#475569] leading-tight mt-[1px] select-none">
          সূত্র শব্দ
        </span>
      </span>,
      highlightText(after, searchQuery),
    ];
  };

  if (parts.length === 1) {
    return highlightTriggerInSegment(parts[0], 'p0');
  }

  return (
    <>
      {highlightTriggerInSegment(parts[0], 'pre')}
      <span className={`font-en font-bold ${theme.accentText} bg-[#F1F5F9] border border-[#CBD5E1] px-1.5 py-[1px] rounded mx-[2px]`}>
        ({blankLabel}) ____
      </span>
      {highlightTriggerInSegment(parts[2], 'post')}
    </>
  );
}

function renderAnswerText(
  questionText: string,
  answerText: string,
  blankLabel: string,
  answer: string,
  theme: ThemeTokens,
  searchQuery?: string,
): ReactNode {
  if (!answer) return highlightText(answerText, searchQuery);
  // Punctuation edits look like "the → The" or "said," or '" … " (Mohsin…)' — show clean full punctuated sentence + badge
  if (blankLabel.startsWith('দাগ') || answer.includes('→') || answer.includes('…')) {
    return (
      <span>
        {highlightText(answerText, searchQuery)}
        <span className={`ml-2 inline-block font-en text-[13px] font-bold px-1.5 py-0.5 rounded border ${theme.accentBg} ${theme.accentText} ${theme.accentBorder} align-middle`}>
          {highlightText(answer, searchQuery)}
        </span>
      </span>
    );
  }

  // Prefer locating the exact blank position from questionText so duplicate words
  // (like "in", "of", "and", "to") always highlight the RIGHT occurrence!
  const marker = blankLabel ? `(${blankLabel}) ____` : '';
  const qIdx = marker ? questionText.indexOf(marker) : -1;
  if (qIdx !== -1) {
    const prefixRaw = questionText.slice(0, qIdx);
    const prefixFilledCheck = prefixRaw.replace(/\([a-j]\)\s*____/g, '');
    // Only use exact offset when no earlier unfilled blank changes length significantly
    const hasEarlierBlank = /\([a-j]\)\s*____/.test(prefixRaw);
    if (!hasEarlierBlank && answerText.startsWith(prefixRaw)) {
      const rest = answerText.slice(prefixRaw.length);
      const ansRe = new RegExp(`^(${escapeRegExp(answer)})`, 'i');
      const m = rest.match(ansRe);
      if (m) {
        return (
          <>
            {highlightText(prefixRaw, searchQuery)}
            <span className="inline-flex flex-col items-center align-top mx-[1px]">
              <span className={`${theme.highlightMark} leading-snug`}>{highlightText(m[1], searchQuery)}</span>
              <span className={`font-bn text-[11.5px] italic leading-tight mt-[1px] ${theme.accentText} select-none`}>
                ({blankLabel}) উত্তর
              </span>
            </span>
            {highlightText(rest.slice(m[1].length), searchQuery)}
          </>
        );
      }
    }
    void prefixFilledCheck;
  }

  // Fallback: match word boundary inside answerText, prioritizing after the nearest matching anchor
  if (qIdx !== -1) {
    const beforeWords = questionText
      .slice(0, qIdx)
      .replace(/\([a-j]\)\s*____/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    const prevWord = beforeWords[beforeWords.length - 1];
    if (prevWord) {
      const pairRe = new RegExp(`(${escapeRegExp(prevWord)}\\s+)(${escapeRegExp(answer)})\\b`, 'i');
      const pm = answerText.match(pairRe);
      if (pm && pm.index !== undefined) {
        const start = pm.index + pm[1].length;
        return (
          <>
            {highlightText(answerText.slice(0, start), searchQuery)}
            <span className="inline-flex flex-col items-center align-top mx-[1px]">
              <span className={`${theme.highlightMark} leading-snug`}>{highlightText(pm[2], searchQuery)}</span>
              <span className={`font-bn text-[11.5px] italic leading-tight mt-[1px] ${theme.accentText} select-none`}>
                ({blankLabel}) উত্তর
              </span>
            </span>
            {highlightText(answerText.slice(start + pm[2].length), searchQuery)}
          </>
        );
      }
    }
  }

  const re = new RegExp(`\\b(${escapeRegExp(answer)})\\b`, 'i');
  const m = answerText.match(re);
  if (!m || m.index === undefined) return highlightText(answerText, searchQuery);

  const badgeLabel = blankLabel === 'table' ? 'সঠিক রূপ' : `(${blankLabel}) উত্তর`;
  return (
    <>
      {highlightText(answerText.slice(0, m.index), searchQuery)}
      <span className="inline-flex flex-col items-center align-top mx-[1px]">
        <span className={`${theme.highlightMark} leading-snug`}>{highlightText(m[1], searchQuery)}</span>
        <span className={`font-bn text-[11.5px] italic leading-tight mt-[1px] ${theme.accentText} select-none`}>
          {badgeLabel}
        </span>
      </span>
      {highlightText(answerText.slice(m.index + m[1].length), searchQuery)}
    </>
  );
}

/** Build a clean full reading paragraph for a reconstructed passage */
function buildPassageSentences(passage: BoardPassage) {
  // Deduplicate identical question sentences while preserving order and attaching all blank answers
  const uniqueSentences: {
    questionText: string;
    answerText: string;
    answerBn: string;
    blanks: { label: string; answer: string }[];
  }[] = [];

  for (const line of passage.lines) {
    const existing = uniqueSentences.find((s) => s.questionText === line.questionText);
    if (existing) {
      if (!existing.blanks.some((b) => b.label === line.blankLabel)) {
        existing.blanks.push({ label: line.blankLabel, answer: line.answer });
      }
    } else {
      uniqueSentences.push({
        questionText: line.questionText,
        answerText: line.answerText,
        answerBn: line.answerBn,
        blanks: [{ label: line.blankLabel, answer: line.answer }],
      });
    }
  }
  return uniqueSentences;
}

function renderPassageParagraphSentence(
  questionText: string,
  answerText: string,
  blanks: { label: string; answer: string }[],
  hideAnswers: boolean,
  theme: ThemeTokens,
): ReactNode {
  // Blank-less passages (e.g., Punctuation & Capitalization): show unpunctuated vs punctuated text directly
  if (!/\(([a-j])\)\s*____/.test(questionText)) {
    return hideAnswers ? questionText : answerText;
  }

  // Replace each (x) ____ with either dashed blank or highlighted (x) answer
  const parts: ReactNode[] = [];
  const regex = /\(([a-j])\)\s*____/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let k = 0;
  while ((match = regex.exec(questionText)) !== null) {
    if (match.index > lastIndex) {
      parts.push(questionText.slice(lastIndex, match.index));
    }
    const label = match[1];
    const found = blanks.find((b) => b.label === label);
    if (found && !hideAnswers) {
      parts.push(
        <span key={`b-${k++}`} className={`${theme.highlightMark} mx-[2px]`}>
          <span className="font-en text-[13px] opacity-75 mr-1">({label})</span>
          {found.answer}
        </span>,
      );
    } else {
      parts.push(
        <span
          key={`b-${k++}`}
          className={`font-en font-bold ${theme.accentText} bg-[#F1F5F9] border border-[#CBD5E1] px-1.5 py-[1px] rounded mx-[2px]`}
        >
          ({label}) ____
        </span>,
      );
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < questionText.length) {
    parts.push(questionText.slice(lastIndex));
  }
  return parts;
}

interface GapTopicWorkspaceProps {
  questionNoLabel: string;
  title: string;
  subtitleBn: string;
  answerLabelBn: string;
  theme: TopicThemeKey;
  groups: GapRuleGroup[];
  passages: BoardPassage[];
  counts: { total: number; rules: number; passages: number };
  onBackHome: () => void;
  showWordBox?: boolean;
  onOpenFavorites?: () => void;
  onOpenQuiz?: (topic?: 'verbs' | 'changing' | 'mixed') => void;
}

type WorkspaceMode = 'rules' | 'passages' | 'sheet' | 'alternative';

function matchesGapSearch(group: GapRuleGroup, q: string): GapRuleGroup | null {
  const query = q.trim().toLowerCase();
  if (!query) return group;

  const metaMatch =
    group.code.toLowerCase().includes(query) ||
    group.category.toLowerCase().includes(query) ||
    group.title.toLowerCase().includes(query) ||
    group.formula.toLowerCase().includes(query) ||
    group.summaryBn.toLowerCase().includes(query) ||
    group.whyBn.toLowerCase().includes(query);

  if (metaMatch) return group;

  const filtered = group.examples.filter(
    (ex) =>
      ex.questionText.toLowerCase().includes(query) ||
      ex.answerText.toLowerCase().includes(query) ||
      ex.answer.toLowerCase().includes(query) ||
      ex.trigger.toLowerCase().includes(query) ||
      ex.questionBn.toLowerCase().includes(query) ||
      ex.answerBn.toLowerCase().includes(query) ||
      ex.ref.toLowerCase().includes(query) ||
      ex.explanationBn.toLowerCase().includes(query) ||
      ex.noteBn.toLowerCase().includes(query),
  );

  if (filtered.length === 0) return null;
  return { ...group, count: filtered.length, examples: filtered };
}

export function GapTopicWorkspace({
  questionNoLabel,
  title,
  subtitleBn,
  answerLabelBn,
  theme,
  groups,
  passages,
  counts,
  onBackHome,
  showWordBox = false,
  onOpenFavorites,
  onOpenQuiz,
}: GapTopicWorkspaceProps) {
  const t = THEMES[theme];
  const { count: favoriteCount } = useBookmarks();
  const [mode, setMode] = useState<WorkspaceMode>('rules');
  const [searchQuery, setSearchQuery] = useState('');
  const [passageSearch, setPassageSearch] = useState('');
  const [selectedSetNo, setSelectedSetNo] = useState<number>(passages[0]?.setNo ?? 1);
  const [showAllPassages, setShowAllPassages] = useState(false);

  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [globalHideAnswers, setGlobalHideAnswers] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [hiddenIds, setHiddenIds] = useState<Record<string, boolean>>({});
  const [mobileIndexOpen, setMobileIndexOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [activeRuleId, setActiveRuleId] = useState<string | null>(null);
  const [flashingRuleId, setFlashingRuleId] = useState<string | null>(null);
  const [altFocusCode, setAltFocusCode] = useState<string | null>(null);

  const ruleByCode = useMemo(() => {
    const map: Record<string, GapRuleGroup> = {};
    for (const g of groups) {
      map[g.code] = g;
    }
    return map;
  }, [groups]);

  const visibleGroups = useMemo(
    () =>
      groups
        .map((g) => matchesGapSearch(g, searchQuery))
        .filter((g): g is GapRuleGroup => g !== null),
    [groups, searchQuery],
  );

  const visibleExampleCount = useMemo(
    () => visibleGroups.reduce((acc, g) => acc + g.examples.length, 0),
    [visibleGroups],
  );

  const filteredPassages = useMemo(() => {
    const q = passageSearch.trim().toLowerCase();
    if (!q) return passages;
    return passages.filter(
      (p) =>
        `set ${p.setNo}`.includes(q) ||
        String(p.setNo) === q ||
        p.boardName.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.lines.some(
          (l) =>
            l.answer.toLowerCase().includes(q) ||
            l.ruleCode.toLowerCase().includes(q) ||
            l.questionText.toLowerCase().includes(q) ||
            l.answerBn.toLowerCase().includes(q),
        ),
    );
  }, [passages, passageSearch]);

  const activePassageIndex = useMemo(() => {
    const idx = filteredPassages.findIndex((p) => p.setNo === selectedSetNo);
    return idx >= 0 ? idx : 0;
  }, [filteredPassages, selectedSetNo]);

  const activePassage = filteredPassages[activePassageIndex] ?? null;

  const allCollapsed = useMemo(
    () =>
      visibleGroups.length > 0 && visibleGroups.every((g) => Boolean(collapsedGroups[g.id])),
    [visibleGroups, collapsedGroups],
  );

  const handleToggleCollapse = (id: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleAllCollapse = () => {
    if (allCollapsed) {
      setCollapsedGroups((prev) => {
        const next = { ...prev };
        for (const g of visibleGroups) delete next[g.id];
        return next;
      });
    } else {
      setCollapsedGroups((prev) => {
        const next = { ...prev };
        for (const g of visibleGroups) next[g.id] = true;
        return next;
      });
    }
  };

  const handleToggleGlobalHide = () => {
    setGlobalHideAnswers((prev) => !prev);
    setRevealedIds({});
    setHiddenIds({});
  };

  const handleToggleItemReveal = (id: string) => {
    if (globalHideAnswers) {
      setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    } else {
      setHiddenIds((prev) => ({ ...prev, [id]: !prev[id] }));
    }
  };

  const handleJumpToRule = (ruleIdOrCode: string) => {
    const target = groups.find((g) => g.id === ruleIdOrCode || g.code === ruleIdOrCode);
    if (!target) return;
    setMode('rules');
    setSearchQuery('');
    setCollapsedGroups((prev) => ({ ...prev, [target.id]: false }));
    setMobileIndexOpen(false);
    setActiveRuleId(target.id);
    setFlashingRuleId(target.id);
    window.setTimeout(() => {
      setFlashingRuleId((curr) => (curr === target.id ? null : curr));
    }, 1600);
    setTimeout(() => {
      const el = document.getElementById(`rule-${target.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleOpenAltRules = (ruleCode?: string) => {
    setAltFocusCode(ruleCode || null);
    setMode('alternative');
    if (ruleCode) {
      window.setTimeout(() => {
        const el = document.getElementById(`alt-rule-${ruleCode}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectPassage = (setNo: number) => {
    setSelectedSetNo(setNo);
    setShowAllPassages(false);
    setMobileIndexOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isItemHidden = (id: string) =>
    globalHideAnswers ? !revealedIds[id] : Boolean(hiddenIds[id]);

  const renderExampleCard = (ex: GapExample) => {
    const isHidden = isItemHidden(ex.id);
    const rule = ruleByCode[ex.ruleCode];
    return (
      <article
        key={ex.id}
        className="print-card bg-white border border-[#DFE2E7] rounded-lg overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-2.5 border-b border-[#EEF0F3] bg-[#FAFAF8]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13.5px] min-w-0">
            <span className={`font-en font-bold tabular-nums text-[13px] px-2 py-0.5 rounded ${t.numBg}`}>
              {String(ex.orderInRule).padStart(2, '0')}
            </span>
            <span className="font-en text-[13.5px] text-[#334155] tabular-nums">{ex.ref}</span>
            {!isHidden ? (
              <>
                <span className="text-[#CBD5E1]" aria-hidden="true">
                  ·
                </span>
                <span className={`font-en font-bold ${t.accentText}`}>
                  {ex.blankLabel === 'table' ? `মূল অংশ → ${ex.answer}` : `(${ex.blankLabel}) → ${ex.answer}`}
                </span>
              </>
            ) : null}
          </div>

          <div className="no-print flex items-center gap-1.5">
            <BookmarkButton
              item={{
                id: `gap-ex-${ex.id}`,
                type: 'sentence',
                topic: showWordBox ? 'verbs' : 'other',
                topicTitle: title,
                ruleCode: ex.ruleCode,
                ruleTitle: rule?.title || ex.ruleCode,
                questionText: ex.questionText,
                answerText: ex.answerText,
                ref: ex.ref,
                explanationBn: ex.explanationBn,
                formula: ex.answer,
              }}
            />
            <button
              type="button"
              onClick={() => handleToggleItemReveal(ex.id)}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#475569] hover:text-[#141923] whitespace-nowrap transition-colors cursor-pointer"
            >
              {isHidden ? (
                <>
                  <Eye className="w-4 h-4" />
                  <span>উত্তর দেখুন</span>
                </>
              ) : (
                <>
                  <EyeOff className="w-4 h-4" />
                  <span>লুকান</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Optional previous sentence context (crucial for Connectors) */}
        {ex.prevSentence ? (
          <div className="px-4 sm:px-5 py-2 border-b border-[#EEF0F3] bg-[#F8FAFC] text-[14.5px] text-[#475569]">
            <span className="font-en italic leading-relaxed">{ex.prevSentence}</span>
          </div>
        ) : null}

        {/* Main 2-column content: English | Bangla */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#EEF0F3]">
          <div className="lg:col-span-7 p-4 sm:p-5 space-y-3.5 text-[18.5px] text-[#0F172A]">
            <div className="flex items-start gap-2.5">
              <span className="shrink-0 font-bn font-bold text-[#475569] text-[15px] pt-[4px] w-12">
                প্রশ্ন:
              </span>
              <p className="flex-1 min-w-0 font-en leading-[1.9]">
                {renderQuestionText(ex.questionText, ex.blankLabel, ex.trigger, t, ex.prevSentence, searchQuery)}
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <span className={`shrink-0 font-bn font-bold text-[15px] pt-[4px] w-12 ${t.accentText}`}>
                উত্তর:
              </span>
              {isHidden ? (
                <button
                  type="button"
                  onClick={() => handleToggleItemReveal(ex.id)}
                  className="no-print text-left flex-1 text-[15px] text-[#64748B] border border-dashed border-[#CBD5E1] rounded px-3.5 py-2 hover:border-[#94A3B8] hover:text-[#334155] transition-colors cursor-pointer"
                >
                  উত্তরটি দেখতে এখানে ক্লিক করুন...
                </button>
              ) : (
                <p className="flex-1 min-w-0 font-en text-[#0F172A] leading-[1.9]">
                  {renderAnswerText(ex.questionText, ex.answerText, ex.blankLabel, ex.answer, t, searchQuery)}
                </p>
              )}
            </div>
          </div>

          <div className="print-bangla lg:col-span-5 p-4 sm:p-5 space-y-3.5 text-[16.5px] bg-[#FCFCFA]">
            <div className="flex items-start gap-2">
              <span className="shrink-0 font-bn font-bold text-[#64748B] text-[14.5px] pt-[2px] w-[88px]">
                প্রশ্নের অর্থ:
              </span>
              <p className="flex-1 text-[#1E293B] leading-[1.75]">{highlightText(ex.questionBn, searchQuery)}</p>
            </div>

            <div className="flex items-start gap-2">
              <span className="shrink-0 font-bn font-bold text-[#64748B] text-[14.5px] pt-[2px] w-[88px]">
                উত্তরের অর্থ:
              </span>
              {isHidden ? (
                <span className="no-print text-[14.5px] text-[#94A3B8] italic">
                  (উত্তর লুকানো আছে)
                </span>
              ) : (
                <p className="flex-1 text-[#0F172A] leading-[1.75]">{highlightText(ex.answerBn, searchQuery)}</p>
              )}
            </div>
          </div>
        </div>

        {/* Special / Doubt / Preposition Note */}
        {!isHidden && ex.noteBn ? (
          <div className="px-4 sm:px-5 py-2 border-t border-[#EEF0F3] bg-[#FEFCE8]/80 flex items-start gap-2 text-[14px] text-[#713F12]">
            <Info className="w-4 h-4 shrink-0 mt-[3px]" />
            <span>{highlightText(ex.noteBn, searchQuery)}</span>
          </div>
        ) : null}

        {/* Unique Tailored Explanation */}
        {!isHidden ? (
          <div className={`print-explanation px-4 sm:px-5 py-3 border-t ${t.accentSoftBorder} ${t.accentSoftBg} space-y-1.5`}>
            {showWordBox ? (() => {
              const wm = getRfvAnswerMeaningBn(ex.answer);
              if (!wm.meaningBn) return null;
              return (
                <p className="text-[14.5px] leading-[1.6] text-[#334155]">
                  <span className="font-bold text-[#0F172A]">শূন্যস্থানের শব্দ: </span>
                  <span className={`font-en font-bold ${t.accentText}`}>{wm.base}</span>
                  <span className="mx-1.5 text-[#94A3B8]">→</span>
                  <span className="font-medium text-[#0F172A]">{wm.meaningBn}</span>
                </p>
              );
            })() : null}
            <p className="text-[16px] leading-[1.78] text-[#1E293B]">
              <span className={`font-bold ${t.accentText}`}>ব্যাখ্যা: </span>
              {highlightText(ex.explanationBn, searchQuery)}
            </p>
          </div>
        ) : null}

        {/* Smart Practice Generator (Live AI + Offline Rule Bank) */}
        <PracticeGeneratorPanel
          context={{
            topicTitle: title,
            ruleCode: ex.ruleCode,
            ruleTitle: rule?.title || ex.ruleCode,
            ruleFormula: rule?.formula || '',
            sampleQuestion: ex.questionText,
            sampleAnswer: ex.answerText,
          }}
          fallbackExamples={rule?.examples.map((item) => ({
            questionEn: item.questionText,
            answerEn: item.answerText,
            shortAnswer: item.answer,
            questionBn: item.questionBn,
            answerBn: item.answerBn,
            explanationBn: item.explanationBn,
            ref: item.ref,
          }))}
          accentText={t.accentText}
        />
      </article>
    );
  };

  const renderPassageCard = (passage: BoardPassage) => {
    const sentences = buildPassageSentences(passage);
    const wordBoxEntries = showWordBox
      ? [...buildRfvWordBox(passage.lines)].sort((a, b) => a.base.localeCompare(b.base))
      : [];
    return (
      <article
        key={passage.setNo}
        id={`passage-${passage.setNo}`}
        className="print-card bg-white border border-[#DFE2E7] rounded-xl overflow-hidden"
      >
        {/* Passage Header */}
        <div className="px-5 py-4 border-b border-[#EAEDF1] bg-[#FAFAF8] flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[13.5px]">
              <span className={`font-en font-bold px-2 py-0.5 rounded border ${t.accentBg} ${t.accentText} ${t.accentBorder}`}>
                Set {passage.setNo}
              </span>
              <span className="font-en font-semibold text-[#334155]">{passage.boardName}</span>
              <span className="text-[#CBD5E1]">·</span>
              <span className="text-[#475569] tabular-nums">{passage.blankCount}টি শূন্যস্থান</span>
            </div>
            <h2 className="font-en text-[20px] sm:text-[22px] font-bold text-[#0F172A]">
              {passage.boardName} — Full Passage Analysis
            </h2>
          </div>

          <button
            type="button"
            onClick={handleToggleGlobalHide}
            className={`no-print inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border text-[13.5px] font-medium cursor-pointer transition-colors ${
              globalHideAnswers
                ? 'bg-[#0F172A] text-white border-[#0F172A]'
                : 'bg-white text-[#334155] border-[#D8DCE3] hover:bg-[#F8FAFC]'
            }`}
          >
            {globalHideAnswers ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            <span>{globalHideAnswers ? 'উত্তর দেখান' : 'উত্তর লুকান'}</span>
          </button>
        </div>

        {/* Right Form of Verbs Clue Word Box (Base Verb, Part of Speech & Bangla Meaning) */}
        {showWordBox && wordBoxEntries.length > 0 ? (
          <div className="px-5 py-4 border-b border-[#E2E8F0] bg-[#FAFBF9]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <p className={`text-[14px] font-bold flex items-center gap-1.5 ${t.accentText}`}>
                <BookOpen className="w-4 h-4" />
                <span>বক্সের শব্দগুলো (মূল ক্রিয়া, Parts of Speech ও বাংলা অর্থ)</span>
              </p>
              <span className="text-[12.5px] text-[#64748B]">
                মোট {wordBoxEntries.length}টি শব্দ · বর্ণানুক্রমিকভাবে সাজানো
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {wordBoxEntries.map((entry, idx) => (
                <div
                  key={`${entry.blankLabel}-${entry.base}-${idx}`}
                  className="bg-white border border-[#D8DCE3] rounded-lg px-2.5 py-2 flex flex-col gap-0.5"
                >
                  <div className="flex items-baseline justify-between gap-1">
                    <span className="font-en text-[15.5px] font-bold text-[#0F172A] truncate">
                      {entry.base}
                    </span>
                    {!globalHideAnswers ? (
                      <span className={`font-en text-[11.5px] font-bold shrink-0 ${t.accentText}`}>
                        ({entry.blankLabel})
                      </span>
                    ) : null}
                  </div>
                  <span className="font-en text-[11px] font-medium text-[#64748B] leading-tight">
                    {entry.pos}
                  </span>
                  <span className="text-[13px] text-[#1E293B] leading-snug mt-0.5">
                    {entry.meaningBn}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Quick Answer Strip */}
        <div className="px-5 py-3 border-b border-[#EEF0F3] bg-white flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px]">
          <span className="font-bold text-[#475569] text-[14px]">{answerLabelBn}:</span>
          {passage.lines.map((l) => {
            const hidden = isItemHidden(`p-${l.id}`);
            return (
              <span key={l.id} className="font-en">
                <span className="font-bold text-[#64748B]">({l.blankLabel})</span>{' '}
                {hidden ? (
                  <span className="text-[#94A3B8]">____</span>
                ) : (
                  <span className={`font-bold ${t.accentText}`}>{l.answer}</span>
                )}
              </span>
            );
          })}
        </div>

        {/* Complete Reconstructed Passage Paragraph */}
        <div className={`px-5 py-4 border-b ${t.accentSoftBorder} ${t.accentSoftBg}`}>
          <p className="text-[13.5px] font-bold text-[#475569] mb-2 flex items-center gap-1.5">
            <FileText className={`w-4 h-4 ${t.accentText}`} />
            <span>সম্পূর্ণ প্যাসেজ (একসাথে পড়ার জন্য):</span>
          </p>
          <p className="font-en text-[18.5px] leading-[2.05] text-[#0F172A]">
            {sentences.map((s, idx) => (
              <span key={idx}>
                {renderPassageParagraphSentence(
                  s.questionText,
                  s.answerText,
                  s.blanks,
                  globalHideAnswers,
                  t,
                )}
                {idx < sentences.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
        </div>

        {/* Step-by-Step Line-by-Line Explanations */}
        <div className="p-4 sm:p-5 bg-[#F8F8F6] space-y-3.5">
          <h3 className="text-[15.5px] font-bold text-[#0F172A] flex items-center gap-2">
            <BookOpen className={`w-4 h-4 ${t.accentText}`} />
            <span>ধাপে ধাপে প্রতিটি লাইনের ব্যাখ্যা ({passage.lines.length}টি ধাপ)</span>
          </h3>

          {passage.lines.map((line, idx) => {
            const lineHidden = isItemHidden(`p-${line.id}`);
            const rule = ruleByCode[line.ruleCode];
            return (
              <div
                key={line.id}
                className="print-card bg-white border border-[#DFE2E7] rounded-lg overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b border-[#EEF0F3] bg-[#FAFAF8]">
                  <div className="flex flex-wrap items-center gap-2 text-[13.5px]">
                    <span className={`font-en font-bold px-2 py-0.5 rounded ${t.numBg}`}>
                      ধাপ {String(idx + 1).padStart(2, '0')} · ({line.blankLabel})
                    </span>
                    {!lineHidden ? (
                      <span className={`font-en font-bold text-[15px] ${t.accentText}`}>
                        → {line.answer}
                      </span>
                    ) : null}
                    <span className="text-[#CBD5E1]">·</span>
                    <button
                      type="button"
                      onClick={() => handleJumpToRule(line.ruleCode)}
                      className={`font-en font-semibold underline decoration-dotted hover:decoration-solid cursor-pointer ${t.accentText}`}
                      title="এই নিয়মটিতে সরাসরি যান"
                    >
                      {line.ruleCode}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleItemReveal(`p-${line.id}`)}
                    className="no-print inline-flex items-center gap-1 text-[13px] font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
                  >
                    {lineHidden ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>{lineHidden ? 'দেখুন' : 'লুকান'}</span>
                  </button>
                </div>

                {line.prevSentence ? (
                  <div className="px-4 py-1.5 border-b border-[#EEF0F3] bg-[#F8FAFC] text-[14px] text-[#475569] font-en italic">
                    {line.prevSentence}
                  </div>
                ) : null}

                <div className="p-4 space-y-2.5">
                  <p className="font-en text-[18px] leading-[1.9] text-[#0F172A]">
                    {lineHidden
                      ? renderQuestionText(line.questionText, line.blankLabel, line.trigger, t, line.prevSentence)
                      : renderAnswerText(line.questionText, line.answerText, line.blankLabel, line.answer, t)}
                  </p>
                  <p className="print-bangla text-[16px] leading-[1.72] text-[#334155]">
                    <span className="font-bold text-[#64748B] text-[14.5px] mr-1.5">বাংলা অর্থ:</span>
                    {lineHidden ? line.questionBn : line.answerBn}
                  </p>

                  {!lineHidden && line.noteBn ? (
                    <div className="print-explanation rounded-md border border-[#FDE68A] bg-[#FEFCE8]/85 px-3 py-2 flex items-start gap-2 text-[14px] text-[#713F12]">
                      <Info className="w-4 h-4 shrink-0 mt-[3px]" />
                      <span>{line.noteBn}</span>
                    </div>
                  ) : null}

                  {!lineHidden ? (
                    <div className={`print-explanation rounded-md border ${t.accentSoftBorder} ${t.accentSoftBg} px-3.5 py-2.5 space-y-1.5`}>
                      {rule ? (
                        <div className={`flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b ${t.accentSoftBorder}`}>
                          <div className="text-[13.5px] leading-snug min-w-0">
                            <span className={`font-en font-bold mr-1.5 ${t.accentText}`}>
                              {rule.code}
                            </span>
                            <span className="font-bold text-[#0F172A]">{rule.title}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleJumpToRule(rule.code)}
                            className={`no-print shrink-0 text-[12.5px] font-semibold underline decoration-dotted hover:decoration-solid cursor-pointer ${t.accentText}`}
                          >
                            নিয়মে যান
                          </button>
                        </div>
                      ) : null}
                      {rule?.formula && !showWordBox ? (
                        <p className="font-en text-[14px] font-semibold text-[#334155]">
                          {rule.formula}
                        </p>
                      ) : null}
                      {showWordBox ? (() => {
                        const wm = getRfvAnswerMeaningBn(line.answer);
                        if (!wm.meaningBn) return null;
                        return (
                          <p className="text-[14px] leading-[1.55] text-[#334155]">
                            <span className="font-bold text-[#0F172A]">শূন্যস্থানের শব্দ: </span>
                            <span className={`font-en font-bold ${t.accentText}`}>{wm.base}</span>
                            <span className="mx-1.5 text-[#94A3B8]">→</span>
                            <span className="font-medium text-[#0F172A]">{wm.meaningBn}</span>
                          </p>
                        );
                      })() : null}
                      <p className="text-[15.5px] leading-[1.75] text-[#1E293B]">
                        <span className={`font-bold ${t.accentText}`}>কেন হলো: </span>
                        {line.explanationBn}
                      </p>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen bg-[#F6F6F2] text-[#141923]">
      {/* Print-only Title */}
      {mode !== 'sheet' && mode !== 'alternative' ? (
        <div className="hidden print-only border-b border-[#0F172A] pb-3 mb-5">
          <h1 className="text-[18pt] font-bold">
            {questionNoLabel} — {title}
          </h1>
          <p className="text-[10.5pt] text-[#334155]">
            {counts.total}টি শূন্যস্থান · {counts.rules}টি নিয়ম · {counts.passages}টি বোর্ড প্যাসেজ
          </p>
        </div>
      ) : null}

      {/* Slim Compact Sticky Header */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2E4E9]">
        <div className="max-w-[1420px] mx-auto px-4 sm:px-6 h-13 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#334155] hover:text-[#0F172A] whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>হোম</span>
            </button>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              |
            </span>
            <span className={`hidden sm:inline font-bold text-[13.5px] ${t.accentText}`}>
              {questionNoLabel}
            </span>
            <span className="font-en font-bold text-[17.5px] sm:text-[18px] text-[#0F172A] truncate">
              {title}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Compact 2-mode switch (only when reconstructed passages exist) */}
            {passages.length > 0 ? (
              <div className="inline-flex items-center rounded-md border border-[#D8DCE3] bg-[#F8FAFC] p-0.5">
                <button
                  type="button"
                  onClick={() => setMode('rules')}
                  className={`px-2.5 py-1 rounded text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    mode === 'rules' ? t.accentSolid : 'text-[#334155] hover:text-[#0F172A]'
                  }`}
                >
                  নিয়মভিত্তিক ({counts.rules})
                </button>
                <button
                  type="button"
                  onClick={() => setMode('passages')}
                  className={`px-2.5 py-1 rounded text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    mode === 'passages' ? t.accentSolid : 'text-[#334155] hover:text-[#0F172A]'
                  }`}
                >
                  প্যাসেজ ({counts.passages})
                </button>
              </div>
            ) : null}

            {onOpenQuiz ? (
              <button
                type="button"
                onClick={() => onOpenQuiz(showWordBox ? 'verbs' : 'mixed')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#0F766E]/40 bg-[#F0FDFA] text-[13px] font-semibold text-[#0F766E] hover:bg-[#CCFBF1] whitespace-nowrap transition-colors cursor-pointer"
                title="কুইজ প্র্যাকটিস শুরু করুন"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">কুইজ মোড</span>
              </button>
            ) : null}

            {onOpenFavorites ? (
              <button
                type="button"
                onClick={onOpenFavorites}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#D8DCE3] bg-white text-[13px] font-medium text-[#334155] hover:text-[#0F172A] hover:bg-[#F8FAFC] whitespace-nowrap transition-colors cursor-pointer"
                title="পছন্দের তালিকা দেখুন"
              >
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className="hidden md:inline">পছন্দ</span>
                {favoriteCount > 0 ? (
                  <span className="px-1.5 py-0.2 bg-amber-100 text-amber-800 text-[11px] font-bold rounded-full">
                    {favoriteCount}
                  </span>
                ) : null}
              </button>
            ) : null}

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setStatsOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#D8DCE3] bg-white text-[13px] font-medium text-[#334155] hover:text-[#0F172A] hover:bg-[#F8FAFC] whitespace-nowrap transition-colors cursor-pointer"
              title="বোর্ড, সাল ও নিয়ম বিশ্লেষণ চার্ট দেখুন"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">বোর্ড ও সাল চার্ট</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode((prev) => (prev === 'sheet' ? 'rules' : 'sheet'));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[13px] font-semibold border whitespace-nowrap cursor-pointer transition-colors ${
                mode === 'sheet'
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                  : 'bg-white text-[#1E3A8A] border-[#1E3A8A]/35 hover:bg-[#EFF6FF]'
              }`}
              title="এক নজরে সব Rules ও PDF প্রিন্ট দেখুন"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="font-en">Rules</span>
            </button>

            <button
              type="button"
              onClick={() =>
                mode === 'alternative' ? setMode('rules') : handleOpenAltRules()
              }
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[13px] font-semibold border whitespace-nowrap cursor-pointer transition-colors ${
                mode === 'alternative'
                  ? 'bg-[#9A3412] text-white border-[#9A3412]'
                  : 'bg-white text-[#9A3412] border-[#9A3412]/35 hover:bg-[#FFF7ED]'
              }`}
              title="সূত্রভিত্তিক Alternative Rules, সব উদাহরণ ও অনুশীলন দেখুন"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span className="font-en sm:hidden">Alt Rules</span>
              <span className="font-en hidden sm:inline">Alternative Rules</span>
            </button>

            <SettingsButton />
            <PrintTemplateButton
              variant="icon"
              title="টেম্পলেট বেছে নিয়ে প্রিন্ট বা PDF সেভ করুন"
            />
          </div>
        </div>

        {/* Dedicated Horizontal Scrollable Rule Strip */}
        {mode !== 'sheet' && mode !== 'alternative' ? (
          <div className="border-t border-[#EEF0F3] bg-[#FAFAF8]">
            <div className="max-w-[1420px] mx-auto px-3 sm:px-6 py-2 flex items-center gap-1.5 overflow-x-auto">
              {groups.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => handleJumpToRule(g.id)}
                  title={g.title}
                  className="px-2.5 py-1 rounded-md text-[13px] font-semibold border border-[#E2E4E9] bg-white text-[#334155] hover:border-[#94A3B8] hover:text-[#0F172A] whitespace-nowrap shrink-0 cursor-pointer transition-colors inline-flex items-center gap-1.5"
                >
                  <span className={`font-en font-bold ${t.accentText}`}>{g.code}</span>
                  <span className="hidden md:inline max-w-[145px] truncate font-normal text-[#475569]">
                    {g.title}
                  </span>
                  <span className="font-en text-[12px] text-[#64748B] tabular-nums">{g.count}</span>
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      {/* Main Content */}
      <main className="print-layout-full max-w-[1420px] mx-auto px-4 sm:px-6 py-5">
        {mode === 'sheet' ? (
          <TopicRulesBook
            questionNoLabel={questionNoLabel}
            title={title}
            groups={groups}
            totalExamples={counts.total}
            onJumpToRule={handleJumpToRule}
            onOpenAlternativeRules={() => handleOpenAltRules()}
            showRfvQuickSheetToggle={showWordBox}
          />
        ) : mode === 'alternative' ? (
          <TopicAlternativeRulesPanel
            questionNoLabel={questionNoLabel}
            title={title}
            groups={groups}
            accentText={t.accentText}
            initialRuleCode={altFocusCode}
            onJumpToRule={handleJumpToRule}
            onOpenRulesBook={() => {
              setMode('sheet');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : mode === 'rules' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Dedicated Scrollable Left Rule Sidebar */}
            <aside className="no-print hidden lg:block lg:col-span-3 sticky top-[6.8rem] max-h-[calc(100vh-7.8rem)] overflow-y-auto rule-scroll bg-white border border-[#DFE2E7] rounded-xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-[13.5px] pb-2 border-b border-[#EEF0F3]">
                <span className={`font-bold ${t.accentText}`}>নিয়ম সূচি</span>
                <span className="text-[#475569] tabular-nums">
                  {visibleGroups.length} · {visibleExampleCount}টি
                </span>
              </div>

              {visibleGroups.length === 0 ? (
                <p className="text-[14px] text-[#64748B] py-2">কোনো নিয়ম পাওয়া যায়নি।</p>
              ) : (
                <ul className="space-y-1">
                  {visibleGroups.map((g) => {
                    const isActive = activeRuleId === g.id;
                    return (
                      <li key={g.id} className={isActive ? 'rule-nav-active' : ''}>
                        <button
                          type="button"
                          onClick={() => handleJumpToRule(g.id)}
                          className={`w-full text-left px-2.5 py-2 rounded-lg text-[14px] flex items-start justify-between gap-2 cursor-pointer ${
                            isActive
                              ? 'text-[#0F172A] dark:text-slate-100'
                              : 'text-[#1E293B] hover:bg-[#F4F5F7] dark:hover:bg-slate-800/70'
                          }`}
                        >
                          <span className="min-w-0 leading-snug">
                            <span className={`font-en font-bold mr-1.5 ${t.accentText}`}>{g.code}</span>
                            <span className="line-clamp-2">{g.title}</span>
                          </span>
                          <span
                            className={`font-en text-[12px] font-bold tabular-nums shrink-0 mt-[1px] px-2 py-0.5 rounded-full border transition-colors ${
                              isActive
                                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] dark:bg-blue-500 dark:border-blue-400'
                                : 'bg-[#F1F5F9] text-[#334155] border-[#E2E8F0] dark:bg-slate-700/70 dark:text-slate-200 dark:border-slate-600'
                            }`}
                          >
                            {g.count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </aside>

            {/* Right Column: Rules */}
            <div className="lg:col-span-9 space-y-4 print-layout-full">
              <div className="no-print bg-white border border-[#DFE2E7] rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h1 className={`font-en text-[23px] sm:text-[26px] font-bold ${t.accentText}`}>
                      {title}
                    </h1>
                    <p className="text-[15px] text-[#475569]">{subtitleBn}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[14px] font-semibold text-[#334155] tabular-nums">
                      {counts.passages > 0
                        ? `${visibleGroups.length}টি নিয়ম · ${visibleExampleCount}টি শূন্যস্থান · ${counts.passages}টি প্যাসেজ`
                        : `${visibleGroups.length}টি নিয়ম · ${visibleExampleCount}টি বাক্য`}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('sheet');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#1E3A8A]/30 bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1E3A8A] text-[13px] font-semibold transition-colors cursor-pointer"
                      title={`${title} এর সব Rules এক নজরে দেখুন ও প্রিন্ট করুন`}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span className="font-en">Rules ({counts.rules})</span>
                      <span>ও প্রিন্ট</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenAltRules()}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#9A3412]/35 bg-[#FFF7ED] hover:bg-[#FFEDD5] text-[#9A3412] text-[13px] font-semibold transition-colors cursor-pointer"
                      title={`${title} এর সূত্রভিত্তিক Alternative Rules দেখুন`}
                    >
                      <ArrowLeftRight className="w-3.5 h-3.5" />
                      <span className="font-en">Alternative Rules</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-2.5 border-t border-[#EEF0F3]">
                  <div className="relative flex-1 min-w-0">
                    <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="বাক্য, উত্তর, বাংলা অর্থ, বোর্ড বা নিয়ম খুঁজুন..."
                      className={`w-full h-10 pl-9 pr-9 rounded-lg border border-[#D8DCE3] bg-[#FCFCFA] text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 ${t.focusRing}`}
                    />
                    {searchQuery ? (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="খোঁজা মুছুন"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleToggleGlobalHide}
                      className={`inline-flex items-center gap-1.5 h-10 px-3 rounded-lg border text-[13.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        globalHideAnswers
                          ? 'bg-[#0F172A] text-white border-[#0F172A]'
                          : 'bg-white text-[#334155] border-[#D8DCE3] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      {globalHideAnswers ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      <span>{globalHideAnswers ? 'উত্তর দেখান' : 'উত্তর লুকান'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleToggleAllCollapse}
                      className="inline-flex items-center gap-1.5 h-10 px-3 rounded-lg border border-[#D8DCE3] bg-white text-[13.5px] font-medium text-[#334155] hover:bg-[#F8FAFC] whitespace-nowrap transition-colors cursor-pointer"
                    >
                      {allCollapsed ? (
                        <>
                          <ChevronsUpDown className="w-4 h-4" />
                          <span>সব খুলুন</span>
                        </>
                      ) : (
                        <>
                          <ChevronsDownUp className="w-4 h-4" />
                          <span>সব গুটিয়ে নিন</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setMobileIndexOpen(true)}
                      className="lg:hidden inline-flex items-center gap-1.5 h-10 px-3 rounded-lg border border-[#D8DCE3] bg-white text-[13.5px] font-medium text-[#334155] hover:bg-[#F8FAFC] whitespace-nowrap cursor-pointer"
                    >
                      <List className="w-4 h-4" />
                      <span>নিয়ম সূচি</span>
                    </button>
                  </div>
                </div>
              </div>

              {visibleGroups.length === 0 ? (
                <div className="bg-white border border-[#DFE2E7] rounded-xl p-10 text-center space-y-2">
                  <p className="text-[18px] font-bold text-[#0F172A]">
                    "{searchQuery}" দিয়ে কোনো উদাহরণ বা নিয়ম পাওয়া যায়নি
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="mt-2 inline-flex items-center px-4 py-2 rounded-md border border-[#D8DCE3] text-[14.5px] font-medium text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
                  >
                    সব উদাহরণ দেখান
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {visibleGroups.map((group) => {
                    const collapsed = Boolean(collapsedGroups[group.id]);
                    return (
                      <section
                        key={group.id}
                        id={`rule-${group.id}`}
                        className={`scroll-mt-28 bg-white border border-[#DFE2E7] rounded-xl overflow-hidden transition-colors ${
                          flashingRuleId === group.id ? 'rule-target-flash' : ''
                        }`}
                      >
                        <div className="print-group-header px-5 py-5 border-b border-[#EAEDF1]">
                          <div className="flex items-start justify-between gap-4">
                            <div className="space-y-2 min-w-0">
                              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] font-medium">
                                <span
                                  className={`font-en font-bold tabular-nums px-2 py-0.5 rounded border ${t.accentBg} ${t.accentText} ${t.accentBorder}`}
                                >
                                  {group.code}
                                </span>
                                <span className="font-semibold text-[#334155]">{group.category}</span>
                                <span className="text-[#CBD5E1]" aria-hidden="true">
                                  ·
                                </span>
                                <span className="tabular-nums text-[#334155] font-semibold">
                                  {group.count}টি উদাহরণ
                                </span>
                              </div>
                              <h2 className="text-[21px] sm:text-[23px] font-bold text-[#0F172A] leading-snug">
                                {group.title}
                              </h2>
                            </div>

                            <div className="no-print shrink-0 flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleOpenAltRules(group.code)}
                                className="hidden sm:inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#9A3412] bg-[#FFF7ED] hover:bg-[#FFEDD5] px-2.5 py-1.5 rounded-md border border-[#FED7AA] transition-colors cursor-pointer whitespace-nowrap"
                                title={`${group.code} এর Alternative Rule ও দ্রুত রিভিশন দেখুন`}
                              >
                                <ArrowLeftRight className="w-3.5 h-3.5" />
                                <span className="font-en">Alt Rule</span>
                              </button>
                              <BookmarkButton
                                item={{
                                  id: `gap-rule-${group.id}`,
                                  type: 'rule',
                                  topic: showWordBox ? 'verbs' : 'other',
                                  topicTitle: title,
                                  ruleCode: group.code,
                                  ruleTitle: group.title,
                                  formula: group.formula,
                                  summaryBn: group.summaryBn,
                                }}
                                showLabel
                              />
                              <button
                                type="button"
                                onClick={() => handleToggleCollapse(group.id)}
                                className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#475569] hover:text-[#0F172A] px-3 py-1.5 rounded-md border border-[#E2E4E9] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                              >
                                <span>{collapsed ? 'খুলুন' : 'গুটিয়ে নিন'}</span>
                                {collapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                              </button>
                            </div>
                          </div>

                          <div className={`mt-3.5 rounded-lg border px-4 py-2.5 ${t.accentSoftBg} ${t.accentSoftBorder}`}>
                            <p className="font-en text-[16.5px] sm:text-[17px] font-semibold text-[#0F172A] break-words">
                              {group.formula}
                            </p>
                          </div>

                          <div className="mt-3.5 grid grid-cols-1 md:grid-cols-2 gap-4 text-[15.5px] leading-relaxed">
                            <div className="space-y-0.5">
                              <span className="text-[13px] font-bold text-[#64748B]">নিয়মটি কী বলে:</span>
                              <p className="text-[#1E293B]">{group.summaryBn}</p>
                            </div>
                            <div className="space-y-0.5">
                              <span className="text-[13px] font-bold text-[#64748B]">
                                কেন এটি ব্যবহৃত হয়:
                              </span>
                              <p className="text-[#1E293B]">{group.whyBn}</p>
                            </div>
                          </div>

                          <div className="mt-3 pt-3 border-t border-[#F1F5F9] flex items-start gap-2 text-[14.5px] text-[#92400E]">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-[4px] text-[#B45309]" />
                            <p>
                              <span className="font-bold">সতর্কতা / ট্র্যাপ: </span>
                              {group.trapBn}
                            </p>
                          </div>
                        </div>

                        {!collapsed ? (
                          <div className="p-4 sm:p-5 bg-[#F8F8F6] space-y-4">
                            {group.examples.map(renderExampleCard)}
                          </div>
                        ) : null}
                      </section>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* ================= PASSAGE VIEW ================= */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Dedicated Scrollable Board Set Sidebar */}
            <aside className="no-print hidden lg:flex lg:flex-col lg:col-span-3 sticky top-[6.8rem] max-h-[calc(100vh-7.8rem)] bg-white border border-[#DFE2E7] rounded-xl overflow-hidden">
              <div className="p-3.5 border-b border-[#EEF0F3] space-y-2.5">
                <div className="flex items-center justify-between text-[13.5px]">
                  <span className={`font-bold ${t.accentText}`}>বোর্ড প্যাসেজ সূচি</span>
                  <span className="text-[#475569] tabular-nums">{filteredPassages.length}টি</span>
                </div>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#94A3B8] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={passageSearch}
                    onChange={(e) => setPassageSearch(e.target.value)}
                    placeholder="বোর্ড, Set বা উত্তর..."
                    className={`w-full h-9 pl-8 pr-7 rounded-md border border-[#D8DCE3] bg-[#FCFCFA] text-[14px] text-[#0F172A] focus:outline-none focus:ring-2 ${t.focusRing}`}
                  />
                  {passageSearch ? (
                    <button
                      type="button"
                      onClick={() => setPassageSearch('')}
                      aria-label="খোঁজা মুছুন"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="overflow-y-auto rule-scroll p-2 space-y-1">
                {filteredPassages.length === 0 ? (
                  <p className="text-[14px] text-[#64748B] p-2">কোনো প্যাসেজ পাওয়া যায়নি।</p>
                ) : (
                  filteredPassages.map((p) => {
                    const isSelected = !showAllPassages && activePassage?.setNo === p.setNo;
                    return (
                      <button
                        key={p.setNo}
                        type="button"
                        onClick={() => handleSelectPassage(p.setNo)}
                        className={`w-full text-left px-2.5 py-2 rounded-md text-[13.5px] transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                          isSelected
                            ? `${t.accentBg} ${t.accentText} font-semibold border ${t.accentBorder}`
                            : 'text-[#1E293B] hover:bg-[#F4F5F7] border border-transparent'
                        }`}
                      >
                        <span className="min-w-0 leading-snug">
                          <span className="font-en font-bold mr-1">Set {p.setNo}.</span>
                          <span className="font-en line-clamp-1">{p.boardName}</span>
                        </span>
                        <span className="font-en text-[12px] opacity-75 tabular-nums shrink-0 mt-[2px]">
                          {p.blankCount}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            {/* Right Column: Passage Toolbar + Active Passage (or All) */}
            <div className="lg:col-span-9 space-y-4 print-layout-full">
              <div className="no-print bg-white border border-[#DFE2E7] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className={`font-en text-[22px] sm:text-[24px] font-bold ${t.accentText}`}>
                    {title} — Board Passages
                  </h1>
                  <p className="text-[14.5px] text-[#475569]">
                    প্রতিটি বোর্ড প্যাসেজ সম্পূর্ণ রূপে ও লাইন-বাই-লাইন ব্যাখ্যাসহ সাজানো। যেকোনো Rule কোডে ক্লিক করলে সরাসরি সেই নিয়মে চলে যাবে।
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMobileIndexOpen(true)}
                    className="lg:hidden inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#D8DCE3] bg-white text-[13.5px] font-medium text-[#334155] cursor-pointer"
                  >
                    <List className="w-4 h-4" />
                    <span>প্যাসেজ তালিকা</span>
                  </button>

                  {!showAllPassages && filteredPassages.length > 1 ? (
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        disabled={activePassageIndex <= 0}
                        onClick={() => handleSelectPassage(filteredPassages[activePassageIndex - 1].setNo)}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D8DCE3] bg-white text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        aria-label="আগের প্যাসেজ"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="font-en text-[13.5px] font-semibold text-[#334155] px-2 tabular-nums">
                        {activePassageIndex + 1} / {filteredPassages.length}
                      </span>
                      <button
                        type="button"
                        disabled={activePassageIndex >= filteredPassages.length - 1}
                        onClick={() => handleSelectPassage(filteredPassages[activePassageIndex + 1].setNo)}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D8DCE3] bg-white text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        aria-label="পরের প্যাসেজ"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => setShowAllPassages((v) => !v)}
                    className={`h-9 px-3 rounded-lg border text-[13.5px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      showAllPassages
                        ? t.accentSolid
                        : 'bg-white text-[#334155] border-[#D8DCE3] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {showAllPassages ? 'একটি প্যাসেজ দেখুন' : 'সবগুলো একসাথে'}
                  </button>
                </div>
              </div>

              {filteredPassages.length === 0 ? (
                <div className="bg-white border border-[#DFE2E7] rounded-xl p-10 text-center">
                  <p className="text-[18px] font-bold text-[#0F172A]">কোনো প্যাসেজ পাওয়া যায়নি</p>
                  <button
                    type="button"
                    onClick={() => setPassageSearch('')}
                    className="mt-3 px-4 py-2 rounded-md border border-[#D8DCE3] text-[14.5px] font-medium cursor-pointer"
                  >
                    সব প্যাসেজ দেখান
                  </button>
                </div>
              ) : showAllPassages ? (
                <div className="space-y-6">{filteredPassages.map(renderPassageCard)}</div>
              ) : activePassage ? (
                renderPassageCard(activePassage)
              ) : null}
            </div>
          </div>
        )}
      </main>

      {/* Mobile Drawer */}
      {mobileIndexOpen ? (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <button
            type="button"
            aria-label="বন্ধ করুন"
            className="flex-1 bg-black/40"
            onClick={() => setMobileIndexOpen(false)}
          />
          <div className="w-[310px] max-w-[86vw] bg-white h-full shadow-xl flex flex-col">
            <div className="px-4 py-3 border-b border-[#E2E4E9] flex items-center justify-between">
              <span className={`font-bold text-[15.5px] ${t.accentText}`}>
                {mode === 'rules' ? `নিয়ম সূচি (${visibleGroups.length})` : `প্যাসেজ সূচি (${filteredPassages.length})`}
              </span>
              <button
                type="button"
                onClick={() => setMobileIndexOpen(false)}
                className="p-1 text-[#475569] hover:text-[#0F172A] cursor-pointer"
                aria-label="বন্ধ করুন"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {mode === 'rules'
                ? visibleGroups.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => handleJumpToRule(g.id)}
                      className="w-full text-left px-2.5 py-2 rounded-md text-[14px] text-[#1E293B] hover:bg-[#F4F5F7] flex items-start justify-between gap-2 cursor-pointer"
                    >
                      <span className="min-w-0 leading-snug">
                        <span className={`font-en font-bold mr-1.5 ${t.accentText}`}>{g.code}</span>
                        {g.title}
                      </span>
                      <span className="font-en text-[12.5px] text-[#64748B] tabular-nums shrink-0">
                        {g.count}
                      </span>
                    </button>
                  ))
                : filteredPassages.map((p) => (
                    <button
                      key={p.setNo}
                      type="button"
                      onClick={() => handleSelectPassage(p.setNo)}
                      className={`w-full text-left px-2.5 py-2 rounded-md text-[13.5px] flex items-start justify-between gap-2 cursor-pointer ${
                        activePassage?.setNo === p.setNo
                          ? `${t.accentBg} ${t.accentText} font-semibold`
                          : 'text-[#1E293B] hover:bg-[#F4F5F7]'
                      }`}
                    >
                      <span className="font-en min-w-0 leading-snug">
                        <strong>Set {p.setNo}.</strong> {p.boardName}
                      </span>
                      <span className="font-en text-[12px] opacity-75 tabular-nums shrink-0">
                        {p.blankCount}
                      </span>
                    </button>
                  ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* Minimal Footer */}
      <footer className="no-print border-t border-[#E2E4E9] bg-white mt-10">
        <div className="max-w-[1420px] mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13.5px] text-[#64748B]">
          <span>
            {questionNoLabel} · {title} · মোট {counts.total}টি {counts.passages > 0 ? 'শূন্যস্থান' : 'বাক্য'} · {counts.rules}টি নিয়ম
            {counts.passages > 0 ? ` · ${counts.passages}টি প্যাসেজ` : ''}
          </span>
          <PrintTemplateButton
            variant="text"
            label="এই অংশটি প্রিন্ট / PDF করুন"
          />
        </div>
      </footer>
      <BoardStatsModal
        isOpen={statsOpen}
        onClose={() => setStatsOpen(false)}
        title={title}
        questionNoLabel={questionNoLabel}
        groups={groups}
        onJumpToRule={handleJumpToRule}
      />
      <ScrollEdgeButton />
    </div>
  );
}
