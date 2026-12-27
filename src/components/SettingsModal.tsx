import React, { useState } from 'react';
import { X, Settings, AlertCircle, KeyRound, Eye, EyeOff } from 'lucide-react';
import {
  AiProviderMode,
  CallNameMode,
  decryptApiKey,
  encryptApiKey,
  FlirtLanguage,
  parseNicknames,
  pickEmbarrassingNickname,
  ToneMode,
  UserGender,
  UserProfile,
} from '../engine/chaosEngine';
import { soundEngine } from '../engine/soundEngine';

export interface AiHealthStatus {
  geminiConfigured: boolean;
  openRouterConfigured: boolean;
  freeModels: string[];
}

interface SettingsModalProps {
  profile: UserProfile;
  aiProvider: AiProviderMode;
  aiHealth: AiHealthStatus | null;
  onSave: (updated: UserProfile, nextAiProvider: AiProviderMode) => void;
  onClose: () => void;
}

const GEMINI_STORAGE_KEY = 'vexation_enc_gemini_key';
const OPENROUTER_STORAGE_KEY = 'vexation_enc_openrouter_key';

export const SettingsModal: React.FC<SettingsModalProps> = ({
  profile,
  aiProvider,
  aiHealth,
  onSave,
  onClose,
}) => {
  const [name, setName] = useState(profile.name);
  const [nicknamesRaw, setNicknamesRaw] = useState(profile.nicknames.join(', '));
  const [noNeedNickname, setNoNeedNickname] = useState(profile.noNeedNickname);
  const [preferNameMode, setPreferNameMode] = useState<CallNameMode>(profile.preferNameMode);
  const [preferredLanguage, setPreferredLanguage] = useState<FlirtLanguage>(
    profile.preferredLanguage ?? 'mixed'
  );
  const [gender, setGender] = useState<UserGender>(profile.gender);
  const [toneMode, setToneMode] = useState<ToneMode>(profile.toneMode ?? 'flirt');
  const [selectedProvider, setSelectedProvider] = useState<AiProviderMode>(aiProvider);

  const [customGeminiKey, setCustomGeminiKey] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    try {
      const enc = window.localStorage.getItem(GEMINI_STORAGE_KEY);
      return enc ? decryptApiKey(enc) : '';
    } catch {
      return '';
    }
  });

  const [customOpenRouterKey, setCustomOpenRouterKey] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    try {
      const enc = window.localStorage.getItem(OPENROUTER_STORAGE_KEY);
      return enc ? decryptApiKey(enc) : '';
    } catch {
      return '';
    }
  });

  const [showGeminiKey, setShowGeminiKey] = useState(false);
  const [showOpenRouterKey, setShowOpenRouterKey] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const parsedNicknames = noNeedNickname ? [] : parseNicknames(nicknamesRaw);

    if (!trimmedName) {
      soundEngine.play('bonk');
      setError('You cannot erase your real name! Nice try escaping the roast.');
      return;
    }

    if (!noNeedNickname && parsedNicknames.length === 0) {
      soundEngine.play('bonk');
      setError('Enter an original nickname, or click "No Need Nickname" to suffer our pick.');
      return;
    }

    try {
      if (typeof window !== 'undefined') {
        if (customGeminiKey.trim()) {
          window.localStorage.setItem(GEMINI_STORAGE_KEY, encryptApiKey(customGeminiKey.trim()));
        } else {
          window.localStorage.removeItem(GEMINI_STORAGE_KEY);
        }
        if (customOpenRouterKey.trim()) {
          window.localStorage.setItem(OPENROUTER_STORAGE_KEY, encryptApiKey(customOpenRouterKey.trim()));
        } else {
          window.localStorage.removeItem(OPENROUTER_STORAGE_KEY);
        }
      }
    } catch {
      // Ignore storage errors
    }

    onSave(
      {
        name: trimmedName,
        nicknames: parsedNicknames,
        appEmbarrassingNickname: profile.appEmbarrassingNickname || pickEmbarrassingNickname(),
        noNeedNickname,
        preferNameMode,
        preferredLanguage,
        gender,
        toneMode: gender === 'girl' ? toneMode : 'roast',
      },
      selectedProvider
    );
  };

  const nameModeOptions: Array<{ id: CallNameMode; label: string; hint: string }> = [
    { id: 'mix', label: 'Mix Both', hint: 'Randomly alternates Name + Nicknames' },
    { id: 'name', label: 'Real Name', hint: 'Mostly uses Real Name' },
    { id: 'nickname', label: 'Nicknames', hint: 'Mostly uses Nicknames' },
  ];

  const languageOptions: Array<{ id: FlirtLanguage; label: string }> = [
    { id: 'mixed', label: 'All Mixed' },
    { id: 'english', label: 'English' },
    { id: 'telugu', label: 'Telugu · English' },
    { id: 'hindi', label: 'Hindi · English' },
  ];

  const genderOptions: Array<{ id: UserGender; label: string }> = [
    { id: 'girl', label: 'Girl' },
    { id: 'boy', label: 'Boy' },
    { id: 'other', label: 'Other' },
  ];

  const aiOptions: Array<{ id: AiProviderMode; label: string }> = [
    { id: 'auto', label: 'Auto Shuffle' },
    { id: 'gemini', label: 'Gemini AI' },
    { id: 'openrouter', label: 'OpenRouter :free' },
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-[#111318]/60"
      role="dialog"
      aria-modal="true"
      aria-label="Profile and Nickname Settings"
    >
      <form
        onSubmit={handleSave}
        className="w-full max-w-lg bg-white border-2 border-[#111318] shadow-[6px_6px_0px_#111318] rounded-xl p-4 sm:p-6 max-h-[92vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#111318]/15 mb-4">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-[#FF2E54]" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-extrabold text-[#111318]">
              Identity, Language &amp; AI Keys
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="w-9 h-9 flex items-center justify-center rounded-md border border-[#111318] bg-white hover:bg-[#F4F2EC] text-[#111318] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="p-3 rounded-lg bg-[#FEF3C7] border border-[#111318]/30 text-xs text-[#111318]">
            <strong>App&apos;s Embarrassing Nickname For You:</strong>{' '}
            <span className="font-extrabold text-[#B91C1C]">
              {profile.appEmbarrassingNickname}
            </span>
            <p className="text-[11px] text-[#525866] mt-0.5">
              {noNeedNickname
                ? 'Active exclusively until you give us your real original nickname below.'
                : 'Even though you shared your real nickname, we still sneak this one in sometimes to annoy you.'}
            </p>
          </div>

          <div>
            <label
              htmlFor="settings-name"
              className="block text-xs font-bold text-[#111318] mb-1.5"
            >
              Real Name
            </label>
            <input
              id="settings-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError(null);
              }}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border-2 border-[#111318] rounded-lg text-[#111318] focus:outline-none focus:ring-2 focus:ring-[#FF2E54]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="settings-nicknames"
                className="block text-xs font-bold text-[#111318]"
              >
                Original Nicknames
              </label>
              <button
                type="button"
                onClick={() => {
                  soundEngine.play('boing');
                  const next = !noNeedNickname;
                  setNoNeedNickname(next);
                  if (next) setNicknamesRaw('');
                  if (error) setError(null);
                }}
                aria-pressed={noNeedNickname}
                className={`px-2 py-0.5 text-[11px] font-bold rounded border border-[#111318] cursor-pointer whitespace-nowrap ${
                  noNeedNickname
                    ? 'bg-[#FF2E54] text-white'
                    : 'bg-white hover:bg-[#FEF3C7] text-[#111318]'
                }`}
              >
                No Need Nickname
              </button>
            </div>
            <input
              id="settings-nicknames"
              type="text"
              disabled={noNeedNickname}
              value={noNeedNickname ? `Using "${profile.appEmbarrassingNickname}" only!` : nicknamesRaw}
              onChange={(e) => {
                setNicknamesRaw(e.target.value);
                if (error) setError(null);
              }}
              placeholder="e.g. Pinky, Bujji (comma separated)"
              className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm border-2 border-[#111318] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF2E54] ${
                noNeedNickname
                  ? 'bg-[#FFF0F3] text-[#B91C1C] font-semibold cursor-not-allowed'
                  : 'bg-white text-[#111318]'
              }`}
            />
          </div>

          <div>
            <span className="block text-xs font-bold text-[#111318] mb-1.5">
              Call Style (Switch Between Real Name &amp; Nickname)
            </span>
            <div className="grid grid-cols-3 gap-2">
              {nameModeOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPreferNameMode(opt.id)}
                  title={opt.hint}
                  className={`px-2.5 py-2 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] cursor-pointer ${
                    preferNameMode === opt.id
                      ? 'bg-[#111318] text-white'
                      : 'bg-white hover:bg-[#F4F2EC] text-[#111318]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-bold text-[#111318] mb-1">
              Roast, Popups &amp; Flirt Language
            </span>
            <p className="text-[11px] text-[#525866] mb-1.5">
              Selecting a single language forces all popups, Reels roasts, and flirts into that language only.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {languageOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`settings-lang-${opt.id}`}
                  onClick={() => setPreferredLanguage(opt.id)}
                  className={`px-2.5 py-2 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] cursor-pointer whitespace-nowrap ${
                    preferredLanguage === opt.id
                      ? 'bg-[#FF2E54] text-white'
                      : 'bg-white hover:bg-[#F4F2EC] text-[#111318]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-bold text-[#111318] mb-1.5">
              Gender
            </span>
            <div className="grid grid-cols-3 gap-2">
              {genderOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setGender(opt.id);
                    if (opt.id !== 'girl') setToneMode('roast');
                  }}
                  className={`px-3 py-2 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] cursor-pointer ${
                    gender === opt.id
                      ? opt.id === 'girl'
                        ? 'bg-[#E11D8D] text-white'
                        : 'bg-[#111318] text-white'
                      : 'bg-white hover:bg-[#F4F2EC] text-[#111318]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-bold text-[#111318] mb-1.5">
              Vibe Mode (Flirt Mode vs Roast Mode)
            </span>
            {gender === 'girl' ? (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setToneMode('flirt')}
                  className={`px-3 py-2 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] cursor-pointer ${
                    toneMode === 'flirt'
                      ? 'bg-[#E11D8D] text-white'
                      : 'bg-white hover:bg-[#FFF5FA] text-[#111318]'
                  }`}
                >
                  Flirt Mode (Cute &amp; Chill)
                </button>
                <button
                  type="button"
                  onClick={() => setToneMode('roast')}
                  className={`px-3 py-2 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] cursor-pointer ${
                    toneMode === 'roast'
                      ? 'bg-[#111318] text-white'
                      : 'bg-white hover:bg-[#F4F2EC] text-[#111318]'
                  }`}
                >
                  Roast Mode Only
                </button>
              </div>
            ) : (
              <div className="px-3 py-2 rounded-lg border border-[#111318]/25 bg-[#F8F7F2] text-xs font-semibold text-[#525866]">
                Roast Mode Only active for Boy / Other.
              </div>
            )}
          </div>

          <div className="p-3.5 rounded-lg bg-[#F8F7F2] border border-[#111318]/20 space-y-3">
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#FF2E54]" aria-hidden="true" />
              <span className="text-xs font-bold text-[#111318]">
                Secure Encrypted Web API Keys (Optional)
              </span>
            </div>
            <p className="text-[11px] text-[#525866] leading-snug">
              Enter your API keys here to store them securely and encrypted in your browser&apos;s local storage without needing server secrets.
            </p>

            <div>
              <label htmlFor="custom-gemini-key" className="block text-[11px] font-bold text-[#111318] mb-1">
                Gemini API Key
              </label>
              <div className="relative flex items-center">
                <input
                  id="custom-gemini-key"
                  type={showGeminiKey ? 'text' : 'password'}
                  value={customGeminiKey}
                  onChange={(e) => setCustomGeminiKey(e.target.value)}
                  placeholder="AIzaSy..."
                  className="w-full px-3 py-2 pr-9 text-xs font-mono-num bg-white border-2 border-[#111318] rounded-lg text-[#111318]"
                />
                <button
                  type="button"
                  onClick={() => setShowGeminiKey((v) => !v)}
                  aria-label={showGeminiKey ? 'Hide Gemini API Key' : 'Show Gemini API Key'}
                  className="absolute right-2.5 text-[#525866] hover:text-[#111318] cursor-pointer"
                >
                  {showGeminiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="custom-openrouter-key" className="block text-[11px] font-bold text-[#111318] mb-1">
                OpenRouter API Key
              </label>
              <div className="relative flex items-center">
                <input
                  id="custom-openrouter-key"
                  type={showOpenRouterKey ? 'text' : 'password'}
                  value={customOpenRouterKey}
                  onChange={(e) => setCustomOpenRouterKey(e.target.value)}
                  placeholder="sk-or-v1-..."
                  className="w-full px-3 py-2 pr-9 text-xs font-mono-num bg-white border-2 border-[#111318] rounded-lg text-[#111318]"
                />
                <button
                  type="button"
                  onClick={() => setShowOpenRouterKey((v) => !v)}
                  aria-label={showOpenRouterKey ? 'Hide OpenRouter API Key' : 'Show OpenRouter API Key'}
                  className="absolute right-2.5 text-[#525866] hover:text-[#111318] cursor-pointer"
                >
                  {showOpenRouterKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <span className="block text-[11px] font-bold text-[#111318] mb-1">AI Engine Selection</span>
              <div className="grid grid-cols-3 gap-1.5">
                {aiOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedProvider(opt.id)}
                    className={`px-2 py-1.5 min-h-[36px] text-xs font-bold rounded-lg border-2 border-[#111318] cursor-pointer ${
                      selectedProvider === opt.id
                        ? 'bg-[#FF2E54] text-white'
                        : 'bg-white hover:bg-[#F4F2EC] text-[#111318]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-[10px] text-[#525866]">
              {aiHealth
                ? `Server Status — Gemini: ${aiHealth.geminiConfigured ? 'Ready' : 'Not set'} · OpenRouter: ${
                    aiHealth.openRouterConfigured ? 'Ready' : 'Not set'
                  }`
                : ''}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 p-3 rounded-lg bg-[#FFF0F3] border border-[#FF2E54] text-xs font-semibold text-[#B91C1C]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 mt-6 pt-4 border-t border-[#111318]/15">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] bg-white hover:bg-[#F4F2EC] text-[#111318] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] bg-[#FF2E54] hover:bg-[#e01e43] text-white shadow-[3px_3px_0px_#111318] cursor-pointer"
          >
            Save &amp; Apply Live
          </button>
        </div>
      </form>
    </div>
  );
};
