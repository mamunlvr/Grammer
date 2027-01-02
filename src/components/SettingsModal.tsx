import { Check, Moon, Palette, Printer, RotateCcw, Settings, Sun, Type, X } from 'lucide-react';
import {
  PRINT_TEMPLATE_OPTIONS,
  useSettings,
  type PrintMargins,
  type PrintPageSize,
  type ReadingFontScale,
} from '../utils/settingsContext';
import { useTheme } from '../utils/themeContext';

export function SettingsModal() {
  const {
    settings,
    updateSettings,
    resetSettings,
    isSettingsOpen,
    closeSettings,
    triggerPrint,
  } = useSettings();
  const { theme, setTheme } = useTheme();

  if (!isSettingsOpen) return null;

  const activeTemplate =
    PRINT_TEMPLATE_OPTIONS.find((o) => o.id === settings.printTemplate) ||
    PRINT_TEMPLATE_OPTIONS[0];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/50 backdrop-blur-[2px]"
      onClick={closeSettings}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[680px] max-h-[90vh] flex flex-col rounded-2xl border border-[#CBD5E1] dark:border-[#253347] bg-white dark:bg-[#151D2A] shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E2E4E9] dark:border-[#253347] bg-[#FAFAF8] dark:bg-[#111827] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-lg bg-[#EFF6FF] dark:bg-blue-950/60 text-[#1E3A8A] dark:text-blue-300 border border-[#BFDBFE] dark:border-blue-800">
              <Settings className="w-5 h-5" />
            </span>
            <div>
              <h2
                id="settings-modal-title"
                className="text-[19px] sm:text-[20px] font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-snug"
              >
                অ্যাপ ও প্রিন্ট টেম্পলেট সেটিংস
              </h2>
              <p className="text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                আপনার সব পছন্দ ব্রাউজারে স্বয়ংক্রিয়ভাবে সংরক্ষিত থাকে এবং সব প্রিন্ট জায়গায় কার্যকর হয়।
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeSettings}
            aria-label="বন্ধ করুন"
            className="p-2 rounded-lg text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-white hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* 1. Print Template Selection */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[15.5px] font-bold text-[#0F172A] dark:text-[#F8FAFC] inline-flex items-center gap-1.5">
                <Palette className="w-4 h-4 text-[#1E3A8A] dark:text-blue-400" />
                <span>১. প্রিন্ট ও PDF টেম্পলেট (ডিফল্ট: প্রিমিয়াম সাদা-কালো)</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PRINT_TEMPLATE_OPTIONS.map((opt) => {
                const selected = settings.printTemplate === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateSettings({ printTemplate: opt.id })}
                    className={`text-left p-3 rounded-xl border-2 transition-all cursor-pointer flex flex-col gap-2.5 ${
                      selected
                        ? 'border-[#1E3A8A] bg-[#EFF6FF]/60 dark:bg-blue-950/35 dark:border-blue-400 shadow-sm'
                        : 'border-[#E2E4E9] dark:border-[#253347] bg-[#FAFAF8] dark:bg-[#111827] hover:border-[#94A3B8]'
                    }`}
                  >
                    {/* Realistic Miniature Page Preview */}
                    <div
                      className={`w-full h-20 rounded-md border overflow-hidden flex flex-col bg-white ${
                        opt.id === 'premium_color'
                          ? 'border-[#1E3A8A]'
                          : opt.id === 'premium_bw'
                            ? 'border-[#0F172A]'
                            : 'border-[#94A3B8]'
                      }`}
                    >
                      <div
                        className={`h-5 px-2 flex items-center justify-between text-[8px] font-bold ${
                          opt.id === 'premium_color'
                            ? 'bg-gradient-to-r from-[#1E3A8A] to-[#0F766E] text-white'
                            : opt.id === 'premium_bw'
                              ? 'bg-[#0F172A] text-white'
                              : 'bg-white text-[#0F172A] border-b border-[#94A3B8]'
                        }`}
                      >
                        <span>RULES</span>
                        <span>A4</span>
                      </div>
                      <div className="flex-1 p-1.5 space-y-1">
                        <div className="flex items-center gap-1">
                          <span
                            className={`w-3 h-3 rounded-[2px] text-[6px] font-bold flex items-center justify-center ${
                              opt.id === 'premium_color'
                                ? 'bg-[#1E3A8A] text-white'
                                : opt.id === 'premium_bw'
                                  ? 'bg-[#0F172A] text-white'
                                  : 'border border-[#475569] text-[#0F172A]'
                            }`}
                          >
                            1
                          </span>
                          <span className="h-1.5 flex-1 rounded bg-[#CBD5E1]" />
                        </div>
                        <div
                          className={`h-3 w-full rounded-[2px] border ${
                            opt.id === 'premium_color'
                              ? 'bg-[#EFF6FF] border-[#93C5FD]'
                              : opt.id === 'premium_bw'
                                ? 'bg-[#F3F4F6] border-[#9CA3AF]'
                                : 'bg-white border-[#CBD5E1]'
                          }`}
                        />
                        <div
                          className={`h-2.5 w-5/6 rounded-[2px] ${
                            opt.id === 'premium_color'
                              ? 'bg-[#F0FDFA] border border-[#99F6E4]'
                              : opt.id === 'premium_bw'
                                ? 'bg-[#F8FAFC]'
                                : 'bg-white'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[14px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                          {opt.nameBn}
                        </span>
                        {selected ? (
                          <span className="w-5 h-5 rounded-full bg-[#1E3A8A] text-white inline-flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                        ) : null}
                      </div>
                      <p className="text-[12px] text-[#475569] dark:text-[#94A3B8] leading-snug">
                        {opt.descBn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Page Layout & Fine Print Font Size */}
          <section className="space-y-4 pt-4 border-t border-[#EEF0F3] dark:border-[#253347]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-[13.5px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  কাগজের মাপ (Page Size)
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['A4', 'Letter'] as PrintPageSize[]).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => updateSettings({ printPageSize: sz })}
                      className={`py-1.5 rounded-lg border text-[13px] font-en font-semibold cursor-pointer transition-colors ${
                        settings.printPageSize === sz
                          ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                          : 'bg-white dark:bg-[#111827] text-[#334155] dark:text-[#CBD5E1] border-[#D8DCE3] dark:border-[#253347]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[13.5px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  পৃষ্ঠার মার্জিন (Margin)
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {(
                    [
                      ['compact', 'ছোট'],
                      ['normal', 'মাঝারি'],
                      ['spacious', 'বড়'],
                    ] as Array<[PrintMargins, string]>
                  ).map(([val, lbl]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => updateSettings({ printMargins: val })}
                      className={`py-1.5 rounded-lg border text-[12.5px] font-semibold cursor-pointer transition-colors ${
                        settings.printMargins === val
                          ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                          : 'bg-white dark:bg-[#111827] text-[#334155] dark:text-[#CBD5E1] border-[#D8DCE3] dark:border-[#253347]'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2.5 p-3.5 rounded-xl border border-[#E2E4E9] dark:border-[#253347] bg-[#FAFAF8] dark:bg-[#111827]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-[13.5px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  প্রিন্ট ফন্ট সাইজ কাস্টমাইজ করুন
                </label>
                <span className="font-en text-[13px] font-bold px-2 py-0.5 rounded bg-[#EFF6FF] dark:bg-blue-950/60 text-[#1E3A8A] dark:text-blue-300 tabular-nums">
                  {settings.printFontPt} pt
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => updateSettings({ printFontPt: Math.max(7, settings.printFontPt - 0.5) })}
                  className="w-8 h-8 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#151D2A] text-[#0F172A] dark:text-white font-bold text-[16px] cursor-pointer"
                  aria-label="ফন্ট ছোট করুন"
                >
                  −
                </button>
                <input
                  type="range"
                  min={7}
                  max={16}
                  step={0.5}
                  value={settings.printFontPt}
                  onChange={(e) => updateSettings({ printFontPt: Number(e.target.value) })}
                  className="flex-1 accent-[#1E3A8A] cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => updateSettings({ printFontPt: Math.min(16, settings.printFontPt + 0.5) })}
                  className="w-8 h-8 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#151D2A] text-[#0F172A] dark:text-white font-bold text-[16px] cursor-pointer"
                  aria-label="ফন্ট বড় করুন"
                >
                  +
                </button>
              </div>

              <div className="grid grid-cols-4 gap-1.5">
                {(
                  [
                    [8.5, 'ছোট'],
                    [10.5, 'স্বাভাবিক'],
                    [12.5, 'বড়'],
                    [14, 'খুব বড়'],
                  ] as Array<[number, string]>
                ).map(([pt, lbl]) => (
                  <button
                    key={pt}
                    type="button"
                    onClick={() => updateSettings({ printFontPt: pt })}
                    className={`py-1 rounded-md border text-[12px] font-semibold cursor-pointer transition-colors ${
                      settings.printFontPt === pt
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-white dark:bg-[#151D2A] text-[#334155] dark:text-[#CBD5E1] border-[#D8DCE3] dark:border-[#253347]'
                    }`}
                  >
                    {lbl} ({pt})
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 3. Print Content & Border Visibility Toggles */}
          <section className="space-y-3 pt-4 border-t border-[#EEF0F3] dark:border-[#253347]">
            <h3 className="text-[14.5px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              ২. প্রিন্টে কী কী থাকবে (বর্ডার, বাংলা ও ব্যাখ্যা)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(
                [
                  [
                    'printShowBorders',
                    'কার্ড ও পেজ বর্ডার রাখুন',
                    'চালু থাকলে বক্স বর্ডার, বন্ধ থাকলে পরিষ্কার মার্জিন ও হালকা দাগ',
                  ],
                  ['printShowHeaderBanner', 'শিরোনাম ব্যানার রাখুন', 'উপরের মূল শিরোনাম বক্স'],
                  ['printShowBangla', 'বাংলা অর্থ রাখুন', 'প্রশ্ন ও উত্তরের বাংলা অনুবাদ'],
                  ['printShowExplanations', 'ব্যাখ্যা রাখুন', 'নিয়মের মূল ব্যাখ্যা, ইঙ্গিত ও সতর্কতা'],
                ] as const
              ).map(([key, label, sub]) => {
                const checked = settings[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => updateSettings({ [key]: !checked })}
                    className={`text-left p-3 rounded-lg border transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                      checked
                        ? 'bg-[#ECFDF5]/70 border-[#6EE7B7] dark:bg-emerald-950/35 dark:border-emerald-700'
                        : 'bg-[#F8FAFC] border-[#E2E4E9] dark:bg-[#111827] dark:border-[#253347]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        {label}
                      </div>
                      <div className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8]">
                        {sub}
                      </div>
                    </div>
                    <span
                      className={`mt-0.5 shrink-0 w-9 h-5 rounded-full transition-colors p-0.5 flex items-center ${
                        checked ? 'bg-[#059669] justify-end' : 'bg-[#CBD5E1] dark:bg-slate-600 justify-start'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full bg-white shadow-sm block" />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Miniature Print Preview */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                <span className="font-semibold">প্রিন্ট প্রিভিউ (যেমন দেখাবে কাগজে)</span>
                <span className="font-en">
                  {settings.printPageSize} · {settings.printFontPt}pt ·{' '}
                  {settings.printShowBorders ? 'Border ON' : 'No Border'}
                </span>
              </div>
              <div
                className={`rounded-lg bg-white text-[#111111] p-3 transition-all ${
                  settings.printShowBorders
                    ? settings.printTemplate === 'premium_color'
                      ? 'border-2 border-[#1E3A8A]'
                      : settings.printTemplate === 'premium_bw'
                        ? 'border-2 border-[#000000]'
                        : 'border border-[#666666]'
                    : 'border border-dashed border-[#CBD5E1]'
                }`}
              >
                {settings.printShowHeaderBanner ? (
                  <div
                    className={`px-2.5 py-1 mb-2 font-en font-bold text-[11px] ${
                      settings.printTemplate === 'premium_color'
                        ? 'bg-gradient-to-r from-[#1E3A8A] to-[#0F766E] text-white rounded'
                        : settings.printTemplate === 'premium_bw'
                          ? 'bg-[#111111] text-white'
                          : 'bg-white text-[#000000] border border-[#000000]'
                    }`}
                  >
                    SSC ENGLISH GRAMMAR — RULES SHEET
                  </div>
                ) : null}
                <div
                  className={`space-y-1 ${
                    settings.printShowBorders
                      ? settings.printTemplate === 'premium_color'
                        ? 'p-2 rounded border border-[#93C5FD] border-l-4 border-l-[#0F766E]'
                        : settings.printTemplate === 'premium_bw'
                          ? 'p-2 border border-[#666666] border-l-4 border-l-[#000000]'
                          : 'p-2 border border-[#666666]'
                      : 'py-1.5 border-b border-[#94A3B8]'
                  }`}
                  style={{ fontSize: `${Math.max(9.5, Math.min(16, settings.printFontPt))}px` }}
                >
                  <div className="font-en font-bold leading-snug">
                    1. By + V-ing → Sub + can + V1
                  </div>
                  {settings.printShowBangla ? (
                    <div className="text-[#334155] leading-snug">
                      বাংলা অর্থ: কঠোর পরিশ্রম করে সে সফল হতে পারে।
                    </div>
                  ) : null}
                  {settings.printShowExplanations ? (
                    <div
                      className={`px-1.5 py-0.5 leading-snug ${
                        settings.printTemplate === 'premium_color'
                          ? 'bg-[#EFF6FF] text-[#1E3A8A]'
                          : settings.printTemplate === 'premium_bw'
                            ? 'bg-[#F2F2F2] text-[#111111]'
                            : 'bg-white text-[#000000]'
                      }`}
                    >
                      ব্যাখ্যা: কাজের মাধ্যমে ফলাফল বোঝাতে By + V-ing বসে।
                    </div>
                  ) : null}
                </div>
                {!settings.printShowBorders ? (
                  <div className="pt-1.5 font-en font-bold text-[11px] text-[#334155]">
                    2. Without + V-ing → Unless + Sub...
                  </div>
                ) : null}
              </div>
            </div>
          </section>

          {/* 4. On-Screen Reading Preferences */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#EEF0F3] dark:border-[#253347]">
            <div className="space-y-2">
              <label className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                <Type className="w-4 h-4 text-[#0F766E]" />
                <span>স্ক্রিনে পড়ার ফন্ট সাইজ</span>
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    ['normal', 'স্বাভাবিক'],
                    ['large', 'বড়'],
                    ['xlarge', 'অনেক বড়'],
                  ] as Array<[ReadingFontScale, string]>
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => updateSettings({ readingFontScale: val })}
                    className={`py-1.5 rounded-lg border text-[13px] font-semibold cursor-pointer transition-colors ${
                      settings.readingFontScale === val
                        ? 'bg-[#0F766E] text-white border-[#0F766E]'
                        : 'bg-white dark:bg-[#111827] text-[#334155] dark:text-[#CBD5E1] border-[#D8DCE3] dark:border-[#253347]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[14px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                পড়ার থিম (Theme Mode)
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`py-1.5 px-3 rounded-lg border text-[13px] font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5 transition-colors ${
                    theme === 'light'
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-white dark:bg-[#111827] text-[#334155] dark:text-[#CBD5E1] border-[#D8DCE3] dark:border-[#253347]'
                  }`}
                >
                  <Sun className="w-4 h-4" />
                  <span>লাইট মোড</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`py-1.5 px-3 rounded-lg border text-[13px] font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5 transition-colors ${
                    theme === 'dark'
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-white dark:bg-[#111827] text-[#334155] dark:text-[#CBD5E1] border-[#D8DCE3] dark:border-[#253347]'
                  }`}
                >
                  <Moon className="w-4 h-4" />
                  <span>ডার্ক মোড</span>
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-[#E2E4E9] dark:border-[#253347] bg-[#FAFAF8] dark:bg-[#111827] flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={resetSettings}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8DCE3] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[13px] font-semibold text-[#475569] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>ডিফল্ট রিসেট</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                closeSettings();
                triggerPrint(settings.printTemplate);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13.5px] font-bold text-white cursor-pointer transition-colors ${
                settings.printTemplate === 'premium_color'
                  ? 'bg-gradient-to-r from-[#1E3A8A] to-[#0F766E] hover:opacity-95'
                  : 'bg-[#0F172A] hover:bg-[#1E293B]'
              }`}
            >
              <Printer className="w-4 h-4" />
              <span>{activeTemplate.nameBn} এ প্রিন্ট</span>
            </button>
            <button
              type="button"
              onClick={closeSettings}
              className="px-4 py-2 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-[13.5px] font-bold cursor-pointer"
            >
              সম্পন্ন
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
