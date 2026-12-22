import type { ProjectCategoryId, SceneObjectId } from '../types/portfolio';

export interface RoomBackdropMeta {
  image: string;
  alt: string;
  placeName: { en: string; ar: string };
  marginNote: { en: string; ar: string };
  objectPosition?: string;
}

/**
 * Each clickable studio landmark transports the visitor into its own dedicated
 * illustrated place blending architectural calm with hand-drawn sketchbook craft.
 */
export const ROOM_BACKDROPS: Record<SceneObjectId, RoomBackdropMeta> = {
  'presentation-board': {
    image: '/src/assets/images/studio_design_v3_1797845380460.jpg',
    alt: 'Calm hand-painted creative design gallery with storyboard easel, framed watercolor art prints, and vintage camera',
    placeName: {
      en: 'Design & Presentations Gallery',
      ar: 'غرفة التصميم والعروض',
    },
    marginNote: {
      en: 'Stories & slides on the wall.',
      ar: 'القصص والشرائح على جدار العرض.',
    },
    objectPosition: '42% 45%',
  },
  laptop: {
    image: '/src/assets/images/studio_tech_v4_1797886790979.jpg',
    alt: 'Curated hand-painted AI and tech studio with silver laptop, drawing tablet, brass desk lamp, live flip calendar, and corkboard',
    placeName: {
      en: 'AI & Tech Studio',
      ar: 'غرفة التقنية والذكاء الاصطناعي',
    },
    marginNote: {
      en: 'Focus, code & interactive lessons.',
      ar: 'تركيز وأدوات ذكية ودروس تفاعلية.',
    },
    objectPosition: '50% 50%',
  },
  'math-book': {
    image: '/src/assets/images/studio_math_v4_1797886789082.jpg',
    alt: 'Uncluttered sunlit mathematics drafting room with slate chalkboard, spiral parabola sketchbook, brass compass, live flip calendar, and set square',
    placeName: {
      en: 'Math & Geometry Room',
      ar: 'غرفة الرياضيات والهندسة',
    },
    marginNote: {
      en: 'Proofs, curves & clear intuition.',
      ar: 'براهين ومنحنيات ووضوح بصري.',
    },
    objectPosition: '50% 50%',
  },
  character: {
    image: '/src/assets/images/hub_day_seated_v17_1797935261228.jpg',
    alt: 'Mohamed Alaa semi-reclined comfortably on a sage sofa clear of the wall frames and clock, with folded prayer rug on the right edge, coffee-table smartphone, half-empty tea glass, and empty dessert plate with crumbs',
    placeName: {
      en: 'Living Room Lounge',
      ar: 'الصالة الرئيسية',
    },
    marginNote: {
      en: 'Educator, builder & lifelong learner.',
      ar: 'معلم ومصمم تجارب تعليمية.',
    },
    objectPosition: '50% 56%',
  },
  'treehouse-library': {
    image: '/src/assets/images/studio_library_v3_1797845378697.jpg',
    alt: 'Double-height hand-painted library overlooking olive hills with tall oak bookshelves and archive desk',
    placeName: {
      en: 'Library & Archive Room',
      ar: 'مكتبة المشاريع والأرشيف',
    },
    marginNote: {
      en: 'Curated shelves of real work.',
      ar: 'أرفف منظّمة للأعمال الحقيقية.',
    },
    objectPosition: '55% 42%',
  },
  documents: {
    image: '/src/assets/images/studio_library_v3_1797845378697.jpg',
    alt: 'Hand-painted archive desk with linen folders, rolled blueprints, open ledger book, and brass banker lamp',
    placeName: {
      en: 'Library & Archive Room',
      ar: 'مكتبة المشاريع والأرشيف',
    },
    marginNote: {
      en: 'Worksheets, PDFs & study notes.',
      ar: 'أوراق عمل ومراجع وملاحظات منظمة.',
    },
    objectPosition: '48% 72%',
  },
  'drawing-tools': {
    image: '/src/assets/images/studio_design_v3_1797845380460.jpg',
    alt: 'Curated creative desk with vintage rangefinder camera, swatch fan, sage ruler, watercolor palette, and brush jar',
    placeName: {
      en: 'Design & Presentations Gallery',
      ar: 'غرفة التصميم والعروض',
    },
    marginNote: {
      en: 'Color, frame & visual craft.',
      ar: 'الألوان والتكوين والعمل البصري.',
    },
    objectPosition: '55% 74%',
  },
};

interface SectionPreviewArtProps {
  objectId: SceneObjectId;
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionPreviewArt({
  objectId,
  theme = 'light',
  className = 'h-full w-full',
}: SectionPreviewArtProps) {
  const room = ROOM_BACKDROPS[objectId];
  const isDark = theme === 'dark';

  return (
    <div className={`relative overflow-hidden cutting-mat-board ${className}`}>
      <img
        src={room.image}
        alt={room.alt}
        referrerPolicy="no-referrer"
        style={{ objectPosition: room.objectPosition ?? '50% 50%' }}
        className={`h-full w-full object-cover transition-all duration-500 ${
          isDark ? 'brightness-[0.86] contrast-[1.04]' : 'brightness-100'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717]/55 via-transparent to-transparent"
      />
    </div>
  );
}

export function CategoryMonogramArt({
  category,
  label,
  accentColor,
  coverImage,
  coverFit = 'cover',
  coverAlt,
}: {
  category: ProjectCategoryId;
  label: string;
  accentColor: string;
  coverImage?: string;
  coverFit?: 'cover' | 'contain';
  coverAlt?: string;
}) {
  const symbolMap: Record<ProjectCategoryId, string> = {
    'math-lessons': 'ML',
    'stem-diploma': 'ST',
    research: 'RS',
    nearpod: 'NP',
    'canva-designs': 'CD',
    'canva-lessons': 'CL',
    'canva-games': 'CG',
    notebooklm: 'NL',
    'google-ai-studio': 'AI',
    'canvas-lms': 'LM',
    presentations: 'PR',
    'pdf-resources': 'PDF',
  };

  if (coverImage) {
    const isContain = coverFit === 'contain';
    return (
      <div
        className={`relative h-44 w-full overflow-hidden sm:h-48 ${
          isContain ? 'bg-[#FAF9F5] p-3' : 'bg-[var(--color-paper-warm)]'
        }`}
      >
        <img
          src={coverImage}
          alt={coverAlt ?? label}
          loading="lazy"
          decoding="async"
          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
            isContain ? 'object-contain' : 'object-cover object-top'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/55 to-transparent"
        />
        <span className="pointer-events-none absolute bottom-2.5 start-3 rounded-md bg-black/70 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white backdrop-blur-xs ltr-inline">
          {label}
        </span>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-44 w-full items-end justify-between overflow-hidden bg-[var(--color-paper-warm)] p-5 sm:h-48"
      style={{
        backgroundImage: `linear-gradient(135deg, ${accentColor}1c 0%, transparent 65%)`,
      }}
    >
      <svg
        viewBox="0 0 220 120"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-20"
      >
        <circle cx="170" cy="24" r="56" fill={accentColor} fillOpacity="0.2" />
        <path
          d="M110 120 C130 70, 175 45, 220 35"
          fill="none"
          stroke={accentColor}
          strokeWidth="2"
        />
        <path
          d="M140 120 C158 84, 186 68, 220 62"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
      </svg>

      <div className="relative z-10 min-w-0">
        <span className="font-display block text-3xl font-semibold tracking-tight text-[var(--color-forest)] ltr-inline">
          {symbolMap[category]}
        </span>
        <span className="mt-1 block truncate text-xs font-medium text-[var(--color-ink-muted)] ltr-inline">
          {label}
        </span>
      </div>
    </div>
  );
}
