import { useEffect, useState } from 'react';
import { Compass, Ruler, Triangle, X } from 'lucide-react';
import type { Language } from '../types/portfolio';

interface EngineeringToolsModalProps {
  lang: Language;
  onClose: () => void;
  onOpenMathSection: () => void;
}

/**
 * Interactive geometry & drafting demonstration tied directly to the brass compass
 * and translucent sage set square on the Mathematics Drafting Table.
 */
export function EngineeringToolsModal({
  lang,
  onClose,
  onOpenMathSection,
}: EngineeringToolsModalProps) {
  const [angleDeg, setAngleDeg] = useState(37);
  const [radiusCm, setRadiusCm] = useState(6);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const rad = (angleDeg * Math.PI) / 180;
  const adj = +(radiusCm * Math.cos(rad)).toFixed(2);
  const opp = +(radiusCm * Math.sin(rad)).toFixed(2);
  const circ = +(2 * Math.PI * radiusCm).toFixed(2);
  const area = +(Math.PI * radiusCm * radiusCm).toFixed(2);

  // SVG right triangle scaled smoothly inside a 320x190 viewport
  const cx = 66;
  const cy = 148;
  const scale = Math.min(18, 130 / Math.max(4, radiusCm));
  const px = cx + adj * scale;
  const py = cy - opp * scale;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/80 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'ar' ? 'أدوات الهندسة والرسم' : 'Engineering & Geometry Tools'}
        data-testid="engineering-tools-modal"
        className="animate-overlay-rise w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-[var(--color-amber)]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-semibold text-[var(--color-forest)]">
                {lang === 'ar'
                  ? 'الفرجار ومثلث الرسم الهندسي'
                  : 'Brass Compass & Set Square'}
              </h2>
              <p className="text-[11px] text-[var(--color-ink-muted)]">
                {lang === 'ar'
                  ? 'مستكشف تفاعلي للعلاقات المثلثية والدائرة'
                  : 'Interactive trigonometry & compass radius demonstration'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-paper-edge)] text-[var(--color-ink-muted)] hover:border-[var(--color-forest)] hover:text-[var(--color-forest)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-[1.25fr_1fr]">
          {/* Live geometric drafting diagram */}
          <div className="flex items-center justify-center overflow-hidden rounded-xl border border-[#2E2E2E] bg-[#141414] p-3">
            <svg viewBox="0 0 320 190" className="h-full w-full" role="img" aria-label="Right triangle and circle geometry diagram">
              {/* Subtle drafting grid */}
              {Array.from({ length: 16 }, (_, i) => (
                <line
                  key={`v-${i}`}
                  x1={i * 20}
                  y1={0}
                  x2={i * 20}
                  y2={190}
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="0.7"
                />
              ))}
              {Array.from({ length: 10 }, (_, i) => (
                <line
                  key={`h-${i}`}
                  x1={0}
                  y1={i * 20}
                  x2={320}
                  y2={i * 20}
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="0.7"
                />
              ))}

              {/* Compass circle arc */}
              <circle
                cx={cx}
                cy={cy}
                r={radiusCm * scale}
                fill="rgba(255,131,64,0.06)"
                stroke="#FF8340"
                strokeOpacity="0.65"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />

              {/* Right triangle fill */}
              <polygon
                points={`${cx},${cy} ${px},${cy} ${px},${py}`}
                fill="rgba(255,131,64,0.14)"
                stroke="#F5F5F5"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Right-angle square mark */}
              <polyline
                points={`${px - 8},${cy} ${px - 8},${cy - 8} ${px},${cy - 8}`}
                fill="none"
                stroke="#FF8340"
                strokeWidth="1.4"
              />

              {/* Angle arc */}
              <path
                d={`M ${cx + 22} ${cy} A 22 22 0 0 0 ${cx + 22 * Math.cos(rad)} ${
                  cy - 22 * Math.sin(rad)
                }`}
                fill="none"
                stroke="#FF8340"
                strokeWidth="1.8"
              />

              <circle cx={cx} cy={cy} r="3.2" fill="#F5F5F5" />
              <circle cx={px} cy={py} r="3.2" fill="#FF8340" />

              <text
                x={(cx + px) / 2}
                y={cy + 16}
                textAnchor="middle"
                fontSize="10"
                fill="#A8A8A8"
                fontFamily="Outfit, sans-serif"
              >
                adj = {adj}
              </text>
              <text
                x={px + 8}
                y={(cy + py) / 2}
                fontSize="10"
                fill="#A8A8A8"
                fontFamily="Outfit, sans-serif"
              >
                opp = {opp}
              </text>
              <text
                x={cx + 28}
                y={cy - 10}
                fontSize="10"
                fontWeight="600"
                fill="#FF8340"
                fontFamily="Outfit, sans-serif"
              >
                {angleDeg}°
              </text>
            </svg>
          </div>

          {/* Interactive sliders & live measurements */}
          <div className="flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--color-ink)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Triangle className="h-3.5 w-3.5 text-[var(--color-amber)]" aria-hidden="true" />
                    {lang === 'ar' ? 'الزاوية (θ)' : 'Angle (θ)'}
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-[var(--color-forest)]">
                    {angleDeg}°
                  </span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={78}
                  value={angleDeg}
                  onChange={(e) => setAngleDeg(Number(e.target.value))}
                  aria-label={lang === 'ar' ? 'الزاوية' : 'Angle in degrees'}
                  className="w-full accent-[var(--color-amber)]"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--color-ink)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Ruler className="h-3.5 w-3.5 text-[var(--color-amber)]" aria-hidden="true" />
                    {lang === 'ar' ? 'نصف القطر (r)' : 'Compass Radius (r)'}
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-[var(--color-forest)]">
                    {radiusCm} cm
                  </span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={9}
                  step={0.5}
                  value={radiusCm}
                  onChange={(e) => setRadiusCm(Number(e.target.value))}
                  aria-label={lang === 'ar' ? 'نصف القطر' : 'Radius in centimeters'}
                  className="w-full accent-[var(--color-amber)]"
                />
              </div>

              <div className="space-y-1.5 border-t border-[var(--color-paper-edge)] pt-3 text-xs tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[var(--color-ink-muted)]">sin({angleDeg}°)</span>
                  <span className="font-mono font-semibold text-[var(--color-forest)]">
                    {Math.sin(rad).toFixed(3)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--color-ink-muted)]">cos({angleDeg}°)</span>
                  <span className="font-mono font-semibold text-[var(--color-forest)]">
                    {Math.cos(rad).toFixed(3)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--color-ink-muted)]">
                    {lang === 'ar' ? 'المحيط (2πr)' : 'Circumference (2πr)'}
                  </span>
                  <span className="font-mono font-semibold text-[var(--color-forest)]">
                    {circ} cm
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--color-ink-muted)]">
                    {lang === 'ar' ? 'المساحة (πr²)' : 'Area (πr²)'}
                  </span>
                  <span className="font-mono font-semibold text-[var(--color-forest)]">
                    {area} cm²
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenMathSection();
              }}
              className="w-full cursor-pointer rounded-xl bg-[var(--color-forest)] px-4 py-2.5 text-xs font-semibold text-[var(--color-paper)] transition-colors hover:bg-[var(--color-forest-deep)]"
            >
              {lang === 'ar' ? 'فتح قسم الرياضيات الكامل' : 'Open Mathematics Profile'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
