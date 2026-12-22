import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Compass,
  FileText,
  Home,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { AchievementsSection } from './AchievementsSection';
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
  ProjectItem,
  ResourceTemplate,
} from '../types/portfolio';

export const EXTERNAL_TOUR_URL =
  'https://mohamed-alaa-interactive-portfolio.ai.studio';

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

const COPY = {
  en: {
    brand: 'Mohamed Alaa',
    profileEyebrow: 'Educator Profile',
    heroGhost: 'EDUCATOR',
    heroTitle: 'MOHAMED ALAA',
    roles: [
      'Mathematics Teacher',
      'STEM Education',
      'Educational Technology',
      'Creative Design',
      'AI & Technology',
    ],
    focusDomains: [
      { label: 'Core Discipline', value: 'Mathematics' },
      { label: 'Academic Track', value: 'STEM Diploma' },
      { label: 'Digital Craft', value: 'EdTech & AI' },
    ],
    heroLead:
      'Welcome to my personal portfolio—bringing together structured mathematics instruction, STEM inquiry, educational technology, and creative visual design alongside an interactive illustrated world you can freely explore.',
    cta: "LET'S BEGIN OUR JOURNEY",
    enterShort: 'Enter Studio World',
    browseWork: 'View selected work',
    worldModeLabel: 'Internal world lighting',
    worldDay: 'Day',
    worldNight: 'Night',
    worldToggleHintDay: 'Switch internal studio world to Day mode',
    worldToggleHintNight: 'Switch internal studio world to Night mode',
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
    toggleLang: 'العربية',
    toggleLangAria: 'Switch language to Arabic',
    menuOpen: 'Open navigation menu',
    aboutGhost: 'PHILOSOPHY',
    aboutTitle: 'Teaching & Approach',
    pillars: [
      { id: 'math', title: 'Mathematics Teaching', key: 'teachingPhilosophy' as const },
      { id: 'stem', title: 'STEM Education', key: 'stemFocus' as const },
      { id: 'edtech', title: 'Educational Technology', key: 'presentationApproach' as const },
      { id: 'design', title: 'Creative Design', key: 'designApproach' as const },
      { id: 'ai', title: 'AI Tools & Digital Learning', key: 'aiPhilosophy' as const },
    ],
    workGhost: 'PROJECTS',
    workTitle: 'Selected Work',
    workSubtitle:
      'Organized across mathematics, STEM, design, presentations, AI workflows, and printable reports. Entries marked as templates are ready for your real finished work and screenshots.',
    viewDetails: 'View details',
    templateNote: 'Editable template',
    draftNote: 'Draft',
    publishedNote: 'Published',
    resourcesGhost: 'RESOURCES',
    resourcesTitle: 'Tools & Templates',
    resourcesSubtitle:
      'Structured resource templates prepared for classroom lessons, STEM inquiry, AI preparation workflows, and printable mathematics sheets.',
    openLibrary: 'Open Digital Library',
    quickRoomsTitle: 'Direct Studio Sections',
    quickRooms: [
      { label: 'Mathematics Room', view: 'mathematics' as const },
      { label: 'AI & Technology', view: 'ai-technology' as const },
      { label: 'Design Gallery', view: 'design-gallery' as const },
    ],
    worldGhost: 'STUDIO WORLD',
    worldTitle: 'Interactive Experience',
    worldDesc:
      'Beyond this dark editorial portfolio sits a hand-illustrated virtual residence you can pan, zoom, and explore room by room—complete with live desk clocks, an interactive quadratic chalkboard, engineering tools, a friendly studio cat, and working desk lighting.',
    worldPreviewDayLabel: 'Day preview selected',
    worldPreviewNightLabel: 'Night preview selected',
    contactGhost: 'CONTACT',
    contactTitle: 'Get in Touch',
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
    brand: 'محمد علاء',
    profileEyebrow: 'الملف المهني',
    heroGhost: 'معلم رياضيات',
    heroTitle: 'أ. محمد علاء',
    roles: [
      'معلم رياضيات',
      'تعليم STEM',
      'تكنولوجيا التعليم',
      'التصميم الإبداعي',
      'الذكاء الاصطناعي والتقنية',
    ],
    focusDomains: [
      { label: 'التخصص الأساسي', value: 'الرياضيات' },
      { label: 'المسار الأكاديمي', value: 'دبلوم STEM' },
      { label: 'الإبداع الرقمي', value: 'تقنية التعليم والذكاء' },
    ],
    heroLead:
      'مرحبًا بكم في ملفي المهني الشخصي—حيث يلتقي تدريس الرياضيات المنهجي وتعلم STEM وتكنولوجيا التعليم والتصميم البصري، إلى جانب عالم تفاعلي مصوّر يمكن استكشافه بحرية.',
    cta: 'لنبدأ رحلتنا معاً',
    enterShort: 'دخول العالم التفاعلي',
    browseWork: 'تصفّح الأعمال المختارة',
    worldModeLabel: 'إضاءة العالم الداخلي',
    worldDay: 'نهار',
    worldNight: 'ليل',
    worldToggleHintDay: 'تبديل العالم الداخلي إلى الوضع النهاري',
    worldToggleHintNight: 'تبديل العالم الداخلي إلى الوضع الليلي',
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
    toggleLang: 'English',
    toggleLangAria: 'تبديل اللغة إلى الإنجليزية',
    menuOpen: 'فتح قائمة التنقل',
    aboutGhost: 'فلسفة التدريس',
    aboutTitle: 'التدريس والمنهجية',
    pillars: [
      { id: 'math', title: 'تدريس الرياضيات', key: 'teachingPhilosophy' as const },
      { id: 'stem', title: 'تعليم STEM', key: 'stemFocus' as const },
      { id: 'edtech', title: 'تكنولوجيا التعليم', key: 'presentationApproach' as const },
      { id: 'design', title: 'التصميم الإبداعي', key: 'designApproach' as const },
      { id: 'ai', title: 'أدوات الذكاء الاصطناعي والتعلّم الرقمي', key: 'aiPhilosophy' as const },
    ],
    workGhost: 'المشاريع',
    workTitle: 'الأعمال المختارة',
    workSubtitle:
      'منظمة ضمن محاور الرياضيات وSTEM والتصميم والعروض والذكاء الاصطناعي والتقارير القابلة للطباعة. البطاقات الموسومة كقالب جاهزة لإضافة أعمالك الحقيقية وصورها.',
    viewDetails: 'عرض التفاصيل',
    templateNote: 'قالب قابل للتعديل',
    draftNote: 'مسودة',
    publishedNote: 'منشور',
    resourcesGhost: 'الموارد',
    resourcesTitle: 'الأدوات والقوالب',
    resourcesSubtitle:
      'قوالب موارد منظمة لدروس الصف، واستقصاء STEM، وملاحظات إعداد الدروس بالذكاء الاصطناعي، وأوراق الرياضيات القابلة للطباعة.',
    openLibrary: 'فتح المكتبة الرقمية',
    quickRoomsTitle: 'أقسام العالم التفاعلي',
    quickRooms: [
      { label: 'غرفة الرياضيات', view: 'mathematics' as const },
      { label: 'الذكاء الاصطناعي والتقنية', view: 'ai-technology' as const },
      { label: 'معرض التصميم', view: 'design-gallery' as const },
    ],
    worldGhost: 'العالم التفاعلي',
    worldTitle: 'تجربة الاستوديو المصوّر',
    worldDesc:
      'إلى جانب هذا الموقع المهني، يمكنك الدخول إلى شقة افتراضية مرسومة يدويًا للتنقل بين الغرف بحرية، وتجربة الساعات الحية وسبورة الدوال وأدوات الهندسة وقطة الاستوديو والمصباح التفاعلي.',
    worldPreviewDayLabel: 'معاينة الوضع النهاري',
    worldPreviewNightLabel: 'معاينة الوضع الليلي',
    contactGhost: 'التواصل',
    contactTitle: 'لنتواصل معاً',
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

interface LayeredHeadingProps {
  id: string;
  ghost: string;
  title: string;
  isRtl: boolean;
  as?: 'h1' | 'h2';
}

function LayeredHeading({ id, ghost, title, isRtl, as = 'h2' }: LayeredHeadingProps) {
  const HeadingTag = as;
  const isHero = as === 'h1';

  return (
    <div className="relative overflow-hidden py-1">
      <span
        aria-hidden="true"
        className={`sawad-display pointer-events-none block select-none font-extrabold leading-[0.88] text-[#383838] ${
          isHero
            ? isRtl
              ? 'text-[clamp(2.8rem,7.2vw,5.4rem)]'
              : 'text-[clamp(3rem,8vw,6.2rem)] uppercase tracking-[-0.04em]'
            : isRtl
              ? 'text-[clamp(2.2rem,5vw,3.8rem)]'
              : 'text-[clamp(2.4rem,5.4vw,4.2rem)] uppercase tracking-[-0.03em]'
        }`}
      >
        {ghost}
      </span>
      <HeadingTag
        id={id}
        className={`sawad-display relative z-10 text-balance font-bold leading-[1.04] text-[#F5F5F5] ${
          isHero
            ? isRtl
              ? '-mt-6 text-[clamp(2.1rem,4.6vw,3.75rem)] sm:-mt-9'
              : '-mt-7 text-[clamp(2.2rem,5vw,4.1rem)] uppercase tracking-[-0.025em] sm:-mt-11'
            : isRtl
              ? '-mt-5 text-[clamp(1.7rem,3.4vw,2.4rem)]'
              : '-mt-6 text-[clamp(1.8rem,3.6vw,2.65rem)] uppercase tracking-[-0.02em] sm:-mt-8'
        }`}
      >
        {title}
      </HeadingTag>
    </div>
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

  // Scroll-spy for active icon indicator inside the minimal floating navbar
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

  return (
    <div
      data-testid="portfolio-entrance"
      className="sawad-entrance min-h-screen w-full overflow-x-clip bg-[#171717] text-[#F5F5F5]"
    >
      {/* Floating Centered Minimal Icon-Driven Navigation Bar */}
      <header className="sticky top-0 z-40 px-3 pt-3 pb-2 sm:px-6 sm:pt-4">
        <div className="mx-auto flex w-full max-w-fit items-center justify-between gap-1 rounded-xl border border-[#2E2E2E] bg-[#1F1F1F]/97 px-2 py-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] sm:gap-1.5 sm:px-2.5">
          {/* Desktop & Tablet Minimal Icon Navigation */}
          <nav
            aria-label={isRtl ? 'روابط الموقع' : 'Primary navigation'}
            className="hidden items-center gap-1 sm:flex"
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
                  className={`group relative inline-flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-[#FF8340]/14 text-[#FF8340]'
                      : 'text-[#8A8A8A] hover:bg-[#262626] hover:text-[#F5F5F5]'
                  }`}
                >
                  <Icon
                    className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-105"
                    aria-hidden="true"
                  />
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 h-[2px] w-4 rounded-full bg-[#FF8340]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Compact mobile brand anchor */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="sawad-display inline-flex h-10 items-center whitespace-nowrap px-2 text-sm font-bold tracking-tight text-[#F5F5F5] sm:hidden"
          >
            {copy.brand}
          </a>

          <span
            aria-hidden="true"
            className="mx-1 hidden h-5 w-px bg-[#2E2E2E] sm:block"
          />

          {/* Compact Utility Controls (Search, Internal World Day/Night Toggle, Language, Mobile Menu) */}
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={copy.searchOpen}
              title={copy.searchOpen}
              data-testid="entrance-search-btn"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#8A8A8A] transition-colors hover:bg-[#262626] hover:text-[#FF8340]"
            >
              <Search className="h-[18px] w-[18px]" aria-hidden="true" />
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
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 text-xs font-semibold text-[#F5F5F5] transition-colors hover:bg-[#262626] hover:text-[#FF8340]"
            >
              {isInternalDark ? (
                <Moon className="h-[16px] w-[16px] text-[#FF8340]" aria-hidden="true" />
              ) : (
                <Sun className="h-[16px] w-[16px] text-[#FF8340]" aria-hidden="true" />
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
              className="inline-flex h-10 cursor-pointer items-center whitespace-nowrap rounded-lg bg-[#FF8340] px-3 text-xs font-bold text-[#171717] transition-colors hover:bg-[#FF985E]"
            >
              {copy.toggleLang}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={copy.menuOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#2E2E2E] bg-[#171717] text-[#F5F5F5] transition-colors hover:border-[#FF8340] sm:hidden"
            >
              <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Two-Column Editorial Container */}
      <div className="mx-auto max-w-[1260px] px-5 pt-6 pb-16 sm:px-8 sm:pt-10 lg:px-10 lg:pt-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[310px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[340px_minmax(0,1fr)] xl:gap-16">
          {/* LEFT COLUMN: Sticky Information Card with color studio portrait */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl border border-[#2E2E2E] bg-[#1F1F1F] p-6 sm:p-7">
              <div className="mb-5 overflow-hidden rounded-lg border border-[#2E2E2E] bg-[#171717]">
                <img
                  src={CHARACTER_ARTWORK_PATH}
                  alt="Mohamed Alaa — portrait in a light blue button-down shirt"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/4.6] w-full object-cover object-[50%_18%]"
                />
              </div>

              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8A8A8A] uppercase">
                {copy.profileEyebrow}
              </p>

              <p className="sawad-display mt-3 text-[26px] font-bold leading-tight text-[#F5F5F5]">
                {copy.brand}
              </p>

              <div aria-hidden="true" className="mt-4 h-[2px] w-12 bg-[#FF8340]" />

              <div className="mt-5 space-y-1.5 text-sm font-medium text-[#F5F5F5]/90">
                {copy.roles.map((role) => (
                  <p key={role}>{role}</p>
                ))}
              </div>

              <p className="mt-5 border-t border-[#2E2E2E] pt-5 text-[13px] leading-relaxed text-[#8A8A8A]">
                {pickText(profile.biography, lang)}
              </p>

              {profile.contactEmail && (
                <a
                  href={`mailto:${profile.contactEmail}`}
                  className="ltr-inline mt-4 flex items-center gap-2 text-xs font-medium text-[#F5F5F5] transition-colors hover:text-[#FF8340]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#FF8340]" aria-hidden="true" />
                  <span className="truncate">{profile.contactEmail}</span>
                </a>
              )}

              {/* Subtle synced internal studio world lighting status */}
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#2E2E2E] pt-4 text-xs">
                <span className="text-[#8A8A8A]">{copy.worldModeLabel}</span>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#F5F5F5] transition-colors hover:text-[#FF8340]"
                >
                  {isInternalDark ? (
                    <Moon className="h-3.5 w-3.5 text-[#FF8340]" aria-hidden="true" />
                  ) : (
                    <Sun className="h-3.5 w-3.5 text-[#FF8340]" aria-hidden="true" />
                  )}
                  <span>{isInternalDark ? copy.worldNight : copy.worldDay}</span>
                </button>
              </div>

              {/* Card Primary Action */}
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={EXTERNAL_TOUR_URL}
                  onClick={(e) => {
                    e.preventDefault();
                    onBeginJourney();
                  }}
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#FF8340] px-4 py-3 text-xs font-bold tracking-[0.04em] text-[#171717] transition-all duration-200 hover:bg-[#FF985E]"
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

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#2E2E2E] bg-[#171717] px-3 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF8340] hover:text-[#FF8340]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isRtl ? 'تواصل' : 'Contact'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSearchOpen(true)}
                    className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#2E2E2E] bg-[#171717] px-3 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF8340] hover:text-[#FF8340]"
                  >
                    <Search className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isRtl ? 'بحث' : 'Search'}</span>
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: Scrolling Sawad Dark Editorial Content */}
          <main className="min-w-0">
            {/* SECTION 1 — Hero Introduction on solid #171717 canvas */}
            <section
              id="home"
              className="scroll-mt-24 pb-16 sm:pb-20 lg:pt-2"
            >
              <LayeredHeading
                id="hero-heading"
                ghost={copy.heroGhost}
                title={copy.heroTitle}
                isRtl={isRtl}
                as="h1"
              />

              <p className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#FF8340] sm:text-sm">
                {copy.roles.slice(0, 3).map((role, index) => (
                  <span key={role} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                    <span>{role}</span>
                    {index < 2 && (
                      <span aria-hidden="true" className="text-[#383838]">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </p>

              <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-[#B5B5B5] sm:text-[17px]">
                {copy.heroLead}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href={EXTERNAL_TOUR_URL}
                  onClick={(e) => {
                    e.preventDefault();
                    onBeginJourney();
                  }}
                  data-testid="begin-journey-cta"
                  className="group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-lg bg-[#FF8340] px-7 py-3.5 text-xs font-bold tracking-[0.06em] text-[#171717] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF985E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8340] sm:px-8 sm:py-4 sm:text-sm"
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
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#F5F5F5] underline decoration-[#383838] underline-offset-8 transition-colors hover:text-[#FF8340] hover:decoration-[#FF8340]"
                >
                  <span>{copy.browseWork}</span>
                  <ArrowDown className="h-3.5 w-3.5 text-[#FF8340]" aria-hidden="true" />
                </a>
              </div>

              {/* Clean 3-column domain summary using only real disciplines (no fabricated numbers) */}
              <div className="mt-12 grid grid-cols-1 divide-y divide-[#2E2E2E] border-y border-[#2E2E2E] sm:grid-cols-3 sm:divide-x sm:divide-y-0 rtl:sm:divide-x-reverse">
                {copy.focusDomains.map((item) => (
                  <div
                    key={item.label}
                    className="py-5 sm:px-6 sm:first:ps-0 sm:last:pe-0"
                  >
                    <p className="text-[11px] font-medium tracking-[0.08em] text-[#8A8A8A] uppercase">
                      {item.label}
                    </p>
                    <p className="sawad-display mt-1.5 text-lg font-bold text-[#F5F5F5] sm:text-xl">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 2 — Introduction & Teaching Philosophy */}
            <section
              id="about"
              aria-labelledby="about-heading"
              className="scroll-mt-24 border-t border-[#2E2E2E] py-16 sm:py-20"
            >
              <LayeredHeading
                id="about-heading"
                ghost={copy.aboutGhost}
                title={copy.aboutTitle}
                isRtl={isRtl}
              />

              <div className="mt-8 space-y-3">
                {copy.pillars.map((pillar, idx) => (
                  <div
                    key={pillar.id}
                    className="group grid grid-cols-1 gap-3 rounded-xl border border-[#2E2E2E] bg-[#1F1F1F] p-5 transition-colors duration-200 hover:border-[#FF8340]/50 hover:bg-[#242424] sm:grid-cols-[44px_1fr] sm:gap-4 sm:p-6"
                  >
                    <span className="sawad-display text-sm font-bold tabular-nums text-[#FF8340]">
                      0{idx + 1}.
                    </span>
                    <div>
                      <h3 className="sawad-display text-lg font-bold text-[#F5F5F5]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#8A8A8A]">
                        {pickText(profile[pillar.key], lang)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 3 — Selected Work & Projects (Stacked Editorial Cards) */}
            <section
              id="work"
              aria-labelledby="work-heading"
              className="scroll-mt-24 border-t border-[#2E2E2E] py-16 sm:py-20"
            >
              <LayeredHeading
                id="work-heading"
                ghost={copy.workGhost}
                title={copy.workTitle}
                isRtl={isRtl}
              />

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#8A8A8A] sm:text-[15px]">
                {copy.workSubtitle}
              </p>

              {/* Interactive dark category filter tabs */}
              <div
                role="tablist"
                aria-label={isRtl ? 'تصنيف المشاريع' : 'Project categories'}
                className="mt-8 flex flex-wrap items-center gap-2"
              >
                {SHOWCASE_GROUPS.map((group) => {
                  const active = workGroup === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setWorkGroup(group.id)}
                      className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-[#FF8340] text-[#171717]'
                          : 'border border-[#2E2E2E] bg-[#1F1F1F] text-[#8A8A8A] hover:border-[#FF8340]/60 hover:text-[#F5F5F5]'
                      }`}
                    >
                      {group.label[lang]}
                    </button>
                  );
                })}
              </div>

              {/* Clean stacked dark project cards with warm orange directional arrows */}
              <div className="mt-8 space-y-4">
                {visibleProjects.map((project) => {
                  const group = getShowcaseGroupForCategory(project.category);
                  const statusLabel =
                    project.status === 'template'
                      ? copy.templateNote
                      : project.status === 'draft'
                        ? copy.draftNote
                        : copy.publishedNote;
                  return (
                    <article
                      key={project.id}
                      className="group overflow-hidden rounded-xl border border-[#2E2E2E] bg-[#1F1F1F] transition-colors duration-200 hover:border-[#FF8340]/60 hover:bg-[#242424]"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project.id)}
                        className="flex w-full cursor-pointer flex-col text-start sm:flex-row sm:items-stretch"
                      >
                        <div className="w-full shrink-0 border-b border-[#2E2E2E] sm:w-48 sm:border-e sm:border-b-0 md:w-56">
                          <PortfolioProjectArt
                            category={project.category}
                            title={pickText(project.title, lang)}
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 items-start justify-between gap-4 p-5 sm:p-6">
                          <div className="min-w-0 flex-1">
                            <p className="text-xs text-[#8A8A8A]">
                              <span className="font-medium text-[#FF8340]">
                                {group.label[lang]}
                              </span>
                              <span aria-hidden="true" className="mx-1.5 text-[#383838]">
                                ·
                              </span>
                              <span>{statusLabel}</span>
                            </p>
                            <h3 className="sawad-display mt-2 text-lg font-bold leading-snug text-[#F5F5F5] sm:text-xl">
                              {pickText(project.title, lang)}
                            </h3>
                            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#8A8A8A]">
                              {pickText(project.summary, lang)}
                            </p>
                          </div>

                          <span
                            aria-hidden="true"
                            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2E2E2E] bg-[#171717] text-[#FF8340] transition-all duration-200 group-hover:border-[#FF8340] group-hover:bg-[#FF8340] group-hover:text-[#171717]"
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
            </section>

            {/* SECTION 4 — Mathematics Tools & Interactive Resources */}
            <section
              id="resources"
              aria-labelledby="resources-heading"
              className="scroll-mt-24 border-t border-[#2E2E2E] py-16 sm:py-20"
            >
              <LayeredHeading
                id="resources-heading"
                ghost={copy.resourcesGhost}
                title={copy.resourcesTitle}
                isRtl={isRtl}
              />

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#8A8A8A] sm:text-[15px]">
                {copy.resourcesSubtitle}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {resources.map((res) => (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => onNavigateTopic({ type: 'section', view: 'resources' })}
                    className="group flex cursor-pointer flex-col items-start justify-between rounded-xl border border-[#2E2E2E] bg-[#1F1F1F] p-5 text-start transition-colors duration-200 hover:border-[#FF8340]/60 hover:bg-[#242424]"
                  >
                    <div className="flex w-full items-start justify-between gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2E2E2E] bg-[#171717] text-[#FF8340]">
                        <FileText className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#FF8340] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-4 text-xs text-[#8A8A8A]">
                      <span>{pickText(res.category, lang)}</span>
                      <span aria-hidden="true" className="mx-1.5 text-[#383838]">
                        ·
                      </span>
                      <span className="font-semibold text-[#F5F5F5]/80">{res.format}</span>
                    </p>
                    <h3 className="sawad-display mt-1.5 text-base font-bold text-[#F5F5F5]">
                      {pickText(res.title, lang)}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#8A8A8A] sm:text-[13px]">
                      {pickText(res.description, lang)}
                    </p>
                  </button>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#2E2E2E] pt-5">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                  <span className="font-medium text-[#8A8A8A]">{copy.quickRoomsTitle}:</span>
                  {copy.quickRooms.map((item) => (
                    <button
                      key={item.view}
                      type="button"
                      onClick={() => onNavigateTopic({ type: 'section', view: item.view })}
                      className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#F5F5F5] transition-colors hover:text-[#FF8340]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3 w-3 text-[#FF8340]" aria-hidden="true" />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigateTopic({ type: 'section', view: 'resources' })}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#FF8340] transition-colors hover:text-[#FF985E]"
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

            {/* SECTION 6 — Interactive Studio World Invitation (Showcases preserved archway art) */}
            <section
              id="interactive-world"
              aria-labelledby="world-invite-heading"
              className="scroll-mt-24 border-t border-[#2E2E2E] py-16 sm:py-20"
            >
              <LayeredHeading
                id="world-invite-heading"
                ghost={copy.worldGhost}
                title={copy.worldTitle}
                isRtl={isRtl}
              />

              <div className="mt-8 overflow-hidden rounded-xl border border-[#2E2E2E] bg-[#1F1F1F]">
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
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1F1F] via-[#1F1F1F]/25 to-transparent"
                  />
                  <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4">
                    <span className="text-xs font-medium text-[#F5F5F5]/90">
                      {isInternalDark
                        ? copy.worldPreviewNightLabel
                        : copy.worldPreviewDayLabel}
                    </span>
                    <button
                      type="button"
                      onClick={onToggleTheme}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#2E2E2E] bg-[#171717]/94 px-3 py-1.5 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF8340] hover:text-[#FF8340]"
                    >
                      {isInternalDark ? (
                        <Sun className="h-3.5 w-3.5 text-[#FF8340]" aria-hidden="true" />
                      ) : (
                        <Moon className="h-3.5 w-3.5 text-[#FF8340]" aria-hidden="true" />
                      )}
                      <span>{isInternalDark ? copy.worldDay : copy.worldNight}</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
                  <p className="max-w-xl text-sm leading-relaxed text-[#B5B5B5]">
                    {copy.worldDesc}
                  </p>

                  <a
                    href={EXTERNAL_TOUR_URL}
                    onClick={(e) => {
                      e.preventDefault();
                      onBeginJourney();
                    }}
                    className="group inline-flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-lg bg-[#FF8340] px-6 py-3.5 text-xs font-bold tracking-[0.06em] text-[#171717] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF985E]"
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
              className="scroll-mt-24 border-t border-[#2E2E2E] pt-16 sm:pt-20"
            >
              <LayeredHeading
                id="contact-heading"
                ghost={copy.contactGhost}
                title={copy.contactTitle}
                isRtl={isRtl}
              />

              <div className="mt-8 flex flex-col justify-between gap-6 rounded-xl border border-[#2E2E2E] bg-[#1F1F1F] p-6 sm:flex-row sm:items-center sm:p-8">
                <div className="max-w-lg">
                  <p className="text-sm leading-relaxed text-[#B5B5B5]">
                    {copy.contactDesc}
                  </p>
                  {profile.contactEmail && (
                    <a
                      href={`mailto:${profile.contactEmail}`}
                      className="ltr-inline mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#F5F5F5] transition-colors hover:text-[#FF8340]"
                    >
                      <Mail className="h-4 w-4 text-[#FF8340]" aria-hidden="true" />
                      <span>{profile.contactEmail}</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 self-start whitespace-nowrap rounded-lg bg-[#FF8340] px-6 text-xs font-bold tracking-[0.04em] text-[#171717] transition-colors hover:bg-[#FF985E] sm:self-auto"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.contactBtn}</span>
                </button>
              </div>

              <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#2E2E2E] pt-6 text-xs text-[#8A8A8A] sm:flex-row sm:items-center">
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
                      className="transition-colors hover:text-[#FF8340]"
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

      {/* Search Overlay (Dark Charcoal Sawad Styling) */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/82 px-4 pt-20"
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
            className="animate-overlay-rise w-full max-w-xl overflow-hidden rounded-xl border border-[#2E2E2E] bg-[#1F1F1F] text-[#F5F5F5] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#2E2E2E] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#FF8340]" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                data-testid="entrance-search-input"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#F5F5F5] placeholder:text-[#8A8A8A] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label={isRtl ? 'إغلاق البحث' : 'Close search'}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#8A8A8A] transition-colors hover:bg-[#262626] hover:text-[#F5F5F5]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {searchHits.length === 0 ? (
                <p className="px-4 py-6 text-center text-sm text-[#8A8A8A]">
                  {copy.noResults}
                </p>
              ) : (
                <ul className="divide-y divide-[#2E2E2E]">
                  {searchHits.map((hit) => (
                    <li key={hit.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                          onNavigateTopic(hit.action);
                        }}
                        className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-4 py-3 text-start transition-colors hover:bg-[#262626]"
                      >
                        <div className="min-w-0">
                          <span className="block text-sm font-semibold text-[#F5F5F5] transition-colors group-hover:text-[#FF8340]">
                            {hit.title}
                          </span>
                          <span className="mt-0.5 block text-xs text-[#8A8A8A]">
                            {hit.subtitle}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#FF8340] opacity-70 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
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

      {/* Responsive Mobile Navigation Drawer (Dark Charcoal Sawad Styling) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/82"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={copy.menuOpen}
            className="animate-overlay-rise flex h-full w-72 max-w-[85vw] flex-col border-s border-[#2E2E2E] bg-[#1F1F1F] p-5 text-[#F5F5F5] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#2E2E2E] pb-4">
              <span className="sawad-display text-lg font-bold text-[#F5F5F5]">
                {copy.brand}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={isRtl ? 'إغلاق القائمة' : 'Close menu'}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#8A8A8A] hover:bg-[#262626] hover:text-[#F5F5F5]"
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
                    className={`flex items-center gap-3 rounded-lg px-3.5 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#FF8340]/14 text-[#FF8340]'
                        : 'text-[#F5F5F5]/90 hover:bg-[#262626] hover:text-[#FF8340]'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-auto border-t border-[#2E2E2E] pt-4">
              <a
                href={EXTERNAL_TOUR_URL}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onBeginJourney();
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#FF8340] px-4 py-3 text-xs font-bold tracking-[0.06em] text-[#171717] transition-colors hover:bg-[#FF985E]"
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
