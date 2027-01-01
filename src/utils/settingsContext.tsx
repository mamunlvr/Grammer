import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type PrintTemplateId = 'premium_bw' | 'premium_color' | 'simple_bw';
export type PrintPageSize = 'A4' | 'Letter';
export type PrintMargins = 'compact' | 'normal' | 'spacious';
export type PrintFontSize = 'small' | 'medium' | 'large';
export type ReadingFontScale = 'normal' | 'large' | 'xlarge';

export interface AppSettings {
  printTemplate: PrintTemplateId;
  printPageSize: PrintPageSize;
  printMargins: PrintMargins;
  printFontSize: PrintFontSize;
  printShowExplanations: boolean;
  printShowBangla: boolean;
  printShowHeaderBanner: boolean;
  readingFontScale: ReadingFontScale;
}

export const DEFAULT_SETTINGS: AppSettings = {
  printTemplate: 'premium_bw',
  printPageSize: 'A4',
  printMargins: 'normal',
  printFontSize: 'medium',
  printShowExplanations: true,
  printShowBangla: true,
  printShowHeaderBanner: true,
  readingFontScale: 'normal',
};

export interface PrintTemplateOption {
  id: PrintTemplateId;
  nameBn: string;
  nameEn: string;
  shortLabelBn: string;
  descBn: string;
  accentHex: string;
}

export const PRINT_TEMPLATE_OPTIONS: PrintTemplateOption[] = [
  {
    id: 'premium_bw',
    nameBn: 'প্রিমিয়াম সাদা-কালো',
    nameEn: 'Premium B&W',
    shortLabelBn: 'প্রিমিয়াম B&W',
    descBn: 'বইয়ের মতো গাঢ় কালো ব্যানার, ডাবল বর্ডার ও স্পষ্ট ধূসর ছক — যেকোনো লেজার/ফটোকপি প্রিন্টারে ঝকঝকে।',
    accentHex: '#0F172A',
  },
  {
    id: 'premium_color',
    nameBn: 'প্রিমিয়াম কালারফুল',
    nameEn: 'Premium Colorful',
    shortLabelBn: 'কালারফুল',
    descBn: 'রয়্যাল ইন্ডিগো, টিল ও অ্যাম্বার রঙিন হাইলাইট, রঙিন ব্যাজ ও স্ট্রাকচার বক্স — PDF ও রঙিন প্রিন্টের জন্য সেরা।',
    accentHex: '#1E3A8A',
  },
  {
    id: 'simple_bw',
    nameBn: 'সাধারণ সাদা-কালো',
    nameEn: 'Simple B&W',
    shortLabelBn: 'সাধারণ B&W',
    descBn: 'অতিরিক্ত শেড ছাড়া হালকা সাদামাটা ছাপ — কম কালিতে দ্রুত প্রিন্টের জন্য।',
    accentHex: '#475569',
  },
];

const MARGIN_MM: Record<PrintMargins, string> = {
  compact: '7mm',
  normal: '12mm',
  spacious: '16mm',
};

const STORAGE_KEY = 'ssc_app_settings_v1';

interface AndroidPrintBridge {
  isAvailable?: () => boolean;
  printPage?: (jobName: string, pageSize: string, isColor: boolean) => void;
  printHtml?: (html: string, jobName: string, pageSize: string, isColor: boolean) => void;
}

function getAndroidPrintBridge(): AndroidPrintBridge | null {
  if (typeof window === 'undefined') return null;
  const candidate = (window as Window & { AndroidPrint?: AndroidPrintBridge }).AndroidPrint;
  if (!candidate || typeof candidate.printPage !== 'function') return null;
  return candidate;
}

export function hasNativeAndroidPrint(): boolean {
  return getAndroidPrintBridge() !== null;
}

export function printCurrentPageWithSettings(effective: AppSettings, jobName?: string) {
  const bridge = getAndroidPrintBridge();
  const safeName = jobName || (typeof document !== 'undefined' && document.title) || 'SSC English Grammar';
  const isColor = effective.printTemplate === 'premium_color';
  if (bridge?.printPage) {
    bridge.printPage(safeName, effective.printPageSize, isColor);
    return;
  }
  window.print();
}

export function printHtmlDocumentWithSettings(
  html: string,
  effective: AppSettings,
  jobName?: string,
  fallbackWin?: Window | null,
) {
  const bridge = getAndroidPrintBridge();
  const safeName = jobName || 'Rules of Changing Structural Sentences';
  const isColor = effective.printTemplate === 'premium_color';
  if (bridge?.printHtml) {
    bridge.printHtml(html, safeName, effective.printPageSize, isColor);
    return;
  }
  if (fallbackWin) {
    fallbackWin.focus();
    fallbackWin.print();
  } else {
    window.print();
  }
}

interface SettingsContextValue {
  settings: AppSettings;
  updateSettings: (partial: Partial<AppSettings>) => void;
  resetSettings: () => void;
  isSettingsOpen: boolean;
  openSettings: () => void;
  closeSettings: () => void;
  triggerPrint: (
    overrideTemplate?: PrintTemplateId,
    customPrintFn?: (effective: AppSettings) => void,
    jobName?: string,
  ) => void;
}

const SettingsContext = createContext<SettingsContextValue>({
  settings: DEFAULT_SETTINGS,
  updateSettings: () => {},
  resetSettings: () => {},
  isSettingsOpen: false,
  openSettings: () => {},
  closeSettings: () => {},
  triggerPrint: () => {},
});

function applySettingsToDom(s: AppSettings) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-print-template', s.printTemplate);
  root.setAttribute('data-print-font', s.printFontSize);
  root.setAttribute('data-print-explanations', s.printShowExplanations ? 'show' : 'hide');
  root.setAttribute('data-print-bangla', s.printShowBangla ? 'show' : 'hide');
  root.setAttribute('data-print-banner', s.printShowHeaderBanner ? 'show' : 'hide');
  root.setAttribute('data-reading-scale', s.readingFontScale);

  const pageSize = s.printPageSize === 'Letter' ? 'letter portrait' : 'A4 portrait';
  const margin = MARGIN_MM[s.printMargins];
  let styleEl = document.getElementById('dynamic-print-page-style') as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'dynamic-print-page-style';
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = `@media print { @page { size: ${pageSize}; margin: ${margin}; } }`;
}

/**
 * Injects print template styling directly into a same-origin iframe document
 * (used for printing the original 15-page HTML rules document with the chosen template).
 */
export function applyTemplateToIframe(win: Window | null | undefined, settings: AppSettings) {
  if (!win) return;
  try {
    const doc = win.document;
    if (!doc?.head) return;
    let styleEl = doc.getElementById('ssc-tpl-override') as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = doc.createElement('style');
      styleEl.id = 'ssc-tpl-override';
      doc.head.appendChild(styleEl);
    }
    const pageSize = settings.printPageSize === 'Letter' ? 'letter portrait' : 'A4 portrait';
    const fontScale =
      settings.printFontSize === 'small'
        ? '10.2pt'
        : settings.printFontSize === 'large'
          ? '12.4pt'
          : '11.5pt';
    const bannerCss = settings.printShowHeaderBanner ? '' : 'h1 { display: none !important; }';

    const colorCss =
      settings.printTemplate === 'premium_color'
        ? `
          .frame { border-color: #1E3A8A !important; outline-color: #0F766E !important; }
          .folio { background: #1E3A8A !important; color: #FFFFFF !important; }
          h1 { background: linear-gradient(90deg, #1E3A8A 0%, #0F766E 100%) !important; color: #FFFFFF !important; border-radius: 3pt !important; }
          h2:before, h2:after { border-top-color: #1E3A8A !important; }
          h2 span { background: #0F766E !important; color: #FFFFFF !important; }
          h3 { border-bottom-color: #1E3A8A !important; color: #1E3A8A !important; }
          .mk { background: #1E3A8A !important; color: #FFFFFF !important; }
          .star > .mk, .letter > .mk, .def > .mk { background: #EFF6FF !important; color: #1E3A8A !important; border-color: #1E3A8A !important; }
          .ex { background: #F0FDFA !important; border-left: 2.8pt solid #0F766E !important; }
          table { border-color: #1E3A8A !important; }
          th { background: #1E3A8A !important; color: #FFFFFF !important; border-color: #93C5FD !important; }
          td { border-color: #BFDBFE !important; }
          tbody tr:nth-child(even) { background: #EFF6FF !important; }
        `
        : settings.printTemplate === 'simple_bw'
          ? `
            * { background: #FFFFFF !important; color: #000000 !important; box-shadow: none !important; }
            .frame { border: 0.8pt solid #666666 !important; outline: none !important; }
            .folio { background: #FFFFFF !important; color: #000000 !important; border: 0.7pt solid #666666 !important; border-bottom: 0 !important; }
            h1 { background: #FFFFFF !important; color: #000000 !important; border: 1pt solid #333333 !important; }
            h2:before, h2:after { border-top: 1pt solid #666666 !important; }
            h2 span { background: #FFFFFF !important; color: #000000 !important; border: 0.8pt solid #333333 !important; }
            .mk { background: #FFFFFF !important; color: #000000 !important; border: 0.8pt solid #333333 !important; }
            .ex { background: #FFFFFF !important; border-left: 1.5pt solid #666666 !important; }
            table, th, td { border-color: #666666 !important; }
            th { background: #FFFFFF !important; color: #000000 !important; font-weight: 700 !important; }
          `
          : `
            .frame { border: 1.6pt solid #000000 !important; outline: 0.5pt solid #000000 !important; }
            .folio { background: #000000 !important; color: #FFFFFF !important; }
            h1 { background: #000000 !important; color: #FFFFFF !important; }
            h2 span { background: #000000 !important; color: #FFFFFF !important; }
            .mk { background: #000000 !important; color: #FFFFFF !important; }
            .ex { background: #F2F2F2 !important; border-left: 2.4pt solid #000000 !important; }
            th { background: #000000 !important; color: #FFFFFF !important; }
            tbody tr:nth-child(even) { background: #F0F0F0 !important; }
          `;

    styleEl.textContent = `@media print { @page { size: ${pageSize}; margin: 0; } * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } .body { font-size: ${fontScale} !important; } ${bannerCss} ${colorCss} }`;
  } catch {
    // ignore cross-origin restrictions if any
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(() => {
    if (typeof window === 'undefined') return DEFAULT_SETTINGS;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_SETTINGS;
      const parsed = JSON.parse(raw) as Partial<AppSettings>;
      return { ...DEFAULT_SETTINGS, ...parsed };
    } catch {
      return DEFAULT_SETTINGS;
    }
  });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    applySettingsToDom(settings);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore storage quota errors
    }
  }, [settings]);

  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const openSettings = useCallback(() => setIsSettingsOpen(true), []);
  const closeSettings = useCallback(() => setIsSettingsOpen(false), []);

  const triggerPrint = useCallback(
    (
      overrideTemplate?: PrintTemplateId,
      customPrintFn?: (effective: AppSettings) => void,
      jobName?: string,
    ) => {
      const effective: AppSettings = overrideTemplate
        ? { ...settings, printTemplate: overrideTemplate }
        : settings;
      if (overrideTemplate && overrideTemplate !== settings.printTemplate) {
        setSettings((prev) => ({ ...prev, printTemplate: overrideTemplate }));
      }
      applySettingsToDom(effective);
      window.setTimeout(() => {
        if (customPrintFn) {
          customPrintFn(effective);
        } else {
          printCurrentPageWithSettings(effective, jobName);
        }
      }, 120);
    },
    [settings],
  );

  const value = useMemo<SettingsContextValue>(
    () => ({
      settings,
      updateSettings,
      resetSettings,
      isSettingsOpen,
      openSettings,
      closeSettings,
      triggerPrint,
    }),
    [settings, updateSettings, resetSettings, isSettingsOpen, openSettings, closeSettings, triggerPrint],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  return useContext(SettingsContext);
}
