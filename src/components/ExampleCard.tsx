import { Eye, EyeOff, FileText, Info } from 'lucide-react';
import type { GrammarExample, SentenceTarget } from '../data/grammarData';
import { SentenceDisplay } from './SentenceDisplay';
import {
  PracticeGeneratorPanel,
  type PracticeRequestContext,
} from './PracticeGeneratorPanel';
import { BookmarkButton } from './BookmarkButton';
import { highlightText } from '../utils/highlightText';
import type { OfflinePracticeCandidate } from '../utils/offlinePracticeEngine';

interface ExampleCardProps {
  example: GrammarExample;
  targetType: SentenceTarget;
  pdfRuleLabel: string;
  pdfSection: string;
  isHidden: boolean;
  onToggleReveal: (id: string) => void;
  practiceContext?: PracticeRequestContext;
  practiceFallbackExamples?: OfflinePracticeCandidate[];
  searchQuery?: string;
}

const TYPE_STYLES: Record<
  SentenceTarget,
  { accentText: string; explainBg: string; explainBorder: string; numBg: string }
> = {
  simple: { accentText: 'text-[#0F766E]', explainBg: 'bg-[#F0FDFA]/75', explainBorder: 'border-[#CCFBF1]', numBg: 'bg-[#0F766E]/10 text-[#0F766E]' },
  complex: { accentText: 'text-[#1E3A8A]', explainBg: 'bg-[#EFF6FF]/80', explainBorder: 'border-[#DBEAFE]', numBg: 'bg-[#1E3A8A]/10 text-[#1E3A8A]' },
  compound: { accentText: 'text-[#9A3412]', explainBg: 'bg-[#FFF7ED]/85', explainBorder: 'border-[#FFEDD5]', numBg: 'bg-[#9A3412]/10 text-[#9A3412]' },
  exclamatory: { accentText: 'text-[#9D174D]', explainBg: 'bg-[#FDF2F8]/80', explainBorder: 'border-[#FCE7F3]', numBg: 'bg-[#9D174D]/10 text-[#9D174D]' },
  interrogative: { accentText: 'text-[#5B21B6]', explainBg: 'bg-[#F5F3FF]/80', explainBorder: 'border-[#EDE9FE]', numBg: 'bg-[#5B21B6]/10 text-[#5B21B6]' },
  assertive: { accentText: 'text-[#0E7490]', explainBg: 'bg-[#ECFEFF]/80', explainBorder: 'border-[#CFFAFE]', numBg: 'bg-[#0E7490]/10 text-[#0E7490]' },
  negative: { accentText: 'text-[#B91C1C]', explainBg: 'bg-[#FEF2F2]/80', explainBorder: 'border-[#FEE2E2]', numBg: 'bg-[#B91C1C]/10 text-[#B91C1C]' },
  affirmative: { accentText: 'text-[#15803D]', explainBg: 'bg-[#F0FDF4]/80', explainBorder: 'border-[#DCFCE7]', numBg: 'bg-[#15803D]/10 text-[#15803D]' },
  degree: { accentText: 'text-[#92400E]', explainBg: 'bg-[#FFFBEB]/85', explainBorder: 'border-[#FEF3C7]', numBg: 'bg-[#92400E]/10 text-[#92400E]' },
};

export function ExampleCard({
  example,
  targetType,
  pdfRuleLabel,
  pdfSection,
  isHidden,
  onToggleReveal,
  practiceContext,
  practiceFallbackExamples,
  searchQuery,
}: ExampleCardProps) {
  const s = TYPE_STYLES[targetType];

  return (
    <article className="print-card bg-white border border-[#DFE2E7] rounded-lg overflow-hidden">
      {/* Compact Header Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-2.5 border-b border-[#EEF0F3] bg-[#FAFAF8]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13.5px] min-w-0">
          <span
            className={`font-en font-bold tabular-nums text-[13px] px-2 py-0.5 rounded ${s.numBg}`}
          >
            {String(example.orderInRule).padStart(2, '0')}
          </span>
          <span className="font-en text-[13.5px] text-[#334155] tabular-nums">
            {example.ref}
          </span>
          <span className="text-[#CBD5E1]" aria-hidden="true">
            ·
          </span>
          <span className={`font-semibold ${s.accentText}`}>
            {pdfSection} ({pdfRuleLabel})
          </span>
          {!isHidden && example.shortAnswer ? (
            <>
              <span className="text-[#CBD5E1] hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline text-[#334155] truncate max-w-[290px]">
                মূল পরিবর্তন:{' '}
                <span className={`font-en font-bold ${s.accentText}`}>{example.shortAnswer}</span>
              </span>
            </>
          ) : null}
        </div>

        <div className="no-print flex items-center gap-2">
          <BookmarkButton
            item={{
              id: `cs-sentence-${example.id}`,
              type: 'sentence',
              topic: 'changing',
              topicTitle: `Changing Sentences (${pdfSection})`,
              ruleCode: pdfRuleLabel,
              questionText: example.questionText,
              answerText: example.answerText,
              ref: example.ref,
              explanationBn: example.explanationBn,
              formula: example.shortAnswer,
            }}
          />
          <button
            type="button"
            onClick={() => onToggleReveal(example.id)}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#475569] hover:text-[#141923] whitespace-nowrap transition-colors cursor-pointer"
            aria-label={isHidden ? 'উত্তর দেখুন' : 'উত্তর লুকান'}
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

      {/* Main 2-column content: English | Bangla */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#EEF0F3]">
        {/* Left: English Question & Answer (Times New Roman) */}
        <div className="lg:col-span-7 p-4 sm:p-5 space-y-3.5 text-[18.5px] text-[#0F172A]">
          <div className="flex items-start gap-2.5">
            <span className="shrink-0 font-bn font-bold text-[#475569] text-[15px] pt-[5px] w-12">
              প্রশ্ন:
            </span>
            <p className="flex-1 min-w-0 font-en">
              <SentenceDisplay
                tokens={example.questionTokens}
                fallbackText={example.questionText}
                targetType={targetType}
                variant="question"
                searchQuery={searchQuery}
              />
            </p>
          </div>

          <div className="flex items-start gap-2.5">
            <span className={`shrink-0 font-bn font-bold text-[15px] pt-[5px] w-12 ${s.accentText}`}>
              উত্তর:
            </span>
            {isHidden ? (
              <button
                type="button"
                onClick={() => onToggleReveal(example.id)}
                className="no-print text-left flex-1 text-[15px] text-[#64748B] border border-dashed border-[#CBD5E1] rounded px-3.5 py-2 hover:border-[#94A3B8] hover:text-[#334155] transition-colors cursor-pointer"
              >
                উত্তরটি দেখতে এখানে ক্লিক করুন...
              </button>
            ) : (
              <p className="flex-1 min-w-0 font-en text-[#0F172A]">
                <SentenceDisplay
                  tokens={example.answerTokens}
                  fallbackText={example.answerText}
                  targetType={targetType}
                  variant="answer"
                  searchQuery={searchQuery}
                />
              </p>
            )}
          </div>
        </div>

        {/* Right: Original Bangla Meanings (SutonnyMJ) */}
        <div className="print-bangla lg:col-span-5 p-4 sm:p-5 space-y-3.5 text-[16.5px] bg-[#FCFCFA]">
          <div className="flex items-start gap-2">
            <span className="shrink-0 font-bn font-bold text-[#64748B] text-[14.5px] pt-[2px] w-[88px]">
              প্রশ্নের অর্থ:
            </span>
            <p className="flex-1 text-[#1E293B] leading-[1.75]">{highlightText(example.questionBn, searchQuery)}</p>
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
              <p className="flex-1 text-[#0F172A] leading-[1.75]">{highlightText(example.answerBn, searchQuery)}</p>
            )}
          </div>
        </div>
      </div>

      {/* Original PDF Alternate Answers */}
      {!isHidden && example.pdfAlts && example.pdfAlts.length > 0 ? (
        <div className="px-4 sm:px-5 py-2.5 border-t border-[#EEF0F3] bg-[#F8FAFC] flex items-start gap-2 text-[15px]">
          <FileText className="w-4 h-4 text-[#475569] shrink-0 mt-[5px]" />
          <div className="space-y-1 text-[#334155]">
            <span className="font-bold text-[#0F172A]">PDF উত্তরপত্র (অতিরিক্ত): </span>
            {example.pdfAlts.length === 1 ? (
              <>
                <span className="font-en font-semibold text-[#0F172A]">
                  {example.pdfAlts[0].text}
                </span>
                {example.pdfAlts[0].note ? (
                  <span className="text-[#475569] text-[14px]"> ({example.pdfAlts[0].note})</span>
                ) : null}
              </>
            ) : (
              <ul className="list-disc list-inside space-y-1 mt-0.5">
                {example.pdfAlts.map((alt, idx) => (
                  <li key={idx}>
                    <span className="font-en font-semibold text-[#0F172A]">{alt.text}</span>
                    {alt.note ? (
                      <span className="text-[#475569] text-[14px]"> ({alt.note})</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : null}

      {/* Reclassified / Correction Audit Note */}
      {!isHidden && example.reclassifiedNote ? (
        <div className="px-4 sm:px-5 py-2 border-t border-[#EEF0F3] bg-[#FEFCE8]/75 flex items-start gap-2 text-[14px] text-[#713F12]">
          <Info className="w-4 h-4 shrink-0 mt-[3px]" />
          <span>{example.reclassifiedNote}</span>
        </div>
      ) : null}

      {/* Unique Tailored Explanation */}
      {!isHidden ? (
        <div className={`print-explanation px-4 sm:px-5 py-3 border-t ${s.explainBorder} ${s.explainBg}`}>
          <p className="text-[16px] leading-[1.78] text-[#1E293B]">
            <span className={`font-bold ${s.accentText}`}>ব্যাখ্যা: </span>
            {highlightText(example.explanationBn, searchQuery)}
          </p>
        </div>
      ) : null}

      {practiceContext ? (
        <PracticeGeneratorPanel
          context={practiceContext}
          fallbackExamples={practiceFallbackExamples}
          accentText={s.accentText}
        />
      ) : null}
    </article>
  );
}
