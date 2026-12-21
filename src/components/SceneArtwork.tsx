import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, LayoutGrid, Sparkles } from 'lucide-react';
import { SCENE_OBJECTS, STUDIO_OBJECT_INDEX } from '../data/sceneObjects';
import { translations } from '../data/translations';
import { pickText } from '../utils/portfolioLogic';
import type { Language, SceneObjectId } from '../types/portfolio';

export const WORLD_DAY_IMAGE = '/src/assets/images/mohamed_atelier_day_1797617649617.jpg';
export const WORLD_NIGHT_IMAGE = '/src/assets/images/mohamed_atelier_night_1797617666071.jpg';

interface SceneArtworkProps {
  lang: Language;
  theme: 'light' | 'dark';
  discoveredIds: SceneObjectId[];
  hintedId: SceneObjectId | null;
  onSelectObject: (id: SceneObjectId) => void;
  onRequestHint: () => void;
  onOpenMenu: () => void;
}

interface HotspotMeta {
  index: string;
  left: string;
  top: string;
  width: string;
  height: string;
  ringCx: string;
  ringCy: string;
  ringSize: string;
  tooltipSide: 'top' | 'bottom';
}

/**
 * Pixel-exact interactive hotspot regions mapped onto the 100% aligned
 * Day and Night travertine-and-walnut architectural atelier scenes.
 */
const HOTSPOTS: Record<SceneObjectId, HotspotMeta> = {
  'presentation-board': {
    index: '01',
    left: '3%',
    top: '22%',
    width: '17%',
    height: '50%',
    ringCx: '11.5%',
    ringCy: '46%',
    ringSize: '14%',
    tooltipSide: 'top',
  },
  laptop: {
    index: '02',
    left: '21%',
    top: '46%',
    width: '28%',
    height: '30%',
    ringCx: '36%',
    ringCy: '56%',
    ringSize: '13%',
    tooltipSide: 'top',
  },
  'math-book': {
    index: '03',
    left: '1%',
    top: '76%',
    width: '42%',
    height: '23%',
    ringCx: '21%',
    ringCy: '87%',
    ringSize: '14%',
    tooltipSide: 'top',
  },
  character: {
    index: '04',
    left: '49%',
    top: '39%',
    width: '23%',
    height: '56%',
    ringCx: '62.5%',
    ringCy: '51%',
    ringSize: '13%',
    tooltipSide: 'top',
  },
  'treehouse-library': {
    index: '05',
    left: '57%',
    top: '3%',
    width: '34%',
    height: '45%',
    ringCx: '74%',
    ringCy: '25%',
    ringSize: '16%',
    tooltipSide: 'bottom',
  },
  documents: {
    index: '06',
    left: '72%',
    top: '48%',
    width: '27%',
    height: '26%',
    ringCx: '85%',
    ringCy: '59%',
    ringSize: '14%',
    tooltipSide: 'top',
  },
  'drawing-tools': {
    index: '07',
    left: '68%',
    top: '72%',
    width: '31%',
    height: '27%',
    ringCx: '86%',
    ringCy: '84%',
    ringSize: '14%',
    tooltipSide: 'top',
  },
};

export function SceneArtwork({
  lang,
  theme,
  discoveredIds,
  hintedId,
  onSelectObject,
  onRequestHint,
  onOpenMenu,
}: SceneArtworkProps) {
  const [hoveredId, setHoveredId] = useState<SceneObjectId | null>(null);
  const [zoomingId, setZoomingId] = useState<SceneObjectId | null>(null);
  const zoomTimerRef = useRef<number | null>(null);
  const scrollFrameRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';
  const t = translations[lang];
  const allFound = discoveredIds.length >= SCENE_OBJECTS.length;
  const progressPct = Math.round((discoveredIds.length / SCENE_OBJECTS.length) * 100);
  const isRtl = lang === 'ar';

  useEffect(() => {
    return () => {
      if (zoomTimerRef.current !== null) {
        window.clearTimeout(zoomTimerRef.current);
      }
    };
  }, []);

  const handlePortalClick = (id: SceneObjectId) => {
    if (zoomingId) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onSelectObject(id);
      return;
    }
    setHoveredId(null);
    setZoomingId(id);
    zoomTimerRef.current = window.setTimeout(() => {
      onSelectObject(id);
      setZoomingId(null);
    }, 240);
  };

  // Center portrait phones cleanly on Mohamed Alaa inside the horizontal atelier
  useEffect(() => {
    const el = scrollFrameRef.current;
    if (!el) return;
    if (el.scrollWidth > el.clientWidth) {
      const targetLeft = 0.61 * el.scrollWidth - el.clientWidth / 2;
      el.scrollLeft = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, targetLeft));
    }
  }, []);

  // Scroll the hinted destination smoothly into view when horizontally pannable
  useEffect(() => {
    if (!hintedId) return;
    const el = scrollFrameRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const cxPercent = parseFloat(HOTSPOTS[hintedId].ringCx) / 100;
    const targetLeft = cxPercent * el.scrollWidth - el.clientWidth / 2;
    el.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [hintedId]);

  const hintedObj = hintedId ? SCENE_OBJECTS.find((o) => o.id === hintedId) ?? null : null;
  const activeZoom = zoomingId ? HOTSPOTS[zoomingId] : null;

  return (
    <div
      className="mx-auto w-full overflow-hidden rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] shadow-[0_28px_72px_-28px_rgba(16,28,22,0.22)] dark:shadow-[0_36px_90px_-24px_rgba(0,0,0,0.82)] sm:max-w-[calc((100svh-182px)*16/9)] sm:rounded-2xl"
      data-testid="storybook-scene"
      data-theme-scene={isDark ? 'night' : 'day'}
    >
      {/* Sage-teal self-healing cutting mat frame around the architectural atelier */}
      <div className="cutting-mat-board p-1.5 sm:p-2.5">
        {/* Horizontal 16:9 architectural atelier canvas */}
        <div
          ref={scrollFrameRef}
          dir="ltr"
          className="w-full overflow-x-auto overflow-y-hidden rounded-md bg-[#121920] shadow-[0_12px_30px_rgba(0,0,0,0.25)] [scrollbar-width:thin] sm:rounded-lg"
        >
          <div
            style={
              activeZoom
                ? {
                    transformOrigin: `${activeZoom.ringCx} ${activeZoom.ringCy}`,
                    transform: 'scale(1.55)',
                    opacity: 0.72,
                  }
                : {
                    transformOrigin: '50% 50%',
                    transform: 'scale(1)',
                    opacity: 1,
                  }
            }
            className="relative aspect-[16/9] w-[760px] max-w-none shrink-0 overflow-hidden bg-[#121920] transition-[transform,opacity] duration-300 ease-out sm:w-full"
          >
          {/* Daylight architectural atelier layer */}
          <img
            src={WORLD_DAY_IMAGE}
            alt={
              lang === 'ar'
                ? 'أتيليه معماري حديث لمحمد علاء يطل على فناء الزيتون ومكتبة الحديقة في ضوء النهار'
                : 'Contemporary sunlit architectural library atelier of Mohamed Alaa overlooking an olive courtyard'
            }
            referrerPolicy="no-referrer"
            className={`absolute inset-0 h-full w-full select-none object-cover transition-opacity duration-500 ${
              isDark ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
          />

          {/* Pixel-aligned twilight/night architectural atelier layer */}
          <img
            src={WORLD_NIGHT_IMAGE}
            alt={
              lang === 'ar'
                ? 'أتيليه محمد علاء المعماري ليلًا مع إضاءة دافئة لمكتبة الحديقة والمسبح العاكس'
                : 'Moonlit evening architectural library atelier of Mohamed Alaa with glowing garden pavilion'
            }
            referrerPolicy="no-referrer"
            className={`absolute inset-0 h-full w-full select-none object-cover transition-opacity duration-500 ${
              isDark ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          />

          {/* Subtle ambient concentric brass radar reticle (appears ONLY when Hint is clicked) */}
          {hintedId && hintedObj && (
            <div
              aria-hidden="true"
              style={{
                left: HOTSPOTS[hintedId].ringCx,
                top: HOTSPOTS[hintedId].ringCy,
                width: HOTSPOTS[hintedId].ringSize,
                aspectRatio: '1 / 1',
              }}
              className="radar-ring pointer-events-none absolute z-10 flex items-center justify-center rounded-full border border-[#f2d699]/90 shadow-[0_0_24px_rgba(216,178,114,0.45)]"
            >
              <span className="h-3/4 w-3/4 rounded-full border border-dashed border-[#f2d699]/65" />
              <span className="absolute h-2 w-2 rounded-full bg-[#f5dfa9] shadow-[0_0_12px_rgba(245,223,169,0.95)]" />
              <span
                dir={isRtl ? 'rtl' : 'ltr'}
                className="absolute bottom-full left-1/2 mb-3 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap border border-[#e2d4b4]/75 bg-[#0f171e]/88 px-3 py-1.5 text-[11px] font-medium tracking-wide text-[#f6efe0] shadow-xl"
              >
                <span className="font-display text-[#d8b272] tabular-nums ltr-inline">
                  {STUDIO_OBJECT_INDEX[hintedId]}
                </span>
                <span className="h-2.5 w-px bg-white/25" />
                <span>{pickText(hintedObj.title, lang)}</span>
              </span>
            </div>
          )}

          {/* World-class precision architectural corner-reticle hotspots (zero boxy full borders) */}
          {SCENE_OBJECTS.map((obj) => {
            const box = HOTSPOTS[obj.id];
            const label = pickText(obj.title, lang);
            const isHovered = hoveredId === obj.id;

            return (
              <button
                key={obj.id}
                type="button"
                onClick={() => handlePortalClick(obj.id)}
                onMouseEnter={() => setHoveredId(obj.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(obj.id)}
                onBlur={() => setHoveredId(null)}
                aria-label={`${lang === 'ar' ? 'فتح' : 'Open'} ${label}`}
                style={{
                  left: box.left,
                  top: box.top,
                  width: box.width,
                  height: box.height,
                }}
                className="reticle-zone absolute z-20 cursor-pointer bg-transparent focus-visible:outline-none"
              >
                {/* Soft ambient inner spotlight sheen */}
                <span
                  aria-hidden="true"
                  className="reticle-sheen pointer-events-none absolute inset-0"
                />

                {/* Four ultra-crisp L-shaped viewfinder corner brackets (no box-shadow so sides stay open) */}
                <span
                  aria-hidden="true"
                  className="reticle-corner reticle-tl pointer-events-none absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-[#f4dfb1]"
                />
                <span
                  aria-hidden="true"
                  className="reticle-corner reticle-tr pointer-events-none absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-[#f4dfb1]"
                />
                <span
                  aria-hidden="true"
                  className="reticle-corner reticle-bl pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#f4dfb1]"
                />
                <span
                  aria-hidden="true"
                  className="reticle-corner reticle-br pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#f4dfb1]"
                />

                {/* Editorial floating callout label with index numeral and crisp arrow */}
                <span
                  dir={isRtl ? 'rtl' : 'ltr'}
                  className={`pointer-events-none absolute left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap border border-white/25 bg-[#0e151b]/90 px-3.5 py-2 text-xs font-medium text-[#f7f4ed] shadow-[0_14px_32px_rgba(0,0,0,0.38)] transition-all duration-200 dark:border-[#d8b272]/45 ${
                    box.tooltipSide === 'bottom'
                      ? isHovered
                        ? 'bottom-0 translate-y-[calc(100%+10px)] opacity-100'
                        : 'bottom-0 translate-y-[calc(100%+4px)] opacity-0'
                      : isHovered
                        ? 'top-0 -translate-y-[calc(100%+10px)] opacity-100'
                        : 'top-0 -translate-y-[calc(100%+4px)] opacity-0'
                  }`}
                >
                  <span className="font-display text-[11px] font-semibold tracking-wider text-[#d8b272] tabular-nums ltr-inline">
                    {box.index}
                  </span>
                  <span className="h-3 w-px bg-white/20" />
                  <span>{label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#d8b272]" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
        </div>
      </div>

      {/* Minimalist architectural Studio Control Strip + sketchbook tagline note */}
      <div className="@container flex flex-row items-center justify-between gap-2.5 border-t border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-3 py-2.5 sm:gap-4 sm:px-5 sm:py-2.5">
        {/* Progress bar + tabular counter + calm objective */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="flex shrink-0 items-center gap-2.5">
            <span className="font-display text-sm font-semibold text-[var(--color-forest)] tabular-nums ltr-inline">
              {discoveredIds.length} / {SCENE_OBJECTS.length}
            </span>
            <div
              aria-hidden="true"
              className="h-[3px] w-14 overflow-hidden bg-[var(--color-paper-warm)] sm:w-20"
            >
              <div
                className="h-full bg-[var(--color-amber)] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <p className="hidden truncate border-s border-[var(--color-paper-edge)] ps-3 text-xs text-[var(--color-ink-muted)] @[580px]:block sm:text-[13px]">
            {allFound ? t.game.objectiveComplete : t.game.objective}
          </p>
        </div>

        {/* Expressive sketchbook margin accent inspired by reference */}
        <p className="font-sketch hidden shrink-0 text-lg leading-none text-[var(--color-forest)] highlighter-swipe lg:block">
          {lang === 'ar' ? 'التقنية تلتقي بالتعليم' : 'Technology meets education.'}
        </p>

        {/* Sleek flat architectural controls */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onRequestHint}
            disabled={allFound}
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-amber)] hover:text-[var(--color-forest)] disabled:cursor-default disabled:opacity-50 sm:px-3.5 sm:py-2"
          >
            <Sparkles
              className={`h-3.5 w-3.5 ${
                hintedId ? 'text-[var(--color-amber)]' : 'text-[var(--color-ink-muted)]'
              }`}
              aria-hidden="true"
            />
            <span>{allFound ? t.game.hintAllFound : t.game.hint}</span>
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap bg-[var(--color-forest)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-paper)] transition-colors hover:bg-[var(--color-forest-deep)] sm:px-4 sm:py-2"
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.game.menu}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
