import { useEffect } from 'react';
import { CalendarDays, X } from 'lucide-react';
import { AnalogWallClock, useLiveClock } from './StudioTimepieces';
import { getDigitalClockParts } from '../utils/timeCalendarMath';
import type { Language } from '../types/portfolio';

interface WallClockModalProps {
  lang: Language;
  isDark: boolean;
  onOpenCalendar: () => void;
  onClose: () => void;
}

/**
 * Refined illustrated close-up presentation of the Main Lounge brass wall clock.
 * All three hands rotate smoothly from one shared center pivot in exact sync
 * with the visitor's real local device time.
 */
export function WallClockModal({
  lang,
  isDark,
  onOpenCalendar,
  onClose,
}: WallClockModalProps) {
  const now = useLiveClock(1000);
  const parts = getDigitalClockParts(now);
  const isRtl = lang === 'ar';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wall-clock-modal-title"
      data-testid="wall-clock-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/78 p-4 backdrop-blur-[3px]"
    >
      <div
        className="animate-overlay-rise relative flex w-full max-w-[360px] flex-col items-center overflow-hidden rounded-2xl border border-[#2E2E2E] bg-[#1F1F1F] px-6 pt-5 pb-6 text-[#F5F5F5] shadow-2xl transition-colors"
      >
        <div className="mb-4 flex w-full items-center justify-between gap-2">
          <h2
            id="wall-clock-modal-title"
            className="font-display text-lg font-semibold tracking-tight text-[#F5F5F5]"
          >
            {isRtl ? 'ساعة الحائط النحاسية' : 'Brass Wall Clock'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={isRtl ? 'إغلاق الساعة' : 'Close clock'}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#2E2E2E] bg-[#171717] text-[#A8A8A8] transition-colors hover:border-[#FF8340]/60 hover:text-[#F5F5F5]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Dimensional mounted clock close-up frame */}
        <div className="relative flex items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#262626,#141414)] p-5 shadow-inner ring-1 ring-[#FF8340]/25">
          <AnalogWallClock now={now} isDark={isDark} lang={lang} size={196} />
        </div>

        {/* Crisp synced local digital readout */}
        <div className="mt-5 text-center">
          <p
            dir="ltr"
            className="font-mono text-2xl font-semibold tracking-wide text-[#F5F5F5] tabular-nums"
          >
            {parts.hours12}:{parts.minutes}:{parts.seconds}{' '}
            <span className="text-sm font-medium text-[#FF8340]">
              {isRtl ? parts.periodAr : parts.period}
            </span>
          </p>
          <p className="mt-1 text-xs text-[#8A8A8A]">
            {isRtl ? parts.dateLabelAr : parts.dateLabelEn}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCalendar}
          className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#FF8340]/35 bg-[#171717] px-4 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#FF8340] hover:bg-[#262626]"
        >
          <CalendarDays className="h-4 w-4 text-[#FF8340]" aria-hidden="true" />
          <span>{isRtl ? 'فتح التقويم المكتبي' : 'Open Desk Calendar'}</span>
        </button>
      </div>
    </div>
  );
}
