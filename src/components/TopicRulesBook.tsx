import { useMemo, useState } from 'react';
import { ArrowLeftRight, ArrowUpRight, BookOpen } from 'lucide-react';
import type { GapRuleGroup } from '../data/prepositionData';
import { RfvRulesSheet } from './RfvRulesSheet';
import {
  DIFFICULTY_META,
  FREQUENCY_META,
  RuleCopyButton,
  RulesFilterBar,
  classifyDifficulty,
  classifyFrequency,
  type RuleDifficulty,
  type RuleFrequency,
} from './RuleBookControls';
import { PrintTemplateButton } from './PrintControls';
import { highlightText } from '../utils/highlightText';

function buildGapRuleCopyText(group: GapRuleGroup): string {
  const lines: string[] = [`${group.code} — ${group.title}`];
  if (group.formula) lines.push(`Structure: ${group.formula}`);
  lines.push(`ব্যাখ্যা: ${group.summaryBn}`);
  if (group.whyBn && group.whyBn !== group.summaryBn) lines.push(`কারণ: ${group.whyBn}`);
  if (group.trapBn) lines.push(`সাবধান: ${group.trapBn}`);
  const sample = group.examples[0];
  if (sample) lines.push(`Example: ${sample.questionText} → ${sample.answerText}`);
  return lines.join('\n');
}

interface TopicRulesBookProps {
  questionNoLabel: string;
  title: string;
  groups: GapRuleGroup[];
  totalExamples: number;
  onJumpToRule: (idOrCode: string) => void;
  onOpenAlternativeRules?: () => void;
  showRfvQuickSheetToggle?: boolean;
}

export function TopicRulesBook({
  questionNoLabel,
  title,
  groups,
  totalExamples,
  onJumpToRule,
  onOpenAlternativeRules,
  showRfvQuickSheetToggle = false,
}: TopicRulesBookProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [rfvMode, setRfvMode] = useState<'book' | 'compact'>('book');
  const [filterText, setFilterText] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<RuleDifficulty>('all');
  const [frequencyFilter, setFrequencyFilter] = useState<RuleFrequency>('all');

  const uniqueCategories = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const g of groups) {
      if (g.category && !seen.has(g.category)) {
        seen.add(g.category);
        list.push(g.category);
      }
    }
    return list;
  }, [groups]);

  // Preserve 1-based global rule index across the entire topic
  const indexedGroups = useMemo(
    () =>
      groups.map((g, idx) => ({
        group: g,
        ruleNo: idx + 1,
      })),
    [groups],
  );

  const categoryFilteredGroups = useMemo(() => {
    if (selectedCategory === 'all') return indexedGroups;
    return indexedGroups.filter((item) => item.group.category === selectedCategory);
  }, [indexedGroups, selectedCategory]);

  const visibleGroups = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return categoryFilteredGroups.filter(({ group }) => {
      const diff = classifyDifficulty(group.formula, group.summaryBn, group.trapBn);
      const freq = classifyFrequency(group.count);
      if (difficultyFilter !== 'all' && diff !== difficultyFilter) return false;
      if (frequencyFilter !== 'all' && freq !== frequencyFilter) return false;
      if (!q) return true;
      const haystack = [
        group.code,
        group.title,
        group.category,
        group.formula,
        group.summaryBn,
        group.whyBn,
        group.trapBn,
        DIFFICULTY_META[diff].label,
        FREQUENCY_META[freq].label,
      ]
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [categoryFilteredGroups, filterText, difficultyFilter, frequencyFilter]);

  const groupedSections = useMemo(() => {
    const sections: Array<{
      category: string;
      items: Array<{ group: GapRuleGroup; ruleNo: number }>;
    }> = [];
    const byCat = new Map<string, Array<{ group: GapRuleGroup; ruleNo: number }>>();

    for (const item of visibleGroups) {
      const cat = item.group.category || title;
      let arr = byCat.get(cat);
      if (!arr) {
        arr = [];
        byCat.set(cat, arr);
        sections.push({ category: cat, items: arr });
      }
      arr.push(item);
    }
    return sections;
  }, [visibleGroups, title]);

  if (showRfvQuickSheetToggle && rfvMode === 'compact') {
    return (
      <div className="space-y-4">
        <div className="no-print bg-white border border-[#DFE2E7] rounded-xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[14px] font-semibold text-[#0F172A]">
            <BookOpen className="w-4 h-4 text-[#047857]" />
            <span>Right Form of Verbs — Rules ফরম্যাট</span>
          </div>
          <div className="inline-flex items-center rounded-lg border border-[#D8DCE3] bg-[#F8FAFC] p-0.5">
            <button
              type="button"
              onClick={() => setRfvMode('book')}
              className="px-3 py-1 rounded-md text-[13px] font-semibold text-[#334155] hover:text-[#0F172A] cursor-pointer"
            >
              বিস্তারিত Rules বই ({groups.length}টি)
            </button>
            <button
              type="button"
              onClick={() => setRfvMode('compact')}
              className="px-3 py-1 rounded-md text-[13px] font-semibold bg-[#047857] text-white cursor-pointer"
            >
              ১/২ পৃষ্ঠা শর্ট শিট
            </button>
          </div>
        </div>
        <RfvRulesSheet
          groups={groups}
          onJumpToRule={onJumpToRule}
          onOpenAlternativeRules={onOpenAlternativeRules}
        />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Top Interactive Controls & Print Bar */}
      <div className="no-print bg-white border border-[#DFE2E7] rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#1E3A8A]">
              <BookOpen className="w-4 h-4" />
              <span>
                {questionNoLabel} · {title} — Rules Book &amp; এক নজরে ছক ({groups.length}টি নিয়ম)
              </span>
            </div>
            <h2 className="font-en text-[22px] sm:text-[24px] font-bold text-[#0F172A] mt-0.5">
              Rules of {title}
            </h2>
            <p className="text-[14.5px] text-[#475569] mt-0.5">
              নিচের ছক বা যেকোনো নিয়মের কোডে ক্লিক করলে সরাসরি সেই নিয়ম ও বোর্ড উদাহরণে চলে যাবে।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {showRfvQuickSheetToggle ? (
              <div className="inline-flex items-center rounded-lg border border-[#D8DCE3] bg-[#F8FAFC] p-0.5">
                <button
                  type="button"
                  onClick={() => setRfvMode('book')}
                  className="px-3 py-1.5 rounded-md text-[13px] font-semibold bg-[#1E3A8A] text-white cursor-pointer"
                >
                  বিস্তারিত Rules বই ({groups.length}টি)
                </button>
                <button
                  type="button"
                  onClick={() => setRfvMode('compact')}
                  className="px-3 py-1.5 rounded-md text-[13px] font-semibold text-[#334155] hover:text-[#0F172A] cursor-pointer"
                >
                  ১/২ পৃষ্ঠা শর্ট শিট
                </button>
              </div>
            ) : null}

            {onOpenAlternativeRules ? (
              <button
                type="button"
                onClick={onOpenAlternativeRules}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#9A3412]/35 bg-[#FFF7ED] hover:bg-[#FFEDD5] text-[#9A3412] text-[13.5px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                title="সূত্রভিত্তিক Alternative Rules, সব সংযুক্ত উদাহরণ ও অনুশীলন দেখুন"
              >
                <ArrowLeftRight className="w-4 h-4" />
                <span className="font-en">Alternative Rules</span>
              </button>
            ) : null}

            <PrintTemplateButton
              variant="teal"
              label="A4 PDF / প্রিন্ট"
              title="টেম্পলেট বেছে নিয়ে বর্তমান Rules শীটটি প্রিন্ট বা PDF সেভ করুন"
            />
          </div>
        </div>

        {/* Category Filter Strip (if topic has multiple categories) */}
        {uniqueCategories.length > 1 ? (
          <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#EEF0F3]">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-md text-[13.5px] font-semibold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                selectedCategory === 'all'
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                  : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9] hover:border-[#CBD5E1] hover:bg-white'
              }`}
            >
              <span className="font-en">All Rules</span>
              <span
                className={`text-[12px] tabular-nums ${
                  selectedCategory === 'all' ? 'text-white/85' : 'text-[#64748B]'
                }`}
              >
                ({groups.length})
              </span>
            </button>

            {uniqueCategories.map((cat) => {
              const count = groups.filter((g) => g.category === cat).length;
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-md text-[13.5px] font-semibold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-[#FAFAF8] text-[#334155] border-[#E2E4E9] hover:border-[#CBD5E1] hover:bg-white'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[12px] tabular-nums ${
                      isActive ? 'text-white/85' : 'text-[#64748B]'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}

        <RulesFilterBar
          filterText={filterText}
          onFilterTextChange={setFilterText}
          difficulty={difficultyFilter}
          onDifficultyChange={setDifficultyFilter}
          frequency={frequencyFilter}
          onFrequencyChange={setFrequencyFilter}
          matchedCount={visibleGroups.length}
          totalCount={categoryFilteredGroups.length}
        />
      </div>

      {/* Main Framed Rules Book Document */}
      <div className="rules-book-print bg-white border border-[#CBD5E1] rounded-xl p-5 sm:p-7 space-y-6 shadow-sm">
        {/* Classic Black Banner Header matching Changing Sentences Rules */}
        <div className="rules-book-banner rounded-md bg-[#0F172A] text-white py-2.5 px-4 text-center space-y-0.5">
          <h1 className="font-en text-[20px] sm:text-[23px] font-bold tracking-wide">
            Rules of {title}
          </h1>
          <p className="text-[13.5px] text-white/85">
            {questionNoLabel} · মোট {groups.length}টি নিয়ম · {totalExamples}টি বোর্ড উদাহরণ
            {selectedCategory !== 'all' ? ` · ${selectedCategory}` : ''}
          </p>
        </div>

        {/* 1. "এক নজরে" Clickable Quick-Reference Table */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[18px] font-bold text-[#0F172A]">
              এক নজরে — {title} ({visibleGroups.length}টি নিয়ম)
            </h2>
            <span className="no-print text-[13px] font-medium text-[#1E3A8A]">
              যেকোনো সারিতে ক্লিক করে সরাসরি নিয়ম ও উদাহরণে যান
            </span>
          </div>

          <div className="overflow-x-auto border border-[#0F172A]/40 rounded-lg">
            <table className="w-full text-left border-collapse text-[14.5px]">
              <thead>
                <tr className="bg-[#F4F5F7] border-b border-[#0F172A]/35 text-[#0F172A]">
                  <th className="py-2.5 px-3 font-bold border-r border-[#CBD5E1] whitespace-nowrap">
                    নং / কোড
                  </th>
                  <th className="py-2.5 px-3 font-bold border-r border-[#CBD5E1]">
                    নিয়মের ধরন ও শিরোনাম
                  </th>
                  <th className="py-2.5 px-3 font-bold border-r border-[#CBD5E1]">
                    গঠন / সংকেত (Structure)
                  </th>
                  <th className="py-2.5 px-3 font-bold border-r border-[#CBD5E1]">
                    মূল নিয়ম (বাংলায়)
                  </th>
                  <th className="no-print py-2.5 px-3 font-bold whitespace-nowrap">
                    উদাহরণ
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8DCE3]">
                {visibleGroups.map(({ group, ruleNo }) => (
                  <tr
                    key={group.id}
                    onClick={() => onJumpToRule(group.id)}
                    className="hover:bg-[#EFF6FF]/60 transition-colors cursor-pointer align-top"
                    title={`${group.code} নিয়ম ও উদাহরণে সরাসরি যেতে ক্লিক করুন`}
                  >
                    <td className="py-2.5 px-3 border-r border-[#E2E4E9] whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <span className="rules-mk-solid min-w-[22px] h-[22px] px-1 rounded-[3px] bg-[#0F172A] text-white font-en text-[12px] font-bold inline-flex items-center justify-center tabular-nums">
                          {ruleNo}
                        </span>
                        <span className="font-en font-bold text-[#1E3A8A] text-[13.5px]">
                          {group.code}
                        </span>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 border-r border-[#E2E4E9]">
                      <div className="font-bold text-[#0F172A] leading-snug">{group.title}</div>
                      {group.category ? (
                        <div className="text-[12px] text-[#64748B] mt-0.5">{group.category}</div>
                      ) : null}
                    </td>
                    <td className="py-2.5 px-3 border-r border-[#E2E4E9] font-en font-medium text-[#1E3A8A] leading-snug">
                      {group.formula}
                    </td>
                    <td className="py-2.5 px-3 border-r border-[#E2E4E9] text-[#334155] leading-snug">
                      {group.summaryBn}
                    </td>
                    <td className="no-print py-2.5 px-3 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onJumpToRule(group.id);
                        }}
                        className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded border border-[#1E3A8A]/25 bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1E3A8A] font-en text-[12px] font-bold transition-colors cursor-pointer"
                      >
                        <span>{group.count}টি</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. Category-Grouped Detailed Rule Book Sections */}
        <div className="space-y-7 pt-2">
          {groupedSections.map((section) => (
            <section key={section.category} className="space-y-3.5">
              {/* Double-ruled centered H2 divider matching Changing Sentences Rules */}
              <div className="flex items-center gap-3 pt-1 print-group-header">
                <div className="flex-1 border-t border-b border-[#0F172A]/50 h-[3px]" />
                <h2 className="text-[17.5px] sm:text-[19px] font-bold px-3.5 py-0.5 rounded border border-[#0F172A]/70 bg-white text-[#0F172A] text-center">
                  {section.category}
                </h2>
                <div className="flex-1 border-t border-b border-[#0F172A]/50 h-[3px]" />
              </div>

              <div className="space-y-2.5">
                {section.items.map(({ group, ruleNo }) => {
                  const sampleExamples = group.examples.slice(0, 2);
                  const diffMeta = DIFFICULTY_META[classifyDifficulty(group.formula, group.summaryBn, group.trapBn)];
                  const freqMeta = FREQUENCY_META[classifyFrequency(group.count)];

                  return (
                    <div
                      key={group.id}
                      className="rules-book-card flex items-start gap-3 py-3 px-3.5 rounded-lg border border-[#EAEDF1] bg-white"
                    >
                      <div className="pt-0.5 shrink-0 flex flex-col items-center gap-1">
                        <span className="rules-mk-solid min-w-[26px] h-[24px] px-1.5 rounded-[3px] bg-[#0F172A] text-white font-en text-[13px] font-bold inline-flex items-center justify-center tabular-nums">
                          {ruleNo}
                        </span>
                        <span className="font-en text-[11px] font-bold text-[#64748B]">
                          {group.code}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0 flex-1 text-[15.5px] text-[#141923] leading-[1.7] text-justify">
                            <span className="font-bold underline decoration-1 underline-offset-4 mr-1.5 text-[#0F172A]">
                              {highlightText(group.title, filterText)}:
                            </span>
                            <span className="print-explanation">{highlightText(group.summaryBn, filterText)}</span>
                            {group.whyBn && group.whyBn !== group.summaryBn ? (
                              <span className="print-explanation text-[#334155]"> ({highlightText(group.whyBn, filterText)})</span>
                            ) : null}
                          </div>

                          <div className="no-print flex items-center gap-1.5 shrink-0">
                            <span className={`px-1.5 py-0.5 rounded border text-[11px] font-semibold ${diffMeta.badgeClass}`}>
                              {diffMeta.label}
                            </span>
                            <span
                              className={`px-1.5 py-0.5 rounded border text-[11px] font-semibold tabular-nums ${freqMeta.badgeClass}`}
                              title={`মোট ${group.count}টি বোর্ড উদাহরণ`}
                            >
                              {freqMeta.label} ({group.count})
                            </span>
                            <RuleCopyButton text={buildGapRuleCopyText(group)} />
                          </div>
                        </div>

                        {group.formula ? (
                          <div className="px-3 py-1.5 rounded border border-[#D8DCE3] bg-[#FAFAF8] text-[14.5px] text-[#0F172A]">
                            <span className="font-en font-bold text-[#1E3A8A] mr-1.5">
                              Structure:
                            </span>
                            <span className="font-en font-medium">{highlightText(group.formula, filterText)}</span>
                          </div>
                        ) : null}

                        {group.trapBn ? (
                          <div className="print-explanation flex items-start gap-2 text-[14.5px] text-[#334155] bg-[#FFFBEB]/70 border border-[#FDE68A] rounded px-3 py-1.5">
                            <span className="font-bold text-[#92400E] shrink-0">★</span>
                            <span>
                              <strong className="text-[#92400E]">সাবধান: </strong>
                              {highlightText(group.trapBn, filterText)}
                            </span>
                          </div>
                        ) : null}

                        {sampleExamples.length > 0 ? (
                          <div className="space-y-1.5">
                            {sampleExamples.map((ex) => {
                              const isTable = ex.blankLabel === 'table';
                              return (
                                <div
                                  key={ex.id}
                                  className="rules-ex-grid rounded border border-[#E2E4E9] bg-[#F4F5F7] px-3 py-2 grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-1 text-[14.5px]"
                                >
                                  <div className="leading-snug text-[#0F172A]">
                                    <span className="font-en font-bold mr-1.5 text-[#1E3A8A]">
                                      {isTable ? 'Columns:' : 'Question:'}
                                    </span>
                                    <span className="font-en">{highlightText(ex.questionText, filterText)}</span>
                                  </div>
                                  <div className="leading-snug text-[#0F172A]">
                                    <span className="font-en font-bold mr-1.5 text-[#047857]">
                                      Answer:
                                    </span>
                                    <span className="font-en">{highlightText(ex.answerText, filterText)}</span>
                                    {ex.answer && !isTable && !ex.blankLabel.startsWith('দাগ') ? (
                                      <span className="ml-1.5 font-en text-[12.5px] font-bold text-[#1E3A8A]">
                                        [{ex.answer}]
                                      </span>
                                    ) : null}
                                    {ex.ref ? (
                                      <span className="ml-2 font-en text-[12px] text-[#64748B]">
                                        ({ex.ref})
                                      </span>
                                    ) : null}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        ) : null}

                        <div className="no-print flex flex-wrap items-center gap-2 pt-0.5">
                          <span className="text-[12.5px] font-semibold text-[#64748B]">
                            অভ্যাস ও বোর্ড উদাহরণে যান:
                          </span>
                          <button
                            type="button"
                            onClick={() => onJumpToRule(group.id)}
                            className="inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded border border-[#1E3A8A]/25 bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1E3A8A] font-en text-[12px] font-bold transition-colors cursor-pointer"
                          >
                            <span>
                              {group.code} ({group.count}টি উদাহরণ)
                            </span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
          {visibleGroups.length === 0 ? (
            <div className="no-print text-center py-8 px-4 rounded-lg border border-dashed border-[#CBD5E1] text-[#64748B]">
              এই ফিল্টারে কোনো নিয়ম পাওয়া যায়নি। অন্য কঠিনতা, ফ্রিকোয়েন্সি বা শব্দ দিয়ে চেষ্টা করুন।
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
