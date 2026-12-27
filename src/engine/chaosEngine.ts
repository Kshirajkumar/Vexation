import {
  AUTOCORRECT_REPLACEMENTS_BANK,
  EMBARRASSING_NICKNAMES_BANK,
  GENDER_POPUP_BLUEPRINTS_BANK,
  GENDER_ROAST_EXTRAS_BANK,
  GIRLS_ONLY_ACTIVE_FLIRTS_BANK,
  GIRLS_ONLY_AWAY_FLIRTS_BANK,
  MIRROR_BOY_VARIANTS,
  MIRROR_GIRL_FLIRT_VARIANTS,
  NON_GIRL_ROAST_DMS_BANK,
  NON_GIRL_TAB_TITLES_BANK,
  PANIC_TEMPLATES_BANK,
  POPUP_BLUEPRINTS_BANK,
  PopupBlueprint,
  ROAST_POOL_BANK,
  TAB_FLIRT_TITLES_BANK,
  TIMEPASS_GIRL_FLIRT_REVEALS,
  TIMEPASS_ROAST_REVEALS,
} from './dialogueBank';

export type GamePhase = 'title' | 'playing' | 'gameover';
export type ChaosLevel = 'mild' | 'unhinged' | 'impossible' | 'nuclear';
export type FlirtLanguage = 'mixed' | 'english' | 'telugu' | 'hindi';
export type FlirtLangTag = 'english' | 'telugu' | 'hindi';
export type UserGender = 'girl' | 'boy' | 'other';
export type ToneMode = 'flirt' | 'roast';
export type CallNameMode = 'mix' | 'name' | 'nickname';
export type AiProviderMode = 'auto' | 'gemini' | 'openrouter';

export const DEFAULT_TIMEPASS_FIRST_SECONDS = 10;
export const DEFAULT_TIMEPASS_SECOND_SECONDS = 5;

export interface UserProfile {
  name: string;
  nicknames: string[];
  appEmbarrassingNickname: string;
  noNeedNickname: boolean;
  preferNameMode: CallNameMode;
  preferredLanguage: FlirtLanguage;
  gender: UserGender;
  toneMode: ToneMode;
}

export const EMBARRASSING_NICKNAMES: string[] = EMBARRASSING_NICKNAMES_BANK;

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
}

export const ACHIEVEMENT_DEFS: AchievementDef[] = [
  { id: 'first-roast', title: 'Officially Roasted', description: 'Got insulted on your very first click.' },
  { id: 'popup-survivor', title: 'Popup Hoarder', description: 'Survived 10+ popups in one session.' },
  { id: 'trapped', title: 'Fell For It', description: 'Clicked Instant Fix or Close All Popups.' },
  { id: 'argued-ai', title: 'Argued With AI', description: 'Tried talking back to Gemini Roast AI.' },
  { id: 'nuclear-mode', title: 'Nuclear Victim', description: 'Activated Nuclear ragebait mode.' },
  { id: 'endless-hero', title: 'Cannot Stop Playing', description: 'Entered Endless Chaos mode.' },
];

export interface Position {
  x: number;
  y: number;
}

export interface PopupOption {
  id: string;
  label: string;
  roast: string;
  spawnCount: number;
  iqDelta: number;
  patienceDelta: number;
}

export interface ChaosPopup {
  id: string;
  title: string;
  language: FlirtLangTag;
  category: 'quiz' | 'confirm' | 'captcha' | 'cookie' | 'system' | 'serious' | 'personal' | 'reels';
  question: string;
  subtext: string;
  x: number;
  y: number;
  closeMultiplier: number; // How many new popups spawn when user tries to close it
  evasiveClose: boolean;
  options: PopupOption[];
  modelUsed?: string;
  personaUsed?: string;
}

export interface FlirtMessage {
  id: string;
  sender: string;
  language: FlirtLangTag;
  text: string;
  calledAs: string;
  context: 'active' | 'away';
  timestamp: string;
  reaction?: string;
  modelUsed?: string;
  personaUsed?: string;
}

export interface VerificationStage {
  step: number;
  prompt: string;
  targetLabel: string;
  trapLabel: string;
}

export const MAX_ACTIVE_POPUPS = 10;

export const VERIFICATION_STAGES: VerificationStage[] = [
  {
    step: 1,
    prompt: 'Step 1 of 5: Prove you possess basic motor skills by clicking the primary button.',
    targetLabel: 'I Am Smart',
    trapLabel: 'I Forgot My Name',
  },
  {
    step: 2,
    prompt: 'Step 2 of 5: Catch the Verification Button before it loses respect for you.',
    targetLabel: 'Verify Genius',
    trapLabel: 'Boost Ego (+0 IQ)',
  },
  {
    step: 3,
    prompt: 'Step 3 of 5: Confirm you are not just mashing the mouse like a confused pigeon.',
    targetLabel: 'Confirm Dignity',
    trapLabel: 'Admit Defeat',
  },
  {
    step: 4,
    prompt: 'Step 4 of 5: Almost there! Click the button that definitely will not move.',
    targetLabel: 'Claim Respect',
    trapLabel: 'Spawn More Chaos',
  },
  {
    step: 5,
    prompt: 'Final Step: Click to receive your Totally Legitimate Genius Certificate.',
    targetLabel: 'Finish Trial',
    trapLabel: 'Restart My Pain',
  },
];

export interface LocalizedRoast {
  language: FlirtLangTag;
  text: string;
}

export const ROAST_POOL: LocalizedRoast[] = ROAST_POOL_BANK;
export const INTELLIGENCE_INSULTS: string[] = ROAST_POOL.map((r) => r.text);

export interface FlirtTemplate {
  sender: string;
  language: FlirtLangTag;
  text: string;
}

export const GIRLS_ONLY_ACTIVE_FLIRTS: FlirtTemplate[] = GIRLS_ONLY_ACTIVE_FLIRTS_BANK;
export const GIRLS_ONLY_AWAY_FLIRTS: FlirtTemplate[] = GIRLS_ONLY_AWAY_FLIRTS_BANK;
export const NON_GIRL_ROAST_DMS: FlirtTemplate[] = NON_GIRL_ROAST_DMS_BANK;
export const TAB_FLIRT_TITLES: string[] = TAB_FLIRT_TITLES_BANK;
export const NON_GIRL_TAB_TITLES: string[] = NON_GIRL_TAB_TITLES_BANK;

export const FLIRT_AWKWARD_REACTIONS: Record<'cringe' | 'block' | 'accept', string[]> = {
  cringe: [
    'Haha fair enough! Tone dialed back to polite friend mode 😊',
    'Noted! Switching to friendly low-key vibes only ✨',
    'Sare {name}, konchem extra ayyinda? Sorry, friendly ga ne unta! ✨',
    'Okay {name}, chill comedy mode on — no cheesy lines! 😄',
    'Theek hai boss, thoda zyada filmy ho gaya — ab chill mode! 😊',
    'Samajh gaya {name} ji, ab ekdum friendly aur light mazaak chalega! ✨',
  ],
  block: [
    'Blocked?! Alright, switching straight to pure comedy roasts then 😂',
    'Message received! Sending zero cheesy lines, only good laughs now 😄',
    'Block chesava? Parledu, friendly vibes always active! ✨',
    'Sare {name}, block chesav kaani time-pass matram continue avtundi! 😂',
    'Block button daba diya? Koi baat nahi, ab sirf comedy mazaak! ✨',
    'Thik hai {name}, blocked list mein naam gaya — ab sirf light fun chalega! 😂',
  ],
  accept: [
    'Glad you smiled! Good vibes all day ✨',
    'Awesome energy! Hope the rest of your day is just as bright 😊',
    'Nuvvu navvav ante chaalu, day set aipoindi! 😊',
    'Super smile {name}! Ippudu relax ga ee silly buttons catch cheyyi ✨',
    'Smile mil gayi, bas aur kya chahiye! 🎉✨',
    'Mast vibe hai {name} ji — khush raho aur game enjoy karo! 😊',
  ],
};

interface DeckState {
  remainingIndices: number[];
  lastIndex: number | null;
}

const dialogueDecks = new Map<string, DeckState>();

export function resetDialogueDecks(): void {
  dialogueDecks.clear();
}

export function pickFromNoRepeatDeck<T>(
  deckKey: string,
  items: T[],
  rng: () => number = Math.random
): T {
  if (items.length === 0) {
    throw new Error(`Cannot pick from empty dialogue deck: ${deckKey}`);
  }
  if (items.length === 1) {
    return items[0];
  }

  let state = dialogueDecks.get(deckKey);
  if (
    !state ||
    state.remainingIndices.length === 0 ||
    state.remainingIndices.some((idx) => idx >= items.length)
  ) {
    const freshIndices = Array.from({ length: items.length }, (_, i) => i);
    for (let i = freshIndices.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [freshIndices[i], freshIndices[j]] = [freshIndices[j], freshIndices[i]];
    }
    const prevLast = state?.lastIndex ?? null;
    if (
      prevLast !== null &&
      freshIndices.length > 1 &&
      freshIndices[freshIndices.length - 1] === prevLast
    ) {
      [freshIndices[0], freshIndices[freshIndices.length - 1]] = [
        freshIndices[freshIndices.length - 1],
        freshIndices[0],
      ];
    }
    state = {
      remainingIndices: freshIndices,
      lastIndex: prevLast,
    };
    dialogueDecks.set(deckKey, state);
  }

  const nextIdx = state.remainingIndices.pop()!;
  state.lastIndex = nextIdx;
  return items[nextIdx];
}

export function pickRandomItem<T>(items: T[], rng: () => number = Math.random): T {
  const index = Math.min(items.length - 1, Math.floor(rng() * items.length));
  return items[index];
}

export function pickFlirtReaction(
  action: 'cringe' | 'block' | 'accept',
  profile: UserProfile,
  rng: () => number = Math.random
): string {
  const pool = FLIRT_AWKWARD_REACTIONS[action];
  const chosen = pickFromNoRepeatDeck(`flirt-reaction:${action}`, pool, rng);
  return chosen.replace(/\{name\}/g, pickCallName(profile, rng));
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function computeNextButtonPosition(
  arenaWidth: number,
  arenaHeight: number,
  buttonWidth: number,
  buttonHeight: number,
  current: Position,
  rng: () => number = Math.random
): Position {
  const pad = 16;
  const maxX = Math.max(pad, arenaWidth - buttonWidth - pad);
  const maxY = Math.max(pad, arenaHeight - buttonHeight - pad);

  if (maxX <= pad && maxY <= pad) {
    return { x: pad, y: pad };
  }

  let best: Position = {
    x: Math.round(pad + rng() * (maxX - pad)),
    y: Math.round(pad + rng() * (maxY - pad)),
  };

  for (let i = 0; i < 6; i++) {
    const candidate = {
      x: Math.round(pad + rng() * (maxX - pad)),
      y: Math.round(pad + rng() * (maxY - pad)),
    };
    const dist = Math.hypot(candidate.x - current.x, candidate.y - current.y);
    if (dist > Math.min(140, (maxX + maxY) * 0.25)) {
      return candidate;
    }
    best = candidate;
  }

  return best;
}

export function createPopup(
  idSeed: number,
  viewportWidth: number,
  viewportHeight: number,
  profile?: UserProfile,
  rng: () => number = Math.random
): ChaosPopup {
  const lang = profile?.preferredLanguage ?? 'mixed';
  const genderRaw = profile ? GENDER_POPUP_BLUEPRINTS_BANK[profile.gender] : [];
  const genderPool =
    lang === 'mixed' ? genderRaw : genderRaw.filter((b) => b.language === lang);
  const generalPool =
    lang === 'mixed'
      ? POPUP_BLUEPRINTS_BANK
      : POPUP_BLUEPRINTS_BANK.filter((b) => b.language === lang);

  const validGenderPool = genderPool.length > 0 ? genderPool : [];
  const validGeneralPool =
    generalPool.length > 0 ? generalPool : POPUP_BLUEPRINTS_BANK;

  const useGenderQuestion = validGenderPool.length > 0 && rng() < 0.3;
  const blueprint: PopupBlueprint = useGenderQuestion
    ? pickFromNoRepeatDeck(
        `popup-gender:${profile?.gender ?? 'other'}:${lang}`,
        validGenderPool,
        rng
      )
    : pickFromNoRepeatDeck(`popup-general:${lang}`, validGeneralPool, rng);

  const callName = profile ? pickCallName(profile, rng) : 'Genius';
  const popupWidth = Math.min(340, Math.max(260, viewportWidth - 32));
  const popupHeight = 250;
  const minX = 16;
  const minY = 72;
  const maxX = Math.max(minX, viewportWidth - popupWidth - 16);
  const maxY = Math.max(minY, viewportHeight - popupHeight - 24);

  const x = Math.round(minX + rng() * (maxX - minX));
  const y = Math.round(minY + rng() * (maxY - minY));

  return {
    id: `popup-${idSeed}-${Math.floor(rng() * 10000)}`,
    title: blueprint.title.replace(/\{name\}/g, callName),
    language: blueprint.language,
    category: blueprint.category,
    question: blueprint.question.replace(/\{name\}/g, callName),
    subtext: blueprint.subtext.replace(/\{name\}/g, callName),
    x,
    y,
    closeMultiplier: blueprint.closeMultiplier,
    evasiveClose: blueprint.evasiveClose,
    options: blueprint.options.map((opt) => ({
      ...opt,
      roast: opt.roast.replace(/\{name\}/g, callName),
    })),
  };
}

export function getFlirtLanguageLabel(lang: FlirtLangTag): string {
  switch (lang) {
    case 'english':
      return 'English';
    case 'telugu':
      return 'Telugu · English';
    case 'hindi':
      return 'Hindi · English';
  }
}

export function parseNicknames(raw: string): string[] {
  const parts = raw
    .split(/[,;/|\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  return Array.from(new Set(parts));
}

export function pickEmbarrassingNickname(rng: () => number = Math.random): string {
  return pickFromNoRepeatDeck('nickname-embarrassing', EMBARRASSING_NICKNAMES, rng);
}

export function pickCallName(profile: UserProfile, rng: () => number = Math.random): string {
  const cleanName = profile.name.trim() || 'Genius';
  const cleanOriginal = profile.nicknames.map((n) => n.trim()).filter((n) => n.length > 0);
  const embarrassing = profile.appEmbarrassingNickname.trim() || 'Chotu Pampers';

  if (profile.noNeedNickname || cleanOriginal.length === 0) {
    if (profile.preferNameMode === 'name') {
      return rng() < 0.35 ? embarrassing : cleanName;
    }
    return embarrassing;
  }

  if (profile.preferNameMode === 'name') {
    return rng() < 0.2 ? embarrassing : cleanName;
  }

  if (profile.preferNameMode === 'nickname') {
    return rng() < 0.3 ? embarrassing : pickRandomItem(cleanOriginal, rng);
  }

  const roll = rng();
  if (roll < 0.25) return embarrassing;
  if (roll < 0.45) return cleanName;
  return pickRandomItem(cleanOriginal, rng);
}

export function isFlirtEligible(gender: UserGender, toneMode: ToneMode = 'flirt'): boolean {
  return gender === 'girl' && toneMode === 'flirt';
}

export function createPersonalizedRoast(
  profile: UserProfile,
  customRoast?: string,
  rng: () => number = Math.random
): string {
  const callName = pickCallName(profile, rng);
  if (customRoast) {
    return `${callName}: ${customRoast}`;
  }
  const combined = [...ROAST_POOL_BANK, ...GENDER_ROAST_EXTRAS_BANK[profile.gender]];
  const filtered =
    profile.preferredLanguage === 'mixed'
      ? combined
      : combined.filter((item) => item.language === profile.preferredLanguage);
  const pool = filtered.length > 0 ? filtered : combined;
  const chosen = pickFromNoRepeatDeck(
    `roast:${profile.gender}:${profile.preferredLanguage}`,
    pool,
    rng
  );
  const base = chosen.text.replace(/\{name\}/g, callName);
  if (base.includes(callName)) return base;
  return rng() < 0.7 ? `${callName} — ${base}` : base;
}

export function getBeautyMirrorCompliment(
  profile: UserProfile,
  rng: () => number = Math.random
): { headline: string; subline: string } {
  const callName = pickCallName(profile, rng);
  const lang = profile.preferredLanguage;
  if (isFlirtEligible(profile.gender, profile.toneMode)) {
    const filtered =
      lang === 'mixed'
        ? MIRROR_GIRL_FLIRT_VARIANTS
        : MIRROR_GIRL_FLIRT_VARIANTS.filter((v) => v.language === lang);
    const chosen = pickFromNoRepeatDeck(
      `mirror:girl-flirt:${lang}`,
      filtered.length > 0 ? filtered : MIRROR_GIRL_FLIRT_VARIANTS,
      rng
    );
    return {
      headline: chosen.headline
        .replace(/\{name_upper\}/g, callName.toUpperCase())
        .replace(/\{name\}/g, callName),
      subline: chosen.subline.replace(/\{name\}/g, callName),
    };
  }
  if (profile.gender === 'girl') {
    const girlRoastMirrors = [
      {
        headline: `ROAST MIRROR UNLOCKED: ${callName.toUpperCase()} 😎`,
        subline: `Looking good ${callName}, too bad Roast Mode is ON so you still have to outsmart our dodging buttons!`,
      },
      {
        headline: `NO-FLIRT ZONE: ${callName.toUpperCase()} 🔥`,
        subline: `Camera works fine ${callName}! Now prove your finger speed works too and catch the red button!`,
      },
    ];
    return pickFromNoRepeatDeck('mirror:girl-roast', girlRoastMirrors, rng);
  }
  if (profile.gender === 'boy') {
    const filtered =
      lang === 'mixed'
        ? MIRROR_BOY_VARIANTS
        : MIRROR_BOY_VARIANTS.filter((v) => v.language === lang);
    const chosen = pickFromNoRepeatDeck(
      `mirror:boy:${lang}`,
      filtered.length > 0 ? filtered : MIRROR_BOY_VARIANTS,
      rng
    );
    return {
      headline: chosen.headline
        .replace(/\{name_upper\}/g, callName.toUpperCase())
        .replace(/\{name\}/g, callName),
      subline: chosen.subline.replace(/\{name\}/g, callName),
    };
  }
  const otherMirrors = [
    {
      headline: `BEHOLD THE LEGEND: ${callName.toUpperCase()}!! ✨`,
      subline: `${callName}, absolute 10/10 universe-level icon spotted on camera! Now get back to clicking those dodging buttons.`,
    },
    {
      headline: `STAR SPOTTED: ${callName.toUpperCase()} 😎`,
      subline: `Looking sharp ${callName}! Back to the arena before the buttons escape again.`,
    },
  ];
  return pickFromNoRepeatDeck('mirror:other', otherMirrors, rng);
}

export function getBeautyNoRejection(
  profile: UserProfile,
  rng: () => number = Math.random
): {
  english: string;
  hindi: string;
  telugu: string;
} {
  const callName = pickCallName(profile, rng);
  if (profile.gender === 'girl') {
    const variants = [
      {
        english: `Oh really, ${callName}?! Rejecting a free universe-level compliment? Back to the popups you go!`,
        hindi: `Chal nikal drama queen ${callName}! Free ki tareef hazam nahi hui toh ja ke popups jhel ab!`,
        telugu: `Dengay ${callName} overacting! Poni le ani oka super compliment iddam ani anukunte no cheppava? Back to pain page!`,
      },
      {
        english: `Denied a free confidence boost, ${callName}? Bold move! Enjoy 2 extra popups instead!`,
        hindi: `Arre ${callName} ji, free compliment ko mana kar diya? Ab seedha pain page pe wapas jao!`,
        telugu: `Abbo ${callName} madam, free compliment vaddu annava?! Sare back to dodging buttons!`,
      },
    ];
    return pickFromNoRepeatDeck('mirror-reject:girl', variants, rng);
  }
  const variants = [
    {
      english: `Get lost then, ${callName}! Rejecting the universe's greatest compliment? Straight back to the pain page for you!`,
      hindi: `Chal nikal saale ${callName}! Free mein tareef karne wale the, ab ja ke button dhoond!`,
      telugu: `Dengay howle ga ${callName}! Nu saavu poni ani neeku girlfriend ledu ani oka compliment istamu ani anukunte dengay!`,
    },
    {
      english: `Turned down a free hype moment, ${callName}? Straight back to the torture chamber!`,
      hindi: `Chal nikal ${callName} gadhe! Free hero moment thukraya ab ja ke trap buttons daba!`,
      telugu: `Dengay ra ${callName}! Oka compliment ivvabothe no cheppava? Malli pain page lo padu!`,
    },
  ];
  return pickFromNoRepeatDeck('mirror-reject:non-girl', variants, rng);
}

export function getTimePassRevealMessage(
  profile: UserProfile,
  rng: () => number = Math.random
): {
  headline: string;
  message: string;
} {
  const callName = pickCallName(profile, rng);
  const lang = profile.preferredLanguage;
  const flirtEligible = isFlirtEligible(profile.gender, profile.toneMode);
  const source = flirtEligible ? TIMEPASS_GIRL_FLIRT_REVEALS : TIMEPASS_ROAST_REVEALS;
  const filtered =
    lang === 'mixed' ? source : source.filter((item) => item.language === lang);
  const chosen = pickFromNoRepeatDeck(
    `timepass:${flirtEligible ? 'flirt' : 'roast'}:${lang}`,
    filtered.length > 0 ? filtered : source,
    rng
  );
  return {
    headline: chosen.headline.replace(/\{name\}/g, callName),
    message: chosen.message.replace(/\{name\}/g, callName),
  };
}

export function computeButtonJitter(
  level: ChaosLevel,
  rng: () => number = Math.random
): Position {
  const range =
    level === 'nuclear' ? 38 : level === 'impossible' ? 24 : level === 'unhinged' ? 12 : 0;
  if (range === 0) return { x: 0, y: 0 };
  return {
    x: Math.round((rng() * 2 - 1) * range),
    y: Math.round((rng() * 2 - 1) * (range * 0.45)),
  };
}

export function getTabAlertTitle(
  profile: UserProfile,
  index: number,
  rng: () => number = Math.random
): string {
  const callName = pickCallName(profile, rng);
  const pool = isFlirtEligible(profile.gender, profile.toneMode)
    ? TAB_FLIRT_TITLES
    : NON_GIRL_TAB_TITLES;
  const template = pool[index % pool.length];
  return template.replace(/\{name\}/g, callName);
}

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Ananya',
  nicknames: ['Bujji', 'Sweety'],
  appEmbarrassingNickname: 'Dosa Chor',
  noNeedNickname: false,
  preferNameMode: 'mix',
  preferredLanguage: 'mixed',
  gender: 'girl',
  toneMode: 'flirt',
};

export function createFlirtMessage(
  idSeed: number,
  context: 'active' | 'away',
  languageFilter: FlirtLanguage = 'mixed',
  profile: UserProfile = DEFAULT_PROFILE,
  rng: () => number = Math.random
): FlirtMessage {
  const callName = pickCallName(profile, rng);
  const eligible = isFlirtEligible(profile.gender, profile.toneMode);

  const basePool = !eligible
    ? NON_GIRL_ROAST_DMS_BANK
    : context === 'away'
      ? GIRLS_ONLY_AWAY_FLIRTS_BANK
      : GIRLS_ONLY_ACTIVE_FLIRTS_BANK;

  const filteredPool =
    languageFilter === 'mixed'
      ? basePool
      : basePool.filter((item) => item.language === languageFilter);
  const pool = filteredPool.length > 0 ? filteredPool : basePool;
  const chosen = pickFromNoRepeatDeck(
    `dm:${eligible ? `flirt-${context}` : 'roast'}:${languageFilter}`,
    pool,
    rng
  );
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');

  return {
    id: `flirt-${idSeed}-${Math.floor(rng() * 10000)}`,
    sender: chosen.sender,
    language: chosen.language,
    calledAs: callName,
    text: chosen.text.replace(/\{name\}/g, callName),
    context,
    timestamp: `${hh}:${mm}`,
  };
}

export function getCloseAttemptRoast(
  popupTitle: string,
  multiplier: number,
  profile: UserProfile,
  rng: () => number = Math.random
): string {
  const lang = profile.preferredLanguage;
  const templates: LocalizedRoast[] = [
    { language: 'english', text: `Tried to close "{title}"? Cute. Closing one popup legally spawns {count} more.` },
    { language: 'english', text: `Nice try escaping "{title}"! The X button actually works for our popup breeding department (+{count}).` },
    { language: 'english', text: `Dismissing "{title}" without answering? That costs +{count} fresh popups!` },
    { language: 'english', text: `You really thought the X on "{title}" meant peace? Enjoy {count} shiny replacements.` },
    { language: 'telugu', text: `"{title}" close cheddam anukunnava? Dengay! Inkoka {count} popups queue lo pettam!` },
    { language: 'telugu', text: `"{title}" nundi escape avdam anukunnava? Kadu le — +{count} bonus popups teesko!` },
    { language: 'telugu', text: `Answer ivvakunda "{title}" X nokkava? Fine, {count} kotha popups free gift!` },
    { language: 'hindi', text: `"{title}" band karne chala tha? Chal nikal! Ab {count} naye popups aur jhel!` },
    { language: 'hindi', text: `Bina jawab diye "{title}" close kar diya? Le +{count} extra popups isi baat pe!` },
    { language: 'hindi', text: `"{title}" ka X button dabane se shanti nahi milegi — {count} naye popups welcome!` },
  ];
  const filtered =
    lang === 'mixed' ? templates : templates.filter((item) => item.language === lang);
  const chosen = pickFromNoRepeatDeck(
    `close-roast:${lang}`,
    filtered.length > 0 ? filtered : templates,
    rng
  );
  return chosen.text
    .replace(/\{title\}/g, popupTitle)
    .replace(/\{count\}/g, String(multiplier));
}

export function getDecoyCloseRoast(
  popupTitle: string,
  profile: UserProfile,
  rng: () => number = Math.random
): string {
  const lang = profile.preferredLanguage;
  const templates: LocalizedRoast[] = [
    { language: 'english', text: `Bamboozled! That was a decoy X button on "{title}" — enjoy +2 fresh popups!` },
    { language: 'english', text: `Fell for the fake X on "{title}"! The real close button is laughing from across the card.` },
    { language: 'english', text: `Classic trap! Clicking the decoy close on "{title}" just summoned 2 backup popups.` },
    { language: 'telugu', text: `HAHA! Fake X button click chesava "{title}" lo?! Inkoka 2 popups free gift!` },
    { language: 'telugu', text: `Dorikipoyav! Adi nakli X button "{title}" lo — +2 popups add ayyayi!` },
    { language: 'telugu', text: `Malli decoy X nokkava? Konchem kallu terichi chudu "{title}" lo!` },
    { language: 'hindi', text: `HAHA! Nakli X button daba diya "{title}" mein?! Le 2 naye popups aur pakad!` },
    { language: 'hindi', text: `Phans gaya jaal mein! "{title}" ka fake X dabane ka inaam: +2 popups!` },
    { language: 'hindi', text: `Asli aur nakli X mein farq nahi dikha "{title}" mein? Le 2 aur popups!` },
  ];
  const filtered =
    lang === 'mixed' ? templates : templates.filter((item) => item.language === lang);
  const chosen = pickFromNoRepeatDeck(
    `decoy-roast:${lang}`,
    filtered.length > 0 ? filtered : templates,
    rng
  );
  return chosen.text.replace(/\{title\}/g, popupTitle);
}

export function getDodgeIntervalMs(level: ChaosLevel): number {
  switch (level) {
    case 'mild':
      return 3100;
    case 'unhinged':
      return 2150;
    case 'impossible':
      return 1350;
    case 'nuclear':
      return 850;
  }
}

export function getSoundIntervalMs(level: ChaosLevel): number {
  switch (level) {
    case 'mild':
      return 12500;
    case 'unhinged':
      return 8500;
    case 'impossible':
      return 5200;
    case 'nuclear':
      return 3400;
  }
}

export function getAutoPopupIntervalMs(level: ChaosLevel): number {
  switch (level) {
    case 'mild':
      return 10000;
    case 'unhinged':
      return 7500;
    case 'impossible':
      return 5500;
    case 'nuclear':
      return 4000;
  }
}

export function normalizePopupCategory(raw?: string): ChaosPopup['category'] {
  switch (raw) {
    case 'quiz':
    case 'confirm':
    case 'captcha':
    case 'cookie':
    case 'system':
    case 'serious':
    case 'personal':
    case 'reels':
      return raw;
    default:
      return 'quiz';
  }
}

export function getVerdictSummary(
  iq: number,
  clicks: number,
  popupsSurvived: number,
  completedAllSteps = false
): {
  headline: string;
  subline: string;
} {
  const popupWord = popupsSurvived === 1 ? 'popup' : 'popups';
  const clickWord = clicks === 1 ? 'click' : 'clicks';

  if (completedAllSteps) {
    return {
      headline: 'Suspiciously Competent (Probable Cheater)',
      subline: `You survived ${popupsSurvived} ${popupWord} in ${clicks} ${clickWord}. We demand a rematch.`,
    };
  }
  if (iq >= 90 && clicks >= 5) {
    return {
      headline: 'Certified Button Chaser',
      subline: `Estimated IQ dropped to ${iq} while wrestling ${popupsSurvived} ${popupWord}.`,
    };
  }
  return {
    headline: 'Official Rage-Quit Hall of Fame',
    subline: `${clicks} frantic ${clickWord}, ${popupsSurvived} ${popupWord}, and an IQ score of ${iq}. Outstanding chaos.`,
  };
}

export interface SessionHabitEntry {
  id: string;
  category: ChaosPopup['category'];
  question: string;
  answerLabel: string;
  language: FlirtLangTag;
}

export function buildSessionDossier(habits: SessionHabitEntry[], maxItems = 4): string[] {
  return habits
    .slice(0, maxItems)
    .map((h) => `[${h.category}] Q: "${h.question}" -> User answered: "${h.answerLabel}"`);
}

export function createHabitAwareRoast(
  profile: UserProfile,
  habits: SessionHabitEntry[],
  rng: () => number = Math.random
): string | null {
  if (habits.length === 0) return null;
  const latest = habits[Math.floor(rng() * Math.min(habits.length, 4))] ?? habits[0];
  const callName = pickCallName(profile, rng);
  const lang =
    profile.preferredLanguage === 'mixed' ? latest.language : profile.preferredLanguage;

  if (lang === 'telugu') {
    const variants = [
      `${callName}, nuvve "${latest.answerLabel}" ani oppukunnav kadha — malli nannu blame cheyyaku!`,
      `Screenshot teesam ${callName}: nuvve "${latest.answerLabel}" ani select chesav ani oppukunnav!`,
      `${callName} babu, "${latest.answerLabel}" ani oppukunnav ga — ippudu burra vaadi click cheyyi!`,
    ];
    return pickFromNoRepeatDeck('habit-roast:telugu', variants, rng);
  }
  if (lang === 'hindi') {
    const variants = [
      `${callName}, khud "${latest.answerLabel}" select kiya aur ab gussa ho raha hai?!`,
      `Receipts hain hamare paas ${callName} — tumne khud "${latest.answerLabel}" maana tha!`,
      `${callName}, "${latest.answerLabel}" bol ke ab bhole mat bano, button pakdo jaldi!`,
    ];
    return pickFromNoRepeatDeck('habit-roast:hindi', variants, rng);
  }
  const variants = [
    `${callName}, remember when you literally admitted "${latest.answerLabel}"? We kept the receipts.`,
    `Never forget ${callName}: you voluntarily confessed "${latest.answerLabel}" two minutes ago.`,
    `Still laughing at ${callName} admitting "${latest.answerLabel}"—zero regrets, maximum chaos.`,
  ];
  return pickFromNoRepeatDeck('habit-roast:english', variants, rng);
}

export function sabotageComebackText(
  rawText: string,
  language: FlirtLanguage,
  rng: () => number = Math.random
): { sabotagedText: string; wasSabotaged: boolean } {
  const trimmed = rawText.trim();
  if (trimmed.length < 8) {
    return { sabotagedText: rawText, wasSabotaged: false };
  }
  const tag: FlirtLangTag =
    language === 'mixed'
      ? (['english', 'telugu', 'hindi'] as FlirtLangTag[])[Math.floor(rng() * 3)]
      : language;
  const pool = AUTOCORRECT_REPLACEMENTS_BANK[tag];
  return {
    sabotagedText: pickFromNoRepeatDeck(`autocorrect:${tag}`, pool, rng),
    wasSabotaged: true,
  };
}

export function computeButtonShrinkScale(clicks: number, level: ChaosLevel): number {
  const floor = level === 'nuclear' ? 0.58 : level === 'impossible' ? 0.66 : level === 'unhinged' ? 0.76 : 0.88;
  const step = level === 'nuclear' ? 0.045 : level === 'impossible' ? 0.032 : 0.02;
  return Math.max(floor, Number((1 - clicks * step).toFixed(2)));
}

export interface PanicChallenge {
  id: string;
  language: FlirtLangTag;
  headline: string;
  instruction: string;
  durationSeconds: number;
  buttons: Array<{
    id: string;
    label: string;
    isSafe: boolean;
  }>;
}

export function createPanicChallenge(
  idSeed: number,
  profile: UserProfile,
  rng: () => number = Math.random
): PanicChallenge {
  const filtered =
    profile.preferredLanguage === 'mixed'
      ? PANIC_TEMPLATES_BANK
      : PANIC_TEMPLATES_BANK.filter((t) => t.language === profile.preferredLanguage);
  const pool = filtered.length > 0 ? filtered : PANIC_TEMPLATES_BANK;
  const chosen = pickFromNoRepeatDeck(`panic:${profile.preferredLanguage}`, pool, rng);
  const allButtons = [
    { id: 'safe', label: chosen.safeLabel, isSafe: true },
    ...chosen.trapLabels.map((label, idx) => ({
      id: `trap-${idx}`,
      label,
      isSafe: false,
    })),
  ];
  for (let i = allButtons.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [allButtons[i], allButtons[j]] = [allButtons[j], allButtons[i]];
  }
  return {
    id: `panic-${idSeed}`,
    language: chosen.language,
    headline: chosen.headline,
    instruction: chosen.instruction,
    durationSeconds: 6,
    buttons: allButtons,
  };
}

export interface PrankLinkConfig {
  name: string;
  nicknames: string[];
  noNeedNickname: boolean;
  gender: UserGender;
  language: FlirtLanguage;
  toneMode?: ToneMode;
}

export function resolveShareBaseUrl(
  savedCustomUrl?: string | null,
  envUrl?: string | null,
  runtimeOrigin?: string
): string {
  const candidates = [savedCustomUrl, envUrl, runtimeOrigin, 'http://localhost:3000'];
  for (const candidate of candidates) {
    if (!candidate) continue;
    const trimmed = candidate.trim().replace(/\/+$/, '');
    if (/^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(trimmed)) {
      return trimmed;
    }
  }
  return 'http://localhost:3000';
}

export function buildPrankUrl(origin: string, config: PrankLinkConfig): string {
  const params = new URLSearchParams();
  params.set('prank', '1');
  params.set('name', config.name.trim() || 'Bestie');
  if (config.noNeedNickname || config.nicknames.length === 0) {
    params.set('skipNick', '1');
  } else {
    params.set('nick', config.nicknames.join(', '));
  }
  params.set('gender', config.gender);
  params.set('lang', config.language);
  const effectiveTone: ToneMode =
    config.gender === 'girl' && config.toneMode === 'flirt' ? 'flirt' : 'roast';
  params.set('tone', effectiveTone);
  const cleanOrigin = resolveShareBaseUrl(origin);
  return `${cleanOrigin}/?${params.toString()}`;
}

export function parsePrankSearchParams(
  search: string,
  rng: () => number = Math.random
): { profile: UserProfile; isPrankLaunch: boolean } | null {
  const params = new URLSearchParams(search);
  if (params.get('prank') !== '1') return null;

  const rawName = params.get('name')?.trim();
  if (!rawName) return null;

  const skipNick = params.get('skipNick') === '1';
  const nicknames = skipNick ? [] : parseNicknames(params.get('nick') ?? '');
  const genderParam = params.get('gender');
  const gender: UserGender =
    genderParam === 'girl' || genderParam === 'boy' || genderParam === 'other'
      ? genderParam
      : 'boy';
  const langParam = params.get('lang');
  const preferredLanguage: FlirtLanguage =
    langParam === 'english' || langParam === 'telugu' || langParam === 'hindi' || langParam === 'mixed'
      ? langParam
      : 'mixed';
  const toneParam = params.get('tone');
  const toneMode: ToneMode =
    gender === 'girl' ? (toneParam === 'roast' ? 'roast' : 'flirt') : 'roast';

  return {
    isPrankLaunch: true,
    profile: {
      name: rawName.slice(0, 40),
      nicknames,
      appEmbarrassingNickname: pickEmbarrassingNickname(rng),
      noNeedNickname: skipNick || nicknames.length === 0,
      preferNameMode: 'mix',
      preferredLanguage,
      gender,
      toneMode,
    },
  };
}

const API_KEY_SALT = 'vexation_enc_salt_v1';

export function encryptApiKey(plainKey: string): string {
  if (!plainKey.trim()) return '';
  try {
    const salted = plainKey
      .split('')
      .map((c, i) =>
        String.fromCharCode(c.charCodeAt(0) ^ API_KEY_SALT.charCodeAt(i % API_KEY_SALT.length))
      )
      .join('');
    return btoa(salted);
  } catch {
    return plainKey;
  }
}

export function decryptApiKey(encryptedKey: string): string {
  if (!encryptedKey.trim()) return '';
  try {
    const decoded = atob(encryptedKey);
    return decoded
      .split('')
      .map((c, i) =>
        String.fromCharCode(c.charCodeAt(0) ^ API_KEY_SALT.charCodeAt(i % API_KEY_SALT.length))
      )
      .join('');
  } catch {
    return encryptedKey;
  }
}
