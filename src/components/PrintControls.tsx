import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Palette, Printer, Settings } from 'lucide-react';
import {
  PRINT_TEMPLATE_OPTIONS,
  useSettings,
  type AppSettings,
  type PrintTemplateId,
} from '../utils/settingsContext';

export function SettingsButton({
  className = '',
  showLabel = false,
}: {
  className?: string;
  showLabel?: boolean;
}) {
  const { openSettings } = useSettings();
  return (
    <button
      type="button"
      onClick={openSettings}
      title="সেটিংস ও প্রিন্ট টেম্পলেট নির্বাচন করুন"
      aria-label="সেটিংস ও প্রিন্ট টেম্পলেট"
      className={`no-print p-1.5 sm:px-2.5 sm:py-1 rounded-md border border-[#D8DCE3] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#475569] dark:text-[#E2E8F0] hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-[#2A374E] transition-colors cursor-pointer inline-flex items-center gap-1.5 text-[13px] font-medium shrink-0 whitespace-nowrap ${className}`}
    >
      <Settings className="w-4 h-4" />
      {showLabel ? (
        <span className="hidden md:inline">সেটিংস</span>
      ) : null}
    </button>
  );
}

interface PrintTemplateButtonProps {
  /** Custom print callback (e.g., printing the 15-page HTML iframe). Defaults to native/browser print. */
  onPrint?: (effective: AppSettings) => void;
  label?: string;
  compact?: boolean;
  variant?: 'icon' | 'outline' | 'solid' | 'teal' | 'text';
  className?: string;
  title?: string;
}

/**
 * Reusable print button with an inline template selector popover so every print
 * location lets the user switch between Premium B&W, Premium Colorful, and Simple B&W
 * before printing / saving PDF.
 */
export function PrintTemplateButton({
  onPrint,
  label = 'প্রিন্ট / PDF',
  compact = false,
  variant = 'outline',
  className = '',
  title = 'টেম্পলেট বেছে নিয়ে প্রিন্ট বা PDF সেভ করুন',
}: PrintTemplateButtonProps) {
  const { settings, updateSettings, triggerPrint, openSettings } = useSettings();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const activeOption =
    PRINT_TEMPLATE_OPTIONS.find((o) => o.id === settings.printTemplate) ||
    PRINT_TEMPLATE_OPTIONS[0];

  const handleChooseAndPrint = (tpl: PrintTemplateId) => {
    setOpen(false);
    triggerPrint(tpl, onPrint, label && label !== 'প্রিন্ট / PDF' ? label : undefined);
  };

  const baseStyle =
    variant === 'solid'
      ? 'bg-[#0F172A] hover:bg-[#1E293B] text-white border border-[#0F172A] font-bold px-3.5 py-2 rounded-lg text-[13.5px]'
      : variant === 'teal'
        ? 'bg-[#0F766E] hover:bg-[#0D9488] text-white border border-[#0F766E] font-bold px-3.5 py-2 rounded-lg text-[13.5px]'
        : variant === 'icon'
          ? 'p-1.5 rounded-md border border-[#D8DCE3] bg-white text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          : variant === 'text'
            ? 'text-[#334155] hover:text-[#0F172A] font-medium text-[13.5px]'
            : 'px-3.5 py-2 rounded-lg border border-[#1E3A8A] bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1E3A8A] text-[13.5px] font-bold';

  return (
    <div ref={wrapRef} className={`no-print relative inline-flex ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        title={title}
        aria-label={title}
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${baseStyle}`}
      >
        <Printer className={variant === 'text' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
        {variant === 'icon' ? (
          <span
            className="w-2 h-2 rounded-full border border-white/60 shrink-0"
            style={{ backgroundColor: activeOption.accentHex }}
            title={`বর্তমান টেম্পলেট: ${activeOption.nameBn}`}
          />
        ) : (
          <>
            <span>{label}</span>
            {!compact ? (
              <span
                className={`text-[11px] font-semibold px-1.5 py-0.2 rounded-full ${
                  variant === 'solid' || variant === 'teal'
                    ? 'bg-white/20 text-white'
                    : 'bg-[#E2E8F0] text-[#334155] dark:bg-slate-700 dark:text-slate-200'
                }`}
              >
                {activeOption.shortLabelBn}
              </span>
            ) : null}
            <ChevronDown className={`w-3.5 h-3.5 opacity-75 transition-transform ${open ? 'rotate-180' : ''}`} />
          </>
        )}
      </button>

      {open ? (
        <div
          role="menu"
          className="fixed sm:absolute right-3 sm:right-0 bottom-3 sm:bottom-auto sm:top-full sm:mt-2 z-50 w-[min(92vw,310px)] rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#151D2A] shadow-xl p-3 space-y-2.5 text-left"
        >
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EEF0F3] dark:border-[#253347]">
            <div className="flex items-center gap-1.5 text-[13.5px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              <Palette className="w-4 h-4 text-[#1E3A8A] dark:text-blue-400" />
              <span>প্রিন্ট টেম্পলেট বেছে নিন</span>
            </div>
            <span className="text-[11.5px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
              {settings.printPageSize}
            </span>
          </div>

          <div className="space-y-1.5">
            {PRINT_TEMPLATE_OPTIONS.map((opt) => {
              const selected = settings.printTemplate === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateSettings({ printTemplate: opt.id })}
                  className={`w-full text-left p-2 rounded-lg border transition-colors cursor-pointer flex items-start gap-2.5 ${
                    selected
                      ? 'border-[#1E3A8A] bg-[#EFF6FF] dark:bg-blue-950/40 dark:border-blue-500'
                      : 'border-[#E2E4E9] dark:border-[#253347] bg-[#FAFAF8] dark:bg-[#111827] hover:border-[#94A3B8]'
                  }`}
                >
                  {/* Mini visual swatch */}
                  <span
                    className={`shrink-0 mt-0.5 w-8 h-9 rounded-[4px] border overflow-hidden flex flex-col ${
                      opt.id === 'premium_color'
                        ? 'border-[#1E3A8A] bg-white'
                        : opt.id === 'premium_bw'
                          ? 'border-[#0F172A] bg-white'
                          : 'border-[#94A3B8] bg-white'
                    }`}
                  >
                    <span
                      className={`h-2.5 w-full block ${
                        opt.id === 'premium_color'
                          ? 'bg-gradient-to-r from-[#1E3A8A] to-[#0F766E]'
                          : opt.id === 'premium_bw'
                            ? 'bg-[#0F172A]'
                            : 'bg-[#E2E8F0] border-b border-[#94A3B8]'
                      }`}
                    />
                    <span className="flex-1 p-1 space-y-1 block">
                      <span
                        className={`block h-1 w-full rounded ${
                          opt.id === 'premium_color' ? 'bg-[#CCFBF1]' : 'bg-[#CBD5E1]'
                        }`}
                      />
                      <span
                        className={`block h-1 w-4/5 rounded ${
                          opt.id === 'premium_color' ? 'bg-[#DBEAFE]' : 'bg-[#E2E8F0]'
                        }`}
                      />
                    </span>
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-1">
                      <span className="text-[13.5px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        {opt.nameBn}
                      </span>
                      {selected ? (
                        <Check className="w-4 h-4 text-[#1E3A8A] dark:text-blue-400 shrink-0" />
                      ) : null}
                    </span>
                    <span className="block text-[11.5px] text-[#475569] dark:text-[#94A3B8] leading-snug mt-0.5">
                      {opt.id === 'premium_color'
                        ? 'রঙিন ব্যানার ও হাইলাইট বক্স'
                        : opt.id === 'premium_bw'
                          ? 'গাঢ় কালো ব্যানার ও বইয়ের মতো ছক'
                          : 'হালকা সাদামাটা কম কালি প্রিন্ট'}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-2 pt-1.5 border-t border-[#EEF0F3] dark:border-[#253347] text-[12px]">
            <div className="grid grid-cols-3 gap-1.5">
              <label className="inline-flex items-center gap-1 text-[#334155] dark:text-[#CBD5E1] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={settings.printShowBangla}
                  onChange={(e) => updateSettings({ printShowBangla: e.target.checked })}
                  className="accent-[#1E3A8A]"
                />
                <span>বাংলা অর্থ</span>
              </label>
              <label className="inline-flex items-center gap-1 text-[#334155] dark:text-[#CBD5E1] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={settings.printShowExplanations}
                  onChange={(e) => updateSettings({ printShowExplanations: e.target.checked })}
                  className="accent-[#1E3A8A]"
                />
                <span>ব্যাখ্যা</span>
              </label>
              <label className="inline-flex items-center gap-1 text-[#334155] dark:text-[#CBD5E1] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={settings.printShowBorders}
                  onChange={(e) => updateSettings({ printShowBorders: e.target.checked })}
                  className="accent-[#1E3A8A]"
                />
                <span>বর্ডার</span>
              </label>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5">
                <span className="text-[#475569] dark:text-[#94A3B8] font-medium">ফন্ট:</span>
                <button
                  type="button"
                  onClick={() => updateSettings({ printFontPt: Math.max(7, settings.printFontPt - 0.5) })}
                  className="w-6 h-6 rounded border border-[#CBD5E1] dark:border-[#334155] bg-[#FAFAF8] dark:bg-[#111827] text-[#0F172A] dark:text-white font-bold leading-none cursor-pointer"
                  aria-label="প্রিন্ট ফন্ট ছোট করুন"
                >
                  −
                </button>
                <span className="font-en font-bold text-[#0F172A] dark:text-white tabular-nums min-w-[38px] text-center">
                  {settings.printFontPt}pt
                </span>
                <button
                  type="button"
                  onClick={() => updateSettings({ printFontPt: Math.min(16, settings.printFontPt + 0.5) })}
                  className="w-6 h-6 rounded border border-[#CBD5E1] dark:border-[#334155] bg-[#FAFAF8] dark:bg-[#111827] text-[#0F172A] dark:text-white font-bold leading-none cursor-pointer"
                  aria-label="প্রিন্ট ফন্ট বড় করুন"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openSettings();
                }}
                className="inline-flex items-center gap-1 text-[#1E3A8A] dark:text-blue-400 font-semibold hover:underline cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>সেটিংস</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleChooseAndPrint(settings.printTemplate)}
            className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-[13.5px] font-bold text-white cursor-pointer transition-colors ${
              settings.printTemplate === 'premium_color'
                ? 'bg-gradient-to-r from-[#1E3A8A] to-[#0F766E] hover:opacity-95'
                : 'bg-[#0F172A] hover:bg-[#1E293B]'
            }`}
          >
            <Printer className="w-4 h-4" />
            <span>{activeOption.nameBn} এ প্রিন্ট / PDF</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
