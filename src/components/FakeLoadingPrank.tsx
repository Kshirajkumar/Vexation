import React, { useEffect, useState } from 'react';
import { Loader2, Laugh } from 'lucide-react';
import {
  DEFAULT_TIMEPASS_FIRST_SECONDS,
  DEFAULT_TIMEPASS_SECOND_SECONDS,
  getTimePassRevealMessage,
  UserProfile,
} from '../engine/chaosEngine';
import { soundEngine } from '../engine/soundEngine';

interface FakeLoadingPrankProps {
  userProfile: UserProfile;
  firstSeconds?: number;
  secondSeconds?: number;
  onComplete: () => void;
}

export const FakeLoadingPrank: React.FC<FakeLoadingPrankProps> = ({
  userProfile,
  firstSeconds = DEFAULT_TIMEPASS_FIRST_SECONDS,
  secondSeconds = DEFAULT_TIMEPASS_SECOND_SECONDS,
  onComplete,
}) => {
  const [stage, setStage] = useState<'first' | 'second' | 'reveal'>('first');
  const [secondsLeft, setSecondsLeft] = useState<number>(firstSeconds);
  const [revealCopy] = useState(() => getTimePassRevealMessage(userProfile));

  useEffect(() => {
    if (stage === 'reveal') return;
    if (secondsLeft <= 0) {
      if (stage === 'first') {
        soundEngine.play('boing');
        setStage('second');
        setSecondsLeft(secondSeconds);
      } else {
        soundEngine.play('trombone');
        setStage('reveal');
      }
      return;
    }

    const timerId = window.setTimeout(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [secondsLeft, secondSeconds, stage]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Important Loading Screen"
      className="fixed inset-0 z-[110] bg-white flex flex-col items-center justify-center p-6 text-center"
    >
      {stage !== 'reveal' ? (
        <div className="w-full max-w-md space-y-5">
          <Loader2
            className="w-12 h-12 mx-auto text-[#111318] animate-spin"
            aria-hidden="true"
          />
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF2E54]">
            {stage === 'first'
              ? 'Loading Secret Result... Please Do Not Blink'
              : 'Loading Timer Completed! Preparing Final Surprise...'}
          </p>
          <p className="text-4xl font-extrabold font-mono-num text-[#111318]">
            {secondsLeft}s
          </p>
          <div className="w-full h-3 bg-[#f3f2ec] border border-[#111318] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FF2E54] transition-all duration-700"
              style={{
                width: `${
                  stage === 'first'
                    ? ((firstSeconds - secondsLeft) / Math.max(1, firstSeconds)) * 100
                    : ((secondSeconds - secondsLeft) / Math.max(1, secondSeconds)) * 100
                }%`,
              }}
            />
          </div>
          <p className="text-xs text-[#525866]">
            {stage === 'first'
              ? 'Calculating your genuine IQ upgrade...'
              : 'First loading timer completed! Running 5-second verification countdown...'}
          </p>
        </div>
      ) : (
        <div className="w-full max-w-lg bg-[#f9f8f4] border-2 border-[#111318] shadow-[6px_6px_0px_#111318] rounded-xl p-6 sm:p-8 space-y-4">
          <div className="w-12 h-12 mx-auto rounded-lg bg-[#FEF3C7] border-2 border-[#111318] flex items-center justify-center">
            <Laugh className="w-6 h-6 text-[#111318]" aria-hidden="true" />
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#111318] leading-snug">
            {revealCopy.headline}
          </h2>
          <p className="text-sm text-[#3b404c] leading-relaxed">{revealCopy.message}</p>
          <button
            type="button"
            onClick={onComplete}
            className="w-full sm:w-auto px-6 py-3 min-h-[44px] text-sm font-bold rounded-lg border-2 border-[#111318] bg-[#FF2E54] hover:bg-[#e01e43] text-white shadow-[3px_3px_0px_#111318] cursor-pointer"
          >
            Back To The Pain Page
          </button>
        </div>
      )}
    </div>
  );
};
