import React, { useState } from 'react';
import { Bot, Send, Sparkles, Flame, MessageSquarePlus, AlertCircle, Wand2 } from 'lucide-react';
import { isFlirtEligible, sabotageComebackText, UserProfile } from '../engine/chaosEngine';
import { soundEngine } from '../engine/soundEngine';

interface AiArenaPanelProps {
  userProfile: UserProfile;
  habitCount: number;
  loadingAction: 'roast' | 'popup' | 'flirt' | null;
  lastResponse: string | null;
  lastModelUsed: string | null;
  error: string | null;
  onTriggerAiRoast: (userMessage?: string) => void;
  onTriggerAiPopup: () => void;
  onTriggerAiFlirt: () => void;
}

export const AiArenaPanel: React.FC<AiArenaPanelProps> = ({
  userProfile,
  habitCount,
  loadingAction,
  lastResponse,
  lastModelUsed,
  error,
  onTriggerAiRoast,
  onTriggerAiPopup,
  onTriggerAiFlirt,
}) => {
  const [comeback, setComeback] = useState('');
  const [sabotagedThisDraft, setSabotagedThisDraft] = useState(false);
  const [sabotageNote, setSabotageNote] = useState<string | null>(null);
  const girlMode = isFlirtEligible(userProfile.gender, userProfile.toneMode);
  const busy = loadingAction !== null;

  const handleInputChange = (nextValue: string) => {
    if (!sabotagedThisDraft && nextValue.trim().length >= 22) {
      const { sabotagedText, wasSabotaged } = sabotageComebackText(
        nextValue,
        userProfile.preferredLanguage
      );
      if (wasSabotaged) {
        soundEngine.unlock();
        soundEngine.play('boing');
        setSabotagedThisDraft(true);
        setComeback(sabotagedText);
        setSabotageNote('Autocorrect improved your rude comeback into a polite confession!');
        return;
      }
    }
    if (nextValue.trim().length === 0) {
      setSabotagedThisDraft(false);
    }
    setComeback(nextValue);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = comeback.trim();
    if (!trimmed || busy) return;

    let finalMessage = trimmed;
    if (!sabotagedThisDraft && trimmed.length >= 8) {
      const { sabotagedText, wasSabotaged } = sabotageComebackText(
        trimmed,
        userProfile.preferredLanguage
      );
      if (wasSabotaged) {
        soundEngine.unlock();
        soundEngine.play('boing');
        finalMessage = sabotagedText;
        setSabotageNote(`Autocorrect rewrote your message before sending: "${sabotagedText}"`);
      }
    } else if (!sabotagedThisDraft) {
      setSabotageNote(null);
    }

    onTriggerAiRoast(finalMessage);
    setComeback('');
    setSabotagedThisDraft(false);
  };

  return (
    <section
      aria-label="Gemini AI Roast Arena"
      className="bg-white border-2 border-[#111318] shadow-[4px_4px_0px_#111318] rounded-xl p-4 sm:p-5 flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#111318]/15">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-[#FF2E54] shrink-0" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-bold text-[#111318]">
              AI Comeback &amp; Chaos Generator
            </h3>
            <p className="text-xs text-[#525866]">
              Remembers {habitCount} {habitCount === 1 ? 'confession' : 'confessions'} · Autocorrect trap active
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={busy}
            onClick={() => onTriggerAiRoast()}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border border-[#111318] bg-[#FFF0F3] hover:bg-[#FFE0E7] disabled:opacity-50 text-[#B91C1C] cursor-pointer whitespace-nowrap"
          >
            <Flame className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{loadingAction === 'roast' ? 'Roasting...' : 'AI Roast'}</span>
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={onTriggerAiPopup}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border border-[#111318] bg-[#FEF3C7] hover:bg-[#FDE68A] disabled:opacity-50 text-[#92400E] cursor-pointer whitespace-nowrap"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{loadingAction === 'popup' ? 'Brewing...' : 'AI Popup'}</span>
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={onTriggerAiFlirt}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border border-[#111318] disabled:opacity-50 cursor-pointer whitespace-nowrap ${
              girlMode
                ? 'bg-[#FFF5FA] hover:bg-[#FCE7F3] text-[#9D174D]'
                : 'bg-[#f3f2ec] hover:bg-[#e7e5dc] text-[#111318]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {loadingAction === 'flirt'
                ? 'Generating...'
                : girlMode
                  ? 'AI Flirt'
                  : 'AI Bouncer'}
            </span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          data-testid="comeback-input"
          value={comeback}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder="Type an angry comeback to argue with AI..."
          aria-label="Type a comeback to argue with AI"
          className="flex-1 px-3.5 py-2 min-h-[44px] text-sm bg-[#f9f8f4] border-2 border-[#111318] rounded-lg text-[#111318] placeholder:text-[#8c92a0] focus:outline-none focus:ring-2 focus:ring-[#FF2E54]"
        />
        <button
          type="submit"
          disabled={busy || comeback.trim().length === 0}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[44px] text-xs font-bold rounded-lg border-2 border-[#111318] bg-[#111318] hover:bg-[#272a34] disabled:opacity-50 text-white cursor-pointer whitespace-nowrap"
        >
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{loadingAction === 'roast' ? 'Clapping Back...' : 'Argue With AI'}</span>
        </button>
      </form>

      {sabotageNote && (
        <div
          data-testid="autocorrect-notice"
          className="flex items-start gap-2 p-2.5 rounded-lg bg-[#FEF3C7] border border-[#111318]/30 text-xs font-semibold text-[#92400E]"
        >
          <Wand2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{sabotageNote}</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 p-2.5 rounded-lg bg-[#FFF0F3] border border-[#FF2E54] text-xs font-semibold text-[#B91C1C]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {lastResponse && !error && (
        <div className="p-3 rounded-lg bg-[#f9f8f4] border border-[#111318]/20 text-xs sm:text-sm font-medium text-[#111318] leading-snug">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF2E54] block mb-0.5">
            AI Verdict{lastModelUsed ? ` · ${lastModelUsed}` : ''}
          </span>
          {lastResponse}
        </div>
      )}
    </section>
  );
};
