import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Plus, Search } from 'lucide-react';
import { PROJECT_CATEGORIES } from '../data/sceneObjects';
import { translations } from '../data/translations';
import {
  countProjectsByCategory,
  filterProjects,
  pickText,
} from '../utils/portfolioLogic';
import { CategoryMonogramArt, ROOM_BACKDROPS } from './SectionPreviewArt';
import type { Language, ProjectCategoryId, ProjectItem } from '../types/portfolio';

interface ProjectsViewProps {
  lang: Language;
  projects: ProjectItem[];
  initialCategory?: ProjectCategoryId | 'all';
  onSelectProject: (projectId: string) => void;
  onAddDraft: (category: ProjectCategoryId, titleEn: string, titleAr: string) => void;
}

export function ProjectsView({
  lang,
  projects,
  initialCategory = 'all',
  onSelectProject,
  onAddDraft,
}: ProjectsViewProps) {
  const t = translations[lang];
  const isRtl = lang === 'ar';

  const [selectedCategory, setSelectedCategory] = useState<ProjectCategoryId | 'all'>(
    initialCategory
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [showDraftForm, setShowDraftForm] = useState(false);
  const [draftTitleEn, setDraftTitleEn] = useState('');
  const [draftTitleAr, setDraftTitleAr] = useState('');
  const [draftCategory, setDraftCategory] = useState<ProjectCategoryId>(
    initialCategory === 'all' ? 'math-lessons' : initialCategory
  );
  const [draftError, setDraftError] = useState('');

  const counts = useMemo(() => countProjectsByCategory(projects), [projects]);

  const visibleProjects = useMemo(
    () => filterProjects(projects, selectedCategory, searchQuery, lang),
    [projects, selectedCategory, searchQuery, lang]
  );

  const handleCreateDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitleEn.trim() && !draftTitleAr.trim()) {
      setDraftError(
        lang === 'ar'
          ? 'يرجى إدخال عنوان واحد على الأقل للمشروع.'
          : 'Please enter at least one project title.'
      );
      return;
    }
    setDraftError('');
    onAddDraft(
      draftCategory,
      draftTitleEn.trim() || draftTitleAr.trim(),
      draftTitleAr.trim() || draftTitleEn.trim()
    );
    setDraftTitleEn('');
    setDraftTitleAr('');
    setShowDraftForm(false);
    setSelectedCategory(draftCategory);
  };

  const libraryRoom = ROOM_BACKDROPS['treehouse-library'];

  return (
    <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-8 sm:py-12">
      {/* Glass Garden Pavilion Arrival Banner */}
      <section className="overflow-hidden rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] shadow-[0_24px_60px_-28px_rgba(14,26,22,0.2)] dark:shadow-[0_28px_72px_-20px_rgba(0,0,0,0.72)]">
        <div className="cutting-mat-board relative h-[180px] w-full overflow-hidden sm:h-[250px]">
          <img
            src={libraryRoom.image}
            alt={libraryRoom.alt}
            referrerPolicy="no-referrer"
            style={{ objectPosition: libraryRoom.objectPosition ?? '50% 45%' }}
            className="h-full w-full object-cover transition-all duration-500 dark:brightness-[0.85] dark:contrast-[1.05]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717]/65 via-transparent to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 start-5 flex items-center gap-2 border border-[#FF8340]/40 bg-[#171717]/88 px-3 py-1 text-[11px] font-medium text-[#F5F5F5] sm:start-8"
          >
            <span className="tabular-nums ltr-inline">05 / 07</span>
            <span aria-hidden="true">·</span>
            <span>{pickText(libraryRoom.placeName, lang)}</span>
          </div>
          <div
            aria-hidden="true"
            className="torn-paper-top pointer-events-none absolute inset-x-0 -bottom-px h-7 bg-[var(--color-surface)]"
          />
        </div>

        <div className="flex flex-col justify-between gap-6 px-6 pb-7 pt-3 md:flex-row md:items-end sm:px-10 sm:pb-8">
          <div className="max-w-2xl">
            <p className="font-sketch inline-block text-xl leading-none text-[var(--color-forest)] highlighter-swipe">
              {pickText(libraryRoom.marginNote, lang)}
            </p>
            <h1 className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[var(--color-forest)] sm:text-4xl">
              {t.projects.title}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              {t.projects.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowDraftForm((prev) => !prev)}
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap bg-[var(--color-forest)] px-4 py-2.5 text-sm font-semibold text-[var(--color-paper)] transition-colors hover:bg-[var(--color-forest-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)] md:self-auto"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t.projects.addDraft}</span>
          </button>
        </div>
      </section>

      {/* Inline Add Draft Form */}
      {showDraftForm && (
        <form
          onSubmit={handleCreateDraft}
          className="mt-6 rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] p-6"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="draft-title-en"
                className="block text-xs font-semibold text-[var(--color-forest)]"
              >
                {t.projects.newDraftTitleEn}
              </label>
              <input
                id="draft-title-en"
                type="text"
                dir="ltr"
                value={draftTitleEn}
                onChange={(e) => setDraftTitleEn(e.target.value)}
                placeholder="e.g. Quadratic Graphs Lesson"
                className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-[var(--color-forest)]"
              />
            </div>

            <div>
              <label
                htmlFor="draft-title-ar"
                className="block text-xs font-semibold text-[var(--color-forest)]"
              >
                {t.projects.newDraftTitleAr}
              </label>
              <input
                id="draft-title-ar"
                type="text"
                dir="rtl"
                value={draftTitleAr}
                onChange={(e) => setDraftTitleAr(e.target.value)}
                placeholder="مثال: درس التمثيل البياني للقطع المكافئ"
                className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-[var(--color-forest)]"
              />
            </div>

            <div>
              <label
                htmlFor="draft-category"
                className="block text-xs font-semibold text-[var(--color-forest)]"
              >
                {t.projects.newDraftCategory}
              </label>
              <select
                id="draft-category"
                value={draftCategory}
                onChange={(e) => setDraftCategory(e.target.value as ProjectCategoryId)}
                className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-[var(--color-forest)]"
              >
                {PROJECT_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {pickText(cat.label, lang)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {draftError && (
            <p role="alert" className="mt-3 text-xs font-medium text-[#ff8b8b]">
              {draftError}
            </p>
          )}

          <div className="mt-5 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setShowDraftForm(false);
                setDraftError('');
              }}
              className="rounded-lg border border-[var(--color-paper-edge)] bg-transparent px-4 py-2 text-xs font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
            >
              {t.projects.cancel}
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[var(--color-forest)] px-4 py-2 text-xs font-semibold text-[var(--color-paper)] hover:bg-[var(--color-forest-deep)]"
            >
              {t.projects.createDraft}
            </button>
          </div>
        </form>
      )}

      {/* Search & Interactive Category Filter Controls */}
      <div className="mt-8 space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-sm">
            <Search
              className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)] ${
                isRtl ? 'right-3' : 'left-3'
              }`}
              aria-hidden="true"
            />
            <label htmlFor="project-search" className="sr-only">
              {t.projects.searchLabel}
            </label>
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.projects.searchPlaceholder}
              className={`w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] py-2 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/75 focus-visible:outline-2 focus-visible:outline-[var(--color-forest)] ${
                isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'
              }`}
            />
          </div>

          <p className="text-xs font-medium tabular-nums text-[var(--color-ink-muted)]">
            {t.projects.showingCount} {visibleProjects.length} / {projects.length}
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label={t.projects.allCategories}
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-forest)] ${
              selectedCategory === 'all'
                ? 'bg-[var(--color-forest)] text-[var(--color-paper)]'
                : 'bg-[var(--color-paper-warm)] text-[var(--color-ink-muted)] hover:text-[var(--color-forest)]'
            }`}
          >
            {t.projects.allCategories} ({counts.all || 0})
          </button>

          {PROJECT_CATEGORIES.filter((cat) => (counts[cat.id] || 0) > 0 || selectedCategory === cat.id).map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-forest)] ${
                  active
                    ? 'bg-[var(--color-forest)] text-[var(--color-paper)]'
                    : 'bg-[var(--color-paper-warm)] text-[var(--color-ink-muted)] hover:text-[var(--color-forest)]'
                }`}
              >
                {pickText(category.label, lang)} ({counts[category.id] || 0})
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Grid */}
      {visibleProjects.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)]/60 p-10 text-center">
          <h2 className="font-display text-xl font-semibold text-[var(--color-forest)]">
            {t.projects.emptyTitle}
          </h2>
          <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
            {t.projects.emptySubtitle}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="mt-5 rounded-lg bg-[var(--color-forest)] px-4 py-2 text-xs font-semibold text-[var(--color-paper)] hover:bg-[var(--color-forest-deep)]"
          >
            {t.projects.clearFilters}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const catMeta = PROJECT_CATEGORIES.find((c) => c.id === project.category)!;
            const statusLabel =
              project.status === 'published'
                ? t.status.published
                : project.status === 'draft'
                  ? t.status.draft
                  : t.status.template;

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)]/80 transition-colors hover:border-[var(--color-forest)]/40"
              >
                <CategoryMonogramArt
                  category={project.category}
                  label={catMeta.shortLabel}
                  accentColor={catMeta.accentColor}
                  coverImage={
                    project.mediaEvidence[0]?.type === 'image'
                      ? project.mediaEvidence[0].url
                      : undefined
                  }
                  coverFit={project.mediaEvidence[0]?.fit}
                  coverAlt={pickText(project.title, lang)}
                />

                <div className="flex flex-1 flex-col p-5">
                  {/* Unboxed quiet metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-ink-muted)]">
                    <span className="font-medium text-[var(--color-amber)]">
                      {statusLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="ltr-inline">{project.updatedAt}</span>
                  </div>

                  <h2 className="font-display mt-2 text-lg font-semibold leading-snug text-[var(--color-forest)]">
                    {pickText(project.title, lang)}
                  </h2>

                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {pickText(project.summary, lang)}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--color-paper-edge)] pt-4">
                    <span className="truncate text-xs text-[var(--color-ink-muted)] ltr-inline">
                      {project.tools.slice(0, 2).join(' · ') || catMeta.shortLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--color-forest)] transition-colors hover:text-[var(--color-amber)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)]"
                    >
                      <span>{t.projects.openDetail}</span>
                      {isRtl ? (
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
