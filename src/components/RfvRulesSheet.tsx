import { useState } from 'react';
import { ArrowLeftRight, ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import type { GapRuleGroup } from '../data/prepositionData';
import { PrintTemplateButton } from './PrintControls';

interface SimpleRuleSheetItem {
  code: string;
  shortTitle: string;
  clueBn: string;
  formulaBn: string;
  howBn: string;
  examples: Array<{ q: string; a: string; why: string }>;
  trapBn: string;
}

const RFV_SIMPLE_RULES: SimpleRuleSheetItem[] = [
  {
    code: 'RF-01',
    shortTitle: 'Modal · do/does/did · have to → V1',
    clueBn: 'can, could, should, must, may, might, will, would, do/does/did not, have to, are to',
    formulaBn: 'এগুলোর পর → সরাসরি মূল Verb (V1)',
    howBn: 's/es, ed বা ing কিছুই লাগবে না। (তবে কাজটি অন্য কেউ করলে: Modal + be + V3)।',
    examples: [
      { q: 'We should ___ our elders.', a: 'respect', why: 'should-এর পর সরাসরি V1' },
      { q: 'The power of the students ___ (not develop).', a: 'does not develop', why: 'আসল Subject (the power) একবচন → does not + V1' },
    ],
    trapBn: '‘does not’ (একবচন), ‘do not’ (বহুবচন), ‘did not’ (অতীত)—সবগুলোর পরই শুধু V1!',
  },
  {
    code: 'RF-02',
    shortTitle: 'অন্য কেউ কাজ করলে (Passive) → be + V3',
    clueBn: 'Subject নিজে কাজ করে না, প্রায়ই শেষে ‘by’ থাকে',
    formulaBn: 'am / is / are / was / were / been / being + V3 (অথবা সরাসরি V3)',
    howBn: 'জিনিসটি নিজে কাজ করতে না পারলে (যেমন চিঠি লেখা হয়, পানি দূষিত হয়) V3 বসাও।',
    examples: [
      { q: '1st January ___ as book festival.', a: 'is observed', why: 'তারিখ নিজে পালন করে না → is + V3' },
      { q: 'The advice ___ by a friend is useful.', a: 'given', why: '‘যা দেওয়া হয়’ → সংক্ষিপ্ত V3' },
    ],
    trapBn: '‘is/was’ দেখলেই V-ing দিও না! আগে দেখো কাজটা Subject নিজে করছে কিনা।',
  },
  {
    code: 'RF-03',
    shortTitle: 'Preposition, বিশেষ ‘to’ ও cannot help → V-ing',
    clueBn: 'of, in, for, by, without, after, before, with a view to, look forward to, cannot help',
    formulaBn: 'এগুলোর ঠিক পর → Verb + ing',
    howBn: 'শূন্যস্থানের আগে Preposition বা এই বিশেষ Phrase গুলো থাকলেই শেষে -ing যোগ করো।',
    examples: [
      { q: 'We keep fit by ___ rules.', a: 'following', why: 'Preposition ‘by’-এর পর V-ing' },
      { q: 'We came with a view to ___ him.', a: 'helping', why: '‘with a view to’-এর পর V-ing' },
    ],
    trapBn: 'সাধারণ ‘to’ → V1 (to go); কিন্তু ‘with a view to / look forward to’ → V-ing! ‘cannot but’ → V1।',
  },
  {
    code: 'RF-04',
    shortTitle: 'সাধারণ সত্য / অভ্যাস → V1 নাকি V1 + s/es?',
    clueBn: 'চিরন্তন সত্য, প্রতিদিনের অভ্যাস, always, often, usually',
    formulaBn: 'একবচন (he/she/it/একটা নাম) → V1 + s/es · বহুবচন (I/We/You/They) → শুধু V1',
    howBn: 'আগে আসল Subject খুঁজে বের করো: একা হলে s/es দাও, অনেকজন বা I/We/You/They হলে শুধু V1।',
    examples: [
      { q: 'The sun ___ in the east.', a: 'rises', why: '(The sun) একবচন → V1 + s' },
      { q: 'The sufferings of the people ___ no bounds.', a: 'know', why: 'আসল Subject (sufferings) বহুবচন → V1' },
    ],
    trapBn: 'মাঝে ‘of’ থাকলে (A of B) সবসময় ‘of’-এর আগের শব্দটা (A) দেখে s/es ঠিক করবে!',
  },
  {
    code: 'RF-05',
    shortTitle: 'এখন বা তখন কাজ চলছে → be + V-ing',
    clueBn: 'now, at present, at this moment, day by day, today, gradually',
    formulaBn: 'বর্তমানে চলছে → am/is/are + V-ing · অতীতে চলছিল → was/were + V-ing',
    howBn: 'বাক্যে ‘চলছে / বাড়ছে / ঘটছে’ ভাব থাকলে Subject দেখে am/is/are/was/were + V-ing বসাও।',
    examples: [
      { q: 'The world ___ day by day.', a: 'is changing', why: '‘day by day’ = চলছে → is + V-ing' },
      { q: 'They ___ now living outside.', a: 'are', why: '‘living’ আগেই আছে → শুধু are' },
    ],
    trapBn: 'know, love, like, seem, believe, want—এগুলোতে সাধারণত -ing হয় না।',
  },
  {
    code: 'RF-06',
    shortTitle: 'অতীত ঘটনা → V2 (অথবা was / were / did not + V1)',
    clueBn: 'yesterday, ago, last year, in 1971, once, long ago, one day, অতীত গল্প',
    formulaBn: 'হ্যাঁ-বোধক → V2 · না-বোধক → did not + V1 · ‘ছিল’ → was (এক) / were (অনেক)',
    howBn: 'কাজটি আগেই ঘটে শেষ হয়ে গেছে বুঝলে Verb-এর Past রূপ (V2) বসাও।',
    examples: [
      { q: 'He ___ his life in 1971.', a: 'sacrificed', why: '‘in 1971’ = অতীত → V2' },
      { q: 'Sultan ___ to pay the coins.', a: 'did not agree', why: 'অতীতে না-বোধক → did not + V1' },
    ],
    trapBn: '‘did not’-এর পর কখনো V2 লিখবে না! আর দুটি অতীত কাজের আগে যেটা ঘটে → had + V3।',
  },
  {
    code: 'RF-07',
    shortTitle: 'এইমাত্র শেষ (have/has + V3) · চলছে (been + V-ing)',
    clueBn: 'just, already, yet, recently, lately, so far, ever · since / for + সময়',
    formulaBn: 'শেষ হয়েছে → have/has + V3 · অতীত থেকে চলছে → have/has been + V-ing',
    howBn: 'কাজ শেষ হয়ে ফল আছে বুঝলে একবচনে has, বহুবচনে have + V3। আর ‘তখন থেকে এখনো’ বুঝলে been + V-ing।',
    examples: [
      { q: 'It ___ the world smaller.', a: 'has made', why: 'Subject (It) একবচন → has + V3' },
      { q: 'He ___ here since his birth.', a: 'has been living', why: '‘since his birth’ = এখনো চলছে' },
    ],
    trapBn: 'Passive হলে (অন্য কেউ করলে) ‘have/has been + V3’ হয় (যেমন: has been forbidden)।',
  },
  {
    code: 'RF-08',
    shortTitle: 'শর্ত (If), ভবিষ্যৎ (will) ও অতীত বলা (would)',
    clueBn: 'If, Unless, Otherwise, ভবিষ্যৎ অর্থ, He said/challenged that',
    formulaBn: 'If + V1 → will/can + V1 · If + V2 → would/could + V1 · If + had+V3 → would have+V3',
    howBn: 'দুই অংশের সময় মেলাও: বর্তমানে ‘will/can’, অতীতে ‘would/could’। সাধারণ ভবিষ্যতে ‘will + V1’।',
    examples: [
      { q: 'If we idle time, we ___ behind.', a: 'will lag', why: 'If + V1 আছে → will + V1' },
      { q: 'He said that he ___ for the exam.', a: 'would sit', why: 'আগে অতীত (said) → will বদলে would' },
    ],
    trapBn: '‘If’ যুক্ত অংশে কখনো ‘will’ বসবে না! (সঠিক: ‘If he comes’, ভুল: ‘If he will come’)।',
  },
  {
    code: 'RF-09',
    shortTitle: 'একই বাক্যে দ্বিতীয় কাজ → V-ing',
    clueBn: 'বাক্যে আগেই একটা মূল Verb আছে · শুরুতে ‘while’ · ‘start’ · বাক্যের শুরুতে Subject',
    formulaBn: 'দ্বিতীয় কাজ (নিজে করলে) → V-ing · while + V-ing · start + V-ing',
    howBn: 'একই অংশে দুটি মূল Verb হয় না। তাই বাড়তি কাজটি ‘করে / অবস্থায়’ বোঝাতে -ing হয়।',
    examples: [
      { q: '___ in the morning, we get fresh air.', a: 'Walking', why: 'শুরুতে ‘হাঁটলে/হাঁটার মাধ্যমে’ → V-ing' },
      { q: 'They start ___ seriously.', a: 'preparing', why: '‘start’-এর পর → V-ing' },
    ],
    trapBn: 'নিজে করলে V-ing, আর অন্য কারো দ্বারা করা হলে V3 (যেমন: books enriched)।',
  },
  {
    code: 'RF-10',
    shortTitle: 'হওয়া বা থাকা (মূল Verb হিসেবে be / have)',
    clueBn: 'অন্য কাজের Verb নেই · ‘হয় / আছে / ছিল’ অর্থ · ‘There’ দিয়ে শুরু',
    formulaBn: 'একবচন → is / was / has · বহুবচন → are / were / have',
    howBn: 'বর্তমানে is/are/has/have, অতীতে was/were/had। বাক্য ‘There’ দিয়ে শুরু হলে পরের Noun-টি দেখো।',
    examples: [
      { q: 'There ___ many paths open.', a: 'are', why: 'পরের Noun (many paths) বহুবচন → are' },
      { q: 'There ___ no water anywhere.', a: 'was', why: 'পরের Noun (no water) একবচন + অতীত → was' },
    ],
    trapBn: '‘There’ দেখে কখনো বচন ঠিক করবে না—সবসময় শূন্যস্থানের পরের আসল Noun-টি দেখবে!',
  },
  {
    code: 'RF-11',
    shortTitle: 'who / which / that-এর পরের Verb',
    clueBn: 'শূন্যস্থানের ঠিক আগে who, which বা that',
    formulaBn: 'আগের শব্দ একবচন → is/was/has/V1+s · বহুবচন → are/were/have/V1',
    howBn: 'who/which/that-এর নিজস্ব বচন নেই; ঠিক তার আগের শব্দটা (Noun) দেখেই Verb ঠিক করো।',
    examples: [
      { q: 'Those who ___ for the country are patriots.', a: 'die', why: 'আগের শব্দ (Those) বহুবচন → die' },
      { q: 'Knowledge is a river that ___ still.', a: 'does not stay', why: 'আগের শব্দ (a river) একবচন → does not' },
    ],
    trapBn: '‘who’ দেখলেই ‘is’ বসিও না—আগের শব্দ বহুবচন হলে ‘are/have/V1’। অতীত হলে V2।',
  },
  {
    code: 'RF-12',
    shortTitle: 'উদ্দেশ্য (to / so that) ও make / help / let → V1',
    clueBn: 'to, in order to, so that · make/help/let + Object',
    formulaBn: 'to + V1 · so that + S + can/could + V1 · make/help/let + কাউকে + V1 (to ছাড়া)',
    howBn: '‘করার জন্য’ বোঝালে to + V1 বা so that + can/could + V1। আর make/help/let-এর পর to ছাড়া V1।',
    examples: [
      { q: 'He works hard so that he ___ well.', a: 'can do', why: '‘so that’ + বর্তমান → can + V1' },
      { q: 'This will help you ___ fit.', a: 'keep', why: 'help + you → ‘to’ ছাড়াই V1' },
    ],
    trapBn: '‘make people understand’, ‘let us save’—এগুলোতে ‘to’ বা ‘-ing’ কখনো বসাবে না!',
  },
  {
    code: 'RF-13',
    shortTitle: 'Verb নয় — এখানে Noun রূপ বসাবে!',
    clueBn: 'a, an, the, any, my, our, his, her, their',
    formulaBn: 'a / an / the / any / possessive + Noun',
    howBn: 'এই শব্দগুলোর পর কাজের Verb বসে না, একটি নাম বা গুণ (Noun) বসে।',
    examples: [
      { q: 'They have no ___ of their language.', a: 'command', why: '‘no/any’-এর পর Noun রূপ' },
    ],
    trapBn: 'command, help, love, wish—এগুলোর Verb ও Noun বানান একই, শুধু অর্থ বদলায়।',
  },
];

interface RfvRulesSheetProps {
  groups: GapRuleGroup[];
  onJumpToRule: (code: string) => void;
  onOpenAlternativeRules?: () => void;
}

export function RfvRulesSheet({
  groups,
  onJumpToRule,
  onOpenAlternativeRules,
}: RfvRulesSheetProps) {
  const [printPages, setPrintPages] = useState<'1p' | '2p'>('2p');
  const countMap = new Map(groups.map((g) => [g.code, g.count]));

  return (
    <section
      className={`rfv-sheet-root ${printPages === '1p' ? 'rfv-print-1p' : 'rfv-print-2p'}`}
    >
      {/* Top Toolbar (hidden on print) */}
      <div className="no-print mb-4 bg-white border border-[#DFE2E7] rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-bold text-[#0F172A] leading-snug">
            Right Form of Verbs — ১৩টি সহজ নিয়ম (এক নজরে)
          </h2>
          <p className="text-[14.5px] text-[#475569] mt-0.5">
            সব ১৩টি নিয়ম সহজ ভাষায় এক জায়গায়। প্রিন্ট বা PDF সেভ করতে নিচের পৃষ্ঠা মাপ বেছে নিন।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex items-center rounded-lg border border-[#D8DCE3] bg-[#F8FAFC] p-0.5">
            <button
              type="button"
              onClick={() => setPrintPages('1p')}
              className={`px-3 py-1.5 rounded-md text-[13.5px] font-semibold cursor-pointer transition-colors ${
                printPages === '1p'
                  ? 'bg-[#047857] text-white'
                  : 'text-[#334155] hover:text-[#0F172A]'
              }`}
            >
              ১ পৃষ্ঠা (সংক্ষিপ্ত)
            </button>
            <button
              type="button"
              onClick={() => setPrintPages('2p')}
              className={`px-3 py-1.5 rounded-md text-[13.5px] font-semibold cursor-pointer transition-colors ${
                printPages === '2p'
                  ? 'bg-[#047857] text-white'
                  : 'text-[#334155] hover:text-[#0F172A]'
              }`}
            >
              ২ পৃষ্ঠা (সহজ ও বড়)
            </button>
          </div>

          {onOpenAlternativeRules ? (
            <button
              type="button"
              onClick={onOpenAlternativeRules}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#9A3412]/35 bg-[#FFF7ED] hover:bg-[#FFEDD5] text-[#9A3412] text-[13.5px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Alternative Rules, সব সংযুক্ত উদাহরণ ও অনুশীলন দেখুন"
            >
              <ArrowLeftRight className="w-4 h-4" />
              <span className="font-en">Alternative Rules</span>
            </button>
          ) : null}

          <PrintTemplateButton
            variant="solid"
            label={`প্রিন্ট / PDF (${printPages === '1p' ? '১ পৃষ্ঠা' : '২ পৃষ্ঠা'})`}
            title="টেম্পলেট বেছে নিয়ে RFV শর্ট শিট প্রিন্ট বা PDF সেভ করুন"
          />
        </div>
      </div>

      {/* Printable Sheet Container */}
      <div className="rfv-sheet-paper bg-white border border-[#CBD5E1] rounded-xl p-4 sm:p-6 print:border-0 print:rounded-none print:p-0">
        {/* Sheet Header */}
        <div className="rfv-sheet-header border-b-2 border-[#0F172A] pb-2.5 mb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h1 className="font-en text-[20px] sm:text-[22px] font-bold text-[#0F172A] leading-tight rfv-h1">
              Right Form of Verbs — 13 Easy Rules Cheat Sheet
            </h1>
            <p className="text-[13.5px] text-[#334155] mt-0.5 rfv-sub">
              কী দেখবে → কী বসাবে → সহজ উদাহরণ → সাবধান! (SSC English 2nd Paper)
            </p>
          </div>
          <div className="text-[12.5px] font-semibold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] px-2.5 py-1 rounded rfv-badge whitespace-nowrap">
            মোট ১৩টি নিয়ম · ৭৩৪টি বোর্ড উদাহরণ
          </div>
        </div>

        {/* 4-Step Quick Checklist */}
        <div className="rfv-checklist mb-3 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5]/60 px-3 py-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#064E3B]">
          <span className="font-bold inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            উত্তর করার ৪ ধাপ:
          </span>
          <span>① আগে Modal / to / Prep আছে?</span>
          <span>② কাজ নিজে করছে (Active) নাকি অন্য কেউ (Passive)?</span>
          <span>③ আসল Subject এক নাকি অনেক?</span>
          <span>④ সময় বর্তমান, অতীত নাকি ভবিষ্যৎ?</span>
        </div>

        {/* 13 Rules Grid */}
        <div className="rfv-sheet-grid grid grid-cols-1 md:grid-cols-2 gap-3">
          {RFV_SIMPLE_RULES.map((rule) => {
            const count = countMap.get(rule.code) ?? 0;
            const visibleExamples = printPages === '1p' ? rule.examples.slice(0, 1) : rule.examples;

            return (
              <article
                key={rule.code}
                className="rfv-rule-card print-card rounded-lg border border-[#CBD5E1] bg-white p-3 flex flex-col gap-1.5"
              >
                {/* Card Top */}
                <div className="flex items-start justify-between gap-2 border-b border-[#E2E4E9] pb-1">
                  <div className="min-w-0 leading-snug">
                    <span className="font-en font-bold text-[#047857] mr-1.5 rfv-code">
                      {rule.code}
                    </span>
                    <span className="font-bold text-[#0F172A] rfv-title">
                      {rule.shortTitle}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToRule(rule.code)}
                    className="no-print shrink-0 inline-flex items-center gap-0.5 text-[12px] font-semibold text-[#047857] hover:underline cursor-pointer whitespace-nowrap"
                    title="এই নিয়মের সব উদাহরণ দেখুন"
                  >
                    <span>{count}টি</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                {/* Clue & Formula */}
                <p className="text-[#334155] leading-snug rfv-text">
                  <strong className="text-[#0F172A]">কী দেখবে: </strong>
                  <span className="font-en">{rule.clueBn}</span>
                </p>
                <p className="text-[#065F46] bg-[#ECFDF5]/70 border border-[#D1FAE5] rounded px-2 py-0.5 font-semibold leading-snug rfv-formula">
                  সূত্র: {rule.formulaBn}
                </p>

                {/* Simple explanation */}
                <p className="print-explanation text-[#1E293B] leading-snug rfv-text">
                  <strong className="text-[#0F172A]">সহজ কথায়: </strong>
                  {rule.howBn}
                </p>

                {/* Examples */}
                <div className="space-y-0.5 rfv-examples">
                  {visibleExamples.map((ex, i) => (
                    <p key={i} className="leading-snug text-[#1E293B] rfv-text">
                      <strong className="text-[#047857]">উদাহরণ: </strong>
                      <span className="font-en">{ex.q}</span>
                      {' → '}
                      <strong className="font-en text-[#064E3B] underline decoration-[#10B981]">
                        {ex.a}
                      </strong>
                      <span className="print-explanation text-[#475569]"> ({ex.why})</span>
                    </p>
                  ))}
                </div>

                {/* Trap */}
                <p className="print-explanation text-[#7C2D12] bg-[#FFF7ED] border border-[#FED7AA] rounded px-2 py-0.5 leading-snug flex items-start gap-1 rfv-trap">
                  <AlertTriangle className="w-3 h-3 shrink-0 mt-[2px]" />
                  <span>
                    <strong>সাবধান: </strong>
                    {rule.trapBn}
                  </span>
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
