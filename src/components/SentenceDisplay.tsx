import type { SentenceToken, SentenceTarget } from '../data/grammarData';
import { highlightText } from '../utils/highlightText';

interface SentenceDisplayProps {
  tokens: SentenceToken[];
  fallbackText: string;
  targetType: SentenceTarget;
  variant: 'question' | 'answer';
  searchQuery?: string;
}

const ACCENT_ANSWER: Record<SentenceTarget, string> = {
  simple: 'text-[#0F766E] border-[#0F766E]/60',
  complex: 'text-[#1E3A8A] border-[#1E3A8A]/60',
  compound: 'text-[#9A3412] border-[#9A3412]/60',
  exclamatory: 'text-[#9D174D] border-[#9D174D]/60',
  interrogative: 'text-[#5B21B6] border-[#5B21B6]/60',
  assertive: 'text-[#0E7490] border-[#0E7490]/60',
  negative: 'text-[#B91C1C] border-[#B91C1C]/60',
  affirmative: 'text-[#15803D] border-[#15803D]/60',
  degree: 'text-[#92400E] border-[#92400E]/60',
};

const ACCENT_TRIGGER: Record<SentenceTarget, string> = {
  simple: 'text-[#0F172A] border-[#0F766E]/65',
  complex: 'text-[#0F172A] border-[#1E3A8A]/65',
  compound: 'text-[#0F172A] border-[#9A3412]/65',
  exclamatory: 'text-[#0F172A] border-[#9D174D]/65',
  interrogative: 'text-[#0F172A] border-[#5B21B6]/65',
  assertive: 'text-[#0F172A] border-[#0E7490]/65',
  negative: 'text-[#0F172A] border-[#B91C1C]/65',
  affirmative: 'text-[#0F172A] border-[#15803D]/65',
  degree: 'text-[#0F172A] border-[#92400E]/65',
};

export function SentenceDisplay({
  tokens,
  fallbackText,
  targetType,
  variant,
  searchQuery,
}: SentenceDisplayProps) {
  if (!tokens || tokens.length === 0) {
    return <span className="font-en leading-[1.95]">{highlightText(fallbackText, searchQuery)}</span>;
  }

  return (
    <span className="font-en leading-[2.05]">
      {tokens.map((tok, i) => {
        if (tok.t === 'text') {
          return <span key={i}>{highlightText(tok.v || '', searchQuery)}</span>;
        }
        const isAnswer = variant === 'answer' || tok.ans;
        return (
          <span
            key={i}
            className={`inline-flex flex-col items-center align-baseline mx-0.5 leading-tight ${
              isAnswer ? ACCENT_ANSWER[targetType] : ACCENT_TRIGGER[targetType]
            }`}
          >
            <span
              className={`border-b-[1.5px] pb-[1px] ${
                isAnswer ? 'font-bold border-solid' : 'font-semibold border-dashed'
              }`}
            >
              {highlightText(tok.w || '', searchQuery)}
            </span>
            {tok.pos ? (
              <span className="text-[12px] leading-tight text-[#475569] italic mt-[2px] whitespace-nowrap font-normal">
                {tok.pos}
              </span>
            ) : null}
          </span>
        );
      })}
    </span>
  );
}
