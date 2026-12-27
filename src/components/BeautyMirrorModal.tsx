import React, { useEffect, useRef, useState } from 'react';
import { Camera, Sparkles, Flame, X } from 'lucide-react';
import {
  getBeautyMirrorCompliment,
  getBeautyNoRejection,
  UserProfile,
} from '../engine/chaosEngine';
import { soundEngine } from '../engine/soundEngine';

interface BeautyMirrorModalProps {
  userProfile: UserProfile;
  onClose: () => void;
  onRejectReturn: () => void;
}

export const BeautyMirrorModal: React.FC<BeautyMirrorModalProps> = ({
  userProfile,
  onClose,
  onRejectReturn,
}) => {
  const [step, setStep] = useState<'ask' | 'yes' | 'no'>('ask');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [compliment] = useState(() => getBeautyMirrorCompliment(userProfile));
  const [rejection] = useState(() => getBeautyNoRejection(userProfile));

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (step !== 'yes') return;

    let cancelled = false;
    const startCamera = async () => {
      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
      ) {
        setCameraError('Selfie camera API unavailable in this browser.');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch {
        if (!cancelled) {
          setCameraError(
            'Camera permission was denied or unavailable — use your imagination mirror below!'
          );
        }
      }
    };

    startCamera();

    return () => {
      cancelled = true;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, [step]);

  const handleYes = () => {
    soundEngine.unlock();
    soundEngine.play(userProfile.gender === 'girl' ? 'kiss' : 'boing');
    setStep('yes');
  };

  const handleNo = () => {
    soundEngine.unlock();
    soundEngine.play('trombone');
    setStep('no');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Most Beautiful Person In The Universe"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#111318]/70"
    >
      <div className="w-full max-w-lg bg-white border-2 border-[#111318] shadow-[6px_6px_0px_#111318] rounded-xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#111318]/15 mb-4">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-[#E11D8D]" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-extrabold text-[#111318]">
              {step === 'ask'
                ? 'Urgent Universe Question'
                : step === 'yes'
                  ? 'Universe Mirror Unlocked'
                  : 'Denied Compliment · Back To Pain'}
            </h2>
          </div>
          <button
            type="button"
            onClick={step === 'no' ? onRejectReturn : onClose}
            aria-label="Close mirror dialog"
            className="w-8 h-8 flex items-center justify-center rounded-md border border-[#111318] bg-white hover:bg-[#f3f2ec] text-[#111318] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {step === 'ask' && (
          <div className="space-y-5">
            <p className="text-base sm:text-lg font-extrabold text-[#111318] leading-snug">
              Do you want to see the most beautiful person in the world? Noo... universe! Noo... even more than that?!
            </p>
            <p className="text-xs text-[#525866]">
              Warning: Saying Yes activates your front selfie camera. Saying No triggers instant multi-language disrespect.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleYes}
                className="px-4 py-3 min-h-[44px] text-sm font-bold rounded-lg border-2 border-[#111318] bg-[#E11D8D] hover:bg-[#be185d] text-white shadow-[3px_3px_0px_#111318] cursor-pointer"
              >
                Yes, Show Me!
              </button>
              <button
                type="button"
                onClick={handleNo}
                className="px-4 py-3 min-h-[44px] text-sm font-bold rounded-lg border-2 border-[#111318] bg-white hover:bg-[#FFF0F3] text-[#111318] cursor-pointer"
              >
                No, I Don&apos;t Care
              </button>
            </div>
          </div>
        )}

        {step === 'yes' && (
          <div className="space-y-4">
            {cameraError ? (
              <div className="h-52 rounded-lg border-2 border-dashed border-[#111318] bg-[#FFF5FA] flex flex-col items-center justify-center p-4 text-center">
                <Sparkles className="w-8 h-8 text-[#E11D8D] mb-2" aria-hidden="true" />
                <p className="text-xs font-semibold text-[#9D174D]">{cameraError}</p>
              </div>
            ) : (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-60 object-cover rounded-lg border-2 border-[#111318] bg-[#111318] scale-x-[-1]"
              />
            )}

            <div className="p-3.5 rounded-lg bg-[#FFF5FA] border border-[#E11D8D]/40 space-y-1">
              <p className="text-sm font-extrabold text-[#9D174D]">{compliment.headline}</p>
              <p className="text-xs sm:text-sm text-[#111318] leading-snug">
                {compliment.subline}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full px-4 py-3 min-h-[44px] text-sm font-bold rounded-lg border-2 border-[#111318] bg-[#111318] hover:bg-[#272a34] text-white cursor-pointer"
            >
              Okay Stop Blushing, Back To Chaos
            </button>
          </div>
        )}

        {step === 'no' && (
          <div className="space-y-3">
            <div className="p-3.5 rounded-lg bg-[#FFF0F3] border-2 border-[#FF2E54] space-y-2 text-xs sm:text-sm">
              <div className="flex items-center gap-1.5 font-extrabold text-[#B91C1C]">
                <Flame className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Triple-Language Rejection Activated</span>
              </div>
              <p className="font-semibold text-[#111318]">
                <span className="text-[#525866]">English:</span> {rejection.english}
              </p>
              <p className="font-semibold text-[#111318]">
                <span className="text-[#525866]">Hindi · Hinglish:</span> {rejection.hindi}
              </p>
              <p className="font-semibold text-[#111318]">
                <span className="text-[#525866]">Telugu · Tenglish:</span> {rejection.telugu}
              </p>
            </div>

            <button
              type="button"
              onClick={onRejectReturn}
              className="w-full px-4 py-3 min-h-[44px] text-sm font-bold rounded-lg border-2 border-[#111318] bg-[#FF2E54] hover:bg-[#e01e43] text-white shadow-[3px_3px_0px_#111318] cursor-pointer"
            >
              Accept Defeat &amp; Reopen Pain Page
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
