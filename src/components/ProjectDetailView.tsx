import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Image as ImageIcon,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import { PROJECT_CATEGORIES } from '../data/sceneObjects';
import { translations } from '../data/translations';
import {
  parseLines,
  parseToolsList,
  pickText,
  sanitizeExternalUrl,
} from '../utils/portfolioLogic';
import { CategoryMonogramArt } from './SectionPreviewArt';
import type { Language, ProjectExternalLink, ProjectItem } from '../types/portfolio';

interface ProjectDetailViewProps {
  lang: Language;
  project: ProjectItem;
  onBack: () => void;
  onUpdateProject: (updated: ProjectItem) => void;
}

export function ProjectDetailView({
  lang,
  project,
  onBack,
  onUpdateProject,
}: ProjectDetailViewProps) {
  const t = translations[lang];
  const isRtl = lang === 'ar';
  const catMeta = PROJECT_CATEGORIES.find((c) => c.id === project.category)!;

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(project.title[lang]);
  const [summary, setSummary] = useState(project.summary[lang]);
  const [overview, setOverview] = useState(project.overview[lang]);
  const [objectivesText, setObjectivesText] = useState(
    project.objectives.map((o) => o[lang]).join('\n')
  );
  const [stepsText, setStepsText] = useState(
    project.steps.map((s) => s[lang]).join('\n')
  );
  const [toolsText, setToolsText] = useState(project.tools.join(', '));
  const [finalProduct, setFinalProduct] = useState(project.finalProduct[lang]);
  const [reflection, setReflection] = useState(project.reflection[lang]);
  const [status, setStatus] = useState<ProjectItem['status']>(project.status);
  const [links, setLinks] = useState<ProjectExternalLink[]>(project.externalLinks);
  const [newLinkLabel, setNewLinkLabel] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [linkError, setLinkError] = useState('');
  const [savedBanner, setSavedBanner] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [previewPdfUrl, setPreviewPdfUrl] = useState<string | null>(null);

  const imageEvidence = project.mediaEvidence.filter((m) => m.type === 'image');

  useEffect(() => {
    setLightboxIndex(null);
    setPreviewPdfUrl(null);
  }, [project.id]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight' && imageEvidence.length > 1) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + (isRtl ? -1 : 1) + imageEvidence.length) % imageEvidence.length
        );
      } else if (e.key === 'ArrowLeft' && imageEvidence.length > 1) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + (isRtl ? 1 : -1) + imageEvidence.length) % imageEvidence.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, imageEvidence.length, isRtl]);

  const openEditor = () => {
    setTitle(project.title[lang]);
    setSummary(project.summary[lang]);
    setOverview(project.overview[lang]);
    setObjectivesText(project.objectives.map((o) => o[lang]).join('\n'));
    setStepsText(project.steps.map((s) => s[lang]).join('\n'));
    setToolsText(project.tools.join(', '));
    setFinalProduct(project.finalProduct[lang]);
    setReflection(project.reflection[lang]);
    setStatus(project.status);
    setLinks(project.externalLinks);
    setLinkError('');
    setSavedBanner(false);
    setIsEditing(true);
  };

  const handleAddLink = () => {
    const safeUrl = sanitizeExternalUrl(newLinkUrl);
    if (!safeUrl) {
      setLinkError(
        lang === 'ar'
          ? 'يرجى إدخال رابط صالح يبدأ بـ https:// أو http:// أو /assets/'
          : 'Please enter a valid URL starting with https://, http://, or /assets/'
      );
      return;
    }
    const label = newLinkLabel.trim() || safeUrl;
    setLinks((prev) => [...prev, { label: { en: label, ar: label }, url: safeUrl }]);
    setNewLinkLabel('');
    setNewLinkUrl('');
    setLinkError('');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const otherLang = lang === 'en' ? 'ar' : 'en';
    const nextObjectives = parseLines(objectivesText).map((line) => ({
      en: lang === 'en' ? line : line,
      ar: lang === 'ar' ? line : line,
    }));
    const nextSteps = parseLines(stepsText).map((line) => ({
      en: lang === 'en' ? line : line,
      ar: lang === 'ar' ? line : line,
    }));

    const updated: ProjectItem = {
      ...project,
      status,
      title: {
        ...project.title,
        [lang]: title.trim() || project.title[otherLang],
      },
      summary: {
        ...project.summary,
        [lang]: summary.trim(),
      },
      overview: {
        ...project.overview,
        [lang]: overview.trim(),
      },
      objectives: nextObjectives,
      steps: nextSteps,
      tools: parseToolsList(toolsText),
      finalProduct: {
        ...project.finalProduct,
        [lang]: finalProduct.trim(),
      },
      reflection: {
        ...project.reflection,
        [lang]: reflection.trim(),
      },
      externalLinks: links,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    onUpdateProject(updated);
    setIsEditing(false);
    setSavedBanner(true);
  };

  const statusLabel =
    project.status === 'published'
      ? t.status.published
      : project.status === 'draft'
        ? t.status.draft
        : t.status.template;

  return (
    <main className="mx-auto w-full max-w-[960px] px-4 py-10 sm:px-8 sm:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-forest)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)]"
        >
          {isRtl ? (
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{t.projects.backToProjects}</span>
        </button>

        {!isEditing && (
          <button
            type="button"
            onClick={openEditor}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] px-4 py-2 text-xs font-semibold text-[var(--color-forest)] transition-colors hover:border-[var(--color-forest)]/40 hover:bg-[var(--color-surface)]"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.detail.editProject}</span>
          </button>
        )}
      </div>

      {savedBanner && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-[var(--color-sage-soft)] bg-[var(--color-sage-mist)] px-4 py-2 text-xs font-medium text-[var(--color-forest)]"
        >
          {t.detail.savedNotice}
        </p>
      )}

      <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)]/85">
        <CategoryMonogramArt
          category={project.category}
          label={catMeta.shortLabel}
          accentColor={catMeta.accentColor}
          coverImage={imageEvidence[0]?.url}
          coverFit={imageEvidence[0]?.fit}
          coverAlt={pickText(project.title, lang)}
        />

        <div className="p-6 sm:p-10">
          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="edit-proj-title"
                    className="block text-xs font-semibold text-[var(--color-forest)]"
                  >
                    {t.detail.titleLabel}
                  </label>
                  <input
                    id="edit-proj-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="edit-proj-status"
                    className="block text-xs font-semibold text-[var(--color-forest)]"
                  >
                    {t.detail.statusLabel}
                  </label>
                  <select
                    id="edit-proj-status"
                    value={status}
                    onChange={(e) =>
                      setStatus(e.target.value as ProjectItem['status'])
                    }
                    className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)]"
                  >
                    <option value="template">{t.status.template}</option>
                    <option value="draft">{t.status.draft}</option>
                    <option value="published">{t.status.published}</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-proj-summary"
                  className="block text-xs font-semibold text-[var(--color-forest)]"
                >
                  {t.detail.summaryLabel}
                </label>
                <textarea
                  id="edit-proj-summary"
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-proj-overview"
                  className="block text-xs font-semibold text-[var(--color-forest)]"
                >
                  {t.detail.overviewLabel}
                </label>
                <textarea
                  id="edit-proj-overview"
                  rows={3}
                  value={overview}
                  onChange={(e) => setOverview(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-proj-objectives"
                    className="block text-xs font-semibold text-[var(--color-forest)]"
                  >
                    {t.detail.objectivesHint}
                  </label>
                  <textarea
                    id="edit-proj-objectives"
                    rows={4}
                    value={objectivesText}
                    onChange={(e) => setObjectivesText(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="edit-proj-steps"
                    className="block text-xs font-semibold text-[var(--color-forest)]"
                  >
                    {t.detail.stepsHint}
                  </label>
                  <textarea
                    id="edit-proj-steps"
                    rows={4}
                    value={stepsText}
                    onChange={(e) => setStepsText(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-proj-tools"
                  className="block text-xs font-semibold text-[var(--color-forest)]"
                >
                  {t.detail.toolsHint}
                </label>
                <input
                  id="edit-proj-tools"
                  type="text"
                  dir="ltr"
                  value={toolsText}
                  onChange={(e) => setToolsText(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-proj-final"
                    className="block text-xs font-semibold text-[var(--color-forest)]"
                  >
                    {t.detail.finalProductLabel}
                  </label>
                  <textarea
                    id="edit-proj-final"
                    rows={3}
                    value={finalProduct}
                    onChange={(e) => setFinalProduct(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="edit-proj-reflection"
                    className="block text-xs font-semibold text-[var(--color-forest)]"
                  >
                    {t.detail.reflectionLabel}
                  </label>
                  <textarea
                    id="edit-proj-reflection"
                    rows={3}
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)]"
                  />
                </div>
              </div>

              {/* External links manager */}
              <div className="rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] p-4">
                <p className="text-xs font-semibold text-[var(--color-forest)]">
                  {t.detail.externalLinks}
                </p>

                {links.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {links.map((item, idx) => (
                      <li
                        key={`${item.url}-${idx}`}
                        className="flex items-center justify-between gap-3 rounded-lg bg-[var(--color-surface)] px-3 py-2 text-xs"
                      >
                        <span className="truncate font-medium text-[var(--color-ink)]">
                          {pickText(item.label, lang)} —{' '}
                          <span className="ltr-inline text-[var(--color-ink-muted)]">
                            {item.url}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setLinks((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label={`${t.detail.removeLink} ${pickText(item.label, lang)}`}
                          className="shrink-0 text-[#8b2c2c] hover:opacity-80"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_1.4fr_auto]">
                  <input
                    type="text"
                    value={newLinkLabel}
                    onChange={(e) => setNewLinkLabel(e.target.value)}
                    placeholder={t.detail.addLinkLabel}
                    className="rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-3 py-2 text-xs"
                  />
                  <input
                    type="url"
                    dir="ltr"
                    value={newLinkUrl}
                    onChange={(e) => setNewLinkUrl(e.target.value)}
                    placeholder={t.detail.addLinkUrl}
                    className="rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddLink}
                    className="rounded-lg bg-[var(--color-sage)] px-3 py-2 text-xs font-semibold text-white hover:bg-[var(--color-forest)]"
                  >
                    {t.detail.addLinkButton}
                  </button>
                </div>
                {linkError && (
                  <p role="alert" className="mt-2 text-xs text-[#8b2c2c]">
                    {linkError}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-[var(--color-paper-edge)] pt-5">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-lg border border-[var(--color-paper-edge)] px-4 py-2 text-xs font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                >
                  {t.detail.cancelEdit}
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[var(--color-forest)] px-5 py-2 text-xs font-semibold text-[var(--color-paper)] hover:bg-[var(--color-forest-deep)]"
                >
                  {t.detail.saveChanges}
                </button>
              </div>
            </form>
          ) : (
            <div>
              {/* Quiet unboxed metadata line */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-ink-muted)]">
                <span className="ltr-inline font-medium text-[var(--color-forest)]">
                  {catMeta.shortLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[var(--color-amber)]">
                  {statusLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="ltr-inline">{project.updatedAt}</span>
              </div>

              <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--color-forest)] sm:text-4xl">
                {pickText(project.title, lang)}
              </h1>

              <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-muted)]">
                {pickText(project.summary, lang)}
              </p>

              {/* 8 Structured Project Sections */}
              <div className="mt-10 space-y-9 border-t border-[var(--color-paper-edge)] pt-8">
                <section>
                  <h2 className="font-display text-xl font-semibold text-[var(--color-forest)]">
                    01. {t.detail.overview}
                  </h2>
                  <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-[15px]">
                    {pickText(project.overview, lang) || t.status.awaitingContent}
                  </p>
                </section>

                <section>
                  <h2 className="font-display text-xl font-semibold text-[var(--color-forest)]">
                    02. {t.detail.objectives}
                  </h2>
                  {project.objectives.length > 0 ? (
                    <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-[15px]">
                      {project.objectives.map((obj, idx) => (
                        <li key={idx}>{pickText(obj, lang)}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
                      {t.status.awaitingContent}
                    </p>
                  )}
                </section>

                <section>
                  <h2 className="font-display text-xl font-semibold text-[var(--color-forest)]">
                    03. {t.detail.tools}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-[var(--color-ink)] ltr-inline">
                    {project.tools.length > 0
                      ? project.tools.join(' · ')
                      : catMeta.shortLabel}
                  </p>
                </section>

                <section>
                  <h2 className="font-display text-xl font-semibold text-[var(--color-forest)]">
                    04. {t.detail.steps}
                  </h2>
                  {project.steps.length > 0 ? (
                    <ol className="mt-3 list-decimal space-y-2 ps-5 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-[15px]">
                      {project.steps.map((step, idx) => (
                        <li key={idx}>{pickText(step, lang)}</li>
                      ))}
                    </ol>
                  ) : (
                    <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
                      {t.status.awaitingContent}
                    </p>
                  )}
                </section>

                <section>
                  <h2 className="font-display text-xl font-semibold text-[var(--color-forest)]">
                    05. {t.detail.finalProduct}
                  </h2>
                  <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-[15px]">
                    {pickText(project.finalProduct, lang) || t.status.awaitingContent}
                  </p>
                </section>

                <section>
                  <h2 className="font-display text-xl font-semibold text-[var(--color-forest)]">
                    06. {t.detail.mediaEvidence}
                  </h2>
                  {project.mediaEvidence.length === 0 ? (
                    <div className="mt-3 flex items-start gap-3 rounded-xl border border-dashed border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)]/60 p-5 text-sm text-[var(--color-ink-muted)]">
                      <ImageIcon
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-sage)]"
                        aria-hidden="true"
                      />
                      <p>{t.detail.noMediaYet}</p>
                    </div>
                  ) : (
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {project.mediaEvidence.map((media) => {
                        const safeMediaUrl = sanitizeExternalUrl(media.url);
                        const isContain = media.fit === 'contain';
                        const imgIdx = imageEvidence.findIndex((m) => m.id === media.id);
                        return (
                          <figure
                            key={media.id}
                            className="overflow-hidden rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)]"
                          >
                            {media.type === 'image' && safeMediaUrl ? (
                              <button
                                type="button"
                                onClick={() => setLightboxIndex(imgIdx >= 0 ? imgIdx : 0)}
                                aria-label={
                                  lang === 'ar'
                                    ? `تكبير الصورة: ${pickText(media.caption, lang)}`
                                    : `Enlarge image: ${pickText(media.caption, lang)}`
                                }
                                className={`group block w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-forest)] ${
                                  isContain ? 'bg-[#FAF9F5] p-4' : 'bg-[var(--color-surface)]'
                                }`}
                              >
                                <img
                                  src={safeMediaUrl}
                                  alt={pickText(media.caption, lang)}
                                  loading="lazy"
                                  decoding="async"
                                  className={`h-56 w-full transition-transform duration-300 group-hover:scale-[1.03] sm:h-64 ${
                                    isContain ? 'object-contain' : 'object-cover object-top'
                                  }`}
                                />
                              </button>
                            ) : media.type === 'video' && safeMediaUrl ? (
                              <video
                                src={safeMediaUrl}
                                controls
                                className="h-56 w-full bg-black object-contain sm:h-64"
                              />
                            ) : null}
                            <figcaption className="border-t border-[var(--color-paper-edge)] p-3.5 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                              {pickText(media.caption, lang)}
                            </figcaption>
                          </figure>
                        );
                      })}
                    </div>
                  )}
                </section>

                <section>
                  <h2 className="font-display text-xl font-semibold text-[var(--color-forest)]">
                    07. {t.detail.externalLinks}
                  </h2>
                  {project.externalLinks.length === 0 ? (
                    <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
                      {t.detail.noLinksYet}
                    </p>
                  ) : (
                    <div className="mt-4 space-y-4">
                      <ul className="flex flex-wrap gap-3">
                        {project.externalLinks.map((link, idx) => {
                          const safe = sanitizeExternalUrl(link.url);
                          if (!safe) return null;
                          const isPdf = safe.toLowerCase().endsWith('.pdf');
                          const isPreviewOpen = previewPdfUrl === safe;
                          return (
                            <li key={idx} className="flex flex-wrap items-center gap-2">
                              <a
                                href={safe}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-forest)] px-4 py-2.5 text-xs font-semibold text-[var(--color-paper)] transition-colors hover:bg-[var(--color-forest-deep)]"
                              >
                                {isPdf ? (
                                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : (
                                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                )}
                                <span>{pickText(link.label, lang)}</span>
                              </a>
                              {isPdf && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setPreviewPdfUrl((prev) => (prev === safe ? null : safe))
                                  }
                                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] px-3.5 py-2.5 text-xs font-semibold text-[var(--color-forest)] transition-colors hover:border-[var(--color-forest)]/50"
                                >
                                  {isPreviewOpen ? (
                                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                  ) : (
                                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                  )}
                                  <span>
                                    {isPreviewOpen
                                      ? lang === 'ar'
                                        ? 'إخفاء المعاينة'
                                        : 'Hide Preview'
                                      : lang === 'ar'
                                        ? 'معاينة الملف هنا'
                                        : 'Preview PDF'}
                                  </span>
                                </button>
                              )}
                            </li>
                          );
                        })}
                      </ul>

                      {previewPdfUrl && (
                        <div className="overflow-hidden rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)]">
                          <iframe
                            src={previewPdfUrl}
                            title={pickText(project.title, lang)}
                            className="h-[520px] w-full bg-white"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </section>

                <section>
                  <h2 className="font-display text-xl font-semibold text-[var(--color-forest)]">
                    08. {t.detail.reflection}
                  </h2>
                  <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-[15px]">
                    {pickText(project.reflection, lang) || t.status.awaitingContent}
                  </p>
                </section>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Accessible Image Gallery Lightbox */}
      {lightboxIndex !== null && imageEvidence[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={pickText(imageEvidence[lightboxIndex].caption, lang)}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label={t.overlay.close}
            className="absolute top-4 end-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {imageEvidence.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + imageEvidence.length) % imageEvidence.length
                  );
                }}
                aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous image'}
                className="absolute start-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:start-6"
              >
                {isRtl ? (
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % imageEvidence.length);
                }}
                aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next image'}
                className="absolute end-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:end-6"
              >
                {isRtl ? (
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] max-w-5xl flex-col items-center overflow-hidden rounded-2xl bg-[#161616] shadow-2xl"
          >
            <div
              className={`flex max-h-[75vh] w-full items-center justify-center overflow-auto ${
                imageEvidence[lightboxIndex].fit === 'contain' ? 'bg-[#FAF9F5] p-6' : 'bg-black'
              }`}
            >
              <img
                src={sanitizeExternalUrl(imageEvidence[lightboxIndex].url) ?? ''}
                alt={pickText(imageEvidence[lightboxIndex].caption, lang)}
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />
            </div>
            <div className="flex w-full items-center justify-between gap-4 border-t border-white/10 px-5 py-3.5 text-xs text-white/90">
              <p className="leading-relaxed">
                {pickText(imageEvidence[lightboxIndex].caption, lang)}
              </p>
              {imageEvidence.length > 1 && (
                <span className="shrink-0 tabular-nums text-white/60 ltr-inline">
                  {lightboxIndex + 1} / {imageEvidence.length}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
