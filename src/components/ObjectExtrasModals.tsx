import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Edit3,
  FileText,
  FolderOpen,
  Save,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { Language, ResourceTemplate } from '../types/portfolio';

interface ChalkboardModalProps {
  lang: Language;
  onClose: () => void;
  onOpenMathSection: () => void;
}

const CHALK_NOTE_KEY = 'eduverse_chalkboard_note_v1';

export function ChalkboardModal({
  lang,
  onClose,
  onOpenMathSection,
}: ChalkboardModalProps) {
  const [editing, setEditing] = useState(false);
  const [note, setNote] = useState<string>(() => {
    try {
      return (
        window.localStorage.getItem(CHALK_NOTE_KEY) ??
        (lang === 'ar'
          ? 'فكرة الدرس اليوم: كيف تتحرك الدالة التربيعية f(x) = a(x − h)² + k عندما نغيّر h و k؟'
          : 'Lesson idea: How does f(x) = a(x − h)² + k shift when we change h and k?')
      );
    } catch {
      return '';
    }
  });
  const [draft, setDraft] = useState(note);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const [coefA, setCoefA] = useState(0.4);
  const [coefH, setCoefH] = useState(0);
  const [coefK, setCoefK] = useState(-1);

  const handleSave = () => {
    setNote(draft);
    try {
      window.localStorage.setItem(CHALK_NOTE_KEY, draft);
    } catch {
      // Ignore storage errors
    }
    setEditing(false);
  };

  // Build live chalk parabola curve SVG polyline for f(x) = a(x - h)^2 + k
  const svgW = 360;
  const svgH = 156;
  const toSvgX = (x: number) => svgW / 2 + x * 24;
  const toSvgY = (y: number) => svgH / 2 - y * 16;
  const parabolaPoints: string[] = [];
  for (let i = -70; i <= 70; i += 2) {
    const x = i / 10;
    const y = coefA * (x - coefH) * (x - coefH) + coefK;
    const py = toSvgY(y);
    if (py >= -20 && py <= svgH + 20) {
      parabolaPoints.push(`${toSvgX(x).toFixed(1)},${py.toFixed(1)}`);
    }
  }
  const vertexSvgX = toSvgX(coefH);
  const vertexSvgY = toSvgY(coefK);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090e0c]/82 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'ar' ? 'سبورة الهندسة والرياضيات' : 'Mathematics Chalkboard'}
        data-testid="chalkboard-modal"
        className="animate-overlay-rise w-full max-w-2xl overflow-hidden rounded-2xl border-[10px] border-[#6b4d31] bg-[#20352d] text-[#f2efe6] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
          <h2 className="font-display text-xl font-semibold text-[#f7eed9]">
            {lang === 'ar' ? 'سبورة الرياضيات التفاعلية' : 'Interactive Geometry Chalkboard'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/25 hover:bg-white/10"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[82vh] space-y-4 overflow-y-auto p-5 sm:p-6">
          <div className="rounded-xl border border-dashed border-white/25 bg-[#182923] p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <p className="math-notation text-lg text-[#f4df9e]">
                f(x) = {coefA.toFixed(1)}(x {coefH >= 0 ? `− ${coefH}` : `+ ${Math.abs(coefH)}`})²{' '}
                {coefK >= 0 ? `+ ${coefK}` : `− ${Math.abs(coefK)}`}
              </p>
              <span className="font-mono text-[11px] text-[#ced8d1] tabular-nums">
                V({coefH}, {coefK})
              </span>
            </div>

            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full rounded-lg bg-[#14231d]"
              role="img"
              aria-label="Interactive quadratic parabola plot"
            >
              {/* Grid lines */}
              {Array.from({ length: 13 }, (_, i) => (
                <line
                  key={`gx-${i}`}
                  x1={toSvgX(i - 6)}
                  y1={0}
                  x2={toSvgX(i - 6)}
                  y2={svgH}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="0.8"
                />
              ))}
              {Array.from({ length: 7 }, (_, i) => (
                <line
                  key={`gy-${i}`}
                  x1={0}
                  y1={toSvgY(i - 3)}
                  x2={svgW}
                  y2={toSvgY(i - 3)}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="0.8"
                />
              ))}
              {/* Axes */}
              <line x1={0} y1={toSvgY(0)} x2={svgW} y2={toSvgY(0)} stroke="rgba(244,223,158,0.45)" strokeWidth="1.2" />
              <line x1={toSvgX(0)} y1={0} x2={toSvgX(0)} y2={svgH} stroke="rgba(244,223,158,0.45)" strokeWidth="1.2" />
              {/* Axis of symmetry */}
              <line
                x1={vertexSvgX}
                y1={0}
                x2={vertexSvgX}
                y2={svgH}
                stroke="rgba(232,186,93,0.4)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              {/* Parabola curve */}
              {parabolaPoints.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#f4df9e"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  points={parabolaPoints.join(' ')}
                />
              )}
              {/* Vertex point */}
              <circle cx={vertexSvgX} cy={vertexSvgY} r="4" fill="#e8ba5d" stroke="#182923" strokeWidth="1.2" />
            </svg>

            <div className="mt-3 grid grid-cols-3 gap-3 text-[11px] text-[#d5dfd8]">
              <label className="flex flex-col gap-1">
                <span className="font-mono tabular-nums">a = {coefA.toFixed(1)}</span>
                <input
                  type="range"
                  min={-1.2}
                  max={1.2}
                  step={0.1}
                  value={coefA}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setCoefA(Math.abs(v) < 0.05 ? (v >= 0 ? 0.1 : -0.1) : v);
                  }}
                  className="accent-[#e8ba5d]"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-mono tabular-nums">h = {coefH}</span>
                <input
                  type="range"
                  min={-4}
                  max={4}
                  step={1}
                  value={coefH}
                  onChange={(e) => setCoefH(Number(e.target.value))}
                  className="accent-[#e8ba5d]"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-mono tabular-nums">k = {coefK}</span>
                <input
                  type="range"
                  min={-3}
                  max={3}
                  step={1}
                  value={coefK}
                  onChange={(e) => setCoefK(Number(e.target.value))}
                  className="accent-[#e8ba5d]"
                />
              </label>
            </div>
          </div>

          {editing ? (
            <div className="space-y-2.5">
              <textarea
                rows={3}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="w-full rounded-xl border border-white/30 bg-[#14231d] p-3 text-sm text-white focus:outline-none"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="cursor-pointer rounded-lg border border-white/25 px-3 py-1.5 text-xs"
                >
                  {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#e8ba5d] px-3.5 py-1.5 text-xs font-bold text-[#17120a]"
                >
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'حفظ' : 'Save'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5 rounded-xl border border-white/15 bg-black/15 p-3.5">
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#ece8dc]">
                {note}
              </p>
              <button
                type="button"
                onClick={() => {
                  setDraft(note);
                  setEditing(true);
                }}
                className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-lg border border-white/25 px-3 py-1.5 text-xs hover:bg-white/10"
              >
                <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'تعديل الملاحظة' : 'Edit chalk note'}</span>
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-white/15 pt-3.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenMathSection();
              }}
              className="cursor-pointer rounded-xl bg-[#e8ba5d] px-5 py-2.5 text-xs font-bold text-[#17120a] hover:bg-[#f2c872]"
            >
              {lang === 'ar' ? 'فتح المستكشف الكامل للدالة' : 'Open Full Function Study'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface GalleryViewerModalProps {
  lang: Language;
  onClose: () => void;
  onOpenDesignGallery: () => void;
}

const STUDIO_PLATES = [
  {
    src: '/src/assets/images/studio_hub_v2_1797784840395.jpg',
    title: { en: 'Main Studio Lounge', ar: 'الصالة الرئيسية' },
    caption: {
      en: 'Central living hall connecting Math, Design, Library, and Tech through four framed doorways.',
      ar: 'الصالة المركزية المتصلة بأربع غرف عبر أبواب خشبية واضحة.',
    },
  },
  {
    src: '/src/assets/images/studio_design_v2_1797784844320.jpg',
    title: { en: 'Design Gallery Study', ar: 'معرض التصميم' },
    caption: {
      en: 'Storyboard easel, framed watercolor studies, vintage rangefinder camera, and daylight framing.',
      ar: 'لوحة القصص المصورة واللوحات المائية والكاميرا الكلاسيكية.',
    },
  },
  {
    src: '/src/assets/images/studio_math_v2_1797784841872.jpg',
    title: { en: 'Mathematics Drafting Room', ar: 'غرفة رسم الرياضيات' },
    caption: {
      en: 'Slate geometry chalkboard, parabola sketchbook, brass compass, and curated oak drafting desk.',
      ar: 'سبورة الهندسة ودفتر القطع المكافئ والفرجار ومكتب الرسم.',
    },
  },
  {
    src: '/src/assets/images/studio_library_v2_1797784844229.jpg',
    title: { en: 'Double-Height Library', ar: 'المكتبة ذات الطابقين' },
    caption: {
      en: 'Three arched olive-hill windows, towering oak bookshelves, and quiet archive reading desk.',
      ar: 'نوافذ مقوسة مطلة على التلال وأرفف خشبية ومكتب أرشيف هادئ.',
    },
  },
  {
    src: '/src/assets/images/studio_tech_v2_1797784843164.jpg',
    title: { en: 'AI & Technology Studio', ar: 'استوديو الذكاء الاصطناعي والتقنية' },
    caption: {
      en: 'Minimalist walnut study desk with articulated brass lamp, drawing tablet, and calm corkboard.',
      ar: 'مكتب عمل هادئ مع مصباح نحاسي ولوحة رسم ولوحة أفكار.',
    },
  },
];

export function GalleryViewerModal({
  lang,
  onClose,
  onOpenDesignGallery,
}: GalleryViewerModalProps) {
  const isRtl = lang === 'ar';
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight')
        setIndex((i) => (i + (isRtl ? -1 : 1) + STUDIO_PLATES.length) % STUDIO_PLATES.length);
      else if (e.key === 'ArrowLeft')
        setIndex((i) => (i + (isRtl ? 1 : -1) + STUDIO_PLATES.length) % STUDIO_PLATES.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isRtl, onClose]);

  const plate = STUDIO_PLATES[index];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06090c]/88 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'ar' ? 'عارض الصور واللوحات' : 'Image Gallery Viewer'}
        data-testid="gallery-viewer-modal"
        className="animate-overlay-rise flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#111519] text-[#f5efe2] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/12 px-5 py-3.5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e7bd6c]">
              {index + 1} / {STUDIO_PLATES.length}
            </p>
            <h2 className="font-display text-lg font-semibold">{plate.title[lang]}</h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 hover:bg-white/10"
            >
              {zoomed ? (
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 hover:bg-white/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 overflow-auto bg-[#0b0e11] p-3 sm:p-5">
          <img
            src={plate.src}
            alt={plate.title[lang]}
            referrerPolicy="no-referrer"
            className={`mx-auto max-h-[60vh] rounded-lg object-contain transition-transform duration-300 ${
              zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
            }`}
            onClick={() => setZoomed((z) => !z)}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 px-5 py-3.5">
          <p className="text-xs text-[#c7c2b7]">{plate.caption[lang]}</p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setIndex((i) => (i - 1 + STUDIO_PLATES.length) % STUDIO_PLATES.length)
              }
              aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous image'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 hover:bg-white/10"
            >
              {isRtl ? (
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % STUDIO_PLATES.length)}
              aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next image'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 hover:bg-white/10"
            >
              {isRtl ? (
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenDesignGallery();
              }}
              className="cursor-pointer rounded-lg bg-[#e7bd6c] px-4 py-2 text-xs font-bold text-[#17120a]"
            >
              {lang === 'ar' ? 'معرض التصميم' : 'Design Gallery'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface DocumentDrawerModalProps {
  lang: Language;
  resources: ResourceTemplate[];
  onClose: () => void;
  onOpenLibrary: () => void;
}

export function DocumentDrawerModal({
  lang,
  resources,
  onClose,
  onOpenLibrary,
}: DocumentDrawerModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c1412]/80 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'ar' ? 'درج الملفات والوثائق' : 'Document Drawer'}
        data-testid="document-drawer-modal"
        className="animate-overlay-rise w-full max-w-xl overflow-hidden rounded-2xl border-[5px] border-[#6d4f33] bg-[var(--color-surface)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <FolderOpen className="h-5 w-5 text-[var(--color-amber)]" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-[var(--color-forest)]">
              {lang === 'ar' ? 'درج الملفات والأرشيف' : 'Documents & Archive Drawer'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-paper-edge)] text-[var(--color-ink-muted)] hover:text-[var(--color-forest)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[var(--color-paper-edge)] px-6">
          {resources.map((res) => (
            <div key={res.id} className="flex items-start gap-3 py-4">
              <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-amber)]" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[var(--color-forest)]">
                  {res.title[lang]}
                </p>
                <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                  {res.description[lang]}
                </p>
                <p className="mt-1.5 text-[11px] font-medium text-[var(--color-amber)]">
                  {res.format} ·{' '}
                  {res.url
                    ? lang === 'ar'
                      ? 'متاح'
                      : 'Link configured'
                    : lang === 'ar'
                      ? 'قالب قابل للتعديل — الرابط بانتظار الإضافة'
                      : 'Editable template — awaiting file link'}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)]/60 px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-[var(--color-paper-edge)] px-4 py-2 text-xs font-medium text-[var(--color-ink-muted)]"
          >
            {lang === 'ar' ? 'إغلاق' : 'Close'}
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenLibrary();
            }}
            className="cursor-pointer rounded-xl bg-[var(--color-forest)] px-5 py-2 text-xs font-semibold text-[var(--color-paper)]"
          >
            {lang === 'ar' ? 'فتح المكتبة الرقمية' : 'Open Digital Library'}
          </button>
        </div>
      </div>
    </div>
  );
}
