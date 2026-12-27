import { useCallback, useEffect, useRef, useState } from 'react';
import {
  MessageSquareWarning,
  Sparkles,
  X,
  Move,
  Zap,
  Trophy,
  Camera,
  Gift,
  AlarmClock,
  BatteryWarning,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import {
  ACHIEVEMENT_DEFS,
  AiProviderMode,
  buildSessionDossier,
  ChaosLevel,
  ChaosPopup,
  clamp,
  computeButtonJitter,
  computeButtonShrinkScale,
  computeNextButtonPosition,
  createPanicChallenge,
  DEFAULT_PROFILE,
  FlirtLanguage,
  FlirtLangTag,
  FlirtMessage,
  GamePhase,
  getAutoPopupIntervalMs,
  getDodgeIntervalMs,
  getFlirtLanguageLabel,
  getSoundIntervalMs,
  getTabAlertTitle,
  isFlirtEligible,
  MAX_ACTIVE_POPUPS,
  normalizePopupCategory,
  PanicChallenge,
  parsePrankSearchParams,
  pickCallName,
  pickFlirtReaction,
  PopupOption,
  Position,
  SessionHabitEntry,
  UserProfile,
  VERIFICATION_STAGES,
} from './engine/chaosEngine';
import { soundEngine } from './engine/soundEngine';
import { TitleScreen } from './components/TitleScreen';
import { HudBar } from './components/HudBar';
import { FloatingPopupCard } from './components/FloatingPopupCard';
import { FlirtPanel } from './components/FlirtPanel';
import { AiHealthStatus, SettingsModal } from './components/SettingsModal';
import { AiArenaPanel } from './components/AiArenaPanel';
import { VerdictModal } from './components/VerdictModal';
import { FakeLoadingPrank } from './components/FakeLoadingPrank';
import { BeautyMirrorModal } from './components/BeautyMirrorModal';
import { PrankOverlayKind, PrankOverlayModal } from './components/PrankOverlayModal';
import { PanicChallengeModal } from './components/PanicChallengeModal';
import { FriendPrankModal } from './components/FriendPrankModal';

const ORIGINAL_TITLE = 'Vexation — Totally Legitimate Intelligence Verification';
const STATS_STORAGE_KEY = 'vexation_stats_v1';

interface PersistentStats {
  totalClicksAllTime: number;
  bestPopupsInRun: number;
  unlockedAchievements: string[];
}

function loadStats(): PersistentStats {
  if (typeof window === 'undefined') {
    return { totalClicksAllTime: 0, bestPopupsInRun: 0, unlockedAchievements: [] };
  }
  try {
    const raw = window.localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return { totalClicksAllTime: 0, bestPopupsInRun: 0, unlockedAchievements: [] };
    const parsed = JSON.parse(raw) as Partial<PersistentStats>;
    return {
      totalClicksAllTime: typeof parsed.totalClicksAllTime === 'number' ? parsed.totalClicksAllTime : 0,
      bestPopupsInRun: typeof parsed.bestPopupsInRun === 'number' ? parsed.bestPopupsInRun : 0,
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
    };
  } catch {
    return { totalClicksAllTime: 0, bestPopupsInRun: 0, unlockedAchievements: [] };
  }
}

function resolveInitialLaunch(): {
  phase: GamePhase;
  profile: UserProfile;
  submitted: boolean;
  isPrank: boolean;
} {
  if (typeof window === 'undefined') {
    return { phase: 'title', profile: DEFAULT_PROFILE, submitted: false, isPrank: false };
  }
  const prankParsed = parsePrankSearchParams(window.location.search);
  if (prankParsed) {
    return {
      phase: 'playing',
      profile: prankParsed.profile,
      submitted: true,
      isPrank: true,
    };
  }
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') {
    return { phase: 'playing', profile: DEFAULT_PROFILE, submitted: true, isPrank: false };
  }
  return { phase: 'title', profile: DEFAULT_PROFILE, submitted: false, isPrank: false };
}

function resolveLanguageTag(lang: FlirtLanguage): FlirtLangTag {
  return lang === 'mixed' ? 'english' : lang;
}

export default function App() {
  const [initialLaunch] = useState(() => resolveInitialLaunch());
  const [phase, setPhase] = useState<GamePhase>(initialLaunch.phase);

  const [userProfile, setUserProfile] = useState<UserProfile>(initialLaunch.profile);
  const [hasSubmittedProfile, setHasSubmittedProfile] = useState<boolean>(initialLaunch.submitted);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [prankBuilderOpen, setPrankBuilderOpen] = useState(false);
  const [aiProvider, setAiProvider] = useState<AiProviderMode>('auto');
  const [aiHealth, setAiHealth] = useState<AiHealthStatus | null>(null);

  const [showFakeLoadingPrank, setShowFakeLoadingPrank] = useState(false);
  const [showBeautyMirror, setShowBeautyMirror] = useState(false);
  const [activePrankOverlay, setActivePrankOverlay] = useState<PrankOverlayKind | null>(null);
  const [activePanicChallenge, setActivePanicChallenge] = useState<PanicChallenge | null>(null);

  const [chaosLevel, setChaosLevel] = useState<ChaosLevel>('mild');
  const [flirtLanguage, setFlirtLanguage] = useState<FlirtLanguage>(
    initialLaunch.profile.preferredLanguage
  );
  const [stageIndex, setStageIndex] = useState(0);
  const [endlessWave, setEndlessWave] = useState(0);
  const [patience, setPatience] = useState(100);
  const [iq, setIq] = useState(114);
  const [clicks, setClicks] = useState(0);
  const [totalPopupsSpawned, setTotalPopupsSpawned] = useState(0);
  const [completedAllSteps, setCompletedAllSteps] = useState(false);
  const [muted, setMuted] = useState(false);
  const [screenShakeKey, setScreenShakeKey] = useState(0);

  const [stats, setStats] = useState<PersistentStats>(() => loadStats());
  const [sessionHabits, setSessionHabits] = useState<SessionHabitEntry[]>([]);

  const [roastMessage, setRoastMessage] = useState<string>(
    'Summoning live AI roast engine... click the moving button while we judge your reflexes.'
  );
  const [roastMeta, setRoastMeta] = useState<{ model?: string; persona?: string } | null>(null);
  const [roastPulseKey, setRoastPulseKey] = useState(0);

  const [aiLoading, setAiLoading] = useState<'roast' | 'popup' | 'flirt' | null>(null);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [aiModelUsed, setAiModelUsed] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [autoAiPaused, setAutoAiPaused] = useState(false);
  const [nextPopupInSec, setNextPopupInSec] = useState<number>(
    Math.ceil(getAutoPopupIntervalMs('mild') / 1000)
  );

  const [popups, setPopups] = useState<ChaosPopup[]>([]);
  const [, setPopupOrder] = useState<string[]>([]);

  const [flirtMessages, setFlirtMessages] = useState<FlirtMessage[]>([]);
  const [unreadFlirts, setUnreadFlirts] = useState(0);
  const [activeFlirtToast, setActiveFlirtToast] = useState<FlirtMessage | null>(null);
  const [notificationPermission, setNotificationPermission] = useState<
    NotificationPermission | 'unsupported'
  >(() => {
    if (typeof window === 'undefined' || typeof Notification === 'undefined') {
      return 'unsupported';
    }
    return Notification.permission;
  });

  const [buttonPos, setButtonPos] = useState<Position>({ x: 32, y: 40 });
  const [trapPos, setTrapPos] = useState<Position>({ x: 32, y: 120 });
  const [bonusBaitPos, setBonusBaitPos] = useState<Position>({ x: 24, y: 184 });
  const [trollJitter, setTrollJitter] = useState<{
    spawn: Position;
    fix: Position;
    closeAll: Position;
  }>({
    spawn: { x: 0, y: 0 },
    fix: { x: 0, y: 0 },
    closeAll: { x: 0, y: 0 },
  });
  const [ghostPos, setGhostPos] = useState<Position | null>(null);
  const [arenaSize, setArenaSize] = useState<{ width: number; height: number }>({
    width: 640,
    height: 320,
  });
  const [viewport, setViewport] = useState<{ width: number; height: number }>({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  });
  const [buttonSwapped, setButtonSwapped] = useState(false);

  const arenaRef = useRef<HTMLDivElement | null>(null);
  const idSeedRef = useRef(1);
  const lastHoverDodgeRef = useRef(0);
  const titleIntervalRef = useRef<number | null>(null);
  const initialAiTriggeredRef = useRef(false);

  const popupInFlightRef = useRef(false);
  const roastInFlightRef = useRef(false);
  const flirtInFlightRef = useRef(false);
  const lastAutoRoastTriggerRef = useRef(0);

  const recentRoastsRef = useRef<string[]>([]);
  const recentQuestionsRef = useRef<string[]>([]);
  const recentDmsRef = useRef<string[]>([]);

  const nextSeed = () => {
    idSeedRef.current += 1;
    return idSeedRef.current;
  };

  useEffect(() => {
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.geminiConfigured === 'boolean') {
          setAiHealth({
            geminiConfigured: Boolean(data.geminiConfigured),
            openRouterConfigured: Boolean(data.openRouterConfigured),
            freeModels: Array.isArray(data.freeModels) ? data.freeModels : [],
          });
          if (!data.geminiConfigured && !data.openRouterConfigured) {
            setAutoAiPaused(true);
            setAiError(
              'Live AI keys are missing. Add OPENROUTER_API_KEY or GEMINI_API_KEY in Secrets or Vercel Environment Variables.'
            );
          }
        }
      })
      .catch(() => {
        // Ignore offline health check issues
      });
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage quota issues
    }
  }, [stats]);

  const unlockAchievement = useCallback((id: string) => {
    setStats((prev) => {
      if (prev.unlockedAchievements.includes(id)) return prev;
      return {
        ...prev,
        unlockedAchievements: [...prev.unlockedAchievements, id],
      };
    });
  }, []);

  useEffect(() => {
    document.body.dataset.state = phase;
  }, [phase]);

  useEffect(() => {
    const onResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const el = arenaRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setArenaSize({ width: rect.width, height: rect.height });
      }
    };
    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [phase]);

  const requestAiRoast = useCallback(
    async (opts?: {
      userMessage?: string;
      profileOverride?: UserProfile;
      languageOverride?: FlirtLanguage;
      manual?: boolean;
      updateArenaVerdict?: boolean;
    }) => {
      if (roastInFlightRef.current && !opts?.manual) return;
      roastInFlightRef.current = true;
      const targetProfile = opts?.profileOverride ?? userProfile;
      const targetLang = opts?.languageOverride ?? flirtLanguage;

      if (opts?.manual || opts?.updateArenaVerdict) {
        setAiLoading('roast');
        setAutoAiPaused(false);
      }
      if (opts?.userMessage) {
        unlockAchievement('argued-ai');
      }

      try {
        const res = await fetch('/api/ai/roast', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: targetProfile.name,
            callName: pickCallName(targetProfile),
            gender: targetProfile.gender,
            language: targetLang,
            chaosLevel,
            iq,
            clicks,
            userMessage: opts?.userMessage,
            sessionHabits: buildSessionDossier(sessionHabits),
            avoidLines: recentRoastsRef.current,
            aiProvider,
          }),
        });
        const data = (await res.json()) as {
          roast?: string;
          modelUsed?: string;
          personaUsed?: string;
          error?: string;
        };
        if (!res.ok || !data.roast) {
          if (res.status === 503) setAutoAiPaused(true);
          setAiError(data.error ?? `AI Roast failed (HTTP ${res.status}).`);
          return;
        }
        setAiError(null);
        setAutoAiPaused(false);
        recentRoastsRef.current = [data.roast, ...recentRoastsRef.current].slice(0, 10);
        setRoastMessage(data.roast);
        setRoastMeta({ model: data.modelUsed, persona: data.personaUsed });
        setRoastPulseKey((k) => k + 1);
        setAiModelUsed(data.modelUsed ?? null);
        if (opts?.manual || opts?.updateArenaVerdict || opts?.userMessage) {
          setAiResponse(data.roast);
          soundEngine.play('bonk');
        }
      } catch {
        setAiError('Unable to reach live AI Roast endpoint.');
      } finally {
        roastInFlightRef.current = false;
        if (opts?.manual || opts?.updateArenaVerdict) {
          setAiLoading((curr) => (curr === 'roast' ? null : curr));
        }
      }
    },
    [aiProvider, chaosLevel, clicks, flirtLanguage, iq, sessionHabits, unlockAchievement, userProfile]
  );

  const requestAiPopup = useCallback(
    async (opts?: {
      profileOverride?: UserProfile;
      languageOverride?: FlirtLanguage;
      manual?: boolean;
    }) => {
      if (popupInFlightRef.current) return;
      popupInFlightRef.current = true;
      const targetProfile = opts?.profileOverride ?? userProfile;
      const targetLang = opts?.languageOverride ?? flirtLanguage;

      if (opts?.manual) {
        setAiLoading('popup');
        setAutoAiPaused(false);
      }

      try {
        const res = await fetch('/api/ai/popup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: targetProfile.name,
            callName: pickCallName(targetProfile),
            gender: targetProfile.gender,
            language: targetLang,
            sessionHabits: buildSessionDossier(sessionHabits),
            avoidLines: recentQuestionsRef.current,
            aiProvider,
          }),
        });
        const data = (await res.json()) as {
          popup?: {
            title?: string;
            question?: string;
            subtext?: string;
            category?: string;
            options?: Array<{ label: string; roast: string }>;
          };
          modelUsed?: string;
          personaUsed?: string;
          error?: string;
        };

        if (!res.ok || !data.popup?.question || !Array.isArray(data.popup.options)) {
          if (res.status === 503) setAutoAiPaused(true);
          setAiError(data.error ?? `AI Popup failed (HTTP ${res.status}).`);
          return;
        }

        setAiError(null);
        setAutoAiPaused(false);
        recentQuestionsRef.current = [data.popup.question, ...recentQuestionsRef.current].slice(0, 10);

        const aiPopup: ChaosPopup = {
          id: `ai-popup-${nextSeed()}`,
          title: data.popup.title || 'Live AI Interrogation',
          language: resolveLanguageTag(targetLang),
          category: normalizePopupCategory(data.popup.category),
          question: data.popup.question,
          subtext: data.popup.subtext || 'Choose carefully — AI is logging your excuses.',
          x: Math.round(24 + Math.random() * Math.max(40, viewport.width - 380)),
          y: Math.round(80 + Math.random() * Math.max(40, viewport.height - 340)),
          closeMultiplier: 2,
          evasiveClose: true,
          modelUsed: data.modelUsed,
          personaUsed: data.personaUsed,
          options: data.popup.options.slice(0, 3).map((opt, idx) => ({
            id: `ai-opt-${idx}`,
            label: opt.label || `Option ${idx + 1}`,
            roast: opt.roast || 'Bold click. Still wrong though.',
            spawnCount: idx === 0 && Math.random() < 0.35 ? 1 : 0,
            iqDelta: -4 - idx,
            patienceDelta: -6,
          })),
        };

        soundEngine.play('horn');
        setPopups((prev) => [...prev.slice(-(MAX_ACTIVE_POPUPS - 1)), aiPopup]);
        setPopupOrder((prev) => [...prev, aiPopup.id]);
        setTotalPopupsSpawned((t) => {
          const nextTotal = t + 1;
          if (nextTotal >= 10) unlockAchievement('popup-survivor');
          setStats((s) => (nextTotal > s.bestPopupsInRun ? { ...s, bestPopupsInRun: nextTotal } : s));
          return nextTotal;
        });
        setAiModelUsed(data.modelUsed ?? null);
        if (opts?.manual) {
          setAiResponse(`Spawned AI Popup: "${aiPopup.title}"`);
        }
      } catch {
        setAiError('Unable to reach live AI Popup endpoint.');
      } finally {
        popupInFlightRef.current = false;
        if (opts?.manual) {
          setAiLoading((curr) => (curr === 'popup' ? null : curr));
        }
      }
    },
    [
      aiProvider,
      flirtLanguage,
      sessionHabits,
      unlockAchievement,
      userProfile,
      viewport.height,
      viewport.width,
    ]
  );

  const requestAiFlirt = useCallback(
    async (
      context: 'active' | 'away',
      opts?: {
        profileOverride?: UserProfile;
        languageOverride?: FlirtLanguage;
        manual?: boolean;
      }
    ) => {
      if (flirtInFlightRef.current && !opts?.manual) return;
      flirtInFlightRef.current = true;
      const targetProfile = opts?.profileOverride ?? userProfile;
      const targetLang = opts?.languageOverride ?? flirtLanguage;
      const callName = pickCallName(targetProfile);

      if (opts?.manual) {
        setAiLoading('flirt');
        setAutoAiPaused(false);
      }

      try {
        const res = await fetch('/api/ai/flirt', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: targetProfile.name,
            callName,
            gender: targetProfile.gender,
            toneMode: targetProfile.toneMode,
            language: targetLang,
            avoidLines: recentDmsRef.current,
            aiProvider,
          }),
        });
        const data = (await res.json()) as {
          text?: string;
          eligible?: boolean;
          modelUsed?: string;
          personaUsed?: string;
          error?: string;
        };
        if (!res.ok || !data.text) {
          if (res.status === 503) setAutoAiPaused(true);
          setAiError(data.error ?? `AI Inbox failed (HTTP ${res.status}).`);
          return;
        }
        setAiError(null);
        setAutoAiPaused(false);
        recentDmsRef.current = [data.text, ...recentDmsRef.current].slice(0, 10);

        soundEngine.play(data.eligible ? 'kiss' : 'bonk');
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const aiMsg: FlirtMessage = {
          id: `ai-dm-${nextSeed()}`,
          sender:
            data.personaUsed?.replace(/\s+/g, '_') ||
            (data.eligible ? 'AI_Hype_Friend' : 'AI_Roast_Bot'),
          language: resolveLanguageTag(targetLang),
          calledAs: callName,
          text: data.text,
          context,
          timestamp: `${hh}:${mm}`,
          modelUsed: data.modelUsed,
          personaUsed: data.personaUsed,
        };
        setFlirtMessages((prev) => [aiMsg, ...prev].slice(0, 20));
        setUnreadFlirts((u) => u + 1);
        setActiveFlirtToast(aiMsg);
        setAiModelUsed(data.modelUsed ?? null);
        if (opts?.manual) {
          setAiResponse(data.text);
        }

        if (
          context === 'away' &&
          typeof Notification !== 'undefined' &&
          Notification.permission === 'granted'
        ) {
          try {
            new Notification(
              isFlirtEligible(targetProfile.gender, targetProfile.toneMode)
                ? `@${aiMsg.sender} (${getFlirtLanguageLabel(aiMsg.language)})`
                : `@${aiMsg.sender} (Roast Alert)`,
              { body: aiMsg.text }
            );
          } catch {
            // Ignore notification errors in restricted contexts
          }
        }
      } catch {
        setAiError('Unable to reach live AI Inbox endpoint.');
      } finally {
        flirtInFlightRef.current = false;
        if (opts?.manual) {
          setAiLoading((curr) => (curr === 'flirt' ? null : curr));
        }
      }
    },
    [aiProvider, flirtLanguage, userProfile]
  );

  const resetAndStart = useCallback(
    (submittedProfile?: UserProfile) => {
      const activeProfile = submittedProfile ?? userProfile;
      const activeLang = activeProfile.preferredLanguage ?? flirtLanguage;
      setUserProfile(activeProfile);
      setFlirtLanguage(activeLang);
      setHasSubmittedProfile(true);
      soundEngine.unlock();
      soundEngine.play('boing');
      setPhase('playing');
      setStageIndex(0);
      setEndlessWave(0);
      setPatience(100);
      setIq(114);
      setClicks(0);
      setTotalPopupsSpawned(0);
      setCompletedAllSteps(false);
      setPopups([]);
      setPopupOrder([]);
      setFlirtMessages([]);
      setUnreadFlirts(0);
      setActiveFlirtToast(null);
      setSessionHabits([]);
      setButtonSwapped(false);
      setShowFakeLoadingPrank(false);
      setShowBeautyMirror(false);
      setActivePrankOverlay(null);
      setActivePanicChallenge(null);
      setAiError(null);
      setAutoAiPaused(false);
      recentRoastsRef.current = [];
      recentQuestionsRef.current = [];
      recentDmsRef.current = [];
      setNextPopupInSec(Math.ceil(getAutoPopupIntervalMs(chaosLevel) / 1000));

      const callName = pickCallName(activeProfile);
      setRoastMessage(`Summoning live AI roast & popups for ${callName}...`);
      setRoastMeta(null);
      setRoastPulseKey((k) => k + 1);

      setButtonPos({ x: 24, y: 36 });
      setTrapPos({ x: 24, y: 112 });
      setBonusBaitPos({ x: 24, y: 184 });
      setTrollJitter({
        spawn: { x: 0, y: 0 },
        fix: { x: 0, y: 0 },
        closeAll: { x: 0, y: 0 },
      });
      setGhostPos(null);
      document.title = ORIGINAL_TITLE;

      initialAiTriggeredRef.current = true;
      void requestAiRoast({ profileOverride: activeProfile, languageOverride: activeLang });
      void requestAiFlirt('active', {
        profileOverride: activeProfile,
        languageOverride: activeLang,
      });
      void requestAiPopup({ profileOverride: activeProfile, languageOverride: activeLang });
    },
    [chaosLevel, flirtLanguage, requestAiFlirt, requestAiPopup, requestAiRoast, userProfile]
  );

  // Trigger live AI immediately if page booted straight into playing (prank URL or ?autostart=1)
  useEffect(() => {
    if (phase === 'playing' && !initialAiTriggeredRef.current) {
      initialAiTriggeredRef.current = true;
      void requestAiRoast();
      void requestAiFlirt('active');
      void requestAiPopup();
    }
  }, [phase, requestAiFlirt, requestAiPopup, requestAiRoast]);

  const applyScorePenalty = useCallback(
    (statusMessage?: string, iqDelta = -3, patienceDelta = -7, requestLiveRoastAfter = false) => {
      if (statusMessage) {
        setRoastMessage(statusMessage);
        setRoastPulseKey((k) => k + 1);
      }
      setClicks((c) => c + 1);
      setStats((s) => ({ ...s, totalClicksAllTime: s.totalClicksAllTime + 1 }));
      unlockAchievement('first-roast');
      setIq((val) => clamp(val + iqDelta, 35, 145));
      setPatience((val) => {
        const next = clamp(val + patienceDelta, 0, 100);
        if (next <= 0) {
          setPhase('gameover');
        }
        return next;
      });

      if (requestLiveRoastAfter && !autoAiPaused) {
        const now = Date.now();
        if (now - lastAutoRoastTriggerRef.current > 3500) {
          lastAutoRoastTriggerRef.current = now;
          void requestAiRoast();
        }
      }
    },
    [autoAiPaused, requestAiRoast, unlockAchievement]
  );

  const relocateButtons = useCallback(() => {
    const btnW = Math.min(210, Math.max(150, arenaSize.width - 32));
    const btnH = 48;
    setButtonPos((prev) => {
      setGhostPos(prev);
      return computeNextButtonPosition(arenaSize.width, arenaSize.height, btnW, btnH, prev);
    });
    setTrapPos((prev) =>
      computeNextButtonPosition(arenaSize.width, arenaSize.height, btnW, btnH, prev)
    );
    setBonusBaitPos((prev) =>
      computeNextButtonPosition(arenaSize.width, arenaSize.height, btnW, btnH, prev)
    );
    setTrollJitter({
      spawn: computeButtonJitter(chaosLevel),
      fix: computeButtonJitter(chaosLevel),
      closeAll: computeButtonJitter(chaosLevel),
    });
    if (chaosLevel !== 'mild' && Math.random() < (chaosLevel === 'nuclear' ? 0.55 : 0.35)) {
      setButtonSwapped((s) => !s);
    }
  }, [arenaSize.height, arenaSize.width, chaosLevel]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const intervalMs = getDodgeIntervalMs(chaosLevel);
    const id = window.setInterval(() => {
      relocateButtons();
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [phase, chaosLevel, relocateButtons]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const intervalMs = getSoundIntervalMs(chaosLevel);
    const id = window.setInterval(() => {
      soundEngine.playRandomAnnoying();
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [phase, chaosLevel]);

  // Continuous live AI popup scheduler every few seconds
  useEffect(() => {
    if (phase !== 'playing') return;
    const fullSec = Math.ceil(getAutoPopupIntervalMs(chaosLevel) / 1000);
    setNextPopupInSec(fullSec);

    const id = window.setInterval(() => {
      if (
        autoAiPaused ||
        settingsOpen ||
        prankBuilderOpen ||
        showFakeLoadingPrank ||
        showBeautyMirror ||
        activePrankOverlay ||
        activePanicChallenge ||
        popups.length >= 4 ||
        popupInFlightRef.current
      ) {
        return;
      }
      setNextPopupInSec((prev) => {
        if (prev <= 1) {
          void requestAiPopup();
          return fullSec;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [
    phase,
    chaosLevel,
    autoAiPaused,
    settingsOpen,
    prankBuilderOpen,
    showFakeLoadingPrank,
    showBeautyMirror,
    activePrankOverlay,
    activePanicChallenge,
    popups.length,
    requestAiPopup,
  ]);

  // Periodic live AI roast rotation across personas & free models
  useEffect(() => {
    if (phase !== 'playing' || autoAiPaused) return;
    const roastIntervalMs = chaosLevel === 'nuclear' ? 11000 : 16000;
    const id = window.setInterval(() => {
      if (!settingsOpen && !prankBuilderOpen) {
        void requestAiRoast();
      }
    }, roastIntervalMs);
    return () => window.clearInterval(id);
  }, [phase, chaosLevel, autoAiPaused, settingsOpen, prankBuilderOpen, requestAiRoast]);

  // Periodic live AI inbox rotation
  useEffect(() => {
    if (phase !== 'playing' || autoAiPaused) return;
    const id = window.setInterval(() => {
      if (!settingsOpen && !prankBuilderOpen) {
        void requestAiFlirt('active');
      }
    }, 22000);
    return () => window.clearInterval(id);
  }, [phase, autoAiPaused, settingsOpen, prankBuilderOpen, requestAiFlirt]);

  // Random ambush timer cycling Beauty Mirror, 15s Blank Loading, Panic Challenge, Battery 1%, or Cracked Screen
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      if (
        settingsOpen ||
        prankBuilderOpen ||
        showFakeLoadingPrank ||
        showBeautyMirror ||
        activePrankOverlay ||
        activePanicChallenge
      ) {
        return;
      }
      const roll = Math.random();
      if (roll < 0.25) {
        setShowBeautyMirror(true);
      } else if (roll < 0.5) {
        setShowFakeLoadingPrank(true);
      } else if (roll < 0.72) {
        setActivePanicChallenge(createPanicChallenge(nextSeed(), userProfile));
      } else if (roll < 0.87) {
        setActivePrankOverlay('battery');
      } else {
        setActivePrankOverlay('cracked');
      }
    }, 48000);
    return () => window.clearInterval(id);
  }, [
    phase,
    settingsOpen,
    prankBuilderOpen,
    showBeautyMirror,
    showFakeLoadingPrank,
    activePrankOverlay,
    activePanicChallenge,
    userProfile,
  ]);

  useEffect(() => {
    if (!activeFlirtToast) return;
    const id = window.setTimeout(() => {
      setActiveFlirtToast(null);
    }, 5500);
    return () => window.clearTimeout(id);
  }, [activeFlirtToast]);

  useEffect(() => {
    if (phase !== 'playing') {
      if (titleIntervalRef.current) {
        window.clearInterval(titleIntervalRef.current);
        titleIntervalRef.current = null;
      }
      document.title = ORIGINAL_TITLE;
      return;
    }

    const startAwayChaos = () => {
      if (!autoAiPaused) {
        void requestAiFlirt('away');
      }
      if (titleIntervalRef.current) return;
      let idx = 0;
      titleIntervalRef.current = window.setInterval(() => {
        document.title = getTabAlertTitle(userProfile, idx);
        idx += 1;
      }, 1100);
    };

    const stopAwayChaos = () => {
      if (titleIntervalRef.current) {
        window.clearInterval(titleIntervalRef.current);
        titleIntervalRef.current = null;
      }
      document.title = ORIGINAL_TITLE;
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        startAwayChaos();
      } else {
        stopAwayChaos();
      }
    };

    const onBlur = () => startAwayChaos();
    const onFocus = () => stopAwayChaos();

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
      stopAwayChaos();
    };
  }, [autoAiPaused, phase, requestAiFlirt, userProfile]);

  const handleChaosLevelChange = (lvl: ChaosLevel) => {
    setChaosLevel(lvl);
    setNextPopupInSec(Math.ceil(getAutoPopupIntervalMs(lvl) / 1000));
    if (lvl === 'nuclear') {
      unlockAchievement('nuclear-mode');
      soundEngine.play('siren');
      setScreenShakeKey((k) => k + 1);
    }
    const callName = pickCallName(userProfile);
    setRoastMessage(
      lvl === 'nuclear'
        ? `NUCLEAR MODE ON for ${callName}! Buttons dodge every 0.85s and live AI popups fire every 4s.`
        : `Chaos set to ${lvl.toUpperCase()}, ${callName}. Generating a fresh roast...`
    );
    setRoastPulseKey((k) => k + 1);
    if (!autoAiPaused) {
      void requestAiRoast();
    }
  };

  const handlePrimaryHover = () => {
    if (chaosLevel === 'mild') return;
    const now = Date.now();
    const cooldown = chaosLevel === 'nuclear' ? 650 : 1500;
    if (now - lastHoverDodgeRef.current < cooldown) return;
    lastHoverDodgeRef.current = now;
    relocateButtons();
    soundEngine.play('boing');
  };

  const handlePrimaryClick = () => {
    soundEngine.unlock();
    soundEngine.playRandomAnnoying();
    relocateButtons();

    if (endlessWave === 0 && stageIndex + 1 >= VERIFICATION_STAGES.length) {
      setCompletedAllSteps(true);
      applyScorePenalty(
        'Fine, you actually survived all 5 verification steps! Generating your final verdict...',
        4,
        0,
        false
      );
      setPhase('gameover');
      return;
    }

    if (endlessWave > 0) {
      setEndlessWave((w) => w + 1);
      setStageIndex((idx) => (idx + 1) % VERIFICATION_STAGES.length);
    } else {
      setStageIndex((idx) => idx + 1);
    }

    applyScorePenalty(undefined, -2, -5, true);
    if (!autoAiPaused) {
      void requestAiPopup();
    }
  };

  const handleTrapClick = () => {
    soundEngine.unlock();
    soundEngine.play('trombone');
    relocateButtons();
    applyScorePenalty(undefined, -6, -12, false);
    if (!autoAiPaused) {
      void requestAiRoast({
        userMessage: 'I just clicked the obvious trap button instead of the red target button.',
      });
      void requestAiPopup();
    }
  };

  const handleBonusBaitClick = () => {
    soundEngine.unlock();
    soundEngine.play('boing');
    relocateButtons();
    setShowFakeLoadingPrank(true);
  };

  const handlePopupOption = (popupId: string, option: PopupOption) => {
    soundEngine.unlock();
    soundEngine.play(option.iqDelta < 0 ? 'buzzer' : 'bonk');
    const answered = popups.find((p) => p.id === popupId);
    if (answered) {
      setSessionHabits((prev) => [
        {
          id: `habit-${nextSeed()}`,
          category: answered.category,
          question: answered.question,
          answerLabel: option.label,
          language: answered.language,
        },
        ...prev,
      ].slice(0, 12));
    }
    setPopups((prev) => prev.filter((p) => p.id !== popupId));
    setPopupOrder((prev) => prev.filter((id) => id !== popupId));
    applyScorePenalty(option.roast, option.iqDelta, option.patienceDelta, false);
    if (option.spawnCount > 0 && !autoAiPaused) {
      void requestAiPopup();
    }
  };

  const handlePopupCloseAttempt = (popup: ChaosPopup) => {
    soundEngine.unlock();
    soundEngine.play('horn');
    setPopups((prev) => prev.filter((p) => p.id !== popup.id));
    setPopupOrder((prev) => prev.filter((id) => id !== popup.id));
    applyScorePenalty(undefined, -4, -6, false);
    if (!autoAiPaused) {
      void requestAiRoast({
        userMessage: `I tried closing the popup "${popup.title}" without answering.`,
      });
      void requestAiPopup();
    }
  };

  const handlePopupDecoyClose = (popup: ChaosPopup) => {
    soundEngine.unlock();
    soundEngine.play('buzzer');
    setScreenShakeKey((k) => k + 1);
    applyScorePenalty(undefined, -5, -7, false);
    if (!autoAiPaused) {
      void requestAiRoast({
        userMessage: `I fell for the fake decoy X button on "${popup.title}".`,
      });
      void requestAiPopup();
    }
  };

  const handleFocusPopup = (popupId: string) => {
    setPopupOrder((prev) => [...prev.filter((id) => id !== popupId), popupId]);
  };

  const handleToggleMute = () => {
    soundEngine.unlock();
    const nextMuted = !muted;
    setMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.play('horn');
      setRoastMessage('Loud mode re-enabled. Your eardrums send their regards.');
    } else {
      setRoastMessage('Muted audio. Cowardice noted on your permanent record.');
    }
    setRoastPulseKey((k) => k + 1);
  };

  const handleReactToFlirt = (messageId: string, action: 'cringe' | 'block' | 'accept') => {
    soundEngine.unlock();
    soundEngine.play('kiss');
    const reaction = pickFlirtReaction(action, userProfile);
    setFlirtMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, reaction } : m))
    );
    if (activeFlirtToast?.id === messageId) {
      setActiveFlirtToast((t) => (t ? { ...t, reaction } : null));
    }
    setUnreadFlirts(0);
    setClicks((c) => c + 1);
  };

  const handleRequestNotifications = async () => {
    if (typeof Notification === 'undefined') return;
    try {
      const result = await Notification.requestPermission();
      setNotificationPermission(result);
    } catch {
      // Ignore permission rejection
    }
  };

  const handleSaveSettings = (updated: UserProfile, nextAiProvider: AiProviderMode) => {
    setUserProfile(updated);
    setFlirtLanguage(updated.preferredLanguage);
    setAiProvider(nextAiProvider);
    setSettingsOpen(false);
    setAutoAiPaused(false);
    soundEngine.unlock();
    soundEngine.play('boing');
    void requestAiRoast({ profileOverride: updated, languageOverride: updated.preferredLanguage });
    void requestAiFlirt('active', {
      profileOverride: updated,
      languageOverride: updated.preferredLanguage,
    });
  };

  const handleContinueEndless = () => {
    soundEngine.unlock();
    soundEngine.play('siren');
    unlockAchievement('endless-hero');
    setEndlessWave((w) => w + 1);
    setPatience(100);
    setPhase('playing');
    setCompletedAllSteps(false);
    setAutoAiPaused(false);
    void requestAiPopup();
    void requestAiRoast();
  };

  if (phase === 'title') {
    return (
      <TitleScreen
        initialProfile={hasSubmittedProfile ? userProfile : null}
        onStart={(profile) => resetAndStart(profile)}
      />
    );
  }

  if (phase === 'gameover') {
    return (
      <>
        <VerdictModal
          userProfile={userProfile}
          iq={iq}
          clicks={clicks}
          popupsSurvived={totalPopupsSpawned}
          flirtsReceived={flirtMessages.length}
          completedAllSteps={completedAllSteps}
          totalClicksAllTime={stats.totalClicksAllTime}
          bestPopupsInRun={stats.bestPopupsInRun}
          unlockedAchievements={stats.unlockedAchievements}
          onContinueEndless={handleContinueEndless}
          onOpenPrankBuilder={() => setPrankBuilderOpen(true)}
          onRestart={() => resetAndStart()}
        />
        {prankBuilderOpen && (
          <FriendPrankModal
            currentProfile={userProfile}
            onClose={() => setPrankBuilderOpen(false)}
          />
        )}
      </>
    );
  }

  const currentStage = VERIFICATION_STAGES[stageIndex] ?? VERIFICATION_STAGES[0];
  const primaryDisplayPos = buttonSwapped ? trapPos : buttonPos;
  const trapDisplayPos = buttonSwapped ? buttonPos : trapPos;
  const primaryShrinkScale = computeButtonShrinkScale(clicks, chaosLevel);

  const handleInstantFixTrap = () => {
    soundEngine.unlock();
    soundEngine.play('siren');
    unlockAchievement('trapped');
    setScreenShakeKey((k) => k + 1);
    relocateButtons();
    applyScorePenalty(undefined, -8, -10, false);
    if (!autoAiPaused) {
      void requestAiRoast({
        userMessage: 'I clicked "Instant Fix (100% Real)" hoping it would stop the chaos.',
      });
      void requestAiPopup();
      void requestAiFlirt('active');
    }
  };

  const handleFakeCloseAllTrap = () => {
    soundEngine.unlock();
    soundEngine.play('trombone');
    unlockAchievement('trapped');
    setScreenShakeKey((k) => k + 1);
    relocateButtons();
    applyScorePenalty(undefined, -5, -6, false);
    if (!autoAiPaused) {
      void requestAiRoast({
        userMessage: 'I clicked "Close All Popups" thinking all popups would vanish.',
      });
      void requestAiPopup();
    }
  };

  return (
    <div
      key={screenShakeKey > 0 ? `shake-${screenShakeKey}` : 'base'}
      className={`min-h-screen w-full bg-[#F4F2EC] flex flex-col ${
        screenShakeKey > 0 ? 'animate-shake-max' : ''
      }`}
    >
      <HudBar
        patience={patience}
        iq={iq}
        popupCount={popups.length}
        flirtCount={flirtMessages.length}
        dmLabel={isFlirtEligible(userProfile.gender, userProfile.toneMode) ? 'Flirts' : 'Roasts'}
        chaosLevel={chaosLevel}
        muted={muted}
        onChaosLevelChange={handleChaosLevelChange}
        onToggleMute={handleToggleMute}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenPrankBuilder={() => setPrankBuilderOpen(true)}
        onFinishNow={() => setPhase('gameover')}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-7 flex flex-col gap-4 sm:gap-5">
        <section
          aria-live="polite"
          key={roastPulseKey}
          className="animate-wiggle bg-white border-2 border-[#111318] shadow-[4px_4px_0px_#111318] rounded-xl p-4 sm:p-5 flex items-start gap-3"
        >
          <MessageSquareWarning className="w-6 h-6 text-[#FF2E54] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FF2E54]">
                Live AI Roast · Clicks: {clicks}
                {endlessWave > 0 ? ` · Wave ${endlessWave}` : ''}
              </p>
              {roastMeta && (roastMeta.persona || roastMeta.model) && (
                <p className="text-[11px] font-mono-num text-[#525866] truncate">
                  {roastMeta.persona ?? 'AI Bot'}
                  {roastMeta.model ? ` · ${roastMeta.model}` : ''}
                </p>
              )}
            </div>
            <p className="text-base sm:text-lg font-bold text-[#111318] leading-snug">
              {roastMessage}
            </p>
            {aiError && (
              <div
                role="alert"
                className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#FFF0F3] border border-[#FF2E54]/60 text-xs font-semibold text-[#B91C1C]"
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="break-words">{aiError}</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setAutoAiPaused(false);
                    setAiError(null);
                    void requestAiRoast({ manual: true });
                    void requestAiPopup({ manual: true });
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-[#111318] text-[#111318] hover:bg-[#FEF3C7] cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw className="w-3 h-3" aria-hidden="true" />
                  <span>Retry Live AI</span>
                </button>
              </div>
            )}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
          <section className="lg:col-span-7 bg-white border-2 border-[#111318] shadow-[4px_4px_0px_#111318] rounded-xl p-4 sm:p-6 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-[#111318]/12">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-[#525866]">
                  <span>
                    {endlessWave > 0
                      ? `Endless Chaos · Wave ${endlessWave}`
                      : `Verification Quest · Step ${currentStage.step} of ${VERIFICATION_STAGES.length}`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span data-testid="next-popup-countdown" className="font-mono-num text-[#FF2E54]">
                    {autoAiPaused
                      ? 'Auto AI Popup paused'
                      : `Next AI popup in ${nextPopupInSec}s`}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#111318] mt-1 leading-snug">
                  {currentStage.prompt}
                </h2>
              </div>
              <button
                type="button"
                data-testid="spawn-popups-btn"
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.play('modem');
                  relocateButtons();
                  applyScorePenalty(undefined, -5, -5, false);
                  void requestAiPopup({ manual: true });
                }}
                style={{
                  transform: `translate3d(${trollJitter.spawn.x * 0.4}px, ${trollJitter.spawn.y * 0.4}px, 0)`,
                }}
                className="w-full sm:w-auto px-3.5 py-2 sm:py-1.5 min-h-[42px] sm:min-h-[36px] text-xs font-semibold rounded-lg border border-[#111318] bg-[#F4F2EC] hover:bg-[#e7e5dc] text-[#111318] transition-transform duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                Spawn AI Popup
              </button>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleInstantFixTrap}
                style={{
                  transform: `translate3d(${trollJitter.fix.x * 0.5}px, ${trollJitter.fix.y * 0.5}px, 0)`,
                }}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 min-h-[42px] sm:min-h-[36px] text-[11px] sm:text-xs font-bold rounded-lg border border-[#111318] bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] transition-transform duration-200 cursor-pointer whitespace-nowrap"
              >
                <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">Instant Fix (100% Real)</span>
              </button>
              <button
                type="button"
                onClick={handleFakeCloseAllTrap}
                style={{
                  transform: `translate3d(${trollJitter.closeAll.x * 0.5}px, ${trollJitter.closeAll.y * 0.5}px, 0)`,
                }}
                className="px-2.5 sm:px-3 py-2 sm:py-1.5 min-h-[42px] sm:min-h-[36px] text-[11px] sm:text-xs font-semibold rounded-lg border border-[#111318] bg-white hover:bg-[#FFF0F3] text-[#111318] transition-transform duration-200 cursor-pointer whitespace-nowrap"
              >
                Close All Popups
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlock();
                  setShowFakeLoadingPrank(true);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 min-h-[42px] sm:min-h-[36px] text-[11px] sm:text-xs font-bold rounded-lg border border-[#111318] bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#166534] cursor-pointer whitespace-nowrap"
              >
                <Gift className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Claim Secret Prize</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlock();
                  setShowBeautyMirror(true);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 min-h-[42px] sm:min-h-[36px] text-[11px] sm:text-xs font-bold rounded-lg border border-[#111318] bg-[#FFF5FA] hover:bg-[#FCE7F3] text-[#9D174D] cursor-pointer whitespace-nowrap"
              >
                <Camera className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">Most Beautiful Person?</span>
              </button>
              <button
                type="button"
                data-testid="panic-trigger-btn"
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.play('siren');
                  setActivePanicChallenge(createPanicChallenge(nextSeed(), userProfile));
                }}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 min-h-[42px] sm:min-h-[36px] text-[11px] sm:text-xs font-bold rounded-lg border border-[#111318] bg-[#FFF0F3] hover:bg-[#FFE0E7] text-[#B91C1C] cursor-pointer whitespace-nowrap"
              >
                <AlarmClock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Panic Alarm</span>
              </button>
              <button
                type="button"
                data-testid="glitch-trigger-btn"
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.play('buzzer');
                  setActivePrankOverlay((prev) =>
                    prev === 'battery' ? 'cracked' : Math.random() < 0.5 ? 'battery' : 'cracked'
                  );
                }}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 min-h-[42px] sm:min-h-[36px] text-[11px] sm:text-xs font-bold rounded-lg border border-[#111318] bg-[#EEF2FF] hover:bg-[#E0E7FF] text-[#3730A3] cursor-pointer whitespace-nowrap"
              >
                <BatteryWarning className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>System Glitch</span>
              </button>
            </div>

            <div className="flex sm:hidden items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#525866] shrink-0">Chaos:</span>
              <div className="flex items-center bg-[#F4F2EC] border border-[#111318]/20 rounded-lg p-0.5 overflow-x-auto">
                {(['mild', 'unhinged', 'impossible', 'nuclear'] as ChaosLevel[]).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => handleChaosLevelChange(lvl)}
                    className={`px-2 py-1 text-[11px] font-semibold rounded-md capitalize cursor-pointer whitespace-nowrap ${
                      chaosLevel === lvl
                        ? lvl === 'nuclear'
                          ? 'bg-[#FF2E54] text-white'
                          : 'bg-[#111318] text-white'
                        : 'text-[#525866]'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div
              ref={arenaRef}
              data-testid="button-arena"
              className="arena-grid-bg relative w-full h-[270px] sm:h-[320px] border-2 border-dashed border-[#111318]/25 rounded-lg overflow-hidden"
            >
              <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 text-[11px] text-[#525866] pointer-events-none select-none font-mono-num">
                <Move className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Relocates every {(getDodgeIntervalMs(chaosLevel) / 1000).toFixed(2)}s</span>
              </div>

              {ghostPos && (
                <span
                  style={{
                    transform: `translate3d(${ghostPos.x}px, ${ghostPos.y}px, 0)`,
                  }}
                  aria-hidden="true"
                  className="absolute top-0 left-0 px-3 py-1.5 text-xs font-bold text-[#FF2E54]/70 border border-dashed border-[#FF2E54]/50 rounded-md pointer-events-none select-none"
                >
                  Missed Me!
                </span>
              )}

              <button
                type="button"
                data-testid="primary-target-btn"
                onMouseEnter={handlePrimaryHover}
                onClick={handlePrimaryClick}
                style={{
                  transform: `translate3d(${primaryDisplayPos.x}px, ${primaryDisplayPos.y}px, 0) scale(${primaryShrinkScale}) ${
                    chaosLevel === 'nuclear'
                      ? 'rotate(2deg)'
                      : chaosLevel === 'impossible'
                        ? 'rotate(-2deg)'
                        : ''
                  }`,
                }}
                className="btn-chaos-move absolute top-0 left-0 px-5 py-3 min-h-[48px] bg-[#FF2E54] hover:bg-[#e01e43] text-white font-bold text-sm rounded-lg border-2 border-[#111318] shadow-[3px_3px_0px_#111318] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111318]"
              >
                {currentStage.targetLabel}
              </button>

              <button
                type="button"
                data-testid="trap-target-btn"
                onMouseEnter={handlePrimaryHover}
                onClick={handleTrapClick}
                style={{
                  transform: `translate3d(${trapDisplayPos.x}px, ${trapDisplayPos.y}px, 0)`,
                }}
                className="btn-chaos-move absolute top-0 left-0 px-4 py-3 min-h-[48px] bg-white hover:bg-[#F4F2EC] text-[#111318] font-semibold text-sm rounded-lg border-2 border-[#111318] shadow-[3px_3px_0px_#111318] cursor-pointer whitespace-nowrap"
              >
                {currentStage.trapLabel}
              </button>

              <button
                type="button"
                onMouseEnter={handlePrimaryHover}
                onClick={handleBonusBaitClick}
                style={{
                  transform: `translate3d(${bonusBaitPos.x}px, ${bonusBaitPos.y}px, 0)`,
                }}
                className="btn-chaos-move absolute top-0 left-0 px-3.5 py-2.5 min-h-[42px] bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] font-bold text-xs rounded-lg border-2 border-[#111318] shadow-[3px_3px_0px_#111318] cursor-pointer whitespace-nowrap"
              >
                Skip All Steps (Free)
              </button>
            </div>

            <AiArenaPanel
              userProfile={userProfile}
              habitCount={sessionHabits.length}
              loadingAction={aiLoading}
              lastResponse={aiResponse}
              lastModelUsed={aiModelUsed}
              error={aiError}
              onTriggerAiRoast={(msg) => {
                soundEngine.unlock();
                void requestAiRoast({
                  userMessage: msg,
                  manual: !msg,
                  updateArenaVerdict: true,
                });
              }}
              onTriggerAiPopup={() => {
                soundEngine.unlock();
                void requestAiPopup({ manual: true });
              }}
              onTriggerAiFlirt={() => {
                soundEngine.unlock();
                void requestAiFlirt('active', { manual: true });
              }}
            />
          </section>

          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5 pb-20 sm:pb-6">
            <FlirtPanel
              userProfile={userProfile}
              messages={flirtMessages}
              unreadCount={unreadFlirts}
              flirtLanguage={flirtLanguage}
              notificationPermission={notificationPermission}
              onLanguageChange={(lang) => {
                const nextProfile: UserProfile = {
                  ...userProfile,
                  preferredLanguage: lang,
                };
                setFlirtLanguage(lang);
                setUserProfile(nextProfile);
                setAutoAiPaused(false);
                soundEngine.unlock();
                void requestAiRoast({ profileOverride: nextProfile, languageOverride: lang });
                void requestAiFlirt('active', {
                  profileOverride: nextProfile,
                  languageOverride: lang,
                  manual: true,
                });
              }}
              onRequestNotifications={handleRequestNotifications}
              onReactToFlirt={handleReactToFlirt}
              onTriggerManualFlirt={() => {
                soundEngine.unlock();
                void requestAiFlirt('active', { manual: true });
              }}
            />

            <section
              aria-label="Badges of Shame"
              className="bg-white border-2 border-[#111318] shadow-[4px_4px_0px_#111318] rounded-xl p-4"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#111318]/12 mb-2.5">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#111318]">
                    Badges of Shame ({stats.unlockedAchievements.length}/{ACHIEVEMENT_DEFS.length})
                  </h3>
                </div>
                <span className="text-[11px] font-mono-num text-[#525866]">
                  All-Time Clicks: {stats.totalClicksAllTime}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {ACHIEVEMENT_DEFS.map((ach) => {
                  const unlocked = stats.unlockedAchievements.includes(ach.id);
                  return (
                    <div
                      key={ach.id}
                      title={ach.description}
                      className={`px-2.5 py-2 rounded-lg border text-xs ${
                        unlocked
                          ? 'bg-[#FEF3C7] border-[#111318] text-[#111318] font-bold'
                          : 'bg-[#F8F7F2] border-[#111318]/15 text-[#8c92a0]'
                      }`}
                    >
                      <p className="truncate">{ach.title}</p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </main>

      {settingsOpen && (
        <SettingsModal
          profile={userProfile}
          aiProvider={aiProvider}
          aiHealth={aiHealth}
          onSave={handleSaveSettings}
          onClose={() => setSettingsOpen(false)}
        />
      )}

      {showFakeLoadingPrank && (
        <FakeLoadingPrank
          userProfile={userProfile}
          onComplete={() => {
            setShowFakeLoadingPrank(false);
            applyScorePenalty(
              'Time-pass loading finished! Nothing unlocked—only pure confusion.',
              -4,
              -5,
              true
            );
          }}
        />
      )}

      {showBeautyMirror && (
        <BeautyMirrorModal
          userProfile={userProfile}
          onClose={() => setShowBeautyMirror(false)}
          onRejectReturn={() => {
            setShowBeautyMirror(false);
            soundEngine.play('siren');
            setScreenShakeKey((k) => k + 1);
            applyScorePenalty(
              'Turned down a free universe compliment? Back to dodging buttons!',
              -6,
              -10,
              false
            );
            if (!autoAiPaused) {
              void requestAiRoast({
                userMessage: 'I clicked No on "Most Beautiful Person in the Universe".',
              });
              void requestAiPopup();
            }
          }}
        />
      )}

      {activeFlirtToast && (
        <div
          role="status"
          aria-label={
            isFlirtEligible(userProfile.gender, userProfile.toneMode)
              ? 'New chill flirt message'
              : 'New roast message'
          }
          className={`fixed bottom-4 right-4 z-40 w-[min(360px,calc(100vw-24px))] border-2 border-[#111318] rounded-xl p-3.5 ${
            isFlirtEligible(userProfile.gender, userProfile.toneMode)
              ? 'bg-[#FFF5FA] shadow-[5px_5px_0px_#E11D8D]'
              : 'bg-[#FFF0F3] shadow-[5px_5px_0px_#FF2E54]'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div
              className={`flex items-center gap-1.5 text-xs font-bold ${
                isFlirtEligible(userProfile.gender, userProfile.toneMode)
                  ? 'text-[#9D174D]'
                  : 'text-[#B91C1C]'
              }`}
            >
              <Sparkles
                className={`w-4 h-4 shrink-0 ${
                  isFlirtEligible(userProfile.gender, userProfile.toneMode)
                    ? 'text-[#E11D8D]'
                    : 'text-[#FF2E54]'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">
                {getFlirtLanguageLabel(activeFlirtToast.language)} · @{activeFlirtToast.sender}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveFlirtToast(null);
                setUnreadFlirts(0);
              }}
              aria-label="Dismiss message toast"
              className="w-6 h-6 flex items-center justify-center rounded border border-[#111318]/30 bg-white text-[#111318] hover:bg-[#FCE7F3] cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="text-xs sm:text-sm font-medium text-[#111318] mt-1.5 leading-snug">
            {activeFlirtToast.text}
          </p>
        </div>
      )}

      {prankBuilderOpen && (
        <FriendPrankModal
          currentProfile={userProfile}
          onClose={() => setPrankBuilderOpen(false)}
        />
      )}

      {activePrankOverlay && (
        <PrankOverlayModal
          kind={activePrankOverlay}
          userProfile={userProfile}
          onPunishAndClose={(kind, wasTricked) => {
            setActivePrankOverlay(null);
            if (wasTricked) {
              setScreenShakeKey((k) => k + 1);
            }
            applyScorePenalty(
              kind === 'battery'
                ? 'Fell for the fake 1% battery shutdown! Your panic has been logged.'
                : 'Screen glass is fine! Just another system glitch trap.',
              -4,
              -6,
              true
            );
            if (wasTricked && !autoAiPaused) {
              void requestAiPopup();
            }
          }}
        />
      )}

      {activePanicChallenge && (
        <PanicChallengeModal
          challenge={activePanicChallenge}
          onSuccess={() => {
            setActivePanicChallenge(null);
            applyScorePenalty('Barely defused the panic alarm in time! Next one gets faster.', 2, -2, true);
          }}
          onFail={(reason) => {
            setActivePanicChallenge(null);
            setScreenShakeKey((k) => k + 1);
            applyScorePenalty(
              reason === 'timeout'
                ? 'TOO SLOW! Panic alarm exploded — fresh AI popup incoming!'
                : 'Wrong panic button! Enjoy another AI popup interrogation.',
              -6,
              -12,
              false
            );
            if (!autoAiPaused) {
              void requestAiRoast({
                userMessage:
                  reason === 'timeout'
                    ? 'I ran out of time during the Panic Alarm challenge!'
                    : 'I pressed the wrong button during the Panic Alarm challenge!',
              });
              void requestAiPopup();
            }
          }}
        />
      )}

      {popups.length > 0 &&
        !settingsOpen &&
        !prankBuilderOpen &&
        !showFakeLoadingPrank &&
        !showBeautyMirror &&
        !activePrankOverlay &&
        !activePanicChallenge && (
          <FloatingPopupCard
            key={popups[0].id}
            popup={popups[0]}
            queueTotal={popups.length}
            zIndex={60}
            viewportWidth={viewport.width}
            viewportHeight={viewport.height}
            onSelectOption={handlePopupOption}
            onCloseAttempt={handlePopupCloseAttempt}
            onDecoyClose={handlePopupDecoyClose}
            onFocusPopup={handleFocusPopup}
          />
        )}
    </div>
  );
}
