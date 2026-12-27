import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACHIEVEMENT_DEFS,
  buildPrankUrl,
  buildSessionDossier,
  clamp,
  computeButtonJitter,
  computeButtonShrinkScale,
  computeNextButtonPosition,
  createFlirtMessage,
  createHabitAwareRoast,
  createPanicChallenge,
  createPersonalizedRoast,
  createPopup,
  DEFAULT_TIMEPASS_FIRST_SECONDS,
  DEFAULT_TIMEPASS_SECOND_SECONDS,
  EMBARRASSING_NICKNAMES,
  getBeautyMirrorCompliment,
  getBeautyNoRejection,
  getDodgeIntervalMs,
  getFlirtLanguageLabel,
  getSoundIntervalMs,
  getTabAlertTitle,
  getTimePassRevealMessage,
  getVerdictSummary,
  GIRLS_ONLY_ACTIVE_FLIRTS,
  GIRLS_ONLY_AWAY_FLIRTS,
  INTELLIGENCE_INSULTS,
  isFlirtEligible,
  MAX_ACTIVE_POPUPS,
  NON_GIRL_ROAST_DMS,
  parseNicknames,
  parsePrankSearchParams,
  pickCallName,
  pickEmbarrassingNickname,
  pickFromNoRepeatDeck,
  resetDialogueDecks,
  ROAST_POOL,
  sabotageComebackText,
  SessionHabitEntry,
  UserProfile,
  VERIFICATION_STAGES,
} from './chaosEngine';
import {
  PANIC_TEMPLATES_BANK,
  POPUP_BLUEPRINTS_BANK,
} from './dialogueBank';

const GIRL_PROFILE: UserProfile = {
  name: 'Priya',
  nicknames: ['Pinky', 'Bujji'],
  appEmbarrassingNickname: 'Dosa Chor',
  noNeedNickname: false,
  preferNameMode: 'mix',
  preferredLanguage: 'mixed',
  gender: 'girl',
  toneMode: 'flirt',
};

const BOY_PROFILE: UserProfile = {
  name: 'Rahul',
  nicknames: ['Chintu', 'Raju'],
  appEmbarrassingNickname: 'Chotu Pampers',
  noNeedNickname: false,
  preferNameMode: 'mix',
  preferredLanguage: 'mixed',
  gender: 'boy',
  toneMode: 'roast',
};

const NO_NICKNAME_PROFILE: UserProfile = {
  name: 'Kavya',
  nicknames: [],
  appEmbarrassingNickname: 'Wifi Chor',
  noNeedNickname: true,
  preferNameMode: 'mix',
  preferredLanguage: 'mixed',
  gender: 'girl',
  toneMode: 'flirt',
};

test('clamp keeps values strictly within min and max bounds', () => {
  assert.equal(clamp(120, 0, 100), 100);
  assert.equal(clamp(-15, 0, 100), 0);
  assert.equal(clamp(42, 0, 100), 42);
});

test('computeNextButtonPosition stays inside arena boundaries and moves away', () => {
  const pos = computeNextButtonPosition(600, 400, 160, 48, { x: 20, y: 20 }, () => 0.85);
  assert.ok(pos.x >= 16 && pos.x <= 600 - 160 - 16);
  assert.ok(pos.y >= 16 && pos.y <= 400 - 48 - 16);
  assert.notDeepEqual(pos, { x: 20, y: 20 });
});

test('computeNextButtonPosition gracefully handles tiny mobile viewports', () => {
  const pos = computeNextButtonPosition(180, 70, 160, 48, { x: 16, y: 16 }, () => 0.5);
  assert.equal(pos.x, 16);
  assert.equal(pos.y, 16);
  const tightPos = computeNextButtonPosition(180, 90, 160, 48, { x: 16, y: 16 }, () => 0.5);
  assert.equal(tightPos.x, 16);
  assert.ok(tightPos.y >= 16 && tightPos.y <= 90 - 48 - 16);
});

test('createPopup spawns bounded popup with valid options, gender questions, and strict language filtering', () => {
  const popup = createPopup(1, 1440, 900, GIRL_PROFILE, () => 0.2);
  assert.ok(popup.id.startsWith('popup-1-'));
  assert.ok(popup.x >= 16 && popup.x <= 1440);
  assert.ok(popup.y >= 72 && popup.y <= 900);
  assert.ok(popup.options.length >= 2);
  assert.ok(popup.question.length > 10);

  const teluguPopup = createPopup(2, 390, 844, { ...GIRL_PROFILE, preferredLanguage: 'telugu' }, () => 0.2);
  assert.equal(teluguPopup.language, 'telugu');

  const hindiPopup = createPopup(3, 390, 844, { ...BOY_PROFILE, preferredLanguage: 'hindi' }, () => 0.2);
  assert.equal(hindiPopup.language, 'hindi');
});

test('parseNicknames and pickCallName handle real names, original nicknames, and embarrassing kept nickname', () => {
  assert.deepEqual(parseNicknames('Pinky, Bujji / Pinky; Cutie'), ['Pinky', 'Bujji', 'Cutie']);

  // Mix mode: <0.25 embarrassing, 0.25..0.45 real name, >=0.45 original nicknames
  assert.equal(pickCallName(GIRL_PROFILE, () => 0.1), 'Dosa Chor');
  assert.equal(pickCallName(GIRL_PROFILE, () => 0.35), 'Priya');
  assert.equal(pickCallName(GIRL_PROFILE, () => 0.48), 'Pinky');
  assert.equal(pickCallName(GIRL_PROFILE, () => 0.6), 'Bujji');

  // Name mode mostly uses real name, occasionally sneaks embarrassing nickname
  assert.equal(pickCallName({ ...GIRL_PROFILE, preferNameMode: 'name' }, () => 0.5), 'Priya');
  assert.equal(pickCallName({ ...GIRL_PROFILE, preferNameMode: 'name' }, () => 0.05), 'Dosa Chor');

  // Nickname mode uses original nicknames and still sneaks embarrassing nickname
  assert.equal(pickCallName({ ...GIRL_PROFILE, preferNameMode: 'nickname' }, () => 0.1), 'Dosa Chor');
  assert.equal(pickCallName({ ...GIRL_PROFILE, preferNameMode: 'nickname' }, () => 0.4), 'Pinky');
  assert.equal(pickCallName({ ...GIRL_PROFILE, preferNameMode: 'nickname' }, () => 0.6), 'Bujji');
});

test('noNeedNickname always uses appEmbarrassingNickname until user provides original nicknames', () => {
  assert.equal(pickCallName(NO_NICKNAME_PROFILE, () => 0.1), 'Wifi Chor');
  assert.equal(pickCallName(NO_NICKNAME_PROFILE, () => 0.5), 'Wifi Chor');
  assert.equal(pickCallName(NO_NICKNAME_PROFILE, () => 0.95), 'Wifi Chor');
  assert.ok(EMBARRASSING_NICKNAMES.includes(pickEmbarrassingNickname(() => 0.4)));
});

test('createFlirtMessage personalizes girls-only flirts across English, Telugu, and Hindi', () => {
  const activeEn = createFlirtMessage(1, 'active', 'english', GIRL_PROFILE, () => 0.3);
  const activeTe = createFlirtMessage(2, 'active', 'telugu', GIRL_PROFILE, () => 0.48);
  const activeHi = createFlirtMessage(3, 'active', 'hindi', GIRL_PROFILE, () => 0.9);
  const awayTe = createFlirtMessage(4, 'away', 'telugu', GIRL_PROFILE, () => 0.5);

  assert.equal(isFlirtEligible('girl', 'flirt'), true);
  assert.equal(isFlirtEligible('girl', 'roast'), false);
  assert.equal(isFlirtEligible('boy', 'flirt'), false);
  assert.equal(isFlirtEligible('other', 'flirt'), false);
  assert.equal(activeEn.language, 'english');
  assert.equal(activeTe.language, 'telugu');
  assert.equal(activeHi.language, 'hindi');
  assert.equal(awayTe.language, 'telugu');
  assert.ok(activeEn.text.includes('Priya'));
  assert.ok(activeTe.text.includes('Pinky'));
  assert.ok(activeHi.text.includes('Bujji'));
  assert.equal(getFlirtLanguageLabel('telugu'), 'Telugu · English');
  assert.equal(getFlirtLanguageLabel('hindi'), 'Hindi · English');
  assert.ok(GIRLS_ONLY_ACTIVE_FLIRTS.length >= 12);
  assert.ok(GIRLS_ONLY_AWAY_FLIRTS.length >= 6);
});

test('non-girl profiles never receive romantic flirts and instead receive personalized roasts in selected language', () => {
  const msg = createFlirtMessage(10, 'active', 'english', BOY_PROFILE, () => 0.5);
  assert.ok(msg.text.includes('Raju'));
  assert.ok(NON_GIRL_ROAST_DMS.some((t) => msg.sender === t.sender));
  const title = getTabAlertTitle(BOY_PROFILE, 0, () => 0.5);
  assert.ok(title.includes('Raju'));
  const roast = createPersonalizedRoast(BOY_PROFILE, undefined, () => 0.5);
  assert.ok(roast.includes('Raju'));

  const teluguRoast = createPersonalizedRoast({ ...BOY_PROFILE, preferredLanguage: 'telugu' }, undefined, () => 0.5);
  assert.ok(teluguRoast.includes('Raju'));
});

test('beauty mirror yes/no and time-pass prank messages personalize by gender and language', () => {
  const girlYes = getBeautyMirrorCompliment({ ...GIRL_PROFILE, preferredLanguage: 'english' }, () => 0.5);
  const boyYes = getBeautyMirrorCompliment({ ...BOY_PROFILE, preferredLanguage: 'english' }, () => 0.5);
  assert.ok(girlYes.subline.toLowerCase().includes('most beautiful'));
  assert.ok(boyYes.subline.toLowerCase().includes('most handsome'));

  const boyNo = getBeautyNoRejection(BOY_PROFILE, () => 0.5);
  assert.ok(boyNo.hindi.toLowerCase().includes('chal nikal'));
  assert.ok(boyNo.telugu.toLowerCase().includes('dengay'));

  const reveal = getTimePassRevealMessage(GIRL_PROFILE, () => 0.5);
  assert.ok(reveal.headline.toLowerCase().includes('time-pass'));
  assert.equal(DEFAULT_TIMEPASS_FIRST_SECONDS, 10);
  assert.equal(DEFAULT_TIMEPASS_SECOND_SECONDS, 5);
});

test('chaos level intervals and jitter scale monotonically from mild through nuclear', () => {
  assert.ok(getDodgeIntervalMs('mild') > getDodgeIntervalMs('unhinged'));
  assert.ok(getDodgeIntervalMs('unhinged') > getDodgeIntervalMs('impossible'));
  assert.ok(getDodgeIntervalMs('impossible') > getDodgeIntervalMs('nuclear'));
  assert.ok(getSoundIntervalMs('mild') > getSoundIntervalMs('unhinged'));
  assert.ok(getSoundIntervalMs('unhinged') > getSoundIntervalMs('impossible'));
  assert.ok(getSoundIntervalMs('impossible') > getSoundIntervalMs('nuclear'));
  assert.deepEqual(computeButtonJitter('mild'), { x: 0, y: 0 });
  const nuclearJitter = computeButtonJitter('nuclear', () => 1);
  assert.ok(nuclearJitter.x > 0 && nuclearJitter.y > 0);
});

test('pools, achievements, and constants satisfy minimum content variety', () => {
  assert.ok(INTELLIGENCE_INSULTS.length >= 15);
  assert.ok(ACHIEVEMENT_DEFS.length >= 5);
  assert.equal(VERIFICATION_STAGES.length, 5);
  assert.equal(MAX_ACTIVE_POPUPS, 10);
  const rageVerdict = getVerdictSummary(72, 25, 14, false);
  assert.ok(rageVerdict.headline.includes('Rage-Quit'));
  const singularVerdict = getVerdictSummary(111, 1, 1, false);
  assert.ok(singularVerdict.subline.includes('1 frantic click, 1 popup'));
  const winVerdict = getVerdictSummary(110, 8, 5, true);
  assert.ok(winVerdict.headline.includes('Suspiciously Competent'));
});

test('session habit tracking creates dossier and habit-aware roasts in selected language', () => {
  const habits: SessionHabitEntry[] = [
    {
      id: 'h1',
      category: 'reels',
      question: 'How many Reels today?',
      answerLabel: '80+ Reels Daily',
      language: 'english',
    },
  ];
  const dossier = buildSessionDossier(habits);
  assert.equal(dossier.length, 1);
  assert.ok(dossier[0].includes('80+ Reels Daily'));

  const teRoast = createHabitAwareRoast(
    { ...BOY_PROFILE, preferredLanguage: 'telugu' },
    habits,
    () => 0.4
  );
  assert.ok(teRoast !== null && teRoast.includes('80+ Reels Daily') && teRoast.includes('oppukunnav'));
});

test('sabotageComebackText turns long angry comebacks into apologies and respects short text', () => {
  const shortRes = sabotageComebackText('hi', 'english', () => 0.5);
  assert.equal(shortRes.wasSabotaged, false);
  assert.equal(shortRes.sabotagedText, 'hi');

  const longRes = sabotageComebackText('You stupid app stop roasting me right now', 'hindi', () => 0.5);
  assert.equal(longRes.wasSabotaged, true);
  assert.notEqual(longRes.sabotagedText, 'You stupid app stop roasting me right now');
});

test('computeButtonShrinkScale shrinks down monotonically and createPanicChallenge produces 1 safe + 3 traps', () => {
  assert.ok(computeButtonShrinkScale(0, 'nuclear') > computeButtonShrinkScale(6, 'nuclear'));
  assert.ok(computeButtonShrinkScale(50, 'nuclear') >= 0.58);

  const panic = createPanicChallenge(1, { ...BOY_PROFILE, preferredLanguage: 'hindi' }, () => 0.3);
  assert.equal(panic.language, 'hindi');
  assert.equal(panic.buttons.length, 4);
  assert.equal(panic.buttons.filter((b) => b.isSafe).length, 1);
});

test('buildPrankUrl and parsePrankSearchParams round-trip friend profile preloads and toneMode', () => {
  const url = buildPrankUrl('https://vexation.app/', {
    name: 'Karthik',
    nicknames: ['Bujji', 'Hero'],
    noNeedNickname: false,
    gender: 'boy',
    language: 'telugu',
    toneMode: 'flirt',
  });
  const query = url.slice(url.indexOf('?'));
  const parsed = parsePrankSearchParams(query, () => 0.5);
  assert.ok(parsed !== null);
  assert.equal(parsed.isPrankLaunch, true);
  assert.equal(parsed.profile.name, 'Karthik');
  assert.deepEqual(parsed.profile.nicknames, ['Bujji', 'Hero']);
  assert.equal(parsed.profile.gender, 'boy');
  assert.equal(parsed.profile.preferredLanguage, 'telugu');
  assert.equal(parsed.profile.toneMode, 'roast');

  const girlRoastUrl = buildPrankUrl('https://vexation.app/', {
    name: 'Ananya',
    nicknames: ['Pinky'],
    noNeedNickname: false,
    gender: 'girl',
    language: 'english',
    toneMode: 'roast',
  });
  const parsedGirlRoast = parsePrankSearchParams(girlRoastUrl.slice(girlRoastUrl.indexOf('?')), () => 0.5);
  assert.ok(parsedGirlRoast !== null);
  assert.equal(parsedGirlRoast.profile.toneMode, 'roast');
});

test('pickFromNoRepeatDeck exhausts entire pool before repeating and prevents back-to-back boundary repeats', () => {
  resetDialogueDecks();
  const sample = ['a', 'b', 'c', 'd', 'e'];
  const firstCycle: string[] = [];
  for (let i = 0; i < sample.length; i++) {
    firstCycle.push(pickFromNoRepeatDeck('test-deck', sample));
  }
  assert.equal(new Set(firstCycle).size, sample.length);

  const firstOfSecondCycle = pickFromNoRepeatDeck('test-deck', sample);
  assert.notEqual(firstOfSecondCycle, firstCycle[firstCycle.length - 1]);
});

test('massive dialogue and popup pools avoid consecutive/intra-cycle repeats across languages', () => {
  resetDialogueDecks();
  assert.ok(ROAST_POOL.length >= 60);
  assert.ok(POPUP_BLUEPRINTS_BANK.length >= 45);
  assert.ok(GIRLS_ONLY_ACTIVE_FLIRTS.length >= 30);
  assert.ok(NON_GIRL_ROAST_DMS.length >= 24);
  assert.ok(EMBARRASSING_NICKNAMES.length >= 25);
  assert.ok(PANIC_TEMPLATES_BANK.length >= 12);

  // 15 consecutive Telugu roasts without any duplicate text
  const teProfile: UserProfile = { ...BOY_PROFILE, preferredLanguage: 'telugu', preferNameMode: 'name' };
  const teRoasts = Array.from({ length: 15 }, () => createPersonalizedRoast(teProfile));
  assert.equal(new Set(teRoasts).size, 15);

  // 12 consecutive Hindi popups (general-only rng > 0.3) without duplicate questions
  const hiProfile: UserProfile = { ...BOY_PROFILE, preferredLanguage: 'hindi', preferNameMode: 'name' };
  const hiQuestions = Array.from(
    { length: 12 },
    (_, idx) => createPopup(idx, 1200, 800, hiProfile, () => 0.55).question
  );
  assert.equal(new Set(hiQuestions).size, 12);

  // 10 consecutive English chill flirts without duplicate messages
  const enGirl: UserProfile = { ...GIRL_PROFILE, preferredLanguage: 'english', preferNameMode: 'name' };
  const enFlirts = Array.from(
    { length: 10 },
    (_, idx) => createFlirtMessage(idx, 'active', 'english', enGirl).text
  );
  assert.equal(new Set(enFlirts).size, 10);
});

