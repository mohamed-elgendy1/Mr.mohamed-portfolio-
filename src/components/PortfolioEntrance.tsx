import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { AchievementsSection } from './AchievementsSection';
import { PortfolioProjectArt } from './PortfolioProjectArt';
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

const COPY = {
  en: {
    brand: 'Mohamed Alaa',
    heroName: 'Mohamed Alaa',
    roles: [
      'Mathematics Teacher',
      'STEM Education',
      'Educational Technology',
      'Creative Design',
      'AI & Technology',
    ],
    heroLead:
      'Welcome to my personal portfolio—bringing together structured mathematics instruction, STEM inquiry, educational technology, and creative visual design alongside an interactive illustrated world you can freely explore.',
    cta: "LET'S BEGIN OUR JOURNEY",
    browseWork: 'View selected work',
    nav: [
      { id: 'home', label: 'Home', href: '#home' },
      { id: 'about', label: 'About', href: '#about' },
      { id: 'work', label: 'Selected Work', href: '#work' },
      { id: 'achievements', label: 'Achievements', href: '#achievements' },
      { id: 'world', label: 'Interactive World', href: '#interactive-world' },
      { id: 'contact', label: 'Contact', href: '#contact' },
    ],
    searchPlaceholder: 'Search math, design, STEM, library...',
    searchOpen: 'Search portfolio',
    noResults: 'No matching sections or resources found.',
    dayLabel: 'Day',
    nightLabel: 'Night',
    toggleThemeDay: 'Switch to day mode',
    toggleThemeNight: 'Switch to night mode',
    toggleLang: 'العربية',
    toggleLangAria: 'Switch language to Arabic',
    menuOpen: 'Open navigation menu',
    aboutKicker: 'About Me',
    aboutTitle: 'Thoughtful pedagogy, visual clarity, and purposeful technology.',
    pillars: [
      { id: 'math', title: 'Mathematics Teaching', key: 'teachingPhilosophy' as const },
      { id: 'stem', title: 'STEM Education', key: 'stemFocus' as const },
      { id: 'edtech', title: 'Educational Technology', key: 'presentationApproach' as const },
      { id: 'design', title: 'Creative Design', key: 'designApproach' as const },
      { id: 'ai', title: 'AI Tools & Digital Learning', key: 'aiPhilosophy' as const },
    ],
    workKicker: 'Portfolio Archive',
    workTitle: 'Selected Work & Projects',
    workSubtitle:
      'Organized across mathematics, STEM, design, presentations, AI workflows, and printable reports. Entries marked as templates are ready for your real finished work and screenshots.',
    viewDetails: 'View details',
    templateNote: 'Editable template',
    draftNote: 'Draft',
    publishedNote: 'Published',
    worldKicker: 'Companion Experience',
    worldTitle: 'Step inside the Interactive Studio World',
    worldDesc:
      'Beyond this professional portfolio sits a hand-illustrated virtual residence you can pan, zoom, and explore room by room—complete with live desk clocks, an interactive quadratic chalkboard, engineering tools, a friendly studio cat, and working desk lighting.',
    contactKicker: 'Get in Touch',
    contactTitle: 'Open to educational collaboration and thoughtful projects.',
    contactDesc:
      'Send a structured message draft or update your contact email directly inside the portfolio panel.',
    contactBtn: 'Open contact panel',
    footerNote: 'Dual-experience personal portfolio & interactive illustrated world.',
    imageAltDay:
      'Sunny morning watercolor garden archway with olive trees, limestone path, brass compass rose, paper airplane, and golden light glowing through an ajar wooden doorway',
    imageAltNight:
      'Starry twilight watercolor garden archway with glowing crescent moon, golden lantern light spilling onto a stone path, compass rose, and geometric arcs',
  },
  ar: {
    brand: 'محمد علاء',
    heroName: 'أ. محمد علاء',
    roles: [
      'معلم رياضيات',
      'تعليم STEM',
      'تكنولوجيا التعليم',
      'التصميم الإبداعي',
      'الذكاء الاصطناعي والتقنية',
    ],
    heroLead:
      'مرحبًا بكم في ملفي المهني الشخصي—حيث يلتقي تدريس الرياضيات المنهجي وتعلم STEM وتكنولوجيا التعليم والتصميم البصري، إلى جانب عالم تفاعلي مصوّر يمكن استكشافه بحرية.',
    cta: 'لنبدأ رحلتنا معاً',
    browseWork: 'تصفّح الأعمال المختارة',
    nav: [
      { id: 'home', label: 'الرئيسية', href: '#home' },
      { id: 'about', label: 'نبذة عني', href: '#about' },
      { id: 'work', label: 'الأعمال', href: '#work' },
      { id: 'achievements', label: 'الإنجازات', href: '#achievements' },
      { id: 'world', label: 'العالم التفاعلي', href: '#interactive-world' },
      { id: 'contact', label: 'التواصل', href: '#contact' },
    ],
    searchPlaceholder: 'ابحث عن الرياضيات، التصميم، STEM، المكتبة...',
    searchOpen: 'البحث في المعرض',
    noResults: 'لا توجد نتائج مطابقة لبحثك.',
    dayLabel: 'نهار',
    nightLabel: 'ليل',
    toggleThemeDay: 'التبديل إلى الوضع النهاري',
    toggleThemeNight: 'التبديل إلى الوضع الليلي',
    toggleLang: 'English',
    toggleLangAria: 'تبديل اللغة إلى الإنجليزية',
    menuOpen: 'فتح قائمة التنقل',
    aboutKicker: 'نبذة عني',
    aboutTitle: 'تدريس هادف، ووضوح بصري، وتكنولوجيا تخدم التعلّم.',
    pillars: [
      { id: 'math', title: 'تدريس الرياضيات', key: 'teachingPhilosophy' as const },
      { id: 'stem', title: 'تعليم STEM', key: 'stemFocus' as const },
      { id: 'edtech', title: 'تكنولوجيا التعليم', key: 'presentationApproach' as const },
      { id: 'design', title: 'التصميم الإبداعي', key: 'designApproach' as const },
      { id: 'ai', title: 'أدوات الذكاء الاصطناعي والتعلّم الرقمي', key: 'aiPhilosophy' as const },
    ],
    workKicker: 'أرشيف الأعمال',
    workTitle: 'الأعمال والمشاريع المختارة',
    workSubtitle:
      'منظمة ضمن محاور الرياضيات وSTEM والتصميم والعروض والذكاء الاصطناعي والتقارير القابلة للطباعة. البطاقات الموسومة كقالب جاهزة لإضافة أعمالك الحقيقية وصورها.',
    viewDetails: 'عرض التفاصيل',
    templateNote: 'قالب قابل للتعديل',
    draftNote: 'مسودة',
    publishedNote: 'منشور',
    worldKicker: 'تجربة الاستكشاف المرافقة',
    worldTitle: 'ادخل إلى عالم الاستوديو التفاعلي',
    worldDesc:
      'إلى جانب هذا الموقع المهني، يمكنك الدخول إلى شقة افتراضية مرسومة يدويًا للتنقل بين الغرف بحرية، وتجربة الساعات الحية وسبورة الدوال وأدوات الهندسة وقطة الاستوديو والمصباح التفاعلي.',
    contactKicker: 'التواصل',
    contactTitle: 'نرحب بالتعاون التربوي والمشاريع التعليمية الهادفة.',
    contactDesc:
      'يمكنك كتابة مسودة رسالة أو تحديث بريد التواصل مباشرة داخل نافذة التواصل.',
    contactBtn: 'فتح نافذة التواصل',
    footerNote: 'ملف مهني مزدوج التجربة يجمع بين العرض الاحترافي والعالم التفاعلي.',
    imageAltDay:
      'بوابة حديقة صباحية مشرقة مرسومة بالألوان المائية تحت سماء صافية وأشجار زيتون وممر حجري وبوصلة ذهبية',
    imageAltNight:
      'مشهد ليلي مرسوم بالألوان المائية لبوابة حديقة مضيئة تحت سماء مرصعة بالنجوم وهلال وبوصلة هندسية',
  },
};

const STAR_PARTICLES = [
  { left: '14%', top: '22%', delay: '0s', duration: '4.6s' },
  { left: '28%', top: '16%', delay: '1.1s', duration: '5.2s' },
  { left: '46%', top: '28%', delay: '0.5s', duration: '4.1s' },
  { left: '63%', top: '20%', delay: '2.0s', duration: '5.5s' },
  { left: '78%', top: '30%', delay: '0.8s', duration: '4.8s' },
];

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
  const isDark = theme === 'dark';

  const [workGroup, setWorkGroup] = useState<ShowcaseGroupId>('all');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

  const searchHits = useMemo(
    () => searchPortfolio(searchQuery, lang, projects, resources, 8),
    [searchQuery, lang, projects, resources]
  );

  const visibleProjects = useMemo(
    () => filterProjectsByShowcaseGroup(projects, workGroup),
    [projects, workGroup]
  );

  const scrollToSection = (href: string) => {
    const id = href.replace(/^#/, '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      data-testid="portfolio-entrance"
      className="min-h-screen w-full bg-[var(--color-paper)] text-[var(--color-ink)] transition-colors duration-300"
    >
      {/* Clean 3-Zone Sticky Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--color-paper-edge)] bg-[var(--color-paper)]/92 backdrop-blur-md transition-colors">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="font-brand-sketch shrink-0 whitespace-nowrap text-[26px] font-bold leading-none text-[#142b23] dark:text-[#f4ebd6] sm:text-[29px]"
          >
            {copy.brand}
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label={lang === 'ar' ? 'روابط الموقع' : 'Primary navigation'}
            className="hidden items-center gap-6 text-[13px] font-medium lg:flex"
          >
            {copy.nav.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="shrink-0 whitespace-nowrap text-[var(--color-ink-muted)] underline-offset-8 transition-colors hover:text-[var(--color-forest)] hover:underline"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Compact utility controls (Search, Theme, Language) */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={copy.searchOpen}
              data-testid="entrance-search-btn"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-amber)]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? copy.toggleThemeDay : copy.toggleThemeNight}
              data-testid="entrance-theme-toggle"
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-2.5 text-xs font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-amber)] sm:px-3"
            >
              {isDark ? (
                <Sun className="h-3.5 w-3.5 text-[#f4c973]" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-[var(--color-ink)]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {isDark ? copy.dayLabel : copy.nightLabel}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleLanguage}
              aria-label={copy.toggleLangAria}
              data-testid="entrance-lang-toggle"
              className="inline-flex h-9 cursor-pointer items-center whitespace-nowrap rounded-lg bg-[var(--color-forest)] px-3 text-xs font-semibold text-[var(--color-paper)] transition-colors hover:bg-[var(--color-forest-deep)]"
            >
              {copy.toggleLang}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={copy.menuOpen}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] text-[var(--color-ink)] lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* SECTION 1 — Hero Personal Introduction (Preserves original archway watercolor artwork, zero internal rooms) */}
      <section
        id="home"
        className="relative flex min-h-[calc(100dvh-4rem)] w-full items-center overflow-hidden"
      >
        <img
          src="/src/assets/images/portfolio_entrance_day_1797783795430.jpg"
          alt={copy.imageAltDay}
          referrerPolicy="no-referrer"
          className={`pointer-events-none absolute inset-0 h-full w-full scale-[1.04] object-cover object-[58%_54%] transition-opacity duration-500 ${
            isDark ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <img
          src="/src/assets/images/portfolio_entrance_cover_1797779472527.jpg"
          alt={copy.imageAltNight}
          referrerPolicy="no-referrer"
          className={`pointer-events-none absolute inset-0 h-full w-full scale-[1.04] object-cover object-[58%_54%] transition-opacity duration-500 ${
            isDark ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Directional readability scrims tuned for Day and Night */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            isDark
              ? isRtl
                ? 'bg-gradient-to-l from-[#091120]/90 via-[#091120]/66 to-[#091120]/20 sm:from-[#091120]/86 sm:via-[#091120]/50 sm:to-[#091120]/10'
                : 'bg-gradient-to-r from-[#091120]/90 via-[#091120]/66 to-[#091120]/20 sm:from-[#091120]/86 sm:via-[#091120]/50 sm:to-[#091120]/10'
              : isRtl
                ? 'bg-gradient-to-l from-[#f7f5f0]/95 via-[#f7f5f0]/82 to-[#f7f5f0]/26 sm:from-[#f7f5f0]/84 sm:via-[#f7f5f0]/44 sm:to-transparent'
                : 'bg-gradient-to-r from-[#f7f5f0]/95 via-[#f7f5f0]/82 to-[#f7f5f0]/26 sm:from-[#f7f5f0]/84 sm:via-[#f7f5f0]/44 sm:to-transparent'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            isDark
              ? 'bg-gradient-to-t from-[#0a1016] via-transparent to-[#091120]/30'
              : 'bg-gradient-to-t from-[#f7f5f0] via-transparent to-[#f7f5f0]/20'
          }`}
        />

        {isDark && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {STAR_PARTICLES.map((p, idx) => (
              <span
                key={idx}
                className="entrance-mote absolute h-1.5 w-1.5 rounded-full bg-[#ffe19c]"
                style={{
                  left: p.left,
                  top: p.top,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                }}
              />
            ))}
          </div>
        )}

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 py-20 sm:px-10 lg:px-12">
          <div className="max-w-2xl">
            <h1
              className={`font-display text-balance font-semibold leading-[1.06] ${
                isDark ? 'text-[#fdf6e7]' : 'text-[#142921]'
              } ${
                isRtl
                  ? 'text-[clamp(2.4rem,5.4vw,4.1rem)]'
                  : 'text-[clamp(2.5rem,5.2vw,4.25rem)] tracking-[-0.02em]'
              }`}
            >
              {copy.heroName}
            </h1>

            <div
              aria-hidden="true"
              className={`mt-5 mb-5 h-[2px] w-24 ${
                isDark ? 'bg-[#e6b65a]' : 'bg-[#9b7338]'
              }`}
            />

            <p
              className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-semibold sm:text-[15px] ${
                isDark ? 'text-[#ebd8aa]' : 'text-[#5b4118]'
              }`}
            >
              {copy.roles.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                  <span>{role}</span>
                  {index < copy.roles.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={isDark ? 'text-[#d9af62]/65' : 'text-[#9a6b24]/55'}
                    >
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>

            <p
              className={`mt-6 max-w-xl text-base leading-relaxed sm:text-[17px] ${
                isDark ? 'text-[#efe9dc]/92' : 'text-[#24211b]/92'
              }`}
            >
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
                className={`group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-xl border px-7 py-3.5 text-xs font-bold tracking-[0.08em] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-8 sm:py-4 sm:text-sm ${
                  isDark
                    ? 'border-[#f8df9f]/70 bg-gradient-to-b from-[#e8b95f] to-[#c99235] text-[#17120a] shadow-[0_12px_32px_rgba(229,176,84,0.3)] hover:from-[#f2c872] hover:to-[#d8a13f] focus-visible:outline-[#f5d285]'
                    : 'border-[#12271f] bg-[#142b23] text-[#faf4e8] shadow-[0_12px_28px_rgba(20,43,35,0.24)] hover:bg-[#0d1e18] focus-visible:outline-[#142b23]'
                }`}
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
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-medium underline underline-offset-8 transition-colors ${
                  isDark
                    ? 'text-[#e9e2d2] hover:text-[#f2c872]'
                    : 'text-[#1c2b24] hover:text-[#9b7338]'
                }`}
              >
                <span>{copy.browseWork}</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — About Me (Honest bio & five professional pillars from real seed profile) */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-t border-[var(--color-paper-edge)] bg-[var(--color-paper)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.35fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold tracking-[0.04em] text-[var(--color-amber)]">
                {copy.aboutKicker}
              </p>
              <h2
                id="about-heading"
                className="font-display text-balance mt-2 text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-tight text-[var(--color-forest)]"
              >
                {copy.aboutTitle}
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--color-ink)]/88 sm:text-[15px]">
                {pickText(profile.biography, lang)}
              </p>
            </div>

            <div className="divide-y divide-[var(--color-paper-edge)] border-t border-b border-[var(--color-paper-edge)]">
              {copy.pillars.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[44px_1fr] sm:gap-4"
                >
                  <span className="font-mono text-xs font-medium tabular-nums text-[var(--color-amber)]">
                    0{idx + 1}.
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[var(--color-forest)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {pickText(profile[pillar.key], lang)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Selected Work & Projects */}
      <section
        id="work"
        aria-labelledby="work-heading"
        className="border-t border-[var(--color-paper-edge)] bg-[var(--color-paper)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.04em] text-[var(--color-amber)]">
              {copy.workKicker}
            </p>
            <h2
              id="work-heading"
              className="font-display text-balance mt-2 text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-tight text-[var(--color-forest)]"
            >
              {copy.workTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-[15px]">
              {copy.workSubtitle}
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'تصنيف المشاريع' : 'Project categories'}
            className="mt-8 flex flex-wrap items-center gap-1.5"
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
                  className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[var(--color-forest)] text-[var(--color-paper)]'
                      : 'border border-[var(--color-paper-edge)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:border-[var(--color-amber)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {group.label[lang]}
                </button>
              );
            })}
          </div>

          {/* Clean editorial project cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <PortfolioProjectArt
                    category={project.category}
                    title={pickText(project.title, lang)}
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      <span>{group.label[lang]}</span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span>{statusLabel}</span>
                    </p>
                    <h3 className="font-display mt-2 text-lg font-semibold leading-snug text-[var(--color-forest)]">
                      {pickText(project.title, lang)}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {pickText(project.summary, lang)}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className="mt-5 inline-flex cursor-pointer items-center gap-1.5 self-start text-xs font-semibold text-[var(--color-forest)] transition-colors hover:text-[var(--color-amber)]"
                    >
                      <span>{copy.viewDetails}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4 — Achievements & Professional Highlights */}
      <AchievementsSection
        lang={lang}
        achievements={achievements}
        onAddAchievement={onAddAchievement}
        onDeleteAchievement={onDeleteAchievement}
      />

      {/* SECTION 5 — Interactive World Invitation Band */}
      <section
        id="interactive-world"
        aria-labelledby="world-invite-heading"
        className="border-t border-[var(--color-paper-edge)] bg-[#142b23] py-20 text-[#f6f1e6] dark:bg-[#0c161b] sm:py-24"
      >
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-8 px-6 sm:px-10 md:flex-row md:items-center lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.04em] text-[#e2be79]">
              {copy.worldKicker}
            </p>
            <h2
              id="world-invite-heading"
              className="font-display text-balance mt-2 text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-tight text-[#fbf6eb]"
            >
              {copy.worldTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#e6dfd0]/86 sm:text-[15px]">
              {copy.worldDesc}
            </p>
          </div>

          <a
            href={EXTERNAL_TOUR_URL}
            onClick={(e) => {
              e.preventDefault();
              onBeginJourney();
            }}
            className="group inline-flex shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap rounded-xl border border-[#f8df9f]/70 bg-gradient-to-b from-[#e8b95f] to-[#c99235] px-7 py-4 text-xs font-bold tracking-[0.08em] text-[#17120a] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#f2c872] hover:to-[#d8a13f] sm:text-sm"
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
        </div>
      </section>

      {/* SECTION 6 — Contact & Footer */}
      <footer
        id="contact"
        className="border-t border-[var(--color-paper-edge)] bg-[var(--color-paper)] py-16"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col justify-between gap-8 border-b border-[var(--color-paper-edge)] pb-12 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.04em] text-[var(--color-amber)]">
                {copy.contactKicker}
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--color-forest)] sm:text-3xl">
                {copy.contactTitle}
              </h2>
              <p className="mt-3 text-sm text-[var(--color-ink-muted)]">
                {copy.contactDesc}
              </p>
              {profile.contactEmail && (
                <a
                  href={`mailto:${profile.contactEmail}`}
                  className="ltr-inline mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-forest)] underline underline-offset-4 hover:text-[var(--color-amber)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{profile.contactEmail}</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 self-start whitespace-nowrap rounded-xl bg-[var(--color-forest)] px-5 text-xs font-semibold text-[var(--color-paper)] transition-colors hover:bg-[var(--color-forest-deep)] md:self-auto"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{copy.contactBtn}</span>
            </button>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-[var(--color-ink-muted)] sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {copy.brand} · {copy.footerNote}
            </p>
            <nav aria-label={lang === 'ar' ? 'روابط التذييل' : 'Footer navigation'} className="flex flex-wrap items-center gap-5">
              {copy.nav.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="hover:text-[var(--color-forest)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </footer>

      {/* Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#09111f]/65 px-4 pt-20"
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
            className="animate-overlay-rise w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] text-[var(--color-ink)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--color-paper-edge)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--color-amber)]" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                data-testid="entrance-search-input"
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label={lang === 'ar' ? 'إغلاق البحث' : 'Close search'}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--color-ink-muted)] hover:bg-[var(--color-paper-warm)] hover:text-[var(--color-ink)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {searchHits.length === 0 ? (
                <p className="px-4 py-6 text-center text-sm text-[var(--color-ink-muted)]">
                  {copy.noResults}
                </p>
              ) : (
                <ul className="divide-y divide-[var(--color-paper-edge)]">
                  {searchHits.map((hit) => (
                    <li key={hit.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                          onNavigateTopic(hit.action);
                        }}
                        className="flex w-full cursor-pointer flex-col items-start rounded-lg px-4 py-3 text-start transition-colors hover:bg-[var(--color-paper-warm)]"
                      >
                        <span className="text-sm font-semibold text-[var(--color-forest)]">
                          {hit.title}
                        </span>
                        <span className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                          {hit.subtitle}
                        </span>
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
          className="fixed inset-0 z-50 flex justify-end bg-[#09111f]/60"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={copy.menuOpen}
            className="animate-overlay-rise flex h-full w-72 max-w-[85vw] flex-col border-s border-[var(--color-paper-edge)] bg-[var(--color-surface)] p-5 text-[var(--color-ink)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-paper-edge)] pb-4">
              <span className="font-display text-lg font-semibold text-[var(--color-forest)]">
                {copy.brand}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--color-ink-muted)] hover:bg-[var(--color-paper-warm)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-4 flex flex-col gap-1">
              {copy.nav.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    scrollToSection(item.href);
                  }}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--color-forest)] transition-colors hover:bg-[var(--color-paper-warm)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto border-t border-[var(--color-paper-edge)] pt-4">
              <a
                href={EXTERNAL_TOUR_URL}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onBeginJourney();
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--color-forest)] px-4 py-3 text-xs font-bold tracking-[0.06em] text-[var(--color-paper)]"
              >
                <span>{copy.cta}</span>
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
