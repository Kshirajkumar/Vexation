import React, { useEffect, useState } from 'react';
import { BatteryWarning, Smartphone, Wrench, X } from 'lucide-react';
import { pickCallName, UserProfile } from '../engine/chaosEngine';
import { soundEngine } from '../engine/soundEngine';

export type PrankOverlayKind = 'battery' | 'cracked';

interface PrankOverlayModalProps {
  kind: PrankOverlayKind;
  userProfile: UserProfile;
  onPunishAndClose: (kind: PrankOverlayKind, wasTricked: boolean) => void;
}

export const PrankOverlayModal: React.FC<PrankOverlayModalProps> = ({
  kind,
  userProfile,
  onPunishAndClose,
}) => {
  const [batterySec, setBatterySec] = useState(5);
  const [revealed, setRevealed] = useState(false);
  const [callName] = useState(() => pickCallName(userProfile));

  useEffect(() => {
    if (kind !== 'battery' || revealed) return;
    if (batterySec <= 0) {
      soundEngine.play('trombone');
      setRevealed(true);
      return;
    }
    const id = window.setTimeout(() => {
      soundEngine.play('buzzer');
      setBatterySec((s) => s - 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [batterySec, kind, revealed]);

  const getBatteryCopy = () => {
    if (userProfile.preferredLanguage === 'telugu') {
      return {
        headline: '1% BATTERY! PHONE OFF AVUTUNDI!',
        sub: `${callName}, inka ${batterySec} seconds lo nee device shut down avuthundi!`,
        revealTitle: 'HAHA PRANK! Battery 100% Safe Ra!',
        revealBody: `${callName}, okka second kooda panic aipoyava? Phone battery baane undi — kani nee tension chusi full comedy vachindi!`,
      };
    }
    if (userProfile.preferredLanguage === 'hindi') {
      return {
        headline: '1% BATTERY! PHONE BAND HONE WALA HAI!',
        sub: `${callName}, sirf ${batterySec} second mein device shut down ho jayega!`,
        revealTitle: 'HAHA PRANK! Battery Bilkul Theek Hai!',
        revealBody: `${callName}, sach mein darr gaya kya? Phone ki battery safe hai — bas tera reaction dekhna tha!`,
      };
    }
    return {
      headline: '1% BATTERY CRITICAL · SHUTTING DOWN',
      sub: `${callName}, saving your cringe search history before emergency power-off in ${batterySec}s...`,
      revealTitle: 'HAHA PRANK! Your Battery Is Totally Fine!',
      revealBody: `Relax ${callName}! Nothing is shutting down — we just wanted to see your heart rate spike.`,
    };
  };

  if (kind === 'cracked') {
    return (
      <div
        data-testid="cracked-screen-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Screen Crack Prank"
        className="fixed inset-0 z-[105] pointer-events-auto flex items-end sm:items-center justify-center p-4"
      >
        <svg
          viewBox="0 0 800 800"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="fixed inset-0 w-full h-full pointer-events-none opacity-85"
        >
          <path
            d="M410 380 L250 120 M410 380 L610 80 M410 380 L760 310 M410 380 L670 690 M410 380 L190 730 M410 380 L40 420 M250 120 L180 30 M250 120 L340 45 M610 80 L590 10 M670 690 L770 760 M190 730 L90 790 M410 380 L310 280 L210 260"
            stroke="#111318"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M412 382 L252 122 M412 382 L612 82 M412 382 L762 312 M412 382 L672 692 M412 382 L192 732 M412 382 L42 422"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        <div className="relative z-10 w-full max-w-md bg-white border-2 border-[#111318] shadow-[6px_6px_0px_#111318] rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#FF2E54]">
              <Smartphone className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h3 className="text-sm sm:text-base font-extrabold text-[#111318]">
                Screen Glass Cracked From Rage Tapping!
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onPunishAndClose('cracked', false)}
              aria-label="Close cracked screen prank"
              className="w-8 h-8 flex items-center justify-center rounded border border-[#111318] bg-white hover:bg-[#f3f2ec] text-[#111318] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <p className="text-xs sm:text-sm text-[#3b404c] leading-snug">
            {callName}, you tapped so aggressively you just shattered your display glass! Tap below to run emergency screen repair.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.play('cascade');
                onPunishAndClose('cracked', true);
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] bg-[#FF2E54] hover:bg-[#e01e43] text-white cursor-pointer"
            >
              <Wrench className="w-4 h-4" aria-hidden="true" />
              <span>Repair Screen (Free)</span>
            </button>
            <button
              type="button"
              onClick={() => onPunishAndClose('cracked', false)}
              className="px-4 py-2.5 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] bg-white hover:bg-[#f3f2ec] text-[#111318] cursor-pointer"
            >
              Wait, It Is Fake
            </button>
          </div>
        </div>
      </div>
    );
  }

  const batteryCopy = getBatteryCopy();

  return (
    <div
      data-testid="fake-battery-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Fake Low Battery Alert"
      className="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-[#111318]/80"
    >
      <div className="w-full max-w-md bg-white border-2 border-[#111318] shadow-[6px_6px_0px_#FF2E54] rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#111318]/15">
          <div className="flex items-center gap-2 text-[#FF2E54]">
            <BatteryWarning className="w-6 h-6 shrink-0" aria-hidden="true" />
            <h2 className="text-sm sm:text-base font-extrabold text-[#111318]">
              {revealed ? batteryCopy.revealTitle : batteryCopy.headline}
            </h2>
          </div>
          {revealed && (
            <button
              type="button"
              onClick={() => onPunishAndClose('battery', false)}
              aria-label="Dismiss prank"
              className="w-8 h-8 flex items-center justify-center rounded border border-[#111318] bg-white text-[#111318] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <p className="text-sm font-medium text-[#111318] leading-relaxed">
          {revealed ? batteryCopy.revealBody : batteryCopy.sub}
        </p>

        {!revealed ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.play('horn');
                setRevealed(true);
              }}
              className="px-4 py-3 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] bg-[#FF2E54] hover:bg-[#e01e43] text-white cursor-pointer"
            >
              Enable Emergency Power Saver
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.play('bonk');
                setRevealed(true);
              }}
              className="px-4 py-3 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] bg-[#f3f2ec] hover:bg-[#e7e5dc] text-[#111318] cursor-pointer"
            >
              Cancel Shutdown
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onPunishAndClose('battery', true)}
            className="w-full px-4 py-3 min-h-[44px] text-sm font-bold rounded-lg border-2 border-[#111318] bg-[#111318] hover:bg-[#272a34] text-white cursor-pointer"
          >
            Accept Embarrassment &amp; Continue
          </button>
        )}
      </div>
    </div>
  );
};
