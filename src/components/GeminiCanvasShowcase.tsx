import { ArrowUpRight, ExternalLink, LayoutGrid } from 'lucide-react';
import { GEMINI_CANVAS_LINKS } from '../data/seedData';
import type { Language } from '../types/portfolio';

interface GeminiCanvasShowcaseProps {
  lang: Language;
  onOpenProject: () => void;
}

/**
 * Compact dual-theme showcase panel displaying the user's two live shared
 * Gemini Canvas creations directly on the external landing page.
 */
export function GeminiCanvasShowcase({ lang, onOpenProject }: GeminiCanvasShowcaseProps) {
  const isRtl = lang === 'ar';

  return (
    <div
      id="gemini-canvas-showcase"
      className="mt-6 overflow-hidden rounded-[24px] border border-[#2563EB]/35 bg-white shadow-[0_10px_28px_rgba(37,99,235,0.08)] dark:border-[#3B82F6]/35 dark:bg-[#1B1B1B] dark:shadow-none"
    >
      {/* Blue sticky-note header bar matching the Canvas / EdTech pillar */}
      <div className="relative overflow-hidden bg-[#2563EB] px-5 py-5 text-white sm:px-7 sm:py-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 420 120"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          preserveAspectRatio="none"
        >
          <circle cx="345" cy="40" r="68" fill="none" stroke="white" strokeWidth="4" />
          <circle
            cx="345"
            cy="40"
            r="108"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeDasharray="9 9"
          />
        </svg>

        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] text-[#DBEAFE] uppercase">
              <LayoutGrid className="h-3.5 w-3.5 text-[#C5FF41]" aria-hidden="true" />
              <span>Gemini Canvas</span>
            </p>
            <h3 className="sawad-display mt-1 text-xl font-extrabold leading-tight sm:text-2xl">
              {isRtl
                ? 'أعمالي التفاعلية على Gemini Canvas'
                : 'Gemini Canvas Interactive Creations'}
            </h3>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-white/90 sm:text-sm">
              {isRtl
                ? 'عملان تفاعليان منشوران عبر Gemini Canvas — افتح أي رابط أدناه لتجربتهما مباشرة.'
                : 'Two live interactive creations published via Gemini Canvas — open either link below to explore directly.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenProject}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 self-start whitespace-nowrap rounded-xl bg-white px-4 text-xs font-extrabold text-[#121212] transition-colors hover:bg-[#C5FF41] sm:self-auto"
          >
            <span>{isRtl ? 'تفاصيل المشروع' : 'Full Details'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 2 Live Gemini Canvas Links */}
      <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 sm:p-7">
        {GEMINI_CANVAS_LINKS.map((item, idx) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-xl border border-[#E1DED7] bg-[#FAF9F6] px-4 py-4 text-start transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] dark:border-[#2C2C2C] dark:bg-[#141414] dark:hover:border-[#60A5FA] dark:hover:bg-[#2563EB]/16"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="sawad-display inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/12 text-xs font-extrabold text-[#1D4ED8] dark:bg-[#2563EB]/25 dark:text-[#93C5FD]">
                0{idx + 1}
              </span>
              <div className="min-w-0">
                <span className="block truncate text-sm font-bold text-[#121212] dark:text-[#F5F5F5]">
                  {item.label[lang]}
                </span>
                <span
                  dir="ltr"
                  className="block truncate text-[11px] text-[#666666] dark:text-[#9A9A9A]"
                >
                  {item.url.replace('https://', '')}
                </span>
              </div>
            </div>
            <ExternalLink
              className="h-4 w-4 shrink-0 text-[#2563EB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#60A5FA]"
              aria-hidden="true"
            />
          </a>
        ))}
      </div>
    </div>
  );
}
