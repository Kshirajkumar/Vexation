import { GoogleGenAI } from '@google/genai';

export const OPENROUTER_FREE_ROUTER = 'openrouter/free';

// Fallback free slugs only used if OpenRouter's live catalog endpoint is unreachable;
// openrouter/free is always prioritized as the official Auto Free Router.
const EMERGENCY_FREE_MODELS: string[] = [
  OPENROUTER_FREE_ROUTER,
  'nvidia/nemotron-3-nano-30b-a3b:free',
  'nvidia/nemotron-nano-9b-v2:free',
];

const RETIRED_OR_PAID_BLOCKLIST = new Set<string>([
  'meta-llama/llama-3.3-70b-instruct:free',
  'google/gemini-2.0-flash-exp:free',
  'deepseek/deepseek-chat-v3-0324:free',
  'qwen/qwen-2.5-72b-instruct:free',
  'mistralai/mistral-small-3.1-24b-instruct:free',
]);

interface CachedCatalog {
  models: string[];
  fetchedAt: number;
}

let liveFreeCatalogCache: CachedCatalog | null = null;
const CATALOG_TTL_MS = 10 * 60 * 1000;

interface OpenRouterModelEntry {
  id?: string;
  pricing?: {
    prompt?: string | number;
    completion?: string | number;
  };
  architecture?: {
    modality?: string;
    output_modalities?: string[];
  };
}

export interface ApiRequestLike {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

export interface ApiResponseLike {
  status: (code: number) => ApiResponseLike;
  json: (payload: unknown) => void;
  setHeader?: (name: string, value: string) => void;
}

export interface AiProfilePayload {
  name?: string;
  callName?: string;
  gender?: 'girl' | 'boy' | 'other';
  toneMode?: 'flirt' | 'roast';
  language?: 'mixed' | 'english' | 'telugu' | 'hindi';
  chaosLevel?: string;
  iq?: number;
  clicks?: number;
  userMessage?: string;
  sessionHabits?: string[];
  avoidLines?: string[];
  aiProvider?: 'auto' | 'gemini' | 'openrouter';
}

interface ComedyPersona {
  name: string;
  style: string;
}

const ROAST_PERSONAS: ComedyPersona[] = [
  {
    name: 'Deadpan Tech Support',
    style: 'Act like an exhausted IT support agent roasting their terrible clicking skills and 47 open browser tabs.',
  },
  {
    name: 'Reels Addiction Auditor',
    style: 'Act like a sarcastic screen-time detective exposing how they waste hours scrolling Instagram Reels at 3 AM.',
  },
  {
    name: 'Dramatic Quizmaster',
    style: 'Speak like an over-the-top game show host mocking their questionable IQ score and panic clicks.',
  },
  {
    name: 'Street-Smart Bestie',
    style: 'Roast them like a brutally honest best friend teasing their sleep schedule, gym excuses, and slow reflexes.',
  },
  {
    name: 'Bored AI Overlord',
    style: 'Sound mildly unimpressed that a human is losing a battle against a moving HTML button.',
  },
];

const FLIRT_PERSONAS: ComedyPersona[] = [
  {
    name: 'Wholesome Coffee Friend',
    style: 'Give a warm, sweet, lighthearted compliment like a cheerful friend hyping her up over iced coffee.',
  },
  {
    name: 'Cheerful Poet',
    style: 'Drop a cute, respectful one-liner compliment that makes her smile without being intense or creepy.',
  },
  {
    name: 'Playful Hype Bot',
    style: 'Give friendly sunshine energy and praise her vibe while gently teasing the silly button chase.',
  },
  {
    name: 'Chill Playlist Buddy',
    style: 'Compliment her effortless energy and bright mood in a cozy, comfortable, humorous tone.',
  },
];

const POPUP_PERSONAS: ComedyPersona[] = [
  {
    name: 'Life Coach Troll',
    style: 'Ask a surprisingly serious 5-year-plan or ambition question, then roast both answers.',
  },
  {
    name: 'Instagram Reels Police',
    style: 'Audit their late-night Instagram Reels scrolling, saved folders, and fake "5 minute break" habits.',
  },
  {
    name: 'Sleep & Alarm Inspector',
    style: 'Ask a personal question about snoozing morning alarms, dark circles, and 3 AM phone habits.',
  },
  {
    name: 'Trick Riddle Troll',
    style: 'Ask a sneaky brainteaser or fake system confirmation dialog where every choice backfires hilariously.',
  },
  {
    name: 'Friend-Group Exposed',
    style: 'Ask a relatable personal question about ghosting group chats, cancelling trips, or food cravings.',
  },
];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function getGeminiClient(req?: ApiRequestLike): GoogleGenAI | null {
  const rawHeader = req?.headers?.['x-custom-gemini-key'];
  const headerVal = Array.isArray(rawHeader) ? rawHeader[0] : rawHeader;
  const customKey = headerVal?.trim();
  const apiKey = (customKey && customKey !== 'MY_GEMINI_API_KEY' ? customKey : process.env.GEMINI_API_KEY)?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

export function getOpenRouterApiKey(req?: ApiRequestLike): string | null {
  const rawHeader = req?.headers?.['x-custom-openrouter-key'];
  const headerVal = Array.isArray(rawHeader) ? rawHeader[0] : rawHeader;
  const customKey = headerVal?.trim();
  const apiKey = (customKey && customKey !== 'MY_OPENROUTER_API_KEY' ? customKey : process.env.OPENROUTER_API_KEY)?.trim();
  if (!apiKey || apiKey === 'MY_OPENROUTER_API_KEY') {
    return null;
  }
  return apiKey;
}

export async function fetchOpenRouterFreeCatalog(req?: ApiRequestLike, forceRefresh = false): Promise<string[]> {
  if (
    !forceRefresh &&
    liveFreeCatalogCache &&
    Date.now() - liveFreeCatalogCache.fetchedAt < CATALOG_TTL_MS
  ) {
    return liveFreeCatalogCache.models;
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);
    const headers: Record<string, string> = {};
    const apiKey = getOpenRouterApiKey(req);
    if (apiKey) {
      headers.Authorization = `Bearer ${apiKey}`;
    }

    const res = await fetch('https://openrouter.ai/api/v1/models', {
      headers,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!res.ok) {
      return EMERGENCY_FREE_MODELS;
    }

    const json = (await res.json()) as { data?: OpenRouterModelEntry[] };
    const entries = Array.isArray(json.data) ? json.data : [];

    const verifiedFree = entries
      .filter((entry) => {
        if (!entry.id || RETIRED_OR_PAID_BLOCKLIST.has(entry.id)) return false;
        const promptCost = Number(entry.pricing?.prompt ?? 1);
        const completionCost = Number(entry.pricing?.completion ?? 1);
        const isZeroPrice = promptCost === 0 && completionCost === 0;
        const isFreeSlug = entry.id.endsWith(':free') || entry.id === OPENROUTER_FREE_ROUTER;
        if (!isZeroPrice && !isFreeSlug) return false;
        const outMods = entry.architecture?.output_modalities;
        if (Array.isArray(outMods) && !outMods.includes('text')) return false;
        return true;
      })
      .map((entry) => entry.id as string);

    const deduped = Array.from(new Set([OPENROUTER_FREE_ROUTER, ...verifiedFree])).slice(0, 24);
    if (deduped.length > 0) {
      liveFreeCatalogCache = {
        models: deduped,
        fetchedAt: Date.now(),
      };
      return deduped;
    }
  } catch {
    // Fall back cleanly to openrouter/free router + emergency list
  }

  return EMERGENCY_FREE_MODELS;
}

function sanitizeShort(value: unknown, fallback: string, maxLen = 60): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.trim().slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : fallback;
}

function formatHabitsContext(raw: unknown): string {
  if (!Array.isArray(raw) || raw.length === 0) return '';
  const cleaned = raw
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim().slice(0, 120))
    .filter(Boolean)
    .slice(0, 4);
  if (cleaned.length === 0) return '';
  return ` User's confessed habits/Reels answers from this session: ${cleaned.join(' | ')}. Reference at least one confession sarcastically!`;
}

function formatAvoidLinesContext(raw: unknown): string {
  if (!Array.isArray(raw) || raw.length === 0) return '';
  const cleaned = raw
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim().slice(0, 100))
    .filter(Boolean)
    .slice(0, 8);
  if (cleaned.length === 0) return '';
  return ` NEVER repeat or paraphrase these recent lines already shown to the user: [${cleaned.join(' || ')}]. Invent a completely fresh angle and punchline.`;
}

function getLanguageInstruction(language: string): string {
  switch (language) {
    case 'telugu':
      return 'Write strictly in Tenglish (Telugu words written in English alphabet, e.g., "Oye...", "Konchem burra vaadu...", "Dengay ra..."). Do not write Telugu script.';
    case 'hindi':
      return 'Write strictly in Hinglish (Hindi words written in English alphabet, e.g., "Chal nikal saale...", "Arey gadhe...", "Dimag kharab hai kya..."). Do not write Devanagari script.';
    case 'english':
      return 'Write strictly in witty, snappy modern English.';
    default:
      return 'Randomly rotate between snappy English, Tenglish (Telugu in English alphabet), and Hinglish (Hindi in English alphabet) — pick ONE fresh language vibe for this turn.';
  }
}

async function callOpenRouterFromCatalog(
  req: ApiRequestLike,
  systemInstruction: string,
  prompt: string,
  jsonMode = false
): Promise<{ text: string; modelUsed: string }> {
  const apiKey = getOpenRouterApiKey(req);
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not configured in environment variables.');
  }

  const catalog = await fetchOpenRouterFreeCatalog(req);
  const specificFreeModels = shuffleArray(
    catalog.filter((m) => m !== OPENROUTER_FREE_ROUTER)
  ).slice(0, 5);

  const attemptOrder =
    Math.random() < 0.55 || specificFreeModels.length === 0
      ? [OPENROUTER_FREE_ROUTER, ...specificFreeModels]
      : [...specificFreeModels, OPENROUTER_FREE_ROUTER];

  let lastError = 'All free OpenRouter catalog models failed.';

  for (const model of attemptOrder) {
    for (const useResponseFormat of jsonMode ? [true, false] : [false]) {
      try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
            'HTTP-Referer': process.env.APP_URL || process.env.VERCEL_URL || 'http://localhost:3000',
            'X-Title': 'Vexation',
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: 'system', content: systemInstruction },
              { role: 'user', content: prompt },
            ],
            ...(useResponseFormat ? { response_format: { type: 'json_object' } } : {}),
          }),
        });

        const data = (await response.json()) as {
          model?: string;
          choices?: Array<{ message?: { content?: string } }>;
          error?: { message?: string };
        };

        if (!response.ok) {
          lastError = data.error?.message || `HTTP ${response.status} on ${model}`;
          if (useResponseFormat && response.status === 400) {
            continue;
          }
          break;
        }

        const content = data.choices?.[0]?.message?.content?.trim();
        if (content) {
          return {
            text: content,
            modelUsed: data.model || model,
          };
        }
      } catch (err) {
        lastError = err instanceof Error ? err.message : `Request failed on ${model}`;
      }
    }
  }

  throw new Error(lastError);
}

async function generateTextWithProvider(
  req: ApiRequestLike,
  provider: 'auto' | 'gemini' | 'openrouter',
  systemInstruction: string,
  prompt: string
): Promise<{ text: string; modelUsed: string } | { status: number; error: string }> {
  const gemini = getGeminiClient(req);
  const openRouterKey = getOpenRouterApiKey(req);

  const tryOpenRouter = async () => {
    try {
      return await callOpenRouterFromCatalog(req, systemInstruction, prompt, false);
    } catch (err) {
      return {
        status: openRouterKey ? 502 : 503,
        error: err instanceof Error ? err.message : 'OpenRouter request failed.',
      };
    }
  };

  const tryGemini = async () => {
    if (!gemini) {
      return {
        status: 503,
        error: 'GEMINI_API_KEY is not configured in environment variables.',
      };
    }
    const chosenModel = Math.random() < 0.65 ? 'gemini-helium' : 'gemini-4-hydrogen';
    try {
      const interaction = await gemini.interactions.create({
        model: chosenModel,
        input: prompt,
        system_instruction: systemInstruction,
        store: false,
      });
      const text = interaction.output_text?.trim();
      if (!text) {
        return { status: 502, error: 'Empty AI response received.' };
      }
      return { text, modelUsed: chosenModel };
    } catch (err) {
      return {
        status: 502,
        error: err instanceof Error ? err.message : 'Gemini AI request failed.',
      };
    }
  };

  if (provider === 'openrouter') {
    if (!openRouterKey) {
      return { status: 503, error: 'OPENROUTER_API_KEY is not configured in environment variables.' };
    }
    return tryOpenRouter();
  }

  if (provider === 'gemini') {
    return tryGemini();
  }

  if (gemini && openRouterKey) {
    const first = Math.random() < 0.55 ? tryOpenRouter : tryGemini;
    const second = first === tryOpenRouter ? tryGemini : tryOpenRouter;
    const primaryRes = await first();
    if (!('error' in primaryRes)) return primaryRes;
    const fallbackRes = await second();
    return fallbackRes;
  }
  if (openRouterKey) {
    return tryOpenRouter();
  }
  if (gemini) {
    return tryGemini();
  }
  return {
    status: 503,
    error: 'Configure GEMINI_API_KEY or OPENROUTER_API_KEY in environment variables or Settings.',
  };
}

function extractJsonObject(raw: string): unknown {
  const cleaned = raw
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]);
    }
    throw new Error('AI returned malformed JSON for popup.');
  }
}

export async function handleHealthRequest(req: ApiRequestLike, res: ApiResponseLike): Promise<void> {
  const geminiConfigured = Boolean(getGeminiClient(req));
  const openRouterConfigured = Boolean(getOpenRouterApiKey(req));
  const freeModels = await fetchOpenRouterFreeCatalog(req);
  res.status(200).json({
    ok: true,
    aiConfigured: geminiConfigured || openRouterConfigured,
    geminiConfigured,
    openRouterConfigured,
    freeModels,
  });
}

export async function handleAiRoastRequest(req: ApiRequestLike, res: ApiResponseLike): Promise<void> {
  if (req.method && req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  const body = (req.body ?? {}) as AiProfilePayload;
  const callName = sanitizeShort(body.callName ?? body.name, 'Genius');
  const gender = body.gender ?? 'other';
  const language = body.language ?? 'mixed';
  const iq = typeof body.iq === 'number' ? body.iq : 95;
  const clicks = typeof body.clicks === 'number' ? body.clicks : 5;
  const userMessage = sanitizeShort(body.userMessage, '', 220);
  const habitsContext = formatHabitsContext(body.sessionHabits);
  const avoidContext = formatAvoidLinesContext(body.avoidLines);
  const provider = body.aiProvider ?? 'auto';
  const persona = pickRandom(ROAST_PERSONAS);

  const systemInstruction =
    `You are "${persona.name}" inside Vexation, a hilarious satirical time-pass web app. ` +
    `${persona.style} ` +
    'Keep roasts PG-13, playful, sharp, and genuinely funny — tease them on clicking speed, IQ estimate, Instagram Reels habits, sleep schedule, or nickname without hate speech or real harm. ' +
    'Reply in 1-2 punchy sentences max without repeating clichés. ' +
    getLanguageInstruction(language) +
    avoidContext;

  const prompt = userMessage
    ? `User ("${callName}", gender: ${gender}, IQ: ${iq}, wasted clicks: ${clicks}) angrily replied: "${userMessage}".${habitsContext} Roast their comeback hilariously using "${callName}".`
    : `Roast "${callName}" (gender: ${gender}, IQ: ${iq}, clicks: ${clicks}, chaos: ${body.chaosLevel ?? 'mild'}).${habitsContext} Give a completely fresh comedy burn.`;

  const result = await generateTextWithProvider(req, provider, systemInstruction, prompt);
  if ('error' in result) {
    res.status(result.status).json({ error: result.error });
    return;
  }
  res.status(200).json({
    roast: result.text,
    modelUsed: result.modelUsed,
    personaUsed: persona.name,
  });
}

export async function handleAiFlirtRequest(req: ApiRequestLike, res: ApiResponseLike): Promise<void> {
  if (req.method && req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  const body = (req.body ?? {}) as AiProfilePayload;
  const callName = sanitizeShort(body.callName ?? body.name, 'Cutie');
  const gender = body.gender ?? 'other';
  const toneMode = gender === 'girl' ? (body.toneMode ?? 'flirt') : 'roast';
  const language = body.language ?? 'mixed';
  const provider = body.aiProvider ?? 'auto';
  const avoidContext = formatAvoidLinesContext(body.avoidLines);

  if (gender !== 'girl' || toneMode !== 'flirt') {
    const persona = pickRandom(ROAST_PERSONAS);
    const systemInstruction =
      `You are "${persona.name}" (Roast Mode Bot). Flirting is strictly OFF. ` +
      `${persona.style} Give a short, funny 1-2 sentence roast DM instead. ` +
      getLanguageInstruction(language) +
      avoidContext;

    const result = await generateTextWithProvider(
      req,
      provider,
      systemInstruction,
      `Write one fresh playful roast DM for "${callName}" (gender: ${gender}) with zero flirting.`
    );
    if ('error' in result) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.status(200).json({
      text: result.text,
      eligible: false,
      modelUsed: result.modelUsed,
      personaUsed: persona.name,
    });
    return;
  }

  const persona = pickRandom(FLIRT_PERSONAS);
  const systemInstruction =
    `You are "${persona.name}", a friendly comedy admirer inside Vexation. ` +
    `${persona.style} ` +
    'Write 1-2 sweet, playful, comfortable compliments using her name/nickname—keep it wholesome, funny, respectful, and never overly intense or awkward. ' +
    getLanguageInstruction(language) +
    avoidContext;

  const result = await generateTextWithProvider(
    req,
    provider,
    systemInstruction,
    `Write one fresh, lighthearted, comfortable compliment for "${callName}" that makes her smile.`
  );
  if ('error' in result) {
    res.status(result.status).json({ error: result.error });
    return;
  }
  res.status(200).json({
    text: result.text,
    eligible: true,
    modelUsed: result.modelUsed,
    personaUsed: persona.name,
  });
}

export async function handleAiPopupRequest(req: ApiRequestLike, res: ApiResponseLike): Promise<void> {
  if (req.method && req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  const body = (req.body ?? {}) as AiProfilePayload;
  const callName = sanitizeShort(body.callName ?? body.name, 'Genius');
  const gender = body.gender ?? 'other';
  const language = body.language ?? 'mixed';
  const habitsContext = formatHabitsContext(body.sessionHabits);
  const avoidContext = formatAvoidLinesContext(body.avoidLines);
  const provider = body.aiProvider ?? 'auto';
  const gemini = getGeminiClient(req);
  const openRouterKey = getOpenRouterApiKey(req);
  const persona = pickRandom(POPUP_PERSONAS);

  const systemInstruction =
    `You are "${persona.name}", designing funny interactive comedy popup cards for Vexation. ` +
    `${persona.style} ` +
    'Return ONLY a valid JSON object with exact keys: "title" (3-5 words), "question" (1-2 sentences using their name), "subtext" (short cheeky subtitle), "category" (one of "serious", "personal", "reels", "quiz"), and "options" (array of 2 or 3 objects, each with "label" max 5 words and "roast" 1-2 sentences teasing them for picking it). ' +
    getLanguageInstruction(language) +
    avoidContext;

  const prompt = `Create 1 completely original interactive popup tailored for "${callName}" (gender: ${gender}).${habitsContext} Output raw JSON only with no markdown fences.`;

  const tryOpenRouterPopup = async () => {
    const orResult = await callOpenRouterFromCatalog(req, systemInstruction, prompt, true);
    const parsed = extractJsonObject(orResult.text) as Record<string, unknown>;
    return { popup: parsed, modelUsed: orResult.modelUsed, personaUsed: persona.name };
  };

  const tryGeminiPopup = async () => {
    if (!gemini) throw new Error('Gemini not configured');
    const chosenModel = Math.random() < 0.65 ? 'gemini-helium' : 'gemini-4-hydrogen';
    const interaction = await gemini.interactions.create({
      model: chosenModel,
      input: prompt,
      system_instruction: systemInstruction,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            question: { type: 'string' },
            subtext: { type: 'string' },
            category: { type: 'string' },
            options: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  label: { type: 'string' },
                  roast: { type: 'string' },
                },
                required: ['label', 'roast'],
              },
            },
          },
          required: ['title', 'question', 'subtext', 'options'],
        },
      },
    });
    const raw = interaction.output_text?.trim();
    if (!raw) throw new Error('Empty AI popup JSON received.');
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return { popup: parsed, modelUsed: chosenModel, personaUsed: persona.name };
  };

  if (!gemini && !openRouterKey) {
    res.status(503).json({
      error: 'Configure GEMINI_API_KEY or OPENROUTER_API_KEY in environment variables or Settings.',
    });
    return;
  }

  try {
    let outcome: { popup: Record<string, unknown>; modelUsed: string; personaUsed: string };
    if (provider === 'openrouter') {
      if (!openRouterKey) {
        res.status(503).json({ error: 'OPENROUTER_API_KEY is not configured in environment variables.' });
        return;
      }
      outcome = await tryOpenRouterPopup();
    } else if (provider === 'gemini') {
      if (!gemini) {
        res.status(503).json({ error: 'GEMINI_API_KEY is not configured in environment variables.' });
        return;
      }
      outcome = await tryGeminiPopup();
    } else if (gemini && openRouterKey) {
      try {
        outcome = Math.random() < 0.55 ? await tryOpenRouterPopup() : await tryGeminiPopup();
      } catch {
        outcome = Math.random() < 0.5 ? await tryGeminiPopup() : await tryOpenRouterPopup();
      }
    } else if (openRouterKey) {
      outcome = await tryOpenRouterPopup();
    } else {
      outcome = await tryGeminiPopup();
    }

    const rawOptions = Array.isArray(outcome.popup.options) ? outcome.popup.options : [];
    if (!outcome.popup.question || rawOptions.length < 2) {
      throw new Error('AI popup JSON was missing required question or options.');
    }

    res.status(200).json(outcome);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'AI popup generation failed.';
    res.status(502).json({ error: message });
  }
}
