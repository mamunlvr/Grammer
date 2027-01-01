import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Copy,
  Check,
  Search,
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Shuffle,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import {
  CAUSE_EFFECT_PRESETS,
  WRITING_TOPICS,
  WRITING_TOPIC_COUNTS,
  analyzeCustomTopicLocally,
  findCauseEffectPreset,
  type FitStatus,
  type WritingTopicItem,
} from '../data/writingTopics';
import {
  BAR_CHART_SAMPLE,
  CEREMONY_TOPICS,
  NEGATIVE_ESSENTIAL_VOCAB,
  PIE_CHART_SAMPLE,
  POSITIVE_ESSENTIAL_VOCAB,
  PUBLIC_APPLICATION_TOPICS,
  SCHOOL_APPLICATION_TOPICS,
  STORY_FORMATS,
  WRITING_CATEGORIES,
  capitalizeFirst,
  lowerFirstIfSafe,
  type WritingCategoryId,
  type WritingToneMode,
} from '../data/writingTemplates';
import { TopicDirectoryModal } from './TopicDirectoryModal';
import { ScrollEdgeButton } from './ScrollEdgeButton';
import { PrintTemplateButton, SettingsButton } from './PrintControls';
import { getApiUrl, isNativeOfflineApi, NATIVE_API_MISSING_MESSAGE } from '../utils/apiUrl';

interface WritingStudioProps {
  onBackHome: () => void;
}

interface SlotPhrase {
  en: string;
  bn: string;
}

interface EffectPhrase {
  cue: string;
  en: string;
  bn: string;
}

interface AiEvaluation {
  isMeaningful: boolean;
  fitStatus: FitStatus;
  recommendedTone: WritingToneMode;
  recommendedFormat: string;
  cleanTopic: string;
  topicBn: string;
  headlineEn: string;
  headlineBn: string;
  verdictBn: string;
  meaningfulNoteBn: string;
  sentenceAdjustmentsBn: string[];
  reasons: SlotPhrase[];
  effects: EffectPhrase[];
  benefits: SlotPhrase[];
}

type SlotKind = 'headline' | 'topic' | 'reason' | 'effect' | 'benefit' | 'meta';

const SLOT_STYLE: Record<SlotKind, string> = {
  headline: 'bg-[#EEF2FF] text-[#1E3A8A] border-[#C7D2FE] hover:bg-[#E0E7FF]',
  topic: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A] hover:bg-[#FDE68A]/70',
  reason: 'bg-[#FEE2E2] text-[#991B1B] border-[#FECACA] hover:bg-[#FECACA]/75',
  effect: 'bg-[#EDE9FE] text-[#5B21B6] border-[#DDD6FE] hover:bg-[#DDD6FE]/75',
  benefit: 'bg-[#DCFCE7] text-[#166534] border-[#BBF7D0] hover:bg-[#BBF7D0]/75',
  meta: 'bg-[#E0F2FE] text-[#075985] border-[#BAE6FD] hover:bg-[#BAE6FD]/75',
};

function SlotSpan({
  kind,
  text,
  title,
  onClick,
}: {
  kind: SlotKind;
  text: string;
  title?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title || 'ক্লিক করে পরিবর্তন করুন'}
      className={`inline font-en font-bold px-1.5 py-[1px] mx-[1px] rounded-[4px] border transition-colors cursor-pointer text-left leading-[1.5] ${SLOT_STYLE[kind]}`}
    >
      {text}
    </button>
  );
}

const DEFAULT_POSITIVE_BENEFITS: SlotPhrase[] = [
  { en: 'discipline and self-confidence', bn: 'শৃঙ্খলা ও আত্মবিশ্বাস' },
  { en: 'a sense of duty and moral awareness', bn: 'কর্তব্যবোধ ও নৈতিক সচেতনতা' },
  { en: 'steady personal and national progress', bn: 'ব্যক্তিগত ও জাতীয় অগ্রগতি' },
];

const DEFAULT_NEGATIVE_REASONS: SlotPhrase[] = [
  { en: 'lack of public awareness', bn: 'জনসচেতনতার অভাব' },
  { en: 'weak enforcement of laws', bn: 'আইনের দুর্বল প্রয়োগ' },
  { en: 'moral degradation', bn: 'নৈতিক অবক্ষয়' },
  { en: 'selfishness and negligence', bn: 'স্বার্থপরতা ও অবহেলা' },
  { en: 'lack of proper planning', bn: 'সঠিক পরিকল্পনার অভাব' },
];

const DEFAULT_NEGATIVE_EFFECTS: EffectPhrase[] = [
  { cue: 'It causes', en: 'great public suffering', bn: 'চরম জনদুর্ভোগ' },
  { cue: 'It increases', en: 'social unrest and anxiety', bn: 'সামাজিক অস্থিরতা ও উদ্বেগ' },
  { cue: 'Overall, it ruins', en: 'our peaceful progress', bn: 'আমাদের শান্তিপূর্ণ অগ্রগতি' },
];

function todayReadable(): string {
  try {
    return new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return '15 May 2026';
  }
}

export function WritingStudio({ onBackHome }: WritingStudioProps) {
  const [category, setCategory] = useState<WritingCategoryId>('paragraph');
  const [tone, setTone] = useState<WritingToneMode>('positive');
  const [reportMode, setReportMode] = useState<'cause_effect' | 'ceremony'>('cause_effect');
  const [appMode, setAppMode] = useState<'public' | 'school'>('public');
  const [chartMode, setChartMode] = useState<'bar' | 'pie'>('bar');
  const [chartViewMode, setChartViewMode] = useState<'sample' | 'format'>('sample');
  const [letterMode, setLetterMode] = useState<'letter' | 'email'>('letter');
  const [storyFormatId, setStoryFormatId] = useState<'story-1' | 'story-2' | 'story-3' | 'story-4'>('story-1');

  // Topic & Slot State
  const [topicInput, setTopicInput] = useState('Tree Plantation');
  const [cleanTopic, setCleanTopic] = useState('Tree Plantation');
  const [topicBn, setTopicBn] = useState('বৃক্ষরোপণ');
  const [headlineEn, setHeadlineEn] = useState('The Importance of Tree Plantation');
  const [selectedLibraryTopic, setSelectedLibraryTopic] = useState<WritingTopicItem | null>(
    () => WRITING_TOPICS.find((t) => t.en.toLowerCase() === 'tree plantation') || null,
  );

  // Editable slot arrays
  const [reasons, setReasons] = useState<SlotPhrase[]>(DEFAULT_NEGATIVE_REASONS);
  const [effects, setEffects] = useState<EffectPhrase[]>(DEFAULT_NEGATIVE_EFFECTS);
  const [benefits, setBenefits] = useState<SlotPhrase[]>(DEFAULT_POSITIVE_BENEFITS);

  // Neutral, credit-free meta fields
  const [place, setPlace] = useState('Dhaka');
  const [dateStr, setDateStr] = useState(todayReadable);
  const [witnessName, setWitnessName] = useState('a local social worker');
  const [newspaperName, setNewspaperName] = useState('The Daily Star');
  const [schoolName, setSchoolName] = useState('Ideal High School, Dhaka');
  const [eventActivity, setEventActivity] = useState(CEREMONY_TOPICS[8].defaultActivity);

  // Application fields
  const [publicAppId, setPublicAppId] = useState(PUBLIC_APPLICATION_TOPICS[0].id);
  const [schoolAppId, setSchoolAppId] = useState(SCHOOL_APPLICATION_TOPICS[2].id);
  const [authorityRole, setAuthorityRole] = useState('Chairman / UNO');
  const [villageInfo, setVillageInfo] = useState('Rampur village under Sadar Union');
  const [headRole, setHeadRole] = useState<'Headmaster' | 'Principal'>('Principal');

  // Letter / Dialogue fields
  const [friendName, setFriendName] = useState('Rafi');
  const [friend2Name, setFriend2Name] = useState('Nabil');
  const [senderName, setSenderName] = useState('Tanvir');
  const [receiverEmail, setReceiverEmail] = useState('friend@example.com');
  const [yourAddress, setYourAddress] = useState('Mirpur, Dhaka');

  // Story fields
  const [storyTitle, setStoryTitle] = useState(STORY_FORMATS[0].defaultTitle);
  const [storyCharacter, setStoryCharacter] = useState(STORY_FORMATS[0].defaultCharacter);
  const [storyEvent, setStoryEvent] = useState(STORY_FORMATS[0].defaultEvent);
  const [storyAction, setStoryAction] = useState(STORY_FORMATS[0].defaultAction);
  const [storyTrait, setStoryTrait] = useState(STORY_FORMATS[0].defaultTrait);

  // UI toggles
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [editorExpanded, setEditorExpanded] = useState(false);
  const [showBangla, setShowBangla] = useState(true);
  const [showVocab, setShowVocab] = useState(false);
  const [copied, setCopied] = useState(false);

  // AI Evaluator State
  const [aiStatus, setAiStatus] = useState<'idle' | 'waiting' | 'loading' | 'done' | 'error'>('idle');
  const [aiError, setAiError] = useState('');
  const [aiEval, setAiEval] = useState<AiEvaluation | null>(null);
  const [userTypedCustom, setUserTypedCustom] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const editSectionRef = useRef<HTMLDivElement | null>(null);

  const activeCategoryMeta = WRITING_CATEGORIES.find((c) => c.id === category) || WRITING_CATEGORIES[0];
  const activePublicApp = PUBLIC_APPLICATION_TOPICS.find((a) => a.id === publicAppId) || PUBLIC_APPLICATION_TOPICS[0];
  const activeSchoolApp = SCHOOL_APPLICATION_TOPICS.find((a) => a.id === schoolAppId) || SCHOOL_APPLICATION_TOPICS[0];
  const activeStoryFormat = STORY_FORMATS.find((f) => f.id === storyFormatId) || STORY_FORMATS[0];

  const focusSlotEditor = useCallback(() => {
    setEditorExpanded(true);
    setTimeout(() => {
      editSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }, []);

  // Switch category while preserving clean sensible defaults
  const handleSelectCategory = (nextCat: WritingCategoryId) => {
    setCategory(nextCat);
    setAiEval(null);
    setAiStatus('idle');
    setUserTypedCustom(false);

    if (nextCat === 'report' && reportMode === 'cause_effect') {
      const match = findCauseEffectPreset(topicInput);
      if (!match) {
        const first = CAUSE_EFFECT_PRESETS[0];
        setTopicInput(first.enTitle);
        setCleanTopic(first.topicEn);
        setTopicBn(first.bnTitle);
        setHeadlineEn(first.headlineEn);
        setReasons(first.reasons);
        setEffects(first.effects);
        setTone('negative');
      }
    } else if (nextCat === 'report' && reportMode === 'ceremony') {
      const cer = CEREMONY_TOPICS[8];
      setTopicInput(cer.en);
      setCleanTopic(cer.en);
      setTopicBn(cer.bn);
      setHeadlineEn(cer.defaultHeadline);
      setEventActivity(cer.defaultActivity);
    }
  };

  // Apply one of the 347 verified topics cleanly
  const applyMainTopic = useCallback(
    (topic: WritingTopicItem, switchToRecommended = false) => {
      abortRef.current?.abort();
      setUserTypedCustom(false);
      setAiEval(null);
      setAiStatus('idle');
      setSelectedLibraryTopic(topic);
      setTopicInput(topic.en);
      setCleanTopic(topic.clean);
      setTopicBn(topic.bn);

      // If preset exists in the 14 C&E report presets, load its rich reasons/effects
      const cePreset = findCauseEffectPreset(topic.en) || findCauseEffectPreset(topic.clean);
      if (cePreset) {
        setHeadlineEn(cePreset.headlineEn);
        setReasons(cePreset.reasons);
        setEffects(cePreset.effects);
      } else {
        setHeadlineEn(
          topic.tone === 'n'
            ? `Alarming Effects of ${capitalizeFirst(topic.clean)}`
            : topic.tone === 'm'
              ? `Uses and Abuses of ${capitalizeFirst(topic.clean)}`
              : `The Importance of ${capitalizeFirst(topic.clean)}`,
        );
        if (topic.tone === 'n') {
          setReasons(DEFAULT_NEGATIVE_REASONS);
          setEffects(DEFAULT_NEGATIVE_EFFECTS);
        } else {
          setBenefits(DEFAULT_POSITIVE_BENEFITS);
        }
      }

      if (switchToRecommended) {
        if (topic.tone === 'n') {
          setTone('negative');
          if (category === 'report') setReportMode('cause_effect');
        } else if (topic.tone === 'm') {
          setTone('mixed');
          if (category !== 'paragraph' && category !== 'composition') setCategory('paragraph');
        } else {
          setTone('positive');
        }
      } else if (topic.tone === 'n' && tone === 'positive' && (category === 'paragraph' || category === 'composition')) {
        // Keep current tone intentionally so the user can see the smart mismatch warning OR auto-switch if they click the button!
      }
    },
    [category, tone],
  );

  const applyReportPreset = useCallback((presetId: string) => {
    const p = CAUSE_EFFECT_PRESETS.find((x) => x.id === presetId);
    if (!p) return;
    abortRef.current?.abort();
    setUserTypedCustom(false);
    setAiEval(null);
    setAiStatus('idle');
    setSelectedLibraryTopic(
      WRITING_TOPICS.find((t) => t.en.toLowerCase().includes(p.enTitle.toLowerCase())) || null,
    );
    setCategory('report');
    setReportMode('cause_effect');
    setTone('negative');
    setTopicInput(p.enTitle);
    setCleanTopic(p.topicEn);
    setTopicBn(p.bnTitle);
    setHeadlineEn(p.headlineEn);
    setReasons(p.reasons);
    setEffects(p.effects);
  }, []);

  const applyCeremony = useCallback((ceremonyId: string) => {
    const c = CEREMONY_TOPICS.find((x) => x.id === ceremonyId);
    if (!c) return;
    abortRef.current?.abort();
    setUserTypedCustom(false);
    setAiEval(null);
    setAiStatus('idle');
    setCategory('report');
    setReportMode('ceremony');
    setTone('positive');
    setTopicInput(c.en);
    setCleanTopic(c.en);
    setTopicBn(c.bn);
    setHeadlineEn(c.defaultHeadline);
    setEventActivity(c.defaultActivity);
  }, []);

  const applyPublicApp = useCallback((appId: string) => {
    setCategory('application');
    setAppMode('public');
    setPublicAppId(appId);
  }, []);

  const applySchoolApp = useCallback((appId: string) => {
    setCategory('application');
    setAppMode('school');
    setSchoolAppId(appId);
  }, []);

  const applyStory = useCallback(
    (fmtId: 'story-1' | 'story-2' | 'story-3' | 'story-4', title: string) => {
      const fmt = STORY_FORMATS.find((f) => f.id === fmtId);
      if (!fmt) return;
      setCategory('story');
      setStoryFormatId(fmtId);
      setStoryTitle(title);
      setStoryCharacter(fmt.defaultCharacter);
      setStoryEvent(fmt.defaultEvent);
      setStoryAction(fmt.defaultAction);
      setStoryTrait(fmt.defaultTrait);
    },
    [],
  );

  // Trigger Gemini AI Topic Evaluation
  const runAiEvaluation = useCallback(
    async (rawTopic: string) => {
      const trimmed = rawTopic.trim();
      if (trimmed.length < 2) return;

      if (isNativeOfflineApi()) {
        setAiStatus('error');
        setAiError(NATIVE_API_MISSING_MESSAGE);
        return;
      }

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setAiStatus('loading');
      setAiError('');

      try {
        const res = await fetch(getApiUrl('/api/evaluate-writing-topic'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            topic: trimmed,
            activeCategory: category === 'report' ? `report_${reportMode}` : category,
            activeTone: tone,
          }),
          signal: controller.signal,
        });
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          throw new Error('সার্ভার থেকে সঠিক উত্তর পাওয়া যায়নি।');
        }
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'টপিক যাচাই করা যায়নি।');
        }
        const ev = data.evaluation as AiEvaluation;
        if (!ev) throw new Error('ফাঁকা ফলাফল এসেছে।');

        setAiEval(ev);
        setAiStatus('done');

        // Auto-populate clean editable slots from AI result if meaningful
        if (ev.isMeaningful && ev.cleanTopic) {
          setCleanTopic(ev.cleanTopic);
          if (ev.topicBn) setTopicBn(ev.topicBn);
          if (ev.headlineEn) setHeadlineEn(ev.headlineEn);
          if (Array.isArray(ev.reasons) && ev.reasons.length >= 5) {
            setReasons(ev.reasons.slice(0, 5));
          }
          if (Array.isArray(ev.effects) && ev.effects.length >= 3) {
            setEffects(ev.effects.slice(0, 3));
          }
          if (Array.isArray(ev.benefits) && ev.benefits.length >= 3) {
            setBenefits(ev.benefits.slice(0, 3));
          }
        }
      } catch (err: unknown) {
        if ((err as { name?: string })?.name === 'AbortError') return;
        setAiStatus('error');
        setAiError(err instanceof Error ? err.message : 'টপিক যাচাই করতে সমস্যা হয়েছে।');
      }
    },
    [category, reportMode, tone],
  );

  // Live 1.5s debounced AI evaluation when the user types a custom topic
  useEffect(() => {
    if (!userTypedCustom) return;
    if (category === 'chart' || category === 'application' || category === 'story') return;

    const trimmed = topicInput.trim();
    if (trimmed.length < 3) {
      setAiStatus('idle');
      return;
    }

    // Immediate local clean preview so the paper feels instant while waiting 1.5s
    const local = analyzeCustomTopicLocally(trimmed, tone === 'negative' ? 'n' : tone === 'mixed' ? 'm' : 'p');
    setCleanTopic(local.cleanTopic);
    const libMatch = WRITING_TOPICS.find(
      (t) =>
        t.en.toLowerCase() === trimmed.toLowerCase() ||
        t.clean.toLowerCase() === trimmed.toLowerCase(),
    );
    setSelectedLibraryTopic(libMatch || null);
    if (libMatch) {
      setTopicBn(libMatch.bn);
      const cePreset = findCauseEffectPreset(libMatch.en);
      if (cePreset) {
        setReasons(cePreset.reasons);
        setEffects(cePreset.effects);
        setHeadlineEn(cePreset.headlineEn);
      }
    }

    setAiStatus('waiting');
    const timer = setTimeout(() => {
      void runAiEvaluation(trimmed);
    }, 1500);

    return () => {
      clearTimeout(timer);
    };
  }, [topicInput, userTypedCustom, category, tone, runAiEvaluation]);

  // Compute smart local verification banner when no fresh AI eval exists
  const verificationBanner = useMemo(() => {
    if (category === 'chart' || category === 'application' || category === 'story') {
      return null;
    }

    if (aiEval) {
      return {
        source: 'ai' as const,
        fitStatus: aiEval.fitStatus,
        headline: !aiEval.isMeaningful
          ? 'অর্থবোধক নয় — অনুগ্রহ করে সঠিক টপিক লিখুন'
          : aiEval.fitStatus === 'fit'
            ? 'AI যাচাই: এই ফরম্যাটে সরাসরি উপযুক্ত'
            : aiEval.fitStatus === 'adapt'
              ? 'AI যাচাই: সামান্য বাক্য পরিবর্তনে উপযুক্ত'
              : 'AI যাচাই: ভিন্ন টোন বা ফরম্যাট ব্যবহার করুন',
        detail: aiEval.verdictBn,
        notes: aiEval.sentenceAdjustmentsBn || [],
        recommendedTone: aiEval.recommendedTone,
      };
    }

    if (selectedLibraryTopic) {
      const effectiveTone: WritingToneMode =
        category === 'report' ? (reportMode === 'cause_effect' ? 'negative' : 'positive') : tone;

      let fitStatus: FitStatus = 'fit';
      let detail = '';
      if (effectiveTone === 'positive') {
        fitStatus = selectedLibraryTopic.fitPos;
        detail =
          fitStatus === 'fit'
            ? 'এই টপিকটি পজিটিভ (Good Side) ফরম্যাটে স্বাভাবিকভাবে ও অর্থবোধকভাবে বসে যায়।'
            : fitStatus === 'adapt'
              ? 'এটি মিশ্র/বর্ণনামূলক/ঘটনাভিত্তিক টপিক — নিচের নির্দেশনা মেনে সামান্য বাক্য সাজিয়ে লিখুন।'
              : 'এটি নেতিবাচক (সমস্যাভিত্তিক) টপিক — পজিটিভ ফরম্যাটে লিখলে অর্থ ভুল হবে! নেগেটিভ ফরম্যাট ব্যবহার করুন।';
      } else if (effectiveTone === 'negative') {
        fitStatus = selectedLibraryTopic.fitNeg;
        detail =
          fitStatus === 'fit'
            ? 'এই টপিকটি নেগেটিভ (Cause & Effect) ফরম্যাটে সরাসরি উপযুক্ত।'
            : fitStatus === 'adapt'
              ? 'এটি মিশ্র টপিক — কেবল খারাপ দিক না লিখে ‘উভয় দিক (Mixed)’ ফরম্যাটে ভালো ও খারাপ দুটোই লিখুন।'
              : 'এটি পজিটিভ গুণ বা বিষয় — নেগেটিভ ফরম্যাটে বসালে অর্থ উল্টো হয়ে যাবে! পজিটিভ ফরম্যাট ব্যবহার করুন।';
      } else {
        fitStatus = selectedLibraryTopic.tone === 'm' ? 'fit' : 'adapt';
        detail =
          selectedLibraryTopic.tone === 'm'
            ? 'এটি মিশ্র টপিক — ‘উভয় দিক (Mixed)’ ফরম্যাটে ভালো ও খারাপ উভয় দিক সুন্দরভাবে ফুটে উঠবে।'
            : `এটি মূলত ${selectedLibraryTopic.tone === 'p' ? 'পজিটিভ' : 'নেগেটিভ'} টপিক — চাইলে সংশ্লিষ্ট একক ফরম্যাট ব্যবহার করলে আরও স্বাভাবিক শোনাবে।`;
      }

      return {
        source: 'local' as const,
        fitStatus,
        headline:
          fitStatus === 'fit'
            ? 'যাচাইকৃত: সরাসরি উপযুক্ত'
            : fitStatus === 'adapt'
              ? 'যাচাইকৃত: সামান্য পরিবর্তন প্রয়োজন'
              : 'সতর্কতা: ভিন্ন টোন/ফরম্যাট বেছে নিন',
        detail,
        notes: selectedLibraryTopic.notesBn || [],
        recommendedTone:
          selectedLibraryTopic.tone === 'n'
            ? ('negative' as WritingToneMode)
            : selectedLibraryTopic.tone === 'm'
              ? ('mixed' as WritingToneMode)
              : ('positive' as WritingToneMode),
      };
    }

    return null;
  }, [aiEval, selectedLibraryTopic, category, reportMode, tone]);

  const handleCopyPreview = async () => {
    const text = previewRef.current?.innerText?.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  // Safe mid-sentence capitalized/lowercase topic helpers
  const topicCap = capitalizeFirst(cleanTopic || 'Your Topic');
  const topicMid = lowerFirstIfSafe(cleanTopic || 'your topic');

  const r1 = lowerFirstIfSafe(reasons[0]?.en || 'lack of awareness');
  const r2 = lowerFirstIfSafe(reasons[1]?.en || 'weak enforcement of laws');
  const r3 = lowerFirstIfSafe(reasons[2]?.en || 'moral degradation');
  const r4 = lowerFirstIfSafe(reasons[3]?.en || 'negligence');
  const r5Mid = lowerFirstIfSafe(reasons[4]?.en || 'lack of proper planning');

  const e1 = effects[0] || DEFAULT_NEGATIVE_EFFECTS[0];
  const e2 = effects[1] || DEFAULT_NEGATIVE_EFFECTS[1];
  const e3 = effects[2] || DEFAULT_NEGATIVE_EFFECTS[2];

  const b1 = lowerFirstIfSafe(benefits[0]?.en || 'discipline and self-confidence');
  const b2 = lowerFirstIfSafe(benefits[1]?.en || 'a sense of duty and moral awareness');
  const b3 = lowerFirstIfSafe(benefits[2]?.en || 'steady personal and national progress');

  const quickPresets = useMemo(() => {
    if (category === 'report' && reportMode === 'cause_effect') {
      return CAUSE_EFFECT_PRESETS.slice(0, 8).map((p) => ({
        id: p.id,
        label: p.enTitle,
        bn: p.bnTitle,
        onClick: () => applyReportPreset(p.id),
      }));
    }
    if (category === 'report' && reportMode === 'ceremony') {
      return CEREMONY_TOPICS.slice(0, 6).map((c) => ({
        id: c.id,
        label: c.en.split(' (')[0],
        bn: c.bn,
        onClick: () => applyCeremony(c.id),
      }));
    }
    if (category === 'application' && appMode === 'public') {
      return PUBLIC_APPLICATION_TOPICS.map((a) => ({
        id: a.id,
        label: a.bnLabel,
        bn: a.subjectEn,
        onClick: () => applyPublicApp(a.id),
      }));
    }
    if (category === 'application' && appMode === 'school') {
      return SCHOOL_APPLICATION_TOPICS.slice(0, 8).map((a) => ({
        id: a.id,
        label: a.bnLabel,
        bn: a.subjectEn,
        onClick: () => applySchoolApp(a.id),
      }));
    }
    if (category === 'story') {
      return activeStoryFormat.stories.slice(0, 6).map((s, idx) => ({
        id: `${activeStoryFormat.id}-${idx}`,
        label: s.en.split(' / ')[0],
        bn: s.bn,
        onClick: () => setStoryTitle(s.en),
      }));
    }
    const desiredTone = tone === 'negative' ? 'n' : tone === 'mixed' ? 'm' : 'p';
    const picked = WRITING_TOPICS.filter(
      (t) =>
        t.tone === desiredTone &&
        (desiredTone === 'n' ? t.subKind === 'problem' : desiredTone === 'm' ? t.subKind === 'mixed' : t.subKind === 'virtue'),
    ).slice(0, 8);
    return picked.map((t) => ({
      id: t.id,
      label: t.clean,
      bn: t.bn,
      onClick: () => applyMainTopic(t),
    }));
  }, [category, reportMode, appMode, tone, activeStoryFormat, applyReportPreset, applyCeremony, applyPublicApp, applySchoolApp, applyMainTopic]);

  const switchToSuggestedTone = () => {
    if (!verificationBanner) return;
    const rec = verificationBanner.recommendedTone;
    setTone(rec);
    if (category === 'report' && rec === 'positive') setReportMode('ceremony');
    if (category === 'report' && rec === 'negative') setReportMode('cause_effect');
    if (category === 'report' && rec === 'mixed') {
      setCategory('paragraph');
      setTone('mixed');
    }
  };

  const renderSlotLegend = () => {
    if (category === 'chart' || category === 'application') return null;
    if (category === 'story') {
      return (
        <div className="no-print flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[12px] text-[#475569]">
          <span className="font-semibold text-[#334155]">ক্লিক করে বদলান:</span>
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-[#FEF3C7] border border-[#FDE68A]" /> চরিত্র / শিরোনাম</span>
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-[#FEE2E2] border border-[#FECACA]" /> মূল ঘটনা / বাধা</span>
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-[#DCFCE7] border border-[#BBF7D0]" /> মূল কাজ / গুণ</span>
        </div>
      );
    }
    return (
      <div className="no-print flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[12px] text-[#475569]">
        <span className="font-semibold text-[#334155]">স্লট নির্দেশিকা:</span>
        <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-[#EEF2FF] border border-[#C7D2FE]" /> Headline</span>
        <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-[#FEF3C7] border border-[#FDE68A]" /> Topic</span>
        {tone !== 'positive' && (
          <>
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-[#FEE2E2] border border-[#FECACA]" /> Reason (R1–R5)</span>
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-[#EDE9FE] border border-[#DDD6FE]" /> Effect (E1–E3)</span>
          </>
        )}
        {tone !== 'negative' && (
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-[#DCFCE7] border border-[#BBF7D0]" /> Benefit</span>
        )}
        <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-[#E0F2FE] border border-[#BAE6FD]" /> স্থান/তারিখ/নাম</span>
      </div>
    );
  };

  // ====================
  // LIVE DOCUMENT RENDER
  // ====================
  const renderPreviewContent = () => {
    // 1. PARAGRAPH
    if (category === 'paragraph') {
      return (
        <div className="font-en text-[18px] leading-[1.9] text-[#141923] space-y-4">
          <h2 className="text-center text-[22px] font-bold pb-2 border-b border-[#DDE1E7]">
            <SlotSpan kind="headline" text={topicCap} onClick={focusSlotEditor} />
          </h2>

          {tone === 'positive' && (
            <p className="text-justify">
              <SlotSpan kind="topic" text={topicCap} onClick={focusSlotEditor} /> is one of the greatest and most valuable qualities in human life. Nowadays, human life is full of many good virtues, and{' '}
              <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> is surely one of the most important among them. In today&apos;s modern world, its importance is truly beyond words. It works like a guiding light that improves our thinking and opens the door to a brighter future. Many good benefits work behind it. First of all,{' '}
              <SlotSpan kind="benefit" text={b1} onClick={focusSlotEditor} /> is one of the major advantages of it. Secondly, it builds{' '}
              <SlotSpan kind="benefit" text={b2} onClick={focusSlotEditor} /> among people. Besides, when people practice{' '}
              <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> in daily life, they naturally learn to face problems with a positive mind. Apart from these, it helps everyone use their inner talent properly and creates an environment of mutual respect. Actually, all these good sides lead to{' '}
              <SlotSpan kind="benefit" text={b3} onClick={focusSlotEditor} />. When it comes to national development,{' '}
              <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> plays a vital role by removing ignorance, negative thinking, and backwardness. By practicing this good habit in our schools, families, and workplaces, we can inspire our young generation to become honest and active citizens. In conclusion, we can clearly say that{' '}
              <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> is essential for living a meaningful, organized, and successful life.
            </p>
          )}

          {tone === 'negative' && (
            <p className="text-justify">
              <SlotSpan kind="topic" text={topicCap} onClick={focusSlotEditor} /> is a matter of great concern in our country. Nowadays, we are beset with many problems, and{' '}
              <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> is one of them. It has become a burning question all over the country and a curse for human beings. This problem is becoming acute day by day, though it is unwanted by all, and it creates many other problems. Many reasons work behind it. First of all,{' '}
              <SlotSpan kind="reason" text={r1} onClick={focusSlotEditor} title="Reason 1" /> is one of the major causes of it. Next,{' '}
              <SlotSpan kind="reason" text={r2} onClick={focusSlotEditor} title="Reason 2" /> is also responsible for it. Besides,{' '}
              <SlotSpan kind="reason" text={r3} onClick={focusSlotEditor} title="Reason 3" /> helps this problem to continue constantly. Apart from these,{' '}
              <SlotSpan kind="reason" text={r4} onClick={focusSlotEditor} title="Reason 4" /> and{' '}
              <SlotSpan kind="reason" text={r5Mid} onClick={focusSlotEditor} title="Reason 5" /> are also prime reasons behind it. Actually, all these factors are liable for this problem. There are many bad effects of it. The effects are too severe to describe in words. {e1.cue}{' '}
              <SlotSpan kind="effect" text={e1.en} onClick={focusSlotEditor} title="Bad Effect 1" /> and increases{' '}
              <SlotSpan kind="effect" text={e2.en} onClick={focusSlotEditor} title="Bad Effect 2" />. Overall, it ruins{' '}
              <SlotSpan kind="effect" text={e3.en} onClick={focusSlotEditor} title="Bad Effect 3" />. As a result, common people have to suffer a lot, and it hampers our peaceful and normal life. At present, we are very anxious about it. We must try to find a permanent solution to this serious problem. All the root causes behind it should be identified, and effective steps should be taken to control it without delay. Needless to say, we should make united efforts to curb this hazard before it takes a more serious turn.
            </p>
          )}

          {tone === 'mixed' && (
            <p className="text-justify">
              In today&apos;s modern age, <SlotSpan kind="topic" text={topicCap} onClick={focusSlotEditor} /> has become an inseparable part of human life. Like every blessing of modern civilization,{' '}
              <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> has both merits and demerits depending on how we use it. On the positive side, it offers remarkable advantages. First of all, it promotes{' '}
              <SlotSpan kind="benefit" text={b1} onClick={focusSlotEditor} /> and helps people stay connected and informed. Besides, proper use of{' '}
              <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> ensures{' '}
              <SlotSpan kind="benefit" text={b2} onClick={focusSlotEditor} />, paving the way for{' '}
              <SlotSpan kind="benefit" text={b3} onClick={focusSlotEditor} />. However, the picture is not wholly bright. When misused excessively,{' '}
              <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> creates serious problems. Mainly because of{' '}
              <SlotSpan kind="reason" text={r1} onClick={focusSlotEditor} /> and{' '}
              <SlotSpan kind="reason" text={r2} onClick={focusSlotEditor} />, it causes{' '}
              <SlotSpan kind="effect" text={e1.en} onClick={focusSlotEditor} /> and increases{' '}
              <SlotSpan kind="effect" text={e2.en} onClick={focusSlotEditor} />. Therefore, we cannot blame{' '}
              <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> itself; rather, the result depends on our own wisdom and restraint. In conclusion, by raising awareness and using{' '}
              <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> carefully, we can maximize its blessings and avoid its harmful effects.
            </p>
          )}
        </div>
      );
    }

    // 2. COMPOSITION
    if (category === 'composition') {
      return (
        <div className="font-en text-[18px] leading-[1.88] text-[#141923] space-y-4">
          <h2 className="text-center text-[23px] font-bold pb-2 border-b border-[#DDE1E7]">
            <SlotSpan
              kind="headline"
              text={
                tone === 'positive'
                  ? `The Importance and Impact of ${topicCap}`
                  : tone === 'mixed'
                    ? `Uses and Abuses of ${topicCap}`
                    : `${topicCap}: Causes, Effects and Remedies`
              }
              onClick={focusSlotEditor}
            />
          </h2>

          {tone === 'positive' && (
            <>
              <p className="text-justify">
                <strong>Introduction:</strong> Human life is full of many good qualities, and{' '}
                <SlotSpan kind="topic" text={topicCap} onClick={focusSlotEditor} /> is surely one of the most important among them. In today&apos;s modern world, its value is truly beyond words. It works like a guiding light that improves our thinking, makes our society better, and opens the door to a brighter future. Whenever we think about human progress and moral growth,{' '}
                <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> comes forward as a strong foundation.
              </p>
              <p className="text-justify">
                <strong>Core Significance &amp; Benefits:</strong> The main importance of{' '}
                <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> lies in its deep and positive effect on our daily life. First of all, it builds{' '}
                <SlotSpan kind="benefit" text={b1} onClick={focusSlotEditor} /> and{' '}
                <SlotSpan kind="benefit" text={b2} onClick={focusSlotEditor} /> among people. When people practice{' '}
                <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> regularly, they naturally learn to face challenges with a positive mind. Moreover, it removes distance among people, inspires teamwork, and creates an environment of trust and mutual respect.
              </p>
              <p className="text-justify">
                <strong>Practical Application &amp; Nation-Building:</strong> When it comes to national development,{' '}
                <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> holds a special place that nothing else can replace. It works as a strong force for social change by removing ignorance, negative thinking, and backwardness, and ensures{' '}
                <SlotSpan kind="benefit" text={b3} onClick={focusSlotEditor} />. By adding this good habit to our schools, cultural activities, and offices, we can inspire our young generation to become honest and active citizens.
              </p>
              <p className="text-justify">
                <strong>Conclusion:</strong> In conclusion, we can clearly say that{' '}
                <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> is very necessary for living a meaningful, organized, and successful life. We must practice this good quality in both our personal habits and our joint efforts so that we can build a peaceful, bright, and successful world for ourselves and future generations.
              </p>
            </>
          )}

          {tone === 'negative' && (
            <>
              <p className="text-justify">
                <strong>Introduction:</strong> <SlotSpan kind="topic" text={topicCap} onClick={focusSlotEditor} /> is one of the biggest and most serious problems in our modern society. It is quietly damaging our national progress and social peace. Instead of doing any good, it has turned into a grave curse for our lives.
              </p>
              <p className="text-justify">
                <strong>Causes / Reasons:</strong> There are many reasons behind this serious problem. Mainly,{' '}
                <SlotSpan kind="reason" text={r1} onClick={focusSlotEditor} />,{' '}
                <SlotSpan kind="reason" text={r2} onClick={focusSlotEditor} />, and{' '}
                <SlotSpan kind="reason" text={r3} onClick={focusSlotEditor} /> are the prime causes of it. Besides,{' '}
                <SlotSpan kind="reason" text={r4} onClick={focusSlotEditor} /> and{' '}
                <SlotSpan kind="reason" text={r5Mid} onClick={focusSlotEditor} /> worsen the situation and push our young generation onto a risky path.
              </p>
              <p className="text-justify">
                <strong>Impacts &amp; Negative Consequences:</strong> The bad effect of{' '}
                <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> is very deep and destructive. {e1.cue}{' '}
                <SlotSpan kind="effect" text={e1.en} onClick={focusSlotEditor} /> and increases{' '}
                <SlotSpan kind="effect" text={e2.en} onClick={focusSlotEditor} />. Overall, it ruins{' '}
                <SlotSpan kind="effect" text={e3.en} onClick={focusSlotEditor} /> and pulls the whole society backward.
              </p>
              <p className="text-justify">
                <strong>Role of Government &amp; Authorities:</strong> To get rid of this curse, the government and law enforcement agencies must take strict action. Stringent laws should be made and applied properly without fear or delay. Negligence and corruption must be stopped completely, and concerned authorities must remain more active.
              </p>
              <p className="text-justify">
                <strong>Conclusion:</strong> Solving this problem is not the duty of the government alone; rather, everyone needs to work together. Mass awareness should be built through seminars, media, and social campaigns. Finally, we must work hand in hand to build a healthy, peaceful, and prosperous country free from{' '}
                <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} />.
              </p>
            </>
          )}

          {tone === 'mixed' && (
            <>
              <p className="text-justify">
                <strong>Introduction:</strong> Modern civilization depends heavily on many innovations and practices, and{' '}
                <SlotSpan kind="topic" text={topicCap} onClick={focusSlotEditor} /> is one of the most influential among them. Like a double-edged sword, it brings both immense blessings and serious dangers depending on how responsibly people use it.
              </p>
              <p className="text-justify">
                <strong>Merits (Good Side):</strong> On the bright side,{' '}
                <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> has opened new doors of progress. It builds{' '}
                <SlotSpan kind="benefit" text={b1} onClick={focusSlotEditor} /> and creates{' '}
                <SlotSpan kind="benefit" text={b2} onClick={focusSlotEditor} />. Used wisely, it plays an active role in securing{' '}
                <SlotSpan kind="benefit" text={b3} onClick={focusSlotEditor} />.
              </p>
              <p className="text-justify">
                <strong>Demerits (Bad Side):</strong> On the other hand, misuse of{' '}
                <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> leads to alarming harm. Due to{' '}
                <SlotSpan kind="reason" text={r1} onClick={focusSlotEditor} /> and{' '}
                <SlotSpan kind="reason" text={r2} onClick={focusSlotEditor} />, it causes{' '}
                <SlotSpan kind="effect" text={e1.en} onClick={focusSlotEditor} /> and increases{' '}
                <SlotSpan kind="effect" text={e2.en} onClick={focusSlotEditor} />. Overall, excessive dependence ruins{' '}
                <SlotSpan kind="effect" text={e3.en} onClick={focusSlotEditor} />.
              </p>
              <p className="text-justify">
                <strong>Conclusion:</strong> To enjoy the full blessings of{' '}
                <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} />, proper awareness, self-control, and timely guidance are essential. Parents, teachers, and authorities should guide the youth so that we keep the benefits and eliminate the abuses.
              </p>
            </>
          )}
        </div>
      );
    }

    // 3. NEWSPAPER REPORT
    if (category === 'report') {
      if (reportMode === 'cause_effect') {
        return (
          <div className="font-en text-[18px] leading-[1.88] text-[#141923] space-y-4">
            <div className="text-center pb-3 border-b border-[#0F172A]">
              <h2 className="text-[23px] font-bold leading-snug">
                <SlotSpan kind="headline" text={headlineEn || `Severe ${topicCap}`} onClick={focusSlotEditor} title="Report Headline" />
              </h2>
              <p className="text-[13.5px] text-[#475569] mt-1 font-bold uppercase tracking-[0.04em]">
                Staff Reporter
              </p>
            </div>

            <p className="text-justify">
              <strong>
                <SlotSpan kind="meta" text={place} onClick={focusSlotEditor} title="স্থান" />,{' '}
                <SlotSpan kind="meta" text={dateStr} onClick={focusSlotEditor} title="তারিখ" />:
              </strong>{' '}
              <SlotSpan kind="topic" text={topicCap} onClick={focusSlotEditor} /> is a matter of great concern in our country. Nowadays, we are beset with many problems, and{' '}
              <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> is one of them. It has become a burning question all over the country and a curse for human beings. This problem is becoming acute day by day, though it is unwanted by all, and it creates many other social problems.
            </p>
            <p className="text-justify">
              Many reasons work behind it. First of all,{' '}
              <SlotSpan kind="reason" text={r1} onClick={focusSlotEditor} title="Reason 1" /> is one of the major causes of it. Next,{' '}
              <SlotSpan kind="reason" text={r2} onClick={focusSlotEditor} title="Reason 2" /> is also responsible for it. Besides,{' '}
              <SlotSpan kind="reason" text={r3} onClick={focusSlotEditor} title="Reason 3" /> helps this problem to continue constantly. Apart from these,{' '}
              <SlotSpan kind="reason" text={r4} onClick={focusSlotEditor} title="Reason 4" /> and{' '}
              <SlotSpan kind="reason" text={r5Mid} onClick={focusSlotEditor} title="Reason 5" /> are also prime reasons behind it. In fact, all these factors are liable for this problem.
            </p>
            <p className="text-justify">
              There are many bad effects of it. The bad effects are too severe to describe in words. {e1.cue}{' '}
              <SlotSpan kind="effect" text={e1.en} onClick={focusSlotEditor} title="Bad Effect 1" /> and increases{' '}
              <SlotSpan kind="effect" text={e2.en} onClick={focusSlotEditor} title="Bad Effect 2" />. Overall, it ruins{' '}
              <SlotSpan kind="effect" text={e3.en} onClick={focusSlotEditor} title="Bad Effect 3" />. As a result, common people have to suffer immensely, and it hampers their peaceful and normal life. At present, conscious citizens are very anxious about it.
            </p>
            <p className="text-justify">
              In this situation, local people draw the attention of the concerned authorities to take necessary steps to solve this curse. Speaking to{' '}
              <SlotSpan kind="meta" text={newspaperName} onClick={focusSlotEditor} title="পত্রিকার নাম" />,{' '}
              <SlotSpan kind="meta" text={witnessName} onClick={focusSlotEditor} title="সাক্ষী/স্থানীয় প্রতিনিধি" /> said, &ldquo;
              <SlotSpan kind="topic" text={topicCap} onClick={focusSlotEditor} /> is going out of control day by day, which is very threatening for our nation.&rdquo; Therefore, all the root causes behind this problem should be identified immediately, and effective steps must be taken to control it without delay.
            </p>
          </div>
        );
      }

      return (
        <div className="font-en text-[18px] leading-[1.88] text-[#141923] space-y-4">
          <div className="text-center pb-3 border-b border-[#0F172A]">
            <h2 className="text-[23px] font-bold leading-snug">
              <SlotSpan kind="headline" text={`${headlineEn} at ${schoolName}`} onClick={focusSlotEditor} />
            </h2>
            <p className="text-[13.5px] text-[#475569] mt-1 font-bold uppercase tracking-[0.04em]">
              Staff Correspondent
            </p>
          </div>
          <p className="text-justify">
            <strong>
              <SlotSpan kind="meta" text={place} onClick={focusSlotEditor} />,{' '}
              <SlotSpan kind="meta" text={dateStr} onClick={focusSlotEditor} />:
            </strong>{' '}
            As part of its annual observance,{' '}
            <SlotSpan kind="topic" text={topicCap} onClick={focusSlotEditor} /> was celebrated with due solemnity and enthusiasm at{' '}
            <SlotSpan kind="meta" text={schoolName} onClick={focusSlotEditor} /> yesterday. The{' '}
            <SlotSpan kind="meta" text={headRole} onClick={focusSlotEditor} /> presided over the function. The local Member of Parliament attended the function as the chief guest, while the District Education Officer was present as the special guest. Distinguished guests, teachers, guardians, and students also attended the programme.
          </p>
          <p className="text-justify">
            The large campus was beautifully decorated with colourful flowers, banners, and festoons. After recitation from the Holy Scripture, the chief guest along with the other guests hoisted the national flag and formally inaugurated the day-long programme.
          </p>
          <p className="text-justify">
            There were many attractive events throughout the programme, including{' '}
            <SlotSpan kind="benefit" text={eventActivity} onClick={focusSlotEditor} />. The programme was excellent and gave immense pleasure to everyone present. The chief guest highly praised the performance of the students and distributed prizes among the winners. At last, the{' '}
            <SlotSpan kind="meta" text={headRole} onClick={focusSlotEditor} /> concluded the programme with a vote of thanks.
          </p>
        </div>
      );
    }

    // 4. FORMAL APPLICATION
    if (category === 'application') {
      if (appMode === 'public') {
        return (
          <div className="font-en text-[18px] leading-[1.82] text-[#141923] space-y-3.5">
            <p><SlotSpan kind="meta" text={dateStr} onClick={focusSlotEditor} /></p>
            <div className="leading-[1.6]">
              <p>The <SlotSpan kind="meta" text={authorityRole} onClick={focusSlotEditor} />,</p>
              <p><SlotSpan kind="meta" text={place} onClick={focusSlotEditor} />.</p>
            </div>
            <p className="font-bold">
              Subject: Application for{' '}
              <SlotSpan kind="topic" text={activePublicApp.subjectEn} onClick={focusSlotEditor} />.
            </p>
            <p>Sir,</p>
            <p className="text-justify">
              With due respect, we, the inhabitants of{' '}
              <SlotSpan kind="meta" text={villageInfo} onClick={focusSlotEditor} />, beg most respectfully to state that we feel fortunate to live under your able administration, but nowadays we are facing severe difficulties due to{' '}
              <SlotSpan kind="reason" text={activePublicApp.problemPhrase} onClick={focusSlotEditor} />.{' '}
              <SlotSpan kind="effect" text={activePublicApp.middleSentence} onClick={focusSlotEditor} />
            </p>
            <p className="text-justify">
              As a result, the common people, students, and patients have to suffer immensely every day. It is also hampering the overall development and reputation of our locality.
            </p>
            <p className="text-justify">
              We, therefore, earnestly pray and hope that you would be kind enough to consider our appeal favourably and take immediate steps to{' '}
              <SlotSpan kind="benefit" text={activePublicApp.actionPhrase} onClick={focusSlotEditor} /> and oblige thereby.
            </p>
            <div className="pt-3 leading-[1.6]">
              <p>Yours faithfully,</p>
              <p>The people of <SlotSpan kind="meta" text={villageInfo} onClick={focusSlotEditor} /></p>
            </div>
          </div>
        );
      }

      return (
        <div className="font-en text-[18px] leading-[1.82] text-[#141923] space-y-3.5">
          <p><SlotSpan kind="meta" text={dateStr} onClick={focusSlotEditor} /></p>
          <div className="leading-[1.6]">
            <p>The <SlotSpan kind="meta" text={headRole} onClick={focusSlotEditor} />,</p>
            <p><SlotSpan kind="meta" text={schoolName} onClick={focusSlotEditor} />.</p>
          </div>
          <p className="font-bold">
            Subject: Application for{' '}
            <SlotSpan kind="topic" text={activeSchoolApp.subjectEn} onClick={focusSlotEditor} />.
          </p>
          <p>Sir,</p>
          <p className="text-justify">
            With due respect, we, the students of your institution, beg most respectfully to state that we feel very proud to study in such a renowned school/college. There are about three thousand students studying here, and our academic results are always excellent. However, it is a matter of great regret that there is no{' '}
            <SlotSpan kind="topic" text={activeSchoolApp.facilityShort} onClick={focusSlotEditor} /> in our institution.
          </p>
          <p className="text-justify">
            As a result, the students have to suffer a lot in their daily academic and co-curricular activities. Moreover, the absence of this essential facility hampers the overall standard and reputation of our renowned institution.
          </p>
          <p className="text-justify">
            We, therefore, earnestly pray and hope that you would be kind enough to consider our appeal favourably and take necessary steps to{' '}
            <SlotSpan kind="benefit" text={activeSchoolApp.actionEn} onClick={focusSlotEditor} /> in our institution as soon as possible and oblige thereby.
          </p>
          <div className="pt-3 leading-[1.6]">
            <p>Yours obediently,</p>
            <p>The students of <SlotSpan kind="meta" text={schoolName} onClick={focusSlotEditor} /></p>
          </div>
        </div>
      );
    }

    // 5. GRAPH & CHART (with crisp inline SVG preview)
    if (category === 'chart') {
      if (chartMode === 'bar') {
        const pts = BAR_CHART_SAMPLE.points;
        return (
          <div className="space-y-5">
            <div className="bg-[#FAFAF8] border border-[#E2E4E9] rounded-lg p-4">
              <p className="font-en font-bold text-[16px] text-[#0F172A] text-center mb-3">
                {BAR_CHART_SAMPLE.title}
              </p>
              <svg viewBox="0 0 560 220" className="w-full h-auto max-h-[230px]" role="img" aria-label={BAR_CHART_SAMPLE.title}>
                {[0, 25, 50, 75, 100].map((v) => {
                  const y = 180 - v * 1.45;
                  return (
                    <g key={v}>
                      <line x1="48" y1={y} x2="536" y2={y} stroke="#E2E8F0" strokeDasharray={v === 0 ? undefined : '4 4'} />
                      <text x="40" y={y + 4} textAnchor="end" fontSize="11" fill="#64748B" fontFamily="Times New Roman, serif">
                        {v}%
                      </text>
                    </g>
                  );
                })}
                {pts.map((pt, i) => {
                  const barW = 42;
                  const gap = 24;
                  const x = 68 + i * (barW + gap);
                  const h = pt.value * 1.45;
                  const y = 180 - h;
                  const fill = pt.tag === 'Peak' ? '#1E3A8A' : pt.tag === 'Low' ? '#B91C1C' : '#6D28D9';
                  return (
                    <g key={pt.label}>
                      <rect x={x} y={y} width={barW} height={h} rx="4" fill={fill} opacity={pt.tag ? 1 : 0.82} />
                      <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0F172A" fontFamily="Times New Roman, serif">
                        {pt.value}%
                      </text>
                      <text x={x + barW / 2} y="198" textAnchor="middle" fontSize="12" fill="#334155" fontFamily="Times New Roman, serif">
                        {pt.label}
                      </text>
                      {pt.tag ? (
                        <text x={x + barW / 2} y="213" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={fill} fontFamily="Times New Roman, serif">
                          ({pt.tag})
                        </text>
                      ) : null}
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="font-en text-[18px] leading-[1.88] text-[#141923]">
              <h3 className="font-bold text-[19px] mb-2 text-[#0F172A]">
                {chartViewMode === 'sample' ? 'Complete Sample Answer (One-Passage Format)' : 'Universal Bar Chart / Line Graph Format'}
              </h3>
              <p className="text-justify">
                {chartViewMode === 'sample' ? BAR_CHART_SAMPLE.sampleAnswer : BAR_CHART_SAMPLE.formatText}
              </p>
            </div>
          </div>
        );
      }

      // Pie Chart SVG
      const slices = PIE_CHART_SAMPLE.slices;
      const radius = 72;
      const circ = 2 * Math.PI * radius;
      let offsetAcc = 0;

      return (
        <div className="space-y-5">
          <div className="bg-[#FAFAF8] border border-[#E2E4E9] rounded-lg p-4">
            <p className="font-en font-bold text-[16px] text-[#0F172A] text-center mb-3">
              {PIE_CHART_SAMPLE.title}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <svg viewBox="0 0 200 200" className="w-44 h-44 shrink-0" role="img" aria-label={PIE_CHART_SAMPLE.title}>
                <g transform="rotate(-90 100 100)">
                  {slices.map((sl) => {
                    const seg = (sl.value / 100) * circ;
                    const dashOffset = -offsetAcc;
                    offsetAcc += seg;
                    return (
                      <circle
                        key={sl.label}
                        cx="100"
                        cy="100"
                        r={radius}
                        fill="transparent"
                        stroke={sl.color}
                        strokeWidth="44"
                        strokeDasharray={`${seg} ${circ - seg}`}
                        strokeDashoffset={dashOffset}
                      />
                    );
                  })}
                </g>
                <circle cx="100" cy="100" r="34" fill="#FFFFFF" />
                <text x="100" y="105" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#0F172A" fontFamily="Times New Roman, serif">
                  100%
                </text>
              </svg>
              <div className="space-y-1.5 text-[15px] font-en">
                {slices.map((sl) => (
                  <div key={sl.label} className="flex items-center gap-2.5">
                    <span className="w-3 h-3 rounded-xs shrink-0" style={{ backgroundColor: sl.color }} />
                    <span className="font-bold text-[#0F172A] w-24">{sl.label}</span>
                    <span className="font-bold tabular-nums text-[#334155] w-10">{sl.value}%</span>
                    <span className="text-[13px] text-[#64748B]">— {sl.note}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="font-en text-[18px] leading-[1.88] text-[#141923]">
            <h3 className="font-bold text-[19px] mb-2 text-[#0F172A]">
              {chartViewMode === 'sample' ? 'Complete Sample Answer (One-Passage Format)' : 'Universal Pie Chart Format'}
            </h3>
            <p className="text-justify">
              {chartViewMode === 'sample' ? PIE_CHART_SAMPLE.sampleAnswer : PIE_CHART_SAMPLE.formatText}
            </p>
          </div>
        </div>
      );
    }

    // 6. LETTER & E-MAIL
    if (category === 'letter_email') {
      const isPos = tone !== 'negative';
      if (letterMode === 'letter') {
        return (
          <div className="font-en text-[18px] leading-[1.85] text-[#141923] space-y-3.5">
            <div className="text-right leading-[1.55]">
              <p><SlotSpan kind="meta" text={yourAddress} onClick={focusSlotEditor} /></p>
              <p><SlotSpan kind="meta" text={dateStr} onClick={focusSlotEditor} /></p>
            </div>
            <p>Dear <SlotSpan kind="meta" text={friendName} onClick={focusSlotEditor} />,</p>
            <p className="text-justify">
              At the very beginning of my letter, take my cordial love. I hope you are hale and hearty by the grace of Almighty Allah. Today I am writing to you about the{' '}
              {isPos ? 'importance of ' : 'bad effects of '}
              <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} />.
            </p>
            {isPos ? (
              <p className="text-justify">
                You know that <SlotSpan kind="topic" text={topicCap} onClick={focusSlotEditor} /> is one of the most valuable qualities in human life. It builds{' '}
                <SlotSpan kind="benefit" text={b1} onClick={focusSlotEditor} />, improves our thinking, and opens the door to{' '}
                <SlotSpan kind="benefit" text={b3} onClick={focusSlotEditor} />. Without practicing{' '}
                <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} />, nobody can truly shine in life. So, I strongly advise you to practice it regularly.
              </p>
            ) : (
              <p className="text-justify">
                You know that <SlotSpan kind="topic" text={topicCap} onClick={focusSlotEditor} /> is a serious curse in our modern society. Mainly because of{' '}
                <SlotSpan kind="reason" text={r1} onClick={focusSlotEditor} />, it causes{' '}
                <SlotSpan kind="effect" text={e1.en} onClick={focusSlotEditor} /> and ruins{' '}
                <SlotSpan kind="effect" text={e3.en} onClick={focusSlotEditor} />. So, you must always stay away from{' '}
                <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> and make others aware of its dangers.
              </p>
            )}
            <p className="text-justify">
              No more today. Convey my best regards to your parents and love to the youngers. Write to me soon.
            </p>
            <div className="pt-2 leading-[1.55]">
              <p>Yours ever,</p>
              <p><SlotSpan kind="meta" text={senderName} onClick={focusSlotEditor} /></p>
            </div>
          </div>
        );
      }

      return (
        <div className="font-en text-[18px] leading-[1.85] text-[#141923] space-y-3.5">
          <div className="pb-3 border-b border-[#DDE1E7] space-y-1 text-[16.5px]">
            <p><strong>To:</strong> <SlotSpan kind="meta" text={receiverEmail} onClick={focusSlotEditor} /></p>
            <p>
              <strong>Subject:</strong>{' '}
              <SlotSpan
                kind="headline"
                text={`${isPos ? 'Importance' : 'Bad Effects'} of ${topicCap}`}
                onClick={focusSlotEditor}
              />
            </p>
          </div>
          <p>Dear <SlotSpan kind="meta" text={friendName} onClick={focusSlotEditor} />,</p>
          <p className="text-justify">
            Take my cordial love and greetings. I hope you are doing well. In this e-mail, I would like to share my thoughts with you about{' '}
            <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} />.{' '}
            {isPos ? (
              <>
                It builds <SlotSpan kind="benefit" text={b1} onClick={focusSlotEditor} /> and{' '}
                <SlotSpan kind="benefit" text={b2} onClick={focusSlotEditor} />. Practicing{' '}
                <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> regularly ensures{' '}
                <SlotSpan kind="benefit" text={b3} onClick={focusSlotEditor} />.
              </>
            ) : (
              <>
                Due to <SlotSpan kind="reason" text={r1} onClick={focusSlotEditor} /> and{' '}
                <SlotSpan kind="reason" text={r2} onClick={focusSlotEditor} />, it causes{' '}
                <SlotSpan kind="effect" text={e1.en} onClick={focusSlotEditor} /> and ruins{' '}
                <SlotSpan kind="effect" text={e3.en} onClick={focusSlotEditor} />. We must stay alert and raise awareness against it.
              </>
            )}{' '}
            I hope you will keep my advice in mind. Looking forward to your reply.
          </p>
          <div className="pt-2 leading-[1.55]">
            <p>Best regards,</p>
            <p><SlotSpan kind="meta" text={senderName} onClick={focusSlotEditor} /></p>
          </div>
        </div>
      );
    }

    // 7. DIALOGUE
    if (category === 'dialogue') {
      const isPos = tone !== 'negative';
      return (
        <div className="font-en text-[18px] leading-[1.82] text-[#141923] space-y-2.5">
          <h2 className="text-center text-[21px] font-bold pb-2 border-b border-[#DDE1E7]">
            A Dialogue on {isPos ? 'the Importance of ' : 'the Problem of '}
            <SlotSpan kind="headline" text={topicCap} onClick={focusSlotEditor} />
          </h2>
          {isPos ? (
            <div className="space-y-2.5 pt-1">
              <p><strong>{friendName}:</strong> Assalamu Alaikum, {friend2Name}. How are you?</p>
              <p><strong>{friend2Name}:</strong> Wa Alaikum Assalam. I am fine, thank you. And you?</p>
              <p><strong>{friendName}:</strong> I am also fine. Today I want to discuss with you the importance of <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} />.</p>
              <p><strong>{friend2Name}:</strong> Oh, sure! <SlotSpan kind="topic" text={topicCap} onClick={focusSlotEditor} /> is indeed very important in our daily life. It works like a guiding light for human progress.</p>
              <p><strong>{friendName}:</strong> Right you are. Could you tell me its main benefits?</p>
              <p><strong>{friend2Name}:</strong> Of course. It builds <SlotSpan kind="benefit" text={b1} onClick={focusSlotEditor} />, encourages <SlotSpan kind="benefit" text={b2} onClick={focusSlotEditor} />, and helps achieve <SlotSpan kind="benefit" text={b3} onClick={focusSlotEditor} />.</p>
              <p><strong>{friendName}:</strong> Absolutely! Everyone should practice <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> regularly. Thank you very much for this nice discussion.</p>
              <p><strong>{friend2Name}:</strong> You are most welcome. Take care. Allah Hafez.</p>
            </div>
          ) : (
            <div className="space-y-2.5 pt-1">
              <p><strong>{friendName}:</strong> Hello, {friend2Name}. You look worried today. What&apos;s the matter?</p>
              <p><strong>{friend2Name}:</strong> Hello, {friendName}. Actually, I am thinking about the alarming problem of <SlotSpan kind="topic" text={topicMid} onClick={focusSlotEditor} /> in our country.</p>
              <p><strong>{friendName}:</strong> Yes, it has really become a serious curse for our society. Why do you think it is increasing day by day?</p>
              <p><strong>{friend2Name}:</strong> Mainly because of <SlotSpan kind="reason" text={r1} onClick={focusSlotEditor} />, <SlotSpan kind="reason" text={r2} onClick={focusSlotEditor} />, and <SlotSpan kind="reason" text={r3} onClick={focusSlotEditor} />.</p>
              <p><strong>{friendName}:</strong> What are its bad effects on our country?</p>
              <p><strong>{friend2Name}:</strong> {e1.cue} <SlotSpan kind="effect" text={e1.en} onClick={focusSlotEditor} /> and increases <SlotSpan kind="effect" text={e2.en} onClick={focusSlotEditor} />. Overall, it ruins <SlotSpan kind="effect" text={e3.en} onClick={focusSlotEditor} />.</p>
              <p><strong>{friendName}:</strong> How can we solve this problem?</p>
              <p><strong>{friend2Name}:</strong> Both the government and conscious citizens must work together to raise mass awareness and apply strict laws.</p>
              <p><strong>{friendName}:</strong> Well said. Thank you for sharing your valuable opinion.</p>
              <p><strong>{friend2Name}:</strong> You are welcome. See you again.</p>
            </div>
          )}
        </div>
      );
    }

    // 8. COMPLETING STORY
    const storyParasEn = activeStoryFormat.buildParagraphsEn({
      character: storyCharacter || activeStoryFormat.defaultCharacter,
      event: storyEvent || activeStoryFormat.defaultEvent,
      action: storyAction || activeStoryFormat.defaultAction,
      trait: storyTrait || activeStoryFormat.defaultTrait,
    });
    const storyParasBn = activeStoryFormat.buildParagraphsBn({
      character: storyCharacter || activeStoryFormat.defaultCharacter,
      event: storyEvent || activeStoryFormat.defaultEvent,
      action: storyAction || activeStoryFormat.defaultAction,
      trait: storyTrait || activeStoryFormat.defaultTrait,
    });

    return (
      <div className="space-y-5">
        <div className="font-en text-[18px] leading-[1.88] text-[#141923] space-y-3.5">
          <h2 className="text-center text-[22px] font-bold pb-2 border-b border-[#DDE1E7]">
            <SlotSpan kind="topic" text={storyTitle || activeStoryFormat.defaultTitle} onClick={focusSlotEditor} />
          </h2>
          {storyParasEn.map((para, idx) => (
            <p key={idx} className="text-justify">{para}</p>
          ))}
          <p className="pt-2 font-bold text-[#92400E]">
            Moral: {activeStoryFormat.moralEn}
          </p>
        </div>

        {showBangla && (
          <div className="pt-4 border-t border-[#E2E4E9] space-y-2.5 text-[15.5px] leading-[1.85] text-[#334155]">
            <p className="font-bold text-[#0F172A] text-[15px]">বাংলা অর্থ ({activeStoryFormat.titleBn}):</p>
            {storyParasBn.map((para, idx) => (
              <p key={idx} className="text-justify">{para}</p>
            ))}
            <p className="font-bold text-[#92400E]">নীতিকথা: {activeStoryFormat.moralBn}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F6F6F2] text-[#141923] flex flex-col">
      {/* Slim Sticky Top Header */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2E4E9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-13 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#334155] hover:text-[#0F172A] whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>হোম</span>
            </button>
            <span className="text-[#CBD5E1]" aria-hidden="true">|</span>
            <span className="font-en font-bold text-[18px] text-[#0F172A] truncate">
              Auto Writing Studio
            </span>
            <span className={`hidden sm:inline text-[13.5px] font-semibold ${activeCategoryMeta.textAccent}`}>
              · {activeCategoryMeta.labelBn}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDirectoryOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#1E3A8A]/30 bg-[#EEF2FF] text-[#1E3A8A] hover:bg-[#E0E7FF] text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span>টপিক লিস্ট ({WRITING_TOPIC_COUNTS.total}+)</span>
            </button>

            <SettingsButton />

            <PrintTemplateButton variant="icon" title="টেম্পলেট বেছে নিয়ে প্রিন্ট বা PDF সেভ করুন" />
          </div>
        </div>

        {/* Dedicated Category Scroll Strip */}
        <div className="border-t border-[#EEF0F3] bg-[#FAFAF8]">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex items-center gap-1.5 overflow-x-auto">
            {WRITING_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`px-3 py-1 rounded-md text-[13.5px] font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active ? cat.activeBg : 'bg-white text-[#334155] border-[#E2E4E9] hover:border-[#CBD5E1]'
                  }`}
                >
                  <span className="font-en">{cat.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Two-Zone Workbench */}
      <main className="print-layout-full flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT ZONE: Compact Controls & Slot Editor */}
          <aside className="no-print lg:col-span-4 space-y-4">
            {/* Sub-mode Switcher Card */}
            <section className="bg-white border border-[#DFE2E7] rounded-xl p-4 space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h1 className={`font-en text-[20px] font-bold ${activeCategoryMeta.textAccent}`}>
                  {activeCategoryMeta.labelEn}
                </h1>
                <span className="text-[12.5px] text-[#64748B]">{activeCategoryMeta.labelBn}</span>
              </div>

              {(category === 'paragraph' || category === 'composition') && (
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      ['positive', 'Positive', 'ভালো দিক'],
                      ['negative', 'Negative', 'খারাপ দিক'],
                      ['mixed', 'Mixed', 'উভয় দিক'],
                    ] as Array<[WritingToneMode, string, string]>
                  ).map(([mId, mEn, mBn]) => (
                    <button
                      key={mId}
                      type="button"
                      onClick={() => {
                        setTone(mId);
                        setAiEval(null);
                      }}
                      className={`py-2 px-2 rounded-lg border text-center cursor-pointer transition-colors ${
                        tone === mId
                          ? mId === 'positive'
                            ? 'bg-[#15803D] text-white border-[#15803D]'
                            : mId === 'negative'
                              ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                              : 'bg-[#92400E] text-white border-[#92400E]'
                          : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9] hover:bg-white'
                      }`}
                    >
                      <div className="font-en font-bold text-[13.5px] leading-none">{mEn}</div>
                      <div className={`text-[11.5px] mt-0.5 ${tone === mId ? 'text-white/90' : 'text-[#64748B]'}`}>
                        {mBn}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {category === 'report' && (
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setReportMode('cause_effect');
                      setTone('negative');
                    }}
                    className={`py-2 px-2 rounded-lg border text-center cursor-pointer transition-colors ${
                      reportMode === 'cause_effect'
                        ? 'bg-[#9A3412] text-white border-[#9A3412]'
                        : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9]'
                    }`}
                  >
                    <div className="font-en font-bold text-[13.5px]">Cause &amp; Effect</div>
                    <div className={`text-[11.5px] ${reportMode === 'cause_effect' ? 'text-white/90' : 'text-[#64748B]'}`}>সমস্যা (১৪+)</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setReportMode('ceremony');
                      setTone('positive');
                    }}
                    className={`py-2 px-2 rounded-lg border text-center cursor-pointer transition-colors ${
                      reportMode === 'ceremony'
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9]'
                    }`}
                  >
                    <div className="font-en font-bold text-[13.5px]">Ceremony</div>
                    <div className={`text-[11.5px] ${reportMode === 'ceremony' ? 'text-white/90' : 'text-[#64748B]'}`}>অনুষ্ঠান (১০)</div>
                  </button>
                </div>
              )}

              {category === 'application' && (
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setAppMode('public')}
                    className={`py-2 px-2 rounded-lg border text-center cursor-pointer transition-colors ${
                      appMode === 'public'
                        ? 'bg-[#0369A1] text-white border-[#0369A1]'
                        : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9]'
                    }`}
                  >
                    <div className="font-en font-bold text-[13.5px]">Public Welfare</div>
                    <div className={`text-[11.5px] ${appMode === 'public' ? 'text-white/90' : 'text-[#64748B]'}`}>UNO / Chairman (৬)</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAppMode('school')}
                    className={`py-2 px-2 rounded-lg border text-center cursor-pointer transition-colors ${
                      appMode === 'school'
                        ? 'bg-[#0F766E] text-white border-[#0F766E]'
                        : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9]'
                    }`}
                  >
                    <div className="font-en font-bold text-[13.5px]">School / College</div>
                    <div className={`text-[11.5px] ${appMode === 'school' ? 'text-white/90' : 'text-[#64748B]'}`}>Principal (১২)</div>
                  </button>
                </div>
              )}

              {category === 'chart' && (
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setChartMode('bar')}
                      className={`py-2 rounded-lg border font-en font-bold text-[13.5px] cursor-pointer ${
                        chartMode === 'bar' ? 'bg-[#6D28D9] text-white border-[#6D28D9]' : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9]'
                      }`}
                    >
                      Bar Chart
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartMode('pie')}
                      className={`py-2 rounded-lg border font-en font-bold text-[13.5px] cursor-pointer ${
                        chartMode === 'pie' ? 'bg-[#6D28D9] text-white border-[#6D28D9]' : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9]'
                      }`}
                    >
                      Pie Chart
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setChartViewMode('sample')}
                      className={`py-1.5 rounded-md border text-[12.5px] font-semibold cursor-pointer ${
                        chartViewMode === 'sample' ? 'bg-[#0F172A] text-white border-[#0F172A]' : 'bg-white text-[#475569] border-[#D8DCE3]'
                      }`}
                    >
                      সম্পূর্ণ নমুনা উত্তর
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartViewMode('format')}
                      className={`py-1.5 rounded-md border text-[12.5px] font-semibold cursor-pointer ${
                        chartViewMode === 'format' ? 'bg-[#0F172A] text-white border-[#0F172A]' : 'bg-white text-[#475569] border-[#D8DCE3]'
                      }`}
                    >
                      মূল ফরম্যাট
                    </button>
                  </div>
                </div>
              )}

              {category === 'letter_email' && (
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setLetterMode('letter')}
                      className={`py-2 rounded-lg border font-en font-bold text-[13.5px] cursor-pointer ${
                        letterMode === 'letter' ? 'bg-[#9D174D] text-white border-[#9D174D]' : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9]'
                      }`}
                    >
                      Informal Letter
                    </button>
                    <button
                      type="button"
                      onClick={() => setLetterMode('email')}
                      className={`py-2 rounded-lg border font-en font-bold text-[13.5px] cursor-pointer ${
                        letterMode === 'email' ? 'bg-[#9D174D] text-white border-[#9D174D]' : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9]'
                      }`}
                    >
                      E-mail
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setTone('positive')}
                      className={`py-1.5 rounded-md border text-[12.5px] font-semibold cursor-pointer ${
                        tone !== 'negative' ? 'bg-[#15803D] text-white border-[#15803D]' : 'bg-white text-[#475569] border-[#D8DCE3]'
                      }`}
                    >
                      Positive (উপদেশ)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTone('negative')}
                      className={`py-1.5 rounded-md border text-[12.5px] font-semibold cursor-pointer ${
                        tone === 'negative' ? 'bg-[#B91C1C] text-white border-[#B91C1C]' : 'bg-white text-[#475569] border-[#D8DCE3]'
                      }`}
                    >
                      Negative (সতর্কতা)
                    </button>
                  </div>
                </div>
              )}

              {category === 'dialogue' && (
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTone('positive')}
                    className={`py-2 rounded-lg border font-semibold text-[13px] cursor-pointer ${
                      tone !== 'negative' ? 'bg-[#15803D] text-white border-[#15803D]' : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9]'
                    }`}
                  >
                    Positive (ভালো দিক)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTone('negative')}
                    className={`py-2 rounded-lg border font-semibold text-[13px] cursor-pointer ${
                      tone === 'negative' ? 'bg-[#B91C1C] text-white border-[#B91C1C]' : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9]'
                    }`}
                  >
                    Negative (খারাপ দিক)
                  </button>
                </div>
              )}

              {category === 'story' && (
                <div className="grid grid-cols-2 gap-1.5">
                  {STORY_FORMATS.map((fmt) => (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => {
                        setStoryFormatId(fmt.id);
                        setStoryTitle(fmt.defaultTitle);
                        setStoryCharacter(fmt.defaultCharacter);
                        setStoryEvent(fmt.defaultEvent);
                        setStoryAction(fmt.defaultAction);
                        setStoryTrait(fmt.defaultTrait);
                      }}
                      className={`p-2 rounded-lg border text-left cursor-pointer transition-colors ${
                        storyFormatId === fmt.id
                          ? 'bg-[#92400E] text-white border-[#92400E]'
                          : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9]'
                      }`}
                    >
                      <div className="font-en font-bold text-[12.5px]">{fmt.code}</div>
                      <div className={`text-[11.5px] leading-snug line-clamp-1 ${storyFormatId === fmt.id ? 'text-white/90' : 'text-[#64748B]'}`}>
                        {fmt.titleBn}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Custom Topic Input + Live 1.5s Debounced AI Check */}
              {category !== 'chart' && category !== 'application' && category !== 'story' && (
                <div className="pt-2.5 border-t border-[#EEF0F3] space-y-2">
                  <label className="block text-[12.5px] font-bold text-[#334155]">
                    যেকোনো টপিক লিখুন (থামলে ১.৫ সেকেন্ডে AI যাচাই করবে)
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={topicInput}
                      onChange={(e) => {
                        setTopicInput(e.target.value);
                        setUserTypedCustom(true);
                      }}
                      placeholder="যেমন: Cyberbullying, Online Learning..."
                      className="flex-1 min-w-0 h-9.5 px-3 rounded-lg border border-[#CBD5E1] bg-[#FCFCFA] font-en text-[15px] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]"
                    />
                    <button
                      type="button"
                      onClick={() => void runAiEvaluation(topicInput)}
                      disabled={aiStatus === 'loading' || topicInput.trim().length < 2}
                      className="inline-flex items-center gap-1 h-9.5 px-3 rounded-lg bg-[#1E3A8A] text-white text-[12.5px] font-semibold hover:bg-[#1E40AF] disabled:opacity-50 whitespace-nowrap cursor-pointer shrink-0 transition-colors"
                    >
                      {aiStatus === 'loading' ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5" />
                      )}
                      <span>AI যাচাই</span>
                    </button>
                  </div>
                  {aiStatus === 'waiting' && (
                    <p className="text-[12px] text-[#64748B]">টাইপিং থামলেই স্বয়ংক্রিয়ভাবে যাচাই শুরু হবে...</p>
                  )}
                  {aiStatus === 'loading' && (
                    <p className="text-[12px] text-[#1E3A8A] inline-flex items-center gap-1.5">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      AI টপিক যাচাই ও কারণ/ফলাফল সাজাচ্ছে...
                    </p>
                  )}
                  {aiStatus === 'error' && (
                    <p className="text-[12.5px] text-[#B91C1C]">{aiError}</p>
                  )}
                </div>
              )}

              {/* Compact Quick Presets + Directory Shortcut */}
              {category !== 'chart' && (
                <div className="pt-2.5 border-t border-[#EEF0F3] space-y-2">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-bold text-[#334155]">দ্রুত প্রিসেট</span>
                    <button
                      type="button"
                      onClick={() => setDirectoryOpen(true)}
                      className="text-[#1E3A8A] font-semibold hover:underline cursor-pointer"
                    >
                      সব টপিক দেখুন →
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {quickPresets.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={item.onClick}
                        title={item.bn}
                        className="px-2.5 py-1 rounded-md border border-[#E2E4E9] bg-[#FAFAF8] hover:bg-[#EEF2FF] hover:border-[#C7D2FE] text-[12.5px] font-medium text-[#1E293B] cursor-pointer transition-colors"
                      >
                        <span className={category === 'application' ? '' : 'font-en'}>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Collapsible Interactive Slot Editor Deck */}
            {category !== 'chart' && (
              <section
                ref={editSectionRef}
                className="bg-white border border-[#DFE2E7] rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setEditorExpanded((v) => !v)}
                  className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left bg-[#FAFAF8] hover:bg-[#F3F4F6] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#0F172A]">
                    <SlidersHorizontal className="w-4 h-4 text-[#475569]" />
                    <span>স্লট এডিটর (কারণ, ফলাফল ও নাম বদলান)</span>
                  </span>
                  {editorExpanded ? (
                    <ChevronUp className="w-4 h-4 text-[#64748B]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#64748B]" />
                  )}
                </button>

                {editorExpanded && (
                  <div className="p-4 space-y-3 border-t border-[#EEF0F3] text-[13px]">
                    {category === 'story' ? (
                      <>
                        <div>
                          <label className="block font-semibold text-[#475569] mb-1">Story Title</label>
                          <input
                            type="text"
                            value={storyTitle}
                            onChange={(e) => setStoryTitle(e.target.value)}
                            className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14.5px]"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-[#475569] mb-1">Main Character</label>
                          <input
                            type="text"
                            value={storyCharacter}
                            onChange={(e) => setStoryCharacter(e.target.value)}
                            className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14.5px]"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-[#475569] mb-1">Main Event / Obstacle</label>
                          <input
                            type="text"
                            value={storyEvent}
                            onChange={(e) => setStoryEvent(e.target.value)}
                            className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14.5px]"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-[#475569] mb-1">Key Action</label>
                          <input
                            type="text"
                            value={storyAction}
                            onChange={(e) => setStoryAction(e.target.value)}
                            className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14.5px]"
                          />
                        </div>
                      </>
                    ) : category === 'application' ? (
                      <>
                        <div>
                          <label className="block font-semibold text-[#475569] mb-1">Date</label>
                          <input
                            type="text"
                            value={dateStr}
                            onChange={(e) => setDateStr(e.target.value)}
                            className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14.5px]"
                          />
                        </div>
                        {appMode === 'public' ? (
                          <>
                            <div>
                              <label className="block font-semibold text-[#475569] mb-1">Authority (To)</label>
                              <input
                                type="text"
                                value={authorityRole}
                                onChange={(e) => setAuthorityRole(e.target.value)}
                                className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14.5px]"
                              />
                            </div>
                            <div>
                              <label className="block font-semibold text-[#475569] mb-1">Village / Union</label>
                              <input
                                type="text"
                                value={villageInfo}
                                onChange={(e) => setVillageInfo(e.target.value)}
                                className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14.5px]"
                              />
                            </div>
                            <div>
                              <label className="block font-semibold text-[#475569] mb-1">Upazila / District</label>
                              <input
                                type="text"
                                value={place}
                                onChange={(e) => setPlace(e.target.value)}
                                className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14.5px]"
                              />
                            </div>
                          </>
                        ) : (
                          <>
                            <div>
                              <label className="block font-semibold text-[#475569] mb-1">Headmaster / Principal</label>
                              <select
                                value={headRole}
                                onChange={(e) => setHeadRole(e.target.value as 'Headmaster' | 'Principal')}
                                className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14.5px] bg-white"
                              >
                                <option value="Principal">Principal</option>
                                <option value="Headmaster">Headmaster</option>
                              </select>
                            </div>
                            <div>
                              <label className="block font-semibold text-[#475569] mb-1">Institution Name</label>
                              <input
                                type="text"
                                value={schoolName}
                                onChange={(e) => setSchoolName(e.target.value)}
                                className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14.5px]"
                              />
                            </div>
                          </>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block font-semibold text-[#475569] mb-1">Clean Topic</label>
                            <input
                              type="text"
                              value={cleanTopic}
                              onChange={(e) => setCleanTopic(e.target.value)}
                              className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14px]"
                            />
                          </div>
                          <div>
                            <label className="block font-semibold text-[#475569] mb-1">Place</label>
                            <input
                              type="text"
                              value={place}
                              onChange={(e) => setPlace(e.target.value)}
                              className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14px]"
                            />
                          </div>
                        </div>

                        {category === 'report' && (
                          <>
                            <div>
                              <label className="block font-semibold text-[#475569] mb-1">Headline</label>
                              <input
                                type="text"
                                value={headlineEn}
                                onChange={(e) => setHeadlineEn(e.target.value)}
                                className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14px]"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block font-semibold text-[#475569] mb-1">Date</label>
                                <input
                                  type="text"
                                  value={dateStr}
                                  onChange={(e) => setDateStr(e.target.value)}
                                  className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14px]"
                                />
                              </div>
                              {reportMode === 'cause_effect' ? (
                                <div>
                                  <label className="block font-semibold text-[#475569] mb-1">Newspaper</label>
                                  <input
                                    type="text"
                                    value={newspaperName}
                                    onChange={(e) => setNewspaperName(e.target.value)}
                                    className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14px]"
                                  />
                                </div>
                              ) : (
                                <div>
                                  <label className="block font-semibold text-[#475569] mb-1">School / College</label>
                                  <input
                                    type="text"
                                    value={schoolName}
                                    onChange={(e) => setSchoolName(e.target.value)}
                                    className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14px]"
                                  />
                                </div>
                              )}
                            </div>
                            {reportMode === 'cause_effect' ? (
                              <div>
                                <label className="block font-semibold text-[#475569] mb-1">Witness / Spokesperson</label>
                                <input
                                  type="text"
                                  value={witnessName}
                                  onChange={(e) => setWitnessName(e.target.value)}
                                  className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14px]"
                                />
                              </div>
                            ) : (
                              <div>
                                <label className="block font-semibold text-[#475569] mb-1">Key Activities</label>
                                <input
                                  type="text"
                                  value={eventActivity}
                                  onChange={(e) => setEventActivity(e.target.value)}
                                  className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14px]"
                                />
                              </div>
                            )}
                          </>
                        )}

                        {(category === 'letter_email' || category === 'dialogue') && (
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block font-semibold text-[#475569] mb-1">
                                {category === 'dialogue' ? 'Speaker 1' : 'Friend Name'}
                              </label>
                              <input
                                type="text"
                                value={friendName}
                                onChange={(e) => setFriendName(e.target.value)}
                                className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14px]"
                              />
                            </div>
                            <div>
                              <label className="block font-semibold text-[#475569] mb-1">
                                {category === 'dialogue' ? 'Speaker 2' : 'Your Name'}
                              </label>
                              <input
                                type="text"
                                value={category === 'dialogue' ? friend2Name : senderName}
                                onChange={(e) =>
                                  category === 'dialogue'
                                    ? setFriend2Name(e.target.value)
                                    : setSenderName(e.target.value)
                                }
                                className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14px]"
                              />
                            </div>
                            {category === 'letter_email' && letterMode === 'email' && (
                              <div className="col-span-2">
                                <label className="block font-semibold text-[#475569] mb-1">Receiver Email</label>
                                <input
                                  type="text"
                                  value={receiverEmail}
                                  onChange={(e) => setReceiverEmail(e.target.value)}
                                  className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14px]"
                                />
                              </div>
                            )}
                            {category === 'letter_email' && letterMode === 'letter' && (
                              <div className="col-span-2">
                                <label className="block font-semibold text-[#475569] mb-1">Your Address</label>
                                <input
                                  type="text"
                                  value={yourAddress}
                                  onChange={(e) => setYourAddress(e.target.value)}
                                  className="w-full h-9 px-2.5 rounded-md border border-[#D8DCE3] font-en text-[14px]"
                                />
                              </div>
                            )}
                          </div>
                        )}

                        {tone !== 'positive' && !(category === 'report' && reportMode === 'ceremony') && (
                          <div className="pt-2 border-t border-[#EEF0F3] space-y-2">
                            <p className="font-bold text-[#991B1B] text-[12.5px]">Reasons (R1–R5)</p>
                            {reasons.map((r, i) => (
                              <input
                                key={i}
                                type="text"
                                value={r.en}
                                onChange={(e) => {
                                  const next = [...reasons];
                                  next[i] = { ...next[i], en: e.target.value };
                                  setReasons(next);
                                }}
                                placeholder={`Reason ${i + 1}`}
                                className="w-full h-8.5 px-2.5 rounded-md border border-[#FECACA] bg-[#FFFBFB] font-en text-[14px]"
                              />
                            ))}
                            <p className="font-bold text-[#5B21B6] text-[12.5px] pt-1">Effects (E1–E3)</p>
                            {effects.map((ef, i) => (
                              <input
                                key={i}
                                type="text"
                                value={ef.en}
                                onChange={(e) => {
                                  const next = [...effects];
                                  next[i] = { ...next[i], en: e.target.value };
                                  setEffects(next);
                                }}
                                placeholder={`Effect ${i + 1}`}
                                className="w-full h-8.5 px-2.5 rounded-md border border-[#DDD6FE] bg-[#FAF9FF] font-en text-[14px]"
                              />
                            ))}
                          </div>
                        )}

                        {tone !== 'negative' && !(category === 'report' && reportMode === 'ceremony') && (
                          <div className="pt-2 border-t border-[#EEF0F3] space-y-2">
                            <p className="font-bold text-[#166534] text-[12.5px]">Key Benefits (B1–B3)</p>
                            {benefits.map((b, i) => (
                              <input
                                key={i}
                                type="text"
                                value={b.en}
                                onChange={(e) => {
                                  const next = [...benefits];
                                  next[i] = { ...next[i], en: e.target.value };
                                  setBenefits(next);
                                }}
                                placeholder={`Benefit ${i + 1}`}
                                className="w-full h-8.5 px-2.5 rounded-md border border-[#BBF7D0] bg-[#F6FEF9] font-en text-[14px]"
                              />
                            ))}
                          </div>
                        )}
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setReasons(DEFAULT_NEGATIVE_REASONS);
                        setEffects(DEFAULT_NEGATIVE_EFFECTS);
                        setBenefits(DEFAULT_POSITIVE_BENEFITS);
                        setPlace('Dhaka');
                        setDateStr(todayReadable());
                        setWitnessName('a local social worker');
                        setNewspaperName('The Daily Star');
                      }}
                      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#64748B] hover:text-[#0F172A] cursor-pointer pt-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      ডিফল্ট স্লটে ফিরে যান
                    </button>
                  </div>
                )}
              </section>
            )}
          </aside>

          {/* RIGHT ZONE: Verification Strip + Live Color-Coded Preview Paper */}
          <div className="lg:col-span-8 space-y-4 print-layout-full">
            {/* Verification & Adaptation Status Banner */}
            {verificationBanner && (
              <section
                className={`no-print rounded-xl border px-4 py-3 flex flex-col sm:flex-row sm:items-start justify-between gap-3 ${
                  verificationBanner.fitStatus === 'fit'
                    ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#14532D]'
                    : verificationBanner.fitStatus === 'adapt'
                      ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#78350F]'
                      : 'bg-[#FEF2F2] border-[#FECACA] text-[#7F1D1D]'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 font-bold text-[14.5px]">
                    {verificationBanner.fitStatus === 'fit' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : verificationBanner.fitStatus === 'adapt' ? (
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                    ) : (
                      <Shuffle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{verificationBanner.headline}</span>
                    {topicBn ? (
                      <span className="font-normal text-[13px] opacity-80">· {topicBn}</span>
                    ) : null}
                  </div>
                  <p className="text-[13.5px] leading-relaxed">{verificationBanner.detail}</p>
                  {verificationBanner.notes.length > 0 && (
                    <ul className="list-disc pl-5 text-[13px] space-y-0.5 pt-0.5">
                      {verificationBanner.notes.map((n, i) => (
                        <li key={i}>{n}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {verificationBanner.fitStatus !== 'fit' && (
                  <button
                    type="button"
                    onClick={switchToSuggestedTone}
                    className="shrink-0 px-3 py-1.5 rounded-md bg-white border border-current/25 text-[12.5px] font-bold hover:bg-white/80 whitespace-nowrap cursor-pointer"
                  >
                    {verificationBanner.recommendedTone === 'positive'
                      ? 'Positive ফরম্যাটে নিন'
                      : verificationBanner.recommendedTone === 'negative'
                        ? 'Negative ফরম্যাটে নিন'
                        : 'Mixed ফরম্যাটে নিন'}
                  </button>
                )}
              </section>
            )}

            {/* Live Editorial Paper Card */}
            <article className="bg-white border border-[#D4D9E1] rounded-xl shadow-sm overflow-hidden">
              {/* Paper Action Toolbar */}
              <div className="no-print px-4 sm:px-6 py-3 bg-[#FAFAF8] border-b border-[#E2E4E9] flex flex-wrap items-center justify-between gap-2">
                {renderSlotLegend()}
                <div className="flex items-center gap-2 ml-auto shrink-0">
                  {category === 'story' && (
                    <button
                      type="button"
                      onClick={() => setShowBangla((v) => !v)}
                      className="px-2.5 py-1 rounded-md border border-[#D8DCE3] bg-white text-[12.5px] font-semibold text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
                    >
                      {showBangla ? 'বাংলা লুকান' : 'বাংলা অর্থ দেখুন'}
                    </button>
                  )}
                  {(category === 'paragraph' || category === 'composition') && (
                    <button
                      type="button"
                      onClick={() => setShowVocab((v) => !v)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[12.5px] font-semibold cursor-pointer ${
                        showVocab ? 'bg-[#0F172A] text-white border-[#0F172A]' : 'bg-white text-[#334155] border-[#D8DCE3] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>ভোকাবুলারি</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => void handleCopyPreview()}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0F172A] text-white text-[12.5px] font-semibold hover:bg-[#1E293B] cursor-pointer transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#4ADE80]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'কপি হয়েছে' : 'কপি করুন'}</span>
                  </button>
                </div>
              </div>

              {/* Crisp Paper Body */}
              <div ref={previewRef} className="px-5 sm:px-9 py-7 sm:py-8">
                {renderPreviewContent()}
              </div>
            </article>

            {/* Optional Essential Vocabulary Strip */}
            {showVocab && (category === 'paragraph' || category === 'composition') && (
              <section className="no-print bg-white border border-[#DFE2E7] rounded-xl p-4 sm:p-5 space-y-3">
                <h3 className="text-[14.5px] font-bold text-[#0F172A]">
                  সহায়ক শব্দভাণ্ডার ({tone === 'negative' ? 'Negative' : 'Positive'} Essential Vocabulary)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[14.5px]">
                  {(tone === 'negative' ? NEGATIVE_ESSENTIAL_VOCAB : POSITIVE_ESSENTIAL_VOCAB).map((v) => (
                    <div key={v.en} className="flex items-baseline justify-between gap-2 py-1 border-b border-[#F1F5F9]">
                      <span className="font-en font-bold text-[#0F172A]">{v.en}</span>
                      <span className="text-[#475569]">{v.bn}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </main>

      <TopicDirectoryModal
        open={directoryOpen}
        onClose={() => setDirectoryOpen(false)}
        activeCategory={category}
        activeTone={tone}
        onSelectMainTopic={(t) => applyMainTopic(t, true)}
        onSelectReportPreset={applyReportPreset}
        onSelectCeremony={applyCeremony}
        onSelectPublicApp={applyPublicApp}
        onSelectSchoolApp={applySchoolApp}
        onSelectStory={applyStory}
      />

      <ScrollEdgeButton />
    </div>
  );
}
