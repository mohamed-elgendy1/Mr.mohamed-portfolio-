import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, FileText, RotateCcw } from 'lucide-react';
import { PROJECT_CATEGORIES, STUDIO_OBJECT_INDEX } from '../data/sceneObjects';
import { translations } from '../data/translations';
import {
  computeQuadraticPoints,
  formatQuadraticEquation,
  pickText,
  sanitizeExternalUrl,
} from '../utils/portfolioLogic';
import { ROOM_BACKDROPS } from './SectionPreviewArt';
import type {
  Language,
  PortfolioProfile,
  ProjectCategoryId,
  ResourceTemplate,
  SceneObjectId,
} from '../types/portfolio';

interface ProfileSectionViewProps {
  lang: Language;
  view:
    | 'mathematics'
    | 'ai-technology'
    | 'design-gallery'
    | 'presentations'
    | 'resources';
  profile: PortfolioProfile;
  resources: ResourceTemplate[];
  onBrowseCategory: (category: ProjectCategoryId | 'all') => void;
}

function QuadraticExplorer({ lang }: { lang: Language }) {
  const t = translations[lang];
  const [a, setA] = useState(0.5);
  const [b, setB] = useState(0);
  const [c, setC] = useState(-1);

  const equation = useMemo(() => formatQuadraticEquation(a, b, c), [a, b, c]);
  const points = useMemo(() => computeQuadraticPoints(a, b, c, 64), [a, b, c]);

  const toSvgX = (x: number) => 200 + x * 32;
  const toSvgY = (y: number) => 130 - y * 20;

  const polyline = points
    .map((pt) => `${toSvgX(pt.x).toFixed(1)},${toSvgY(pt.y).toFixed(1)}`)
    .join(' ');

  const vertexX = Math.abs(a) > 0.001 ? -b / (2 * a) : 0;
  const vertexY = a * vertexX * vertexX + b * vertexX + c;

  return (
    <div className="rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)]/85 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[var(--color-forest)]">
            {t.sections.mathSandboxHeading}
          </h2>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
            {t.sections.mathSandboxDesc}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setA(0.5);
            setB(0);
            setC(-1);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-paper-edge)] px-3 py-1.5 text-xs font-medium text-[var(--color-forest)] hover:bg-[var(--color-paper-warm)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.sections.mathResetCurve}</span>
        </button>
      </div>

      <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="overflow-hidden rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-paper)] p-3">
          <svg
            viewBox="0 0 400 260"
            className="h-auto w-full"
            role="img"
            aria-label={`Coordinate graph showing ${equation}`}
          >
            {/* Subtle botanical coordinate grid */}
            {[-4, -3, -2, -1, 1, 2, 3, 4].map((gx) => (
              <line
                key={`vx-${gx}`}
                x1={toSvgX(gx)}
                y1={10}
                x2={toSvgX(gx)}
                y2={250}
                stroke="#2E2E2E"
                strokeWidth="0.9"
                strokeOpacity="0.9"
              />
            ))}
            {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((gy) => (
              <line
                key={`hz-${gy}`}
                x1={10}
                y1={toSvgY(gy)}
                x2={390}
                y2={toSvgY(gy)}
                stroke="#2E2E2E"
                strokeWidth="0.9"
                strokeOpacity="0.9"
              />
            ))}
            {/* Axes */}
            <line x1={10} y1={130} x2={390} y2={130} stroke="#8A8A8A" strokeWidth="1.5" />
            <line x1={200} y1={10} x2={200} y2={250} stroke="#8A8A8A" strokeWidth="1.5" />
            <text x={380} y={122} fontSize="11" fill="#A8A8A8" fontStyle="italic">
              x
            </text>
            <text x={208} y={20} fontSize="11" fill="#A8A8A8" fontStyle="italic">
              y
            </text>
            {/* Curve */}
            <polyline
              fill="none"
              stroke="#FF8340"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={polyline}
            />
            {/* Vertex highlight */}
            {Math.abs(a) > 0.001 &&
              vertexY >= -6 &&
              vertexY <= 6 &&
              vertexX >= -5.5 &&
              vertexX <= 5.5 && (
                <circle
                  cx={toSvgX(vertexX)}
                  cy={toSvgY(vertexY)}
                  r="5.5"
                  fill="#F5F5F5"
                  stroke="#FF8340"
                  strokeWidth="2.2"
                />
              )}
          </svg>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl bg-[var(--color-paper-warm)] px-4 py-3 text-center">
            <p className="math-notation text-xl font-semibold text-[var(--color-forest)] tabular-nums">
              {equation}
            </p>
            {Math.abs(a) > 0.001 && (
              <p className="mt-1 text-xs text-[var(--color-ink-muted)] ltr-inline tabular-nums">
                Vertex: ({vertexX.toFixed(2)}, {vertexY.toFixed(2)})
              </p>
            )}
          </div>

          <div className="space-y-4">
            <label className="block">
              <div className="flex justify-between text-xs font-medium text-[var(--color-ink)]">
                <span className="math-notation">a</span>
                <span className="ltr-inline tabular-nums">{a.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="-2"
                max="2"
                step="0.1"
                value={a}
                onChange={(e) => setA(Number(e.target.value))}
                className="mt-1.5 w-full accent-[var(--color-forest)]"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-medium text-[var(--color-ink)]">
                <span className="math-notation">b</span>
                <span className="ltr-inline tabular-nums">{b.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="-4"
                max="4"
                step="0.2"
                value={b}
                onChange={(e) => setB(Number(e.target.value))}
                className="mt-1.5 w-full accent-[var(--color-amber)]"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-medium text-[var(--color-ink)]">
                <span className="math-notation">c</span>
                <span className="ltr-inline tabular-nums">{c.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="-4"
                max="4"
                step="0.2"
                value={c}
                onChange={(e) => setC(Number(e.target.value))}
                className="mt-1.5 w-full accent-[var(--color-lavender)]"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProfileSectionView({
  lang,
  view,
  profile,
  resources,
  onBrowseCategory,
}: ProfileSectionViewProps) {
  const t = translations[lang];
  const isRtl = lang === 'ar';

  const configMap: Record<
    ProfileSectionViewProps['view'],
    {
      objectId: SceneObjectId;
      title: string;
      subtitle: string;
      heading: string;
      body: string;
      browseLabel: string;
      targetCategory: ProjectCategoryId | 'all';
      relatedCategories: ProjectCategoryId[];
    }
  > = {
    mathematics: {
      objectId: 'math-book',
      title: t.sections.mathTitle,
      subtitle: t.sections.mathSubtitle,
      heading: t.sections.mathPhilosophyHeading,
      body: pickText(profile.teachingPhilosophy, lang),
      browseLabel: t.sections.mathBrowseProjects,
      targetCategory: 'math-lessons',
      relatedCategories: ['math-lessons', 'stem-diploma', 'google-ai-studio'],
    },
    'ai-technology': {
      objectId: 'laptop',
      title: t.sections.aiTitle,
      subtitle: t.sections.aiSubtitle,
      heading: t.sections.aiApproachHeading,
      body: pickText(profile.aiPhilosophy, lang),
      browseLabel: t.sections.aiBrowseProjects,
      targetCategory: 'google-ai-studio',
      relatedCategories: ['google-ai-studio', 'math-lessons', 'research'],
    },
    'design-gallery': {
      objectId: 'drawing-tools',
      title: t.sections.designTitle,
      subtitle: t.sections.designSubtitle,
      heading: t.sections.designApproachHeading,
      body: pickText(profile.designApproach, lang),
      browseLabel: t.sections.designBrowseProjects,
      targetCategory: 'canva-designs',
      relatedCategories: ['canva-designs', 'presentations', 'stem-diploma'],
    },
    presentations: {
      objectId: 'presentation-board',
      title: t.sections.presentationsTitle,
      subtitle: t.sections.presentationsSubtitle,
      heading: t.sections.presentationsApproachHeading,
      body: pickText(profile.presentationApproach, lang),
      browseLabel: t.sections.presentationsBrowseProjects,
      targetCategory: 'presentations',
      relatedCategories: ['presentations', 'canva-designs', 'research'],
    },
    resources: {
      objectId: 'documents',
      title: t.sections.resourcesTitle,
      subtitle: t.sections.resourcesSubtitle,
      heading: t.sections.resourcesTitle,
      body: t.sections.storageNote,
      browseLabel: t.sections.mathBrowseProjects,
      targetCategory: 'all',
      relatedCategories: ['math-lessons', 'stem-diploma', 'research'],
    },
  };

  const cfg = configMap[view];
  const room = ROOM_BACKDROPS[cfg.objectId];
  const chapterNum = STUDIO_OBJECT_INDEX[cfg.objectId];

  return (
    <main className="mx-auto w-full max-w-[1180px] px-4 py-8 sm:px-8 sm:py-12">
      {/* Illustrated Room Arrival Stage */}
      <section className="overflow-hidden rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] shadow-[0_24px_60px_-28px_rgba(14,26,22,0.2)] dark:shadow-[0_28px_72px_-20px_rgba(0,0,0,0.72)]">
        <div className="cutting-mat-board relative h-[220px] w-full overflow-hidden sm:h-[310px]">
          <img
            src={room.image}
            alt={room.alt}
            referrerPolicy="no-referrer"
            style={{ objectPosition: room.objectPosition ?? '50% 50%' }}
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
            <span className="tabular-nums ltr-inline">{chapterNum} / 07</span>
            <span aria-hidden="true">·</span>
            <span>{pickText(room.placeName, lang)}</span>
          </div>
          <div
            aria-hidden="true"
            className="torn-paper-top pointer-events-none absolute inset-x-0 -bottom-px h-7 bg-[var(--color-surface)]"
          />
        </div>

        <div className="flex flex-col justify-between gap-6 px-6 pb-8 pt-3 sm:px-10 sm:pb-10 sm:pt-4 lg:flex-row lg:items-end">
          <div className="max-w-[64ch]">
            <p className="font-sketch inline-block text-xl leading-none text-[var(--color-forest)] highlighter-swipe">
              {pickText(room.marginNote, lang)}
            </p>
            <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[var(--color-forest)] sm:text-4xl">
              {cfg.title}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              {cfg.subtitle}
            </p>

            <div className="mt-5 border-t border-[var(--color-paper-edge)] pt-4">
              <h2 className="font-display text-base font-semibold text-[var(--color-ink)]">
                {cfg.heading}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {cfg.body}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onBrowseCategory(cfg.targetCategory)}
              className="inline-flex items-center gap-2 whitespace-nowrap bg-[var(--color-forest)] px-5 py-2.5 text-sm font-semibold text-[var(--color-paper)] transition-colors hover:bg-[var(--color-forest-deep)]"
            >
              <span>{cfg.browseLabel}</span>
              {isRtl ? (
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Domain-authentic interactive Mathematics study */}
      {view === 'mathematics' && (
        <div className="mt-12">
          <QuadraticExplorer lang={lang} />
        </div>
      )}

      {/* Resources indexed file directory */}
      {view === 'resources' && (
        <section className="mt-12 border-t border-[var(--color-paper-edge)] pt-8">
          <div className="divide-y divide-[var(--color-paper-edge)] rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)]/80">
            {resources.map((res) => {
              const safe = sanitizeExternalUrl(res.url);
              return (
                <div
                  key={res.id}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="flex items-start gap-3.5">
                    <FileText
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-forest)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-base font-semibold text-[var(--color-forest)]">
                        {pickText(res.title, lang)}
                      </h3>
                      <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
                        {pickText(res.category, lang)}{' '}
                        <span aria-hidden="true">·</span>{' '}
                        <span className="ltr-inline">{res.format}</span>
                      </p>
                      <p className="mt-1.5 max-w-[60ch] text-sm text-[var(--color-ink-muted)]">
                        {pickText(res.description, lang)}
                      </p>
                    </div>
                  </div>

                  {safe ? (
                    <a
                      href={safe}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[var(--color-forest)] px-4 py-2 text-xs font-semibold text-[var(--color-paper)]"
                    >
                      <span>{t.sections.resourcesOpenFile}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="shrink-0 text-xs font-medium text-[var(--color-amber)]">
                      {t.sections.resourcesEmptyLink}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Related Project Shelves */}
      <section className="mt-12 border-t border-[var(--color-paper-edge)] pt-10">
        <h2 className="font-display text-2xl font-semibold text-[var(--color-forest)]">
          {t.sections.relatedCategoryHeading}
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {cfg.relatedCategories.map((catId) => {
            const cat = PROJECT_CATEGORIES.find((c) => c.id === catId)!;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onBrowseCategory(cat.id)}
                className="group flex flex-col items-start rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)]/80 p-5 text-start transition-colors hover:border-[var(--color-forest)]/45"
              >
                <span
                  className="text-xs font-semibold ltr-inline"
                  style={{ color: cat.accentColor }}
                >
                  {cat.shortLabel}
                </span>
                <h3 className="font-display mt-2 text-lg font-semibold text-[var(--color-forest)] group-hover:text-[var(--color-amber)]">
                  {pickText(cat.label, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {pickText(cat.description, lang)}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
