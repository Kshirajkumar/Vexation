import React, { useState } from 'react';
import { Volume2, ShieldAlert, Sparkles, AlertCircle } from 'lucide-react';
import {
  FlirtLanguage,
  parseNicknames,
  pickEmbarrassingNickname,
  ToneMode,
  UserGender,
  UserProfile,
} from '../engine/chaosEngine';
import { soundEngine } from '../engine/soundEngine';

interface TitleScreenProps {
  initialProfile?: UserProfile | null;
  onStart: (profile: UserProfile) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ initialProfile, onStart }) => {
  const [name, setName] = useState(initialProfile?.name ?? '');
  const [nicknamesRaw, setNicknamesRaw] = useState(
    initialProfile?.nicknames.join(', ') ?? ''
  );
  const [noNeedNickname, setNoNeedNickname] = useState<boolean>(
    initialProfile?.noNeedNickname ?? false
  );
  const [gender, setGender] = useState<UserGender | null>(initialProfile?.gender ?? null);
  const [toneMode, setToneMode] = useState<ToneMode>(initialProfile?.toneMode ?? 'flirt');
  const [preferredLanguage, setPreferredLanguage] = useState<FlirtLanguage>(
    initialProfile?.preferredLanguage ?? 'mixed'
  );
  const [error, setError] = useState<string | null>(null);

  const handleToggleNoNickname = () => {
    soundEngine.unlock();
    soundEngine.play('boing');
    const next = !noNeedNickname;
    setNoNeedNickname(next);
    if (next) {
      setNicknamesRaw('');
    }
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const parsedNicknames = noNeedNickname ? [] : parseNicknames(nicknamesRaw);

    if (!trimmedName || (!noNeedNickname && parsedNicknames.length === 0) || !gender) {
      soundEngine.unlock();
      soundEngine.play('bonk');
      setError(
        'Trying to sneak past security? Enter your real name, enter a nickname (or click "No Need Nickname"), and select your gender first!'
      );
      return;
    }

    const appEmbarrassingNickname =
      initialProfile?.appEmbarrassingNickname || pickEmbarrassingNickname();

    setError(null);
    onStart({
      name: trimmedName,
      nicknames: parsedNicknames,
      appEmbarrassingNickname,
      noNeedNickname,
      preferNameMode: initialProfile?.preferNameMode ?? 'mix',
      preferredLanguage,
      gender,
      toneMode: gender === 'girl' ? toneMode : 'roast',
    });
  };

  const genderOptions: Array<{ id: UserGender; label: string }> = [
    { id: 'girl', label: 'Girl' },
    { id: 'boy', label: 'Boy' },
    { id: 'other', label: 'Other' },
  ];

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4 sm:p-8 bg-[#f3f2ec]">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-2xl bg-white border-2 border-[#111318] shadow-[6px_6px_0px_#111318] rounded-xl p-6 sm:p-10"
      >
        <div className="flex items-center gap-3 mb-5">
          <svg
            viewBox="0 0 44 44"
            className="w-11 h-11 shrink-0"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="40"
              height="40"
              rx="10"
              fill="#FF2E54"
              stroke="#111318"
              strokeWidth="2.5"
            />
            <path
              d="M13 15L19 19L13 23M31 15L25 19L31 23"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M15 30C18 26.5 26 26.5 29 30"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
              Department of Unnecessary Friction
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111318]">
              Vexation
            </h1>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111318] leading-tight mb-2 [text-wrap:balance]">
          Prove you are smarter than a damp toaster in 5 easy steps.
        </h2>

        <p className="text-sm text-[#3b404c] leading-relaxed mb-6">
          First, tell us who we are about to embarrass. Your real name and nicknames will be used randomly against you—or skip nicknames and let us invent a shameful one.
        </p>

        <div className="space-y-4 mb-6 p-4 sm:p-5 rounded-xl bg-[#f9f8f4] border border-[#111318]/20">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="user-name"
                className="block text-xs font-bold text-[#111318] mb-1.5"
              >
                Your Real Name
              </label>
              <input
                id="user-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g. Ananya, Priya, Rahul"
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border-2 border-[#111318] rounded-lg text-[#111318] placeholder:text-[#8c92a0] focus:outline-none focus:ring-2 focus:ring-[#FF2E54]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor="user-nicknames"
                  className="block text-xs font-bold text-[#111318]"
                >
                  Real Original Nicknames
                </label>
                <button
                  type="button"
                  onClick={handleToggleNoNickname}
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
                id="user-nicknames"
                type="text"
                disabled={noNeedNickname}
                value={noNeedNickname ? 'Auto-assigning embarrassing nickname...' : nicknamesRaw}
                onChange={(e) => {
                  setNicknamesRaw(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g. Pinky, Bujji, Pappu (comma separated)"
                className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm border-2 border-[#111318] rounded-lg placeholder:text-[#8c92a0] focus:outline-none focus:ring-2 focus:ring-[#FF2E54] ${
                  noNeedNickname
                    ? 'bg-[#FFF0F3] text-[#B91C1C] font-semibold cursor-not-allowed'
                    : 'bg-white text-[#111318]'
                }`}
              />
              {noNeedNickname && (
                <p className="text-[11px] font-medium text-[#B91C1C] mt-1">
                  Bold mistake! We will invent an embarrassing nickname and call you only by it until you confess your real one in Settings.
                </p>
              )}
            </div>
          </div>

          <div>
            <span
              id="gender-label"
              className="block text-xs font-bold text-[#111318] mb-1.5"
            >
              Gender (Boy/Other runs Roast Mode · Girl can pick Flirt or Roast Mode)
            </span>
            <div
              role="radiogroup"
              aria-labelledby="gender-label"
              className="grid grid-cols-3 gap-2"
            >
              {genderOptions.map((opt) => {
                const selected = gender === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => {
                      setGender(opt.id);
                      if (opt.id !== 'girl') {
                        setToneMode('roast');
                      }
                      if (error) setError(null);
                    }}
                    className={`px-3 py-2.5 min-h-[44px] text-sm font-bold rounded-lg border-2 border-[#111318] transition-colors cursor-pointer ${
                      selected
                        ? opt.id === 'girl'
                          ? 'bg-[#E11D8D] text-white'
                          : 'bg-[#111318] text-white'
                        : 'bg-white text-[#111318] hover:bg-[#f3f2ec]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {gender && (
            <div>
              <span
                id="tone-mode-label"
                className="block text-xs font-bold text-[#111318] mb-1.5"
              >
                Time-Pass Vibe Mode
              </span>
              {gender === 'girl' ? (
                <div
                  role="radiogroup"
                  aria-labelledby="tone-mode-label"
                  className="grid grid-cols-2 gap-2"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={toneMode === 'flirt'}
                    data-testid="start-mode-flirt"
                    onClick={() => setToneMode('flirt')}
                    className={`px-3 py-2.5 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] transition-colors cursor-pointer ${
                      toneMode === 'flirt'
                        ? 'bg-[#E11D8D] text-white'
                        : 'bg-white text-[#111318] hover:bg-[#FFF5FA]'
                    }`}
                  >
                    Flirt Mode (Cute &amp; Chill)
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={toneMode === 'roast'}
                    data-testid="start-mode-roast"
                    onClick={() => setToneMode('roast')}
                    className={`px-3 py-2.5 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] transition-colors cursor-pointer ${
                      toneMode === 'roast'
                        ? 'bg-[#111318] text-white'
                        : 'bg-white text-[#111318] hover:bg-[#f3f2ec]'
                    }`}
                  >
                    Roast Mode Only
                  </button>
                </div>
              ) : (
                <div
                  data-testid="start-mode-locked-roast"
                  className="px-3.5 py-2.5 rounded-lg border-2 border-[#111318] bg-[#f3f2ec] text-xs font-bold text-[#111318]"
                >
                  Roast Mode Only · Light comedy roasts &amp; fun challenges (flirting is off)
                </div>
              )}
            </div>
          )}

          <div>
            <span
              id="lang-label"
              className="block text-xs font-bold text-[#111318] mb-1.5"
            >
              Roast, Popups &amp; Flirt Language
            </span>
            <div
              role="radiogroup"
              aria-labelledby="lang-label"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2"
            >
              {(
                [
                  { id: 'mixed', label: 'All Mixed' },
                  { id: 'english', label: 'English' },
                  { id: 'telugu', label: 'Telugu · English' },
                  { id: 'hindi', label: 'Hindi · English' },
                ] as Array<{ id: FlirtLanguage; label: string }>
              ).map((opt) => {
                const selected = preferredLanguage === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setPreferredLanguage(opt.id)}
                    className={`px-2.5 py-2 min-h-[42px] text-xs font-bold rounded-lg border-2 border-[#111318] transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#FF2E54] text-white'
                        : 'bg-white text-[#111318] hover:bg-[#f3f2ec]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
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

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#111318]/15 mb-6 text-sm">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-5 h-5 text-[#FF2E54] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#111318]">Dodging Controls</p>
              <p className="text-[#525866] text-xs mt-0.5">
                Buttons relocate themselves when they judge your cursor.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Volume2 className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#111318]">Surprise Audio</p>
              <p className="text-[#525866] text-xs mt-0.5">
                Random horns, sirens, and dial-up nostalgia bursts.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Sparkles className="w-5 h-5 text-[#E11D8D] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#111318]">Flirt or Roast Vibes</p>
              <p className="text-[#525866] text-xs mt-0.5">
                Chill English, Telugu &amp; Hindi compliments or pure roast mode.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="submit"
            data-start="true"
            className="px-6 py-3.5 min-h-[48px] bg-[#FF2E54] hover:bg-[#e01e43] active:translate-y-0.5 text-white font-bold text-base rounded-lg border-2 border-[#111318] shadow-[4px_4px_0px_#111318] transition-transform cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111318]"
          >
            Begin Verification
          </button>

          <p className="text-xs text-[#525866]">
            Sound effects activate on click · Editable anytime in Settings
          </p>
        </div>
      </form>
    </main>
  );
};
