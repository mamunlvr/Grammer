export interface OfflinePracticeCandidate {
  questionEn: string;
  answerEn: string;
  shortAnswer?: string;
  questionBn?: string;
  answerBn?: string;
  explanationBn?: string;
  ref?: string;
}

export interface OfflinePracticeContext {
  topicTitle: string;
  ruleCode: string;
  ruleTitle: string;
  ruleFormula: string;
  directionLabel?: string;
  sampleQuestion: string;
  sampleAnswer: string;
}

export interface OfflinePracticeResult {
  questionEn: string;
  answerEn: string;
  shortAnswer: string;
  questionBn: string;
  answerBn: string;
  keyHintBn: string;
  explanationBn: string;
}

function normalizeKey(text: string): string {
  return text.toLowerCase().replace(/\s+/g, ' ').trim();
}

function firstWord(text: string): string {
  return text.trim().toLowerCase().split(/\s+/)[0] || '';
}

function buildHintBn(context: OfflinePracticeContext, variationMode: 'same_rule' | 'alt_angle'): string {
  const parts: string[] = [];
  if (context.directionLabel) {
    parts.push(`দিক: ${context.directionLabel}`);
  }
  if (context.ruleFormula) {
    const cleanFormula = context.ruleFormula.replace(/\s+/g, ' ').trim();
    parts.push(`সূত্র: ${cleanFormula.length > 120 ? `${cleanFormula.slice(0, 120)}...` : cleanFormula}`);
  } else if (context.ruleTitle) {
    parts.push(`নিয়ম: ${context.ruleTitle}`);
  }
  if (variationMode === 'alt_angle') {
    parts.push('(ভিন্ন বাক্য-গঠনে একই নিয়ম যাচাই করুন)');
  }
  return parts.join(' · ') || 'একই নিয়ম অনুযায়ী উত্তরটি মিলিয়ে দেখুন।';
}

function buildFallbackExplanationBn(
  context: OfflinePracticeContext,
  candidate: OfflinePracticeCandidate,
): string {
  if (candidate.explanationBn && candidate.explanationBn.trim()) {
    return candidate.explanationBn.trim();
  }
  const refNote = candidate.ref ? ` (${candidate.ref})` : '';
  const formulaNote = context.ruleFormula
    ? ` সূত্র: ${context.ruleFormula.replace(/\s+/g, ' ').trim()}।`
    : '';
  return `এটি ${context.ruleCode} (${context.ruleTitle}) নিয়মের একটি ভিন্ন অনুশীলন উদাহরণ${refNote}।${formulaNote} প্রশ্ন ও উত্তরের গঠন মিলিয়ে দেখলে নিয়মটি সহজেই মনে থাকবে।`;
}

/**
 * Picks a fresh, non-repeating real SSC practice example from the current rule's
 * bundled dataset so practice buttons always work offline inside the Android APK
 * without requiring a server or embedding any API key.
 */
export function generateOfflinePractice(
  context: OfflinePracticeContext,
  pool: OfflinePracticeCandidate[] | undefined,
  variationMode: 'same_rule' | 'alt_angle',
  usedKeys: Set<string>,
  lastPickedKey?: string,
): OfflinePracticeResult | null {
  const valid = (pool || []).filter(
    (c) => Boolean(c.questionEn?.trim()) && Boolean(c.answerEn?.trim()),
  );
  if (valid.length === 0) return null;

  const sampleKey = normalizeKey(context.sampleQuestion || '');

  // Deduplicate pool by normalized questionEn
  const unique: OfflinePracticeCandidate[] = [];
  const seenInPool = new Set<string>();
  for (const item of valid) {
    const k = normalizeKey(item.questionEn);
    if (!k || seenInPool.has(k)) continue;
    seenInPool.add(k);
    unique.push(item);
  }
  if (unique.length === 0) return null;

  // Prefer examples that are different from the current reference and not yet shown
  let candidates = unique.filter((item) => {
    const k = normalizeKey(item.questionEn);
    return k !== sampleKey && !usedKeys.has(k);
  });

  // If all unseen examples are exhausted, reset history (still avoid repeating the last one)
  if (candidates.length === 0) {
    usedKeys.clear();
    candidates = unique.filter((item) => {
      const k = normalizeKey(item.questionEn);
      return k !== lastPickedKey && k !== sampleKey;
    });
  }
  if (candidates.length === 0) {
    candidates = unique.filter((item) => normalizeKey(item.questionEn) !== lastPickedKey);
  }
  if (candidates.length === 0) {
    candidates = unique;
  }

  const refLen = (context.sampleQuestion || '').length;
  const refStart = firstWord(context.sampleQuestion || '');

  // Score candidates so "same_rule" feels close and "alt_angle" feels clearly varied
  const scored = candidates.map((item) => {
    const lenDiff = Math.abs(item.questionEn.length - refLen);
    const sameStart = refStart && firstWord(item.questionEn) === refStart ? 1 : 0;
    const score =
      variationMode === 'alt_angle'
        ? lenDiff + (sameStart ? -40 : 40) + Math.random() * 25
        : -lenDiff + (sameStart ? 10 : 0) + Math.random() * 35;
    return { item, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const picked = scored[0].item;
  const pickedKey = normalizeKey(picked.questionEn);
  usedKeys.add(pickedKey);

  return {
    questionEn: picked.questionEn.trim(),
    answerEn: picked.answerEn.trim(),
    shortAnswer: (picked.shortAnswer || '').trim(),
    questionBn: (picked.questionBn || '').trim() || 'এই বাক্যটির অর্থ ও গঠন লক্ষ্য করে সঠিক উত্তরটি খুঁজুন।',
    answerBn: (picked.answerBn || '').trim() || 'নিচের ব্যাখ্যার সাথে উত্তরটি মিলিয়ে দেখুন।',
    keyHintBn: buildHintBn(context, variationMode),
    explanationBn: buildFallbackExplanationBn(context, picked),
  };
}
