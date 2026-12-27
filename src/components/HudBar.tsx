import React from 'react';
import { Volume2, VolumeX, RotateCcw, Settings, Link2 } from 'lucide-react';
import { ChaosLevel } from '../engine/chaosEngine';

interface HudBarProps {
  patience: number;
  iq: number;
  popupCount: number;
  flirtCount: number;
  dmLabel?: string;
  chaosLevel: ChaosLevel;
  muted: boolean;
  onChaosLevelChange: (level: ChaosLevel) => void;
  onToggleMute: () => void;
  onOpenSettings: () => void;
  onOpenPrankBuilder: () => void;
  onFinishNow: () => void;
}

export const HudBar: React.FC<HudBarProps> = ({
  patience,
  iq,
  popupCount,
  flirtCount,
  dmLabel = 'Flirts',
  chaosLevel,
  muted,
  onChaosLevelChange,
  onToggleMute,
  onOpenSettings,
  onOpenPrankBuilder,
  onFinishNow,
}) => {
  const levels: Array<{ id: ChaosLevel; label: string }> = [
    { id: 'mild', label: 'Mild' },
    { id: 'unhinged', label: 'Unhinged' },
    { id: 'impossible', label: 'Impossible' },
    { id: 'nuclear', label: 'Nuclear' },
  ];

  return (
    <header className="sticky top-0 z-30 w-full bg-white border-b-2 border-[#111318] px-3 sm:px-6 py-2.5">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-4">
          <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-[#111318] whitespace-nowrap">
            Vexation
          </span>
          <div className="hidden lg:flex items-center gap-3 text-xs text-[#525866] font-mono-num">
            <span>
              Patience <strong className="text-[#111318]">{patience}%</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Est. IQ <strong className="text-[#111318]">{iq}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Popups <strong className="text-[#FF2E54]">{popupCount}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {dmLabel} <strong className="text-[#E11D8D]">{flirtCount}</strong>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="hidden sm:flex items-center bg-[#f3f2ec] border border-[#111318]/20 rounded-lg p-0.5"
            role="group"
            aria-label="Chaos intensity"
          >
            {levels.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onChaosLevelChange(lvl.id)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  chaosLevel === lvl.id
                    ? lvl.id === 'nuclear'
                      ? 'bg-[#FF2E54] text-white'
                      : 'bg-[#111318] text-white'
                    : 'text-[#525866] hover:text-[#111318]'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            data-testid="prank-link-btn"
            onClick={onOpenPrankBuilder}
            aria-label="Create custom friend prank link"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border-2 border-[#111318] bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] cursor-pointer whitespace-nowrap"
          >
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Troll Friend</span>
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Profile and nickname settings"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border-2 border-[#111318] bg-white hover:bg-[#f3f2ec] text-[#111318] cursor-pointer whitespace-nowrap"
          >
            <Settings className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Settings</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute annoying sounds' : 'Mute annoying sounds'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border-2 border-[#111318] bg-white hover:bg-[#f3f2ec] text-[#111318] cursor-pointer whitespace-nowrap"
          >
            {muted ? (
              <VolumeX className="w-4 h-4 text-[#FF2E54]" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#111318]" aria-hidden="true" />
            )}
            <span className="hidden md:inline">{muted ? 'Muted' : 'Loud Mode'}</span>
          </button>

          <button
            type="button"
            onClick={onFinishNow}
            aria-label="Rage quit and view report"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border-2 border-[#111318] bg-[#FFF0F3] hover:bg-[#FFE0E7] text-[#B91C1C] cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Rage Quit</span>
          </button>
        </div>
      </div>

      <div className="flex lg:hidden items-center justify-between gap-2 mt-1.5 pt-1.5 border-t border-[#111318]/10 text-[11px] font-mono-num text-[#525866]">
        <span>
          Patience <strong className="text-[#111318]">{patience}%</strong>
        </span>
        <span>
          IQ <strong className="text-[#111318]">{iq}</strong>
        </span>
        <span>
          Popups <strong className="text-[#FF2E54]">{popupCount}</strong>
        </span>
        <span>
          {dmLabel} <strong className="text-[#E11D8D]">{flirtCount}</strong>
        </span>
      </div>
    </header>
  );
};
