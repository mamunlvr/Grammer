import { ArrowLeftRight, ChevronDown, ChevronUp, AlertTriangle, BookOpen } from 'lucide-react';
import type { RuleGroup, SentenceTarget } from '../data/grammarData';
import { ExampleCard } from './ExampleCard';
import { BookmarkButton } from './BookmarkButton';

interface RuleGroupSectionProps {
  group: RuleGroup;
  isCollapsed: boolean;
  onToggleCollapse: (id: string) => void;
  globalHideAnswers: boolean;
  revealedIds: Record<string, boolean>;
  hiddenIds: Record<string, boolean>;
  onToggleItemReveal: (id: string) => void;
  onOpenAltRule?: (ruleCode: string) => void;
  isFlashing?: boolean;
  searchQuery?: string;
}

const ACCENT: Record<
  SentenceTarget,
  { codeText: string; codeBg: string; border: string; formulaBg: string; formulaBorder: string }
> = {
  simple: { codeText: 'text-[#0F766E]', codeBg: 'bg-[#F0FDFA]', border: 'border-[#99F6E4]', formulaBg: 'bg-[#F0FDFA]/60', formulaBorder: 'border-[#CCFBF1]' },
  complex: { codeText: 'text-[#1E3A8A]', codeBg: 'bg-[#EFF6FF]', border: 'border-[#BFDBFE]', formulaBg: 'bg-[#EFF6FF]/65', formulaBorder: 'border-[#DBEAFE]' },
  compound: { codeText: 'text-[#9A3412]', codeBg: 'bg-[#FFF7ED]', border: 'border-[#FED7AA]', formulaBg: 'bg-[#FFF7ED]/70', formulaBorder: 'border-[#FFEDD5]' },
  exclamatory: { codeText: 'text-[#9D174D]', codeBg: 'bg-[#FDF2F8]', border: 'border-[#FBCFE8]', formulaBg: 'bg-[#FDF2F8]/65', formulaBorder: 'border-[#FCE7F3]' },
  interrogative: { codeText: 'text-[#5B21B6]', codeBg: 'bg-[#F5F3FF]', border: 'border-[#DDD6FE]', formulaBg: 'bg-[#F5F3FF]/65', formulaBorder: 'border-[#EDE9FE]' },
  assertive: { codeText: 'text-[#0E7490]', codeBg: 'bg-[#ECFEFF]', border: 'border-[#A5F3FC]', formulaBg: 'bg-[#ECFEFF]/65', formulaBorder: 'border-[#CFFAFE]' },
  negative: { codeText: 'text-[#B91C1C]', codeBg: 'bg-[#FEF2F2]', border: 'border-[#FECACA]', formulaBg: 'bg-[#FEF2F2]/65', formulaBorder: 'border-[#FEE2E2]' },
  affirmative: { codeText: 'text-[#15803D]', codeBg: 'bg-[#F0FDF4]', border: 'border-[#BBF7D0]', formulaBg: 'bg-[#F0FDF4]/65', formulaBorder: 'border-[#DCFCE7]' },
  degree: { codeText: 'text-[#92400E]', codeBg: 'bg-[#FFFBEB]', border: 'border-[#FDE68A]', formulaBg: 'bg-[#FFFBEB]/70', formulaBorder: 'border-[#FEF3C7]' },
};

export function RuleGroupSection({
  group,
  isCollapsed,
  onToggleCollapse,
  globalHideAnswers,
  revealedIds,
  hiddenIds,
  onToggleItemReveal,
  onOpenAltRule,
  isFlashing = false,
  searchQuery,
}: RuleGroupSectionProps) {
  const a = ACCENT[group.targetType];

  return (
    <section
      id={`rule-${group.id}`}
      className={`scroll-mt-24 bg-white border border-[#DFE2E7] rounded-xl overflow-hidden transition-colors ${
        isFlashing ? 'rule-target-flash' : ''
      }`}
    >
      {/* Pure Rule Header */}
      <div className="print-group-header px-5 py-5 border-b border-[#EAEDF1]">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] font-medium">
              <span
                className={`font-en font-bold tabular-nums px-2 py-0.5 rounded border ${a.codeBg} ${a.codeText} ${a.border}`}
              >
                {group.code}
              </span>
              <span className="font-en font-semibold text-[#334155]">{group.directionLabel}</span>
              <span className="text-[#CBD5E1]" aria-hidden="true">
                ·
              </span>
              <span className={`inline-flex items-center gap-1.5 font-semibold ${a.codeText}`}>
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>
                  {group.pdfSection} — {group.pdfRule} ({group.pdfPage})
                </span>
              </span>
              <span className="text-[#CBD5E1]" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums text-[#334155] font-semibold">
                {group.count}টি উদাহরণ
              </span>
            </div>

            <h3 className="text-[21px] sm:text-[23px] font-bold text-[#0F172A] leading-snug">
              {group.title}
            </h3>
          </div>

          <div className="no-print shrink-0 flex items-center gap-2">
            {onOpenAltRule ? (
              <button
                type="button"
                onClick={() => onOpenAltRule(group.code)}
                className="hidden sm:inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#9A3412] bg-[#FFF7ED] hover:bg-[#FFEDD5] px-2.5 py-1.5 rounded-md border border-[#FED7AA] transition-colors cursor-pointer whitespace-nowrap"
                title={`${group.code} এর Alternative Rule দেখুন`}
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span className="font-en">Alt Rule</span>
              </button>
            ) : null}
            <BookmarkButton
              item={{
                id: `cs-rule-${group.id}`,
                type: 'rule',
                topic: 'changing',
                topicTitle: `Changing Sentences (${group.directionLabel})`,
                ruleCode: group.code,
                ruleTitle: group.title,
                formula: group.formula,
                summaryBn: group.summaryBn,
              }}
              showLabel
            />
            <button
              type="button"
              onClick={() => onToggleCollapse(group.id)}
              className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#475569] hover:text-[#0F172A] px-3 py-1.5 rounded-md border border-[#E2E4E9] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
              aria-expanded={!isCollapsed}
            >
              <span>{isCollapsed ? 'খুলুন' : 'গুটিয়ে নিন'}</span>
              {isCollapsed ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronUp className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Formula */}
        <div
          className={`mt-3.5 rounded-lg border px-4 py-2.5 ${a.formulaBg} ${a.formulaBorder}`}
        >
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
              কিসের জন্য পরিবর্তন করা হচ্ছে:
            </span>
            <p className="text-[#1E293B]">{group.whyChangedBn}</p>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-[#F1F5F9] flex items-start gap-2 text-[14.5px] text-[#92400E]">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-[4px] text-[#B45309]" />
          <p>
            <span className="font-bold">সতর্কতা / ট্র্যাপ: </span>
            {group.trapNoteBn}
          </p>
        </div>
      </div>

      {/* Examples */}
      {!isCollapsed ? (
        <div className="p-4 sm:p-5 bg-[#F8F8F6] space-y-4">
          {group.examples.map((ex) => {
            const isHidden = globalHideAnswers
              ? !revealedIds[ex.id]
              : Boolean(hiddenIds[ex.id]);
            return (
              <ExampleCard
                key={ex.id}
                example={ex}
                targetType={group.targetType}
                pdfRuleLabel={group.pdfRule}
                pdfSection={group.pdfSection}
                isHidden={isHidden}
                onToggleReveal={onToggleItemReveal}
                searchQuery={searchQuery}
                practiceContext={{
                  topicTitle: `Changing Sentences (${group.directionLabel})`,
                  ruleCode: group.code,
                  ruleTitle: group.title,
                  ruleFormula: group.formula,
                  sampleQuestion: ex.questionText,
                  sampleAnswer: ex.answerText,
                }}
                practiceFallbackExamples={group.examples.map((item) => ({
                  questionEn: item.questionText,
                  answerEn: item.answerText,
                  questionBn: item.questionBn,
                  answerBn: item.answerBn,
                  explanationBn: item.explanationBn,
                  ref: item.ref,
                }))}
              />
            );
          })}
        </div>
      ) : null}
    </section>
  );
}
