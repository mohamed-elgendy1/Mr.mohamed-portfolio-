import { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, FolderKanban, RotateCcw, User, X } from 'lucide-react';
import { SCENE_OBJECTS, STUDIO_OBJECT_INDEX } from '../data/sceneObjects';
import { translations } from '../data/translations';
import { pickText } from '../utils/portfolioLogic';
import type { Language, SceneObjectId, SectionView } from '../types/portfolio';

interface GameMenuModalProps {
  lang: Language;
  discoveredIds: SceneObjectId[];
  onClose: () => void;
  onSelectObject: (id: SceneObjectId) => void;
  onNavigate: (view: SectionView) => void;
  onResetDiscovery: () => void;
}

export function GameMenuModal({
  lang,
  discoveredIds,
  onClose,
  onSelectObject,
  onNavigate,
  onResetDiscovery,
}: GameMenuModalProps) {
  const t = translations[lang];
  const closeRef = useRef<HTMLButtonElement>(null);
  const discoveredSet = new Set(discoveredIds);

  useEffect(() => {
    closeRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c1412]/62 p-4 dark:bg-[#03060a]/82"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="game-menu-title"
        className="animate-overlay-rise relative flex max-h-[88vh] w-full max-w-[580px] flex-col overflow-hidden border border-[var(--color-paper-edge)] bg-[var(--color-surface)] shadow-[0_36px_96px_-24px_rgba(8,16,14,0.48)] dark:shadow-[0_40px_104px_-20px_rgba(0,0,0,0.88)]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-paper-edge)] px-7 py-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-amber)]">
              {discoveredIds.length} / {SCENE_OBJECTS.length} · {t.game.discoveredLabel}
            </p>
            <h2
              id="game-menu-title"
              className="font-display mt-1.5 text-2xl font-semibold text-[var(--color-forest)]"
            >
              {t.game.menuTitle}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.overlay.close}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--color-paper-edge)] bg-transparent text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-forest)] hover:text-[var(--color-forest)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Hairline numbered architectural directory */}
        <div className="overflow-y-auto px-7 py-2">
          <ul className="divide-y divide-[var(--color-paper-edge)]">
            {[...SCENE_OBJECTS]
              .sort((a, b) => STUDIO_OBJECT_INDEX[a.id].localeCompare(STUDIO_OBJECT_INDEX[b.id]))
              .map((obj) => {
                const found = discoveredSet.has(obj.id);
                const num = STUDIO_OBJECT_INDEX[obj.id];
              return (
                <li key={obj.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectObject(obj.id);
                    }}
                    className="group flex w-full items-center justify-between gap-4 py-3.5 text-start transition-colors hover:text-[var(--color-amber)]"
                  >
                    <div className="flex min-w-0 items-baseline gap-4">
                      <span className="font-display text-xs font-semibold text-[var(--color-amber)] tabular-nums ltr-inline">
                        {num}
                      </span>
                      <span className="truncate font-display text-[17px] font-medium text-[var(--color-forest)] transition-colors group-hover:text-[var(--color-amber)]">
                        {pickText(obj.title, lang)}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {found && (
                        <Check
                          className="h-3.5 w-3.5 text-[var(--color-amber)]"
                          aria-label={t.game.discoveredTag}
                        />
                      )}
                      <ArrowUpRight
                        className="h-4 w-4 text-[var(--color-ink-muted)]/60 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-amber)]"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Secondary section links */}
          <div className="mt-4 flex flex-wrap gap-3 border-t border-[var(--color-paper-edge)] py-5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('projects');
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.06em] text-[var(--color-forest)] transition-colors hover:border-[var(--color-amber)]"
            >
              <FolderKanban className="h-3.5 w-3.5 text-[var(--color-amber)]" aria-hidden="true" />
              <span>{t.nav.projects}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('about');
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.06em] text-[var(--color-forest)] transition-colors hover:border-[var(--color-amber)]"
            >
              <User className="h-3.5 w-3.5 text-[var(--color-amber)]" aria-hidden="true" />
              <span>{t.nav.about}</span>
            </button>
          </div>
        </div>

        {/* Minimal footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)]/60 px-7 py-3.5">
          <button
            type="button"
            onClick={onResetDiscovery}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-forest)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.game.resetProgress}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="bg-[var(--color-forest)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-paper)] transition-colors hover:bg-[var(--color-forest-deep)]"
          >
            {t.overlay.close}
          </button>
        </div>
      </div>
    </div>
  );
}
