import { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  createAchievementRecord,
  filterAchievements,
} from '../utils/portfolioFilters';
import { pickText, sanitizeExternalUrl } from '../utils/portfolioLogic';
import type {
  AchievementCategoryId,
  AchievementItem,
  Language,
} from '../types/portfolio';

interface AchievementsSectionProps {
  lang: Language;
  achievements: AchievementItem[];
  onAddAchievement: (item: AchievementItem) => void;
  onDeleteAchievement: (id: string) => void;
}

const CATEGORY_LABELS: Record<
  AchievementCategoryId | 'all',
  { en: string; ar: string }
> = {
  all: { en: 'All Records', ar: 'جميع السجلات' },
  milestone: { en: 'Milestones', ar: 'المحطات المهنية' },
  certificate: { en: 'Certificates', ar: 'الشهادات' },
  participation: { en: 'Participation', ar: 'المشاركات' },
  'project-highlight': { en: 'Highlights', ar: 'أبرز المبادرات' },
};

export function AchievementsSection({
  lang,
  achievements,
  onAddAchievement,
  onDeleteAchievement,
}: AchievementsSectionProps) {
  const [filter, setFilter] = useState<AchievementCategoryId | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  // Add-record form state
  const [titleEn, setTitleEn] = useState('');
  const [org, setOrg] = useState('');
  const [year, setYear] = useState('');
  const [summary, setSummary] = useState('');
  const [documentUrl, setDocumentUrl] = useState('');
  const [category, setCategory] = useState<AchievementCategoryId>('certificate');
  const [formError, setFormError] = useState('');

  const featured = useMemo(
    () => achievements.find((a) => a.featured) ?? achievements[0] ?? null,
    [achievements]
  );

  const visibleList = useMemo(() => {
    const filtered = filterAchievements(achievements, filter);
    if (filter === 'all' && featured) {
      return filtered.filter((a) => a.id !== featured.id);
    }
    return filtered;
  }, [achievements, filter, featured]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleEn.trim()) {
      setFormError(
        lang === 'ar' ? 'يرجى إدخال عنوان السجل.' : 'Please enter a record title.'
      );
      return;
    }
    const safeDoc = sanitizeExternalUrl(documentUrl);
    if (documentUrl.trim() && !safeDoc) {
      setFormError(
        lang === 'ar'
          ? 'يرجى إدخال رابط يبدأ بـ https:// أو http://.'
          : 'Please enter a link starting with https:// or http://.'
      );
      return;
    }
    onAddAchievement(
      createAchievementRecord({
        id: `ach-${Date.now()}`,
        category,
        year,
        titleEn,
        titleAr: titleEn,
        orgEn: org,
        orgAr: org,
        summaryEn: summary,
        summaryAr: summary,
        documentUrl: safeDoc ?? undefined,
      })
    );
    setTitleEn('');
    setOrg('');
    setYear('');
    setSummary('');
    setDocumentUrl('');
    setFormError('');
    setAdding(false);
  };

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-t border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-paper-edge)] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.04em] text-[var(--color-amber)]">
              {lang === 'ar'
                ? 'السجل المهني والمحطات الموثقة'
                : 'Verified Record & Milestones'}
            </p>
            <h2
              id="achievements-heading"
              className="font-display text-balance mt-2 text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold leading-tight text-[var(--color-forest)]"
            >
              {lang === 'ar'
                ? 'الإنجازات وأبرز المحطات المهنية'
                : 'Achievements & Professional Highlights'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-[15px]">
              {lang === 'ar'
                ? 'يعرض هذا القسم المحطات الموثّقة فقط. الخانات الموسومة كقالب قابلة للتعديل أو الإزالة لإضافة شهاداتك ومشاركاتك الحقيقية.'
                : 'Only verified facts currently in this portfolio are displayed here. Editable placeholder slots are ready for your real certificates, workshops, and documented highlights.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAdding((v) => !v)}
            data-testid="add-achievement-btn"
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 self-start whitespace-nowrap rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-4 text-xs font-semibold text-[var(--color-forest)] transition-colors hover:border-[var(--color-amber)] md:self-auto"
          >
            {adding ? (
              <>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'إغلاق النموذج' : 'Cancel'}</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {lang === 'ar' ? 'إضافة سجل موثّق' : 'Add verified record'}
                </span>
              </>
            )}
          </button>
        </div>

        {/* Inline Add Achievement Form */}
        {adding && (
          <form
            onSubmit={handleSubmit}
            className="animate-overlay-rise mt-8 rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] p-6"
          >
            <h3 className="font-display text-lg font-semibold text-[var(--color-forest)]">
              {lang === 'ar'
                ? 'إضافة شهادة أو محطة جديدة'
                : 'Add Verified Achievement or Certificate'}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--color-ink-muted)]">
                {lang === 'ar' ? 'العنوان *' : 'Title *'}
                <input
                  type="text"
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  placeholder={
                    lang === 'ar' ? 'مثال: شهادة ورشة تصميم دروس تفاعلية' : 'e.g. Workshop completion title'
                  }
                  className="rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-amber)] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--color-ink-muted)]">
                {lang === 'ar' ? 'الفئة' : 'Category'}
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as AchievementCategoryId)}
                  className="rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-amber)] focus:outline-none"
                >
                  <option value="certificate">{CATEGORY_LABELS.certificate[lang]}</option>
                  <option value="milestone">{CATEGORY_LABELS.milestone[lang]}</option>
                  <option value="participation">{CATEGORY_LABELS.participation[lang]}</option>
                  <option value="project-highlight">{CATEGORY_LABELS['project-highlight'][lang]}</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--color-ink-muted)]">
                {lang === 'ar' ? 'الجهة / المؤسسة' : 'Institution / Issuer'}
                <input
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  className="rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-amber)] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--color-ink-muted)]">
                {lang === 'ar' ? 'السنة / التاريخ' : 'Year / Date'}
                <input
                  type="text"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="2026"
                  className="rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-amber)] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--color-ink-muted)] sm:col-span-2">
                {lang === 'ar' ? 'وصف موجز' : 'Brief summary'}
                <textarea
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-amber)] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--color-ink-muted)] sm:col-span-2">
                {lang === 'ar' ? 'رابط الوثيقة أو الشهادة (اختياري)' : 'Document or certificate URL (optional)'}
                <input
                  type="url"
                  value={documentUrl}
                  onChange={(e) => setDocumentUrl(e.target.value)}
                  placeholder="https://"
                  className="ltr-inline rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-amber)] focus:outline-none"
                />
              </label>
            </div>

            {formError && (
              <p className="mt-3 text-xs font-medium text-[#b24b32] dark:text-[#f29f8d]">
                {formError}
              </p>
            )}

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setAdding(false);
                  setFormError('');
                }}
                className="cursor-pointer rounded-lg border border-[var(--color-paper-edge)] px-4 py-2 text-xs font-semibold text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              >
                {lang === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-[var(--color-forest)] px-5 py-2 text-xs font-semibold text-[var(--color-paper)] transition-colors hover:bg-[var(--color-forest-deep)]"
              >
                {lang === 'ar' ? 'حفظ السجل محليًا' : 'Save record'}
              </button>
            </div>
          </form>
        )}

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label={lang === 'ar' ? 'تصنيف الإنجازات' : 'Achievement categories'}
          className="mt-8 flex flex-wrap items-center gap-1.5"
        >
          {(Object.keys(CATEGORY_LABELS) as (AchievementCategoryId | 'all')[]).map(
            (cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[var(--color-forest)] text-[var(--color-paper)]'
                      : 'border border-[var(--color-paper-edge)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:border-[var(--color-amber)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {CATEGORY_LABELS[cat][lang]}
                </button>
              );
            }
          )}
        </div>

        {/* Featured Editorial Highlight */}
        {filter === 'all' && featured && (
          <article className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] md:grid-cols-[1.15fr_1fr]">
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-ink-muted)]">
                <span className="font-semibold text-[var(--color-amber)]">
                  {CATEGORY_LABELS[featured.category][lang]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{featured.year}</span>
                {featured.status === 'placeholder' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {lang === 'ar' ? 'قالب قابل للتعديل' : 'Editable placeholder'}
                    </span>
                  </>
                )}
              </div>

              <h3 className="font-display mt-3 text-2xl font-semibold text-[var(--color-forest)] sm:text-[28px]">
                {pickText(featured.title, lang)}
              </h3>
              <p className="mt-1.5 text-xs font-medium text-[var(--color-ink-muted)]">
                {pickText(featured.organization, lang)}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-ink)]/88 sm:text-[15px]">
                {pickText(featured.summary, lang)}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedId((prev) => (prev === featured.id ? null : featured.id))
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--color-forest)] underline underline-offset-4 hover:text-[var(--color-amber)]"
                >
                  {expandedId === featured.id
                    ? lang === 'ar'
                      ? 'إخفاء التفاصيل'
                      : 'Hide details'
                    : lang === 'ar'
                      ? 'عرض التفاصيل'
                      : 'View details'}
                  {expandedId === featured.id ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                {featured.documentUrl && (
                  <a
                    href={featured.documentUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-amber)] hover:underline"
                  >
                    <span>{lang === 'ar' ? 'معاينة الوثيقة' : 'Open document'}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              {expandedId === featured.id && (
                <p className="mt-4 border-t border-[var(--color-paper-edge)] pt-4 text-xs leading-relaxed text-[var(--color-ink-muted)] sm:text-[13px]">
                  {pickText(featured.details, lang)}
                </p>
              )}
            </div>

            {/* Minimal architectural compass plate (honest visual accent, zero fabricated award badge) */}
            <div className="flex items-center justify-center bg-[#142b23] p-8 text-[#f2e8d4] dark:bg-[#0e1b1d]">
              <svg viewBox="0 0 280 220" className="w-full max-w-[260px]" aria-hidden="true">
                <circle cx="140" cy="110" r="82" fill="none" stroke="#d8b272" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="4 4" />
                <circle cx="140" cy="110" r="56" fill="none" stroke="#d8b272" strokeOpacity="0.6" strokeWidth="1.4" />
                <line x1="58" y1="110" x2="222" y2="110" stroke="#f2e8d4" strokeOpacity="0.22" strokeWidth="1" />
                <line x1="140" y1="28" x2="140" y2="192" stroke="#f2e8d4" strokeOpacity="0.22" strokeWidth="1" />
                <path d="M140 54 L148 110 L140 166 L132 110 Z" fill="#d8b272" fillOpacity="0.86" />
                <circle cx="140" cy="110" r="6" fill="#142b23" stroke="#f2e8d4" strokeWidth="1.5" />
                <text
                  x="140"
                  y="206"
                  textAnchor="middle"
                  fontSize="11"
                  fill="#d8b272"
                  letterSpacing="2"
                  fontFamily="Lora, Georgia, serif"
                >
                  STEM · MATH · EDTECH
                </text>
              </svg>
            </div>
          </article>
        )}

        {/* Chronological Timeline & Editable Slots */}
        <ol className="mt-10 divide-y divide-[var(--color-paper-edge)] border-t border-b border-[var(--color-paper-edge)]">
          {visibleList.length === 0 ? (
            <li className="py-10 text-center text-sm text-[var(--color-ink-muted)]">
              {lang === 'ar'
                ? 'لا توجد سجلات ضمن هذه الفئة بعد. يمكنك إضافة سجل جديد بالأعلى.'
                : 'No records in this category yet. Use Add verified record above to document one.'}
            </li>
          ) : (
            visibleList.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <li key={item.id} className="py-6">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-[140px_1fr_auto] md:items-start">
                    <div className="text-xs font-medium tabular-nums text-[var(--color-ink-muted)]">
                      {item.year}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-ink-muted)]">
                        <span>{CATEGORY_LABELS[item.category][lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{pickText(item.organization, lang)}</span>
                        {item.status === 'placeholder' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[var(--color-amber)]">
                              {lang === 'ar' ? 'قابل للتعديل' : 'Editable slot'}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display mt-1.5 text-lg font-semibold text-[var(--color-forest)]">
                        {pickText(item.title, lang)}
                      </h3>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)]">
                        {pickText(item.summary, lang)}
                      </p>

                      {isOpen && (
                        <div className="mt-3 max-w-2xl border-t border-[var(--color-paper-edge)] pt-3 text-xs leading-relaxed text-[var(--color-ink)]/85 sm:text-[13px]">
                          <p>{pickText(item.details, lang)}</p>
                          {item.documentUrl && (
                            <a
                              href={item.documentUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[var(--color-amber)] hover:underline"
                            >
                              <span>
                                {lang === 'ar' ? 'فتح الوثيقة المرفقة' : 'Open linked document'}
                              </span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((prev) => (prev === item.id ? null : item.id))
                        }
                        aria-expanded={isOpen}
                        className="inline-flex h-9 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-3 text-xs font-medium text-[var(--color-forest)] hover:border-[var(--color-amber)]"
                      >
                        {isOpen
                          ? lang === 'ar'
                            ? 'أقل'
                            : 'Less'
                          : lang === 'ar'
                            ? 'التفاصيل'
                            : 'Details'}
                        {isOpen ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteAchievement(item.id)}
                        aria-label={
                          lang === 'ar'
                            ? `حذف ${pickText(item.title, lang)}`
                            : `Remove ${pickText(item.title, lang)}`
                        }
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:border-[#b24b32] hover:text-[#b24b32]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })
          )}
        </ol>
      </div>
    </section>
  );
}
