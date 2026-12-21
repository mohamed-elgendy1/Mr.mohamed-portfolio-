import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ROOM_BACKDROPS } from './SectionPreviewArt';
import { SCENE_OBJECTS, STUDIO_OBJECT_INDEX } from '../data/sceneObjects';
import { translations } from '../data/translations';
import { pickText } from '../utils/portfolioLogic';
import type { Language, SceneObjectId, SceneObjectMeta } from '../types/portfolio';

interface ObjectOverlayProps {
  object: SceneObjectMeta;
  lang: Language;
  theme: 'light' | 'dark';
  onClose: () => void;
  onExploreMore: (object: SceneObjectMeta) => void;
  onSelectObject?: (id: SceneObjectId) => void;
}

const ORDERED_IDS: SceneObjectId[] = [...SCENE_OBJECTS]
  .sort((a, b) => STUDIO_OBJECT_INDEX[a.id].localeCompare(STUDIO_OBJECT_INDEX[b.id]))
  .map((item) => item.id);

export function ObjectOverlay({
  object,
  lang,
  theme,
  onClose,
  onExploreMore,
  onSelectObject,
}: ObjectOverlayProps) {
  const t = translations[lang];
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isRtl = lang === 'ar';
  const isDark = theme === 'dark';
  const chapterNum = STUDIO_OBJECT_INDEX[object.id];
  const room = ROOM_BACKDROPS[object.id];

  const currentIdx = ORDERED_IDS.indexOf(object.id);
  const prevId = ORDERED_IDS[(currentIdx - 1 + ORDERED_IDS.length) % ORDERED_IDS.length];
  const nextId = ORDERED_IDS[(currentIdx + 1) % ORDERED_IDS.length];

  useEffect(() => {
    closeButtonRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && onSelectObject) {
        onSelectObject(isRtl ? prevId : nextId);
      } else if (e.key === 'ArrowLeft' && onSelectObject) {
        onSelectObject(isRtl ? nextId : prevId);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, onSelectObject, isRtl, prevId, nextId]);

  const enterLabel = lang === 'ar' ? 'ادخل هذا المكان' : 'Enter this room';
  const studioLabel = lang === 'ar' ? 'العودة للأتيليه' : 'Studio';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/78 p-3 sm:p-5 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      role="presentation"
    >
      <div
        key={object.id}
        role="dialog"
        aria-modal="true"
        aria-labelledby="overlay-dialog-title"
        className="animate-room-arrive relative flex max-h-[92vh] w-full max-w-[960px] flex-col overflow-hidden rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] shadow-[0_38px_100px_-24px_rgba(8,16,14,0.58)] dark:shadow-[0_44px_112px_-20px_rgba(0,0,0,0.9)]"
      >
        {/* Top Location Breadcrumb & Room Hopper Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] px-4 py-2.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 text-xs">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="inline-flex shrink-0 items-center gap-1 font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-forest)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)]"
            >
              {isRtl ? (
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{studioLabel}</span>
            </button>
            <span aria-hidden="true" className="text-[var(--color-paper-edge)]">/</span>
            <span className="font-display shrink-0 font-semibold text-[var(--color-amber)] tabular-nums ltr-inline">
              {chapterNum}
            </span>
            <span className="truncate font-medium text-[var(--color-forest)]">
              {pickText(room.placeName, lang)}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {onSelectObject && (
              <>
                <button
                  type="button"
                  onClick={() => onSelectObject(prevId)}
                  aria-label={lang === 'ar' ? 'المكان السابق' : 'Previous room'}
                  className="inline-flex h-8 w-8 items-center justify-center border border-[var(--color-paper-edge)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-amber)] hover:text-[var(--color-forest)]"
                >
                  {isRtl ? (
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectObject(nextId)}
                  aria-label={lang === 'ar' ? 'المكان التالي' : 'Next room'}
                  className="inline-flex h-8 w-8 items-center justify-center border border-[var(--color-paper-edge)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-amber)] hover:text-[var(--color-forest)]"
                >
                  {isRtl ? (
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.overlay.close}
              className="inline-flex h-8 w-8 items-center justify-center border border-[var(--color-paper-edge)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-forest)] hover:text-[var(--color-forest)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Full-Atmosphere Illustrated Room Stage */}
        <div className="overflow-y-auto">
          <div className="cutting-mat-board relative h-[220px] w-full overflow-hidden sm:h-[340px]">
            <img
              src={room.image}
              alt={room.alt}
              referrerPolicy="no-referrer"
              style={{ objectPosition: room.objectPosition ?? '50% 50%' }}
              className={`h-full w-full object-cover transition-all duration-500 ${
                isDark ? 'brightness-[0.86] contrast-[1.05]' : 'brightness-100'
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717]/65 via-transparent to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 start-4 border border-[#FF8340]/40 bg-[#171717]/88 px-3 py-1 text-[11px] font-medium tracking-[0.14em] text-[#F5F5F5] ltr-inline sm:start-6"
            >
              {chapterNum} / 07
            </div>

            {/* Torn-paper cream sketchbook seam rising gently over the illustrated room bottom */}
            <div
              aria-hidden="true"
              className="torn-paper-top pointer-events-none absolute inset-x-0 -bottom-px h-7 bg-[var(--color-surface)]"
            />
          </div>

          {/* Sketchbook arrival note & action panel */}
          <div className="flex flex-col justify-between gap-6 bg-[var(--color-surface)] px-5 pb-6 pt-3 sm:flex-row sm:items-end sm:px-8 sm:pb-7 sm:pt-4">
            <div className="max-w-[58ch]">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="text-[11px] font-semibold tracking-[0.08em] text-[var(--color-amber)]">
                  {pickText(object.overlayNote, lang)}
                </p>
                <span aria-hidden="true" className="text-[var(--color-paper-edge)]">·</span>
                <p className="font-sketch text-lg leading-none text-[var(--color-ink-muted)] highlighter-swipe">
                  {pickText(room.marginNote, lang)}
                </p>
              </div>

              <h2
                id="overlay-dialog-title"
                className="font-display mt-2 text-2xl font-semibold tracking-tight text-[var(--color-forest)] sm:text-[32px] sm:leading-[1.15]"
              >
                {pickText(object.title, lang)}
              </h2>

              <p className="mt-2.5 text-sm leading-[1.7] text-[var(--color-ink-muted)] sm:text-[15px]">
                {pickText(object.shortDescription, lang)}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="border border-[var(--color-paper-edge)] bg-transparent px-4 py-2.5 text-xs font-medium text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-ink)]/40 hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)]"
              >
                {t.overlay.close}
              </button>

              <button
                type="button"
                onClick={() => onExploreMore(object)}
                className="inline-flex items-center gap-2 whitespace-nowrap bg-[var(--color-forest)] px-5 py-2.5 text-xs font-semibold text-[var(--color-paper)] transition-colors hover:bg-[var(--color-forest-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)]"
              >
                <span>{enterLabel}</span>
                {isRtl ? (
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
