import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowUpRight,
  BookOpen,
  FileCode2,
  Printer,
} from 'lucide-react';
import { RULE_GROUPS, type SentenceTarget } from '../data/grammarData';
import {
  CHANGING_RULE_BOOK_SECTIONS,
  OTHER_GLANCE_ROWS,
  SENTENCE_DEFINITIONS,
  STRUCTURAL_GLANCE_ROWS,
  type GlanceLink,
  type RuleBookItem,
} from '../data/changingRulesData';
import {
  DIFFICULTY_META,
  FREQUENCY_META,
  RuleCopyButton,
  RulesFilterBar,
  RulesPdfButton,
  classifyDifficulty,
  classifyFrequency,
  type RuleDifficulty,
  type RuleFrequency,
} from './RuleBookControls';
import { highlightText } from '../utils/highlightText';

const RULE_COUNT_BY_ID = new Map<string, number>(
  RULE_GROUPS.map((g) => [g.id, g.count]),
);

function getLinkedExampleCount(item: RuleBookItem): number {
  if (!item.linkedRules || item.linkedRules.length === 0) return 0;
  return item.linkedRules.reduce((sum, lk) => sum + (RULE_COUNT_BY_ID.get(lk.ruleId) || 0), 0);
}

function buildRuleCopyText(item: RuleBookItem): string {
  const lines: string[] = [];
  const heading = item.titleUnderline ? `${item.titleUnderline}` : `Rule ${item.badge}`;
  lines.push(heading);
  if (item.structureLine) {
    lines.push(`Structure: ${item.structureLine}`);
  }
  lines.push(`ব্যাখ্যা: ${item.bodyBn}`);
  if (item.extraNoteBn) {
    lines.push(`নোট: ${item.extraNoteBn}`);
  }
  if (item.examples && item.examples[0]?.items?.length) {
    const exText = item.examples[0].items.map((ex) => `${ex.label}: ${ex.text}`).join(' | ');
    lines.push(`Example: ${exText}`);
  }
  return lines.join('\n');
}

export type RulesScope = 'all' | SentenceTarget | 'raw_html';

interface PdfOverviewPanelProps {
  initialCategory?: SentenceTarget | 'all';
  onJumpToRule: (ruleId: string, targetType?: SentenceTarget) => void;
  onOpenAlternativeRules?: () => void;
}

const RAW_HTML_PATH =
  '/assets/aistudio/Rules_of_Changing_Structural_Sentences__1__6728ad30.html';

const SCOPE_TABS: Array<{ id: RulesScope; label: string; subLabel?: string }> = [
  { id: 'all', label: 'All Rules', subLabel: 'এক নজরে সব' },
  { id: 'simple', label: 'Simple' },
  { id: 'complex', label: 'Complex' },
  { id: 'compound', label: 'Compound' },
  { id: 'negative', label: 'Negative' },
  { id: 'affirmative', label: 'Affirmative' },
  { id: 'interrogative', label: 'Interrogative' },
  { id: 'assertive', label: 'Assertive' },
  { id: 'exclamatory', label: 'Exclamatory' },
  { id: 'degree', label: 'Degree' },
  { id: 'raw_html', label: 'মূল HTML (১৫ পৃষ্ঠা)' },
];

const SCOPE_TITLES: Record<Exclude<RulesScope, 'raw_html'>, string> = {
  all: 'Simple · Complex · Compound এবং সকল Changing Sentences নিয়মাবলি',
  simple: 'Simple Sentence রূপান্তরের নিয়ম ও এক নজরে ছক',
  complex: 'Complex Sentence রূপান্তরের নিয়ম ও এক নজরে ছক',
  compound: 'Compound Sentence রূপান্তরের নিয়ম ও এক নজরে ছক',
  negative: 'Affirmative → Negative রূপান্তরের নিয়ম ও এক নজরে ছক',
  affirmative: 'Negative → Affirmative রূপান্তরের নিয়ম ও এক নজরে ছক',
  interrogative: 'Assertive → Interrogative রূপান্তরের নিয়ম ও এক নজরে ছক',
  assertive: 'Interrogative / Exclamatory → Assertive রূপান্তরের নিয়ম',
  exclamatory: 'Assertive ⇄ Exclamatory রূপান্তরের নিয়ম ও এক নজরে ছক',
  degree: 'Degree Change (Positive · Comparative · Superlative) নিয়ম ও ছক',
};

const OTHER_CATEGORY_KEYS = new Set<SentenceTarget>([
  'negative',
  'affirmative',
  'interrogative',
  'assertive',
  'exclamatory',
  'degree',
]);

function isOtherCategory(
  scope: RulesScope,
): scope is 'negative' | 'affirmative' | 'interrogative' | 'assertive' | 'exclamatory' | 'degree' {
  return OTHER_CATEGORY_KEYS.has(scope as SentenceTarget);
}

function RuleBadgeMark({ item }: { item: RuleBookItem }) {
  if (item.variant === 'num') {
    return (
      <span className="rules-mk-solid shrink-0 min-w-[26px] h-[24px] px-1.5 rounded-[3px] bg-[#0F172A] text-white font-en text-[13px] font-bold inline-flex items-center justify-center tabular-nums">
        {item.badge}
      </span>
    );
  }
  return (
    <span className="shrink-0 min-w-[26px] h-[24px] px-1.5 rounded-[3px] border border-[#0F172A]/70 bg-white text-[#0F172A] font-en text-[12.5px] font-bold inline-flex items-center justify-center">
      {item.badge}
    </span>
  );
}

function LinkChips({
  links,
  onJumpToRule,
  compact = false,
}: {
  links: GlanceLink[];
  onJumpToRule: (ruleId: string, targetType?: SentenceTarget) => void;
  compact?: boolean;
}) {
  if (!links.length) return null;
  return (
    <div className={`no-print flex flex-wrap items-center gap-1.5 ${compact ? 'mt-1.5' : 'mt-2'}`}>
      {links.map((lk) => (
        <button
          key={`${lk.targetType}-${lk.ruleId}`}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onJumpToRule(lk.ruleId, lk.targetType);
          }}
          className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded border border-[#1E3A8A]/25 bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1E3A8A] font-en text-[12px] font-bold transition-colors cursor-pointer"
          title={`${lk.code} (${lk.targetType}) নিয়ম ও উদাহরণে সরাসরি যান`}
        >
          <span>{lk.code}</span>
          <ArrowUpRight className="w-3 h-3" />
        </button>
      ))}
    </div>
  );
}

function RuleBookEntry({
  item,
  onJumpToRule,
  searchQuery,
}: {
  item: RuleBookItem;
  onJumpToRule: (ruleId: string, targetType?: SentenceTarget) => void;
  searchQuery?: string;
}) {
  const linkedCount = getLinkedExampleCount(item);
  const diff = classifyDifficulty(item.structureLine, item.bodyBn, item.extraNoteBn);
  const freq = classifyFrequency(linkedCount);
  const diffMeta = DIFFICULTY_META[diff];
  const freqMeta = FREQUENCY_META[freq];

  return (
    <div className="rules-book-card flex items-start gap-3 py-2.5 px-3 rounded-lg border border-[#EAEDF1] bg-white">
      <div className="pt-0.5">
        <RuleBadgeMark item={item} />
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0 flex-1 text-[15.5px] text-[#141923] leading-[1.7] text-justify">
            {item.titleUnderline ? (
              <span className="font-en font-bold underline decoration-1 underline-offset-4 mr-1.5 text-[#0F172A]">
                {highlightText(item.titleUnderline, searchQuery)}:
              </span>
            ) : null}
            <span>{highlightText(item.bodyBn, searchQuery)}</span>
          </div>

          <div className="no-print flex items-center gap-1.5 shrink-0">
            <span className={`px-1.5 py-0.5 rounded border text-[11px] font-semibold ${diffMeta.badgeClass}`}>
              {diffMeta.label}
            </span>
            {linkedCount > 0 ? (
              <span
                className={`px-1.5 py-0.5 rounded border text-[11px] font-semibold tabular-nums ${freqMeta.badgeClass}`}
                title={`এই নিয়মে মোট ${linkedCount}টি বোর্ড উদাহরণ আছে`}
              >
                {freqMeta.label} ({linkedCount})
              </span>
            ) : null}
            <RuleCopyButton text={buildRuleCopyText(item)} />
          </div>
        </div>

        {item.structureLine ? (
          <div className="px-3 py-1.5 rounded border border-[#D8DCE3] bg-[#FAFAF8] text-[14.5px] text-[#0F172A]">
            <span className="font-en font-bold text-[#1E3A8A] mr-1.5">Structure:</span>
            <span>{highlightText(item.structureLine, searchQuery)}</span>
          </div>
        ) : null}

        {item.extraNoteBn ? (
          <div className="flex items-start gap-2 text-[14.5px] text-[#334155] bg-[#FFFBEB]/70 border border-[#FDE68A] rounded px-3 py-1.5">
            <span className="font-bold text-[#92400E] shrink-0">★</span>
            <span>{highlightText(item.extraNoteBn, searchQuery)}</span>
          </div>
        ) : null}

        {item.examples && item.examples.length > 0 ? (
          <div className="space-y-1.5">
            {item.examples.map((pair, pIdx) => (
              <div
                key={pIdx}
                className="rules-ex-grid rounded border border-[#E2E4E9] bg-[#F4F5F7] px-3 py-2 grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-1 text-[14.5px]"
              >
                {pair.items.map((ex, eIdx) => (
                  <div key={eIdx} className="leading-snug text-[#0F172A]">
                    <span className="font-en font-bold mr-1.5 text-[#1E3A8A]">
                      {ex.label}:
                    </span>
                    <span className="font-en">{highlightText(ex.text, searchQuery)}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : null}

        {item.linkedRules && item.linkedRules.length > 0 ? (
          <div className="no-print flex flex-wrap items-center gap-2 pt-0.5">
            <span className="text-[12.5px] font-semibold text-[#64748B]">
              অভ্যাস ও বোর্ড উদাহরণে যান:
            </span>
            <LinkChips links={item.linkedRules} onJumpToRule={onJumpToRule} compact />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function OtherGlanceTable({
  category,
  title,
  onJumpToRule,
}: {
  category: 'negative' | 'affirmative' | 'interrogative' | 'assertive' | 'exclamatory' | 'degree';
  title: string;
  onJumpToRule: (ruleId: string, targetType?: SentenceTarget) => void;
}) {
  const rows = OTHER_GLANCE_ROWS[category] || [];
  if (rows.length === 0) return null;

  return (
    <div className="space-y-2.5">
      <h3 className="text-[17.5px] font-bold text-[#0F172A] flex items-center gap-2">
        <span>{title}</span>
        <span className="no-print text-[12.5px] font-normal text-[#64748B]">
          (যেকোনো সারিতে ক্লিক করলে সরাসরি সেই নিয়মে চলে যাবে)
        </span>
      </h3>
      <div className="overflow-x-auto border border-[#CBD5E1] rounded-lg">
        <table className="w-full text-left border-collapse text-[15px]">
          <thead>
            <tr className="bg-[#F8F9FA] border-b border-[#CBD5E1] text-[#0F172A]">
              <th className="py-2.5 px-3.5 font-bold border-r border-[#E2E4E9]">
                প্রশ্নের ধরন / সংকেত
              </th>
              <th className="py-2.5 px-3.5 font-bold border-r border-[#E2E4E9]">
                রূপান্তরিত কাঠামো
              </th>
              <th className="py-2.5 px-3.5 font-bold border-r border-[#E2E4E9]">
                ভাব / শর্ত
              </th>
              <th className="no-print py-2.5 px-3.5 font-bold whitespace-nowrap">
                সরাসরি নিয়ম
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E4E9]">
            {rows.map((row, idx) => (
              <tr
                key={idx}
                onClick={() => {
                  const first = row.links[0];
                  if (first) onJumpToRule(first.ruleId, first.targetType);
                }}
                className="hover:bg-[#EFF6FF]/60 transition-colors cursor-pointer"
              >
                <td className="py-2.5 px-3.5 font-en text-[#0F172A] border-r border-[#E2E4E9]">
                  {row.fromLabel}
                </td>
                <td className="py-2.5 px-3.5 font-en font-semibold text-[#1E3A8A] border-r border-[#E2E4E9]">
                  {row.toLabel}
                </td>
                <td className="py-2.5 px-3.5 text-[#334155] border-r border-[#E2E4E9]">
                  {row.noteBn}
                </td>
                <td className="no-print py-2.5 px-3.5">
                  <LinkChips links={row.links} onJumpToRule={onJumpToRule} compact />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function PdfOverviewPanel({
  initialCategory = 'all',
  onJumpToRule,
  onOpenAlternativeRules,
}: PdfOverviewPanelProps) {
  const [selectedScope, setSelectedScope] = useState<RulesScope>(initialCategory);
  const [filterText, setFilterText] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<RuleDifficulty>('all');
  const [frequencyFilter, setFrequencyFilter] = useState<RuleFrequency>('all');
  const rawHtmlIframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    setSelectedScope(initialCategory);
  }, [initialCategory]);

  const handlePrintExactHtml = () => {
    const win = rawHtmlIframeRef.current?.contentWindow;
    if (win) {
      win.focus();
      win.print();
    }
  };

  const handlePrintCurrentView = () => {
    if (selectedScope === 'raw_html') {
      handlePrintExactHtml();
    } else {
      window.print();
    }
  };

  const showStructuralOverview =
    selectedScope === 'all' ||
    selectedScope === 'simple' ||
    selectedScope === 'complex' ||
    selectedScope === 'compound';

  const scopedSections = useMemo(() => {
    if (selectedScope === 'raw_html') return [];
    if (selectedScope === 'all') return CHANGING_RULE_BOOK_SECTIONS;
    return CHANGING_RULE_BOOK_SECTIONS.filter((sec) =>
      sec.targetCategories.includes(selectedScope),
    );
  }, [selectedScope]);

  const matchesRuleItem = (item: RuleBookItem) => {
    const linkedCount = getLinkedExampleCount(item);
    if (difficultyFilter !== 'all') {
      const diff = classifyDifficulty(item.structureLine, item.bodyBn, item.extraNoteBn);
      if (diff !== difficultyFilter) return false;
    }
    if (frequencyFilter !== 'all') {
      const freq = classifyFrequency(linkedCount);
      if (freq !== frequencyFilter) return false;
    }
    const q = filterText.trim().toLowerCase();
    if (!q) return true;
    const diffLabel = DIFFICULTY_META[classifyDifficulty(item.structureLine, item.bodyBn, item.extraNoteBn)].label;
    const freqLabel = FREQUENCY_META[classifyFrequency(linkedCount)].label;
    const haystack = [
      item.badge,
      item.titleUnderline || '',
      item.bodyBn,
      item.structureLine || '',
      item.extraNoteBn || '',
      diffLabel,
      freqLabel,
      ...(item.examples?.flatMap((p) => p.items.map((ex) => `${ex.label} ${ex.text}`)) || []),
    ]
      .join(' ')
      .toLowerCase();
    return q.split(/\s+/).every((term) => haystack.includes(term));
  };

  const totalRuleCount = useMemo(
    () =>
      scopedSections.reduce(
        (sum, sec) =>
          sum +
          (sec.items?.length || 0) +
          (sec.subgroups?.reduce((s2, sg) => s2 + sg.items.length, 0) || 0),
        0,
      ),
    [scopedSections],
  );

  const visibleSections = useMemo(
    () =>
      scopedSections
        .map((sec) => {
          const items = (sec.items || []).filter(matchesRuleItem);
          const subgroups = (sec.subgroups || [])
            .map((sg) => ({ ...sg, items: sg.items.filter(matchesRuleItem) }))
            .filter((sg) => sg.items.length > 0);
          return { ...sec, items, subgroups };
        })
        .filter((sec) => sec.items.length > 0 || sec.subgroups.length > 0),
    [scopedSections, filterText, difficultyFilter, frequencyFilter],
  );

  const matchedRuleCount = useMemo(
    () =>
      visibleSections.reduce(
        (sum, sec) =>
          sum +
          (sec.items?.length || 0) +
          (sec.subgroups?.reduce((s2, sg) => s2 + sg.items.length, 0) || 0),
        0,
      ),
    [visibleSections],
  );

  return (
    <div className="space-y-5">
      {/* Top Interactive Controls & Direct Print Bar */}
      <div className="no-print bg-white border border-[#DFE2E7] rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#1E3A8A]">
              <BookOpen className="w-4 h-4" />
              <span>Changing Sentences — Rules Book &amp; এক নজরে রূপান্তর ছক</span>
            </div>
            <h2 className="font-en text-[22px] sm:text-[24px] font-bold text-[#0F172A] mt-0.5">
              Rules of Changing Structural Sentences
            </h2>
            <p className="text-[14.5px] text-[#475569] mt-0.5">
              নিচের ছক বা নিয়মের যেকোনো স্ট্রাকচারে ক্লিক করলে সরাসরি সেই অধ্যায়ের নির্দিষ্ট নিয়ম ও বোর্ড উদাহরণে পৌঁছে যাবে।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onOpenAlternativeRules ? (
              <button
                type="button"
                onClick={onOpenAlternativeRules}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#9A3412]/35 bg-[#FFF7ED] hover:bg-[#FFEDD5] text-[#9A3412] text-[13.5px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                title="দিকভিত্তিক Alternative Rules, সংগ্রহীত উদাহরণ ও অনুশীলন দেখুন"
              >
                <ArrowLeftRight className="w-4 h-4" />
                <span className="font-en">Alternative Rules</span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={handlePrintExactHtml}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-[13.5px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="আপলোড করা হুবহু ১৫ পৃষ্ঠার HTML ফাইলটি প্রিন্ট বা PDF সেভ করুন"
            >
              <FileCode2 className="w-4 h-4" />
              <span>হুবহু HTML (১৫ পৃষ্ঠা) প্রিন্ট / PDF</span>
            </button>

            <RulesPdfButton
              onClick={handlePrintCurrentView}
              label={selectedScope === 'raw_html' ? 'A4 HTML PDF' : 'A4 PDF ডাউনলোড'}
            />

            <button
              type="button"
              onClick={handlePrintCurrentView}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1E3A8A] bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1E3A8A] text-[13.5px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="বর্তমান ফিল্টার করা Rules শীটটি প্রিন্ট বা PDF সেভ করুন"
            >
              <Printer className="w-4 h-4" />
              <span>
                {selectedScope === 'raw_html'
                  ? 'এই HTML প্রিন্ট / PDF'
                  : 'এই Rules প্রিন্ট / PDF'}
              </span>
            </button>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#EEF0F3]">
          {SCOPE_TABS.map((tab) => {
            const isActive = selectedScope === tab.id;
            const isRaw = tab.id === 'raw_html';
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedScope(tab.id)}
                className={`px-3 py-1.5 rounded-md text-[13.5px] font-semibold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  isActive
                    ? isRaw
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                    : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9] hover:border-[#CBD5E1] hover:bg-white'
                }`}
              >
                <span className={isRaw ? '' : 'font-en'}>{tab.label}</span>
                {tab.subLabel ? (
                  <span
                    className={`text-[11.5px] ${
                      isActive ? 'text-white/85' : 'text-[#64748B]'
                    }`}
                  >
                    ({tab.subLabel})
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {selectedScope !== 'raw_html' ? (
          <RulesFilterBar
            filterText={filterText}
            onFilterTextChange={setFilterText}
            difficulty={difficultyFilter}
            onDifficultyChange={setDifficultyFilter}
            frequency={frequencyFilter}
            onFrequencyChange={setFrequencyFilter}
            matchedCount={matchedRuleCount}
            totalCount={totalRuleCount}
          />
        ) : null}
      </div>

      {/* Always-mounted exact HTML iframe for instant 1-click printing & optional full viewing */}
      <div
        className={
          selectedScope === 'raw_html'
            ? 'no-print bg-white border border-[#DFE2E7] rounded-xl overflow-hidden shadow-sm'
            : 'fixed -left-[9999px] top-0 w-[210mm] h-[297mm] opacity-0 pointer-events-none'
        }
        aria-hidden={selectedScope !== 'raw_html'}
      >
        {selectedScope === 'raw_html' ? (
          <div className="px-4 py-2.5 bg-[#FAFAF8] border-b border-[#E2E4E9] flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
            <span className="font-semibold text-[#0F172A]">
              মূল HTML ডকুমেন্ট — Rules of Changing Structural Sentences (পৃষ্ঠা ১–১৫, A4 বর্ডারযুক্ত)
            </span>
            <button
              type="button"
              onClick={handlePrintExactHtml}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0F172A] text-white text-[12.5px] font-bold hover:bg-[#1E293B] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>সরাসরি প্রিন্ট / PDF</span>
            </button>
          </div>
        ) : null}
        <iframe
          ref={rawHtmlIframeRef}
          title="Rules of Changing Structural Sentences (Original HTML)"
          src={RAW_HTML_PATH}
          className={
            selectedScope === 'raw_html'
              ? 'w-full h-[82vh] min-h-[640px] border-0 bg-white'
              : 'w-full h-full border-0'
          }
        />
      </div>

      {/* Interactive Rule Book & At-A-Glance Workspace */}
      {selectedScope !== 'raw_html' ? (
        <div className="rules-book-print bg-white border border-[#CBD5E1] rounded-xl p-5 sm:p-7 space-y-6 shadow-sm">
          {/* Classic Black Header Banner matching the uploaded HTML */}
          <div className="rules-book-banner rounded-md bg-[#0F172A] text-white py-2.5 px-4 text-center space-y-0.5">
            <h1 className="font-en text-[20px] sm:text-[23px] font-bold tracking-wide">
              Rules of Changing Structural Sentences
            </h1>
            <p className="text-[13.5px] text-white/85">
              {SCOPE_TITLES[selectedScope]}
            </p>
          </div>

          {/* Structural Definitions + 15-Row "এক নজরে" Table */}
          {showStructuralOverview ? (
            <div className="space-y-5">
              {selectedScope === 'all' ? (
                <div className="space-y-2.5">
                  {SENTENCE_DEFINITIONS.map((defItem) => (
                    <RuleBookEntry
                      key={defItem.badge}
                      item={defItem}
                      onJumpToRule={onJumpToRule}
                    />
                  ))}
                </div>
              ) : null}

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[18px] font-bold text-[#0F172A]">
                    এক নজরে — Simple · Complex · Compound রূপান্তর ছক
                  </h2>
                  <span className="no-print text-[13px] font-medium text-[#1E3A8A]">
                    যেকোনো স্ট্রাকচারে ক্লিক করে সরাসরি নিয়ম ও উদাহরণে যান
                  </span>
                </div>

                <div className="overflow-x-auto border border-[#0F172A]/40 rounded-lg">
                  <table className="w-full text-left border-collapse text-[14.5px]">
                    <thead>
                      <tr className="bg-[#F4F5F7] border-b border-[#0F172A]/35 text-[#0F172A]">
                        <th
                          className={`min-w-[185px] print:min-w-0 py-2.5 px-3 font-en font-bold border-r border-[#CBD5E1] ${
                            selectedScope === 'simple'
                              ? 'bg-[#CCFBF1]/70 text-[#0F766E]'
                              : 'text-[#0F766E]'
                          }`}
                        >
                          Simple
                        </th>
                        <th
                          className={`min-w-[185px] print:min-w-0 py-2.5 px-3 font-en font-bold border-r border-[#CBD5E1] ${
                            selectedScope === 'complex'
                              ? 'bg-[#DBEAFE]/70 text-[#1E3A8A]'
                              : 'text-[#1E3A8A]'
                          }`}
                        >
                          Complex
                        </th>
                        <th
                          className={`min-w-[185px] print:min-w-0 py-2.5 px-3 font-en font-bold border-r border-[#CBD5E1] ${
                            selectedScope === 'compound'
                              ? 'bg-[#FFEDD5]/70 text-[#9A3412]'
                              : 'text-[#9A3412]'
                          }`}
                        >
                          Compound
                        </th>
                        <th className="py-2.5 px-3 font-bold text-[#334155] whitespace-nowrap">
                          ভাব ও অর্থ
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D8DCE3]">
                      {STRUCTURAL_GLANCE_ROWS.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[#FAFAF8] transition-colors align-top">
                          {/* Simple Cell */}
                          <td
                            onClick={() => {
                              const first = row.simpleLinks[0];
                              if (first) onJumpToRule(first.ruleId, first.targetType);
                            }}
                            className={`py-2.5 px-3 border-r border-[#E2E4E9] transition-colors ${
                              row.simpleLinks.length > 0
                                ? 'cursor-pointer hover:bg-[#F0FDFA]/80'
                                : ''
                            } ${selectedScope === 'simple' ? 'bg-[#F0FDFA]/40' : ''}`}
                            title={
                              row.simpleLinks.length > 0
                                ? 'Simple নিয়মে সরাসরি যেতে ক্লিক করুন'
                                : undefined
                            }
                          >
                            <div className="font-en font-medium text-[#0F172A] leading-snug">
                              {row.simple}
                            </div>
                            <LinkChips
                              links={row.simpleLinks}
                              onJumpToRule={onJumpToRule}
                              compact
                            />
                          </td>

                          {/* Complex Cell */}
                          <td
                            onClick={() => {
                              const first = row.complexLinks[0];
                              if (first) onJumpToRule(first.ruleId, first.targetType);
                            }}
                            className={`py-2.5 px-3 border-r border-[#E2E4E9] transition-colors ${
                              row.complexLinks.length > 0
                                ? 'cursor-pointer hover:bg-[#EFF6FF]/80'
                                : ''
                            } ${selectedScope === 'complex' ? 'bg-[#EFF6FF]/40' : ''}`}
                            title={
                              row.complexLinks.length > 0
                                ? 'Complex নিয়মে সরাসরি যেতে ক্লিক করুন'
                                : undefined
                            }
                          >
                            <div className="font-en font-medium text-[#0F172A] leading-snug">
                              {row.complex}
                            </div>
                            <LinkChips
                              links={row.complexLinks}
                              onJumpToRule={onJumpToRule}
                              compact
                            />
                          </td>

                          {/* Compound Cell */}
                          <td
                            onClick={() => {
                              const first = row.compoundLinks[0];
                              if (first) onJumpToRule(first.ruleId, first.targetType);
                            }}
                            className={`py-2.5 px-3 border-r border-[#E2E4E9] transition-colors ${
                              row.compoundLinks.length > 0
                                ? 'cursor-pointer hover:bg-[#FFF7ED]/80'
                                : ''
                            } ${selectedScope === 'compound' ? 'bg-[#FFF7ED]/40' : ''}`}
                            title={
                              row.compoundLinks.length > 0
                                ? 'Compound নিয়মে সরাসরি যেতে ক্লিক করুন'
                                : undefined
                            }
                          >
                            <div className="font-en font-medium text-[#0F172A] leading-snug">
                              {row.compound}
                            </div>
                            <LinkChips
                              links={row.compoundLinks}
                              onJumpToRule={onJumpToRule}
                              compact
                            />
                          </td>

                          {/* Note Column */}
                          <td className="py-2.5 px-3 text-[#334155] whitespace-nowrap">
                            {row.noteBn}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : null}

          {/* Non-structural Category Quick Glance Table at Top when Filtered */}
          {isOtherCategory(selectedScope) ? (
            <OtherGlanceTable
              category={selectedScope}
              title={`এক নজরে — ${SCOPE_TABS.find((t) => t.id === selectedScope)?.label ?? ''} রূপান্তর ছক`}
              onJumpToRule={onJumpToRule}
            />
          ) : null}

          {/* Detailed Rule-Book Sections */}
          <div className="space-y-7 pt-2">
            {visibleSections.map((section) => {
              const sectionItems = section.items ?? [];
              const sectionSubgroups = section.subgroups ?? [];

              return (
                <section key={section.id} id={section.id} className="space-y-3.5">
                  {/* Double-ruled centered H2 divider matching the uploaded HTML */}
                  <div className="flex items-center gap-3 pt-1 print-group-header">
                    <div className="flex-1 border-t border-b border-[#0F172A]/50 h-[3px]" />
                    <h2 className="font-en text-[17.5px] sm:text-[19px] font-bold px-3.5 py-0.5 rounded border border-[#0F172A]/70 bg-white text-[#0F172A] text-center">
                      {section.heading}
                    </h2>
                    <div className="flex-1 border-t border-b border-[#0F172A]/50 h-[3px]" />
                  </div>

                  {section.subNoteBn ? (
                    <p className="text-[14.5px] text-[#334155] bg-[#F8FAFC] border border-[#E2E4E9] rounded-md px-3.5 py-2">
                      {section.subNoteBn}
                    </p>
                  ) : null}

                  {/* In "All Rules" mode, embed quick glance tables for sections 7-11 too */}
                  {selectedScope === 'all' && section.id === 'sec-affirmative-to-negative' ? (
                    <OtherGlanceTable
                      category="negative"
                      title="এক নজরে — Affirmative → Negative"
                      onJumpToRule={onJumpToRule}
                    />
                  ) : null}
                  {selectedScope === 'all' && section.id === 'sec-negative-to-affirmative' ? (
                    <OtherGlanceTable
                      category="affirmative"
                      title="এক নজরে — Negative → Affirmative"
                      onJumpToRule={onJumpToRule}
                    />
                  ) : null}
                  {selectedScope === 'all' && section.id === 'sec-interrogative-assertive' ? (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      <OtherGlanceTable
                        category="interrogative"
                        title="এক নজরে — Assertive → Interrogative"
                        onJumpToRule={onJumpToRule}
                      />
                      <OtherGlanceTable
                        category="assertive"
                        title="এক নজরে — Interrogative → Assertive"
                        onJumpToRule={onJumpToRule}
                      />
                    </div>
                  ) : null}
                  {selectedScope === 'all' && section.id === 'sec-exclamatory' ? (
                    <OtherGlanceTable
                      category="exclamatory"
                      title="এক নজরে — Assertive ⇄ Exclamatory"
                      onJumpToRule={onJumpToRule}
                    />
                  ) : null}
                  {selectedScope === 'all' && section.id === 'sec-degree-change' ? (
                    <OtherGlanceTable
                      category="degree"
                      title="এক নজরে — Degree Change"
                      onJumpToRule={onJumpToRule}
                    />
                  ) : null}

                  {sectionItems.length > 0 ? (
                    <div className="space-y-2.5">
                      {sectionItems.map((item, idx) => (
                        <RuleBookEntry
                          key={`${section.id}-${idx}`}
                          item={item}
                          onJumpToRule={onJumpToRule}
                          searchQuery={filterText}
                        />
                      ))}
                    </div>
                  ) : null}

                  {sectionSubgroups.length > 0 ? (
                    <div className="space-y-4">
                      {sectionSubgroups.map((sg, sgIdx) => (
                        <div key={sgIdx} className="space-y-2.5">
                          {sg.subHeading ? (
                            <h3 className="text-[16px] font-bold text-[#1E3A8A] border-l-4 border-[#1E3A8A] pl-2.5">
                              {sg.subHeading}
                            </h3>
                          ) : null}
                          <div className="space-y-2.5">
                            {sg.items.map((item, itemIdx) => (
                              <RuleBookEntry
                                key={`${section.id}-${sgIdx}-${itemIdx}`}
                                item={item}
                                onJumpToRule={onJumpToRule}
                                searchQuery={filterText}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </section>
              );
            })}
            {visibleSections.length === 0 ? (
              <div className="no-print text-center py-8 px-4 rounded-lg border border-dashed border-[#CBD5E1] text-[#64748B]">
                এই ফিল্টারে কোনো নিয়ম পাওয়া যায়নি। অন্য কঠিনতা, ফ্রিকোয়েন্সি বা শব্দ দিয়ে চেষ্টা করুন।
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
