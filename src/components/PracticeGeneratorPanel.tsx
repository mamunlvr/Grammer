import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Loader2, RefreshCw, Sparkles, X } from 'lucide-react';
import { getApiUrl, isNativeOfflineApi, NATIVE_API_MISSING_MESSAGE } from '../utils/apiUrl';
import {
  generateOfflinePractice,
  type OfflinePracticeCandidate,
} from '../utils/offlinePracticeEngine';

export interface GeneratedPractice {
  questionEn: string;
  answerEn: string;
  shortAnswer: string;
  questionBn: string;
  answerBn: string;
  keyHintBn: string;
  explanationBn: string;
}

export interface PracticeRequestContext {
  topicTitle: string;
  ruleCode: string;
  ruleTitle: string;
  ruleFormula: string;
  directionLabel?: string;
  sampleQuestion: string;
  sampleAnswer: string;
}

interface PracticeGeneratorPanelProps {
  context: PracticeRequestContext;
  fallbackExamples?: OfflinePracticeCandidate[];
  accentText?: string;
  compactButtonLabel?: string;
  defaultShowAnswer?: boolean;
  inlineTrigger?: boolean;
  autoGenerateOnMount?: boolean;
  onClosePanel?: () => void;
}

export function PracticeGeneratorPanel({
  context,
  fallbackExamples,
  accentText = 'text-[#1E3A8A]',
  compactButtonLabel,
  defaultShowAnswer = false,
  inlineTrigger = false,
  autoGenerateOnMount = false,
  onClosePanel,
}: PracticeGeneratorPanelProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [practice, setPractice] = useState<GeneratedPractice | null>(null);
  const [source, setSource] = useState<'ai' | 'offline'>('ai');
  const [showAnswer, setShowAnswer] = useState(defaultShowAnswer);
  const [open, setOpen] = useState(autoGenerateOnMount);
  const mountedRunRef = useRef(false);
  const usedOfflineKeysRef = useRef<Set<string>>(new Set());
  const lastOfflineKeyRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    usedOfflineKeysRef.current.clear();
    lastOfflineKeyRef.current = undefined;
  }, [context.ruleCode, context.sampleQuestion]);

  const tryOfflineFallback = (variationMode: 'same_rule' | 'alt_angle'): boolean => {
    const result = generateOfflinePractice(
      context,
      fallbackExamples,
      variationMode,
      usedOfflineKeysRef.current,
      lastOfflineKeyRef.current,
    );
    if (!result) return false;
    lastOfflineKeyRef.current = result.questionEn.toLowerCase().replace(/\s+/g, ' ').trim();
    setSource('offline');
    setPractice(result);
    setError('');
    return true;
  };

  const generate = async (variationMode: 'same_rule' | 'alt_angle') => {
    setOpen(true);
    setLoading(true);
    setError('');
    setShowAnswer(defaultShowAnswer);

    if (isNativeOfflineApi()) {
      const ok = tryOfflineFallback(variationMode);
      if (!ok) {
        setError(NATIVE_API_MISSING_MESSAGE);
        setPractice(null);
      }
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 30000);
    try {
      const res = await fetch(getApiUrl('/api/generate-practice'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...context, variationMode }),
        signal: controller.signal,
      });
      const text = await res.text();
      let data: { practice?: GeneratedPractice; error?: string } | null = null;
      try {
        data = text ? (JSON.parse(text) as { practice?: GeneratedPractice; error?: string }) : null;
      } catch {
        data = null;
      }
      if (!res.ok || !data?.practice) {
        if (!tryOfflineFallback(variationMode)) {
          setError(data?.error || 'নতুন অনুশীলন তৈরি করা যায়নি। আবার চেষ্টা করুন।');
          setPractice(null);
        }
      } else {
        setSource('ai');
        setPractice(data.practice);
      }
    } catch (err: unknown) {
      if (!tryOfflineFallback(variationMode)) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          setError('সময় বেশি লাগায় অনুরোধটি বাতিল হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
        } else {
          setError('সার্ভারের সাথে সংযোগ পাওয়া যায়নি। একটু পর আবার চেষ্টা করুন।');
        }
        setPractice(null);
      }
    } finally {
      window.clearTimeout(timer);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (autoGenerateOnMount && !mountedRunRef.current) {
      mountedRunRef.current = true;
      void generate('same_rule');
    }
  }, [autoGenerateOnMount]);

  if (!open) {
    if (inlineTrigger) {
      return (
        <button
          type="button"
          onClick={() => generate('same_rule')}
          className={`no-print inline-flex items-center gap-1.5 text-[13px] font-semibold px-3 py-1.5 rounded-md border border-[#1E3A8A]/30 bg-[#EFF6FF] hover:bg-[#DBEAFE] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${accentText}`}
          title="এই নিয়ম ও দিক অনুযায়ী নতুন উদাহরণ ও উত্তর তৈরি করুন"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{compactButtonLabel || 'অনুশীলন'}</span>
        </button>
      );
    }
    return (
      <div className="no-print px-4 sm:px-5 py-2 border-t border-[#EEF0F3] bg-[#FCFCFA] flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => generate('same_rule')}
          className={`inline-flex items-center gap-1.5 text-[13px] font-semibold px-2.5 py-1 rounded-md border border-[#D8DCE3] bg-white hover:bg-[#F8FAFC] transition-colors cursor-pointer ${accentText}`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{compactButtonLabel || 'অনুশীলন তৈরি (একই নিয়ম)'}</span>
        </button>
        <button
          type="button"
          onClick={() => generate('alt_angle')}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium px-2.5 py-1 rounded-md border border-[#E2E4E9] bg-white text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>ভিন্ন ধরন</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className={`no-print ${
        inlineTrigger || autoGenerateOnMount
          ? 'mt-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 sm:p-4 space-y-3'
          : 'border-t border-[#CBD5E1] bg-[#F8FAFC] p-4 sm:p-5 space-y-3'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5 text-[13.5px] font-bold text-[#0F172A]">
          <Sparkles className={`w-4 h-4 ${accentText}`} />
          <span>নতুন অনুশীলন প্রশ্ন ({context.ruleCode})</span>
          {practice ? (
            <span
              className={`text-[11px] font-semibold px-1.5 py-0.5 rounded border ${
                source === 'ai'
                  ? 'bg-[#EFF6FF] text-[#1E3A8A] border-[#BFDBFE]'
                  : 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]'
              }`}
            >
              {source === 'ai' ? 'AI অনুশীলন' : 'অফলাইন অনুশীলন'}
            </span>
          ) : null}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={loading}
            onClick={() => generate('same_rule')}
            className="inline-flex items-center gap-1 text-[12.5px] font-medium px-2.5 py-1 rounded border border-[#D8DCE3] bg-white text-[#334155] hover:bg-[#F1F5F9] disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>আরেকটি</span>
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => generate('alt_angle')}
            className="inline-flex items-center gap-1 text-[12.5px] font-medium px-2.5 py-1 rounded border border-[#D8DCE3] bg-white text-[#334155] hover:bg-[#F1F5F9] disabled:opacity-50 cursor-pointer"
          >
            <span>ভিন্ন ধরন</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onClosePanel?.();
            }}
            aria-label="বন্ধ করুন"
            className="p-1 rounded text-[#64748B] hover:text-[#0F172A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-[14.5px] text-[#475569] py-2">
          <Loader2 className={`w-4 h-4 animate-spin ${accentText}`} />
          <span>এই একই নিয়ম অনুযায়ী নতুন প্রশ্ন ও ব্যাখ্যা তৈরি হচ্ছে...</span>
        </div>
      ) : error ? (
        <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-[14px] text-[#991B1B]">
          {error}
        </div>
      ) : practice ? (
        <div className="bg-white border border-[#DFE2E7] rounded-lg p-4 space-y-3">
          <div className="space-y-1.5">
            <p className="font-en text-[18px] font-semibold text-[#0F172A] leading-relaxed">
              {practice.questionEn}
            </p>
            <p className="text-[15.5px] text-[#475569] leading-relaxed">
              <span className="font-bold text-[#64748B] text-[14px] mr-1.5">অর্থ:</span>
              {practice.questionBn}
            </p>
            {practice.keyHintBn ? (
              <p className="text-[14px] text-[#92400E] bg-[#FFFBEB] border border-[#FEF3C7] rounded px-3 py-1.5">
                <span className="font-bold">ইঙ্গিত: </span>
                {practice.keyHintBn}
              </p>
            ) : null}
          </div>

          <div className="pt-2 border-t border-[#EEF0F3]">
            <button
              type="button"
              onClick={() => setShowAnswer((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-[13.5px] font-semibold cursor-pointer transition-colors ${
                showAnswer
                  ? 'bg-white border-[#D8DCE3] text-[#334155]'
                  : 'bg-[#0F172A] border-[#0F172A] text-white hover:bg-[#1E293B]'
              }`}
            >
              {showAnswer ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{showAnswer ? 'উত্তর লুকান' : 'উত্তর ও ব্যাখ্যা দেখুন'}</span>
            </button>
          </div>

          {showAnswer ? (
            <div className="space-y-2 pt-1">
              <p className="font-en text-[18px] font-semibold text-[#0F172A] leading-relaxed">
                <span className={`font-bn text-[14.5px] font-bold mr-2 ${accentText}`}>উত্তর:</span>
                {practice.answerEn}
                {practice.shortAnswer ? (
                  <span className={`ml-2 text-[13.5px] font-bold ${accentText}`}>
                    ({practice.shortAnswer})
                  </span>
                ) : null}
              </p>
              <p className="text-[15.5px] text-[#334155] leading-relaxed">
                <span className="font-bold text-[#64748B] text-[14px] mr-1.5">উত্তরের অর্থ:</span>
                {practice.answerBn}
              </p>
              <p className="text-[15px] text-[#1E293B] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg px-3.5 py-2.5 leading-[1.75]">
                <span className={`font-bold ${accentText}`}>ব্যাখ্যা: </span>
                {practice.explanationBn}
              </p>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
