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
  const now = useLiveClock(100);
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c1412]/55 p-4 backdrop-blur-[3px]"
    >
      <div
        className={`animate-overlay-rise relative flex w-full max-w-[360px] flex-col items-center overflow-hidden rounded-2xl border px-6 pt-5 pb-6 shadow-2xl transition-colors ${
          isDark
            ? 'border-[#d9b26a]/35 bg-[#121a26] text-[#f5ebd6]'
            : 'border-[#5a452d]/24 bg-[#faf5ea] text-[#221c15]'
        }`}
      >
        <div className="mb-4 flex w-full items-center justify-between gap-2">
          <h2
            id="wall-clock-modal-title"
            className="font-display text-lg font-semibold tracking-tight"
          >
            {isRtl ? 'ساعة الحائط النحاسية' : 'Brass Wall Clock'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={isRtl ? 'إغلاق الساعة' : 'Close clock'}
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors ${
              isDark
                ? 'border-[#d9b26a]/25 text-[#d9ccb2] hover:bg-[#1f2c3f]'
                : 'border-[#5a452d]/20 text-[#4c4234] hover:bg-[#efe6d5]'
            }`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Dimensional mounted-brass clock close-up frame */}
        <div
          className={`relative flex items-center justify-center rounded-full p-5 shadow-inner ${
            isDark
              ? 'bg-[radial-gradient(circle_at_35%_30%,#1e293b,#0d141f)] ring-1 ring-[#d9b26a]/25'
              : 'bg-[radial-gradient(circle_at_35%_30%,#f3ebda,#e5d8bf)] ring-1 ring-[#5a452d]/15'
          }`}
        >
          <AnalogWallClock now={now} isDark={isDark} lang={lang} size={196} />
        </div>

        {/* Crisp synced local digital readout */}
        <div className="mt-5 text-center">
          <p
            dir="ltr"
            className={`font-mono text-2xl font-semibold tracking-wide tabular-nums ${
              isDark ? 'text-[#f2d393]' : 'text-[#244032]'
            }`}
          >
            {parts.hours12}:{parts.minutes}:{parts.seconds}{' '}
            <span className="text-sm font-medium text-[var(--color-amber)]">
              {isRtl ? parts.periodAr : parts.period}
            </span>
          </p>
          <p
            className={`mt-1 text-xs ${
              isDark ? 'text-[#a3b0c4]' : 'text-[#6c6252]'
            }`}
          >
            {isRtl ? parts.dateLabelAr : parts.dateLabelEn}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCalendar}
          className={`mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
            isDark
              ? 'border-[#d9b26a]/35 bg-[#1b2638] text-[#f5ebd6] hover:bg-[#233148]'
              : 'border-[#5a452d]/22 bg-[#f0e7d6] text-[#244032] hover:bg-[#e6dac3]'
          }`}
        >
          <CalendarDays className="h-4 w-4 text-[var(--color-amber)]" aria-hidden="true" />
          <span>{isRtl ? 'فتح التقويم المكتبي' : 'Open Desk Calendar'}</span>
        </button>
      </div>
    </div>
  );
}
