import { useState } from 'react';
import { Check, Copy, FileDown, Search, SlidersHorizontal, X } from 'lucide-react';

export type RuleDifficulty = 'all' | 'easy' | 'medium' | 'hard';
export type RuleFrequency = 'all' | 'high' | 'medium' | 'low';

export function classifyDifficulty(formula?: string, body?: string, trap?: string): Exclude<RuleDifficulty, 'all'> {
  const f = (formula || '').trim();
  const hasMultipleBranches = (f.match(/বা|\||\/|→|;/g) || []).length >= 2;
  const hasTrap = Boolean((trap || '').trim().length > 25);
  const lengthScore = f.length + ((body || '').length > 180 ? 30 : 0);
  if (hasMultipleBranches && (hasTrap || lengthScore > 95)) return 'hard';
  if (hasMultipleBranches || lengthScore > 58 || hasTrap) return 'medium';
  return 'easy';
}

export function classifyFrequency(exampleCount: number): Exclude<RuleFrequency, 'all'> {
  if (exampleCount >= 20) return 'high';
  if (exampleCount >= 6) return 'medium';
  return 'low';
}

export const DIFFICULTY_META: Record<Exclude<RuleDifficulty, 'all'>, { label: string; badgeClass: string }> = {
  easy: {
    label: 'সহজ',
    badgeClass: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0] dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  },
  medium: {
    label: 'মাঝারি',
    badgeClass: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE] dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
  },
  hard: {
    label: 'কঠিন',
    badgeClass: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA] dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
  },
};

export const FREQUENCY_META: Record<Exclude<RuleFrequency, 'all'>, { label: string; badgeClass: string }> = {
  high: {
    label: 'বেশি আসে',
    badgeClass: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A] dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  },
  medium: {
    label: 'মাঝারি আসে',
    badgeClass: 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  },
  low: {
    label: 'কম আসে',
    badgeClass: 'bg-[#F1F5F9] text-[#64748B] border-[#E2E8F0] dark:bg-slate-800/60 dark:text-slate-400 dark:border-slate-700',
  },
};

export function RuleCopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      title="ইংরেজি ফর্মুলা ও বাংলা ব্যাখ্যা কপি করুন"
      aria-label="ইংরেজি ফর্মুলা ও বাংলা ব্যাখ্যা কপি করুন"
      className={`no-print shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[12px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
        copied
          ? 'bg-[#ECFDF5] text-[#047857] border-[#6EE7B7] dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700'
          : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:bg-[#EFF6FF] hover:text-[#1E3A8A] hover:border-[#BFDBFE] dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-700'
      }`}
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? 'কপি হয়েছে' : 'কপি'}</span>
    </button>
  );
}

export function RulesPdfButton({
  onClick,
  label = 'A4 PDF ডাউনলোড',
}: {
  onClick: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F766E] hover:bg-[#0D9488] text-white text-[13.5px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
      title="পরিষ্কার A4 PDF হিসেবে সেভ বা প্রিন্ট করুন"
    >
      <FileDown className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
}

export function RulesFilterBar({
  filterText,
  onFilterTextChange,
  difficulty,
  onDifficultyChange,
  frequency,
  onFrequencyChange,
  matchedCount,
  totalCount,
}: {
  filterText: string;
  onFilterTextChange: (val: string) => void;
  difficulty: RuleDifficulty;
  onDifficultyChange: (val: RuleDifficulty) => void;
  frequency: RuleFrequency;
  onFrequencyChange: (val: RuleFrequency) => void;
  matchedCount: number;
  totalCount: number;
}) {
  const hasActiveFilter = Boolean(filterText.trim()) || difficulty !== 'all' || frequency !== 'all';

  return (
    <div className="no-print flex flex-col lg:flex-row lg:items-center gap-2.5 pt-3 border-t border-[#EEF0F3]">
      <div className="relative flex-1 min-w-0">
        <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={filterText}
          onChange={(e) => onFilterTextChange(e.target.value)}
          placeholder="কঠিনতা, পরীক্ষার ফ্রিকোয়েন্সি, ফর্মুলা বা বাংলা নিয়ম দিয়ে ফিল্টার করুন..."
          className="w-full h-9 pl-9 pr-8 rounded-lg border border-[#D8DCE3] bg-[#FCFCFA] text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]"
        />
        {filterText ? (
          <button
            type="button"
            onClick={() => onFilterTextChange('')}
            aria-label="ফিল্টার মুছুন"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#64748B]">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>কঠিনতা:</span>
        </span>
        {(
          [
            ['all', 'সব'],
            ['easy', 'সহজ'],
            ['medium', 'মাঝারি'],
            ['hard', 'কঠিন'],
          ] as Array<[RuleDifficulty, string]>
        ).map(([val, lbl]) => (
          <button
            key={val}
            type="button"
            onClick={() => onDifficultyChange(val)}
            className={`px-2.5 py-1 rounded-md text-[12.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              difficulty === val
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                : 'bg-white text-[#334155] border-[#D8DCE3] hover:bg-[#F8FAFC]'
            }`}
          >
            {lbl}
          </button>
        ))}

        <span className="text-[#CBD5E1] hidden sm:inline" aria-hidden="true">|</span>

        <span className="text-[12.5px] font-semibold text-[#64748B]">বোর্ডে আসে:</span>
        {(
          [
            ['all', 'সব'],
            ['high', 'বেশি'],
            ['medium', 'মাঝারি'],
            ['low', 'কম'],
          ] as Array<[RuleFrequency, string]>
        ).map(([val, lbl]) => (
          <button
            key={val}
            type="button"
            onClick={() => onFrequencyChange(val)}
            className={`px-2.5 py-1 rounded-md text-[12.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              frequency === val
                ? 'bg-[#9A3412] text-white border-[#9A3412]'
                : 'bg-white text-[#334155] border-[#D8DCE3] hover:bg-[#FFF7ED]'
            }`}
          >
            {lbl}
          </button>
        ))}

        <span className="text-[12.5px] font-semibold text-[#475569] tabular-nums px-2 py-0.5 rounded-full bg-[#F1F5F9] border border-[#E2E8F0]">
          {matchedCount}/{totalCount}
        </span>

        {hasActiveFilter ? (
          <button
            type="button"
            onClick={() => {
              onFilterTextChange('');
              onDifficultyChange('all');
              onFrequencyChange('all');
            }}
            className="text-[12.5px] font-semibold text-[#B91C1C] hover:underline cursor-pointer whitespace-nowrap"
          >
            রিসেট
          </button>
        ) : null}
      </div>
    </div>
  );
}
