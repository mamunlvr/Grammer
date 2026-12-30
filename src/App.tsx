import { useMemo, useState, type ReactNode } from 'react';
import {
  Search,
  Printer,
  Eye,
  EyeOff,
  ChevronsDownUp,
  ChevronsUpDown,
  X,
  List,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  PenLine,
  Star,
  Sparkles,
  ArrowLeftRight,
} from 'lucide-react';
import {
  RULE_GROUPS,
  TOTAL_COUNTS,
  type RuleGroup,
  type SentenceTarget,
} from './data/grammarData';
import { RuleGroupSection } from './components/RuleGroupSection';
import { PdfOverviewPanel } from './components/PdfOverviewPanel';
import { AlternativeRulesPanel } from './components/AlternativeRulesPanel';
import { GapTopicWorkspace } from './components/GapTopicWorkspace';
import { BoardStatsModal } from './components/BoardStatsModal';
import { ScrollEdgeButton } from './components/ScrollEdgeButton';
import { WritingStudio } from './components/WritingStudio';
import { Paper1Workspace } from './components/Paper1Workspace';
import { ThemeToggle } from './utils/themeContext';
import { FavoritesModal } from './components/FavoritesModal';
import { PrintTemplateButton, SettingsButton } from './components/PrintControls';
import { GrammarQuizModal } from './components/GrammarQuizModal';
import { useBookmarks } from './utils/bookmarkStore';
import { WRITING_TOPIC_COUNTS } from './data/writingTopics';
import { PAPER1_PASSAGES } from './data/paper1PassagesB';
import type { GapRuleGroup } from './data/prepositionData';
import { PREP_COUNTS, PREP_GROUPS, PREP_PASSAGES } from './data/prepositionData';
import { CONN_COUNTS, CONN_GROUPS, CONN_PASSAGES } from './data/connectorData';
import { GAP_COUNTS, GAP_GROUPS, GAP_PASSAGES } from './data/gapFillingData';
import { SUF_COUNTS, SUF_GROUPS, SUF_PASSAGES } from './data/suffixPrefixData';
import { RFV_COUNTS, RFV_GROUPS, RFV_PASSAGES } from './data/rightFormVerbData';
import { SUB_COUNTS, SUB_GROUPS, SUB_PASSAGES } from './data/substitutionTableData';
import { TAG_COUNTS, TAG_GROUPS, TAG_PASSAGES } from './data/tagQuestionData';
import { PUNC_COUNTS, PUNC_GROUPS, PUNC_PASSAGES } from './data/punctuationData';

type AppView =
  | 'home'
  | 'gap_filling'
  | 'substitution'
  | 'verbs'
  | 'changing'
  | 'tag_questions'
  | 'suffixes'
  | 'prepositions'
  | 'connectors'
  | 'punctuation'
  | 'writing'
  | 'paper1';
type ActiveTab = SentenceTarget | 'pdf' | 'alternative';

interface CategoryMeta {
  id: SentenceTarget;
  label: string;
  bnTitle: string;
  descBn: string;
  accent: string;
  tabActive: string;
  cardBorder: string;
  count: number;
  rules: number;
}

const CATEGORIES: CategoryMeta[] = [
  {
    id: 'simple',
    label: 'Simple',
    bnTitle: '→ Simple Sentence',
    descBn: 'একটিমাত্র Finite Verb-এ রূপান্তর (PDF Rule 1–22 অনুযায়ী)',
    accent: 'text-[#0F766E]',
    tabActive: 'bg-[#0F766E] text-white border-[#0F766E]',
    cardBorder: 'hover:border-[#0F766E]/55',
    count: TOTAL_COUNTS.simple,
    rules: TOTAL_COUNTS.simpleRules,
  },
  {
    id: 'complex',
    label: 'Complex',
    bnTitle: '→ Complex Sentence',
    descBn: 'Principal + Subordinate Clause (so that, If, Who/Which, Though)',
    accent: 'text-[#1E3A8A]',
    tabActive: 'bg-[#1E3A8A] text-white border-[#1E3A8A]',
    cardBorder: 'hover:border-[#1E3A8A]/55',
    count: TOTAL_COUNTS.complex,
    rules: TOTAL_COUNTS.complexRules,
  },
  {
    id: 'compound',
    label: 'Compound',
    bnTitle: '→ Compound Sentence',
    descBn: 'দুটি স্বাধীন Clause যুক্ত করা (and, but, and so)',
    accent: 'text-[#9A3412]',
    tabActive: 'bg-[#9A3412] text-white border-[#9A3412]',
    cardBorder: 'hover:border-[#9A3412]/55',
    count: TOTAL_COUNTS.compound,
    rules: TOTAL_COUNTS.compoundRules,
  },
  {
    id: 'exclamatory',
    label: 'Exclamatory',
    bnTitle: 'Exclamatory ⇄ Assertive',
    descBn: 'What a/an, How, Alas! ও Would that রূপান্তর',
    accent: 'text-[#9D174D]',
    tabActive: 'bg-[#9D174D] text-white border-[#9D174D]',
    cardBorder: 'hover:border-[#9D174D]/55',
    count: TOTAL_COUNTS.exclamatory,
    rules: TOTAL_COUNTS.exclamatoryRules,
  },
  {
    id: 'interrogative',
    label: 'Interrogative',
    bnTitle: 'Assertive → Interrogative',
    descBn: "Be/Modal, Don't/Doesn't/Didn't, Who doesn't, Who but",
    accent: 'text-[#5B21B6]',
    tabActive: 'bg-[#5B21B6] text-white border-[#5B21B6]',
    cardBorder: 'hover:border-[#5B21B6]/55',
    count: TOTAL_COUNTS.interrogative,
    rules: TOTAL_COUNTS.interrogativeRules,
  },
  {
    id: 'assertive',
    label: 'Assertive',
    bnTitle: 'Interrogative → Assertive',
    descBn: 'Rhetorical প্রশ্নবোধক বাক্য থেকে বর্ণনামূলক বাক্য',
    accent: 'text-[#0E7490]',
    tabActive: 'bg-[#0E7490] text-white border-[#0E7490]',
    cardBorder: 'hover:border-[#0E7490]/55',
    count: TOTAL_COUNTS.assertive,
    rules: TOTAL_COUNTS.assertiveRules,
  },
  {
    id: 'negative',
    label: 'Negative',
    bnTitle: 'Affirmative → Negative',
    descBn: 'None but, Nothing but, There is no…but, Cannot but, Antonym',
    accent: 'text-[#B91C1C]',
    tabActive: 'bg-[#B91C1C] text-white border-[#B91C1C]',
    cardBorder: 'hover:border-[#B91C1C]/55',
    count: TOTAL_COUNTS.negative,
    rules: TOTAL_COUNTS.negativeRules,
  },
  {
    id: 'affirmative',
    label: 'Affirmative',
    bnTitle: 'Negative → Affirmative',
    descBn: 'বিপরীত শব্দ, Only, Both…and, Must / Had to রূপান্তর',
    accent: 'text-[#15803D]',
    tabActive: 'bg-[#15803D] text-white border-[#15803D]',
    cardBorder: 'hover:border-[#15803D]/55',
    count: TOTAL_COUNTS.affirmative,
    rules: TOTAL_COUNTS.affirmativeRules,
  },
  {
    id: 'degree',
    label: 'Degree',
    bnTitle: 'Positive ⇄ Comparative ⇄ Superlative',
    descBn: 'No other, Nothing, than any other ও দুইয়ের তুলনা',
    accent: 'text-[#92400E]',
    tabActive: 'bg-[#92400E] text-white border-[#92400E]',
    cardBorder: 'hover:border-[#92400E]/55',
    count: TOTAL_COUNTS.degree,
    rules: TOTAL_COUNTS.degreeRules,
  },
];

const CATEGORY_MAP: Record<SentenceTarget, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<SentenceTarget, CategoryMeta>;

function matchesSearch(group: RuleGroup, q: string): RuleGroup | null {
  const query = q.trim().toLowerCase();
  if (!query) return group;

  const groupMetaMatch =
    group.code.toLowerCase().includes(query) ||
    group.title.toLowerCase().includes(query) ||
    group.pdfSection.toLowerCase().includes(query) ||
    group.pdfRule.toLowerCase().includes(query) ||
    group.formula.toLowerCase().includes(query) ||
    group.summaryBn.toLowerCase().includes(query) ||
    group.whyChangedBn.toLowerCase().includes(query) ||
    group.directionLabel.toLowerCase().includes(query);

  if (groupMetaMatch) return group;

  const filteredExamples = group.examples.filter(
    (ex) =>
      ex.questionText.toLowerCase().includes(query) ||
      ex.answerText.toLowerCase().includes(query) ||
      ex.questionBn.toLowerCase().includes(query) ||
      ex.answerBn.toLowerCase().includes(query) ||
      ex.ref.toLowerCase().includes(query) ||
      ex.shortAnswer.toLowerCase().includes(query) ||
      ex.explanationBn.toLowerCase().includes(query) ||
      ex.pdfAlts.some((a) => a.text.toLowerCase().includes(query)),
  );

  if (filteredExamples.length === 0) return null;
  return { ...group, count: filteredExamples.length, examples: filteredExamples };
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [activeTab, setActiveTab] = useState<ActiveTab>('simple');
  const [lastCategory, setLastCategory] = useState<SentenceTarget>('simple');
  const [rulesScope, setRulesScope] = useState<SentenceTarget | 'all'>('all');
  const [altFocusCode, setAltFocusCode] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [globalHideAnswers, setGlobalHideAnswers] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [hiddenIds, setHiddenIds] = useState<Record<string, boolean>>({});
  const [mobileIndexOpen, setMobileIndexOpen] = useState(false);
  const [changingStatsOpen, setChangingStatsOpen] = useState(false);
  const [activeRuleId, setActiveRuleId] = useState<string | null>(null);
  const [flashingRuleId, setFlashingRuleId] = useState<string | null>(null);

  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizTopic, setQuizTopic] = useState<'verbs' | 'changing' | 'mixed'>('mixed');
  const { count: favoriteCount } = useBookmarks();

  const handleOpenQuiz = (topic?: 'verbs' | 'changing' | 'mixed') => {
    if (topic) setQuizTopic(topic);
    setQuizOpen(true);
  };

  const handleJumpToBookmarkRule = (topic: string, code: string) => {
    setFavoritesOpen(false);
    if (topic === 'verbs') {
      setView('verbs');
      setSearchQuery('');
      setTimeout(() => {
        const targetGroup = RFV_GROUPS.find(
          (g) => g.code.toLowerCase() === code.toLowerCase() || g.id === code,
        );
        if (targetGroup) {
          const el = document.getElementById(`rule-${targetGroup.id}`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else if (topic === 'changing') {
      const targetGroup = RULE_GROUPS.find(
        (g) => g.code.toLowerCase() === code.toLowerCase() || g.id === code,
      );
      if (targetGroup) {
        setView('changing');
        setActiveTab(targetGroup.targetType);
        setSearchQuery('');
        setCollapsedGroups((prev) => ({ ...prev, [targetGroup.id]: false }));
        setTimeout(() => {
          const el = document.getElementById(`rule-${targetGroup.id}`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      } else {
        openTopic('changing');
      }
    }
  };

  const changingStatsGroups = useMemo<GapRuleGroup[]>(
    () =>
      RULE_GROUPS.map((g) => ({
        id: g.id,
        code: g.code,
        category: g.directionLabel,
        title: g.title,
        formula: g.formula,
        summaryBn: g.summaryBn,
        whyBn: g.whyChangedBn,
        trapBn: g.trapNoteBn,
        count: g.count,
        examples: g.examples.map((ex) => ({
          id: ex.id,
          ruleId: g.id,
          orderInRule: ex.orderInRule,
          ruleCode: g.code,
          boardName: '',
          ref: ex.ref,
          setNo: 0,
          blankLabel: '',
          prevSentence: '',
          questionText: ex.questionText,
          answerText: ex.answerText,
          answer: ex.shortAnswer,
          trigger: '',
          questionBn: ex.questionBn,
          answerBn: ex.answerBn,
          explanationBn: ex.explanationBn,
          noteBn: '',
        })),
      })),
    [],
  );

  const handleJumpToChangingRule = (id: string, targetType?: SentenceTarget) => {
    const target = RULE_GROUPS.find((g) => g.id === id);
    const destTab = targetType || target?.targetType;
    if (!destTab) return;
    setView('changing');
    setActiveTab(destTab);
    setLastCategory(destTab);
    setSearchQuery('');
    setCollapsedGroups((prev) => ({ ...prev, [id]: false }));
    setTimeout(() => {
      const el = document.getElementById(`rule-${id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const openCategory = (tab: ActiveTab) => {
    setView('changing');
    setActiveTab(tab);
    if (tab !== 'pdf' && tab !== 'alternative') {
      setLastCategory(tab);
    }
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openRules = (scope: SentenceTarget | 'all' = 'all') => {
    setView('changing');
    setRulesScope(scope);
    setActiveTab('pdf');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAlternativeRules = (ruleCode?: string) => {
    setAltFocusCode(ruleCode || null);
    setView('changing');
    setActiveTab('alternative');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTopic = (topic: AppView) => {
    setView(topic);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const visibleGroups = useMemo(() => {
    if (activeTab === 'pdf' || activeTab === 'alternative') return [];
    const base = RULE_GROUPS.filter((g) => g.targetType === activeTab);
    return base
      .map((g) => matchesSearch(g, searchQuery))
      .filter((g): g is RuleGroup => g !== null);
  }, [activeTab, searchQuery]);

  const visibleExampleCount = useMemo(
    () => visibleGroups.reduce((acc, g) => acc + g.examples.length, 0),
    [visibleGroups],
  );

  const allCollapsed = useMemo(
    () =>
      visibleGroups.length > 0 &&
      visibleGroups.every((g) => Boolean(collapsedGroups[g.id])),
    [visibleGroups, collapsedGroups],
  );

  const handleToggleCollapse = (id: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleAllCollapse = () => {
    if (allCollapsed) {
      setCollapsedGroups((prev) => {
        const next = { ...prev };
        for (const g of visibleGroups) delete next[g.id];
        return next;
      });
    } else {
      setCollapsedGroups((prev) => {
        const next = { ...prev };
        for (const g of visibleGroups) next[g.id] = true;
        return next;
      });
    }
  };

  const handleToggleGlobalHide = () => {
    setGlobalHideAnswers((prev) => !prev);
    setRevealedIds({});
    setHiddenIds({});
  };

  const handleToggleItemReveal = (id: string) => {
    if (globalHideAnswers) {
      setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    } else {
      setHiddenIds((prev) => ({ ...prev, [id]: !prev[id] }));
    }
  };

  const handleJumpToRule = (id: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: false }));
    setMobileIndexOpen(false);
    setActiveRuleId(id);
    setFlashingRuleId(id);
    window.setTimeout(() => {
      setFlashingRuleId((curr) => (curr === id ? null : curr));
    }, 1600);
    requestAnimationFrame(() => {
      const el = document.getElementById(`rule-${id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const currentMeta =
    activeTab === 'pdf' || activeTab === 'alternative' ? null : CATEGORY_MAP[activeTab];

  let mainContent: ReactNode = null;

  // ==========================
  // VIEW: GAP FILLING (Q1)
  // ==========================
  if (view === 'gap_filling') {
    mainContent = (
      <GapTopicWorkspace
        questionNoLabel="দাগ ০১"
        title="Gap Filling (With / Without Clues)"
        subtitleBn="বোর্ড পরীক্ষার ৬৯০টি শূন্যস্থানকে ২০টি বিশুদ্ধ নিয়মে সাজানো হয়েছে — সাথে ৬৯টি সম্পূর্ণ প্যাসেজের লাইন-বাই-লাইন ব্যাখ্যা।"
        answerLabelBn="সঠিক উত্তর"
        theme="emerald"
        groups={GAP_GROUPS}
        passages={GAP_PASSAGES}
        counts={GAP_COUNTS}
        onBackHome={() => openTopic('home')}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenQuiz={handleOpenQuiz}
      />
    );
  }

  // ==========================
  // VIEW: SUBSTITUTION TABLE (Q2)
  // ==========================
  else if (view === 'substitution') {
    mainContent = (
      <GapTopicWorkspace
        questionNoLabel="দাগ ০২"
        title="Substitution Table"
        subtitleBn="তিনটি কলাম মিলিয়ে অর্থবোধক বাক্য গঠনের ৩৩৫টি উদাহরণকে ৮টি বিশুদ্ধ নিয়মে সাজানো হয়েছে — প্রতিটি বাক্যে কলাম-বিভাজন, বাংলা অর্থ ও স্পষ্ট ব্যাখ্যাসহ।"
        answerLabelBn="সঠিক রূপ"
        theme="crimson"
        groups={SUB_GROUPS}
        passages={SUB_PASSAGES}
        counts={SUB_COUNTS}
        onBackHome={() => openTopic('home')}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenQuiz={handleOpenQuiz}
      />
    );
  }

  // ==========================
  // VIEW: RIGHT FORM OF VERBS (Q3)
  // ==========================
  else if (view === 'verbs') {
    mainContent = (
      <GapTopicWorkspace
        questionNoLabel="দাগ ০৩"
        title="Right Form of Verbs"
        subtitleBn="বোর্ড পরীক্ষার ৭৩৪টি ক্রিয়ার রূপান্তরকে ১৩টি বিশুদ্ধ নিয়মে সাজানো হয়েছে — বইয়ের রুল নম্বর ও ৭৪টি সম্পূর্ণ প্যাসেজের ধাপে ধাপে ব্যাখ্যাসহ।"
        answerLabelBn="সঠিক Verb রূপ"
        theme="teal"
        groups={RFV_GROUPS}
        passages={RFV_PASSAGES}
        counts={RFV_COUNTS}
        onBackHome={() => openTopic('home')}
        showWordBox
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenQuiz={handleOpenQuiz}
      />
    );
  }

  // ==========================
  // VIEW: TAG QUESTIONS (Q5)
  // ==========================
  else if (view === 'tag_questions') {
    mainContent = (
      <GapTopicWorkspace
        questionNoLabel="দাগ ০৫"
        title="Tag Questions"
        subtitleBn="বোর্ড পরীক্ষার ৪৩০টি Tag Question-কে ২১টি বিশুদ্ধ নিয়মে সাজানো হয়েছে — বইয়ের রুল নম্বর, ১৭টি যাচাইযোগ্য নোট ও ৮৩টি প্যাসেজের ধাপে ধাপে ব্যাখ্যাসহ।"
        answerLabelBn="সঠিক Tag"
        theme="wine"
        groups={TAG_GROUPS}
        passages={TAG_PASSAGES}
        counts={TAG_COUNTS}
        onBackHome={() => openTopic('home')}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenQuiz={handleOpenQuiz}
      />
    );
  }

  // ==========================
  // VIEW: PUNCTUATION & CAPITALIZATION (Q9)
  // ==========================
  else if (view === 'punctuation') {
    mainContent = (
      <GapTopicWorkspace
        questionNoLabel="দাগ ০৯"
        title="Punctuation & Capitalization"
        subtitleBn="বোর্ড পরীক্ষার ১,৩৪৫টি বিরামচিহ্ন ও Capitalization সংশোধনকে ২২টি বিশুদ্ধ নিয়মে সাজানো হয়েছে — সাথে ৮৫টি সম্পূর্ণ বোর্ড প্যাসেজের লাইন-বাই-লাইন ব্যাখ্যা।"
        answerLabelBn="সংশোধন"
        theme="slate"
        groups={PUNC_GROUPS}
        passages={PUNC_PASSAGES}
        counts={PUNC_COUNTS}
        onBackHome={() => openTopic('home')}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenQuiz={handleOpenQuiz}
      />
    );
  }

  // ==========================
  // VIEW: SUFFIXES & PREFIXES (Q6)
  // ==========================
  else if (view === 'suffixes') {
    mainContent = (
      <GapTopicWorkspace
        questionNoLabel="দাগ ০৬"
        title="Suffixes & Prefixes"
        subtitleBn="বোর্ড পরীক্ষার ৩৯৭টি শব্দ-রূপান্তরকে ২৬টি বিশুদ্ধ নিয়মে সাজানো হয়েছে — মূল শব্দ ও ৭৮টি সম্পূর্ণ প্যাসেজের লাইন-বাই-লাইন ব্যাখ্যাসহ।"
        answerLabelBn="সঠিক রূপ"
        theme="amber"
        groups={SUF_GROUPS}
        passages={SUF_PASSAGES}
        counts={SUF_COUNTS}
        onBackHome={() => openTopic('home')}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenQuiz={handleOpenQuiz}
      />
    );
  }

  // ==========================
  // VIEW: PREPOSITIONS (Q7)
  // ==========================
  else if (view === 'prepositions') {
    mainContent = (
      <GapTopicWorkspace
        questionNoLabel="দাগ ০৭"
        title="Prepositions"
        subtitleBn="বোর্ড পরীক্ষার ৫০৫টি শূন্যস্থানকে ৭টি বিশুদ্ধ নিয়মে সাজানো হয়েছে — সাথে ১০০টি সম্পূর্ণ প্যাসেজের লাইন-বাই-লাইন ব্যাখ্যা।"
        answerLabelBn="সঠিক Preposition"
        theme="ocean"
        groups={PREP_GROUPS}
        passages={PREP_PASSAGES}
        counts={PREP_COUNTS}
        onBackHome={() => openTopic('home')}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenQuiz={handleOpenQuiz}
      />
    );
  }

  // ==========================
  // VIEW: CONNECTORS & LINKING WORDS (Q8)
  // ==========================
  else if (view === 'connectors') {
    mainContent = (
      <GapTopicWorkspace
        questionNoLabel="দাগ ০৮"
        title="Connectors & Linking Words"
        subtitleBn="বোর্ড পরীক্ষার ৩২০টি শূন্যস্থানকে ১৩টি বিশুদ্ধ নিয়মে সাজানো হয়েছে — আগের বাক্যের সূত্র ও ৬৩টি সম্পূর্ণ প্যাসেজের ব্যাখ্যাসহ।"
        answerLabelBn="সঠিক Connector"
        theme="plum"
        groups={CONN_GROUPS}
        passages={CONN_PASSAGES}
        counts={CONN_COUNTS}
        onBackHome={() => openTopic('home')}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenQuiz={handleOpenQuiz}
      />
    );
  }

  // ==========================
  // VIEW: ENGLISH 1ST PAPER (CLASS 10)
  // ==========================
  else if (view === 'paper1') {
    mainContent = <Paper1Workspace onBackHome={() => openTopic('home')} />;
  }

  // ==========================
  // VIEW: AUTO WRITING STUDIO
  // ==========================
  else if (view === 'writing') {
    mainContent = <WritingStudio onBackHome={() => openTopic('home')} />;
  }

  // ==========================
  // VIEW 1: HOME (SSC 9-Item Serial Hub)
  // ==========================
  else if (view === 'home') {
    const grandTotalExamples =
      GAP_COUNTS.total +
      SUB_COUNTS.total +
      RFV_COUNTS.total +
      TOTAL_COUNTS.total +
      TAG_COUNTS.total +
      SUF_COUNTS.total +
      PREP_COUNTS.total +
      CONN_COUNTS.total +
      PUNC_COUNTS.total;
    const grandTotalRules =
      GAP_COUNTS.rules +
      SUB_COUNTS.rules +
      RFV_COUNTS.rules +
      TOTAL_COUNTS.totalRules +
      TAG_COUNTS.rules +
      SUF_COUNTS.rules +
      PREP_COUNTS.rules +
      CONN_COUNTS.rules +
      PUNC_COUNTS.rules;
    const grandTotalPassages =
      GAP_COUNTS.passages +
      RFV_COUNTS.passages +
      TAG_COUNTS.passages +
      SUF_COUNTS.passages +
      PREP_COUNTS.passages +
      CONN_COUNTS.passages +
      PUNC_COUNTS.passages;

    const sscItems: Array<{
      serial: string;
      qLabel: string;
      titleEn: string;
      descBn: string;
      live?: boolean;
      accent?: string;
      borderHover?: string;
      topBar?: string;
      stats?: string;
      subNote?: string;
      onClick?: () => void;
    }> = [
      {
        serial: '01',
        qLabel: 'দাগ ০১',
        titleEn: 'Gap Filling (Clues / No Clues)',
        descBn: 'Preposition, Article, Parts of Speech, Fixed Phrase ও অর্থানুযায়ী শূন্যস্থান পূরণ ও ৬৯টি প্যাসেজ বিশ্লেষণ।',
        live: true,
        accent: 'text-[#047857]',
        borderHover: 'hover:border-[#047857]/60',
        topBar: 'bg-[#047857]',
        stats: `${GAP_COUNTS.total}টি শূন্যস্থান · ${GAP_COUNTS.rules}টি নিয়ম · ${GAP_COUNTS.passages}টি প্যাসেজ`,
        onClick: () => openTopic('gap_filling'),
      },
      {
        serial: '02',
        qLabel: 'দাগ ০২',
        titleEn: 'Substitution Table',
        descBn: 'তিন কলামের টেবিল মিলিয়ে Be-verb, Tense, Modal, Passive ও Complex বাক্য গঠনের ৮টি নিয়ম।',
        live: true,
        accent: 'text-[#9D174D]',
        borderHover: 'hover:border-[#9D174D]/60',
        topBar: 'bg-[#9D174D]',
        stats: `${SUB_COUNTS.total}টি বাক্য · ${SUB_COUNTS.rules}টি নিয়ম`,
        onClick: () => openTopic('substitution'),
      },
      {
        serial: '03',
        qLabel: 'দাগ ০৩',
        titleEn: 'Right Form of Verbs',
        descBn: 'Tense, Subject-Verb Agreement, Passive, Modal, Gerund ও ৭৪টি বোর্ড প্যাসেজের ধাপে ধাপে ব্যাখ্যা।',
        live: true,
        accent: 'text-[#0F766E]',
        borderHover: 'hover:border-[#0F766E]/60',
        topBar: 'bg-[#0F766E]',
        stats: `${RFV_COUNTS.total}টি শূন্যস্থান · ${RFV_COUNTS.rules}টি নিয়ম · ${RFV_COUNTS.passages}টি প্যাসেজ`,
        onClick: () => openTopic('verbs'),
      },
      {
        serial: '04',
        qLabel: 'দাগ ০৪',
        titleEn: 'Changing Sentences',
        descBn: 'Simple, Complex, Compound, Exclamatory, Interrogative, Assertive, Negative, Affirmative ও Degree।',
        live: true,
        accent: 'text-[#1E3A8A]',
        borderHover: 'hover:border-[#1E3A8A]/60',
        topBar: 'bg-[#1E3A8A]',
        stats: `${TOTAL_COUNTS.total}টি বাক্য · ${TOTAL_COUNTS.totalRules}টি নিয়ম`,
        onClick: () => openCategory('simple'),
      },
      {
        serial: '05',
        qLabel: 'দাগ ০৫',
        titleEn: 'Tag Questions',
        descBn: 'be-verb, Tense, Modal, Negative-meaning, Indefinite Pronoun, Let, Imperative ও ৮৩টি প্যাসেজ বিশ্লেষণ।',
        live: true,
        accent: 'text-[#881337]',
        borderHover: 'hover:border-[#881337]/60',
        topBar: 'bg-[#881337]',
        stats: `${TAG_COUNTS.total}টি উদাহরণ · ${TAG_COUNTS.rules}টি নিয়ম · ${TAG_COUNTS.passages}টি প্যাসেজ`,
        onClick: () => openTopic('tag_questions'),
      },
      {
        serial: '06',
        qLabel: 'দাগ ০৬',
        titleEn: 'Suffixes & Prefixes',
        descBn: 'Prefix, Noun/Adjective/Adverb Suffix ও ৭৮টি বোর্ড প্যাসেজের মূল শব্দসহ ধাপে ধাপে ব্যাখ্যা।',
        live: true,
        accent: 'text-[#92400E]',
        borderHover: 'hover:border-[#92400E]/60',
        topBar: 'bg-[#B45309]',
        stats: `${SUF_COUNTS.total}টি রূপান্তর · ${SUF_COUNTS.rules}টি নিয়ম · ${SUF_COUNTS.passages}টি প্যাসেজ`,
        onClick: () => openTopic('suffixes'),
      },
      {
        serial: '07',
        qLabel: 'দাগ ০৭',
        titleEn: 'Prepositions',
        descBn: 'Appropriate Preposition, Phrasal Verb, স্থান-সময়-দিক ও ১০০টি বোর্ড প্যাসেজের ধাপে ধাপে ব্যাখ্যা।',
        live: true,
        accent: 'text-[#0369A1]',
        borderHover: 'hover:border-[#0369A1]/60',
        topBar: 'bg-[#0369A1]',
        stats: `${PREP_COUNTS.total}টি শূন্যস্থান · ${PREP_COUNTS.rules}টি নিয়ম · ${PREP_COUNTS.passages}টি প্যাসেজ`,
        onClick: () => openTopic('prepositions'),
      },
      {
        serial: '08',
        qLabel: 'দাগ ০৮',
        titleEn: 'Connectors & Linking Words',
        descBn: 'আগের বাক্যের সাথে মিলিয়ে But, Although, If, So, Moreover, Relative Pronoun ও ৬৩টি প্যাসেজ বিশ্লেষণ।',
        live: true,
        accent: 'text-[#6D28D9]',
        borderHover: 'hover:border-[#6D28D9]/60',
        topBar: 'bg-[#6D28D9]',
        stats: `${CONN_COUNTS.total}টি শূন্যস্থান · ${CONN_COUNTS.rules}টি নিয়ম · ${CONN_COUNTS.passages}টি প্যাসেজ`,
        onClick: () => openTopic('connectors'),
      },
      {
        serial: '09',
        qLabel: 'দাগ ০৯',
        titleEn: 'Punctuation & Capitalization',
        descBn: 'Capital Letter, Full Stop, Quote, Comma, Question/Exclamation ও ৮৫টি পূর্ণ প্যাসেজ সংশোধন।',
        live: true,
        accent: 'text-[#334155]',
        borderHover: 'hover:border-[#334155]/60',
        topBar: 'bg-[#334155]',
        stats: `${PUNC_COUNTS.total}টি সংশোধন · ${PUNC_COUNTS.rules}টি নিয়ম · ${PUNC_COUNTS.passages}টি প্যাসেজ`,
        onClick: () => openTopic('punctuation'),
      },
    ];

    mainContent = (
      <div className="min-h-screen bg-[#F6F6F2] text-[#141923] flex flex-col">
        <header className="bg-white border-b border-[#E2E4E9]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
            <span className="font-en font-bold text-[19px] sm:text-[21px] text-[#0F172A] tracking-tight truncate">
              SSC English 2nd Paper — Grammar Guide
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleOpenQuiz('mixed')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#0F766E]/30 bg-[#F0FDFA] text-[13px] font-semibold text-[#0F766E] hover:bg-[#CCFBF1] whitespace-nowrap transition-colors cursor-pointer"
                title="কুইজ প্র্যাকটিস শুরু করুন"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">কুইজ মোড</span>
              </button>

              <button
                type="button"
                onClick={() => setFavoritesOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#D8DCE3] bg-white text-[13px] font-medium text-[#334155] hover:text-[#0F172A] hover:bg-[#F8FAFC] whitespace-nowrap transition-colors cursor-pointer"
                title="পছন্দের তালিকা দেখুন"
              >
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className="hidden md:inline">পছন্দ</span>
                {favoriteCount > 0 ? (
                  <span className="px-1.5 py-0.2 bg-amber-100 text-amber-800 text-[11px] font-bold rounded-full">
                    {favoriteCount}
                  </span>
                ) : null}
              </button>

              <ThemeToggle />
              <SettingsButton showLabel />
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
          {/* Editorial Masthead */}
          <section className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[#DDE1E7]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-[13.5px] font-bold tracking-[0.02em] text-[#1E3A8A]">
                বোর্ড প্রশ্ন বিশ্লেষণ · ক্রমিক সূচি (দাগ ০১ – ০৯)
              </p>
              <h1 className="text-[28px] sm:text-[34px] font-bold text-[#0F172A] leading-tight">
                ইংরেজি ২য় পত্র — সম্পূর্ণ গ্রামার সহায়িকা
              </h1>
              <p className="text-[16px] sm:text-[16.5px] text-[#334155] leading-[1.75]">
                প্রতিটি অধ্যায় বিশুদ্ধ একক নিয়মে সাজানো, সাথে বাংলা অর্থ, প্রাসঙ্গিক সূত্র চিহ্নিতকরণ এবং
                প্যাসেজভিত্তিক ধাপে ধাপে ব্যাখ্যা।
              </p>
            </div>

            <div className="grid grid-cols-3 gap-5 shrink-0 pt-2 md:pt-0">
              <div>
                <p className="font-en text-[26px] font-bold text-[#0F172A] leading-none tabular-nums">
                  {grandTotalExamples}
                </p>
                <p className="text-[13px] text-[#64748B] mt-1">বোর্ড উদাহরণ</p>
              </div>
              <div>
                <p className="font-en text-[26px] font-bold text-[#0F172A] leading-none tabular-nums">
                  {grandTotalRules}
                </p>
                <p className="text-[13px] text-[#64748B] mt-1">বিশুদ্ধ নিয়ম</p>
              </div>
              <div>
                <p className="font-en text-[26px] font-bold text-[#0F172A] leading-none tabular-nums">
                  {grandTotalPassages}
                </p>
                <p className="text-[13px] text-[#64748B] mt-1">পূর্ণ প্যাসেজ</p>
              </div>
            </div>
          </section>

          {/* Quick Study Tools: Interactive Quiz Mode & Bookmarks */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-[#0F766E]/30 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm hover:border-[#0F766E] transition-colors">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[12.5px] font-bold bg-[#F0FDFA] text-[#0F766E] border border-[#CCFBF1]">
                  <Sparkles className="w-3.5 h-3.5 text-[#0F766E]" />
                  <span>ইন্টারেক্টিভ কুইজ মোড</span>
                </div>
                <h2 className="text-[20px] font-bold text-[#0F172A]">
                  Right Form of Verbs ও Changing Sentences পরীক্ষা
                </h2>
                <p className="text-[14.5px] text-[#475569] leading-relaxed">
                  বোর্ড পরীক্ষার ১,১৭১টি প্রশ্নের ওপর ইনস্ট্যান্ট ফিডব্যাক, স্মার্ট অপশন ও সহজ ব্যাখ্যাসহ কুইজ প্র্যাকটিস করুন।
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenQuiz('verbs')}
                  className="px-3 py-1.5 rounded-lg text-[13px] font-semibold bg-[#0F766E] text-white hover:bg-[#0D655E] transition-colors cursor-pointer"
                >
                  Right Form of Verbs কুইজ
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenQuiz('changing')}
                  className="px-3 py-1.5 rounded-lg text-[13px] font-semibold bg-[#1E3A8A] text-white hover:bg-[#1A3276] transition-colors cursor-pointer"
                >
                  Changing Sentences কুইজ
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenQuiz('mixed')}
                  className="px-3 py-1.5 rounded-lg text-[13px] font-medium border border-[#D4D9E1] bg-white text-[#334155] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                >
                  মিক্সড কুইজ
                </button>
              </div>
            </div>

            <div className="bg-white border border-amber-300 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm hover:border-amber-400 transition-colors">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[12.5px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>পছন্দের তালিকা (Favorite Rules)</span>
                </div>
                <h2 className="text-[20px] font-bold text-[#0F172A]">
                  সংরক্ষিত গুরুত্বপূর্ণ সূত্র ও বাক্য
                </h2>
                <p className="text-[14.5px] text-[#475569] leading-relaxed">
                  যেকোনো নিয়ম বা বোর্ড বাক্যে তারা চিহ্ন (⭐) দিয়ে সেভ করে এক ক্লিকে সরাসরি রিভিশন দিন বা প্রিন্ট করুন।
                </p>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[13.5px] font-medium text-[#475569]">
                  বর্তমান সেভ করা আইটেম: <strong className="text-[#0F172A]">{favoriteCount}</strong>টি
                </span>
                <button
                  type="button"
                  onClick={() => setFavoritesOpen(true)}
                  className="px-4 py-1.5 rounded-lg text-[13.5px] font-semibold bg-amber-600 hover:bg-amber-700 text-white transition-colors cursor-pointer"
                >
                  তালিকা দেখুন
                </button>
              </div>
            </div>
          </section>

          {/* Serial 9-Item Grid (3x3 desktop, 2-col tablet, 1-col mobile) */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sscItems.map((item) =>
              item.live ? (
                <button
                  key={item.serial}
                  type="button"
                  onClick={item.onClick}
                  className={`group text-left bg-white border border-[#D4D9E1] ${item.borderHover} rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between`}
                >
                  <div>
                    <div className={`h-1.5 w-full ${item.topBar}`} />
                    <div className="p-5 space-y-2.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className={`font-en text-[28px] font-bold leading-none tabular-nums ${item.accent}`}>
                          {item.serial}
                        </span>
                        <span className="text-[13px] font-bold text-[#475569]">{item.qLabel}</span>
                      </div>
                      <h2 className="font-en text-[20px] font-bold text-[#0F172A] leading-snug group-hover:text-[#0F172A]">
                        {item.titleEn}
                      </h2>
                      <p className="text-[14.5px] text-[#475569] leading-[1.68]">{item.descBn}</p>
                    </div>
                  </div>
                  <div className="px-5 py-3 border-t border-[#EEF0F3] bg-[#FAFAF8] flex items-center justify-between gap-2 text-[13px]">
                    <span className="text-[#334155] font-medium tabular-nums">{item.stats}</span>
                    <span className={`font-bold ${item.accent} inline-flex items-center gap-1 shrink-0`}>
                      <span>খুলুন</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              ) : (
                <div
                  key={item.serial}
                  className="bg-[#FAF9F6] border border-[#E4E6EB] rounded-xl p-5 flex flex-col justify-between gap-3 opacity-80"
                >
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-en text-[26px] font-bold leading-none tabular-nums text-[#94A3B8]">
                        {item.serial}
                      </span>
                      <span className="text-[13px] font-medium text-[#94A3B8]">{item.qLabel}</span>
                    </div>
                    <h2 className="font-en text-[19px] font-bold text-[#475569] leading-snug">
                      {item.titleEn}
                    </h2>
                    <p className="text-[14px] text-[#64748B] leading-[1.65]">{item.descBn}</p>
                  </div>
                  <div className="pt-2.5 border-t border-[#EAECEF] text-[13px] text-[#94A3B8]">
                    {item.subNote}
                  </div>
                </div>
              ),
            )}
          </section>

          {/* Direct Quick Jump inside Changing Sentences (Q4) */}
          <section className="bg-white border border-[#DFE2E7] rounded-xl p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[13px] font-bold text-[#1E3A8A]">দাগ ০৪ · দ্রুত প্রবেশ</span>
                <h2 className="font-en text-[18px] font-bold text-[#0F172A]">
                  Changing Sentences — ৯টি বিভাগ
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openRules('all')}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span className="font-en">Rules</span>
                  <span>(এক নজরে সব নিয়ম)</span>
                </button>
                <span className="text-[#CBD5E1]" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => openAlternativeRules()}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#9A3412] hover:underline cursor-pointer"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                  <span className="font-en">Alternative Rules</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => openCategory(cat.id)}
                  className={`text-left px-3 py-2.5 rounded-lg border border-[#E2E4E9] bg-[#FAFAF8] hover:bg-white ${cat.cardBorder} transition-colors cursor-pointer flex items-center justify-between gap-2`}
                >
                  <span className={`font-en text-[14.5px] font-bold truncate ${cat.accent}`}>
                    {cat.label}
                  </span>
                  <span className="font-en text-[13px] font-semibold text-[#475569] tabular-nums shrink-0">
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* English 1st Paper & Auto Writing Studio Hub Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="bg-white border border-[#0F766E]/30 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <div className="h-1.5 w-full bg-[#0F766E]" />
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[13px] font-bold text-[#0F766E]">
                    <BookOpen className="w-4 h-4" />
                    <span>ইংরেজি ১ম পত্র · ১৬টি ইউনিট ও AI প্রশ্ন জেনারেটর</span>
                  </div>
                  <h2 className="font-en text-[22px] font-bold text-[#0F172A] leading-snug">
                    Class 10 English 1st Paper
                  </h2>
                  <p className="text-[14.5px] text-[#475569] leading-[1.7]">
                    সূচিপত্র অনুযায়ী ১৬টি ইউনিট ও Sample Question, PDF থেকে {PAPER1_PASSAGES.length}টি পাঠ্যাংশ, ভোকাবুলারি এবং যেকোনো প্যাসেজ থেকে ১০/১৫/২০টি MCQ ও ২ দাগের প্রশ্ন (বাংলা অর্থ ও লাইন-সূত্রসহ)।
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => openTopic('paper1')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F766E] hover:bg-[#0D9488] text-white text-[14.5px] font-bold cursor-pointer transition-colors"
                >
                  <span>১ম পত্র খুলুন</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>

            <section className="bg-white border border-[#1E3A8A]/25 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <div className="h-1.5 w-full bg-[#1E3A8A]" />
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[13px] font-bold text-[#1E3A8A]">
                    <PenLine className="w-4 h-4" />
                    <span>ফ্রি-হ্যান্ড রাইটিং · অটো ফরম্যাট ও AI টপিক যাচাই</span>
                  </div>
                  <h2 className="font-en text-[22px] font-bold text-[#0F172A] leading-snug">
                    Auto Writing Studio
                  </h2>
                  <p className="text-[14.5px] text-[#475569] leading-[1.7]">
                    Paragraph, Composition, Report, Application, Graph &amp; Pie Chart, Letter &amp; E-mail, Dialogue এবং ৪টি Completing Story ফরম্যাট ({WRITING_TOPIC_COUNTS.total}+ যাচাইকৃত টপিকসহ)।
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => openTopic('writing')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E3A8A] hover:bg-[#1E40AF] text-white text-[14.5px] font-bold cursor-pointer transition-colors"
                >
                  <span>Writing Studio খুলুন</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>
          </div>
        </main>

        <footer className="border-t border-[#E2E4E9] bg-white">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[13.5px] text-[#64748B]">
            <span>English: Times New Roman · বাংলা: SutonnyMJ</span>
            <span>
              সম্পূর্ণ ৯টি অধ্যায় প্রস্তুত: দাগ ০১ – দাগ ০৯ · মোট {grandTotalExamples}টি উদাহরণ ·{' '}
              {grandTotalRules}টি নিয়ম · {grandTotalPassages}টি প্যাসেজ
            </span>
          </div>
        </footer>
        <ScrollEdgeButton />
      </div>
    );
  }

  // ==========================
  // VIEW 2: CHANGING SENTENCES WORKSPACE
  // ==========================
  else {
    mainContent = (
      <div className="min-h-screen bg-[#F6F6F2] text-[#141923]">
        {/* Print-only Title Header */}
        <div className="hidden print-only border-b border-[#0F172A] pb-3 mb-5">
          <h1 className="text-[18pt] font-bold">
            Changing Sentences —{' '}
            {currentMeta
              ? currentMeta.bnTitle
              : activeTab === 'alternative'
                ? 'Alternative Rules (দিকভিত্তিক সূত্র)'
                : 'Rules of Changing Structural Sentences'}
          </h1>
          <p className="text-[10.5pt] text-[#334155]">
            {currentMeta
              ? `${currentMeta.rules}টি বিশুদ্ধ নিয়ম · ${currentMeta.count}টি উদাহরণ`
              : activeTab === 'alternative'
                ? 'দিকভিত্তিক ও গঠনভিত্তিক রূপান্তর সূত্র'
                : 'Rules of Changing Structural Sentences (এক নজরে সব নিয়ম)'}
          </p>
        </div>

        {/* Slim, Compact Sticky Header */}
        <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2E4E9]">
          <div className="max-w-[1420px] mx-auto px-4 sm:px-6 h-13 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setView('home')}
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#334155] hover:text-[#0F172A] whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>হোম</span>
              </button>
              <span className="text-[#CBD5E1]" aria-hidden="true">
                |
              </span>
              <span className="font-en font-bold text-[18px] text-[#0F172A] truncate">
                Changing Sentences
              </span>
              {currentMeta ? (
                <span className={`hidden sm:inline font-en text-[14px] font-bold ${currentMeta.accent}`}>
                  · {currentMeta.label} ({currentMeta.count})
                </span>
              ) : (
                <span
                  className={`hidden sm:inline font-en text-[14px] font-bold ${
                    activeTab === 'alternative' ? 'text-[#9A3412]' : 'text-[#1E3A8A]'
                  }`}
                >
                  · {activeTab === 'alternative' ? 'Alternative Rules' : 'Rules'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleOpenQuiz('changing')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#1E3A8A]/30 bg-[#EFF6FF] text-[13px] font-semibold text-[#1E3A8A] hover:bg-[#DBEAFE] whitespace-nowrap cursor-pointer transition-colors"
                title="কুইজ প্র্যাকটিস শুরু করুন"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">কুইজ মোড</span>
              </button>

              <button
                type="button"
                onClick={() => setFavoritesOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#D8DCE3] bg-white text-[13px] font-medium text-[#334155] hover:text-[#0F172A] hover:bg-[#F8FAFC] whitespace-nowrap cursor-pointer transition-colors"
                title="পছন্দের তালিকা দেখুন"
              >
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className="hidden md:inline">পছন্দ</span>
                {favoriteCount > 0 ? (
                  <span className="px-1.5 py-0.2 bg-amber-100 text-amber-800 text-[11px] font-bold rounded-full">
                    {favoriteCount}
                  </span>
                ) : null}
              </button>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setChangingStatsOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[13px] font-medium border border-[#D8DCE3] bg-white text-[#334155] hover:text-[#0F172A] hover:bg-[#F8FAFC] whitespace-nowrap cursor-pointer transition-colors"
                title="বোর্ড, সাল ও নিয়ম বিশ্লেষণ চার্ট দেখুন"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">বোর্ড ও সাল চার্ট</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  activeTab === 'pdf' ? openCategory(lastCategory) : openRules('all')
                }
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[13px] font-semibold border whitespace-nowrap cursor-pointer transition-colors ${
                  activeTab === 'pdf'
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                    : 'bg-white text-[#1E3A8A] border-[#1E3A8A]/35 hover:bg-[#EFF6FF]'
                }`}
                title="এক নজরে Rules, HTML ডকুমেন্ট ও PDF প্রিন্ট দেখুন"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span className="font-en">Rules</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  activeTab === 'alternative' ? openCategory(lastCategory) : openAlternativeRules()
                }
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[13px] font-semibold border whitespace-nowrap cursor-pointer transition-colors ${
                  activeTab === 'alternative'
                    ? 'bg-[#9A3412] text-white border-[#9A3412]'
                    : 'bg-white text-[#9A3412] border-[#9A3412]/35 hover:bg-[#FFF7ED]'
                }`}
                title="দিকভিত্তিক Alternative Rules, সংগ্রহীত উদাহরণ ও অনুশীলন দেখুন"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span className="font-en sm:hidden">Alt Rules</span>
                <span className="font-en hidden sm:inline">Alternative Rules</span>
              </button>

              <SettingsButton />
              <PrintTemplateButton
                variant="icon"
                title="টেম্পলেট বেছে নিয়ে প্রিন্ট বা PDF সেভ করুন"
              />
            </div>
          </div>

        {/* Dedicated Category Scroll Strip — Separate tab for each section */}
        <div className="border-t border-[#EEF0F3] bg-[#FAFAF8]">
          <div className="max-w-[1420px] mx-auto px-3 sm:px-6 py-2 flex items-center gap-1.5 overflow-x-auto">
            {CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => openCategory(cat.id)}
                  className={`px-3 py-1 rounded-md text-[14px] font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-colors inline-flex items-center gap-1.5 ${
                    isActive
                      ? cat.tabActive
                      : 'bg-white text-[#334155] border-[#E2E4E9] hover:border-[#CBD5E1]'
                  }`}
                >
                  <span className="font-en">{cat.label}</span>
                  <span
                    className={`font-en text-[12.5px] tabular-nums ${
                      isActive ? 'text-white/90' : 'text-[#64748B]'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="print-layout-full max-w-[1420px] mx-auto px-4 sm:px-6 py-5 space-y-5">
        {activeTab === 'pdf' ? (
          <PdfOverviewPanel
            initialCategory={rulesScope}
            onJumpToRule={handleJumpToChangingRule}
            onOpenAlternativeRules={() => openAlternativeRules()}
          />
        ) : activeTab === 'alternative' ? (
          <AlternativeRulesPanel
            key={altFocusCode || 'alt-all'}
            initialRuleCode={altFocusCode}
            onJumpToRule={handleJumpToChangingRule}
            onOpenRulesBook={() => openRules('all')}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Dedicated Per-Category Scrollable Rule Sidebar */}
            <aside className="no-print hidden lg:block lg:col-span-3 sticky top-[6.8rem] max-h-[calc(100vh-7.8rem)] overflow-y-auto rule-scroll bg-white border border-[#DFE2E7] rounded-xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-[13.5px] pb-2 border-b border-[#EEF0F3]">
                <span className={`font-en font-bold ${currentMeta?.accent}`}>
                  {currentMeta?.label} নিয়ম সূচি
                </span>
                <span className="text-[#475569] tabular-nums">
                  {visibleGroups.length} · {visibleExampleCount}টি
                </span>
              </div>

              {visibleGroups.length === 0 ? (
                <p className="text-[14px] text-[#64748B] py-2">কোনো নিয়ম পাওয়া যায়নি।</p>
              ) : (
                <ul className="space-y-1">
                  {visibleGroups.map((g) => {
                    const isActive = activeRuleId === g.id;
                    return (
                      <li key={g.id} className={isActive ? 'rule-nav-active' : ''}>
                        <button
                          type="button"
                          onClick={() => handleJumpToRule(g.id)}
                          className={`w-full text-left px-2.5 py-2 rounded-lg text-[14px] flex items-start justify-between gap-2 cursor-pointer ${
                            isActive
                              ? 'text-[#0F172A] dark:text-slate-100'
                              : 'text-[#1E293B] hover:bg-[#F4F5F7] dark:hover:bg-slate-800/70'
                          }`}
                        >
                          <span className="min-w-0 leading-snug">
                            <span className={`font-en font-bold mr-1.5 ${currentMeta?.accent}`}>
                              {g.code}
                            </span>
                            <span className="line-clamp-2">{g.title}</span>
                          </span>
                          <span
                            className={`font-en text-[12px] font-bold tabular-nums shrink-0 mt-[1px] px-2 py-0.5 rounded-full border transition-colors ${
                              isActive
                                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] dark:bg-blue-500 dark:border-blue-400'
                                : 'bg-[#F1F5F9] text-[#334155] border-[#E2E8F0] dark:bg-slate-700/70 dark:text-slate-200 dark:border-slate-600'
                            }`}
                          >
                            {g.count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </aside>

            {/* Right Column: Compact Category Bar + Rules Stream */}
            <div className="lg:col-span-9 space-y-4 print-layout-full">
              {/* Compact Category Header + Search Toolbar */}
              <div className="no-print bg-white border border-[#DFE2E7] rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h1 className={`font-en text-[23px] sm:text-[25px] font-bold ${currentMeta?.accent}`}>
                      {currentMeta?.bnTitle}
                    </h1>
                    <p className="text-[14.5px] text-[#475569]">{currentMeta?.descBn}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[14px] font-semibold text-[#334155] tabular-nums">
                      {visibleGroups.length}টি বিশুদ্ধ নিয়ম · {visibleExampleCount}টি উদাহরণ
                    </span>
                    {currentMeta ? (
                      <>
                        <button
                          type="button"
                          onClick={() => openRules(currentMeta.id)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#1E3A8A]/30 bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1E3A8A] text-[13px] font-semibold transition-colors cursor-pointer"
                          title={`${currentMeta.label} এর সব Rules ও প্রিন্ট অপশন দেখুন`}
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span className="font-en">{currentMeta.label} Rules</span>
                          <span>ও প্রিন্ট</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openAlternativeRules()}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#9A3412]/35 bg-[#FFF7ED] hover:bg-[#FFEDD5] text-[#9A3412] text-[13px] font-semibold transition-colors cursor-pointer"
                          title="দিকভিত্তিক Alternative Rules, সংগ্রহীত উদাহরণ ও অনুশীলন দেখুন"
                        >
                          <ArrowLeftRight className="w-3.5 h-3.5" />
                          <span className="font-en">Alternative Rules</span>
                        </button>
                      </>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-2.5 border-t border-[#EEF0F3]">
                  <div className="relative flex-1 min-w-0">
                    <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={`${currentMeta?.label} এর ভেতর বাক্য, বাংলা অর্থ, বোর্ড বা Rule খুঁজুন...`}
                      className="w-full h-10 pl-9 pr-9 rounded-lg border border-[#D8DCE3] bg-[#FCFCFA] text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]"
                    />
                    {searchQuery ? (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="খোঁজা মুছুন"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleToggleGlobalHide}
                      className={`inline-flex items-center gap-1.5 h-10 px-3 rounded-lg border text-[13.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        globalHideAnswers
                          ? 'bg-[#0F172A] text-white border-[#0F172A]'
                          : 'bg-white text-[#334155] border-[#D8DCE3] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      {globalHideAnswers ? (
                        <>
                          <Eye className="w-4 h-4" />
                          <span>উত্তর দেখান</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-4 h-4" />
                          <span>উত্তর লুকান</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleToggleAllCollapse}
                      className="inline-flex items-center gap-1.5 h-10 px-3 rounded-lg border border-[#D8DCE3] bg-white text-[13.5px] font-medium text-[#334155] hover:bg-[#F8FAFC] whitespace-nowrap transition-colors cursor-pointer"
                    >
                      {allCollapsed ? (
                        <>
                          <ChevronsUpDown className="w-4 h-4" />
                          <span>সব খুলুন</span>
                        </>
                      ) : (
                        <>
                          <ChevronsDownUp className="w-4 h-4" />
                          <span>সব গুটিয়ে নিন</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setMobileIndexOpen(true)}
                      className="lg:hidden inline-flex items-center gap-1.5 h-10 px-3 rounded-lg border border-[#D8DCE3] bg-white text-[13.5px] font-medium text-[#334155] hover:bg-[#F8FAFC] whitespace-nowrap cursor-pointer"
                    >
                      <List className="w-4 h-4" />
                      <span>নিয়ম সূচি</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Rule Groups */}
              {visibleGroups.length === 0 ? (
                <div className="bg-white border border-[#DFE2E7] rounded-xl p-10 text-center space-y-2">
                  <p className="text-[18px] font-bold text-[#0F172A]">
                    "{searchQuery}" দিয়ে কোনো প্রশ্ন বা নিয়ম পাওয়া যায়নি
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="mt-2 inline-flex items-center px-4 py-2 rounded-md border border-[#D8DCE3] text-[14.5px] font-medium text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
                  >
                    সব উদাহরণ দেখান
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {visibleGroups.map((group) => (
                    <RuleGroupSection
                      key={group.id}
                      group={group}
                      isCollapsed={Boolean(collapsedGroups[group.id])}
                      onToggleCollapse={handleToggleCollapse}
                      globalHideAnswers={globalHideAnswers}
                      revealedIds={revealedIds}
                      hiddenIds={hiddenIds}
                      onToggleItemReveal={handleToggleItemReveal}
                      onOpenAltRule={openAlternativeRules}
                      isFlashing={flashingRuleId === group.id}
                      searchQuery={searchQuery}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Mobile Rule Index Drawer */}
      {mobileIndexOpen && currentMeta ? (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <button
            type="button"
            aria-label="বন্ধ করুন"
            className="flex-1 bg-black/40"
            onClick={() => setMobileIndexOpen(false)}
          />
          <div className="w-[310px] max-w-[85vw] bg-white h-full shadow-xl flex flex-col">
            <div className="px-4 py-3 border-b border-[#E2E4E9] flex items-center justify-between">
              <span className={`font-en font-bold text-[16px] ${currentMeta.accent}`}>
                {currentMeta.label} নিয়ম সূচি ({visibleGroups.length})
              </span>
              <button
                type="button"
                onClick={() => setMobileIndexOpen(false)}
                className="p-1 text-[#475569] hover:text-[#0F172A] cursor-pointer"
                aria-label="বন্ধ করুন"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3">
              <ul className="space-y-1">
                {visibleGroups.map((g) => (
                  <li key={g.id}>
                    <button
                      type="button"
                      onClick={() => handleJumpToRule(g.id)}
                      className="w-full text-left px-2.5 py-2 rounded-md text-[14.5px] text-[#1E293B] hover:bg-[#F4F5F7] flex items-start justify-between gap-2 cursor-pointer"
                    >
                      <span className="min-w-0 leading-snug">
                        <span className={`font-en font-bold mr-1.5 ${currentMeta.accent}`}>
                          {g.code}
                        </span>
                        {g.title}
                      </span>
                      <span className="font-en text-[13px] text-[#64748B] tabular-nums shrink-0">
                        {g.count}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}

      {/* Minimal Footer */}
      <footer className="no-print border-t border-[#E2E4E9] bg-white mt-10">
        <div className="max-w-[1420px] mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13.5px] text-[#64748B]">
          <span>
            Changing Sentences · মোট {TOTAL_COUNTS.total}টি উদাহরণ · {TOTAL_COUNTS.totalRules}টি
            বিশুদ্ধ নিয়ম
          </span>
          <PrintTemplateButton
            variant="text"
            label="এই অংশটি প্রিন্ট / PDF করুন"
          />
        </div>
      </footer>
      <BoardStatsModal
        isOpen={changingStatsOpen}
        onClose={() => setChangingStatsOpen(false)}
        title="Changing Sentences"
        questionNoLabel="দাগ ০৪"
        groups={changingStatsGroups}
        onJumpToRule={handleJumpToChangingRule}
      />
        <ScrollEdgeButton />
      </div>
    );
  }

  return (
    <>
      {mainContent}
      <FavoritesModal
        isOpen={favoritesOpen}
        onClose={() => setFavoritesOpen(false)}
        onJumpToRule={handleJumpToBookmarkRule}
      />
      <GrammarQuizModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        defaultTopic={quizTopic}
      />
    </>
  );
}
