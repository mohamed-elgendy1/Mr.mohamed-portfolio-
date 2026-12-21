import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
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
  const isRtl = lang === 'ar';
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
        isRtl ? 'يرجى إدخال عنوان السجل.' : 'Please enter a record title.'
      );
      return;
    }
    const safeDoc = sanitizeExternalUrl(documentUrl);
    if (documentUrl.trim() && !safeDoc) {
      setFormError(
        isRtl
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
      className="scroll-mt-24 border-t border-[#2E2E2E] pt-16 pb-16 sm:pt-20 sm:pb-20"
    >
      {/* Layered Sawad section header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#2E2E2E] pb-8 sm:flex-row sm:items-end">
        <div className="min-w-0 max-w-2xl">
          <div className="relative overflow-hidden py-1">
            <span
              aria-hidden="true"
              className={`sawad-display pointer-events-none block select-none font-extrabold leading-[0.9] text-[#383838] ${
                isRtl
                  ? 'text-[clamp(2.2rem,5vw,3.8rem)]'
                  : 'text-[clamp(2.4rem,5.4vw,4.2rem)] uppercase tracking-[-0.03em]'
              }`}
            >
              {isRtl ? 'الإنجازات' : 'ACHIEVEMENTS'}
            </span>
            <h2
              id="achievements-heading"
              className={`sawad-display relative z-10 text-balance font-bold leading-[1.05] text-[#F5F5F5] ${
                isRtl
                  ? '-mt-5 text-[clamp(1.7rem,3.4vw,2.4rem)]'
                  : '-mt-6 text-[clamp(1.8rem,3.6vw,2.65rem)] uppercase tracking-[-0.02em] sm:-mt-8'
              }`}
            >
              {isRtl ? 'أبرز المحطات المهنية' : 'Verified Record'}
            </h2>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#8A8A8A] sm:text-[15px]">
            {isRtl
              ? 'يعرض هذا القسم المحطات الموثّقة فقط. الخانات الموسومة كقالب قابلة للتعديل أو الإزالة لإضافة شهاداتك ومشاركاتك الحقيقية.'
              : 'Only verified facts currently in this portfolio are displayed here. Editable placeholder slots are ready for your real certificates, workshops, and documented highlights.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAdding((v) => !v)}
          data-testid="add-achievement-btn"
          className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 self-start whitespace-nowrap rounded-lg border px-4 text-xs font-semibold transition-colors sm:self-auto ${
            adding
              ? 'border-[#FF8340] bg-[#FF8340]/12 text-[#FF8340]'
              : 'border-[#2E2E2E] bg-[#1F1F1F] text-[#F5F5F5] hover:border-[#FF8340] hover:text-[#FF8340]'
          }`}
        >
          {adding ? (
            <>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isRtl ? 'إلغاء' : 'Cancel'}</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isRtl ? 'إضافة سجل موثّق' : 'Add Record'}</span>
            </>
          )}
        </button>
      </div>

      {/* Inline Add Achievement Form */}
      {adding && (
        <form
          onSubmit={handleSubmit}
          className="animate-overlay-rise mt-8 rounded-xl border border-[#2E2E2E] bg-[#1F1F1F] p-5 sm:p-6"
        >
          <h3 className="sawad-display text-lg font-semibold text-[#F5F5F5]">
            {isRtl
              ? 'إضافة شهادة أو محطة جديدة'
              : 'Add Verified Achievement or Certificate'}
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-xs font-medium text-[#8A8A8A]">
              {isRtl ? 'العنوان *' : 'Title *'}
              <input
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder={
                  isRtl ? 'مثال: شهادة ورشة تصميم دروس تفاعلية' : 'e.g. Workshop completion title'
                }
                className="rounded-lg border border-[#2E2E2E] bg-[#171717] px-3 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#5C5C5C] focus:border-[#FF8340] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium text-[#8A8A8A]">
              {isRtl ? 'الفئة' : 'Category'}
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as AchievementCategoryId)}
                className="rounded-lg border border-[#2E2E2E] bg-[#171717] px-3 py-2.5 text-sm text-[#F5F5F5] focus:border-[#FF8340] focus:outline-none"
              >
                <option value="certificate">{CATEGORY_LABELS.certificate[lang]}</option>
                <option value="milestone">{CATEGORY_LABELS.milestone[lang]}</option>
                <option value="participation">{CATEGORY_LABELS.participation[lang]}</option>
                <option value="project-highlight">{CATEGORY_LABELS['project-highlight'][lang]}</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium text-[#8A8A8A]">
              {isRtl ? 'الجهة / المؤسسة' : 'Institution / Issuer'}
              <input
                type="text"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                className="rounded-lg border border-[#2E2E2E] bg-[#171717] px-3 py-2.5 text-sm text-[#F5F5F5] focus:border-[#FF8340] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium text-[#8A8A8A]">
              {isRtl ? 'السنة / التاريخ' : 'Year / Date'}
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2026"
                className="rounded-lg border border-[#2E2E2E] bg-[#171717] px-3 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#5C5C5C] focus:border-[#FF8340] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium text-[#8A8A8A] sm:col-span-2">
              {isRtl ? 'وصف موجز' : 'Brief summary'}
              <textarea
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="rounded-lg border border-[#2E2E2E] bg-[#171717] px-3 py-2.5 text-sm text-[#F5F5F5] focus:border-[#FF8340] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium text-[#8A8A8A] sm:col-span-2">
              {isRtl
                ? 'رابط الوثيقة أو الشهادة (اختياري)'
                : 'Document or certificate URL (optional)'}
              <input
                type="url"
                value={documentUrl}
                onChange={(e) => setDocumentUrl(e.target.value)}
                placeholder="https://"
                className="ltr-inline rounded-lg border border-[#2E2E2E] bg-[#171717] px-3 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#5C5C5C] focus:border-[#FF8340] focus:outline-none"
              />
            </label>
          </div>

          {formError && (
            <p className="mt-3 text-xs font-medium text-[#FF8340]">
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
              className="cursor-pointer rounded-lg border border-[#2E2E2E] px-4 py-2 text-xs font-semibold text-[#8A8A8A] transition-colors hover:border-[#3D3D3D] hover:text-[#F5F5F5]"
            >
              {isRtl ? 'إلغاء' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-[#FF8340] px-5 py-2 text-xs font-bold text-[#171717] transition-colors hover:bg-[#FF985E]"
            >
              {isRtl ? 'حفظ السجل محليًا' : 'Save Record'}
            </button>
          </div>
        </form>
      )}

      {/* Interactive Category Tabs */}
      <div
        role="tablist"
        aria-label={isRtl ? 'تصنيف الإنجازات' : 'Achievement categories'}
        className="mt-8 flex flex-wrap items-center gap-2"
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
                className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#FF8340] text-[#171717]'
                    : 'border border-[#2E2E2E] bg-[#1F1F1F] text-[#8A8A8A] hover:border-[#FF8340]/60 hover:text-[#F5F5F5]'
                }`}
              >
                {CATEGORY_LABELS[cat][lang]}
              </button>
            );
          }
        )}
      </div>

      {/* Featured Highlight Card */}
      {filter === 'all' && featured && (
        <article className="mt-8 grid grid-cols-1 overflow-hidden rounded-xl border border-[#2E2E2E] bg-[#1F1F1F] md:grid-cols-[1.25fr_0.85fr]">
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A8A8A]">
              <span className="font-semibold text-[#FF8340]">
                {CATEGORY_LABELS[featured.category][lang]}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{featured.year}</span>
              {featured.status === 'placeholder' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isRtl ? 'قالب قابل للتعديل' : 'Editable placeholder'}
                  </span>
                </>
              )}
            </div>

            <h3 className="sawad-display mt-3 text-xl font-bold text-[#F5F5F5] sm:text-2xl">
              {pickText(featured.title, lang)}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#8A8A8A]">
              {pickText(featured.organization, lang)}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#B5B5B5]">
              {pickText(featured.summary, lang)}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() =>
                  setExpandedId((prev) => (prev === featured.id ? null : featured.id))
                }
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#F5F5F5] transition-colors hover:text-[#FF8340]"
              >
                <span>
                  {expandedId === featured.id
                    ? isRtl
                      ? 'إخفاء التفاصيل'
                      : 'Hide details'
                    : isRtl
                      ? 'عرض التفاصيل'
                      : 'View details'}
                </span>
                {expandedId === featured.id ? (
                  <ChevronUp className="h-3.5 w-3.5 text-[#FF8340]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5 text-[#FF8340]" aria-hidden="true" />
                )}
              </button>
              {featured.documentUrl && (
                <a
                  href={featured.documentUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8340] transition-colors hover:text-[#FF985E]"
                >
                  <span>{isRtl ? 'معاينة الوثيقة' : 'Open document'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            {expandedId === featured.id && (
              <p className="mt-4 border-t border-[#2E2E2E] pt-4 text-xs leading-relaxed text-[#8A8A8A] sm:text-[13px]">
                {pickText(featured.details, lang)}
              </p>
            )}
          </div>

          {/* Minimal architectural compass plate in charcoal + warm orange */}
          <div className="flex items-center justify-center border-t border-[#2E2E2E] bg-[#161616] p-8 md:border-t-0 md:border-s">
            <svg viewBox="0 0 260 200" className="w-full max-w-[230px]" aria-hidden="true">
              <circle
                cx="130"
                cy="96"
                r="72"
                fill="none"
                stroke="#383838"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <circle
                cx="130"
                cy="96"
                r="48"
                fill="none"
                stroke="#FF8340"
                strokeOpacity="0.55"
                strokeWidth="1.3"
              />
              <line x1="58" y1="96" x2="202" y2="96" stroke="#383838" strokeWidth="1" />
              <line x1="130" y1="24" x2="130" y2="168" stroke="#383838" strokeWidth="1" />
              <path d="M130 46 L138 96 L130 146 L122 96 Z" fill="#FF8340" />
              <circle cx="130" cy="96" r="5" fill="#161616" stroke="#F5F5F5" strokeWidth="1.5" />
              <text
                x="130"
                y="186"
                textAnchor="middle"
                fontSize="10.5"
                fill="#8A8A8A"
                letterSpacing="2.2"
                fontFamily="Outfit, sans-serif"
                fontWeight="600"
              >
                STEM · MATH · EDTECH
              </text>
            </svg>
          </div>
        </article>
      )}

      {/* Stacked dark editorial record rows */}
      <ol className="mt-8 space-y-3">
        {visibleList.length === 0 ? (
          <li className="rounded-xl border border-[#2E2E2E] bg-[#1F1F1F] px-6 py-10 text-center text-sm text-[#8A8A8A]">
            {isRtl
              ? 'لا توجد سجلات ضمن هذه الفئة بعد. يمكنك إضافة سجل جديد بالأعلى.'
              : 'No records in this category yet. Use Add Record above to document one.'}
          </li>
        ) : (
          visibleList.map((item) => {
            const isOpen = expandedId === item.id;
            return (
              <li
                key={item.id}
                className="rounded-xl border border-[#2E2E2E] bg-[#1F1F1F] p-5 transition-colors duration-200 hover:border-[#FF8340]/50 hover:bg-[#242424]"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A8A8A]">
                      <span className="font-semibold tabular-nums text-[#F5F5F5]">
                        {item.year}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{CATEGORY_LABELS[item.category][lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pickText(item.organization, lang)}</span>
                      {item.status === 'placeholder' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#FF8340]">
                            {isRtl ? 'قابل للتعديل' : 'Editable slot'}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="sawad-display mt-2 text-base font-bold text-[#F5F5F5] sm:text-lg">
                      {pickText(item.title, lang)}
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#8A8A8A]">
                      {pickText(item.summary, lang)}
                    </p>

                    {isOpen && (
                      <div className="mt-4 max-w-2xl border-t border-[#2E2E2E] pt-3.5 text-xs leading-relaxed text-[#B5B5B5] sm:text-[13px]">
                        <p>{pickText(item.details, lang)}</p>
                        {item.documentUrl && (
                          <a
                            href={item.documentUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-[#FF8340] hover:text-[#FF985E]"
                          >
                            <span>
                              {isRtl ? 'فتح الوثيقة المرفقة' : 'Open linked document'}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId((prev) => (prev === item.id ? null : item.id))
                      }
                      aria-expanded={isOpen}
                      className="inline-flex h-9 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-[#2E2E2E] bg-[#171717] px-3 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#FF8340] hover:text-[#FF8340]"
                    >
                      <span>
                        {isOpen
                          ? isRtl
                            ? 'أقل'
                            : 'Less'
                          : isRtl
                            ? 'التفاصيل'
                            : 'Details'}
                      </span>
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
                        isRtl
                          ? `حذف ${pickText(item.title, lang)}`
                          : `Remove ${pickText(item.title, lang)}`
                      }
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#2E2E2E] bg-[#171717] text-[#8A8A8A] transition-colors hover:border-[#FF8340] hover:text-[#FF8340]"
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
    </section>
  );
}
