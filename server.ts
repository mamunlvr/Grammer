import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const ALLOWED_ORIGINS = new Set<string>([
  'https://localhost',
  'http://localhost',
  'capacitor://localhost',
  'http://localhost:3000',
  'http://localhost:5173',
]);
if (process.env.APP_URL) {
  ALLOWED_ORIGINS.add(process.env.APP_URL.trim().replace(/\/+$/, ''));
}
if (process.env.ALLOWED_ORIGINS) {
  for (const origin of process.env.ALLOWED_ORIGINS.split(',')) {
    const cleaned = origin.trim().replace(/\/+$/, '');
    if (cleaned) ALLOWED_ORIGINS.add(cleaned);
  }
}

app.use('/api', (req, res, next) => {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin.replace(/\/+$/, ''))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    aiReady: Boolean(process.env.GEMINI_API_KEY),
  });
});

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

interface PracticeRequestBody {
  topicTitle?: string;
  ruleCode?: string;
  ruleTitle?: string;
  ruleFormula?: string;
  directionLabel?: string;
  sampleQuestion?: string;
  sampleAnswer?: string;
  variationMode?: 'same_rule' | 'alt_angle';
}

app.post('/api/generate-practice', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'API key প্রস্তুত নেই। অনুগ্রহ করে Settings > Secrets প্যানেল থেকে GEMINI_API_KEY সেট করুন।',
      });
      return;
    }

    const body = (req.body || {}) as PracticeRequestBody;
    const topicTitle = String(body.topicTitle || '').trim().slice(0, 120);
    const ruleCode = String(body.ruleCode || '').trim().slice(0, 40);
    const ruleTitle = String(body.ruleTitle || '').trim().slice(0, 200);
    const ruleFormula = String(body.ruleFormula || '').trim().slice(0, 320);
    const directionLabel = String(body.directionLabel || '').trim().slice(0, 120);
    const sampleQuestion = String(body.sampleQuestion || '').trim().slice(0, 500);
    const sampleAnswer = String(body.sampleAnswer || '').trim().slice(0, 500);
    const variationMode = body.variationMode === 'alt_angle' ? 'alt_angle' : 'same_rule';

    if (!topicTitle || !sampleQuestion) {
      res.status(400).json({ error: 'প্রয়োজনীয় উদাহরণের তথ্য পাওয়া যায়নি।' });
      return;
    }

    const prompt = [
      `You are an expert SSC English 2nd Paper teacher in Bangladesh explaining grammar to a zero-level Bengali-medium student.`,
      `Topic: ${topicTitle}`,
      directionLabel ? `Transformation Direction: ${directionLabel}` : '',
      `Rule: ${ruleCode} — ${ruleTitle}`,
      `Formula: ${ruleFormula}`,
      `Reference example question: ${sampleQuestion}`,
      `Reference example answer: ${sampleAnswer}`,
      variationMode === 'alt_angle'
        ? `Task: Create ONE brand-new SSC-standard practice question using the SAME grammar rule concept but from a slightly different sentence pattern or angle so the student deeply masters it.`
        : `Task: Create ONE brand-new SSC-standard practice question that closely mirrors the SAME grammar rule, formula, and exact transformation direction as the reference.`,
      `Strict rules:`,
      `1. Do NOT copy the reference sentence. Invent a fresh, natural, realistic SSC exam sentence.`,
      directionLabel
        ? `2. Follow the exact direction (${directionLabel}): questionEn must match the source structure (LEFT of →) and answerEn must match the target structure (RIGHT of →).`
        : `2. Keep all English text grammatically flawless.`,
      `3. Write questionBn, answerBn, keyHintBn, and explanationBn strictly in natural Bengali script (বাংলায়). Never copy English sentences into questionBn or answerBn.`,
      `4. In explanationBn, clearly explain in 2-4 concise beginner-friendly Bengali sentences: (a) what clue to look for, (b) why the exact answer fits (and why a common wrong choice would fail), and (c) the simple rule to remember.`,
      `5. For gap-filling / verb / preposition / connector / tag / suffix topics, mark the blank clearly in questionEn (e.g., (a) ____ or [root]). For Changing Sentences, keep questionEn as the full original sentence with target type in brackets like (Complex) or (Compound) or (Negative). For Substitution Table, format questionEn as "Col 1 | Col 2 | Col 3".`,
    ]
      .filter(Boolean)
      .join('\n');

    const callModel = async () => {
      return ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        input: prompt,
        system_instruction:
          'Return strictly valid JSON matching the requested schema. No markdown fences or extra commentary. All *Bn fields MUST be written in natural Bengali (বাংলা).',
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              questionEn: { type: 'string', description: 'New SSC practice question in English.' },
              answerEn: { type: 'string', description: 'Exact corrected/completed answer sentence in English.' },
              shortAnswer: { type: 'string', description: 'Only the key word/phrase/tag inserted or changed.' },
              questionBn: {
                type: 'string',
                description: 'Natural Bengali (বাংলা) translation of questionEn in Bengali script.',
              },
              answerBn: {
                type: 'string',
                description: 'Natural Bengali (বাংলা) translation of answerEn in Bengali script.',
              },
              keyHintBn: {
                type: 'string',
                description: 'One short clue in Bengali script pointing to what identifies the rule.',
              },
              explanationBn: {
                type: 'string',
                description: 'Beginner-friendly step-by-step Bengali explanation (2-4 sentences) in Bengali script.',
              },
            },
            required: [
              'questionEn',
              'answerEn',
              'shortAnswer',
              'questionBn',
              'answerBn',
              'keyHintBn',
              'explanationBn',
            ],
          },
        },
        store: false,
      });
    };

    let interaction;
    try {
      interaction = await callModel();
    } catch (firstErr: unknown) {
      const firstMsg = firstErr instanceof Error ? firstErr.message : String(firstErr);
      if (firstMsg.includes('403') || firstMsg.includes('PERMISSION_DENIED') || firstMsg.includes('API_KEY_INVALID') || firstMsg.includes('429')) {
        throw firstErr;
      }
      interaction = await callModel();
    }

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({ error: 'নতুন অনুশীলন তৈরি হয়নি। আবার চেষ্টা করুন।' });
      return;
    }

    const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    res.json({ practice: parsed });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    const status = message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
      ? 429
      : message.includes('403') || message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')
        ? 403
        : 500;
    const bnError =
      status === 429
        ? 'API ব্যবহারের সীমা সাময়িকভাবে পূর্ণ হয়েছে। একটু পর আবার চেষ্টা করুন।'
        : status === 403
          ? 'API key সঠিক নয় বা অনুমতি নেই। Settings > Secrets প্যানেল যাচাই করুন।'
          : 'অনুশীলন তৈরি করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।';
    res.status(status).json({ error: bnError, detail: message });
  }
});

interface EvaluateTopicBody {
  topic?: string;
  activeCategory?: string;
  activeTone?: string;
}

app.post('/api/evaluate-writing-topic', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'API key প্রস্তুত নেই। অনুগ্রহ করে Settings > Secrets প্যানেল থেকে GEMINI_API_KEY সেট করুন।',
      });
      return;
    }

    const body = (req.body || {}) as EvaluateTopicBody;
    const topic = String(body.topic || '').trim().slice(0, 140);
    const activeCategory = String(body.activeCategory || 'paragraph').trim().slice(0, 40);
    const activeTone = String(body.activeTone || 'negative').trim().slice(0, 30);

    if (topic.length < 2) {
      res.status(400).json({ error: 'অনুগ্রহ করে অন্তত ২ অক্ষরের একটি টপিক লিখুন।' });
      return;
    }

    const prompt = [
      `You are an expert HSC & SSC English 1st/2nd Paper examiner in Bangladesh evaluating whether a student's custom topic fits a single-format writing template.`,
      `Custom topic typed by user: "${topic}"`,
      `Currently selected writing category: "${activeCategory}"`,
      `Currently selected tone/mode: "${activeTone}"`,
      `Tasks:`,
      `1. Decide if the topic is grammatically meaningful and genuinely suitable for the selected format & tone.`,
      `   - "fit": fits directly with natural English.`,
      `   - "adapt": usable, but needs minor phrasing/sentence tweaks (e.g., dual-nature / both-sides topics like Mobile Phone, Internet, Social Media, Facebook, Television, AI, Science, Online Classes when placed in pure positive or pure negative mode — in that case set recommendedTone="mixed" and recommendedFormat="paragraph_mixed"; or "Importance of ..." prefix; or narrative/descriptive/comparative/process topics).`,
      `   - "mismatch": wrong tone/format (e.g., a positive virtue put into a Negative Cause & Effect template, or a severe social problem put into a Positive Good Side template, or random gibberish).`,
      `2. Extract cleanTopic: the concise noun phrase (2-6 words, Title Case or clean noun) that drops naturally into "[Topic Name] is..." without awkward prefixes like "Importance of", "Causes and Effects of", "Bad Effects of", "Paragraph on", etc.`,
      `3. Provide a sharp newspaper/composition headline (headlineEn & headlineBn) and Bengali name (topicBn).`,
      `4. Write reasons (5 short noun-phrase causes for negative/mixed problems OR 5 key factors/virtues for positive topics) and effects (3 short phrases, each with a concise verb cue like "It causes", "It increases", "Overall, it ruins" for negative OR "It builds", "It promotes", "Overall, it ensures" for positive) with accurate Bengali translations.`,
      `5. Write 3 crisp positive benefits (benefits: {en, bn}) usable inside Positive/Mixed formats.`,
      `6. All *Bn fields (verdictBn, meaningfulNoteBn, sentenceAdjustmentsBn, topicBn, headlineBn, bn translations) MUST be written in natural Bengali script (বাংলায়). Never return gibberish.`,
    ].join('\n');

    const callModel = async () =>
      ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        input: prompt,
        system_instruction:
          'Return strictly valid JSON matching the schema. No markdown fences. Be honest, accurate, and concise. All *Bn fields MUST be in natural Bengali script.',
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              isMeaningful: { type: 'boolean' },
              fitStatus: { type: 'string', enum: ['fit', 'adapt', 'mismatch'] },
              recommendedTone: { type: 'string', enum: ['positive', 'negative', 'mixed'] },
              recommendedFormat: {
                type: 'string',
                enum: [
                  'paragraph_positive',
                  'paragraph_negative',
                  'paragraph_mixed',
                  'composition_positive',
                  'composition_negative',
                  'report_cause_effect',
                  'report_ceremony',
                  'application_public',
                  'application_school',
                  'narrative_custom',
                ],
              },
              cleanTopic: { type: 'string' },
              topicBn: { type: 'string' },
              headlineEn: { type: 'string' },
              headlineBn: { type: 'string' },
              verdictBn: { type: 'string' },
              meaningfulNoteBn: { type: 'string' },
              sentenceAdjustmentsBn: {
                type: 'array',
                items: { type: 'string' },
              },
              reasons: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    en: { type: 'string' },
                    bn: { type: 'string' },
                  },
                  required: ['en', 'bn'],
                },
              },
              effects: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    cue: { type: 'string' },
                    en: { type: 'string' },
                    bn: { type: 'string' },
                  },
                  required: ['cue', 'en', 'bn'],
                },
              },
              benefits: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    en: { type: 'string' },
                    bn: { type: 'string' },
                  },
                  required: ['en', 'bn'],
                },
              },
            },
            required: [
              'isMeaningful',
              'fitStatus',
              'recommendedTone',
              'recommendedFormat',
              'cleanTopic',
              'topicBn',
              'headlineEn',
              'headlineBn',
              'verdictBn',
              'meaningfulNoteBn',
              'sentenceAdjustmentsBn',
              'reasons',
              'effects',
              'benefits',
            ],
          },
        },
        store: false,
      });

    let interaction;
    try {
      interaction = await callModel();
    } catch (firstErr: unknown) {
      const firstMsg = firstErr instanceof Error ? firstErr.message : String(firstErr);
      if (
        firstMsg.includes('403') ||
        firstMsg.includes('PERMISSION_DENIED') ||
        firstMsg.includes('API_KEY_INVALID') ||
        firstMsg.includes('429')
      ) {
        throw firstErr;
      }
      interaction = await callModel();
    }

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({ error: 'টপিক যাচাই করা যায়নি। আবার চেষ্টা করুন।' });
      return;
    }

    const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    res.json({ evaluation: parsed });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    const status =
      message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
        ? 429
        : message.includes('403') || message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')
          ? 403
          : 500;
    const bnError =
      status === 429
        ? 'API ব্যবহারের সীমা সাময়িকভাবে পূর্ণ হয়েছে। একটু পর আবার চেষ্টা করুন।'
        : status === 403
          ? 'API key সঠিক নয় বা অনুমতি নেই। Settings > Secrets প্যানেল যাচাই করুন।'
          : 'টপিক যাচাই করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।';
    res.status(status).json({ error: bnError, detail: message });
  }
});

interface Paper1GenBody {
  passageTitle?: string;
  passageText?: string;
  mode?: 'mcq' | 'short_q';
  count?: number;
}

app.post('/api/generate-paper1-questions', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'API key প্রস্তুত নেই। অনুগ্রহ করে Settings > Secrets প্যানেল থেকে GEMINI_API_KEY সেট করুন।',
      });
      return;
    }

    const body = (req.body || {}) as Paper1GenBody;
    const passageTitle = String(body.passageTitle || 'Seen Passage').trim().slice(0, 140);
    const passageText = String(body.passageText || '').trim().slice(0, 8000);
    const mode = body.mode === 'short_q' ? 'short_q' : 'mcq';
    const rawCount = Number(body.count) || (mode === 'mcq' ? 10 : 5);
    const count = Math.min(Math.max(Math.round(rawCount), 1), 20);

    if (passageText.length < 40) {
      res.status(400).json({ error: 'অনুগ্রহ করে অন্তত কয়েক লাইনের একটি প্যাসেজ দিন।' });
      return;
    }

    const isMcq = mode === 'mcq';
    const prompt = isMcq
      ? [
          `You are an expert SSC English 1st Paper question setter in Bangladesh.`,
          `Passage Title: ${passageTitle}`,
          `Passage (numbered by paragraphs):`,
          passageText,
          `Task: Generate EXACTLY ${count} high-quality, non-repeating SSC-standard Multiple Choice Questions (Question 1 style) strictly based on the passage above.`,
          `Mix question types naturally: factual detail, vocabulary meaning/synonym/antonym, inference, phrase meaning, and main purpose.`,
          `CRITICAL RULES:`,
          `1. Every question MUST be answerable ONLY from the provided passage.`,
          `2. options MUST have exactly 4 short distinct choices; correctIndex is 0, 1, 2, or 3.`,
          `3. optionsBn MUST have exactly 4 natural Bengali (বাংলা) translations matching options[0..3] in exact order.`,
          `4. questionBn, evidenceBn, and explanationBn MUST be written in natural Bengali script (বাংলায়).`,
          `5. paraRef MUST state the exact paragraph label (e.g., "প্যারা ১", "প্যারা ২").`,
          `6. evidenceEn MUST quote the exact supporting sentence or clause verbatim from the passage above.`,
          `7. explanationBn MUST clearly explain in Bengali how that exact line in the passage proves the correct option (and why distractors do not match).`,
        ].join('\n')
        : [
          `You are an expert SSC English 1st Paper teacher in Bangladesh.`,
          `Passage Title: ${passageTitle}`,
          `Passage (numbered by paragraphs):`,
          passageText,
          `Task: Generate EXACTLY ${count} high-quality, non-repeating SSC Question-2 style open-ended short questions (2 marks each) strictly based on the passage above.`,
          `CRITICAL RULES:`,
          `1. Every answerEn must be clear, concise, grammatically flawless (2-3 sentences max) in simple SSC student English.`,
          `2. questionBn, answerBn, evidenceBn, and explanationBn MUST be written in natural Bengali script (বাংলায়). NEVER copy English sentences into evidenceBn.`,
          `3. paraRef MUST state the exact paragraph label (e.g., "প্যারা ১", "প্যারা ২").`,
          `4. evidenceEn MUST quote the exact supporting sentence(s) verbatim from the passage above.`,
          `5. explanationBn MUST show how the answer is built directly from that exact line in the passage.`,
        ].join('\n');

    const schema = isMcq
      ? {
          type: 'object',
          properties: {
            mcqs: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  questionEn: { type: 'string' },
                  questionBn: { type: 'string', description: 'Natural Bengali (বাংলা) translation of questionEn.' },
                  options: { type: 'array', items: { type: 'string' } },
                  optionsBn: { type: 'array', items: { type: 'string' }, description: '4 natural Bengali (বাংলা) translations matching options[0..3].' },
                  correctIndex: { type: 'integer' },
                  paraRef: { type: 'string', description: 'Exact paragraph label like প্যারা ১.' },
                  evidenceEn: { type: 'string', description: 'Exact verbatim English sentence from the passage.' },
                  evidenceBn: { type: 'string', description: 'Natural Bengali (বাংলা) translation of evidenceEn. NEVER repeat English text.' },
                  explanationBn: { type: 'string', description: 'Clear Bengali explanation showing how evidenceEn proves the answer.' },
                },
                required: [
                  'questionEn',
                  'questionBn',
                  'options',
                  'optionsBn',
                  'correctIndex',
                  'paraRef',
                  'evidenceEn',
                  'evidenceBn',
                  'explanationBn',
                ],
              },
            },
          },
          required: ['mcqs'],
        }
      : {
          type: 'object',
          properties: {
            shortQuestions: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  questionEn: { type: 'string', description: 'SSC Question-2 style open-ended English question.' },
                  questionBn: { type: 'string', description: 'Natural Bengali (বাংলা) translation of questionEn.' },
                  answerEn: { type: 'string', description: 'Concise 2-3 sentence model answer in simple SSC English.' },
                  answerBn: { type: 'string', description: 'Natural Bengali (বাংলা) translation of answerEn.' },
                  paraRef: { type: 'string', description: 'Exact paragraph label like প্যারা ১ or প্যারা ২.' },
                  evidenceEn: { type: 'string', description: 'Exact verbatim English supporting sentence from the passage.' },
                  evidenceBn: { type: 'string', description: 'Natural Bengali (বাংলা) translation of evidenceEn. NEVER repeat English text.' },
                  explanationBn: { type: 'string', description: 'Clear Bengali explanation showing how the answer is built from evidenceEn.' },
                },
                required: [
                  'questionEn',
                  'questionBn',
                  'answerEn',
                  'answerBn',
                  'paraRef',
                  'evidenceEn',
                  'evidenceBn',
                  'explanationBn',
                ],
              },
            },
          },
          required: ['shortQuestions'],
        };

    const callModel = async () =>
      ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        input: prompt,
        system_instruction:
          'Return strictly valid JSON matching the requested schema. No markdown fences. All *Bn fields MUST be in natural Bengali script (বাংলা). Quote evidenceEn verbatim from the supplied passage.',
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema,
        },
        store: false,
      });

    let interaction;
    try {
      interaction = await callModel();
    } catch (firstErr: unknown) {
      const firstMsg = firstErr instanceof Error ? firstErr.message : String(firstErr);
      if (
        firstMsg.includes('403') ||
        firstMsg.includes('PERMISSION_DENIED') ||
        firstMsg.includes('API_KEY_INVALID') ||
        firstMsg.includes('429')
      ) {
        throw firstErr;
      }
      interaction = await callModel();
    }

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({ error: 'প্রশ্ন তৈরি হয়নি। আবার চেষ্টা করুন।' });
      return;
    }

    const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    res.json(parsed);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    const status =
      message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
        ? 429
        : message.includes('403') || message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')
          ? 403
          : 500;
    const bnError =
      status === 429
        ? 'API ব্যবহারের সীমা সাময়িকভাবে পূর্ণ হয়েছে। একটু পর আবার চেষ্টা করুন।'
        : status === 403
          ? 'API key সঠিক নয় বা অনুমতি নেই। Settings > Secrets প্যানেল যাচাই করুন।'
          : 'প্রশ্ন তৈরি করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।';
    res.status(status).json({ error: bnError, detail: message });
  }
});

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'অনুরোধকৃত API ঠিকানা পাওয়া যায়নি।' });
});

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
