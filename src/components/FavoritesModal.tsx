import { useState, useMemo } from 'react';
import {
  X,
  Star,
  Trash2,
  Search,
  ExternalLink,
  BookOpen,
  HelpCircle,
  FileText,
  AlertCircle,
} from 'lucide-react';
import { useBookmarks, type BookmarkItem } from '../utils/bookmarkStore';
import { PrintTemplateButton } from './PrintControls';

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToRule?: (topic: string, code: string) => void;
}

type FilterType = 'all' | 'rules' | 'sentences';
type TopicFilter = 'all' | 'verbs' | 'changing' | 'other';

export function FavoritesModal({ isOpen, onClose, onJumpToRule }: FavoritesModalProps) {
  const { bookmarks, removeBookmark, clearBookmarks } = useBookmarks();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<FilterType>('all');
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const filteredBookmarks = useMemo(() => {
    return bookmarks.filter((b) => {
      // Type filter
      if (typeFilter === 'rules' && b.type !== 'rule') return false;
      if (typeFilter === 'sentences' && b.type !== 'sentence') return false;

      // Topic filter
      if (topicFilter === 'verbs' && b.topic !== 'verbs') return false;
      if (topicFilter === 'changing' && b.topic !== 'changing') return false;
      if (topicFilter === 'other' && (b.topic === 'verbs' || b.topic === 'changing')) return false;

      // Search query
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        (b.code || '').toLowerCase().includes(q) ||
        (b.title || '').toLowerCase().includes(q) ||
        (b.topicTitle || '').toLowerCase().includes(q) ||
        Boolean(b.formula && b.formula.toLowerCase().includes(q)) ||
        Boolean(b.summaryBn && b.summaryBn.toLowerCase().includes(q)) ||
        Boolean(b.questionText && b.questionText.toLowerCase().includes(q)) ||
        Boolean(b.answerText && b.answerText.toLowerCase().includes(q)) ||
        Boolean(b.explanationBn && b.explanationBn.toLowerCase().includes(q)) ||
        Boolean(b.ref && b.ref.toLowerCase().includes(q))
      );
    });
  }, [bookmarks, typeFilter, topicFilter, search]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 print:static print:bg-white print:p-0 print:block">
      <div className="bg-white dark:bg-[#131B2E] border border-[#CBD5E1] dark:border-[#222F43] rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden text-[#0F172A] dark:text-[#F8FAFC] print:max-w-none print:max-h-none print:overflow-visible print:border-0 print:shadow-none print:rounded-none">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E2E4E9] dark:border-[#1F2C42] flex items-center justify-between gap-3 bg-[#FAFAF8] dark:bg-[#0E1626]">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded-lg bg-[#FEF3C7] dark:bg-[#78350F]/40 text-[#D97706] dark:text-[#FBBF24]">
              <Star className="w-5 h-5 fill-current" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[19px] sm:text-[21px] font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-snug">
                  পছন্দের নিয়ম ও উদাহরণ (Favorite Rules)
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[12px] font-bold bg-[#E2E8F0] dark:bg-[#1E293B] text-[#334155] dark:text-[#CBD5E1]">
                  {bookmarks.length}
                </span>
              </div>
              <p className="text-[13.5px] text-[#64748B] dark:text-[#94A3B8]">
                রিভিশনের জন্য আপনার সংরক্ষিত গুরুত্বপূর্ণ নিয়ম ও বাক্যের তালিকা
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {bookmarks.length > 0 ? (
              <PrintTemplateButton
                variant="icon"
                title="টেম্পলেট বেছে নিয়ে প্রিয় নিয়মের তালিকা প্রিন্ট বা PDF সেভ করুন"
              />
            ) : null}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer transition-colors"
              aria-label="বন্ধ করুন"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Toolbar: Search & Filters */}
        <div className="no-print p-4 border-b border-[#EEF0F3] dark:border-[#1F2C42] bg-white dark:bg-[#131B2E] space-y-3">
          <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="রুল কোড, শব্দ বা বাক্য খুঁজুন..."
                className="w-full h-9.5 pl-9 pr-8 rounded-lg border border-[#D8DCE3] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0E1626] text-[14px] text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/40"
              />
              {search ? (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : null}
            </div>

            {/* Clear All Button */}
            {bookmarks.length > 0 ? (
              confirmClear ? (
                <div className="flex items-center gap-1.5 shrink-0 animate-in fade-in">
                  <span className="text-[12.5px] text-[#B91C1C] dark:text-[#F87171] font-semibold">
                    সব মুছবেন?
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      clearBookmarks();
                      setConfirmClear(false);
                    }}
                    className="px-2.5 py-1 rounded-md bg-[#DC2626] text-white text-[12.5px] font-bold hover:bg-[#B91C1C] cursor-pointer"
                  >
                    হ্যাঁ
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="px-2 py-1 rounded-md border border-[#D8DCE3] text-[12.5px] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
                  >
                    না
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#FECACA] dark:border-[#991B1B]/60 text-[#B91C1C] dark:text-[#F87171] hover:bg-[#FEF2F2] dark:hover:bg-[#7F1D1D]/30 text-[13px] font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>সব মুছুন</span>
                </button>
              )
            ) : null}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-[13px]">
            {/* Topic Filter */}
            <div className="inline-flex items-center rounded-lg border border-[#D8DCE3] dark:border-[#334155] p-0.5 bg-[#F8FAFC] dark:bg-[#0E1626]">
              <button
                type="button"
                onClick={() => setTopicFilter('all')}
                className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                  topicFilter === 'all'
                    ? 'bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] shadow-xs'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A]'
                }`}
              >
                সব বিষয়
              </button>
              <button
                type="button"
                onClick={() => setTopicFilter('verbs')}
                className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                  topicFilter === 'verbs'
                    ? 'bg-[#0F766E] text-white shadow-xs'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A]'
                }`}
              >
                Right Form of Verbs
              </button>
              <button
                type="button"
                onClick={() => setTopicFilter('changing')}
                className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                  topicFilter === 'changing'
                    ? 'bg-[#1E3A8A] text-white shadow-xs'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A]'
                }`}
              >
                Changing Sentences
              </button>
            </div>

            {/* Type Filter */}
            <div className="inline-flex items-center rounded-lg border border-[#D8DCE3] dark:border-[#334155] p-0.5 bg-[#F8FAFC] dark:bg-[#0E1626]">
              <button
                type="button"
                onClick={() => setTypeFilter('all')}
                className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                  typeFilter === 'all'
                    ? 'bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] shadow-xs'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A]'
                }`}
              >
                সব ধরন
              </button>
              <button
                type="button"
                onClick={() => setTypeFilter('rules')}
                className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                  typeFilter === 'rules'
                    ? 'bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] shadow-xs'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A]'
                }`}
              >
                শুধু নিয়ম
              </button>
              <button
                type="button"
                onClick={() => setTypeFilter('sentences')}
                className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                  typeFilter === 'sentences'
                    ? 'bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] shadow-xs'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A]'
                }`}
              >
                শুধু বাক্য / উদাহরণ
              </button>
            </div>
          </div>
        </div>

        {/* Bookmarks List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 bg-[#F6F6F2] dark:bg-[#0B0F19] print:overflow-visible print:bg-white print:p-2">
          {filteredBookmarks.length === 0 ? (
            <div className="py-14 px-4 text-center max-w-md mx-auto space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#FEF3C7] dark:bg-[#78350F]/30 text-[#D97706] dark:text-[#FBBF24] flex items-center justify-center">
                <Star className="w-7 h-7" />
              </div>
              <h3 className="text-[18px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                {bookmarks.length === 0
                  ? 'কোনো প্রিয় নিয়ম সংরক্ষিত নেই'
                  : 'খোঁজার ফলাফলে কিছু পাওয়া যায়নি'}
              </h3>
              <p className="text-[14.5px] text-[#64748B] dark:text-[#94A3B8] leading-[1.6]">
                {bookmarks.length === 0
                  ? 'যেকোনো নিয়ম বা উদাহরণের পাশে থাকা ⭐ তারায় ক্লিক করলেই সেটি এখানে জমা হবে। আপনি পরীক্ষার আগে দ্রুত রিভিশন দিতে পারবেন।'
                  : 'অন্য শব্দ দিয়ে চেষ্টা করুন বা ফিল্টার পরিবর্তন করুন।'}
              </p>
            </div>
          ) : (
            filteredBookmarks.map((item) => (
              <article
                key={item.id}
                className="print-card bg-white dark:bg-[#131B2E] border border-[#DFE2E7] dark:border-[#1F2C42] rounded-xl p-4 sm:p-5 shadow-xs hover:shadow-md transition-shadow space-y-2.5 relative group"
              >
                {/* Card Top: Badges & Remove */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEF0F3] dark:border-[#1F2C42] pb-2">
                  <div className="flex flex-wrap items-center gap-2 text-[13px]">
                    <span className="font-en font-bold px-2 py-0.5 rounded-md bg-[#0F766E]/10 dark:bg-[#0F766E]/30 text-[#0F766E] dark:text-[#2DD4BF]">
                      {item.code}
                    </span>
                    <span className="font-semibold text-[#475569] dark:text-[#94A3B8]">
                      {item.topicTitle}
                    </span>
                    {item.ref ? (
                      <>
                        <span className="text-[#CBD5E1] dark:text-[#475569]">·</span>
                        <span className="font-en text-[#64748B] dark:text-[#94A3B8]">{item.ref}</span>
                      </>
                    ) : null}
                  </div>

                  <div className="flex items-center gap-1">
                    {onJumpToRule ? (
                      <button
                        type="button"
                        onClick={() => {
                          onJumpToRule(item.topic, item.code || item.ruleCode || '');
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[12.5px] font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:bg-[#F0FDFA] dark:hover:bg-[#0F766E]/20 transition-colors cursor-pointer"
                        title="এই নিয়মের মূল পৃষ্ঠায় যান"
                      >
                        <span>নিয়মে যান</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => removeBookmark(item.id)}
                      className="p-1 rounded-md text-[#94A3B8] hover:text-[#DC2626] hover:bg-[#FEF2F2] dark:hover:bg-[#7F1D1D]/30 transition-colors cursor-pointer"
                      title="পছন্দের তালিকা থেকে মুছুন"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Content: Rule or Sentence */}
                {item.type === 'rule' ? (
                  <div className="space-y-2">
                    <h4 className="text-[17px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {item.title}
                    </h4>
                    {item.formula ? (
                      <div className="p-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0E1626] border border-[#E2E4E9] dark:border-[#1F2C42] font-en font-semibold text-[14.5px] text-[#0F766E] dark:text-[#2DD4BF]">
                        {item.formula}
                      </div>
                    ) : null}
                    {item.summaryBn ? (
                      <p className="print-explanation text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-[1.7]">
                        {item.summaryBn}
                      </p>
                    ) : null}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {item.questionText ? (
                      <div>
                        <span className="text-[12.5px] font-bold text-[#64748B] dark:text-[#94A3B8] block mb-0.5">
                          প্রশ্ন:
                        </span>
                        <p className="font-en text-[17px] font-medium text-[#0F172A] dark:text-[#F8FAFC] leading-snug">
                          {item.questionText}
                        </p>
                      </div>
                    ) : null}

                    {item.answerText ? (
                      <div className="p-2.5 rounded-lg bg-[#ECFDF5] dark:bg-[#064E3B]/30 border border-[#A7F3D0] dark:border-[#065F46]">
                        <span className="text-[12.5px] font-bold text-[#047857] dark:text-[#34D399] block mb-0.5">
                          সঠিক রূপ:
                        </span>
                        <p className="font-en text-[17px] font-bold text-[#064E3B] dark:text-[#A7F3D0] leading-snug">
                          {item.answerText}
                        </p>
                      </div>
                    ) : null}

                    {item.explanationBn ? (
                      <div className="print-explanation p-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0E1626] border border-[#E2E4E9] dark:border-[#1F2C42] text-[14.5px] text-[#334155] dark:text-[#CBD5E1] leading-[1.7]">
                        <strong className="text-[#0F766E] dark:text-[#2DD4BF] mr-1.5">
                          ব্যাখ্যা:
                        </strong>
                        {item.explanationBn}
                      </div>
                    ) : null}
                  </div>
                )}
              </article>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="no-print px-5 py-3 border-t border-[#E2E4E9] dark:border-[#1F2C42] bg-[#FAFAF8] dark:bg-[#0E1626] flex items-center justify-between text-[13px] text-[#64748B] dark:text-[#94A3B8]">
          <span>
            প্রদর্শিত: {filteredBookmarks.length}টি {typeFilter === 'rules' ? 'নিয়ম' : typeFilter === 'sentences' ? 'উদাহরণ' : 'আইটেম'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#0F172A] dark:bg-[#2A374E] text-white hover:bg-[#1E293B] cursor-pointer font-medium"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
}
