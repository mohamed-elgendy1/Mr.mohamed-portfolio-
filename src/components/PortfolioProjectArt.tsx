import type { ProjectCategoryId } from '../types/portfolio';

interface PortfolioProjectArtProps {
  category: ProjectCategoryId;
  title: string;
}

/**
 * Editorial monochrome + warm-orange vector thumbnails matched to each project category
 * for the dark charcoal (#171717) external landing page.
 */
export function PortfolioProjectArt({ category, title }: PortfolioProjectArtProps) {
  switch (category) {
    case 'nearpod':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#161616]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <defs>
              <pattern id="sw-np-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M24 0H0V24" fill="none" stroke="#383838" strokeOpacity="0.45" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="320" height="200" fill="url(#sw-np-grid)" />
            <line x1="36" y1="148" x2="284" y2="148" stroke="#525252" strokeWidth="1.2" />
            <line x1="160" y1="26" x2="160" y2="176" stroke="#525252" strokeWidth="1.2" />
            <path
              d="M72 148 Q160 14 248 148"
              fill="none"
              stroke="#FF8340"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <circle cx="160" cy="81" r="5" fill="#F5F5F5" />
            <circle cx="106" cy="111" r="3.5" fill="#FF8340" />
            <circle cx="214" cy="111" r="3.5" fill="#FF8340" />
          </svg>
        </div>
      );

    case 'canva-designs':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#161616]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <rect x="52" y="34" width="110" height="132" rx="6" fill="#222222" stroke="#383838" strokeWidth="1.2" />
            <circle cx="107" cy="86" r="28" fill="#FF8340" fillOpacity="0.82" />
            <rect x="74" y="130" width="66" height="8" rx="4" fill="#383838" />
            <rect x="178" y="34" width="90" height="60" rx="6" fill="#242424" stroke="#383838" strokeWidth="1.2" />
            <line x1="196" y1="58" x2="250" y2="58" stroke="#F5F5F5" strokeOpacity="0.8" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="196" y1="72" x2="236" y2="72" stroke="#8A8A8A" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="178" y="106" width="90" height="60" rx="6" fill="#1F1F1F" stroke="#FF8340" strokeOpacity="0.45" strokeWidth="1.2" />
            <path d="M196 146 L223 120 L250 146 Z" fill="none" stroke="#F5F5F5" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
        </div>
      );

    case 'canva-lessons':
    case 'canvas-lms':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#161616]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <rect x="44" y="34" width="232" height="132" rx="6" fill="#1F1F1F" stroke="#383838" strokeWidth="1.4" />
            <line x1="44" y1="68" x2="276" y2="68" stroke="#2E2E2E" strokeWidth="1.2" />
            <rect x="64" y="88" width="56" height="58" rx="4" fill="#FF8340" fillOpacity="0.2" stroke="#FF8340" strokeOpacity="0.55" strokeWidth="1.2" />
            <line x1="138" y1="96" x2="254" y2="96" stroke="#F5F5F5" strokeOpacity="0.88" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="138" y1="114" x2="234" y2="114" stroke="#8A8A8A" strokeWidth="2" strokeLinecap="round" />
            <line x1="138" y1="132" x2="208" y2="132" stroke="#525252" strokeWidth="2" strokeLinecap="round" />
            <circle cx="68" cy="51" r="4" fill="#FF8340" />
            <line x1="84" y1="51" x2="148" y2="51" stroke="#8A8A8A" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'canva-games':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#161616]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <circle cx="112" cy="100" r="38" fill="none" stroke="#FF8340" strokeWidth="2" strokeDasharray="5 4" />
            <polygon points="112,72 136,118 88,118" fill="#FF8340" fillOpacity="0.2" stroke="#F5F5F5" strokeWidth="1.8" strokeLinejoin="round" />
            <rect x="176" y="66" width="66" height="66" rx="10" fill="#1F1F1F" stroke="#383838" strokeWidth="1.8" />
            <circle cx="195" cy="85" r="4.5" fill="#FF8340" />
            <circle cx="223" cy="113" r="4.5" fill="#FF8340" />
            <circle cx="209" cy="99" r="4.5" fill="#F5F5F5" />
          </svg>
        </div>
      );

    case 'presentations':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#161616]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <rect x="64" y="40" width="192" height="116" rx="6" fill="#1F1F1F" stroke="#383838" strokeWidth="1.4" />
            <rect x="82" y="60" width="76" height="74" rx="4" fill="#FF8340" fillOpacity="0.18" stroke="#FF8340" strokeOpacity="0.5" strokeWidth="1.2" />
            <line x1="176" y1="68" x2="236" y2="68" stroke="#F5F5F5" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="176" y1="86" x2="226" y2="86" stroke="#8A8A8A" strokeWidth="2" strokeLinecap="round" />
            <line x1="176" y1="104" x2="232" y2="104" stroke="#525252" strokeWidth="2" strokeLinecap="round" />
            <line x1="128" y1="170" x2="192" y2="170" stroke="#FF8340" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'notebooklm':
    case 'google-ai-studio':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#161616]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <line x1="90" y1="112" x2="160" y2="62" stroke="#525252" strokeWidth="1.6" />
            <line x1="160" y1="62" x2="230" y2="112" stroke="#525252" strokeWidth="1.6" />
            <line x1="90" y1="112" x2="160" y2="146" stroke="#FF8340" strokeOpacity="0.65" strokeWidth="1.6" />
            <line x1="230" y1="112" x2="160" y2="146" stroke="#FF8340" strokeOpacity="0.65" strokeWidth="1.6" />
            <line x1="160" y1="62" x2="160" y2="146" stroke="#383838" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="160" cy="62" r="11" fill="#F5F5F5" />
            <circle cx="90" cy="112" r="8" fill="#FF8340" />
            <circle cx="230" cy="112" r="8" fill="#383838" stroke="#8A8A8A" strokeWidth="1.5" />
            <circle cx="160" cy="146" r="7" fill="#262626" stroke="#FF8340" strokeWidth="1.8" />
          </svg>
        </div>
      );

    default:
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#161616]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <rect x="108" y="34" width="104" height="132" rx="6" fill="#1F1F1F" stroke="#383838" strokeWidth="1.4" />
            <line x1="126" y1="62" x2="194" y2="62" stroke="#F5F5F5" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="126" y1="84" x2="188" y2="84" stroke="#8A8A8A" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="126" y1="100" x2="180" y2="100" stroke="#525252" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="126" y1="116" x2="190" y2="116" stroke="#525252" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="140" cy="140" r="9" fill="none" stroke="#FF8340" strokeWidth="2" />
          </svg>
        </div>
      );
  }
}
