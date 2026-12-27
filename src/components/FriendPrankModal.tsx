import React, { useState, useEffect } from 'react';
import { Link2, Copy, Check, X, Globe } from 'lucide-react';
import {
  buildPrankUrl,
  FlirtLanguage,
  parseNicknames,
  resolveShareBaseUrl,
  ToneMode,
  UserGender,
  UserProfile,
} from '../engine/chaosEngine';
import { soundEngine } from '../engine/soundEngine';

interface FriendPrankModalProps {
  currentProfile: UserProfile;
  onClose: () => void;
}

const SHARE_URL_STORAGE_KEY = 'vexation_share_base_url';

export const FriendPrankModal: React.FC<FriendPrankModalProps> = ({
  currentProfile,
  onClose,
}) => {
  const [friendName, setFriendName] = useState('');
  const [friendNicknames, setFriendNicknames] = useState('');
  const [noNeedNickname, setNoNeedNickname] = useState(false);
  const [gender, setGender] = useState<UserGender>('boy');
  const [toneMode, setToneMode] = useState<ToneMode>('flirt');
  const [language, setLanguage] = useState<FlirtLanguage>(currentProfile.preferredLanguage);
  const [copied, setCopied] = useState(false);

  const [shareBaseUrl, setShareBaseUrl] = useState<string>(() => {
    if (typeof window === 'undefined') return 'http://localhost:3000';
    try {
      const saved = window.localStorage.getItem(SHARE_URL_STORAGE_KEY);
      const envUrl =
        (import.meta.env as Record<string, string | undefined>).PUBLIC_APP_URL ||
        (import.meta.env as Record<string, string | undefined>).APP_URL ||
        (import.meta.env as Record<string, string | undefined>).VITE_PUBLIC_APP_URL;
      return resolveShareBaseUrl(saved, envUrl, window.location.origin);
    } catch {
      return window.location.origin;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(SHARE_URL_STORAGE_KEY, shareBaseUrl);
    } catch {
      // Ignore storage errors
    }
  }, [shareBaseUrl]);

  const generatedUrl = buildPrankUrl(shareBaseUrl, {
    name: friendName.trim() || 'Bestie',
    nicknames: parseNicknames(friendNicknames),
    noNeedNickname,
    gender,
    language,
    toneMode: gender === 'girl' ? toneMode : 'roast',
  });

  const handleCopy = async () => {
    soundEngine.unlock();
    soundEngine.play('boing');
    try {
      await navigator.clipboard.writeText(generatedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
    }
  };

  return (
    <div
      data-testid="friend-prank-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Create Custom Friend Prank Link"
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-[#111318]/65"
    >
      <div className="w-full max-w-lg bg-white border-2 border-[#111318] shadow-[6px_6px_0px_#111318] rounded-xl p-4 sm:p-6 max-h-[92vh] overflow-y-auto space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#111318]/15">
          <div className="flex items-center gap-2">
            <Link2 className="w-5 h-5 text-[#FF2E54]" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-extrabold text-[#111318]">
              Troll A Friend · Custom Prank Link
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close prank link builder"
            className="w-9 h-9 flex items-center justify-center rounded-md border border-[#111318] bg-white hover:bg-[#F4F2EC] text-[#111318] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-xs text-[#525866] leading-snug">
          Preload your friend&apos;s real name, nickname, gender, and language. Paste your deployed Vercel URL below so share links point directly to your live Vercel deployment!
        </p>

        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <label htmlFor="share-base-url-input" className="block text-xs font-bold text-[#111318]">
              Vercel Deployed URL / Share Base URL
            </label>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  setShareBaseUrl(window.location.origin);
                }
              }}
              className="text-[10px] font-bold text-[#FF2E54] hover:underline cursor-pointer"
            >
              Reset to Current Origin
            </button>
          </div>
          <div className="relative flex items-center">
            <Globe className="absolute left-3 w-4 h-4 text-[#525866]" aria-hidden="true" />
            <input
              id="share-base-url-input"
              type="url"
              value={shareBaseUrl}
              onChange={(e) => setShareBaseUrl(e.target.value)}
              placeholder="https://your-app.vercel.app"
              className="w-full pl-9 pr-3 py-2 min-h-[42px] text-xs font-mono-num bg-[#F8F7F2] border-2 border-[#111318] rounded-lg text-[#111318]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="prank-friend-name" className="block text-xs font-bold text-[#111318] mb-1">
              Friend&apos;s Name
            </label>
            <input
              id="prank-friend-name"
              type="text"
              value={friendName}
              onChange={(e) => setFriendName(e.target.value)}
              placeholder="e.g. Karthik, Sneha"
              className="w-full px-3 py-2 min-h-[42px] text-sm bg-white border-2 border-[#111318] rounded-lg text-[#111318]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <label htmlFor="prank-friend-nick" className="block text-xs font-bold text-[#111318]">
                Friend&apos;s Nickname
              </label>
              <button
                type="button"
                onClick={() => setNoNeedNickname((v) => !v)}
                className={`px-1.5 py-0.5 text-[10px] font-bold rounded border border-[#111318] cursor-pointer ${
                  noNeedNickname ? 'bg-[#FF2E54] text-white' : 'bg-white text-[#111318]'
                }`}
              >
                Auto Embarrass
              </button>
            </div>
            <input
              id="prank-friend-nick"
              type="text"
              disabled={noNeedNickname}
              value={noNeedNickname ? 'App will assign shameful nickname' : friendNicknames}
              onChange={(e) => setFriendNicknames(e.target.value)}
              placeholder="e.g. Bujji, Chintu"
              className="w-full px-3 py-2 min-h-[42px] text-sm bg-white border-2 border-[#111318] rounded-lg text-[#111318] disabled:bg-[#FFF0F3] disabled:text-[#B91C1C]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <span className="block text-xs font-bold text-[#111318] mb-1">Friend&apos;s Gender</span>
            <div className="grid grid-cols-3 gap-1.5">
              {(['girl', 'boy', 'other'] as UserGender[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setGender(g);
                    if (g !== 'girl') setToneMode('roast');
                  }}
                  className={`py-2 min-h-[40px] text-xs font-bold rounded-lg border-2 border-[#111318] capitalize cursor-pointer ${
                    gender === g
                      ? g === 'girl'
                        ? 'bg-[#E11D8D] text-white'
                        : 'bg-[#111318] text-white'
                      : 'bg-white text-[#111318]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
            {gender === 'girl' && (
              <div className="grid grid-cols-2 gap-1.5 mt-2">
                <button
                  type="button"
                  onClick={() => setToneMode('flirt')}
                  className={`py-1.5 text-[11px] font-bold rounded border border-[#111318] cursor-pointer ${
                    toneMode === 'flirt' ? 'bg-[#E11D8D] text-white' : 'bg-white text-[#111318]'
                  }`}
                >
                  Flirt Mode
                </button>
                <button
                  type="button"
                  onClick={() => setToneMode('roast')}
                  className={`py-1.5 text-[11px] font-bold rounded border border-[#111318] cursor-pointer ${
                    toneMode === 'roast' ? 'bg-[#111318] text-white' : 'bg-white text-[#111318]'
                  }`}
                >
                  Roast Mode
                </button>
              </div>
            )}
          </div>

          <div>
            <span className="block text-xs font-bold text-[#111318] mb-1">Roast Language</span>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'mixed', label: 'Mixed' },
                  { id: 'english', label: 'English' },
                  { id: 'telugu', label: 'Telugu' },
                  { id: 'hindi', label: 'Hindi' },
                ] as Array<{ id: FlirtLanguage; label: string }>
              ).map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLanguage(l.id)}
                  className={`py-1.5 min-h-[38px] text-xs font-bold rounded-lg border-2 border-[#111318] cursor-pointer ${
                    language === l.id ? 'bg-[#FF2E54] text-white' : 'bg-white text-[#111318]'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#F8F7F2] border border-[#111318]/25 space-y-2">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#525866]">
            Preloaded Prank URL
          </span>
          <p
            data-testid="generated-prank-url"
            className="text-xs font-mono-num text-[#111318] break-all select-all"
          >
            {generatedUrl}
          </p>
          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] bg-[#111318] hover:bg-[#272a34] text-white cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-[#4ADE80]" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Prank Link!' : 'Copy Friend Prank Link'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
