import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { RULE_GROUPS, type GrammarExample, type RuleGroup, type SentenceTarget } from '../data/grammarData';
import {
  ALTERNATIVE_DIRECTIONS,
  ALTERNATIVE_RULES,
  type AlternativeDirectionId,
  type AlternativeDirectionMeta,
  type AlternativeRuleEntry,
} from '../data/alternativeRulesData';
import { PracticeGeneratorPanel } from './PracticeGeneratorPanel';
import { PrintTemplateButton } from './PrintControls';

interface AlternativeRulesPanelProps {
  onJumpToRule: (ruleId: string, targetType?: SentenceTarget) => void;
  onOpenRulesBook: () => void;
  initialRuleCode?: string | null;
}

const RULE_GROUP_BY_ID: Record<string, RuleGroup> = Object.fromEntries(
  RULE_GROUPS.map((g) => [g.id, g]),
);

function padIndex(idx: number): string {
  return String(idx + 1).padStart(2, '0');
}

interface CollectedExample extends GrammarExample {
  sourceCode: string;
  sourceRuleId: string;
  sourceTargetType: SentenceTarget;
  sourceDirection: string;
}

function collectExamplesForRule(entry: AlternativeRuleEntry): CollectedExample[] {
  const seenIds = new Set<string>();
  const collected: CollectedExample[] = [];
  for (const link of entry.linkedRules) {
    const group = RULE_GROUP_BY_ID[link.ruleId];
    if (!group) continue;
    for (const ex of group.examples) {
      if (seenIds.has(ex.id)) continue;
      seenIds.add(ex.id);
      collected.push({
        ...ex,
        sourceCode: group.code,
        sourceRuleId: group.id,
        sourceTargetType: group.targetType,
        sourceDirection: group.directionLabel,
      });
    }
  }
  return collected;
}

function AlternativeRuleCard({
  entry,
  serialNo,
  dirMeta,
  onJumpToRule,
}: {
  entry: AlternativeRuleEntry;
  serialNo: string;
  dirMeta: AlternativeDirectionMeta;
  onJumpToRule: (ruleId: string, targetType?: SentenceTarget) => void;
}) {
  const [examplesOpen, setExamplesOpen] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);

  const collectedExamples = useMemo(() => collectExamplesForRule(entry), [entry]);
  const primaryLink = entry.linkedRules[0];
  const structureLines = useMemo(
    () =>
      entry.structure
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    [entry.structure],
  );

  return (
    <article className="print-card bg-white border border-[#DFE2E7] rounded-xl p-4 sm:p-5 space-y-3">
      {/* Header Row: Serial + Rule Title + Jump Links */}
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-baseline gap-2.5">
            <span className={`font-en text-[18px] font-bold tabular-nums shrink-0 ${dirMeta.accentText}`}>
              {serialNo}.
            </span>
            <h3 className="font-en text-[17.5px] sm:text-[18.5px] font-bold text-[#0F172A] leading-snug">
              {entry.title}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#64748B] pl-7">
            <span className="font-en font-semibold text-[#334155]">{dirMeta.label}</span>
            <span aria-hidden="true">·</span>
            <span>{dirMeta.bnLabel}</span>
            {collectedExamples.length > 0 ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{collectedExamples.length}টি উদাহরণ সংযুক্ত</span>
              </>
            ) : null}
          </div>
        </div>

        {/* Direct Jump Links to Full Rules */}
        {entry.linkedRules.length > 0 ? (
          <div className="no-print flex flex-wrap items-center gap-1.5 shrink-0">
            {entry.linkedRules.map((lk) => (
              <button
                key={`${entry.id}-${lk.targetType}-${lk.ruleId}`}
                type="button"
                onClick={() => onJumpToRule(lk.ruleId, lk.targetType)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#D8DCE3] bg-[#FAFAF8] hover:bg-[#EFF6FF] hover:border-[#1E3A8A]/35 text-[#1E3A8A] font-en text-[12.5px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                title={`${lk.code} (${lk.targetType}) মূল নিয়ম ও সম্পূর্ণ ব্যাখ্যায় যান`}
              >
                <span>{lk.code}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Warm Highlighted Formula Box */}
      <div className="rounded-lg border border-[#FDE68A] dark:border-[#92400E]/50 bg-[#FFFBEB]/75 px-3.5 py-2.5 space-y-1">
        {structureLines.map((line, idx) => (
          <p
            key={idx}
            className="font-en text-[15.5px] sm:text-[16px] font-semibold text-[#0F172A] leading-relaxed"
          >
            {line}
          </p>
        ))}
      </div>

      {/* Clear Bengali Guidance */}
      <p className="print-explanation text-[14.5px] text-[#334155] leading-[1.65]">{entry.tipBn}</p>

      {/* Action Buttons Row */}
      <div className="no-print pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-[#EEF0F3]">
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {collectedExamples.length > 0 ? (
            <button
              type="button"
              onClick={() => setExamplesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                examplesOpen
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-[#FAFAF8] text-[#1E293B] border-[#D8DCE3] hover:bg-white'
              }`}
            >
              <span>উদাহরণ দেখুন ({collectedExamples.length})</span>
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
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#1E3A8A]/30 bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${dirMeta.accentText}`}
              title="এই নিয়ম ও দিক অনুযায়ী নতুন উদাহরণ ও উত্তর তৈরি করুন"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>অনুশীলন</span>
            </button>
          ) : null}
        </div>

        {primaryLink ? (
          <button
            type="button"
            onClick={() => onJumpToRule(primaryLink.ruleId, primaryLink.targetType)}
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#1E3A8A] hover:underline pt-1 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>মূল নিয়মে যান ({primaryLink.code})</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        ) : null}
      </div>

      {/* Inline Collected Examples Drawer */}
      {examplesOpen && collectedExamples.length > 0 ? (
        <div className="no-print rounded-lg border border-[#E2E4E9] bg-[#FAFAF8] p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[#E2E4E9]">
            <span className="text-[13.5px] font-bold text-[#0F172A]">
              সংগ্রহীত উদাহরণসমূহ ({collectedExamples.length}টি)
            </span>
            <span className="text-[12.5px] text-[#64748B]">
              সূত্রের সাথে মিলিয়ে পড়ুন বা মূল নিয়মে গিয়ে অনুশীলন করুন
            </span>
          </div>
          <div className="space-y-2.5 max-h-[380px] overflow-y-auto rule-scroll pr-1">
            {collectedExamples.map((ex, i) => (
              <div
                key={ex.id}
                className="rounded-lg border border-[#E2E4E9] bg-white px-3.5 py-2.5 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#64748B]">
                  <span className="font-en font-semibold text-[#334155] tabular-nums">
                    #{i + 1} · {ex.sourceCode} ({ex.sourceDirection})
                  </span>
                  <div className="flex items-center gap-2">
                    {ex.ref ? <span className="font-en">{ex.ref}</span> : null}
                    <button
                      type="button"
                      onClick={() => onJumpToRule(ex.sourceRuleId, ex.sourceTargetType)}
                      className="text-[#1E3A8A] font-semibold hover:underline cursor-pointer"
                    >
                      নিয়মে যান ↗
                    </button>
                  </div>
                </div>
                <p className="font-en text-[15.5px] text-[#0F172A] leading-snug">
                  <span className="font-bold text-[#475569] mr-1.5">Q:</span>
                  {ex.questionText}
                </p>
                <p className="font-en text-[15.5px] font-semibold text-[#0F766E] leading-snug">
                  <span className="font-bold mr-1.5">Ans:</span>
                  {ex.answerText}
                </p>
                {ex.questionBn || ex.answerBn ? (
                  <p className="text-[13.5px] text-[#475569] leading-relaxed">
                    {ex.questionBn ? <span>{ex.questionBn}</span> : null}
                    {ex.questionBn && ex.answerBn ? <span className="mx-1.5">→</span> : null}
                    {ex.answerBn ? <span className="text-[#0F172A]">{ex.answerBn}</span> : null}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Inline AI Practice Generator (Question + Answer + Explanation) */}
      {practiceOpen ? (
        <PracticeGeneratorPanel
          autoGenerateOnMount
          defaultShowAnswer
          onClosePanel={() => setPracticeOpen(false)}
          accentText={dirMeta.accentText}
          context={{
            topicTitle: 'Changing Sentences',
            ruleCode: primaryLink?.code || serialNo,
            ruleTitle: entry.title,
            ruleFormula: entry.structure.replace(/\n+/g, ' | '),
            directionLabel: `${dirMeta.label} (${dirMeta.bnLabel})`,
            sampleQuestion: entry.sampleQuestion,
            sampleAnswer: entry.sampleAnswer,
          }}
          fallbackExamples={collectedExamples.map((item) => ({
            questionEn: item.questionText,
            answerEn: item.answerText,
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

export function AlternativeRulesPanel({
  onJumpToRule,
  onOpenRulesBook,
  initialRuleCode = null,
}: AlternativeRulesPanelProps) {
  const [selectedDirection, setSelectedDirection] = useState<'all' | AlternativeDirectionId>(
    initialRuleCode ? 'all' : 'simple_to_complex',
  );
  const [searchQuery, setSearchQuery] = useState(initialRuleCode || '');

  const structuralDirs = useMemo(
    () => ALTERNATIVE_DIRECTIONS.filter((d) => d.group === 'structural'),
    [],
  );
  const otherDirs = useMemo(
    () => ALTERNATIVE_DIRECTIONS.filter((d) => d.group === 'other'),
    [],
  );

  const countByDirection = useMemo(() => {
    const map: Record<string, number> = {};
    for (const r of ALTERNATIVE_RULES) {
      map[r.direction] = (map[r.direction] || 0) + 1;
    }
    return map;
  }, []);

  const visibleDirectionGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const dirs =
      selectedDirection === 'all' || q
        ? ALTERNATIVE_DIRECTIONS
        : ALTERNATIVE_DIRECTIONS.filter((d) => d.id === selectedDirection);

    return dirs
      .map((dir) => {
        const items = ALTERNATIVE_RULES.filter((r) => {
          if (r.direction !== dir.id) return false;
          if (!q) return true;
          return (
            r.title.toLowerCase().includes(q) ||
            r.structure.toLowerCase().includes(q) ||
            r.tipBn.toLowerCase().includes(q) ||
            r.sampleQuestion.toLowerCase().includes(q) ||
            r.sampleAnswer.toLowerCase().includes(q) ||
            r.linkedRules.some((lk) => lk.code.toLowerCase().includes(q)) ||
            dir.label.toLowerCase().includes(q) ||
            dir.bnLabel.toLowerCase().includes(q)
          );
        });
        return { dir, items };
      })
      .filter((group) => group.items.length > 0);
  }, [selectedDirection, searchQuery]);

  const totalVisibleCount = useMemo(
    () => visibleDirectionGroups.reduce((sum, g) => sum + g.items.length, 0),
    [visibleDirectionGroups],
  );

  return (
    <div className="space-y-5">
      {/* Header & Direction Filter Controls */}
      <div className="no-print bg-white border border-[#DFE2E7] rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#1E3A8A]">
              <Sparkles className="w-4 h-4" />
              <span>Changing Sentences · দিকভিত্তিক ও গঠনভিত্তিক সূত্রাবলি</span>
            </div>
            <h2 className="font-en text-[22px] sm:text-[24px] font-bold text-[#0F172A]">
              Alternative Rules ({ALTERNATIVE_RULES.length}টি পূর্ণাঙ্গ সূত্র)
            </h2>
            <p className="text-[14.5px] text-[#475569]">
              প্রতিটি দিক (Simple → Complex, Simple → Compound, Affirmative → Negative ইত্যাদি) অনুযায়ী সিরিয়াল সূত্র, সংগ্রহীত উদাহরণ এবং প্রতিটি নিয়মের ভেতরেই উত্তরসহ নতুন অনুশীলন তৈরির সুবিধা।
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
            placeholder="যেকোনো স্ট্রাকচার খুঁজুন (যেমন: By + V-ing, Without, Though, too, Only, Who doesn't, No other)..."
            className="w-full h-10 pl-9 pr-9 rounded-lg border border-[#D8DCE3] bg-[#FCFCFA] text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]"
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

        {/* Direction Selector Strips */}
        <div className="space-y-2.5 pt-2 border-t border-[#EEF0F3]">
          {/* Row 1: All + 6 Structural Pairwise Directions */}
          <div className="space-y-1.5">
            <div className="text-[12.5px] font-bold text-[#475569]">
              Simple · Complex · Compound (৬টি রূপান্তর দিক)
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedDirection('all');
                  setSearchQuery('');
                }}
                className={`px-3 py-1.5 rounded-md text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                  selectedDirection === 'all' && !searchQuery
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9] hover:border-[#CBD5E1] hover:bg-white'
                }`}
              >
                <span>সব দিক একসাথে</span>
                <span className="tabular-nums opacity-85">({ALTERNATIVE_RULES.length})</span>
              </button>

              {structuralDirs.map((dir) => {
                const isActive = selectedDirection === dir.id && !searchQuery;
                return (
                  <button
                    key={dir.id}
                    type="button"
                    onClick={() => {
                      setSelectedDirection(dir.id);
                      setSearchQuery('');
                    }}
                    className={`px-3 py-1.5 rounded-md text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                      isActive
                        ? dir.activeBtnClass
                        : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9] hover:border-[#CBD5E1] hover:bg-white'
                    }`}
                  >
                    <span className="font-en">{dir.label}</span>
                    <span className="tabular-nums opacity-80">({countByDirection[dir.id] || 0})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 2: Other Changing Sentences Options */}
          <div className="space-y-1.5">
            <div className="text-[12.5px] font-bold text-[#475569]">
              Changing Sentences-এর অন্যান্য অংশসমূহ (৭টি দিক)
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {otherDirs.map((dir) => {
                const isActive = selectedDirection === dir.id && !searchQuery;
                return (
                  <button
                    key={dir.id}
                    type="button"
                    onClick={() => {
                      setSelectedDirection(dir.id);
                      setSearchQuery('');
                    }}
                    className={`px-3 py-1.5 rounded-md text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                      isActive
                        ? dir.activeBtnClass
                        : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9] hover:border-[#CBD5E1] hover:bg-white'
                    }`}
                  >
                    <span className="font-en">{dir.label}</span>
                    <span className="tabular-nums opacity-80">({countByDirection[dir.id] || 0})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Print-Only Header */}
      <div className="hidden print-only border-b border-[#0F172A] pb-2 mb-4">
        <h1 className="font-en text-[17pt] font-bold text-[#0F172A]">
          Changing Sentences — Alternative Rules ({totalVisibleCount}টি সূত্র)
        </h1>
      </div>

      {/* Rules List by Direction */}
      {visibleDirectionGroups.length === 0 ? (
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
          {visibleDirectionGroups.map(({ dir, items }) => (
            <section key={dir.id} className="space-y-3">
              {/* Direction Banner */}
              <div className="print-group-header bg-white border border-[#DFE2E7] rounded-xl px-4 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className={`font-en text-[19px] sm:text-[20px] font-bold ${dir.accentText}`}>
                      {dir.label}
                    </h3>
                    <span className="text-[14.5px] font-semibold text-[#334155]">
                      ({dir.bnLabel})
                    </span>
                  </div>
                  <p className="text-[14px] text-[#475569]">{dir.shortDescBn}</p>
                </div>
                <span className="text-[13.5px] font-bold text-[#334155] tabular-nums shrink-0">
                  মোট {items.length}টি সূত্র
                </span>
              </div>

              {/* Numbered Cards Grid */}
              <div className="space-y-3">
                {items.map((entry, idx) => (
                  <AlternativeRuleCard
                    key={entry.id}
                    entry={entry}
                    serialNo={padIndex(idx)}
                    dirMeta={dir}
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
