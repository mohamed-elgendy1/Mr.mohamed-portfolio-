import { useEffect, useRef, useState } from 'react';
import { Camera, ChevronUp, Unlock, X } from 'lucide-react';
import { useLiveClock } from './StudioTimepieces';
import { getDigitalClockParts } from '../utils/timeCalendarMath';
import type { Language } from '../types/portfolio';

interface PhoneLockscreenModalProps {
  lang: Language;
  onOpenCamera?: () => void;
  onClose: () => void;
}

const WALLPAPER_SRC = '/src/assets/images/phone_moon_wallpaper_1797932896099.jpg';

/**
 * Interactive smartphone lockscreen styled after a minimalist monochrome full-moon
 * lockscreen, displaying live local time and date strictly in Western/English digits (0-9).
 */
export function PhoneLockscreenModal({
  lang,
  onOpenCamera,
  onClose,
}: PhoneLockscreenModalProps) {
  const now = useLiveClock(1000);
  const parts = getDigitalClockParts(now);
  const isRtl = lang === 'ar';
  const [unlocking, setUnlocking] = useState(false);
  const dismissTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (dismissTimerRef.current !== null) {
        window.clearTimeout(dismissTimerRef.current);
      }
    };
  }, []);

  // Format date with Western/English numerals (0-9) in both Arabic and English UI modes
  const dateLabel = isRtl
    ? now.toLocaleDateString('ar-EG-u-nu-latn', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      })
    : now.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      });

  const handleDismiss = () => {
    if (unlocking) return;
    setUnlocking(true);
    dismissTimerRef.current = window.setTimeout(() => {
      dismissTimerRef.current = null;
      onClose();
    }, 180);
  };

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
      aria-label={isRtl ? 'شاشة الهاتف' : 'Smartphone Lock Screen'}
      data-testid="phone-lockscreen-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070709]/82 p-4 backdrop-blur-[4px]"
    >
      <div className="relative flex items-center justify-center">
        {/* Always-visible close button outside top-right of phone bezel */}
        <button
          type="button"
          onClick={onClose}
          aria-label={isRtl ? 'إغلاق الهاتف' : 'Close phone'}
          data-testid="phone-close-button"
          className="absolute -top-2 -right-12 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#171717]/90 text-white shadow-lg transition-colors hover:border-[#FF8340] hover:text-[#FF8340] max-sm:top-2 max-sm:right-2"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Minimalist dark-titanium smartphone body */}
        <div
          className={`animate-overlay-rise relative h-[min(640px,86dvh)] w-[min(312px,82vw)] overflow-hidden rounded-[44px] border-[7px] border-[#1b1c20] bg-black shadow-[0_36px_90px_-16px_rgba(0,0,0,0.88),0_0_0_1px_rgba(255,255,255,0.16)] transition-all duration-200 ${
            unlocking ? '-translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
          }`}
        >
          {/* Side hardware buttons hint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-24 -right-[9px] h-12 w-[3px] rounded-r bg-[#2c2d33]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-20 -left-[9px] h-8 w-[3px] rounded-l bg-[#2c2d33]"
          />

          {/* Full-bleed monochrome moon & branches wallpaper */}
          <img
            src={WALLPAPER_SRC}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
          />

          {/* Subtle top/bottom vignette for razor-sharp white clock & swipe contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/38 via-transparent to-black/68"
          />

          {/* Punch-hole front camera */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#09090b] ring-1 ring-white/10"
          />

          {/* Lockscreen UI overlay */}
          <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 pt-9 pb-6 text-white">
            {/* Upper section: unlocked icon + live English-digit time + day/date */}
            <div className="flex w-full flex-col items-center text-center">
              <Unlock
                className="h-5 w-5 text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
                strokeWidth={2.2}
                aria-hidden="true"
              />

              <time
                dir="ltr"
                className="mt-7 font-sans text-[66px] leading-none font-extralight tracking-[-0.03em] text-white tabular-nums drop-shadow-[0_4px_20px_rgba(0,0,0,0.72)] sm:text-[72px]"
              >
                {parts.hours12}:{parts.minutes}
              </time>

              <p
                dir={isRtl ? 'rtl' : 'ltr'}
                className="mt-2.5 text-[14px] font-medium tracking-wide text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
              >
                {dateLabel}
              </p>
            </div>

            {/* Bottom section: swipe-up unlock cue & quick camera shortcut */}
            <div className="relative flex w-full flex-col items-center">
              <button
                type="button"
                onClick={handleDismiss}
                className="group flex cursor-pointer flex-col items-center gap-1 pb-2 text-white/90 transition-opacity hover:text-white"
              >
                <span className="text-[12.5px] font-medium tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                  {isRtl ? 'اسحب لأعلى لإلغاء القفل' : 'Swipe up to unlock'}
                </span>
                <ChevronUp
                  className="h-4 w-4 text-white/80 transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              {/* Bottom-left translucent round camera icon button */}
              {onOpenCamera && (
                <button
                  type="button"
                  onClick={onOpenCamera}
                  aria-label={isRtl ? 'فتح معرض الصور' : 'Open photo gallery'}
                  title={isRtl ? 'معرض الصور' : 'Photo Gallery'}
                  className="absolute bottom-1 left-0 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-white/32"
                >
                  <Camera className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              )}

              {/* Subtle bottom gesture bar */}
              <div
                aria-hidden="true"
                className="mt-1 h-1 w-24 rounded-full bg-white/55"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
