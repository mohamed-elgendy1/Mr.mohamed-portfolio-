import { useEffect } from 'react';
import { Lightbulb, Power, X } from 'lucide-react';
import { SIM_ROOMS } from '../utils/simulationLogic';
import { playLampSwitchSound } from '../utils/studioAudio';
import type { Language } from '../types/portfolio';

interface LampControlModalProps {
  lang: Language;
  isDark: boolean;
  isLampOn: boolean;
  soundMuted: boolean;
  onToggleLamp: () => void;
  onClose: () => void;
}

/**
 * Compact, art-directed close-up presentation of the ORIGINAL painted articulated
 * brass desk lamp inside the Tech & AI Studio (zero replacement sprites, zero full-screen takeover).
 * Displays an enlarged crop of the actual painted lamp reacting warmly to the tactile ON / OFF switch.
 */
export function LampControlModal({
  lang,
  isDark,
  isLampOn,
  soundMuted,
  onToggleLamp,
  onClose,
}: LampControlModalProps) {
  const isRtl = lang === 'ar';

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleToggle = () => {
    const nextOn = !isLampOn;
    playLampSwitchSound(nextOn, soundMuted);
    onToggleLamp();
  };

  const title = isRtl ? 'مصباح استوديو التقنية' : 'Studio Brass Desk Lamp';
  const stateLabel = isLampOn
    ? isRtl
      ? 'مضاء · إضاءة دافئة'
      : 'ON · Warm light active'
    : isRtl
      ? 'مطفأ · إضاءة هادئة'
      : 'OFF · Lamp dimmed';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c1118]/45 p-4 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-[360px] overflow-hidden rounded-2xl border shadow-2xl transition-colors duration-300 ${
          isDark
            ? 'border-[#e4ba6c]/35 bg-[#121a26] text-[#f5ead4]'
            : 'border-[#5a4630]/25 bg-[#fbf6ec] text-[#1f1b15]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal close bar */}
        <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
          <div className="flex items-center gap-2">
            <Lightbulb
              className={`h-4 w-4 transition-colors duration-300 ${
                isLampOn
                  ? 'text-[#d99b38]'
                  : isDark
                    ? 'text-[#7f8ca0]'
                    : 'text-[#8c7f6c]'
              }`}
              aria-hidden="true"
            />
            <h2 className="font-serif text-base font-semibold tracking-tight">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isRtl ? 'إغلاق' : 'Close'}
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors ${
              isDark
                ? 'border-[#e4ba6c]/25 text-[#d9ccb2] hover:bg-[#1f2c3f]'
                : 'border-[#5a4630]/20 text-[#4c4234] hover:bg-[#efe6d5]'
            }`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Enlarged close-up crop of the ORIGINAL painted articulated brass lamp */}
        <div className="px-4 pb-3">
          <div
            className="relative aspect-[4/3.6] w-full overflow-hidden rounded-xl border border-[#4a3b2a]/25 shadow-inner"
            style={{ backgroundColor: isDark ? '#141e2e' : '#f2ead9' }}
          >
            <img
              src={SIM_ROOMS.tech.image}
              alt={
                isRtl
                  ? 'لقطة مقربة لمصباح المكتب النحاسي داخل استوديو التقنية'
                  : 'Close-up of the original painted articulated brass desk lamp in the Tech & AI Studio'
              }
              className="pointer-events-none h-full w-full max-w-none select-none object-cover transition-[filter] duration-500"
              style={{
                width: '320%',
                height: '220%',
                maxWidth: 'none',
                transform: 'translate(-22%, -25%)',
                filter: isLampOn
                  ? isDark
                    ? 'brightness(0.98) contrast(1.04) saturate(1.08)'
                    : 'brightness(1.04) saturate(1.06)'
                  : isDark
                    ? 'brightness(0.42) contrast(0.98) saturate(0.75)'
                    : 'brightness(0.76) saturate(0.86)',
              }}
            />

            {/* Smooth night/off vignette inside frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              style={{
                opacity: isLampOn ? (isDark ? 0.42 : 0.08) : isDark ? 0.65 : 0.25,
                background:
                  'radial-gradient(circle at 49% 36%, rgba(16, 26, 48, 0) 18%, rgba(12, 20, 38, 0.85) 100%)',
              }}
            />

            {/* Real-time glowing bulb halo & warm angled desk beam when ON */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              style={{
                opacity: isLampOn ? 1 : 0,
                mixBlendMode: 'screen',
                background: [
                  'radial-gradient(circle at 49% 34.5%, rgba(255, 248, 214, 0.94) 0%, rgba(255, 210, 120, 0.48) 15%, rgba(255, 188, 92, 0) 45%)',
                  'conic-gradient(from 126deg at 48.5% 33.5%, rgba(255, 224, 150, 0) 0deg, rgba(255, 220, 138, 0.42) 26deg, rgba(255, 212, 122, 0.34) 50deg, rgba(255, 212, 122, 0) 70deg)',
                ].join(', '),
              }}
            />
          </div>
        </div>

        {/* Compact tactile ON / OFF switch directly underneath the lamp */}
        <div className="flex flex-col items-center gap-2.5 px-4 pt-1 pb-5">
          <button
            type="button"
            role="switch"
            aria-checked={isLampOn}
            onClick={handleToggle}
            data-testid="lamp-power-switch"
            className={`group flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-amber)] ${
              isLampOn
                ? isDark
                  ? 'border-[#e4ba6c]/60 bg-[#2b2416] text-[#ffe5a8]'
                  : 'border-[#c88c2c]/45 bg-[#fff3d4] text-[#2c210e]'
                : isDark
                  ? 'border-[#415066] bg-[#182230] text-[#b4bfd1] hover:bg-[#1f2c3f]'
                  : 'border-[#5a4630]/20 bg-[#efe9dc] text-[#4b4338] hover:bg-[#e7dfd0]'
            }`}
          >
            <span className="flex items-center gap-2.5 text-sm font-semibold">
              <Power
                className={`h-4 w-4 transition-colors ${
                  isLampOn ? 'text-[#cf8a22]' : 'opacity-65'
                }`}
                aria-hidden="true"
              />
              {stateLabel}
            </span>

            {/* Visual toggle track */}
            <span
              className={`relative flex h-6 w-12 items-center rounded-full p-0.5 transition-colors duration-300 ${
                isLampOn
                  ? 'bg-[#c98b2c]'
                  : isDark
                    ? 'bg-[#334154]'
                    : 'bg-[#bfb4a1]'
              }`}
              aria-hidden="true"
            >
              <span
                className={`h-5 w-5 rounded-full bg-[#fffaf0] shadow-sm transition-transform duration-300 ${
                  isLampOn
                    ? isRtl
                      ? '-translate-x-6'
                      : 'translate-x-6'
                    : 'translate-x-0'
                }`}
              />
            </span>
          </button>

          <p
            className={`text-center text-xs ${
              isDark ? 'text-[#a3b0c4]' : 'text-[#6c6252]'
            }`}
          >
            {isRtl
              ? 'يتغير نور المكتب فعليًا داخل الغرفة في الوضعين النهاري والليلي'
              : 'Lighting updates live on the Tech & AI Studio desk in Day & Night modes'}
          </p>
        </div>
      </div>
    </div>
  );
}
