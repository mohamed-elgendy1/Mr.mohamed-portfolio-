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
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [wallpaperError, setWallpaperError] = useState(false);
  const dragStartYRef = useRef<number | null>(null);
  const dragPointerIdRef = useRef<number | null>(null);
  const openedAtRef = useRef<number>(Date.now());
  const dismissTimerRef = useRef<number | null>(null);

  useEffect(() => {
    openedAtRef.current = Date.now();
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

  const canDismiss = () => Date.now() - openedAtRef.current >= 350;

  const handleDismiss = (force = false) => {
    if (unlocking || (!force && !canDismiss())) return;
    setIsDragging(false);
    dragStartYRef.current = null;
    dragPointerIdRef.current = null;
    setUnlocking(true);
    dismissTimerRef.current = window.setTimeout(() => {
      dismissTimerRef.current = null;
      onClose();
    }, 360);
  };

  const handleSwipePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (unlocking) return;
    // Allow direct button clicks (Camera or explicit Unlock button) to handle themselves normally
    if (
      (e.target as HTMLElement).closest('button[data-camera-btn="true"]') ||
      (e.target as HTMLElement).closest('button[data-unlock-btn="true"]')
    ) {
      return;
    }
    e.stopPropagation();
    dragStartYRef.current = e.clientY;
    dragPointerIdRef.current = e.pointerId;
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer capture errors
    }
  };

  const handleSwipePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartYRef.current === null || dragPointerIdRef.current !== e.pointerId) {
      return;
    }
    e.stopPropagation();
    const deltaY = e.clientY - dragStartYRef.current;
    // Only allow deliberate upward drag movement with gentle clamping
    if (deltaY < 0) {
      setDragOffsetY(Math.max(-200, deltaY));
    } else {
      setDragOffsetY(0);
    }
  };

  const handleSwipePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragPointerIdRef.current !== e.pointerId) return;
    e.stopPropagation();
    const deltaY = dragStartYRef.current !== null ? e.clientY - dragStartYRef.current : 0;
    dragStartYRef.current = null;
    dragPointerIdRef.current = null;
    setIsDragging(false);
    // Require a deliberate upward swipe (>= 115px) so quick taps never dismiss the phone
    if (deltaY <= -115 && canDismiss()) {
      handleDismiss(true);
    } else {
      setDragOffsetY(0);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        handleDismiss(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const dragProgress = Math.min(1, Math.abs(dragOffsetY) / 180);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isRtl ? 'شاشة الهاتف' : 'Smartphone Lock Screen'}
      data-testid="phone-lockscreen-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget && canDismiss()) {
          handleDismiss(true);
        }
      }}
      onPointerDown={(e) => e.stopPropagation()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070709]/84 p-4 backdrop-blur-[4px]"
    >
      {/* Always-visible close button pinned safely outside the phone bezel on mobile & beside it on desktop */}
      <button
        type="button"
        onClick={() => handleDismiss(true)}
        aria-label={isRtl ? 'إغلاق الهاتف' : 'Close phone'}
        data-testid="phone-close-button"
        className="fixed top-4 right-4 z-50 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#171717]/92 text-white shadow-lg transition-colors hover:border-[#FF8340] hover:text-[#FF8340] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8340] sm:hidden"
      >
        <X className="h-4.5 w-4.5" aria-hidden="true" />
      </button>

      <div className="relative flex items-center justify-center">
        <button
          type="button"
          onClick={() => handleDismiss(true)}
          aria-label={isRtl ? 'إغلاق الهاتف' : 'Close phone'}
          className="absolute -top-1 -right-13 z-20 hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/22 bg-[#171717]/92 text-white shadow-lg transition-colors hover:border-[#FF8340] hover:text-[#FF8340] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8340] sm:inline-flex"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Minimalist dark-titanium smartphone body locked strictly to natural 768x1376 wallpaper ratio */}
        <div
          style={
            !unlocking && dragOffsetY < 0
              ? {
                  transform: `translateY(${dragOffsetY}px)`,
                  opacity: Math.max(0.45, 1 - dragProgress * 0.45),
                  transition: isDragging
                    ? 'none'
                    : 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 280ms ease',
                }
              : undefined
          }
          className={`animate-overlay-rise relative aspect-[768/1376] h-[min(640px,86dvh)] max-w-[86vw] overflow-hidden rounded-[40px] border-[7px] border-[#1b1c20] bg-[#08090d] shadow-[0_36px_90px_-16px_rgba(0,0,0,0.88),0_0_0_1px_rgba(255,255,255,0.16)] ${
            unlocking
              ? '-translate-y-7 opacity-0 transition-all duration-[360ms] ease-out'
              : isDragging
                ? ''
                : 'translate-y-0 opacity-100 transition-all duration-300'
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

          {/* Graceful dark monochrome gradient & crescent fallback if wallpaper cannot load */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,#3f434f_0%,#191c24_44%,#050609_100%)]"
          >
            {wallpaperError && (
              <svg
                viewBox="0 0 240 240"
                className="absolute top-[22%] left-1/2 h-44 w-44 -translate-x-1/2 opacity-45"
                aria-hidden="true"
              >
                <circle cx="120" cy="120" r="76" fill="#d9dde6" />
                <circle cx="144" cy="108" r="68" fill="#171921" />
              </svg>
            )}
          </div>

          {/* Full-bleed monochrome moon & branches wallpaper at exact native aspect ratio */}
          {!wallpaperError && (
            <img
              src={WALLPAPER_SRC}
              alt=""
              aria-hidden="true"
              onError={() => setWallpaperError(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
            />
          )}

          {/* Subtle top/bottom vignette for razor-sharp white clock & swipe contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/42 via-transparent to-black/72"
          />

          {/* Punch-hole front camera */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#09090b] ring-1 ring-white/10"
          />

          {/* Lockscreen UI overlay with deliberate vertical swipe-up gesture support */}
          <div
            onPointerDown={handleSwipePointerDown}
            onPointerMove={handleSwipePointerMove}
            onPointerUp={handleSwipePointerEnd}
            onPointerCancel={handleSwipePointerEnd}
            style={{ touchAction: 'none' }}
            className="relative z-10 flex h-full flex-col items-center justify-between px-6 pt-9 pb-6 text-white select-none"
          >
            {/* Upper section: unlocked icon + live English-digit time + day/date */}
            <div className="flex w-full flex-col items-center text-center">
              <Unlock
                className="h-5 w-5 text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
                strokeWidth={2.2}
                aria-hidden="true"
              />

              <time
                dir="ltr"
                className="mt-7 font-sans text-[66px] leading-none font-extralight tracking-[-0.03em] text-white tabular-nums drop-shadow-[0_4px_20px_rgba(0,0,0,0.72)] sm:text-[74px]"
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
                data-unlock-btn="true"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDismiss();
                }}
                className="group flex cursor-pointer flex-col items-center gap-1 pb-2 text-white/90 transition-opacity hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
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
                  data-camera-btn="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenCamera();
                  }}
                  aria-label={isRtl ? 'فتح معرض الصور' : 'Open photo gallery'}
                  title={isRtl ? 'معرض الصور' : 'Photo Gallery'}
                  className="absolute bottom-1 left-0 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/22 text-white backdrop-blur-md transition-colors hover:bg-white/34 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80"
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
