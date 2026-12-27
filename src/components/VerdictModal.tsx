import React from 'react';
import { Award, RotateCcw, Infinity as InfinityIcon, CheckCircle2, Link2 } from 'lucide-react';
import {
  ACHIEVEMENT_DEFS,
  getVerdictSummary,
  isFlirtEligible,
  UserProfile,
} from '../engine/chaosEngine';

interface VerdictModalProps {
  userProfile: UserProfile;
  iq: number;
  clicks: number;
  popupsSurvived: number;
  flirtsReceived: number;
  completedAllSteps: boolean;
  totalClicksAllTime: number;
  bestPopupsInRun: number;
  unlockedAchievements: string[];
  onContinueEndless: () => void;
  onOpenPrankBuilder: () => void;
  onRestart: () => void;
}

export const VerdictModal: React.FC<VerdictModalProps> = ({
  userProfile,
  iq,
  clicks,
  popupsSurvived,
  flirtsReceived,
  completedAllSteps,
  totalClicksAllTime,
  bestPopupsInRun,
  unlockedAchievements,
  onContinueEndless,
  onOpenPrankBuilder,
  onRestart,
}) => {
  const summary = getVerdictSummary(iq, clicks, popupsSurvived, completedAllSteps);
  const girlMode = isFlirtEligible(userProfile.gender, userProfile.toneMode);
  const displayNickname =
    userProfile.noNeedNickname || userProfile.nicknames.length === 0
      ? userProfile.appEmbarrassingNickname
      : userProfile.nicknames[0];

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4 sm:p-8 bg-[#f3f2ec]">
      <div
        role="dialog"
        aria-label="Final Rage Report"
        className="w-full max-w-2xl bg-white border-2 border-[#111318] shadow-[6px_6px_0px_#111318] rounded-xl p-6 sm:p-10"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-[#FF2E54] border-2 border-[#111318] flex items-center justify-center text-white shrink-0">
            <Award className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
              {completedAllSteps ? 'Trial Survived' : 'Early Surrender'} · {userProfile.name} ({displayNickname})
            </p>
            <h2 className="text-2xl font-extrabold text-[#111318]">{summary.headline}</h2>
          </div>
        </div>

        <p className="text-sm text-[#3b404c] leading-relaxed mb-6">{summary.subline}</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          <div className="p-3 rounded-lg bg-[#f3f2ec] border border-[#111318]/20">
            <p className="text-xs text-[#525866]">Final Est. IQ</p>
            <p className="text-xl font-bold font-mono-num text-[#111318] mt-0.5">{iq}</p>
          </div>
          <div className="p-3 rounded-lg bg-[#f3f2ec] border border-[#111318]/20">
            <p className="text-xs text-[#525866]">Clicks Wasted</p>
            <p className="text-xl font-bold font-mono-num text-[#111318] mt-0.5">{clicks}</p>
          </div>
          <div className="p-3 rounded-lg bg-[#f3f2ec] border border-[#111318]/20">
            <p className="text-xs text-[#525866]">Popups Endured</p>
            <p className="text-xl font-bold font-mono-num text-[#FF2E54] mt-0.5">{popupsSurvived}</p>
          </div>
          <div className="p-3 rounded-lg bg-[#f3f2ec] border border-[#111318]/20">
            <p className="text-xs text-[#525866]">{girlMode ? 'Chill Flirts' : 'Roast DMs'}</p>
            <p className="text-xl font-bold font-mono-num text-[#E11D8D] mt-0.5">{flirtsReceived}</p>
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-[#f9f8f4] border border-[#111318]/15 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525866] font-mono-num mb-2">
            <span>All-Time Clicks: <strong className="text-[#111318]">{totalClicksAllTime}</strong></span>
            <span>Best Popups Run: <strong className="text-[#FF2E54]">{bestPopupsInRun}</strong></span>
            <span>Badges: <strong className="text-[#111318]">{unlockedAchievements.length}/{ACHIEVEMENT_DEFS.length}</strong></span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {ACHIEVEMENT_DEFS.map((ach) => {
              const unlocked = unlockedAchievements.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className={`flex items-center gap-2 text-xs ${
                    unlocked ? 'text-[#111318] font-semibold' : 'text-[#8c92a0]'
                  }`}
                >
                  <CheckCircle2
                    className={`w-3.5 h-3.5 shrink-0 ${
                      unlocked ? 'text-[#16A34A]' : 'text-[#cbd5e1]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{ach.title}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={onContinueEndless}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] bg-[#FF2E54] hover:bg-[#e01e43] text-white font-bold text-sm rounded-lg border-2 border-[#111318] shadow-[4px_4px_0px_#111318] cursor-pointer whitespace-nowrap"
          >
            <InfinityIcon className="w-4 h-4" aria-hidden="true" />
            <span>Continue Endless Mode (+100% Patience)</span>
          </button>

          <button
            type="button"
            onClick={onOpenPrankBuilder}
            className="inline-flex items-center justify-center gap-2 px-4 py-3.5 min-h-[48px] bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] font-bold text-sm rounded-lg border-2 border-[#111318] shadow-[4px_4px_0px_#111318] cursor-pointer whitespace-nowrap"
          >
            <Link2 className="w-4 h-4" aria-hidden="true" />
            <span>Troll A Friend</span>
          </button>

          <button
            type="button"
            data-start="true"
            onClick={onRestart}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] bg-[#111318] hover:bg-[#272a34] text-white font-bold text-sm rounded-lg border-2 border-[#111318] shadow-[4px_4px_0px_#FF2E54] cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Suffer Again</span>
          </button>
        </div>
      </div>
    </main>
  );
};
