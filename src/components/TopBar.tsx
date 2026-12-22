import { useEffect, useMemo, useRef, useState } from 'react';
import { Home, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { SCENE_OBJECTS } from '../data/sceneObjects';
import { translations } from '../data/translations';
import { pickText } from '../utils/portfolioLogic';
import type {
  Language,
  ProjectItem,
  ResourceTemplate,
  SceneObjectId,
  SectionView,
} from '../types/portfolio';

interface TopBarProps {
  lang: Language;
  theme: 'light' | 'dark';
  activeView: SectionView;
  projects: ProjectItem[];
  resources: ResourceTemplate[];
  onNavigate: (view: SectionView) => void;
  onReturnEntrance: () => void;
  onOpenMenu: () => void;
  onSelectObject: (id: SceneObjectId) => void;
  onSelectProject: (projectId: string) => void;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
}

interface SearchHit {
  id: string;
  kind: 'object' | 'project' | 'resource';
  title: string;
  subtitle: string;
  onClick: () => void;
}

export function TopBar({
  lang,
  theme,
  activeView,
  projects,
  resources,
  onNavigate,
  onReturnEntrance,
  onOpenMenu,
  onSelectObject,
  onSelectProject,
  onToggleLanguage,
  onToggleTheme,
}: TopBarProps) {
  const t = translations[lang];
  const isWorld = activeView === 'world';
  const isDark = theme === 'dark';
  const isRtl = lang === 'ar';

  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const results = useMemo<SearchHit[]>(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];

    const hits: SearchHit[] = [];

    for (const obj of SCENE_OBJECTS) {
      const hay = `${obj.title.en} ${obj.title.ar} ${obj.shortDescription.en} ${obj.shortDescription.ar}`.toLowerCase();
      if (hay.includes(normalized)) {
        hits.push({
          id: `obj-${obj.id}`,
          kind: 'object',
          title: pickText(obj.title, lang),
          subtitle: lang === 'ar' ? 'عنصر في المشهد' : 'World landmark',
          onClick: () => {
            onSelectObject(obj.id);
            setOpen(false);
            setQuery('');
          },
        });
      }
    }

    for (const proj of projects) {
      const hay = `${proj.title.en} ${proj.title.ar} ${proj.summary.en} ${proj.summary.ar} ${proj.category} ${proj.tools.join(' ')}`.toLowerCase();
      if (hay.includes(normalized)) {
        hits.push({
          id: `proj-${proj.id}`,
          kind: 'project',
          title: pickText(proj.title, lang),
          subtitle: proj.tools.slice(0, 2).join(' · ') || proj.category,
          onClick: () => {
            onSelectProject(proj.id);
            setOpen(false);
            setQuery('');
          },
        });
      }
    }

    for (const res of resources) {
      const hay = `${res.title.en} ${res.title.ar} ${res.description.en} ${res.description.ar} ${res.format}`.toLowerCase();
      if (hay.includes(normalized)) {
        hits.push({
          id: `res-${res.id}`,
          kind: 'resource',
          title: pickText(res.title, lang),
          subtitle: `${pickText(res.category, lang)} · ${res.format}`,
          onClick: () => {
            onNavigate('resources');
            setOpen(false);
            setQuery('');
          },
        });
      }
    }

    return hits.slice(0, 8);
  }, [query, lang, projects, resources, onSelectObject, onSelectProject, onNavigate]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-paper-edge)] bg-[var(--color-paper)] transition-colors">
      <div className="mx-auto flex h-14 max-w-[1680px] items-center justify-between gap-2 px-3 sm:h-16 sm:gap-6 sm:px-4">
        {/* Zone 1: Signature creative 'Mr. Mohamed Alaa' wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('world')}
          aria-label={`Mr. Mohamed Alaa — ${t.tagline}`}
          className="group flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5FF41]"
        >
          <span
            dir="ltr"
            className="relative inline-flex items-center gap-1.5 transition-transform duration-200 group-hover:scale-[1.02]"
          >
            {/* Tilted sticky-note educator prefix badge */}
            <span className="sawad-display relative inline-flex -rotate-6 items-center justify-center rounded-md bg-[#C5FF41] px-1.5 py-0.5 text-[11px] font-extrabold leading-none tracking-tight text-[#121212] shadow-[0_2px_0_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:rotate-0 sm:px-2 sm:py-1 sm:text-[12px]">
              Mr.
            </span>

            {/* Two-tone display wordmark */}
            <span className="font-brand-sketch flex items-baseline gap-1 text-[17px] font-extrabold leading-none tracking-[-0.03em] text-[#121212] dark:text-[#F5F5F5] sm:text-[22px]">
              <span>Mohamed</span>
              <span className="text-[#E25420] dark:text-[#F46C38]">Alaa</span>
            </span>

            {/* Tiny crisp geometric degree/spark diamond accent */}
            <span
              aria-hidden="true"
              className="mb-3 hidden h-2 w-2 rotate-45 rounded-[1.5px] bg-[#60A5FA] transition-transform duration-200 group-hover:rotate-90 sm:inline-block"
            />
          </span>
          <span className="hidden text-[11px] font-medium text-[var(--color-ink-muted)] xl:inline">
            · {t.tagline}
          </span>
        </button>

        {/* Zone 2: Live global search bar (desktop/tablet; mobile accesses live search via Menu drawer) */}
        <div ref={searchBoxRef} className="relative hidden min-w-0 flex-1 max-w-md sm:block">
          <Search
            className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)] ${
              isRtl ? 'right-3' : 'left-3'
            }`}
            aria-hidden="true"
          />
          <label htmlFor="eduverse-global-search" className="sr-only">
            {t.nav.searchAria}
          </label>
          <input
            id="eduverse-global-search"
            type="search"
            value={query}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            placeholder={t.nav.searchPlaceholder}
            className={`w-full rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] py-2 text-xs text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/75 transition-colors focus:border-[var(--color-amber)] focus:outline-none sm:text-sm ${
              query
                ? isRtl
                  ? 'pr-9 pl-7'
                  : 'pl-9 pr-7'
                : isRtl
                  ? 'pr-8 pl-2.5 sm:pr-9 sm:pl-3'
                  : 'pl-8 pr-2.5 sm:pl-9 sm:pr-3'
            }`}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setOpen(false);
              }}
              aria-label={t.overlay.close}
              className={`absolute top-1/2 -translate-y-1/2 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] ${
                isRtl ? 'left-2.5' : 'right-2.5'
              }`}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          {open && query.trim().length > 0 && (
            <div
              role="listbox"
              aria-label={t.nav.searchAria}
              className="absolute inset-x-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] shadow-xl"
            >
              {results.length === 0 ? (
                <p className="px-4 py-3 text-xs text-[var(--color-ink-muted)]">
                  {t.nav.noSearchResults}
                </p>
              ) : (
                <ul className="divide-y divide-[var(--color-paper-edge)]">
                  {results.map((hit) => (
                    <li key={hit.id}>
                      <button
                        type="button"
                        onClick={hit.onClick}
                        className="flex w-full flex-col items-start px-4 py-2.5 text-start transition-colors hover:bg-[var(--color-paper-warm)]"
                      >
                        <span className="text-sm font-medium text-[var(--color-forest)]">
                          {hit.title}
                        </span>
                        <span
                          className={`text-[11px] text-[var(--color-ink-muted)] ${
                            hit.kind === 'project' ? 'ltr-inline' : ''
                          }`}
                        >
                          {hit.subtitle}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Zone 3: Return to Entrance + Studio Menu + Day/Night Theme + Language */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={isWorld ? onReturnEntrance : () => onNavigate('world')}
            data-testid="topbar-home-btn"
            aria-label={
              isWorld
                ? lang === 'ar'
                  ? 'العودة إلى صفحة الدخول'
                  : 'Return to entrance'
                : t.nav.home
            }
            title={
              isWorld
                ? lang === 'ar'
                  ? 'صفحة الدخول'
                  : 'Entrance'
                : t.nav.world
            }
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] px-2.5 py-2 text-xs font-medium text-[var(--color-forest)] transition-colors hover:border-[var(--color-amber)] sm:px-3"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">
              {isWorld ? (lang === 'ar' ? 'الرئيسية' : 'Home') : t.nav.world}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            data-testid="topbar-menu-btn"
            aria-label={lang === 'ar' ? 'فتح قائمة المعرض' : 'Open studio menu'}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] px-2.5 py-2 text-xs font-semibold text-[var(--color-forest)] transition-colors hover:border-[var(--color-amber)] sm:px-3"
          >
            <Menu className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">
              {lang === 'ar' ? 'القائمة' : 'Menu'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? t.nav.switchToDay : t.nav.switchToNight}
            title={isDark ? t.nav.dayLabel : t.nav.nightLabel}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] px-2.5 py-2 text-xs font-semibold text-[var(--color-forest)] transition-colors hover:border-[var(--color-amber)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-amber)] sm:px-3"
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5 text-[#FF8340]" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-[#FF8340]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isDark ? t.nav.dayLabel : t.nav.nightLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={t.nav.languageToggleAria}
            title={t.nav.languageToggleAria}
            className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#E25420] text-white transition-colors hover:bg-[#F46C38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F46C38] ${
              lang === 'en'
                ? 'text-[13px] font-bold leading-none'
                : 'text-[11px] font-extrabold tracking-tight leading-none'
            }`}
          >
            {t.nav.languageToggle}
          </button>
        </div>
      </div>
    </header>
  );
}
