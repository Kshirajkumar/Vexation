import React, { useState } from 'react';
import {
  X,
  AlertTriangle,
  HelpCircle,
  Cookie,
  ShieldQuestion,
  Smartphone,
  UserCheck,
  Briefcase,
} from 'lucide-react';
import {
  ChaosPopup,
  getFlirtLanguageLabel,
  PopupOption,
} from '../engine/chaosEngine';

interface FloatingPopupCardProps {
  popup: ChaosPopup;
  queueTotal?: number;
  zIndex: number;
  viewportWidth: number;
  viewportHeight: number;
  onSelectOption: (popupId: string, option: PopupOption) => void;
  onCloseAttempt: (popup: ChaosPopup) => void;
  onDecoyClose: (popup: ChaosPopup) => void;
  onFocusPopup: (popupId: string) => void;
}

const CATEGORY_LABELS: Record<ChaosPopup['category'], string> = {
  quiz: 'Trick Quiz',
  confirm: 'Trap Check',
  captcha: 'Captcha Audit',
  cookie: 'Cookie Trap',
  system: 'System Alert',
  serious: 'Serious Check',
  personal: 'Personal Question',
  reels: 'Insta Reels Audit',
};

export const FloatingPopupCard: React.FC<FloatingPopupCardProps> = ({
  popup,
  queueTotal = 1,
  zIndex,
  viewportWidth,
  viewportHeight,
  onSelectOption,
  onCloseAttempt,
  onDecoyClose,
  onFocusPopup,
}) => {
  const [closeOffset, setCloseOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dodgedOnce, setDodgedOnce] = useState(false);

  const isMobile = viewportWidth < 640;
  const cardWidth = Math.min(370, Math.max(280, viewportWidth - 24));
  const clampedX = Math.max(12, Math.min(popup.x, Math.max(12, viewportWidth - cardWidth - 12)));
  const clampedY = Math.max(72, Math.min(popup.y, Math.max(72, viewportHeight - 310)));

  const renderCategoryIcon = () => {
    switch (popup.category) {
      case 'cookie':
        return <Cookie className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />;
      case 'system':
        return <AlertTriangle className="w-4 h-4 text-[#FF2E54] shrink-0" aria-hidden="true" />;
      case 'captcha':
        return <ShieldQuestion className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />;
      case 'reels':
        return <Smartphone className="w-4 h-4 text-[#E11D8D] shrink-0" aria-hidden="true" />;
      case 'personal':
        return <UserCheck className="w-4 h-4 text-[#9333EA] shrink-0" aria-hidden="true" />;
      case 'serious':
        return <Briefcase className="w-4 h-4 text-[#111318] shrink-0" aria-hidden="true" />;
      default:
        return <HelpCircle className="w-4 h-4 text-[#111318] shrink-0" aria-hidden="true" />;
    }
  };

  const handleCloseHover = () => {
    if (!isMobile && popup.evasiveClose && !dodgedOnce) {
      setDodgedOnce(true);
      setCloseOffset({ x: -36, y: 8 });
    }
  };

  const headerBarColor =
    popup.category === 'reels'
      ? 'bg-[#FFF5FA]'
      : popup.category === 'serious'
        ? 'bg-[#EEF2FF]'
        : popup.category === 'personal'
          ? 'bg-[#FEF3C7]'
          : 'bg-[#f3f2ec]';

  const cardInner = (
    <>
      <div
        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 ${headerBarColor} border-b-2 border-[#111318]`}
      >
        <div className="flex items-center gap-2 min-w-0">
          {renderCategoryIcon()}
          <div className="min-w-0">
            <h3 className="text-xs font-bold text-[#111318] truncate">{popup.title}</h3>
            <p className="text-[11px] font-medium text-[#525866] truncate">
              {CATEGORY_LABELS[popup.category]} · {getFlirtLanguageLabel(popup.language)}
              {queueTotal > 1 ? ` · 1 of ${queueTotal} queued` : ''}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            data-testid="decoy-close-btn"
            onClick={() => onDecoyClose(popup)}
            aria-label={`Fast close ${popup.title}`}
            title="Close popup"
            className="w-9 h-9 sm:w-7 sm:h-7 flex items-center justify-center rounded-md border border-[#111318]/40 bg-white/80 hover:bg-[#FFF0F3] text-[#525866] hover:text-[#FF2E54] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onMouseEnter={handleCloseHover}
            onClick={() => onCloseAttempt(popup)}
            aria-label={`Close ${popup.title}`}
            style={
              !isMobile
                ? { transform: `translate3d(${closeOffset.x}px, ${closeOffset.y}px, 0)` }
                : undefined
            }
            className="w-9 h-9 sm:w-7 sm:h-7 flex items-center justify-center rounded-md border border-[#111318] bg-white hover:bg-[#FF2E54] hover:text-white text-[#111318] transition-transform duration-150 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <p className="text-sm sm:text-base font-bold text-[#111318] leading-snug mb-1.5">
          {popup.question}
        </p>
        <p className="text-xs text-[#525866] leading-snug mb-4">{popup.subtext}</p>

        <div className="flex flex-col gap-2">
          {popup.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectOption(popup.id, opt)}
              className="w-full text-left px-3.5 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold rounded-lg border-2 border-[#111318] bg-white hover:bg-[#111318] hover:text-white active:bg-[#FF2E54] active:text-white text-[#111318] transition-colors cursor-pointer"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );

  if (isMobile) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={popup.title}
        data-testid="active-popup-card"
        style={{ zIndex }}
        className="fixed inset-0 flex items-center justify-center p-3 bg-[#111318]/45"
      >
        <div
          onMouseDown={() => onFocusPopup(popup.id)}
          className="w-full max-w-[380px] max-h-[82vh] overflow-y-auto bg-white border-2 border-[#111318] shadow-[6px_6px_0px_#111318] rounded-xl"
        >
          {cardInner}
        </div>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-label={popup.title}
      data-testid="active-popup-card"
      onMouseDown={() => onFocusPopup(popup.id)}
      style={{
        width: `${cardWidth}px`,
        transform: `translate3d(${clampedX}px, ${clampedY}px, 0)`,
        zIndex,
      }}
      className="fixed top-0 left-0 bg-white border-2 border-[#111318] shadow-[5px_5px_0px_#111318] rounded-xl overflow-hidden transition-transform duration-150"
    >
      {cardInner}
    </div>
  );
};
