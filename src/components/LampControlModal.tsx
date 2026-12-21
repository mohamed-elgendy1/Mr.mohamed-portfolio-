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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/65 p-4 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#2E2E2E] bg-[#1F1F1F] text-[#F5F5F5] shadow-2xl transition-colors duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal close bar */}
        <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
          <div className="flex items-center gap-2">
            <Lightbulb
              className={`h-4 w-4 transition-colors duration-300 ${
                isLampOn ? 'text-[#FF8340]' : 'text-[#8A8A8A]'
              }`}
              aria-hidden="true"
            />
            <h2 className="font-display text-base font-semibold tracking-tight text-[#F5F5F5]">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isRtl ? 'إغلاق' : 'Close'}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#2E2E2E] bg-[#171717] text-[#F5F5F5] transition-colors hover:border-[#FF8340]/60 hover:bg-[#262626]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Enlarged close-up crop of the ORIGINAL painted articulated brass lamp */}
        <div className="px-4 pb-3">
          <div
            className="relative aspect-[4/3.6] w-full overflow-hidden rounded-xl border border-[#2E2E2E] shadow-inner"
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
            className={`group flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8340] ${
              isLampOn
                ? 'border-[#FF8340]/60 bg-[#FF8340]/12 text-[#F5F5F5]'
                : 'border-[#2E2E2E] bg-[#171717] text-[#8A8A8A] hover:border-[#3d3d3d] hover:text-[#F5F5F5]'
            }`}
          >
            <span className="flex items-center gap-2.5 text-sm font-semibold">
              <Power
                className={`h-4 w-4 transition-colors ${
                  isLampOn ? 'text-[#FF8340]' : 'opacity-65'
                }`}
                aria-hidden="true"
              />
              {stateLabel}
            </span>

            {/* Visual toggle track */}
            <span
              className={`relative flex h-6 w-12 items-center rounded-full p-0.5 transition-colors duration-300 ${
                isLampOn ? 'bg-[#FF8340]' : 'bg-[#2E2E2E]'
              }`}
              aria-hidden="true"
            >
              <span
                className={`h-5 w-5 rounded-full shadow-sm transition-transform duration-300 ${
                  isLampOn ? 'bg-[#171717]' : 'bg-[#F5F5F5]'
                } ${
                  isLampOn
                    ? isRtl
                      ? '-translate-x-6'
                      : 'translate-x-6'
                    : 'translate-x-0'
                }`}
              />
            </span>
          </button>

          <p className="text-center text-xs text-[#8A8A8A]">
            {isRtl
              ? 'يتغير نور المكتب فعليًا داخل الغرفة في الوضعين النهاري والليلي'
              : 'Lighting updates live on the Tech & AI Studio desk in Day & Night modes'}
          </p>
        </div>
      </div>
    </div>
  );
}
