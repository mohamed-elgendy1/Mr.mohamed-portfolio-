import type { ProjectCategoryId } from '../types/portfolio';

interface PortfolioProjectArtProps {
  category: ProjectCategoryId;
  title: string;
}

/**
 * Deliberate editorial vector artwork matched to each project category so template
 * and in-progress cards look intentional without fabricating fake screenshots of work.
 */
export function PortfolioProjectArt({ category, title }: PortfolioProjectArtProps) {
  switch (category) {
    case 'nearpod':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#edf2ef] dark:bg-[#132022]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <defs>
              <pattern id="np-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M24 0H0V24" fill="none" stroke="currentColor" strokeOpacity="0.09" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="320" height="200" fill="url(#np-grid)" className="text-[#1f3c33] dark:text-[#b7cec4]" />
            <line x1="40" y1="150" x2="280" y2="150" stroke="#556f64" strokeOpacity="0.4" strokeWidth="1.2" />
            <line x1="160" y1="28" x2="160" y2="174" stroke="#556f64" strokeOpacity="0.4" strokeWidth="1.2" />
            <path d="M74 150 Q160 12 246 150" fill="none" stroke="#9b7338" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="160" cy="81" r="5" fill="#142b23" className="dark:fill-[#e9cfa0]" />
            <circle cx="106" cy="112" r="3.5" fill="#9b7338" />
            <circle cx="214" cy="112" r="3.5" fill="#9b7338" />
          </svg>
        </div>
      );

    case 'canva-designs':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#f4efe4] dark:bg-[#1a1f24]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <rect x="52" y="34" width="110" height="132" rx="4" fill="#dfece5" stroke="#556f64" strokeOpacity="0.35" className="dark:fill-[#1d322c]" />
            <circle cx="107" cy="86" r="28" fill="#c9a562" fillOpacity="0.58" />
            <rect x="178" y="34" width="90" height="60" rx="4" fill="#e6dcc8" stroke="#9b7338" strokeOpacity="0.35" className="dark:fill-[#2a2722]" />
            <rect x="178" y="106" width="90" height="60" rx="4" fill="#d9dfe6" stroke="#666982" strokeOpacity="0.35" className="dark:fill-[#222731]" />
            <path d="M196 144 L223 118 L250 144 Z" fill="none" stroke="#142b23" strokeWidth="1.8" className="dark:stroke-[#e9cfa0]" />
          </svg>
        </div>
      );

    case 'canva-lessons':
    case 'canvas-lms':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#eceee9] dark:bg-[#131d21]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <rect x="44" y="34" width="232" height="132" rx="6" fill="none" stroke="#556f64" strokeOpacity="0.4" strokeWidth="1.4" />
            <line x1="44" y1="68" x2="276" y2="68" stroke="#556f64" strokeOpacity="0.25" strokeWidth="1.2" />
            <rect x="64" y="88" width="56" height="58" rx="3" fill="#9b7338" fillOpacity="0.22" />
            <line x1="138" y1="94" x2="254" y2="94" stroke="#142b23" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round" className="dark:stroke-[#d9e4de]" />
            <line x1="138" y1="112" x2="232" y2="112" stroke="#556f64" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
            <line x1="138" y1="130" x2="210" y2="130" stroke="#556f64" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
            <circle cx="68" cy="51" r="4" fill="#9b7338" />
            <line x1="82" y1="51" x2="144" y2="51" stroke="#556f64" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'canva-games':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#f1eee6] dark:bg-[#192023]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <circle cx="112" cy="100" r="38" fill="none" stroke="#9b7338" strokeWidth="2.2" strokeDasharray="5 4" />
            <polygon points="112,72 136,118 88,118" fill="#556f64" fillOpacity="0.28" stroke="#142b23" strokeWidth="1.8" className="dark:stroke-[#e9cfa0]" />
            <rect x="176" y="66" width="66" height="66" rx="10" fill="none" stroke="#142b23" strokeWidth="2" className="dark:stroke-[#d9e4de]" />
            <circle cx="195" cy="85" r="4.5" fill="#9b7338" />
            <circle cx="223" cy="113" r="4.5" fill="#9b7338" />
            <circle cx="209" cy="99" r="4.5" fill="#556f64" />
          </svg>
        </div>
      );

    case 'presentations':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#efede9] dark:bg-[#151c22]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <rect x="64" y="42" width="192" height="114" rx="5" fill="#faf7f0" stroke="#556f64" strokeOpacity="0.4" strokeWidth="1.4" className="dark:fill-[#1c262f]" />
            <rect x="82" y="62" width="76" height="72" rx="3" fill="#9b7338" fillOpacity="0.22" />
            <line x1="176" y1="68" x2="236" y2="68" stroke="#142b23" strokeWidth="2.4" strokeLinecap="round" className="dark:stroke-[#e9cfa0]" />
            <line x1="176" y1="86" x2="226" y2="86" stroke="#556f64" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
            <line x1="176" y1="102" x2="232" y2="102" stroke="#556f64" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
            <line x1="128" y1="170" x2="192" y2="170" stroke="#9b7338" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'notebooklm':
    case 'google-ai-studio':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#eaedf2] dark:bg-[#121925]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <line x1="90" y1="112" x2="160" y2="64" stroke="#666982" strokeOpacity="0.5" strokeWidth="1.6" />
            <line x1="160" y1="64" x2="230" y2="112" stroke="#666982" strokeOpacity="0.5" strokeWidth="1.6" />
            <line x1="90" y1="112" x2="160" y2="144" stroke="#9b7338" strokeOpacity="0.55" strokeWidth="1.6" />
            <line x1="230" y1="112" x2="160" y2="144" stroke="#9b7338" strokeOpacity="0.55" strokeWidth="1.6" />
            <line x1="160" y1="64" x2="160" y2="144" stroke="#556f64" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="160" cy="64" r="11" fill="#142b23" className="dark:fill-[#e9cfa0]" />
            <circle cx="90" cy="112" r="8" fill="#9b7338" fillOpacity="0.82" />
            <circle cx="230" cy="112" r="8" fill="#556f64" fillOpacity="0.85" />
            <circle cx="160" cy="144" r="7" fill="#666982" fillOpacity="0.85" />
          </svg>
        </div>
      );

    default:
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#f2eee5] dark:bg-[#171e22]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <rect x="108" y="34" width="104" height="132" rx="4" fill="#faf7f0" stroke="#556f64" strokeOpacity="0.45" strokeWidth="1.4" className="dark:fill-[#1d272c]" />
            <line x1="126" y1="62" x2="194" y2="62" stroke="#142b23" strokeWidth="2.4" strokeLinecap="round" className="dark:stroke-[#e9cfa0]" />
            <line x1="126" y1="84" x2="188" y2="84" stroke="#556f64" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="126" y1="100" x2="180" y2="100" stroke="#556f64" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="126" y1="116" x2="190" y2="116" stroke="#556f64" strokeOpacity="0.35" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="140" cy="140" r="9" fill="none" stroke="#9b7338" strokeWidth="1.8" />
          </svg>
        </div>
      );
  }
}
