import { useEffect, useMemo, useState } from 'react';
import { X, Search, CheckCircle2, AlertTriangle, Shuffle, Star } from 'lucide-react';
import {
  CAUSE_EFFECT_PRESETS,
  WRITING_TOPICS,
  WRITING_TOPIC_COUNTS,
  type TopicSubKind,
  type TopicTone,
  type WritingTopicItem,
} from '../data/writingTopics';
import {
  CEREMONY_TOPICS,
  PUBLIC_APPLICATION_TOPICS,
  SCHOOL_APPLICATION_TOPICS,
  STORY_FORMATS,
  type WritingCategoryId,
  type WritingToneMode,
} from '../data/writingTemplates';

export interface TopicDirectoryModalProps {
  open: boolean;
  onClose: () => void;
  activeCategory: WritingCategoryId;
  activeTone: WritingToneMode;
  onSelectMainTopic: (topic: WritingTopicItem) => void;
  onSelectReportPreset: (presetId: string) => void;
  onSelectCeremony: (ceremonyId: string) => void;
  onSelectPublicApp: (appId: string) => void;
  onSelectSchoolApp: (appId: string) => void;
  onSelectStory: (formatId: 'story-1' | 'story-2' | 'story-3' | 'story-4', storyTitle: string) => void;
}

type ModalSection = 'all_topics' | 'reports' | 'applications' | 'stories';

const SUB_KIND_LABELS: Record<TopicSubKind, string> = {
  virtue: 'পজিটিভ গুণ/বিষয়',
  problem: 'সামাজিক সমস্যা',
  mixed: 'মিশ্র',
  narrative: 'ঘটনা/ভ্রমণ',
  descriptive: 'বর্ণনামূলক',
  process: 'পদ্ধতিমূলক',
  comparative: 'তুলনামূলক',
  personal: 'ব্যক্তিগত/কল্পনা',
  national: 'জাতীয় দিবস',
};

export function TopicDirectoryModal({
  open,
  onClose,
  activeCategory,
  activeTone,
  onSelectMainTopic,
  onSelectReportPreset,
  onSelectCeremony,
  onSelectPublicApp,
  onSelectSchoolApp,
  onSelectStory,
}: TopicDirectoryModalProps) {
  const getInitialSection = (cat: WritingCategoryId): ModalSection =>
    cat === 'report'
      ? 'reports'
      : cat === 'application'
        ? 'applications'
        : cat === 'story'
          ? 'stories'
          : 'all_topics';

  const [section, setSection] = useState<ModalSection>(() => getInitialSection(activeCategory));
  const [toneFilter, setToneFilter] = useState<'all' | TopicTone>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (open) {
      setSection(getInitialSection(activeCategory));
    }
  }, [open, activeCategory]);

  const filteredTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return WRITING_TOPICS.filter((t) => {
      if (toneFilter !== 'all' && t.tone !== toneFilter) return false;
      if (!q) return true;
      return (
        t.en.toLowerCase().includes(q) ||
        t.clean.toLowerCase().includes(q) ||
        t.bn.toLowerCase().includes(q) ||
        SUB_KIND_LABELS[t.subKind].toLowerCase().includes(q)
      );
    });
  }, [search, toneFilter]);

  const filteredReportPresets = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return CAUSE_EFFECT_PRESETS;
    return CAUSE_EFFECT_PRESETS.filter(
      (p) =>
        p.enTitle.toLowerCase().includes(q) ||
        p.bnTitle.toLowerCase().includes(q) ||
        p.headlineEn.toLowerCase().includes(q),
    );
  }, [search]);

  const filteredCeremonies = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return CEREMONY_TOPICS;
    return CEREMONY_TOPICS.filter(
      (c) => c.en.toLowerCase().includes(q) || c.bn.toLowerCase().includes(q),
    );
  }, [search]);

  const filteredPublicApps = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return PUBLIC_APPLICATION_TOPICS;
    return PUBLIC_APPLICATION_TOPICS.filter(
      (a) => a.subjectEn.toLowerCase().includes(q) || a.bnLabel.toLowerCase().includes(q),
    );
  }, [search]);

  const filteredSchoolApps = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SCHOOL_APPLICATION_TOPICS;
    return SCHOOL_APPLICATION_TOPICS.filter(
      (a) => a.subjectEn.toLowerCase().includes(q) || a.bnLabel.toLowerCase().includes(q),
    );
  }, [search]);

  const filteredStories = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STORY_FORMATS.map((f) => ({
      ...f,
      stories: f.stories.filter(
        (s) =>
          !q ||
          s.en.toLowerCase().includes(q) ||
          s.bn.toLowerCase().includes(q) ||
          f.titleEn.toLowerCase().includes(q) ||
          f.titleBn.toLowerCase().includes(q),
      ),
    })).filter((f) => f.stories.length > 0);
  }, [search]);

  if (!open) return null;

  const getFitTag = (t: WritingTopicItem) => {
    const fit = activeTone === 'negative' ? t.fitNeg : activeTone === 'positive' ? t.fitPos : t.tone === 'm' ? 'fit' : 'adapt';
    if (fit === 'fit') {
      return (
        <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#15803D] whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5" />
          সরাসরি
        </span>
      );
    }
    if (fit === 'adapt') {
      return (
        <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#B45309] whitespace-nowrap">
          <AlertTriangle className="w-3.5 h-3.5" />
          সংশোধনসহ
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#B91C1C] whitespace-nowrap">
        <Shuffle className="w-3.5 h-3.5" />
        ভিন্ন টোন
      </span>
    );
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#D4D9E1] rounded-xl shadow-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[#E2E4E9] flex items-center justify-between gap-3 bg-[#FAFAF8]">
          <div>
            <h2 className="text-[18px] font-bold text-[#0F172A]">
              টপিক ডিরেক্টরি ও দ্রুত সার্চ
            </h2>
            <p className="text-[13px] text-[#64748B]">
              মোট {WRITING_TOPIC_COUNTS.total}টি যাচাইকৃত টপিক · ২৪টি রিপোর্ট · ১৮টি আবেদন · ৭১টি গল্প
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="p-1.5 rounded-md border border-[#D8DCE3] bg-white text-[#475569] hover:text-[#0F172A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section Tabs + Search */}
        <div className="px-4 sm:px-5 py-3 border-b border-[#EEF0F3] space-y-2.5 bg-white">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['all_topics', `Paragraph / Comp (${WRITING_TOPIC_COUNTS.total})`],
                ['reports', 'Report (24)'],
                ['applications', 'Application (18)'],
                ['stories', 'Story (71)'],
              ] as Array<[ModalSection, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setSection(id)}
                className={`px-3 py-1.5 rounded-md text-[13px] font-semibold border cursor-pointer transition-colors ${
                  section === id
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-white text-[#334155] border-[#D8DCE3] hover:bg-[#F8FAFC]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
                placeholder="ইংরেজি বা বাংলায় টপিক খুঁজুন (যেমন: Tree, যানজট, Mobile, Honesty)..."
                className="w-full h-9.5 pl-9 pr-8 rounded-lg border border-[#D4D9E1] bg-[#FCFCFA] text-[14.5px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]"
              />
              {search ? (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : null}
            </div>

            {section === 'all_topics' ? (
              <div className="flex items-center gap-1 shrink-0">
                {(
                  [
                    ['all', `সব (${WRITING_TOPIC_COUNTS.total})`],
                    ['p', `পজিটিভ (${WRITING_TOPIC_COUNTS.positive})`],
                    ['n', `নেগেটিভ (${WRITING_TOPIC_COUNTS.negative})`],
                    ['m', `মিশ্র (${WRITING_TOPIC_COUNTS.mixed})`],
                  ] as Array<['all' | TopicTone, string]>
                ).map(([tId, tLabel]) => (
                  <button
                    key={tId}
                    type="button"
                    onClick={() => setToneFilter(tId)}
                    className={`px-2.5 py-1.5 rounded-md text-[12.5px] font-semibold border cursor-pointer whitespace-nowrap transition-colors ${
                      toneFilter === tId
                        ? tId === 'p'
                          ? 'bg-[#15803D] text-white border-[#15803D]'
                          : tId === 'n'
                            ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                            : tId === 'm'
                              ? 'bg-[#92400E] text-white border-[#92400E]'
                              : 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-white text-[#475569] border-[#E2E4E9] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {tLabel}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {/* Body List */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-1 bg-[#F8F8F5]">
          {section === 'all_topics' && (
            <>
              <div className="px-2 pb-1.5 flex items-center justify-between text-[12.5px] text-[#64748B]">
                <span>পাওয়া গেছে: {filteredTopics.length}টি টপিক (ক্লিক করলেই ফরম্যাটে বসে যাবে)</span>
                <span>★ = অতিরিক্ত গুরুত্বপূর্ণ · MIX = উভয় দিক</span>
              </div>
              {filteredTopics.length === 0 ? (
                <p className="text-center text-[14.5px] text-[#64748B] py-10">
                  কোনো টপিক মেলেনি। মূল বক্সে নিজের মতো টপিক লিখে AI দিয়ে যাচাই করতে পারেন।
                </p>
              ) : (
                <div className="bg-white border border-[#E2E4E9] rounded-lg divide-y divide-[#EEF0F3]">
                  {filteredTopics.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => {
                        onSelectMainTopic(topic);
                        onClose();
                      }}
                      className="w-full text-left px-3.5 py-2.5 hover:bg-[#F4F6FA] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span
                            className={`text-[12px] font-bold ${
                              topic.tone === 'p'
                                ? 'text-[#15803D]'
                                : topic.tone === 'n'
                                  ? 'text-[#B91C1C]'
                                  : 'text-[#92400E]'
                            }`}
                          >
                            {topic.tone === 'p' ? 'POS' : topic.tone === 'n' ? 'NEG' : 'MIX'}
                          </span>
                          <span className="font-en font-bold text-[15.5px] text-[#0F172A]">
                            {topic.en}
                          </span>
                          {topic.isExtra ? (
                            <Star className="w-3.5 h-3.5 text-[#B45309] fill-[#F59E0B] shrink-0" />
                          ) : null}
                        </div>
                        <p className="text-[13.5px] text-[#475569] leading-snug">
                          {topic.bn}
                          <span className="text-[#94A3B8] mx-1.5">·</span>
                          <span className="text-[#64748B] text-[12.5px]">
                            {SUB_KIND_LABELS[topic.subKind]}
                          </span>
                        </p>
                      </div>
                      <div className="shrink-0 flex items-center gap-2">{getFitTag(topic)}</div>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {section === 'reports' && (
            <div className="space-y-4">
              <div>
                <h3 className="px-1 pb-2 text-[13.5px] font-bold text-[#9A3412]">
                  কারণ ও ফলাফল ভিত্তিক প্রতিবেদন (১৪টি পূর্ণ প্রিসেট — R1–R5 ও E1–E3 সহ)
                </h3>
                <div className="bg-white border border-[#E2E4E9] rounded-lg divide-y divide-[#EEF0F3]">
                  {filteredReportPresets.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onSelectReportPreset(p.id);
                        onClose();
                      }}
                      className="w-full text-left px-3.5 py-2.5 hover:bg-[#FEF6F2] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div>
                        <p className="font-en font-bold text-[15.5px] text-[#0F172A]">{p.enTitle}</p>
                        <p className="text-[13px] text-[#64748B]">
                          {p.bnTitle} · <span className="font-en">{p.headlineEn}</span>
                        </p>
                      </div>
                      <span className="text-[12.5px] font-semibold text-[#9A3412] shrink-0">লোড করুন</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="px-1 pb-2 text-[13.5px] font-bold text-[#1E3A8A]">
                  প্রতিষ্ঠানের অনুষ্ঠান ও জাতীয় দিবস প্রতিবেদন (১০টি)
                </h3>
                <div className="bg-white border border-[#E2E4E9] rounded-lg divide-y divide-[#EEF0F3]">
                  {filteredCeremonies.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        onSelectCeremony(c.id);
                        onClose();
                      }}
                      className="w-full text-left px-3.5 py-2.5 hover:bg-[#F4F6FA] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div>
                        <p className="font-en font-bold text-[15.5px] text-[#0F172A]">{c.en}</p>
                        <p className="text-[13px] text-[#64748B]">{c.bn}</p>
                      </div>
                      <span className="text-[12.5px] font-semibold text-[#1E3A8A] shrink-0">লোড করুন</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {section === 'applications' && (
            <div className="space-y-4">
              <div>
                <h3 className="px-1 pb-2 text-[13.5px] font-bold text-[#0369A1]">
                  জনকল্যাণমূলক আবেদন — Chairman / UNO / DC / MP (৬টি)
                </h3>
                <div className="bg-white border border-[#E2E4E9] rounded-lg divide-y divide-[#EEF0F3]">
                  {filteredPublicApps.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => {
                        onSelectPublicApp(a.id);
                        onClose();
                      }}
                      className="w-full text-left px-3.5 py-2.5 hover:bg-[#F0F9FF] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div>
                        <p className="font-en font-bold text-[15px] text-[#0F172A] capitalize">{a.subjectEn}</p>
                        <p className="text-[13px] text-[#64748B]">{a.bnLabel}</p>
                      </div>
                      <span className="text-[12.5px] font-semibold text-[#0369A1] shrink-0">ব্যবহার করুন</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="px-1 pb-2 text-[13.5px] font-bold text-[#0F766E]">
                  স্কুল/কলেজ সুবিধা — Headmaster / Principal (১২টি)
                </h3>
                <div className="bg-white border border-[#E2E4E9] rounded-lg divide-y divide-[#EEF0F3]">
                  {filteredSchoolApps.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => {
                        onSelectSchoolApp(a.id);
                        onClose();
                      }}
                      className="w-full text-left px-3.5 py-2.5 hover:bg-[#F0FDFA] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div>
                        <p className="font-en font-bold text-[15px] text-[#0F172A] capitalize">{a.subjectEn}</p>
                        <p className="text-[13px] text-[#64748B]">{a.bnLabel}</p>
                      </div>
                      <span className="text-[12.5px] font-semibold text-[#0F766E] shrink-0">ব্যবহার করুন</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {section === 'stories' && (
            <div className="space-y-4">
              {filteredStories.map((fmt) => (
                <div key={fmt.id}>
                  <h3 className="px-1 pb-1.5 text-[13.5px] font-bold text-[#92400E]">
                    {fmt.code}: {fmt.titleEn} — {fmt.titleBn} ({fmt.stories.length}টি)
                  </h3>
                  <div className="bg-white border border-[#E2E4E9] rounded-lg divide-y divide-[#EEF0F3]">
                    {fmt.stories.map((st, idx) => (
                      <button
                        key={`${fmt.id}-${idx}`}
                        type="button"
                        onClick={() => {
                          onSelectStory(fmt.id, st.en);
                          onClose();
                        }}
                        className="w-full text-left px-3.5 py-2 hover:bg-[#FFFBEB] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div>
                          <p className="font-en font-bold text-[15px] text-[#0F172A]">{st.en}</p>
                          <p className="text-[13px] text-[#64748B]">{st.bn}</p>
                        </div>
                        <span className="text-[12.5px] font-semibold text-[#92400E] shrink-0">খুলুন</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
