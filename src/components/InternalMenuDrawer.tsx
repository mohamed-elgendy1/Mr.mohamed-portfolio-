import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Compass,
  Cpu,
  Globe,
  Home,
  Laptop,
  Library,
  Mail,
  Moon,
  Palette,
  Presentation,
  Search,
  Sigma,
  Sun,
  User,
  X,
} from 'lucide-react';
import { searchPortfolio, type PortfolioTopicAction } from '../utils/searchIndex';
import type {
  Language,
  ProjectItem,
  ResourceTemplate,
  SectionView,
} from '../types/portfolio';

interface InternalMenuDrawerProps {
  lang: Language;
  theme: 'light' | 'dark';
  projects: ProjectItem[];
  resources: ResourceTemplate[];
  onClose: () => void;
  onReturnHome: () => void;
  onNavigateView: (view: SectionView) => void;
  onOpenContact: () => void;
  onToggleTheme: () => void;
  onToggleLanguage: () => void;
  onSelectSearchAction: (action: PortfolioTopicAction) => void;
}

/**
 * Organized internal studio navigation drawer containing every requested link
 * (Home/Entrance, About, Mathematics, Design Gallery, Presentations, STEM,
 * AI & Tech, Educational Tech, Digital Library, Contact Us, Search, Day/Night,
 * and Language Selection).
 */
export function InternalMenuDrawer({
  lang,
  theme,
  projects,
  resources,
  onClose,
  onReturnHome,
  onNavigateView,
  onOpenContact,
  onToggleTheme,
  onToggleLanguage,
  onSelectSearchAction,
}: InternalMenuDrawerProps) {
  const isDark = theme === 'dark';
  const isRtl = lang === 'ar';
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const searchHits = useMemo(() => {
    if (!query.trim()) return [];
    return searchPortfolio(query, lang, projects, resources, 6);
  }, [query, lang, projects, resources]);

  const menuItems: {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    action: () => void;
  }[] = [
    {
      id: 'home',
      label: lang === 'ar' ? 'الرئيسية / صفحة الدخول' : 'Home / Entrance',
      icon: Home,
      action: onReturnHome,
    },
    {
      id: 'about',
      label: lang === 'ar' ? 'عن محمد علاء' : 'About Mohamed',
      icon: User,
      action: () => onNavigateView('about'),
    },
    {
      id: 'math',
      label: lang === 'ar' ? 'الرياضيات' : 'Mathematics',
      icon: Sigma,
      action: () => onNavigateView('mathematics'),
    },
    {
      id: 'design',
      label: lang === 'ar' ? 'معرض التصميم' : 'Design Gallery',
      icon: Palette,
      action: () => onNavigateView('design-gallery'),
    },
    {
      id: 'presentations',
      label: lang === 'ar' ? 'العروض التقديمية' : 'Presentations',
      icon: Presentation,
      action: () => onNavigateView('presentations'),
    },
    {
      id: 'stem',
      label: lang === 'ar' ? 'تعليم STEM' : 'STEM Education',
      icon: Compass,
      action: () => onNavigateView('about'),
    },
    {
      id: 'ai',
      label: lang === 'ar' ? 'الذكاء الاصطناعي والتكنولوجيا' : 'AI & Technology',
      icon: Cpu,
      action: () => onNavigateView('ai-technology'),
    },
    {
      id: 'edtech',
      label: lang === 'ar' ? 'تكنولوجيا التعليم' : 'Educational Technology',
      icon: Laptop,
      action: () => onNavigateView('projects'),
    },
    {
      id: 'library',
      label: lang === 'ar' ? 'المكتبة الرقمية' : 'Digital Library',
      icon: Library,
      action: () => onNavigateView('resources'),
    },
    {
      id: 'contact',
      label: lang === 'ar' ? 'تواصل معنا' : 'Contact Us',
      icon: Mail,
      action: onOpenContact,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#090f14]/68"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'ar' ? 'قائمة المعرض' : 'Portfolio Menu'}
        data-testid="internal-menu-drawer"
        className="animate-overlay-rise flex h-full w-80 max-w-[90vw] flex-col border-s border-[var(--color-paper-edge)] bg-[var(--color-surface)] text-[var(--color-ink)] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] px-5 py-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4.5 w-4.5 text-[var(--color-amber)]" aria-hidden="true" />
            <span className="font-display text-lg font-semibold text-[var(--color-forest)]">
              {lang === 'ar' ? 'دليل المعرض' : 'Studio Menu'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-paper-edge)] text-[var(--color-ink-muted)] hover:text-[var(--color-forest)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Search inside menu */}
        <div className="border-b border-[var(--color-paper-edge)] px-4 py-3">
          <div className="relative">
            <Search
              className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)] ${
                isRtl ? 'right-3' : 'left-3'
              }`}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'ar' ? 'بحث سريع...' : 'Search portfolio...'}
              className={`w-full rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-paper)] py-2 text-xs text-[var(--color-ink)] focus:border-[var(--color-amber)] focus:outline-none ${
                isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'
              }`}
            />
          </div>

          {query.trim().length > 0 && (
            <div className="mt-2 max-h-44 overflow-y-auto rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)]">
              {searchHits.length === 0 ? (
                <p className="px-3 py-2.5 text-xs text-[var(--color-ink-muted)]">
                  {lang === 'ar' ? 'لا توجد نتائج.' : 'No matches found.'}
                </p>
              ) : (
                <ul className="divide-y divide-[var(--color-paper-edge)]">
                  {searchHits.map((hit) => (
                    <li key={hit.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectSearchAction(hit.action);
                        }}
                        className="flex w-full cursor-pointer flex-col items-start px-3 py-2 text-start hover:bg-[var(--color-paper-warm)]"
                      >
                        <span className="text-xs font-semibold text-[var(--color-forest)]">
                          {hit.title}
                        </span>
                        <span className="text-[10px] text-[var(--color-ink-muted)]">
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

        {/* Navigation list */}
        <nav className="flex-1 overflow-y-auto px-3 py-3">
          <ul className="space-y-0.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      item.action();
                    }}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-start text-[13.5px] font-medium text-[var(--color-forest)] transition-colors hover:bg-[var(--color-paper-warm)]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[var(--color-amber)]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom theme & language controls */}
        <div className="grid grid-cols-2 gap-2 border-t border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)]/60 p-4">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-3 py-2.5 text-xs font-semibold text-[var(--color-forest)] hover:border-[var(--color-amber)]"
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5 text-[#f0c570]" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {isDark
                ? lang === 'ar'
                  ? 'نهار'
                  : 'Day'
                : lang === 'ar'
                  ? 'ليل'
                  : 'Night'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[var(--color-forest)] px-3 py-2.5 text-xs font-semibold text-[var(--color-paper)] hover:bg-[var(--color-forest-deep)]"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
