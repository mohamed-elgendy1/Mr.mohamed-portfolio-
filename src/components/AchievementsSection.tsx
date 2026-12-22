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

const CATEGORY_COLORS: Record<
  AchievementCategoryId | 'all',
  {
    activeClass: string;
    labelClass: string;
    borderHover: string;
    accentHex: string;
  }
> = {
  all: {
    activeClass: 'bg-[#E25420] text-white',
    labelClass: 'text-[#C2410C] dark:text-[#F46C38]',
    borderHover: 'hover:border-[#E25420]/60 dark:hover:border-[#F46C38]/60',
    accentHex: '#F46C38',
  },
  milestone: {
    activeClass: 'bg-[#C5FF41] text-[#121212]',
    labelClass: 'text-[#4D7C0F] dark:text-[#C5FF41]',
    borderHover: 'hover:border-[#65A30D]/60 dark:hover:border-[#C5FF41]/60',
    accentHex: '#C5FF41',
  },
  certificate: {
    activeClass: 'bg-[#E25420] text-white',
    labelClass: 'text-[#C2410C] dark:text-[#F46C38]',
    borderHover: 'hover:border-[#E25420]/60 dark:hover:border-[#F46C38]/60',
    accentHex: '#F46C38',
  },
  participation: {
    activeClass: 'bg-[#2563EB] text-white',
    labelClass: 'text-[#1D4ED8] dark:text-[#60A5FA]',
    borderHover: 'hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60',
    accentHex: '#3B82F6',
  },
  'project-highlight': {
    activeClass: 'bg-[#7C3AED] text-white',
    labelClass: 'text-[#6D28D9] dark:text-[#A78BFA]',
    borderHover: 'hover:border-[#7C3AED]/60 dark:hover:border-[#A78BFA]/60',
    accentHex: '#A78BFA',
  },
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
      className="scroll-mt-24 border-t border-[#E1DED7] pt-16 pb-16 sm:pt-20 sm:pb-20 dark:border-[#2C2C2C]"
    >
      {/* Bold editorial section header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#E1DED7] pb-8 sm:flex-row sm:items-end dark:border-[#2C2C2C]">
        <div className="min-w-0 max-w-2xl">
          <div className="py-1">
            <h2
              id="achievements-heading"
              className={`sawad-display text-balance font-extrabold leading-[1.02] text-[#121212] dark:text-[#F5F5F5] ${
                isRtl
                  ? 'text-[clamp(1.85rem,4vw,2.75rem)]'
                  : 'text-[clamp(2rem,4.4vw,3.1rem)] uppercase tracking-[-0.03em]'
              }`}
            >
              {isRtl ? 'أبرز المحطات المهنية' : 'Verified Record'}
            </h2>
            <p
              aria-hidden="true"
              className={`sawad-display mt-1 font-extrabold leading-[0.95] text-[#C5C2BA] dark:text-[#4A4A4A] ${
                isRtl
                  ? 'text-[clamp(1.4rem,3vw,2rem)]'
                  : 'text-[clamp(1.5rem,3.4vw,2.35rem)] uppercase tracking-[-0.03em]'
              }`}
            >
              {isRtl ? 'الإنجازات والشهادات' : 'Achievements'}
            </p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#555555] sm:text-[15px] dark:text-[#9A9A9A]">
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
              ? 'border-[#E25420] bg-[#E25420]/10 text-[#E25420] dark:border-[#FF8340] dark:bg-[#FF8340]/12 dark:text-[#FF8340]'
              : 'border-[#E1DED7] bg-white text-[#121212] hover:border-[#E25420] hover:text-[#E25420] dark:border-[#2C2C2C] dark:bg-[#1B1B1B] dark:text-[#F5F5F5] dark:hover:border-[#FF8340] dark:hover:text-[#FF8340]'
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
          className="animate-overlay-rise mt-8 rounded-2xl border border-[#E1DED7] bg-white p-5 sm:p-6 dark:border-[#2C2C2C] dark:bg-[#1B1B1B]"
        >
          <h3 className="sawad-display text-lg font-semibold text-[#121212] dark:text-[#F5F5F5]">
            {isRtl
              ? 'إضافة شهادة أو محطة جديدة'
              : 'Add Verified Achievement or Certificate'}
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-xs font-medium text-[#555555] dark:text-[#9A9A9A]">
              {isRtl ? 'العنوان *' : 'Title *'}
              <input
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder={
                  isRtl ? 'مثال: شهادة ورشة تصميم دروس تفاعلية' : 'e.g. Workshop completion title'
                }
                className="rounded-lg border border-[#E1DED7] bg-[#F5F4EF] px-3 py-2.5 text-sm text-[#121212] placeholder:text-[#8A8A8A] focus:border-[#E25420] focus:outline-none dark:border-[#2C2C2C] dark:bg-[#121212] dark:text-[#F5F5F5] dark:placeholder:text-[#5C5C5C] dark:focus:border-[#FF8340]"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium text-[#555555] dark:text-[#9A9A9A]">
              {isRtl ? 'الفئة' : 'Category'}
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as AchievementCategoryId)}
                className="rounded-lg border border-[#E1DED7] bg-[#F5F4EF] px-3 py-2.5 text-sm text-[#121212] focus:border-[#E25420] focus:outline-none dark:border-[#2C2C2C] dark:bg-[#121212] dark:text-[#F5F5F5] dark:focus:border-[#FF8340]"
              >
                <option value="certificate">{CATEGORY_LABELS.certificate[lang]}</option>
                <option value="milestone">{CATEGORY_LABELS.milestone[lang]}</option>
                <option value="participation">{CATEGORY_LABELS.participation[lang]}</option>
                <option value="project-highlight">{CATEGORY_LABELS['project-highlight'][lang]}</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium text-[#555555] dark:text-[#9A9A9A]">
              {isRtl ? 'الجهة / المؤسسة' : 'Institution / Issuer'}
              <input
                type="text"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                className="rounded-lg border border-[#E1DED7] bg-[#F5F4EF] px-3 py-2.5 text-sm text-[#121212] focus:border-[#E25420] focus:outline-none dark:border-[#2C2C2C] dark:bg-[#121212] dark:text-[#F5F5F5] dark:focus:border-[#FF8340]"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium text-[#555555] dark:text-[#9A9A9A]">
              {isRtl ? 'السنة / التاريخ' : 'Year / Date'}
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2026"
                className="rounded-lg border border-[#E1DED7] bg-[#F5F4EF] px-3 py-2.5 text-sm text-[#121212] placeholder:text-[#8A8A8A] focus:border-[#E25420] focus:outline-none dark:border-[#2C2C2C] dark:bg-[#121212] dark:text-[#F5F5F5] dark:placeholder:text-[#5C5C5C] dark:focus:border-[#FF8340]"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium text-[#555555] sm:col-span-2 dark:text-[#9A9A9A]">
              {isRtl ? 'وصف موجز' : 'Brief summary'}
              <textarea
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="rounded-lg border border-[#E1DED7] bg-[#F5F4EF] px-3 py-2.5 text-sm text-[#121212] focus:border-[#E25420] focus:outline-none dark:border-[#2C2C2C] dark:bg-[#121212] dark:text-[#F5F5F5] dark:focus:border-[#FF8340]"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium text-[#555555] sm:col-span-2 dark:text-[#9A9A9A]">
              {isRtl
                ? 'رابط الوثيقة أو الشهادة (اختياري)'
                : 'Document or certificate URL (optional)'}
              <input
                type="url"
                value={documentUrl}
                onChange={(e) => setDocumentUrl(e.target.value)}
                placeholder="https://"
                className="ltr-inline rounded-lg border border-[#E1DED7] bg-[#F5F4EF] px-3 py-2.5 text-sm text-[#121212] placeholder:text-[#8A8A8A] focus:border-[#E25420] focus:outline-none dark:border-[#2C2C2C] dark:bg-[#121212] dark:text-[#F5F5F5] dark:placeholder:text-[#5C5C5C] dark:focus:border-[#FF8340]"
              />
            </label>
          </div>

          {formError && (
            <p className="mt-3 text-xs font-medium text-[#E25420] dark:text-[#FF8340]">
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
              className="cursor-pointer rounded-lg border border-[#E1DED7] px-4 py-2 text-xs font-semibold text-[#555555] transition-colors hover:border-[#121212] hover:text-[#121212] dark:border-[#2C2C2C] dark:text-[#9A9A9A] dark:hover:border-[#3D3D3D] dark:hover:text-[#F5F5F5]"
            >
              {isRtl ? 'إلغاء' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-[#E25420] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#F46C38]"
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
            const palette = CATEGORY_COLORS[cat];
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`cursor-pointer whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                  active
                    ? palette.activeClass
                    : `border border-[#E1DED7] bg-white text-[#555555] hover:text-[#121212] dark:border-[#2C2C2C] dark:bg-[#1B1B1B] dark:text-[#9A9A9A] dark:hover:text-[#F5F5F5] ${palette.borderHover}`
                }`}
              >
                {CATEGORY_LABELS[cat][lang]}
              </button>
            );
          }
        )}
      </div>

      {/* Featured Highlight Card — Electric Lime sticky-note accent */}
      {filter === 'all' && featured && (
        <article className="sticky-note-card sticky-note-green mt-8 grid grid-cols-1 md:grid-cols-[1.25fr_0.85fr]">
          <svg
            aria-hidden="true"
            viewBox="0 0 600 320"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
            preserveAspectRatio="none"
          >
            <path
              d="M-20 260 L120 80 L230 220 L380 40 L520 240 L630 60"
              fill="none"
              stroke="#121212"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="relative z-10 flex flex-col justify-center p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#121212]/75">
              <span>{CATEGORY_LABELS[featured.category][lang]}</span>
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

            <h3 className="sawad-display mt-3 text-xl font-extrabold text-[#121212] sm:text-2xl">
              {pickText(featured.title, lang)}
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#121212]/75">
              {pickText(featured.organization, lang)}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#121212]/85">
              {pickText(featured.summary, lang)}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() =>
                  setExpandedId((prev) => (prev === featured.id ? null : featured.id))
                }
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#121212]/30 bg-[#121212] px-4 py-2 text-xs font-bold text-[#C5FF41] transition-colors hover:bg-[#1E1E1E]"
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
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#121212] underline underline-offset-4 hover:opacity-75"
                >
                  <span>{isRtl ? 'معاينة الوثيقة' : 'Open document'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            {expandedId === featured.id && (
              <p className="mt-4 border-t border-[#121212]/20 pt-4 text-xs leading-relaxed text-[#121212]/85 sm:text-[13px]">
                {pickText(featured.details, lang)}
              </p>
            )}
          </div>

          {/* Minimal architectural compass plate harmonized on lime card */}
          <div className="relative z-10 flex items-center justify-center border-t border-[#121212]/15 bg-[#121212]/[0.06] p-8 md:border-t-0 md:border-s">
            <svg viewBox="0 0 260 200" className="w-full max-w-[220px]" aria-hidden="true">
              <circle
                cx="130"
                cy="96"
                r="72"
                fill="none"
                stroke="#121212"
                strokeOpacity="0.3"
                strokeWidth="1.4"
                strokeDasharray="5 5"
              />
              <circle
                cx="130"
                cy="96"
                r="48"
                fill="none"
                stroke="#121212"
                strokeOpacity="0.6"
                strokeWidth="1.6"
              />
              <line x1="58" y1="96" x2="202" y2="96" stroke="#121212" strokeOpacity="0.25" strokeWidth="1.2" />
              <line x1="130" y1="24" x2="130" y2="168" stroke="#121212" strokeOpacity="0.25" strokeWidth="1.2" />
              <path d="M130 46 L138 96 L130 146 L122 96 Z" fill="#121212" />
              <circle cx="130" cy="96" r="5" fill="#C5FF41" stroke="#121212" strokeWidth="1.6" />
              <text
                x="130"
                y="186"
                textAnchor="middle"
                fontSize="10.5"
                fill="#121212"
                letterSpacing="2.2"
                fontFamily="Outfit, sans-serif"
                fontWeight="700"
              >
                STEM · MATH · EDTECH
              </text>
            </svg>
          </div>
        </article>
      )}

      {/* Stacked editorial record rows */}
      <ol className="mt-8 space-y-3">
        {visibleList.length === 0 ? (
          <li className="rounded-2xl border border-[#E1DED7] bg-white px-6 py-10 text-center text-sm text-[#555555] dark:border-[#2C2C2C] dark:bg-[#1B1B1B] dark:text-[#9A9A9A]">
            {isRtl
              ? 'لا توجد سجلات ضمن هذه الفئة بعد. يمكنك إضافة سجل جديد بالأعلى.'
              : 'No records in this category yet. Use Add Record above to document one.'}
          </li>
        ) : (
          visibleList.map((item) => {
            const isOpen = expandedId === item.id;
            const palette = CATEGORY_COLORS[item.category];
            return (
              <li
                key={item.id}
                className={`rounded-2xl border border-[#E1DED7] bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-colors duration-200 hover:bg-[#FAF9F6] dark:border-[#2C2C2C] dark:bg-[#1B1B1B] dark:shadow-none dark:hover:bg-[#222222] ${palette.borderHover}`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#666666] dark:text-[#9A9A9A]">
                      <span className="font-bold tabular-nums text-[#121212] dark:text-[#F5F5F5]">
                        {item.year}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className={`font-semibold ${palette.labelClass}`}>
                        {CATEGORY_LABELS[item.category][lang]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{pickText(item.organization, lang)}</span>
                      {item.status === 'placeholder' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>
                            {isRtl ? 'قابل للتعديل' : 'Editable slot'}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="sawad-display mt-2 text-base font-bold text-[#121212] sm:text-lg dark:text-[#F5F5F5]">
                      {pickText(item.title, lang)}
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#555555] dark:text-[#9A9A9A]">
                      {pickText(item.summary, lang)}
                    </p>

                    {isOpen && (
                      <div className="mt-4 max-w-2xl border-t border-[#E1DED7] pt-3.5 text-xs leading-relaxed text-[#3F3F3F] sm:text-[13px] dark:border-[#2C2C2C] dark:text-[#B5B5B5]">
                        <p>{pickText(item.details, lang)}</p>
                        {item.documentUrl && (
                          <a
                            href={item.documentUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-[#E25420] hover:underline dark:text-[#FF8340]"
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
                      className="inline-flex h-9 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-[#E1DED7] bg-[#F5F4EF] px-3 text-xs font-medium text-[#121212] transition-colors hover:border-[#E25420] hover:text-[#E25420] dark:border-[#2C2C2C] dark:bg-[#121212] dark:text-[#F5F5F5] dark:hover:border-[#FF8340] dark:hover:text-[#FF8340]"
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
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E1DED7] bg-[#F5F4EF] text-[#555555] transition-colors hover:border-[#E25420] hover:text-[#E25420] dark:border-[#2C2C2C] dark:bg-[#121212] dark:text-[#8A8A8A] dark:hover:border-[#FF8340] dark:hover:text-[#FF8340]"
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
