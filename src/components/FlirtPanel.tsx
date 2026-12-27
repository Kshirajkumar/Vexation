import React from 'react';
import { Heart, Bell, MessageCircleHeart, ShieldBan } from 'lucide-react';
import {
  FlirtLanguage,
  FlirtMessage,
  getFlirtLanguageLabel,
  isFlirtEligible,
  UserProfile,
} from '../engine/chaosEngine';

interface FlirtPanelProps {
  userProfile: UserProfile;
  messages: FlirtMessage[];
  unreadCount: number;
  flirtLanguage: FlirtLanguage;
  notificationPermission: NotificationPermission | 'unsupported';
  onLanguageChange: (lang: FlirtLanguage) => void;
  onRequestNotifications: () => void;
  onReactToFlirt: (messageId: string, action: 'cringe' | 'block' | 'accept') => void;
  onTriggerManualFlirt: () => void;
}

const LANGUAGE_TABS: Array<{ id: FlirtLanguage; label: string }> = [
  { id: 'mixed', label: 'All Mixed' },
  { id: 'english', label: 'English' },
  { id: 'telugu', label: 'Telugu' },
  { id: 'hindi', label: 'Hindi' },
];

export const FlirtPanel: React.FC<FlirtPanelProps> = ({
  userProfile,
  messages,
  unreadCount,
  flirtLanguage,
  notificationPermission,
  onLanguageChange,
  onRequestNotifications,
  onReactToFlirt,
  onTriggerManualFlirt,
}) => {
  const latest = messages[0] ?? null;
  const girlMode = isFlirtEligible(userProfile.gender, userProfile.toneMode);

  return (
    <aside
      aria-label={girlMode ? 'Girls-only admirer inbox' : 'Girls-only flirt filter status'}
      className="bg-white border-2 border-[#111318] shadow-[4px_4px_0px_#111318] rounded-xl p-4 sm:p-5 flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#111318]/15">
        <div className="flex items-center gap-2">
          {girlMode ? (
            <MessageCircleHeart className="w-5 h-5 text-[#E11D8D] shrink-0" aria-hidden="true" />
          ) : (
            <ShieldBan className="w-5 h-5 text-[#FF2E54] shrink-0" aria-hidden="true" />
          )}
          <div>
            <h3 className="text-sm font-bold text-[#111318]">
              {girlMode
                ? 'Admirer Inbox · Chill Flirt Mode'
                : userProfile.gender === 'girl'
                  ? 'Roast Mode Active · Flirts Off'
                  : 'Roast Inbox · Roast Mode Only'}
            </h3>
            <p className="text-xs text-[#525866]">
              {girlMode
                ? userProfile.noNeedNickname || userProfile.nicknames.length === 0
                  ? `Friendly compliments for "${userProfile.appEmbarrassingNickname}" (${unreadCount} unread)`
                  : `Friendly compliments for ${userProfile.name} / ${userProfile.nicknames.join(', ')} (${unreadCount} unread)`
                : `Roast-only mode for ${userProfile.name} (${userProfile.gender}) — playful burns only`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {girlMode && notificationPermission === 'default' && (
            <button
              type="button"
              onClick={onRequestNotifications}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[#111318] bg-[#FFF5FA] hover:bg-[#FCE7F3] text-[#9D174D] cursor-pointer whitespace-nowrap"
            >
              <Bell className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Allow Away Alerts</span>
            </button>
          )}
          <button
            type="button"
            onClick={onTriggerManualFlirt}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[#111318] bg-white hover:bg-[#FFF5FA] text-[#111318] cursor-pointer whitespace-nowrap"
          >
            <Heart
              className={`w-3.5 h-3.5 ${girlMode ? 'text-[#E11D8D]' : 'text-[#525866]'}`}
              aria-hidden="true"
            />
            <span>{girlMode ? 'Summon Flirt' : 'Summon Roast'}</span>
          </button>
        </div>
      </div>

      {/* Language Switcher */}
      <div
        className="flex items-center gap-1 p-1 bg-[#f3f2ec] border border-[#111318]/15 rounded-lg overflow-x-auto"
        role="group"
        aria-label="Message language"
      >
        {LANGUAGE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onLanguageChange(tab.id)}
            className={`flex-1 px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              flirtLanguage === tab.id
                ? girlMode
                  ? 'bg-[#E11D8D] text-white'
                  : 'bg-[#111318] text-white'
                : 'text-[#525866] hover:text-[#111318]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {latest ? (
        <div className="space-y-3">
          <div
            className={`p-3.5 rounded-lg border ${
              girlMode
                ? 'bg-[#FFF5FA] border-[#E11D8D]/30'
                : 'bg-[#f9f8f4] border-[#111318]/20'
            }`}
          >
            <div
              className={`flex flex-wrap items-center justify-between gap-2 text-xs mb-1 ${
                girlMode ? 'text-[#9D174D]' : 'text-[#525866]'
              }`}
            >
              <span className="font-bold">
                @{latest.sender} · {getFlirtLanguageLabel(latest.language)}
              </span>
              <span className="font-mono-num">
                {latest.context === 'away' ? 'Sent while away' : 'Live DM'} · {latest.timestamp}
              </span>
            </div>
            <p className="text-sm text-[#111318] font-medium leading-relaxed">
              {latest.text}
            </p>
            {latest.reaction && (
              <p className="mt-2 pt-2 border-t border-[#E11D8D]/20 text-xs font-semibold text-[#9D174D]">
                Reply: {latest.reaction}
              </p>
            )}
          </div>

          {girlMode && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onReactToFlirt(latest.id, 'cringe')}
                className="px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border border-[#111318] bg-white hover:bg-[#f3f2ec] text-[#111318] cursor-pointer"
              >
                Ew, Cringe
              </button>
              <button
                type="button"
                onClick={() => onReactToFlirt(latest.id, 'block')}
                className="px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border border-[#111318] bg-white hover:bg-[#f3f2ec] text-[#111318] cursor-pointer"
              >
                Block Admirer
              </button>
              <button
                type="button"
                onClick={() => onReactToFlirt(latest.id, 'accept')}
                className="px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border border-[#111318] bg-[#E11D8D] hover:bg-[#be185d] text-white cursor-pointer"
              >
                I Know I Am Beautiful
              </button>
            </div>
          )}

          {messages.length > 1 && (
            <div className="pt-2 border-t border-[#111318]/10 max-h-32 overflow-y-auto space-y-1.5">
              {messages.slice(1, 5).map((msg) => (
                <div
                  key={msg.id}
                  className="text-xs text-[#525866] flex items-baseline justify-between gap-2"
                >
                  <span className="truncate">
                    <strong className="text-[#111318]">@{msg.sender}</strong>{' '}
                    <span>({getFlirtLanguageLabel(msg.language)}):</span> {msg.text}
                  </span>
                  <span className="font-mono-num shrink-0">{msg.timestamp}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <p className="text-xs text-[#525866]">
          Waiting for incoming messages...
        </p>
      )}
    </aside>
  );
};
