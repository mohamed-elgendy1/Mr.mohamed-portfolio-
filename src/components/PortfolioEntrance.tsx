import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Compass,
  Cpu,
  FileText,
  GraduationCap,
  Home,
  Layers,
  LayoutGrid,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { AchievementsSection } from './AchievementsSection';
import {
  DraggableSticker,
  LightningBoltSticker,
  MiniStarDot,
  ScrollWordReveal,
  SparkleStarSticker,
} from './InteractiveStickers';
import { FeaturedAppsShowcase } from './FeaturedAppsShowcase';
import { GeminiCanvasShowcase } from './GeminiCanvasShowcase';
import { NotebookLMShowcase } from './NotebookLMShowcase';
import { PortfolioProjectArt } from './PortfolioProjectArt';
import { CHARACTER_ARTWORK_PATH } from '../data/seedData';
import {
  SHOWCASE_GROUPS,
  filterProjectsByShowcaseGroup,
  getShowcaseGroupForCategory,
  type ShowcaseGroupId,
} from '../utils/portfolioFilters';
import { pickText } from '../utils/portfolioLogic';
import {
  searchPortfolio,
  type PortfolioTopicAction,
} from '../utils/searchIndex';
import type {
  AchievementItem,
  Language,
  PortfolioProfile,
  ProjectCategoryId,
  ProjectItem,
  ResourceTemplate,
} from '../types/portfolio';

export const EXTERNAL_TOUR_URL =
  'https://mohamed-alaa-interactive-portfolio.ai.studio';

const PROFILE_HERO_PORTRAIT =
  '/src/assets/images/mohamed_orange_bw_portrait_1797937101565.jpg';

interface PortfolioEntranceProps {
  lang: Language;
  theme: 'light' | 'dark';
  profile: PortfolioProfile;
  projects: ProjectItem[];
  resources: ResourceTemplate[];
  achievements: AchievementItem[];
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
  onBeginJourney: () => void;
  onOpenContact: () => void;
  onSelectProject: (projectId: string) => void;
  onAddAchievement: (item: AchievementItem) => void;
  onDeleteAchievement: (id: string) => void;
  onNavigateTopic: (action: PortfolioTopicAction) => void;
}

const SECTION_IDS = [
  'home',
  'about',
  'work',
  'resources',
  'achievements',
  'interactive-world',
  'contact',
] as const;

type SectionAnchorId = (typeof SECTION_IDS)[number];

type StickyTone = 'orange' | 'green' | 'blue' | 'purple';

const TONE_STYLES: Record<
  StickyTone,
  {
    text: string;
    bg: string;
    borderHover: string;
    tabActive: string;
    iconBox: string;
    arrowHover: string;
  }
> = {
  orange: {
    text: 'text-[#C2410C] dark:text-[#F46C38]',
    bg: 'bg-[#E25420]',
    borderHover: 'hover:border-[#E25420]/65 dark:hover:border-[#F46C38]/65',
    tabActive: 'bg-[#E25420] text-white',
    iconBox:
      'bg-[#FFF1EB] text-[#E25420] border-[#FDBA74]/50 dark:bg-[#E25420]/16 dark:text-[#F46C38] dark:border-[#E25420]/30',
    arrowHover:
      'group-hover:border-[#E25420] group-hover:bg-[#E25420] group-hover:text-white',
  },
  green: {
    text: 'text-[#4D7C0F] dark:text-[#C5FF41]',
    bg: 'bg-[#C5FF41]',
    borderHover: 'hover:border-[#65A30D]/65 dark:hover:border-[#C5FF41]/65',
    tabActive: 'bg-[#C5FF41] text-[#121212]',
    iconBox:
      'bg-[#ECFCCB] text-[#3F6212] border-[#A3E635]/60 dark:bg-[#C5FF41]/14 dark:text-[#C5FF41] dark:border-[#C5FF41]/30',
    arrowHover:
      'group-hover:border-[#C5FF41] group-hover:bg-[#C5FF41] group-hover:text-[#121212]',
  },
  blue: {
    text: 'text-[#1D4ED8] dark:text-[#60A5FA]',
    bg: 'bg-[#2563EB]',
    borderHover: 'hover:border-[#2563EB]/65 dark:hover:border-[#3B82F6]/65',
    tabActive: 'bg-[#2563EB] text-white',
    iconBox:
      'bg-[#EFF6FF] text-[#2563EB] border-[#93C5FD]/60 dark:bg-[#2563EB]/18 dark:text-[#60A5FA] dark:border-[#3B82F6]/35',
    arrowHover:
      'group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white',
  },
  purple: {
    text: 'text-[#6D28D9] dark:text-[#A78BFA]',
    bg: 'bg-[#7C3AED]',
    borderHover: 'hover:border-[#7C3AED]/65 dark:hover:border-[#A78BFA]/65',
    tabActive: 'bg-[#7C3AED] text-white',
    iconBox:
      'bg-[#F5F3FF] text-[#7C3AED] border-[#C4B5FD]/60 dark:bg-[#7C3AED]/18 dark:text-[#A78BFA] dark:border-[#8B5CF6]/35',
    arrowHover:
      'group-hover:border-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white',
  },
};

function getProjectTone(category: ProjectCategoryId): StickyTone {
  switch (category) {
    case 'nearpod':
    case 'canva-games':
      return 'green';
    case 'canva-designs':
    case 'presentations':
      return 'orange';
    case 'notebooklm':
    case 'google-ai-studio':
      return 'purple';
    case 'canva-lessons':
    case 'canvas-lms':
    default:
      return 'blue';
  }
}

function getGroupTone(groupId: ShowcaseGroupId): StickyTone {
  switch (groupId) {
    case 'math-learning':
      return 'green';
    case 'design':
    case 'presentations':
      return 'orange';
    case 'ai-tech':
      return 'purple';
    case 'stem':
    case 'reports':
      return 'blue';
    case 'all':
    default:
      return 'orange';
  }
}

const COPY = {
  en: {
    brand: 'MR. Mohamed Alaa',
    profileTagline:
      'A Mathematics Teacher & STEM Educator crafting clear, interactive visual learning experiences.',
    heroTitle: 'MR. Mohamed Alaa',
    heroSecond: 'EDUCATOR',
    roles: [
      'Mathematics Teacher',
      'STEM Education',
      'Educational Technology',
      'Creative Design',
      'AI & Technology',
    ],
    focusDomains: [
      { label: 'Core Discipline', value: 'Mathematics', tone: 'green' as StickyTone },
      { label: 'Academic Track', value: 'STEM Diploma', tone: 'blue' as StickyTone },
      { label: 'Digital Craft', value: 'EdTech & AI', tone: 'purple' as StickyTone },
    ],
    heroLead:
      'Welcome to my personal portfolio—bringing together structured mathematics instruction, STEM inquiry, educational technology, and creative visual design alongside an interactive illustrated world you can freely explore.',
    cta: "LET'S BEGIN OUR JOURNEY",
    enterShort: 'Enter Studio World',
    browseWork: 'View selected work',
    stickyHeading: 'Core Pillars',
    stickyCards: [
      {
        id: 'design-note',
        tone: 'orange' as StickyTone,
        title: 'Creative Design, Visuals & Decks',
        subtitle: 'Canva infographics, posters & lesson storytelling',
        icon: Layers,
        action: 'design' as const,
      },
      {
        id: 'math-note',
        tone: 'green' as StickyTone,
        title: 'Mathematics, Proofs & STEM',
        subtitle: 'Interactive lessons, graphing & inquiry thinking',
        icon: LayoutGrid,
        action: 'math' as const,
      },
      {
        id: 'edtech-note',
        tone: 'blue' as StickyTone,
        title: 'EdTech, Canvas LMS & Sheets',
        subtitle: 'Structured modules, rubrics & printable guides',
        icon: BookOpen,
        action: 'resources' as const,
      },
      {
        id: 'ai-note',
        tone: 'purple' as StickyTone,
        title: 'AI Tools, Prompts & Prototypes',
        subtitle: 'NotebookLM, Google AI Studio & smart workflows',
        icon: Cpu,
        action: 'ai' as const,
      },
    ],
    worldModeLabel: 'Theme lighting',
    worldDay: 'Day',
    worldNight: 'Night',
    worldToggleHintDay: 'Switch site & studio world to Day mode',
    worldToggleHintNight: 'Switch site & studio world to Night mode',
    nav: [
      { id: 'home' as const, label: 'Home', href: '#home' },
      { id: 'about' as const, label: 'Philosophy', href: '#about' },
      { id: 'work' as const, label: 'Work', href: '#work' },
      { id: 'resources' as const, label: 'Resources', href: '#resources' },
      { id: 'achievements' as const, label: 'Achievements', href: '#achievements' },
      { id: 'interactive-world' as const, label: 'Studio World', href: '#interactive-world' },
      { id: 'contact' as const, label: 'Contact', href: '#contact' },
    ],
    searchPlaceholder: 'Search math, design, STEM, library...',
    searchOpen: 'Search portfolio',
    noResults: 'No matching sections or resources found.',
    toggleLang: 'ع',
    toggleLangAria: 'Switch language to Arabic',
    menuOpen: 'Open navigation menu',
    aboutTitle: 'Teaching & Approach',
    aboutSecond: 'Philosophy',
    pillars: [
      { id: 'math', title: 'Mathematics Teaching', key: 'teachingPhilosophy' as const, tone: 'green' as StickyTone },
      { id: 'stem', title: 'STEM Education', key: 'stemFocus' as const, tone: 'blue' as StickyTone },
      { id: 'edtech', title: 'Educational Technology', key: 'presentationApproach' as const, tone: 'orange' as StickyTone },
      { id: 'design', title: 'Creative Design', key: 'designApproach' as const, tone: 'purple' as StickyTone },
      { id: 'ai', title: 'AI Tools & Digital Learning', key: 'aiPhilosophy' as const, tone: 'green' as StickyTone },
    ],
    workTitle: 'Recent Projects',
    workSecond: 'Selected Work',
    workSubtitle:
      'Organized across mathematics, STEM, design, presentations, AI workflows, and printable reports. Entries marked as templates are ready for your real finished work and screenshots.',
    templateNote: 'Editable template',
    draftNote: 'Draft',
    publishedNote: 'Published',
    resourcesTitle: 'Tools & Templates',
    resourcesSecond: 'Resources',
    resourcesSubtitle:
      'Structured resource templates prepared for classroom lessons, STEM inquiry, AI preparation workflows, and printable mathematics sheets.',
    openLibrary: 'Open Digital Library',
    quickRoomsTitle: 'Direct Studio Sections',
    quickRooms: [
      { label: 'Mathematics Room', view: 'mathematics' as const, tone: 'green' as StickyTone },
      { label: 'AI & Technology', view: 'ai-technology' as const, tone: 'purple' as StickyTone },
      { label: 'Design Gallery', view: 'design-gallery' as const, tone: 'orange' as StickyTone },
    ],
    worldTitle: 'Interactive Studio',
    worldSecond: 'Virtual World',
    worldDesc:
      'Beyond this colorful editorial portfolio sits a hand-illustrated virtual residence you can pan, zoom, and explore room by room—complete with live desk clocks, an interactive quadratic chalkboard, engineering tools, a friendly studio cat, and working desk lighting.',
    worldPreviewDayLabel: 'Day preview selected',
    worldPreviewNightLabel: 'Night preview selected',
    contactTitle: 'Get in Touch',
    contactSecond: 'Collaboration',
    contactDesc:
      'Open to educational collaboration and thoughtful projects. Send a structured message draft or update your contact email directly inside the portfolio panel.',
    contactBtn: 'Open Contact Panel',
    footerNote: 'Dual-experience personal portfolio & interactive illustrated world.',
    imageAltDay:
      'Sunny morning watercolor garden archway leading into the interactive studio world',
    imageAltNight:
      'Starry twilight watercolor garden archway with golden lantern light leading into the interactive studio world',
  },
  ar: {
    brand: 'أ. محمد علاء',
    profileTagline:
      'معلم رياضيات وطالب دبلوم STEM أصمم تجارب تعليمية بصرية وتفاعلية واضحة وهادفة.',
    heroTitle: 'أ. محمد علاء',
    heroSecond: 'معلم رياضيات وتقنية تعليم',
    roles: [
      'معلم رياضيات',
      'تعليم STEM',
      'تكنولوجيا التعليم',
      'التصميم الإبداعي',
      'الذكاء الاصطناعي والتقنية',
    ],
    focusDomains: [
      { label: 'التخصص الأساسي', value: 'الرياضيات', tone: 'green' as StickyTone },
      { label: 'المسار الأكاديمي', value: 'دبلوم STEM', tone: 'blue' as StickyTone },
      { label: 'الإبداع الرقمي', value: 'تقنية التعليم والذكاء', tone: 'purple' as StickyTone },
    ],
    heroLead:
      'مرحبًا بكم في ملفي المهني الشخصي—حيث يلتقي تدريس الرياضيات المنهجي وتعلم STEM وتكنولوجيا التعليم والتصميم البصري، إلى جانب عالم تفاعلي مصوّر يمكن استكشافه بحرية.',
    cta: 'لنبدأ رحلتنا معاً',
    enterShort: 'دخول العالم التفاعلي',
    browseWork: 'تصفّح الأعمال المختارة',
    stickyHeading: 'المحاور الأساسية',
    stickyCards: [
      {
        id: 'design-note',
        tone: 'orange' as StickyTone,
        title: 'التصميم الإبداعي والعروض',
        subtitle: 'إنفوجرافيك Canva وملصقات ودروس بصرية',
        icon: Layers,
        action: 'design' as const,
      },
      {
        id: 'math-note',
        tone: 'green' as StickyTone,
        title: 'الرياضيات وتعليم STEM',
        subtitle: 'دروس تفاعلية وتمثيل بياني واستقصاء علمي',
        icon: LayoutGrid,
        action: 'math' as const,
      },
      {
        id: 'edtech-note',
        tone: 'blue' as StickyTone,
        title: 'تكنولوجيا التعليم والمكتبة',
        subtitle: 'وحدات Canvas LMS وأوراق عمل قابلة للطباعة',
        icon: BookOpen,
        action: 'resources' as const,
      },
      {
        id: 'ai-note',
        tone: 'purple' as StickyTone,
        title: 'الذكاء الاصطناعي والنماذج',
        subtitle: 'NotebookLM وGoogle AI Studio وأدوات ذكية',
        icon: Cpu,
        action: 'ai' as const,
      },
    ],
    worldModeLabel: 'مظهر الموقع والعالم',
    worldDay: 'نهار',
    worldNight: 'ليل',
    worldToggleHintDay: 'تبديل الموقع والعالم إلى الوضع النهاري الأبيض',
    worldToggleHintNight: 'تبديل الموقع والعالم إلى الوضع الليلي',
    nav: [
      { id: 'home' as const, label: 'الرئيسية', href: '#home' },
      { id: 'about' as const, label: 'الفلسفة', href: '#about' },
      { id: 'work' as const, label: 'الأعمال', href: '#work' },
      { id: 'resources' as const, label: 'الموارد', href: '#resources' },
      { id: 'achievements' as const, label: 'الإنجازات', href: '#achievements' },
      { id: 'interactive-world' as const, label: 'العالم التفاعلي', href: '#interactive-world' },
      { id: 'contact' as const, label: 'التواصل', href: '#contact' },
    ],
    searchPlaceholder: 'ابحث عن الرياضيات، التصميم، STEM، المكتبة...',
    searchOpen: 'البحث في المعرض',
    noResults: 'لا توجد نتائج مطابقة لبحثك.',
    toggleLang: 'en',
    toggleLangAria: 'تبديل اللغة إلى الإنجليزية',
    menuOpen: 'فتح قائمة التنقل',
    aboutTitle: 'التدريس والمنهجية',
    aboutSecond: 'فلسفة التعليم',
    pillars: [
      { id: 'math', title: 'تدريس الرياضيات', key: 'teachingPhilosophy' as const, tone: 'green' as StickyTone },
      { id: 'stem', title: 'تعليم STEM', key: 'stemFocus' as const, tone: 'blue' as StickyTone },
      { id: 'edtech', title: 'تكنولوجيا التعليم', key: 'presentationApproach' as const, tone: 'orange' as StickyTone },
      { id: 'design', title: 'التصميم الإبداعي', key: 'designApproach' as const, tone: 'purple' as StickyTone },
      { id: 'ai', title: 'أدوات الذكاء الاصطناعي والتعلّم الرقمي', key: 'aiPhilosophy' as const, tone: 'green' as StickyTone },
    ],
    workTitle: 'أحدث المشاريع',
    workSecond: 'الأعمال المختارة',
    workSubtitle:
      'منظمة ضمن محاور الرياضيات وSTEM والتصميم والعروض والذكاء الاصطناعي والتقارير القابلة للطباعة. البطاقات الموسومة كقالب جاهزة لإضافة أعمالك الحقيقية وصورها.',
    templateNote: 'قالب قابل للتعديل',
    draftNote: 'مسودة',
    publishedNote: 'منشور',
    resourcesTitle: 'الأدوات والقوالب',
    resourcesSecond: 'الموارد الرقمية',
    resourcesSubtitle:
      'قوالب موارد منظمة لدروس الصف، واستقصاء STEM، وملاحظات إعداد الدروس بالذكاء الاصطناعي، وأوراق الرياضيات القابلة للطباعة.',
    openLibrary: 'فتح المكتبة الرقمية',
    quickRoomsTitle: 'أقسام العالم التفاعلي',
    quickRooms: [
      { label: 'غرفة الرياضيات', view: 'mathematics' as const, tone: 'green' as StickyTone },
      { label: 'الذكاء الاصطناعي والتقنية', view: 'ai-technology' as const, tone: 'purple' as StickyTone },
      { label: 'معرض التصميم', view: 'design-gallery' as const, tone: 'orange' as StickyTone },
    ],
    worldTitle: 'الاستوديو التفاعلي',
    worldSecond: 'العالم المصوّر',
    worldDesc:
      'إلى جانب هذا الموقع المهني، يمكنك الدخول إلى شقة افتراضية مرسومة يدويًا للتنقل بين الغرف بحرية، وتجربة الساعات الحية وسبورة الدوال وأدوات الهندسة وقطة الاستوديو والمصباح التفاعلي.',
    worldPreviewDayLabel: 'معاينة الوضع النهاري',
    worldPreviewNightLabel: 'معاينة الوضع الليلي',
    contactTitle: 'لنتواصل معاً',
    contactSecond: 'التعاون والمشاريع',
    contactDesc:
      'نرحب بالتعاون التربوي والمشاريع التعليمية الهادفة. يمكنك كتابة مسودة رسالة أو تحديث بريد التواصل مباشرة داخل نافذة التواصل.',
    contactBtn: 'فتح نافذة التواصل',
    footerNote: 'ملف مهني مزدوج التجربة يجمع بين العرض الاحترافي والعالم التفاعلي.',
    imageAltDay:
      'بوابة حديقة صباحية مشرقة مرسومة بالألوان المائية تقود إلى عالم الاستوديو التفاعلي',
    imageAltNight:
      'مشهد ليلي مرسوم بالألوان المائية لبوابة حديقة مضيئة تقود إلى عالم الاستوديو التفاعلي',
  },
};

const NAV_ICONS: Record<SectionAnchorId, typeof Home> = {
  home: Home,
  about: BookOpen,
  work: Briefcase,
  resources: Wrench,
  achievements: Award,
  'interactive-world': Compass,
  contact: Mail,
};

const RESOURCE_TONES: StickyTone[] = ['green', 'blue', 'purple', 'orange'];

interface StackedHeadingProps {
  id: string;
  title: string;
  second: string;
  isRtl: boolean;
  as?: 'h1' | 'h2';
}

function MrBrandWordmark({
  variant = 'card',
}: {
  variant?: 'hero' | 'card' | 'compact';
}) {
  if (variant === 'hero') {
    return (
      <span
        dir="ltr"
        className="group inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 align-middle"
      >
        <span className="sawad-display relative inline-flex -rotate-3 items-center justify-center rounded-xl border-2 border-[#121212] bg-[#C5FF41] px-3 py-1 text-[0.52em] font-black leading-none tracking-[0.08em] text-[#121212] uppercase shadow-[4px_4px_0_#E25420] transition-transform duration-200 group-hover:rotate-0 sm:px-3.5 sm:py-1.5 dark:border-[#121212] dark:shadow-[4px_4px_0_#7C3AED]">
          MR
        </span>
        <span className="inline-flex items-baseline gap-[0.24em]">
          <span>Mohamed</span>
          <span className="text-[#E25420] dark:text-[#F46C38]">Alaa</span>
        </span>
      </span>
    );
  }

  if (variant === 'compact') {
    return (
      <span dir="ltr" className="inline-flex items-center gap-1.5">
        <span className="sawad-display inline-flex -rotate-3 items-center justify-center rounded-md bg-[#C5FF41] px-1.5 py-0.5 text-[10px] font-black leading-none tracking-[0.06em] text-[#121212] uppercase shadow-[2px_2px_0_#E25420]">
          MR
        </span>
        <span className="font-extrabold">
          Mohamed <span className="text-[#F46C38]">Alaa</span>
        </span>
      </span>
    );
  }

  return (
    <span dir="ltr" className="group inline-flex items-center justify-center gap-2">
      <span className="sawad-display inline-flex -rotate-3 items-center justify-center rounded-lg border border-[#121212]/90 bg-[#C5FF41] px-2 py-0.5 text-[14px] font-black leading-none tracking-[0.07em] text-[#121212] uppercase shadow-[2.5px_2.5px_0_#E25420] transition-transform duration-200 group-hover:rotate-0">
        MR
      </span>
      <span className="font-extrabold tracking-tight text-[#121212]">
        Mohamed <span className="text-[#E25420]">Alaa</span>
      </span>
    </span>
  );
}

function StackedHeading({
  id,
  title,
  second,
  isRtl,
  as = 'h2',
}: StackedHeadingProps) {
  const HeadingTag = as;
  const isHero = as === 'h1';

  return (
    <div className="py-1">
      <HeadingTag
        id={id}
        className={`sawad-display text-balance font-extrabold leading-[1.04] text-[#121212] dark:text-[#F5F5F5] ${
          isHero
            ? isRtl
              ? 'text-[clamp(2.35rem,5.4vw,4.35rem)]'
              : 'text-[clamp(2.25rem,5.3vw,4.2rem)] tracking-[-0.035em]'
            : isRtl
              ? 'text-[clamp(1.85rem,4vw,2.75rem)]'
              : 'text-[clamp(2rem,4.4vw,3.1rem)] uppercase tracking-[-0.03em]'
        }`}
      >
        {isHero && !isRtl ? <MrBrandWordmark variant="hero" /> : title}
      </HeadingTag>
      <p
        aria-hidden="true"
        className={`sawad-display mt-1 font-extrabold leading-[0.95] text-[#C5C2BA] dark:text-[#4A4A4A] ${
          isHero
            ? isRtl
              ? 'text-[clamp(1.65rem,3.6vw,2.85rem)]'
              : 'text-[clamp(2rem,4.8vw,3.85rem)] uppercase tracking-[-0.035em]'
            : isRtl
              ? 'text-[clamp(1.4rem,3vw,2rem)]'
              : 'text-[clamp(1.5rem,3.4vw,2.35rem)] uppercase tracking-[-0.03em]'
        }`}
      >
        {second}
      </p>
    </div>
  );
}

function StickyNotePattern({ tone }: { tone: StickyTone }) {
  if (tone === 'orange') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 420 260"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M-30 220 C80 200, 120 120, 210 130 C300 140, 260 20, 440 30"
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M20 260 C130 230, 160 155, 250 165 C340 175, 310 75, 450 80"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (tone === 'green') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 420 260"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M-20 240 L95 45 L165 185 L265 15 L345 195 L440 60"
          fill="none"
          stroke="rgba(18,18,18,0.11)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40 270 L175 110 L250 225 L360 80 L450 210"
          fill="none"
          stroke="rgba(18,18,18,0.08)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (tone === 'blue') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 420 260"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <circle
          cx="340"
          cy="60"
          r="95"
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="5"
        />
        <circle
          cx="340"
          cy="60"
          r="155"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="4"
          strokeDasharray="10 10"
        />
        <path
          d="M-20 220 Q160 150 440 210"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="4"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 260"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="none"
    >
      <polygon
        points="210,15 390,95 340,245 140,225"
        fill="none"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <line
        x1="210"
        y1="15"
        x2="140"
        y2="225"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="3.5"
      />
      <line
        x1="390"
        y1="95"
        x2="140"
        y2="225"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="3.5"
      />
      <circle cx="210" cy="15" r="7" fill="rgba(255,255,255,0.28)" />
      <circle cx="390" cy="95" r="7" fill="rgba(255,255,255,0.22)" />
      <circle cx="340" cy="245" r="6" fill="rgba(255,255,255,0.22)" />
    </svg>
  );
}

export function PortfolioEntrance({
  lang,
  theme,
  profile,
  projects,
  resources,
  achievements,
  onToggleLanguage,
  onToggleTheme,
  onBeginJourney,
  onOpenContact,
  onSelectProject,
  onAddAchievement,
  onDeleteAchievement,
  onNavigateTopic,
}: PortfolioEntranceProps) {
  const copy = COPY[lang];
  const isRtl = lang === 'ar';
  const isInternalDark = theme === 'dark';

  const [workGroup, setWorkGroup] = useState<ShowcaseGroupId>('all');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionAnchorId>('home');
  const [portraitSrc, setPortraitSrc] = useState<string>(PROFILE_HERO_PORTRAIT);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id as SectionAnchorId);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const searchHits = useMemo(
    () => searchPortfolio(searchQuery, lang, projects, resources, 8),
    [searchQuery, lang, projects, resources]
  );

  const visibleProjects = useMemo(
    () => filterProjectsByShowcaseGroup(projects, workGroup),
    [projects, workGroup]
  );

  const scrollToSection = (href: string) => {
    const id = href.replace(/^#/, '') as SectionAnchorId;
    const el = document.getElementById(id);
    if (el) {
      setActiveSection(id);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleStickyCardAction = (action: 'design' | 'math' | 'resources' | 'ai') => {
    if (action === 'design') {
      setWorkGroup('design');
      scrollToSection('#work');
      return;
    }
    if (action === 'math') {
      setWorkGroup('math-learning');
      scrollToSection('#work');
      return;
    }
    if (action === 'ai') {
      setWorkGroup('ai-tech');
      scrollToSection('#work');
      return;
    }
    scrollToSection('#resources');
  };

  return (
    <div
      data-testid="portfolio-entrance"
      className="sawad-entrance min-h-screen w-full overflow-x-clip bg-[#F5F4EF] text-[#121212] transition-colors duration-300 dark:bg-[#121212] dark:text-[#F5F5F5]"
    >
      {/* Floating Centered Minimal Icon-Driven Navigation Bar (Crisp Dark Pill matching video in Day mode!) */}
      <header className="sticky top-0 z-40 px-3 pt-3 pb-2 sm:px-6 sm:pt-4">
        <div className="mx-auto flex w-full max-w-fit items-center justify-between gap-1 rounded-xl border border-[#222222] bg-[#121212]/95 px-1.5 py-1 text-[#F5F5F5] shadow-[0_12px_28px_rgba(0,0,0,0.22)] backdrop-blur sm:gap-1 sm:px-2 dark:border-[#2C2C2C] dark:bg-[#1B1B1B]/95 dark:shadow-[0_12px_28px_rgba(0,0,0,0.5)]">
          <nav
            aria-label={isRtl ? 'روابط الموقع' : 'Primary navigation'}
            className="hidden items-center gap-0.5 sm:flex"
          >
            {copy.nav.map((item) => {
              const Icon = NAV_ICONS[item.id];
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  title={item.label}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className={`group relative inline-flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-[#E25420]/22 text-[#F46C38]'
                      : 'text-[#A3A3A3] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon
                    className="h-[15px] w-[15px] transition-transform duration-200 group-hover:scale-105"
                    aria-hidden="true"
                  />
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 h-[2px] w-3.5 rounded-full bg-[#F46C38]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Compact mobile brand anchor */}
          <a
            href="#home"
            dir={isRtl ? undefined : 'ltr'}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="sawad-display inline-flex h-8 items-center whitespace-nowrap px-1.5 text-xs font-bold tracking-tight text-white sm:hidden"
          >
            {!isRtl ? <MrBrandWordmark variant="compact" /> : copy.brand}
          </a>

          <span
            aria-hidden="true"
            className="mx-1 hidden h-4 w-px bg-white/15 sm:block"
          />

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={copy.searchOpen}
              title={copy.searchOpen}
              data-testid="entrance-search-btn"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#A3A3A3] transition-colors hover:bg-white/10 hover:text-[#C5FF41]"
            >
              <Search className="h-[15px] w-[15px]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                isInternalDark ? copy.worldToggleHintDay : copy.worldToggleHintNight
              }
              title={
                isInternalDark ? copy.worldToggleHintDay : copy.worldToggleHintNight
              }
              data-testid="entrance-theme-toggle"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-lg text-[11px] font-semibold text-white transition-colors hover:bg-white/10 hover:text-[#C5FF41] md:w-auto md:px-2"
            >
              {isInternalDark ? (
                <Moon className="h-[15px] w-[15px] text-[#A78BFA]" aria-hidden="true" />
              ) : (
                <Sun className="h-[15px] w-[15px] text-[#C5FF41]" aria-hidden="true" />
              )}
              <span className="hidden md:inline">
                {isInternalDark ? copy.worldNight : copy.worldDay}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleLanguage}
              aria-label={copy.toggleLangAria}
              title={copy.toggleLangAria}
              data-testid="entrance-lang-toggle"
              className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#E25420] text-white transition-colors hover:bg-[#F46C38] ${
                lang === 'en'
                  ? 'text-[13px] font-bold leading-none'
                  : 'text-[11px] font-extrabold tracking-tight leading-none'
              }`}
            >
              {copy.toggleLang}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={copy.menuOpen}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#F46C38] sm:hidden"
            >
              <Menu className="h-[15px] w-[15px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Two-Column Editorial Container */}
      <div className="mx-auto max-w-[1280px] px-5 pt-5 pb-16 sm:px-8 sm:pt-8 lg:px-10 lg:pt-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[330px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[356px_minmax(0,1fr)] xl:gap-16">
          {/* LEFT COLUMN: Crisp White Profile Card with Dashed Orange Arc & Animated Sticker Effects */}
          <aside className="relative lg:sticky lg:top-24 lg:self-start">
            {/* Draggable gliding lightning bolt sticker overlapping portrait corner */}
            <DraggableSticker
              ariaLabel={
                isRtl
                  ? 'اسحب الصاعقة لتحريكها (نقر مزدوج للإرجاع)'
                  : 'Drag lightning sticker to move (double-click to reset)'
              }
              idleClassName="sticker-bolt-anim"
              className="absolute -top-5 right-1 z-30 h-14 w-12 drop-shadow-[0_6px_14px_rgba(124,58,237,0.35)] sm:-right-4 sm:h-16 sm:w-14"
            >
              <LightningBoltSticker className="h-full w-full" />
            </DraggableSticker>

            <div className="relative overflow-hidden rounded-[28px] border border-[#E1DED7] bg-white p-5 text-[#121212] shadow-[0_18px_46px_rgba(0,0,0,0.08)] sm:p-6 dark:border-transparent dark:shadow-[0_26px_64px_rgba(0,0,0,0.52)]">
              {/* Signature curved dashed orange line matching reference image */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 520"
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M-30 12 C55 110, 175 110, 235 -15"
                  fill="none"
                  stroke="#F46C38"
                  strokeWidth="3.5"
                  strokeDasharray="10 10"
                  strokeLinecap="round"
                />
                <path
                  d="M-30 355 C42 330, 82 292, 92 250"
                  fill="none"
                  stroke="#F46C38"
                  strokeWidth="3.5"
                  strokeDasharray="10 10"
                  strokeLinecap="round"
                />
              </svg>

              {/* High-Contrast B&W Portrait on Solid Burnt Orange */}
              <div className="relative z-10 overflow-hidden rounded-[22px] bg-[#C83A08] shadow-inner">
                <img
                  src={portraitSrc}
                  alt="Mohamed Alaa — high-contrast black-and-white portrait against a burnt-orange backdrop"
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (portraitSrc !== CHARACTER_ARTWORK_PATH) {
                      setPortraitSrc(CHARACTER_ARTWORK_PATH);
                    }
                  }}
                  className="aspect-square w-full object-cover object-top"
                />

                {/* Small crisp orange circle emblem at bottom-left corner matching reference */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-3.5 left-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F46C38] text-white shadow-[0_6px_16px_rgba(0,0,0,0.3)]"
                >
                  <GraduationCap className="h-5 w-5" />
                </span>
              </div>

              {/* Centered Profile Name & Tagline */}
              <div className="relative z-10 mt-6 text-center">
                <h2
                  dir={isRtl ? undefined : 'ltr'}
                  className="sawad-display text-[24px] font-extrabold leading-tight tracking-tight text-[#121212]"
                >
                  {!isRtl ? <MrBrandWordmark variant="card" /> : copy.brand}
                </h2>
                <p className="mx-auto mt-3 max-w-[260px] text-[14px] leading-relaxed font-medium text-[#525252]">
                  {copy.profileTagline}
                </p>
              </div>

              {/* Row of 4 functional action icon links */}
              <div className="relative z-10 mt-5 flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={onOpenContact}
                  title={isRtl ? 'التواصل' : 'Contact'}
                  aria-label={isRtl ? 'فتح نافذة التواصل' : 'Open contact panel'}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#E25420] transition-colors hover:bg-[#FFF0EB]"
                >
                  <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onBeginJourney}
                  title={copy.enterShort}
                  aria-label={copy.enterShort}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#121212] transition-colors hover:bg-[#C5FF41]"
                >
                  <Compass className="h-[18px] w-[18px]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('#resources')}
                  title={isRtl ? 'الموارد' : 'Resources'}
                  aria-label={isRtl ? 'الانتقال إلى الموارد' : 'Jump to resources'}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#2563EB] transition-colors hover:bg-[#EFF6FF]"
                >
                  <BookOpen className="h-[18px] w-[18px]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  title={copy.searchOpen}
                  aria-label={copy.searchOpen}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#7C3AED] transition-colors hover:bg-[#F5F3FF]"
                >
                  <Search className="h-[18px] w-[18px]" aria-hidden="true" />
                </button>
              </div>

              {/* Studio World lighting quick switch + primary action */}
              <div className="relative z-10 mt-5 border-t border-[#EAEAEA] pt-4">
                <a
                  href={EXTERNAL_TOUR_URL}
                  onClick={(e) => {
                    e.preventDefault();
                    onBeginJourney();
                  }}
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#121212] px-4 py-3 text-xs font-bold tracking-[0.04em] text-white transition-all duration-200 hover:bg-[#E25420]"
                >
                  <span>{copy.enterShort}</span>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isRtl
                        ? 'rotate-180 group-hover:-translate-x-1'
                        : 'group-hover:translate-x-1'
                    }`}
                    aria-hidden="true"
                  />
                </a>

                <div className="mt-3 flex items-center justify-between px-1 text-xs text-[#666666]">
                  <span>{copy.worldModeLabel}</span>
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-bold text-[#121212] transition-colors hover:text-[#E25420]"
                  >
                    {isInternalDark ? (
                      <Moon className="h-3.5 w-3.5 text-[#7C3AED]" aria-hidden="true" />
                    ) : (
                      <Sun className="h-3.5 w-3.5 text-[#E25420]" aria-hidden="true" />
                    )}
                    <span>{isInternalDark ? copy.worldNight : copy.worldDay}</span>
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: Bold Multi-Color Editorial Content */}
          <main className="min-w-0">
            {/* SECTION 1 — Hero Introduction + Animated Sparkle Star Stickers + 4-Color Sticky-Note Cards */}
            <section id="home" className="relative scroll-mt-24 pb-16 sm:pb-20 lg:pt-1">
              {/* Draggable 4-point sparkle star sticker hovering beside the hero title */}
              <DraggableSticker
                ariaLabel={
                  isRtl
                    ? 'اسحب النجمة لتحريكها (نقر مزدوج للإرجاع)'
                    : 'Drag sparkle star to move (double-click to reset)'
                }
                idleClassName="sticker-star-anim"
                className={`absolute -top-2 z-20 h-11 w-11 drop-shadow-[0_6px_14px_rgba(124,58,237,0.3)] sm:h-14 sm:w-14 ${
                  isRtl ? 'left-4 sm:left-10' : 'right-4 sm:right-10'
                }`}
              >
                <SparkleStarSticker className="h-full w-full" />
              </DraggableSticker>

              <DraggableSticker
                ariaLabel={
                  isRtl
                    ? 'اسحب النجمة الخضراء (نقر مزدوج للإرجاع)'
                    : 'Drag lime star sticker (double-click to reset)'
                }
                idleClassName="sticker-mini-anim"
                className={`absolute top-16 z-20 hidden h-6 w-6 sm:block ${
                  isRtl ? 'left-24' : 'right-24'
                }`}
              >
                <MiniStarDot color="#C5FF41" className="h-full w-full" />
              </DraggableSticker>

              <DraggableSticker
                ariaLabel={
                  isRtl
                    ? 'اسحب النجمة البرتقالية (نقر مزدوج للإرجاع)'
                    : 'Drag orange star sticker (double-click to reset)'
                }
                idleClassName="sticker-mini-anim"
                innerStyle={{ animationDelay: '1.1s' }}
                className={`absolute top-3 z-20 hidden h-4 w-4 sm:block ${
                  isRtl ? 'left-20' : 'right-28'
                }`}
              >
                <MiniStarDot color="#F46C38" className="h-full w-full" />
              </DraggableSticker>

              <StackedHeading
                id="hero-heading"
                title={copy.heroTitle}
                second={copy.heroSecond}
                isRtl={isRtl}
                as="h1"
              />

              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#3F3F3F] sm:text-[17px] dark:text-[#C2C2C2]">
                {copy.heroLead}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <a
                  href={EXTERNAL_TOUR_URL}
                  onClick={(e) => {
                    e.preventDefault();
                    onBeginJourney();
                  }}
                  data-testid="begin-journey-cta"
                  className="group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-xl bg-[#E25420] px-7 py-3.5 text-xs font-bold tracking-[0.06em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F46C38] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F46C38] sm:px-8 sm:py-4 sm:text-sm"
                >
                  <span>{copy.cta}</span>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isRtl
                        ? 'rotate-180 group-hover:-translate-x-1'
                        : 'group-hover:translate-x-1'
                    }`}
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#work');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#121212] underline decoration-[#C5C2BA] underline-offset-8 transition-colors hover:text-[#E25420] hover:decoration-[#E25420] dark:text-[#F5F5F5] dark:decoration-[#4A4A4A] dark:hover:text-[#C5FF41] dark:hover:decoration-[#C5FF41]"
                >
                  <span>{copy.browseWork}</span>
                  <ArrowDown className="h-3.5 w-3.5 text-[#E25420] dark:text-[#C5FF41]" aria-hidden="true" />
                </a>
              </div>

              {/* Clean 3-column color-coded domain summary */}
              <div className="mt-10 grid grid-cols-1 divide-y divide-[#E1DED7] border-y border-[#E1DED7] sm:grid-cols-3 sm:divide-x sm:divide-y-0 rtl:sm:divide-x-reverse dark:divide-[#2C2C2C] dark:border-[#2C2C2C]">
                {copy.focusDomains.map((item) => (
                  <div
                    key={item.label}
                    className="py-4 sm:px-6 sm:first:ps-0 sm:last:pe-0"
                  >
                    <p
                      className={`text-[11px] font-bold tracking-[0.08em] uppercase ${TONE_STYLES[item.tone].text}`}
                    >
                      {item.label}
                    </p>
                    <p className="sawad-display mt-1 text-lg font-extrabold text-[#121212] sm:text-xl dark:text-[#F5F5F5]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* SIGNATURE 4-COLOR STICKY-NOTE CARDS (Orange, Lime Green, Blue, Purple) */}
              <div
                aria-label={copy.stickyHeading}
                className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
              >
                {copy.stickyCards.map((card) => {
                  const Icon = card.icon;
                  const isLightCard = card.tone === 'green';
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleStickyCardAction(card.action)}
                      className={`sticky-note-card sticky-note-${card.tone} group flex min-h-[208px] w-full cursor-pointer flex-col justify-between p-6 text-start sm:min-h-[224px] sm:p-7`}
                    >
                      <StickyNotePattern tone={card.tone} />

                      <div className="relative z-10 flex items-start justify-between">
                        <Icon
                          className={`h-8 w-8 stroke-[1.9] ${
                            isLightCard ? 'text-[#121212]' : 'text-white'
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="relative z-10 mt-8 flex items-end justify-between gap-4">
                        <div className="min-w-0">
                          <h3
                            className={`sawad-display text-[21px] font-extrabold leading-[1.12] tracking-[-0.015em] sm:text-[23px] ${
                              isLightCard
                                ? 'text-[#121212]'
                                : 'text-white'
                            } ${isRtl ? '' : 'uppercase'}`}
                          >
                            {card.title}
                          </h3>
                          <p
                            className={`mt-2 text-xs font-medium leading-relaxed sm:text-[13px] ${
                              isLightCard ? 'text-[#121212]/80' : 'text-white/90'
                            }`}
                          >
                            {card.subtitle}
                          </p>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-transform duration-200 ${
                            isLightCard
                              ? 'border-[#121212]/60 text-[#121212] group-hover:bg-[#121212] group-hover:text-[#C5FF41]'
                              : 'border-white/70 text-white group-hover:bg-white group-hover:text-[#121212]'
                          }`}
                        >
                          <ArrowRight
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isRtl
                                ? 'rotate-180 group-hover:-translate-x-0.5'
                                : 'group-hover:translate-x-0.5'
                            }`}
                          />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Scroll-Linked Word-by-Word Opacity Reveal Statement (matching user reference video!) */}
            <section
              aria-label={isRtl ? 'رسالة التعليم' : 'Teaching Statement'}
              className="border-t border-[#E1DED7] py-16 sm:py-24 dark:border-[#2C2C2C]"
            >
              <ScrollWordReveal
                text={
                  isRtl
                    ? 'من فكرة رياضية مجردة إلى تجربة بصرية تفاعلية. أصمم دروساً وموارد تعليمية واضحة، تجمع بين عمق الرياضيات وإبداع التصميم وأدوات الذكاء الاصطناعي ليرى كل متعلّم الجمال وراء المعادلات.'
                    : 'From an abstract equation to an interactive visual experience. Clean, thoughtful learning tools built to spark curiosity, simplify mathematics, and blend STEM inquiry with modern AI design.'
                }
                className={`max-w-3xl text-[#121212] dark:text-[#F5F5F5] ${
                  isRtl
                    ? 'text-[clamp(1.6rem,3.6vw,2.5rem)] leading-[1.45]'
                    : 'text-[clamp(1.65rem,3.8vw,2.75rem)]'
                }`}
              />
            </section>

            {/* SECTION 2 — Introduction & Teaching Philosophy */}
            <section
              id="about"
              aria-labelledby="about-heading"
              className="scroll-mt-24 border-t border-[#E1DED7] py-16 sm:py-20 dark:border-[#2C2C2C]"
            >
              <StackedHeading
                id="about-heading"
                title={copy.aboutTitle}
                second={copy.aboutSecond}
                isRtl={isRtl}
              />

              <div className="mt-8 space-y-3">
                {copy.pillars.map((pillar, idx) => {
                  const palette = TONE_STYLES[pillar.tone];
                  return (
                    <div
                      key={pillar.id}
                      className={`group grid grid-cols-1 gap-3 rounded-2xl border border-[#E1DED7] bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-colors duration-200 hover:bg-[#FAF9F6] sm:grid-cols-[44px_1fr] sm:gap-4 sm:p-6 dark:border-[#2C2C2C] dark:bg-[#1B1B1B] dark:shadow-none dark:hover:bg-[#222222] ${palette.borderHover}`}
                    >
                      <span
                        className={`sawad-display text-sm font-extrabold tabular-nums ${palette.text}`}
                      >
                        0{idx + 1}.
                      </span>
                      <div>
                        <h3 className="sawad-display text-lg font-bold text-[#121212] dark:text-[#F5F5F5]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#555555] dark:text-[#9A9A9A]">
                          {pickText(profile[pillar.key], lang)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* SECTION 3 — Selected Work & Projects */}
            <section
              id="work"
              aria-labelledby="work-heading"
              className="scroll-mt-24 border-t border-[#E1DED7] py-16 sm:py-20 dark:border-[#2C2C2C]"
            >
              <StackedHeading
                id="work-heading"
                title={copy.workTitle}
                second={copy.workSecond}
                isRtl={isRtl}
              />

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#555555] sm:text-[15px] dark:text-[#9A9A9A]">
                {copy.workSubtitle}
              </p>

              {/* Color-coded interactive category filter tabs */}
              <div
                role="tablist"
                aria-label={isRtl ? 'تصنيف المشاريع' : 'Project categories'}
                className="mt-8 flex flex-wrap items-center gap-2"
              >
                {SHOWCASE_GROUPS.map((group) => {
                  const active = workGroup === group.id;
                  const palette = TONE_STYLES[getGroupTone(group.id)];
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setWorkGroup(group.id)}
                      className={`cursor-pointer whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                        active
                          ? palette.tabActive
                          : `border border-[#E1DED7] bg-white text-[#555555] hover:text-[#121212] dark:border-[#2C2C2C] dark:bg-[#1B1B1B] dark:text-[#9A9A9A] dark:hover:text-[#F5F5F5] ${palette.borderHover}`
                      }`}
                    >
                      {group.label[lang]}
                    </button>
                  );
                })}
              </div>

              {/* Project cards with 4-color category artwork & matching hover highlights */}
              <div className="mt-8 space-y-4">
                {visibleProjects.map((project) => {
                  const group = getShowcaseGroupForCategory(project.category);
                  const tone = getProjectTone(project.category);
                  const palette = TONE_STYLES[tone];
                  const statusLabel =
                    project.status === 'template'
                      ? copy.templateNote
                      : project.status === 'draft'
                        ? copy.draftNote
                        : copy.publishedNote;
                  return (
                    <article
                      key={project.id}
                      className={`group overflow-hidden rounded-2xl border border-[#E1DED7] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-colors duration-200 hover:bg-[#FAF9F6] dark:border-[#2C2C2C] dark:bg-[#1B1B1B] dark:shadow-none dark:hover:bg-[#222222] ${palette.borderHover}`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project.id)}
                        className="flex w-full cursor-pointer flex-col text-start sm:flex-row sm:items-stretch"
                      >
                        <div className="w-full shrink-0 border-b border-[#E1DED7] sm:w-48 sm:border-e sm:border-b-0 md:w-56 dark:border-[#2C2C2C]">
                          <PortfolioProjectArt
                            category={project.category}
                            title={pickText(project.title, lang)}
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 items-start justify-between gap-4 p-5 sm:p-6">
                          <div className="min-w-0 flex-1">
                            <p className="text-xs text-[#666666] dark:text-[#9A9A9A]">
                              <span className={`font-bold ${palette.text}`}>
                                {group.label[lang]}
                              </span>
                              <span aria-hidden="true" className="mx-1.5 text-[#C5C2BA] dark:text-[#3D3D3D]">
                                ·
                              </span>
                              <span>{statusLabel}</span>
                            </p>
                            <h3 className="sawad-display mt-2 text-lg font-bold leading-snug text-[#121212] sm:text-xl dark:text-[#F5F5F5]">
                              {pickText(project.title, lang)}
                            </h3>
                            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#555555] dark:text-[#9A9A9A]">
                              {pickText(project.summary, lang)}
                            </p>
                          </div>

                          <span
                            aria-hidden="true"
                            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E1DED7] bg-[#F5F4EF] transition-all duration-200 dark:border-[#2C2C2C] dark:bg-[#121212] ${palette.text} ${palette.arrowHover}`}
                          >
                            <ArrowUpRight
                              className={`h-4 w-4 transition-transform duration-200 ${
                                isRtl
                                  ? '-rotate-90 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5'
                                  : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                              }`}
                            />
                          </span>
                        </div>
                      </button>
                    </article>
                  );
                })}
              </div>

              {(workGroup === 'all' ||
                workGroup === 'math-learning' ||
                workGroup === 'stem' ||
                workGroup === 'ai-tech') && (
                <FeaturedAppsShowcase
                  lang={lang}
                  onOpenProject={() => onSelectProject('tpl-google-ai-studio')}
                />
              )}

              {(workGroup === 'all' || workGroup === 'ai-tech') && (
                <NotebookLMShowcase
                  lang={lang}
                  onOpenProject={() => onSelectProject('tpl-notebooklm')}
                />
              )}

              {(workGroup === 'all' || workGroup === 'stem' || workGroup === 'ai-tech') && (
                <GeminiCanvasShowcase
                  lang={lang}
                  onOpenProject={() => onSelectProject('tpl-canvas-lms')}
                />
              )}
            </section>

            {/* SECTION 4 — Mathematics Tools & Interactive Resources */}
            <section
              id="resources"
              aria-labelledby="resources-heading"
              className="scroll-mt-24 border-t border-[#E1DED7] py-16 sm:py-20 dark:border-[#2C2C2C]"
            >
              <StackedHeading
                id="resources-heading"
                title={copy.resourcesTitle}
                second={copy.resourcesSecond}
                isRtl={isRtl}
              />

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#555555] sm:text-[15px] dark:text-[#9A9A9A]">
                {copy.resourcesSubtitle}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {resources.map((res, idx) => {
                  const tone = RESOURCE_TONES[idx % RESOURCE_TONES.length];
                  const palette = TONE_STYLES[tone];
                  const trimmedUrl = res.url.trim();
                  const hasDirectAsset =
                    trimmedUrl.startsWith('/assets/') ||
                    trimmedUrl.startsWith('https://') ||
                    trimmedUrl.startsWith('http://');
                  const cardClassName = `group flex cursor-pointer flex-col items-start justify-between rounded-2xl border border-[#E1DED7] bg-white p-5 text-start shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-colors duration-200 hover:bg-[#FAF9F6] dark:border-[#2C2C2C] dark:bg-[#1B1B1B] dark:shadow-none dark:hover:bg-[#222222] ${palette.borderHover}`;
                  const inner = (
                    <>
                      <div className="flex w-full items-start justify-between gap-3">
                        <span
                          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${palette.iconBox}`}
                        >
                          <FileText className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${palette.text}`}
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-4 text-xs text-[#666666] dark:text-[#9A9A9A]">
                        <span>{pickText(res.category, lang)}</span>
                        <span aria-hidden="true" className="mx-1.5 text-[#C5C2BA] dark:text-[#3D3D3D]">
                          ·
                        </span>
                        <span className={`font-bold ${palette.text}`}>
                          {res.format}
                        </span>
                      </p>
                      <h3 className="sawad-display mt-1.5 text-base font-bold text-[#121212] dark:text-[#F5F5F5]">
                        {pickText(res.title, lang)}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#555555] sm:text-[13px] dark:text-[#9A9A9A]">
                        {pickText(res.description, lang)}
                      </p>
                    </>
                  );

                  if (hasDirectAsset) {
                    return (
                      <a
                        key={res.id}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cardClassName}
                      >
                        {inner}
                      </a>
                    );
                  }

                  return (
                    <button
                      key={res.id}
                      type="button"
                      onClick={() =>
                        onNavigateTopic({ type: 'section', view: 'resources' })
                      }
                      className={cardClassName}
                    >
                      {inner}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E1DED7] pt-5 dark:border-[#2C2C2C]">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                  <span className="font-medium text-[#555555] dark:text-[#9A9A9A]">
                    {copy.quickRoomsTitle}:
                  </span>
                  {copy.quickRooms.map((item) => {
                    const palette = TONE_STYLES[item.tone];
                    return (
                      <button
                        key={item.view}
                        type="button"
                        onClick={() =>
                          onNavigateTopic({ type: 'section', view: item.view })
                        }
                        className="inline-flex cursor-pointer items-center gap-1 font-bold transition-opacity hover:opacity-80"
                      >
                        <span className={palette.text}>{item.label}</span>
                        <ArrowUpRight
                          className={`h-3.5 w-3.5 ${palette.text}`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onNavigateTopic({ type: 'section', view: 'resources' })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#1D4ED8] transition-colors hover:opacity-80 dark:text-[#60A5FA]"
                >
                  <span>{copy.openLibrary}</span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 ${isRtl ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </section>

            {/* SECTION 5 — Achievements & Verified Record */}
            <AchievementsSection
              lang={lang}
              achievements={achievements}
              onAddAchievement={onAddAchievement}
              onDeleteAchievement={onDeleteAchievement}
            />

            {/* SECTION 6 — Interactive Studio World Invitation */}
            <section
              id="interactive-world"
              aria-labelledby="world-invite-heading"
              className="scroll-mt-24 border-t border-[#E1DED7] py-16 sm:py-20 dark:border-[#2C2C2C]"
            >
              <StackedHeading
                id="world-invite-heading"
                title={copy.worldTitle}
                second={copy.worldSecond}
                isRtl={isRtl}
              />

              <div className="mt-8 overflow-hidden rounded-[22px] border border-[#E1DED7] bg-white shadow-[0_8px_28px_rgba(0,0,0,0.06)] dark:border-[#2C2C2C] dark:bg-[#1B1B1B] dark:shadow-none">
                {/* Thin 4-color sticky-note spectrum hairline */}
                <div
                  aria-hidden="true"
                  className="grid h-1.5 w-full grid-cols-4"
                >
                  <span className="bg-[#E25420]" />
                  <span className="bg-[#C5FF41]" />
                  <span className="bg-[#2563EB]" />
                  <span className="bg-[#7C3AED]" />
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141414]">
                  <img
                    src="/src/assets/images/portfolio_entrance_day_1797783795430.jpg"
                    alt={copy.imageAltDay}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 h-full w-full object-cover object-[58%_54%] transition-opacity duration-500 ${
                      isInternalDark ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                  <img
                    src="/src/assets/images/portfolio_entrance_cover_1797779472527.jpg"
                    alt={copy.imageAltNight}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 h-full w-full object-cover object-[58%_54%] transition-opacity duration-500 ${
                      isInternalDark ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                  />
                  <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4">
                    <span className="text-xs font-medium text-white/95">
                      {isInternalDark
                        ? copy.worldPreviewNightLabel
                        : copy.worldPreviewDayLabel}
                    </span>
                    <button
                      type="button"
                      onClick={onToggleTheme}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/20 bg-[#121212]/90 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#C5FF41] hover:text-[#C5FF41]"
                    >
                      {isInternalDark ? (
                        <Sun className="h-3.5 w-3.5 text-[#C5FF41]" aria-hidden="true" />
                      ) : (
                        <Moon className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                      )}
                      <span>{isInternalDark ? copy.worldDay : copy.worldNight}</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
                  <p className="max-w-xl text-sm leading-relaxed text-[#3F3F3F] dark:text-[#C2C2C2]">
                    {copy.worldDesc}
                  </p>

                  <a
                    href={EXTERNAL_TOUR_URL}
                    onClick={(e) => {
                      e.preventDefault();
                      onBeginJourney();
                    }}
                    className="group inline-flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-xl bg-[#E25420] px-6 py-3.5 text-xs font-bold tracking-[0.06em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F46C38]"
                  >
                    <span>{copy.enterShort}</span>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isRtl
                          ? 'rotate-180 group-hover:-translate-x-1'
                          : 'group-hover:translate-x-1'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </section>

            {/* SECTION 7 — Contact & Quiet Footer */}
            <footer
              id="contact"
              className="scroll-mt-24 border-t border-[#E1DED7] pt-16 sm:pt-20 dark:border-[#2C2C2C]"
            >
              <StackedHeading
                id="contact-heading"
                title={copy.contactTitle}
                second={copy.contactSecond}
                isRtl={isRtl}
              />

              <div className="sticky-note-card sticky-note-purple mt-8 flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
                <StickyNotePattern tone="purple" />

                <div className="relative z-10 max-w-lg">
                  <p className="text-sm leading-relaxed text-white/95">
                    {copy.contactDesc}
                  </p>
                  {profile.contactEmail && (
                    <a
                      href={`mailto:${profile.contactEmail}`}
                      className="ltr-inline mt-4 inline-flex items-center gap-2 text-sm font-bold text-white underline underline-offset-4 transition-opacity hover:opacity-80"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{profile.contactEmail}</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onOpenContact}
                  className="relative z-10 inline-flex h-12 shrink-0 cursor-pointer items-center gap-2 self-start whitespace-nowrap rounded-xl bg-white px-6 text-xs font-extrabold tracking-[0.04em] text-[#121212] transition-colors hover:bg-[#C5FF41] sm:self-auto"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.contactBtn}</span>
                </button>
              </div>

              <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#E1DED7] pt-6 text-xs text-[#555555] sm:flex-row sm:items-center dark:border-[#2C2C2C] dark:text-[#9A9A9A]">
                <p>
                  © {new Date().getFullYear()} {copy.brand} · {copy.footerNote}
                </p>
                <nav
                  aria-label={isRtl ? 'روابط التذييل' : 'Footer navigation'}
                  className="flex flex-wrap items-center gap-x-5 gap-y-2"
                >
                  {copy.nav.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.href);
                      }}
                      className="transition-colors hover:text-[#E25420] dark:hover:text-[#F46C38]"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            </footer>
          </main>
        </div>
      </div>

      {/* Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-xs dark:bg-black/82"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={copy.searchOpen}
            data-testid="entrance-search-modal"
            className="animate-overlay-rise w-full max-w-xl overflow-hidden rounded-2xl border border-[#E1DED7] bg-white text-[#121212] shadow-2xl dark:border-[#2C2C2C] dark:bg-[#1B1B1B] dark:text-[#F5F5F5]"
          >
            <div className="flex items-center gap-3 border-b border-[#E1DED7] px-4 py-3.5 dark:border-[#2C2C2C]">
              <Search className="h-4 w-4 shrink-0 text-[#4D7C0F] dark:text-[#C5FF41]" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                data-testid="entrance-search-input"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#121212] placeholder:text-[#8A8A8A] focus:outline-none dark:text-[#F5F5F5] dark:placeholder:text-[#9A9A9A]"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label={isRtl ? 'إغلاق البحث' : 'Close search'}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#666666] transition-colors hover:bg-[#F5F4EF] hover:text-[#121212] dark:text-[#9A9A9A] dark:hover:bg-[#262626] dark:hover:text-[#F5F5F5]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {searchHits.length === 0 ? (
                <p className="px-4 py-6 text-center text-sm text-[#666666] dark:text-[#9A9A9A]">
                  {copy.noResults}
                </p>
              ) : (
                <ul className="divide-y divide-[#E1DED7] dark:divide-[#2C2C2C]">
                  {searchHits.map((hit) => (
                    <li key={hit.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                          onNavigateTopic(hit.action);
                        }}
                        className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-3 text-start transition-colors hover:bg-[#F5F4EF] dark:hover:bg-[#262626]"
                      >
                        <div className="min-w-0">
                          <span className="block text-sm font-semibold text-[#121212] transition-colors group-hover:text-[#E25420] dark:text-[#F5F5F5] dark:group-hover:text-[#C5FF41]">
                            {hit.title}
                          </span>
                          <span className="mt-0.5 block text-xs text-[#666666] dark:text-[#9A9A9A]">
                            {hit.subtitle}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#E25420] opacity-75 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 dark:text-[#F46C38]"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs dark:bg-black/82"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={copy.menuOpen}
            className="animate-overlay-rise flex h-full w-72 max-w-[85vw] flex-col border-s border-[#E1DED7] bg-white p-5 text-[#121212] shadow-2xl dark:border-[#2C2C2C] dark:bg-[#1B1B1B] dark:text-[#F5F5F5]"
          >
            <div className="flex items-center justify-between border-b border-[#E1DED7] pb-4 dark:border-[#2C2C2C]">
              <span
                dir={isRtl ? undefined : 'ltr'}
                className="sawad-display text-base font-extrabold text-[#121212] dark:text-[#F5F5F5]"
              >
                {!isRtl ? <MrBrandWordmark variant="card" /> : copy.brand}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={isRtl ? 'إغلاق القائمة' : 'Close menu'}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#666666] hover:bg-[#F5F4EF] hover:text-[#121212] dark:text-[#9A9A9A] dark:hover:bg-[#262626] dark:hover:text-[#F5F5F5]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-4 flex flex-col gap-1">
              {copy.nav.map((item) => {
                const Icon = NAV_ICONS[item.id];
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      scrollToSection(item.href);
                    }}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#FFF1EB] text-[#E25420] dark:bg-[#E25420]/18 dark:text-[#F46C38]'
                        : 'text-[#3F3F3F] hover:bg-[#F5F4EF] hover:text-[#121212] dark:text-[#F5F5F5]/90 dark:hover:bg-[#262626] dark:hover:text-[#C5FF41]'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-auto border-t border-[#E1DED7] pt-4 dark:border-[#2C2C2C]">
              <a
                href={EXTERNAL_TOUR_URL}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onBeginJourney();
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E25420] px-4 py-3 text-xs font-bold tracking-[0.06em] text-white transition-colors hover:bg-[#F46C38]"
              >
                <span>{copy.enterShort}</span>
                <ArrowRight
                  className={`h-3.5 w-3.5 ${isRtl ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
