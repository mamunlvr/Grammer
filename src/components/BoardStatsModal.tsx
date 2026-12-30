import { useMemo } from 'react';
import { BarChart3, X } from 'lucide-react';
import type { GapRuleGroup } from '../data/prepositionData';

interface BoardStatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  questionNoLabel: string;
  groups: GapRuleGroup[];
  onJumpToRule: (ruleId: string) => void;
}

const KNOWN_BOARDS = [
  'Dhaka',
  'Rajshahi',
  'Cumilla',
  'Jashore',
  'Chattogram',
  'Sylhet',
  'Barishal',
  'Dinajpur',
  'Mymensingh',
];

export function BoardStatsModal({
  isOpen,
  onClose,
  title,
  questionNoLabel,
  groups,
  onJumpToRule,
}: BoardStatsModalProps) {
  const stats = useMemo(() => {
    const yearCounts: Record<string, number> = {};
    const boardCounts: Record<string, number> = {};
    let totalItems = 0;

    for (const g of groups) {
      for (const ex of g.examples) {
        totalItems++;
        const refText = `${ex.boardName || ''} ${ex.ref || ''}`;
        const yearsFound = new Set(refText.match(/20\d\d/g) || []);
        for (const y of yearsFound) {
          yearCounts[y] = (yearCounts[y] || 0) + 1;
        }
        for (const b of KNOWN_BOARDS) {
          if (refText.toLowerCase().includes(b.toLowerCase())) {
            boardCounts[b] = (boardCounts[b] || 0) + 1;
          }
        }
      }
    }

    const years = Object.entries(yearCounts).sort((a, b) => a[0].localeCompare(b[0]));
    const maxYear = Math.max(1, ...years.map((y) => y[1]));

    const boards = Object.entries(boardCounts).sort((a, b) => b[1] - a[1]);
    const maxBoard = Math.max(1, ...boards.map((b) => b[1]));

    const ruleRank = [...groups].sort((a, b) => b.count - a.count);
    const maxRule = Math.max(1, ...ruleRank.map((r) => r.count));

    return { totalItems, years, maxYear, boards, maxBoard, ruleRank, maxRule };
  }, [groups]);

  if (!isOpen) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[1px]">
      <div className="bg-white border border-[#D8DCE3] rounded-2xl shadow-2xl w-full max-w-[820px] max-h-[88vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E2E4E9] bg-[#FAFAF8] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <BarChart3 className="w-5 h-5 text-[#1E3A8A] shrink-0" />
            <div className="min-w-0">
              <h2 className="text-[18px] sm:text-[20px] font-bold text-[#0F172A] leading-tight truncate">
                {questionNoLabel} · {title} — বোর্ড, সাল ও নিয়ম বিশ্লেষণ চার্ট
              </h2>
              <p className="text-[13.5px] text-[#64748B]">
                মোট {stats.totalItems}টি বিশ্লেষিত উদাহরণ ও {groups.length}টি বিশুদ্ধ নিয়ম থেকে স্বয়ংক্রিয়ভাবে হিসাবকৃত
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="p-1.5 rounded-lg border border-[#E2E4E9] bg-white text-[#475569] hover:text-[#0F172A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto rule-scroll p-5 space-y-6">
          {/* Year-wise chart */}
          {stats.years.length > 0 ? (
            <section className="space-y-3">
              <h3 className="text-[16px] font-bold text-[#0F172A]">
                ১. কোন সালে কতটি উদাহরণ এসেছে
              </h3>
              <div className="space-y-2 bg-[#FAFAF8] border border-[#E2E4E9] rounded-xl p-4">
                {stats.years.map(([year, count]) => {
                  const pct = Math.round((count / stats.maxYear) * 100);
                  return (
                    <div key={year} className="grid grid-cols-12 items-center gap-2 text-[14.5px]">
                      <span className="col-span-2 font-en font-bold text-[#0F172A] tabular-nums">
                        {year}
                      </span>
                      <div className="col-span-8 h-5 bg-[#E2E8F0] rounded overflow-hidden">
                        <div
                          className="h-full bg-[#1E3A8A] rounded transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="col-span-2 font-en text-right font-semibold text-[#334155] tabular-nums">
                        {count} বার
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          ) : null}

          {/* Board-wise chart */}
          {stats.boards.length > 0 ? (
            <section className="space-y-3">
              <h3 className="text-[16px] font-bold text-[#0F172A]">
                ২. কোন বোর্ডে কতটি প্রশ্ন এসেছে
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {stats.boards.map(([board, count]) => {
                  const pct = Math.round((count / stats.maxBoard) * 100);
                  return (
                    <div
                      key={board}
                      className="bg-[#FAFAF8] border border-[#E2E4E9] rounded-lg px-3.5 py-2.5 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-[14px]">
                        <span className="font-en font-bold text-[#0F172A]">{board} Board</span>
                        <span className="font-en font-semibold text-[#0F766E] tabular-nums">
                          {count}টি
                        </span>
                      </div>
                      <div className="h-2 bg-[#E2E8F0] rounded overflow-hidden">
                        <div
                          className="h-full bg-[#0F766E] rounded"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ) : null}

          {/* Most Frequent Rules Ranking */}
          <section className="space-y-3">
            <h3 className="text-[16px] font-bold text-[#0F172A]">
              ৩. কোন নিয়মটি সবচেয়ে বেশি এসেছে (যেকোনো নিয়মে ক্লিক করে সরাসরি যান)
            </h3>
            <div className="border border-[#E2E4E9] rounded-xl overflow-hidden divide-y divide-[#EEF0F3]">
              {stats.ruleRank.map((r, i) => {
                const share = stats.totalItems > 0 ? ((r.count / stats.totalItems) * 100).toFixed(1) : '0';
                const pct = Math.round((r.count / stats.maxRule) * 100);
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToRule(r.id);
                    }}
                    className="w-full text-left px-4 py-3 bg-white hover:bg-[#F8FAFC] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-2 text-[14.5px]">
                        <span className="font-en text-[12.5px] font-bold text-[#64748B] w-6 tabular-nums">
                          #{i + 1}
                        </span>
                        <span className="font-en font-bold text-[#1E3A8A]">{r.code}</span>
                        <span className="font-semibold text-[#0F172A] truncate">{r.title}</span>
                      </div>
                      <div className="ml-8 h-1.5 bg-[#E2E8F0] rounded overflow-hidden">
                        <div className="h-full bg-[#B45309] rounded" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                    <div className="text-right shrink-0 tabular-nums">
                      <p className="font-en text-[14px] font-bold text-[#0F172A]">{r.count} বার</p>
                      <p className="font-en text-[12px] text-[#64748B]">{share}%</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
