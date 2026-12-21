import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  MONTH_NAMES_AR,
  MONTH_NAMES_EN,
  WEEKDAYS_AR,
  WEEKDAYS_EN,
  buildCalendarMonth,
  getAnalogClockAngles,
  getDigitalClockParts,
  shiftMonth,
} from '../utils/timeCalendarMath';
import type { Language } from '../types/portfolio';

export function useLiveClock(intervalMs = 250): Date {
  const [now, setNow] = useState<Date>(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

interface AnalogWallClockProps {
  now: Date;
  isDark: boolean;
  lang: Language;
  size?: number;
  onClick?: () => void;
}

/**
 * Hand-inked brass & parchment analog wall clock driven by real local device time
 * with smooth sweeping second, minute, and hour hands.
 */
export function AnalogWallClock({
  now,
  isDark,
  lang,
  size = 56,
  onClick,
}: AnalogWallClockProps) {
  const { secondDeg, minuteDeg, hourDeg } = getAnalogClockAngles(now);
  const parts = getDigitalClockParts(now);

  const ticks = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 30 * Math.PI) / 180;
    const isQuarter = i % 3 === 0;
    const rOuter = 40;
    const rInner = isQuarter ? 33 : 36;
    return {
      x1: 50 + Math.sin(angle) * rInner,
      y1: 50 - Math.cos(angle) * rInner,
      x2: 50 + Math.sin(angle) * rOuter,
      y2: 50 - Math.cos(angle) * rOuter,
      isQuarter,
    };
  });

  const content = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-label={
        lang === 'ar'
          ? `الساعة التناظرية: ${parts.hours12}:${parts.minutes} ${parts.periodAr}`
          : `Analog clock: ${parts.hours12}:${parts.minutes} ${parts.period}`
      }
      className="block drop-shadow-[0_4px_12px_rgba(0,0,0,0.28)]"
    >
      {/* Brass bezel ring */}
      <circle
        cx="50"
        cy="50"
        r="46"
        fill={isDark ? '#1a2436' : '#fbf6ea'}
        stroke={isDark ? '#d9b26a' : '#8d6428'}
        strokeWidth="4.5"
      />
      <circle
        cx="50"
        cy="50"
        r="42"
        fill="none"
        stroke={isDark ? 'rgba(241,199,122,0.35)' : 'rgba(92,70,42,0.28)'}
        strokeWidth="1"
      />

      {/* Hour markers */}
      {ticks.map((tk, idx) => (
        <line
          key={idx}
          x1={tk.x1}
          y1={tk.y1}
          x2={tk.x2}
          y2={tk.y2}
          stroke={isDark ? '#f1e3c4' : '#2d241a'}
          strokeWidth={tk.isQuarter ? 2.8 : 1.5}
          strokeLinecap="round"
        />
      ))}

      {/* Hour hand */}
      <g transform={`rotate(${hourDeg} 50 50)`}>
        <line
          x1="50"
          y1="55"
          x2="50"
          y2="27"
          stroke={isDark ? '#f5ebd6' : '#211b14'}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>

      {/* Minute hand */}
      <g transform={`rotate(${minuteDeg} 50 50)`}>
        <line
          x1="50"
          y1="56"
          x2="50"
          y2="18"
          stroke={isDark ? '#e8d7b2' : '#352b20'}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </g>

      {/* Smooth brass/vermilion second hand */}
      <g transform={`rotate(${secondDeg} 50 50)`}>
        <line
          x1="50"
          y1="60"
          x2="50"
          y2="14"
          stroke={isDark ? '#f3b75c' : '#b24b32'}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Center cap */}
      <circle cx="50" cy="50" r="3.4" fill={isDark ? '#f3b75c' : '#8d6428'} />
    </svg>
  );

  if (!onClick) return content;
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid="analog-wall-clock"
      title={lang === 'ar' ? 'الساعة والتقويم المباشر' : 'Live clock & calendar'}
      className="cursor-pointer rounded-full transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-amber)]"
    >
      {content}
    </button>
  );
}


interface InteractiveCalendarModalProps {
  lang: Language;
  isDark: boolean;
  onClose: () => void;
}

/**
 * Full-size interactive calendar showing real local date, accurate month lengths,
 * leap-year handling, weekday alignment, and previous/next month navigation.
 */
export function InteractiveCalendarModal({
  lang,
  isDark,
  onClose,
}: InteractiveCalendarModalProps) {
  const now = useLiveClock(500);
  const parts = getDigitalClockParts(now);
  const isRtl = lang === 'ar';

  const [cursor, setCursor] = useState<{ year: number; month: number }>(() => ({
    year: now.getFullYear(),
    month: now.getMonth(),
  }));
  const [selectedKey, setSelectedKey] = useState<string>(() => {
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const monthView = buildCalendarMonth(cursor.year, cursor.month, now);
  const monthNames = lang === 'ar' ? MONTH_NAMES_AR : MONTH_NAMES_EN;
  const weekdays = lang === 'ar' ? WEEKDAYS_AR : WEEKDAYS_EN;
  const daysCount = monthView.cells.filter((c) => c.inCurrentMonth).length;
  const isFebLeap = cursor.month === 1 && daysCount === 29;
  const isViewingTodayMonth =
    cursor.year === now.getFullYear() && cursor.month === now.getMonth();

  const goPrev = () => setCursor((c) => shiftMonth(c.year, c.month, -1));
  const goNext = () => setCursor((c) => shiftMonth(c.year, c.month, 1));
  const goToday = () => {
    const today = new Date();
    setCursor({ year: today.getFullYear(), month: today.getMonth() });
    setSelectedKey(
      `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(
        today.getDate()
      ).padStart(2, '0')}`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c1412]/76 p-3 sm:p-4 dark:bg-[#03060a]/88"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="calendar-modal-title"
        data-testid="interactive-calendar-modal"
        dir={isRtl ? 'rtl' : 'ltr'}
        className="animate-overlay-rise relative w-full max-w-md pt-3"
      >
        {/* Physical double-loop brass spiral wire binding atop the desk calendar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 z-10 flex items-center justify-between"
        >
          {Array.from({ length: 7 }).map((_, i) => (
            <span
              key={i}
              className="h-6 w-2.5 rounded-full border border-[#3a2814]/70 bg-gradient-to-b from-[#efd089] via-[#c3923e] to-[#7d5620] shadow-sm"
            />
          ))}
        </div>

        {/* Stacked paper bottom edge layers for physical tent-calendar thickness */}
        <div className="relative rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] shadow-[0_24px_60px_-20px_rgba(10,14,12,0.52),0_5px_0_-1px_#e4dac6,0_6px_0_-1px_rgba(70,52,32,0.28),0_10px_0_-2px_#d8ccb3,0_11px_0_-2px_rgba(70,52,32,0.26)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7),0_5px_0_-1px_#263042,0_10px_0_-2px_#1d2534] overflow-hidden">
          {/* Top brass-pinned desk calendar header with live clock */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] px-5 pt-5 pb-3.5 sm:px-6">
            <div className="flex items-center gap-3">
              <AnalogWallClock now={now} isDark={isDark} lang={lang} size={44} />
              <div>
                <p
                  dir="ltr"
                  className="font-mono text-sm font-bold tabular-nums text-[var(--color-forest)]"
                >
                  {parts.hours12}:{parts.minutes}:{parts.seconds}{' '}
                  <span className="text-[11px] text-[var(--color-amber)]">{parts.period}</span>
                </p>
                <p className="text-[11px] text-[var(--color-ink-muted)]">
                  {lang === 'ar' ? parts.dateLabelAr : parts.dateLabelEn}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'ar' ? 'إغلاق التقويم' : 'Close calendar'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:border-[var(--color-forest)] hover:text-[var(--color-forest)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Month navigation */}
          <div className="px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-4">
            <div className="mb-3.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h2
                  id="calendar-modal-title"
                  data-testid="calendar-month-heading"
                  className="font-display text-lg font-semibold text-[var(--color-forest)] sm:text-xl"
                >
                  {monthNames[cursor.month]} {cursor.year}
                </h2>
                <p className="text-[11px] text-[var(--color-ink-muted)]">
                  {lang === 'ar'
                    ? `${daysCount} يومًا${isFebLeap ? ' · سنة كبيسة' : ''}`
                    : `${daysCount} days${isFebLeap ? ' · Leap year' : ''}`}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={goToday}
                  disabled={isViewingTodayMonth}
                  className="cursor-pointer rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--color-forest)] hover:border-[var(--color-amber)] disabled:cursor-default disabled:opacity-50"
                >
                  {lang === 'ar' ? 'اليوم' : 'Today'}
                </button>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={lang === 'ar' ? 'الشهر السابق' : 'Previous month'}
                  data-testid="calendar-prev-month"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-amber)]"
                >
                  {isRtl ? (
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={lang === 'ar' ? 'الشهر التالي' : 'Next month'}
                  data-testid="calendar-next-month"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-amber)]"
                >
                  {isRtl ? (
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Complete 7-column weekday header */}
            <div className="grid grid-cols-7 gap-0.5 text-center sm:gap-1">
              {weekdays.map((day) => (
                <div
                  key={day}
                  className="py-1 text-[10.5px] font-semibold tracking-[0.03em] text-[var(--color-ink-muted)] sm:py-1.5 sm:text-[11px] sm:uppercase"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Complete monthly grid — all 28/29/30/31 days always visible without truncation */}
            <div
              data-testid="calendar-days-grid"
              className="mt-1 grid grid-cols-7 gap-0.5 text-center sm:gap-1"
            >
              {monthView.cells.map((cell) => {
                const isSelected = cell.dateKey === selectedKey;
                return (
                  <button
                    key={cell.dateKey}
                    type="button"
                    data-in-month={cell.inCurrentMonth ? 'true' : 'false'}
                    data-today={cell.isToday ? 'true' : 'false'}
                    onClick={() => {
                      setSelectedKey(cell.dateKey);
                      if (!cell.inCurrentMonth) {
                        setCursor({ year: cell.year, month: cell.month });
                      }
                    }}
                    aria-current={cell.isToday ? 'date' : undefined}
                    className={`flex h-9 cursor-pointer items-center justify-center rounded-lg text-[13px] tabular-nums transition-colors sm:h-10 sm:text-sm ${
                      cell.isToday
                        ? 'bg-[var(--color-amber)] font-bold text-[#19130a] shadow-sm'
                        : isSelected
                          ? 'border border-[var(--color-forest)] bg-[var(--color-sage-mist)] font-semibold text-[var(--color-forest)]'
                          : cell.inCurrentMonth
                            ? 'text-[var(--color-ink)] hover:bg-[var(--color-paper-warm)]'
                            : 'text-[var(--color-ink-muted)]/42 hover:bg-[var(--color-paper)]'
                    }`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)]/60 px-5 py-3 text-[11px] text-[var(--color-ink-muted)] sm:px-6">
            <span>
              {lang === 'ar'
                ? 'مضبوط تلقائياً على التوقيت المحلي لجهازك'
                : 'Synced to your device local time'}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-forest)]">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-amber)]" aria-hidden="true" />
              {lang === 'ar' ? 'اليوم' : 'Today'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
