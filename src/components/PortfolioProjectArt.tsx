import type { ProjectCategoryId } from '../types/portfolio';

interface PortfolioProjectArtProps {
  category: ProjectCategoryId;
  title: string;
  imageUrl?: string;
  imageFit?: 'cover' | 'contain';
}

/**
 * Renders the project's real uploaded visual when available, falling back to
 * vibrant 4-color sticky-note vector thumbnails adapted for Light and Dark modes.
 */
export function PortfolioProjectArt({
  category,
  title,
  imageUrl,
  imageFit = 'cover',
}: PortfolioProjectArtProps) {
  if (imageUrl) {
    const isContain = imageFit === 'contain';
    return (
      <div
        className={`relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden sm:h-full sm:aspect-auto ${
          isContain ? 'bg-[#FAF9F5] p-3' : 'bg-[#F5F4EF] dark:bg-[#161616]'
        }`}
      >
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          decoding="async"
          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
            isContain ? 'object-contain' : 'object-cover object-top'
          }`}
        />
      </div>
    );
  }

  switch (category) {
    case 'math-lessons':
    case 'nearpod':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#ECFCCB] sm:h-full sm:aspect-auto dark:bg-[#17210D]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <defs>
              <pattern id="sw-np-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path
                  d="M24 0H0V24"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.14"
                  strokeWidth="1"
                  className="text-[#365314] dark:text-[#C5FF41]"
                />
              </pattern>
            </defs>
            <rect width="320" height="200" fill="url(#sw-np-grid)" />
            <line
              x1="36"
              y1="148"
              x2="284"
              y2="148"
              stroke="currentColor"
              strokeOpacity="0.4"
              strokeWidth="1.2"
              className="text-[#365314] dark:text-[#C5FF41]"
            />
            <line
              x1="160"
              y1="26"
              x2="160"
              y2="176"
              stroke="currentColor"
              strokeOpacity="0.4"
              strokeWidth="1.2"
              className="text-[#365314] dark:text-[#C5FF41]"
            />
            <path
              d="M72 148 Q160 14 248 148"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.4"
              strokeLinecap="round"
              className="text-[#3F6212] dark:text-[#C5FF41]"
            />
            <circle cx="160" cy="81" r="6" className="fill-[#121212] dark:fill-white" />
            <circle cx="106" cy="111" r="4" className="fill-[#65A30D] dark:fill-[#C5FF41]" />
            <circle cx="214" cy="111" r="4" className="fill-[#65A30D] dark:fill-[#C5FF41]" />
          </svg>
        </div>
      );

    case 'canva-designs':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#FFF1EB] sm:h-full sm:aspect-auto dark:bg-[#26120B]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <rect
              x="52"
              y="34"
              width="110"
              height="132"
              rx="8"
              className="fill-white stroke-[#F46C38]/50 dark:fill-[#321910]"
              strokeWidth="1.2"
            />
            <circle cx="107" cy="86" r="28" fill="#F46C38" />
            <rect x="74" y="130" width="66" height="8" rx="4" className="fill-[#121212]/20 dark:fill-white/35" />
            <rect
              x="178"
              y="34"
              width="90"
              height="60"
              rx="8"
              className="fill-white stroke-[#F46C38]/40 dark:fill-[#321910]"
              strokeWidth="1.2"
            />
            <line
              x1="196"
              y1="58"
              x2="250"
              y2="58"
              className="stroke-[#121212]/80 dark:stroke-white/90"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line x1="196" y1="72" x2="236" y2="72" stroke="#F46C38" strokeWidth="2" strokeLinecap="round" />
            <rect
              x="178"
              y="106"
              width="90"
              height="60"
              rx="8"
              fill="#E25420"
              fillOpacity="0.16"
              stroke="#F46C38"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
            <path
              d="M196 146 L223 120 L250 146 Z"
              fill="none"
              className="stroke-[#121212] dark:stroke-white"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case 'stem-diploma':
    case 'canva-lessons':
    case 'canvas-lms':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#EFF6FF] sm:h-full sm:aspect-auto dark:bg-[#0E1A30]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <rect
              x="44"
              y="34"
              width="232"
              height="132"
              rx="8"
              className="fill-white stroke-[#3B82F6]/45 dark:fill-[#132444]"
              strokeWidth="1.4"
            />
            <line x1="44" y1="68" x2="276" y2="68" stroke="#3B82F6" strokeOpacity="0.25" strokeWidth="1.2" />
            <rect x="64" y="88" width="56" height="58" rx="6" fill="#2563EB" fillOpacity="0.25" stroke="#2563EB" strokeWidth="1.4" />
            <line
              x1="138"
              y1="96"
              x2="254"
              y2="96"
              className="stroke-[#121212]/85 dark:stroke-white/92"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line x1="138" y1="114" x2="234" y2="114" className="stroke-[#2563EB] dark:stroke-[#93C5FD]" strokeWidth="2" strokeLinecap="round" />
            <line x1="138" y1="132" x2="208" y2="132" stroke="#3B82F6" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
            <circle cx="68" cy="51" r="4.5" fill="#2563EB" />
            <line x1="84" y1="51" x2="148" y2="51" className="stroke-[#2563EB] dark:stroke-[#93C5FD]" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'canva-games':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#ECFCCB] sm:h-full sm:aspect-auto dark:bg-[#17210D]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <circle cx="112" cy="100" r="38" fill="none" className="stroke-[#3F6212] dark:stroke-[#C5FF41]" strokeWidth="2.2" strokeDasharray="6 4" />
            <polygon
              points="112,72 136,118 88,118"
              className="fill-[#C5FF41]/45 stroke-[#121212] dark:fill-[#C5FF41]/28 dark:stroke-white"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <rect
              x="176"
              y="66"
              width="66"
              height="66"
              rx="12"
              className="fill-white stroke-[#3F6212]/60 dark:fill-[#233213] dark:stroke-[#C5FF41]/65"
              strokeWidth="1.8"
            />
            <circle cx="195" cy="85" r="4.8" className="fill-[#3F6212] dark:fill-[#C5FF41]" />
            <circle cx="223" cy="113" r="4.8" className="fill-[#3F6212] dark:fill-[#C5FF41]" />
            <circle cx="209" cy="99" r="4.8" className="fill-[#121212] dark:fill-white" />
          </svg>
        </div>
      );

    case 'presentations':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#FFF1EB] sm:h-full sm:aspect-auto dark:bg-[#26120B]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <rect
              x="64"
              y="40"
              width="192"
              height="116"
              rx="8"
              className="fill-white stroke-[#F46C38]/50 dark:fill-[#321910]"
              strokeWidth="1.4"
            />
            <rect x="82" y="60" width="76" height="74" rx="6" fill="#E25420" fillOpacity="0.28" stroke="#F46C38" strokeWidth="1.4" />
            <line x1="176" y1="68" x2="236" y2="68" className="stroke-[#121212] dark:stroke-white" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="176" y1="86" x2="226" y2="86" className="stroke-[#E25420] dark:stroke-[#FDBA74]" strokeWidth="2" strokeLinecap="round" />
            <line x1="176" y1="104" x2="232" y2="104" stroke="#F46C38" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
            <line x1="128" y1="170" x2="192" y2="170" stroke="#F46C38" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'research':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#F5F3FF] sm:h-full sm:aspect-auto dark:bg-[#1D1132]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <rect
              x="92"
              y="30"
              width="136"
              height="140"
              rx="10"
              className="fill-white stroke-[#7C3AED]/45 dark:fill-[#2A1948] dark:stroke-[#A78BFA]/50"
              strokeWidth="1.4"
            />
            <line x1="114" y1="58" x2="206" y2="58" className="stroke-[#121212] dark:stroke-white" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="114" y="82" width="18" height="58" rx="3" fill="#7C3AED" fillOpacity="0.35" />
            <rect x="142" y="98" width="18" height="42" rx="3" fill="#7C3AED" fillOpacity="0.65" />
            <rect x="170" y="72" width="18" height="68" rx="3" fill="#7C3AED" />
            <line x1="112" y1="146" x2="208" y2="146" className="stroke-[#7C3AED]/55 dark:stroke-[#C4B5FD]/55" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'notebooklm':
    case 'google-ai-studio':
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#F5F3FF] sm:h-full sm:aspect-auto dark:bg-[#1D1132]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <line x1="90" y1="112" x2="160" y2="62" className="stroke-[#7C3AED]/55 dark:stroke-[#C4B5FD]/55" strokeWidth="1.8" />
            <line x1="160" y1="62" x2="230" y2="112" className="stroke-[#7C3AED]/55 dark:stroke-[#C4B5FD]/55" strokeWidth="1.8" />
            <line x1="90" y1="112" x2="160" y2="146" className="stroke-[#7C3AED] dark:stroke-[#A78BFA]" strokeWidth="1.8" />
            <line x1="230" y1="112" x2="160" y2="146" className="stroke-[#7C3AED] dark:stroke-[#A78BFA]" strokeWidth="1.8" />
            <line x1="160" y1="62" x2="160" y2="146" stroke="#7C3AED" strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="4 4" />
            <circle cx="160" cy="62" r="11.5" className="fill-[#121212] dark:fill-white" />
            <circle cx="90" cy="112" r="8.5" className="fill-[#7C3AED] dark:fill-[#A78BFA]" />
            <circle cx="230" cy="112" r="8.5" fill="#7C3AED" className="stroke-white dark:stroke-[#DDD6FE]" strokeWidth="1.8" />
            <circle cx="160" cy="146" r="7.5" className="fill-white stroke-[#7C3AED] dark:fill-[#2E1065] dark:stroke-[#C4B5FD]" strokeWidth="2" />
          </svg>
        </div>
      );

    default:
      return (
        <div
          aria-label={title}
          className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#EFF6FF] sm:h-full sm:aspect-auto dark:bg-[#0E1A30]"
        >
          <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
            <rect
              x="108"
              y="34"
              width="104"
              height="132"
              rx="8"
              className="fill-white stroke-[#2563EB]/50 dark:fill-[#132444] dark:stroke-[#60A5FA]/50"
              strokeWidth="1.4"
            />
            <line x1="126" y1="62" x2="194" y2="62" className="stroke-[#121212] dark:stroke-white" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="126" y1="84" x2="188" y2="84" className="stroke-[#2563EB] dark:stroke-[#93C5FD]" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="126" y1="100" x2="180" y2="100" stroke="#3B82F6" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="126" y1="116" x2="190" y2="116" stroke="#3B82F6" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="140" cy="140" r="9.5" fill="none" className="stroke-[#2563EB] dark:stroke-[#60A5FA]" strokeWidth="2.2" />
          </svg>
        </div>
      );
  }
}
