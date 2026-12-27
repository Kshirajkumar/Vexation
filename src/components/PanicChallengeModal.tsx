import React, { useEffect, useState } from 'react';
import { AlarmClock, ShieldAlert } from 'lucide-react';
import {
  getFlirtLanguageLabel,
  PanicChallenge,
} from '../engine/chaosEngine';
import { soundEngine } from '../engine/soundEngine';

interface PanicChallengeModalProps {
  challenge: PanicChallenge;
  onSuccess: () => void;
  onFail: (reason: 'timeout' | 'trap') => void;
}

export const PanicChallengeModal: React.FC<PanicChallengeModalProps> = ({
  challenge,
  onSuccess,
  onFail,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(challenge.durationSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) {
      soundEngine.play('siren');
      onFail('timeout');
      return;
    }
    const id = window.setTimeout(() => {
      soundEngine.play('buzzer');
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [onFail, secondsLeft]);

  return (
    <div
      data-testid="panic-challenge-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Timed Panic Challenge"
      className="fixed inset-0 z-[105] flex items-center justify-center p-3 sm:p-4 bg-[#111318]/75"
    >
      <div className="w-full max-w-md bg-white border-2 border-[#111318] shadow-[6px_6px_0px_#FF2E54] rounded-xl overflow-hidden">
        <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#FF2E54] text-white border-b-2 border-[#111318]">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-extrabold uppercase tracking-wide">
                {challenge.headline}
              </h2>
              <p className="text-[11px] opacity-90">
                Timed Panic · {getFlirtLanguageLabel(challenge.language)}
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#111318] text-white font-mono-num text-sm font-extrabold">
            <AlarmClock className="w-4 h-4 text-[#FEF3C7]" aria-hidden="true" />
            <span>{secondsLeft}s</span>
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          <p className="text-sm font-bold text-[#111318] leading-snug">
            {challenge.instruction}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {challenge.buttons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                data-panic-safe={btn.isSafe ? 'true' : 'false'}
                onClick={() => {
                  soundEngine.unlock();
                  if (btn.isSafe) {
                    soundEngine.play('boing');
                    onSuccess();
                  } else {
                    soundEngine.play('siren');
                    onFail('trap');
                  }
                }}
                className="px-3.5 py-3 min-h-[44px] text-xs font-extrabold rounded-lg border-2 border-[#111318] bg-[#f9f8f4] hover:bg-[#FEF3C7] text-[#111318] cursor-pointer"
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
