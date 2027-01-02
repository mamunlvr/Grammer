import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type { GapRuleGroup } from '../data/prepositionData';
import { PracticeGeneratorPanel } from './PracticeGeneratorPanel';
import { PrintTemplateButton } from './PrintControls';
import {
  DIFFICULTY_META,
  FREQUENCY_META,
  RuleCopyButton,
  classifyDifficulty,
  classifyFrequency,
} from './RuleBookControls';
import { highlightText } from '../utils/highlightText';

interface TopicAlternativeRulesPanelProps {
  questionNoLabel: string;
  title: string;
  groups: GapRuleGroup[];
  accentText?: string;
  initialRuleCode?: string | null;
  onJumpToRule: (idOrCode: string) => void;
  onOpenRulesBook: () => void;
}

function padIndex(idx: number): string {
  return String(idx + 1).padStart(2, '0');
}

function buildCopyText(group: GapRuleGroup): string {
  const lines: string[] = [`${group.code} — ${group.title}`];
  if (group.formula) lines.push(`Structure: ${group.formula}`);
  lines.push(`নিয়ম: ${group.summaryBn}`);
  if (group.whyBn && group.whyBn !== group.summaryBn) lines.push(`কারণ: ${group.whyBn}`);
  if (group.trapBn) lines.push(`সাবধান: ${group.trapBn}`);
  const sample = group.examples[0];
  if (sample) lines.push(`Example: ${sample.questionText} → ${sample.answerText}`);
  return lines.join('\n');
}

function TopicAltRuleCard({
  group,
  serialNo,
  topicTitle,
  accentText,
  searchQuery,
  defaultExpanded,
  onJumpToRule,
}: {
  group: GapRuleGroup;
  serialNo: string;
  topicTitle: string;
  accentText: string;
  searchQuery: string;
  defaultExpanded: boolean;
  onJumpToRule: (idOrCode: string) => void;
}) {
  const [examplesOpen, setExamplesOpen] = useState(defaultExpanded);
  const [practiceOpen, setPracticeOpen] = useState(false);

  const formulaParts = useMemo(
    () =>
      group.formula
        .split(/\s*(?:\n|·)\s*/)
        .map((s) => s.trim())
        .filter(Boolean),
    [group.formula],
  );

  const diffMeta = DIFFICULTY_META[classifyDifficulty(group.formula, group.summaryBn, group.trapBn)];
  const freqMeta = FREQUENCY_META[classifyFrequency(group.examples.length)];
  const sampleEx = group.examples[0];

  return (
    <article
      id={`alt-rule-${group.code}`}
      className="print-card scroll-mt-28 bg-white border border-[#DFE2E7] rounded-xl p-4 sm:p-5 space-y-3"
    >
      {/* Header Row: Serial + Title + Direct Jump Link */}
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-baseline gap-2.5">
            <span className={`font-en text-[18px] font-bold tabular-nums shrink-0 ${accentText}`}>
              {serialNo}.
            </span>
            <h3 className="text-[17.5px] sm:text-[18.5px] font-bold text-[#0F172A] leading-snug">
              {highlightText(group.title, searchQuery)}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#64748B] pl-7">
            <span className="font-en font-semibold text-[#334155]">{group.code}</span>
            {group.category ? (
              <>
                <span aria-hidden="true">·</span>
                <span>{group.category}</span>
              </>
            ) : null}
            <span aria-hidden="true">·</span>
            <span className="tabular-nums font-medium">{group.examples.length}টি উদাহরণ সংযুক্ত</span>
          </div>
        </div>

        <div className="no-print flex flex-wrap items-center gap-1.5 shrink-0">
          <span className={`px-1.5 py-0.5 rounded border text-[11px] font-semibold ${diffMeta.badgeClass}`}>
            {diffMeta.label}
          </span>
          <span
            className={`px-1.5 py-0.5 rounded border text-[11px] font-semibold tabular-nums ${freqMeta.badgeClass}`}
            title={`মোট ${group.examples.length}টি উদাহরণ`}
          >
            {freqMeta.label} ({group.examples.length})
          </span>
          <RuleCopyButton text={buildCopyText(group)} />
          <button
            type="button"
            onClick={() => onJumpToRule(group.id)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#D8DCE3] bg-[#FAFAF8] hover:bg-[#EFF6FF] hover:border-[#1E3A8A]/35 text-[#1E3A8A] font-en text-[12.5px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title={`${group.code} মূল নিয়ম ও সম্পূর্ণ উদাহরণে যান`}
          >
            <span>{group.code}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Warm Highlighted Formula Box (Synced directly from group.formula) */}
      <div className="rounded-lg border border-[#FDE68A] dark:border-[#92400E]/50 bg-[#FFFBEB]/75 px-3.5 py-2.5 space-y-1">
        {formulaParts.length > 0 ? (
          formulaParts.map((line, idx) => (
            <p
              key={idx}
              className="font-en text-[15.5px] sm:text-[16px] font-semibold text-[#0F172A] leading-relaxed"
            >
              {highlightText(line, searchQuery)}
            </p>
          ))
        ) : (
          <p className="font-en text-[15.5px] font-semibold text-[#0F172A] leading-relaxed">
            {highlightText(group.formula, searchQuery)}
          </p>
        )}
      </div>

      {/* Clear Bengali Guidance (Synced directly from group.summaryBn & whyBn) */}
      <div className="space-y-1 text-[14.5px] text-[#334155] leading-[1.68]">
        <p>
          <strong className="text-[#0F172A]">মূল নিয়ম: </strong>
          {highlightText(group.summaryBn, searchQuery)}
        </p>
        {group.whyBn && group.whyBn !== group.summaryBn ? (
          <p className="print-explanation text-[#475569]">
            <strong className="text-[#0F172A]">কেন ব্যবহৃত হয়: </strong>
            {highlightText(group.whyBn, searchQuery)}
          </p>
        ) : null}
      </div>

      {/* Trap Warning */}
      {group.trapBn ? (
        <div className="print-explanation flex items-start gap-2 text-[13.5px] text-[#92400E] bg-[#FFF7ED]/80 border border-[#FED7AA] rounded-lg px-3 py-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-[2px] text-[#B45309]" />
          <p className="leading-snug">
            <strong>সাবধান / ট্র্যাপ: </strong>
            {highlightText(group.trapBn, searchQuery)}
          </p>
        </div>
      ) : null}

      {/* Print-safe 1-line Quick Sample (visible on screen & print) */}
      {sampleEx ? (
        <div className="rounded-lg border border-[#E2E4E9] bg-[#F4F5F7] px-3 py-2 text-[13.5px] grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
          <div className="leading-snug text-[#0F172A]">
            <span className="font-en font-bold text-[#1E3A8A] mr-1.5">Q:</span>
            <span className="font-en">{highlightText(sampleEx.questionText, searchQuery)}</span>
          </div>
          <div className="leading-snug text-[#0F172A]">
            <span className="font-en font-bold text-[#047857] mr-1.5">Ans:</span>
            <span className="font-en">{highlightText(sampleEx.answerText, searchQuery)}</span>
            {sampleEx.ref ? (
              <span className="ml-1.5 font-en text-[12px] text-[#64748B]">({sampleEx.ref})</span>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Action Buttons Row */}
      <div className="no-print pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-[#EEF0F3]">
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {group.examples.length > 0 ? (
            <button
              type="button"
              onClick={() => setExamplesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                examplesOpen
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-[#FAFAF8] text-[#1E293B] border-[#D8DCE3] hover:bg-white'
              }`}
            >
              <span>উদাহরণ দেখুন ({group.examples.length})</span>
              {examplesOpen ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          ) : null}

          {!practiceOpen ? (
            <button
              type="button"
              onClick={() => setPracticeOpen(true)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#1E3A8A]/30 bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${accentText}`}
              title="এই নিয়ম অনুযায়ী নতুন উদাহরণ ও উত্তর তৈরি করুন"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>অনুশীলন</span>
            </button>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => onJumpToRule(group.id)}
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#1E3A8A] hover:underline pt-1 cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>মূল নিয়মে যান ({group.code})</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Inline Live Examples Drawer (Exact same examples as main rule card) */}
      {examplesOpen && group.examples.length > 0 ? (
        <div className="no-print rounded-lg border border-[#E2E4E9] bg-[#FAFAF8] p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[#E2E4E9]">
            <span className="text-[13.5px] font-bold text-[#0F172A]">
              সংযুক্ত উদাহরণসমূহ ({group.examples.length}টি — মূল নিয়মের সাথে ১০০% মিল)
            </span>
            <span className="text-[12.5px] text-[#64748B]">
              সূত্রের সাথে মিলিয়ে পড়ুন বা মূল নিয়মে গিয়ে বিস্তারিত দেখুন
            </span>
          </div>
          <div className="space-y-2.5 max-h-[420px] overflow-y-auto rule-scroll pr-1">
            {group.examples.map((ex, i) => (
              <div
                key={ex.id}
                className="rounded-lg border border-[#E2E4E9] bg-white px-3.5 py-2.5 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#64748B]">
                  <span className="font-en font-semibold text-[#334155] tabular-nums">
                    #{i + 1} · {group.code}
                    {ex.blankLabel && ex.blankLabel !== 'table' ? ` (${ex.blankLabel})` : ''}
                  </span>
                  <div className="flex items-center gap-2">
                    {ex.ref ? <span className="font-en">{ex.ref}</span> : null}
                    <button
                      type="button"
                      onClick={() => onJumpToRule(group.id)}
                      className="text-[#1E3A8A] font-semibold hover:underline cursor-pointer"
                    >
                      নিয়মে যান ↗
                    </button>
                  </div>
                </div>
                <p className="font-en text-[15.5px] text-[#0F172A] leading-snug">
                  <span className="font-bold text-[#475569] mr-1.5">Q:</span>
                  {highlightText(ex.questionText, searchQuery)}
                </p>
                <p className="font-en text-[15.5px] font-semibold text-[#0F766E] leading-snug">
                  <span className="font-bold mr-1.5">Ans:</span>
                  {highlightText(ex.answerText, searchQuery)}
                  {ex.answer && !ex.blankLabel.startsWith('দাগ') ? (
                    <span className="ml-1.5 text-[13px] font-bold text-[#1E3A8A]">
                      [{ex.answer}]
                    </span>
                  ) : null}
                </p>
                {ex.questionBn || ex.answerBn ? (
                  <p className="print-bangla text-[13.5px] text-[#475569] leading-relaxed">
                    {ex.questionBn ? <span>{highlightText(ex.questionBn, searchQuery)}</span> : null}
                    {ex.questionBn && ex.answerBn ? <span className="mx-1.5">→</span> : null}
                    {ex.answerBn ? <span className="text-[#0F172A]">{highlightText(ex.answerBn, searchQuery)}</span> : null}
                  </p>
                ) : null}
                {ex.explanationBn ? (
                  <p className="print-explanation text-[13px] text-[#334155] leading-relaxed pt-1 border-t border-[#F1F5F9]">
                    <strong className="text-[#1E3A8A] mr-1">ব্যাখ্যা:</strong>
                    {highlightText(ex.explanationBn, searchQuery)}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Inline AI Practice Generator */}
      {practiceOpen ? (
        <PracticeGeneratorPanel
          autoGenerateOnMount
          defaultShowAnswer
          onClosePanel={() => setPracticeOpen(false)}
          accentText={accentText}
          context={{
            topicTitle,
            ruleCode: group.code,
            ruleTitle: group.title,
            ruleFormula: group.formula,
            sampleQuestion: sampleEx?.questionText || '',
            sampleAnswer: sampleEx?.answerText || '',
          }}
          fallbackExamples={group.examples.map((item) => ({
            questionEn: item.questionText,
            answerEn: item.answerText,
            shortAnswer: item.answer,
            questionBn: item.questionBn,
            answerBn: item.answerBn,
            explanationBn: item.explanationBn,
            ref: item.ref,
          }))}
        />
      ) : null}
    </article>
  );
}

export function TopicAlternativeRulesPanel({
  questionNoLabel,
  title,
  groups,
  accentText = 'text-[#9A3412]',
  initialRuleCode = null,
  onJumpToRule,
  onOpenRulesBook,
}: TopicAlternativeRulesPanelProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const g of groups) {
      if (g.category && !seen.has(g.category)) {
        seen.add(g.category);
        list.push(g.category);
      }
    }
    return list;
  }, [groups]);

  const countByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    for (const g of groups) {
      const cat = g.category || title;
      map[cat] = (map[cat] || 0) + 1;
    }
    return map;
  }, [groups, title]);

  const totalExamples = useMemo(
    () => groups.reduce((sum, g) => sum + g.examples.length, 0),
    [groups],
  );

  const visibleSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = groups.filter((g) => {
      if (!q && selectedCategory !== 'all' && g.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const metaHit =
        g.code.toLowerCase().includes(q) ||
        g.title.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.formula.toLowerCase().includes(q) ||
        g.summaryBn.toLowerCase().includes(q) ||
        g.whyBn.toLowerCase().includes(q) ||
        g.trapBn.toLowerCase().includes(q);
      if (metaHit) return true;
      return g.examples.some(
        (ex) =>
          ex.questionText.toLowerCase().includes(q) ||
          ex.answerText.toLowerCase().includes(q) ||
          ex.answer.toLowerCase().includes(q) ||
          ex.ref.toLowerCase().includes(q),
      );
    });

    const sections: Array<{ category: string; items: GapRuleGroup[] }> = [];
    const byCat = new Map<string, GapRuleGroup[]>();
    for (const g of filtered) {
      const cat = g.category || title;
      let arr = byCat.get(cat);
      if (!arr) {
        arr = [];
        byCat.set(cat, arr);
        sections.push({ category: cat, items: arr });
      }
      arr.push(g);
    }
    return sections;
  }, [groups, selectedCategory, searchQuery, title]);

  const visibleRuleCount = useMemo(
    () => visibleSections.reduce((sum, s) => sum + s.items.length, 0),
    [visibleSections],
  );

  const serialById = useMemo(() => {
    const m = new Map<string, string>();
    groups.forEach((g, idx) => m.set(g.id, padIndex(idx)));
    return m;
  }, [groups]);

  return (
    <div className="space-y-5">
      {/* Header & Category Controls */}
      <div className="no-print bg-white border border-[#DFE2E7] rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#9A3412]">
              <Sparkles className="w-4 h-4" />
              <span>
                {questionNoLabel} · {title} — বিভাগভিত্তিক ও সূত্রভিত্তিক রিভিশন
              </span>
            </div>
            <h2 className="font-en text-[22px] sm:text-[24px] font-bold text-[#0F172A]">
              Alternative Rules ({groups.length}টি পূর্ণাঙ্গ সূত্র · {totalExamples}টি উদাহরণ)
            </h2>
            <p className="text-[14.5px] text-[#475569]">
              প্রতিটি সূত্র মূল নিয়ম ও বোর্ড উদাহরণের সাথে ১০০% সিঙ্ক করা — সিরিয়াল সূত্র, সব সংযুক্ত উদাহরণ, সরাসরি মূল নিয়মে যাওয়া এবং নতুন অনুশীলন তৈরির সুবিধা।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenRulesBook}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D8DCE3] bg-[#FAFAF8] hover:bg-white text-[#1E293B] text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-4 h-4 text-[#1E3A8A]" />
              <span className="font-en">Rules ছক ও বই</span>
            </button>

            <PrintTemplateButton
              variant="solid"
              label="প্রিন্ট / PDF"
              title="টেম্পলেট বেছে নিয়ে Alternative Rules প্রিন্ট বা PDF সেভ করুন"
            />
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`${title}-এর যেকোনো নিয়ম কোড, সূত্র, বাংলা ব্যাখ্যা বা উদাহরণ খুঁজুন...`}
            className="w-full h-10 pl-9 pr-9 rounded-lg border border-[#D8DCE3] bg-[#FCFCFA] text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#9A3412]/20 focus:border-[#9A3412]"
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

        {/* Category Filter Strip */}
        {categories.length > 1 ? (
          <div className="space-y-1.5 pt-2 border-t border-[#EEF0F3]">
            <div className="text-[12.5px] font-bold text-[#475569]">
              বিভাগ অনুযায়ী ফিল্টার ({categories.length}টি বিভাগ)
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className={`px-3 py-1.5 rounded-md text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                  selectedCategory === 'all' && !searchQuery
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9] hover:border-[#CBD5E1] hover:bg-white'
                }`}
              >
                <span>সব বিভাগ একসাথে</span>
                <span className="tabular-nums opacity-85">({groups.length})</span>
              </button>

              {categories.map((cat) => {
                const isActive = selectedCategory === cat && !searchQuery;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setSearchQuery('');
                    }}
                    className={`px-3 py-1.5 rounded-md text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#9A3412] text-white border-[#9A3412]'
                        : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9] hover:border-[#CBD5E1] hover:bg-white'
                    }`}
                  >
                    <span>{cat}</span>
                    <span className="tabular-nums opacity-80">({countByCategory[cat] || 0})</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>

      {/* Print-Only Header */}
      <div className="hidden print-only border-b border-[#0F172A] pb-2 mb-4">
        <h1 className="font-en text-[17pt] font-bold text-[#0F172A]">
          {questionNoLabel} · {title} — Alternative Rules ({visibleRuleCount}টি সূত্র)
        </h1>
      </div>

      {/* Sectioned Rule Cards */}
      {visibleSections.length === 0 ? (
        <div className="bg-white border border-[#DFE2E7] rounded-xl p-10 text-center space-y-2">
          <p className="text-[17.5px] font-bold text-[#0F172A]">
            &ldquo;{searchQuery}&rdquo; দিয়ে কোনো সূত্র পাওয়া যায়নি
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-2 inline-flex items-center px-4 py-2 rounded-md border border-[#D8DCE3] text-[14px] font-semibold text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
          >
            সব সূত্র দেখান
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {visibleSections.map((sec) => (
            <section key={sec.category} className="space-y-3">
              {/* Category Banner */}
              <div className="print-group-header bg-white border border-[#DFE2E7] rounded-xl px-4 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <h3 className={`text-[19px] sm:text-[20px] font-bold ${accentText}`}>
                    {sec.category}
                  </h3>
                  <p className="text-[13.5px] text-[#475569]">
                    {title} · প্রতিটি সূত্রের নিচে মূল উদাহরণ ও অনুশীলন যুক্ত রয়েছে
                  </p>
                </div>
                <span className="text-[13.5px] font-bold text-[#334155] tabular-nums shrink-0">
                  মোট {sec.items.length}টি সূত্র
                </span>
              </div>

              {/* Numbered Cards */}
              <div className="space-y-3">
                {sec.items.map((group) => (
                  <TopicAltRuleCard
                    key={group.id}
                    group={group}
                    serialNo={serialById.get(group.id) || '01'}
                    topicTitle={title}
                    accentText={accentText}
                    searchQuery={searchQuery}
                    defaultExpanded={Boolean(initialRuleCode && group.code === initialRuleCode)}
                    onJumpToRule={onJumpToRule}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
