import { useEffect, useRef, useState } from 'react';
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
import { playCameraShutterSound } from '../utils/studioAudio';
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/84 p-4"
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
        className="animate-overlay-rise w-full max-w-2xl overflow-hidden rounded-2xl border-[8px] border-[#3a2c20] bg-[#1F2422] text-[#F5F5F5] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/12 px-6 py-4">
          <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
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
              <circle cx={vertexSvgX} cy={vertexSvgY} r="4" fill="#FF8340" stroke="#171717" strokeWidth="1.2" />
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
                  className="accent-[#FF8340]"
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
                  className="accent-[#FF8340]"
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
                  className="accent-[#FF8340]"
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
                className="w-full rounded-xl border border-white/25 bg-[#171717] p-3 text-sm text-[#F5F5F5] focus:border-[#FF8340] focus:outline-none"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="cursor-pointer rounded-lg border border-white/20 px-3 py-1.5 text-xs text-[#F5F5F5]"
                >
                  {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#FF8340] px-3.5 py-1.5 text-xs font-bold text-[#171717] hover:bg-[#ff945b]"
                >
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'حفظ' : 'Save'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5 rounded-xl border border-white/12 bg-black/20 p-3.5">
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#ece8dc]">
                {note}
              </p>
              <button
                type="button"
                onClick={() => {
                  setDraft(note);
                  setEditing(true);
                }}
                className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs hover:bg-white/10"
              >
                <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'تعديل الملاحظة' : 'Edit chalk note'}</span>
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-white/12 pt-3.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenMathSection();
              }}
              className="cursor-pointer rounded-xl bg-[#FF8340] px-5 py-2.5 text-xs font-bold text-[#171717] hover:bg-[#ff945b]"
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
  soundMuted?: boolean;
  onClose: () => void;
  onOpenDesignGallery: () => void;
}

const STUDIO_PLATES = [
  {
    src: '/src/assets/images/hub_day_seated_v17_1797935261228.jpg',
    title: { en: 'Main Lounge', ar: 'الصالة الرئيسية' },
    caption: {
      en: 'Egyptian plaster tray ceiling with raised pendant lamp, twin side casement windows, Mohamed Alaa semi-reclined clear of all wall frames, single folded prayer rug on the right sofa edge, coffee-table smartphone, folded broadsheet newspaper, half-empty tea glass, empty dessert plate with crumbs, Surah Al-Qasas 28:16 painting, birds-head murmuration print, winged shadow painting, and brass wall clock.',
      ar: 'سقف جبس متدرج مع مصباح معلق مرتفع، نوافذ جانبية متقابلة، أ. محمد علاء مستلقي باسترخاء بعيداً عن اللوحات والساعة، سجادة صلاة مطوية واحدة على طرف الكنبة الأيمن، هاتف وجريدة ورقية مطوية على الطاولة مع كوب شاي لنصفه وطبق حلوى فارغ، لوحة سورة القصص ٢٨:١٦، لوحة ظل الطيور، لوحة الأجنحة، وساعة حائط نحاسية.',
    },
  },
  {
    src: '/src/assets/images/studio_design_v3_1797845380460.jpg',
    title: { en: 'Design Gallery · Daylight', ar: 'معرض التصميم · نهاراً' },
    caption: {
      en: 'Storyboard easel, framed watercolor studies, vintage rangefinder camera, and daylight framing.',
      ar: 'لوحة القصص المصورة واللوحات المائية والكاميرا الكلاسيكية.',
    },
  },
  {
    src: '/src/assets/images/design_night_aligned_1797881550664.jpg',
    title: { en: 'Design Gallery · Night', ar: 'معرض التصميم · ليلاً' },
    caption: {
      en: 'Twilight gallery illuminated by warm directional track lamps over the framed studies.',
      ar: 'إضاءة معرض مسائية دافئة موجهة على اللوحات المائية.',
    },
  },
  {
    src: '/src/assets/images/studio_math_v4_1797886789082.jpg',
    title: { en: 'Mathematics Drafting Room', ar: 'غرفة رسم الرياضيات' },
    caption: {
      en: 'Slate geometry chalkboard, parabola sketchbook, brass compass, live bicycle flip calendar, and oak drafting desk.',
      ar: 'سبورة الهندسة ودفتر القطع المكافئ والفرجار والتقويم النحاسي ومكتب الرسم.',
    },
  },
  {
    src: '/src/assets/images/studio_library_v3_1797845378697.jpg',
    title: { en: 'Double-Height Library', ar: 'المكتبة ذات الطابقين' },
    caption: {
      en: 'Three arched olive-hill windows, towering oak bookshelves, and quiet archive reading desk.',
      ar: 'نوافذ مقوسة مطلة على التلال وأرفف خشبية ومكتب أرشيف هادئ.',
    },
  },
  {
    src: '/src/assets/images/studio_tech_v4_1797886790979.jpg',
    title: { en: 'AI & Technology Studio · Daylight', ar: 'استوديو الذكاء الاصطناعي والتقنية · نهاراً' },
    caption: {
      en: 'Minimalist walnut study desk with articulated brass lamp, live bicycle flip calendar, drawing tablet, and calm corkboard.',
      ar: 'مكتب عمل هادئ مع مصباح نحاسي والتقويم المكتبي المباشر ولوحة رسم ولوحة أفكار.',
    },
  },
  {
    src: '/src/assets/images/tech_night_aligned_v4_1797935258144.jpg',
    title: { en: 'AI & Technology Studio · Night', ar: 'استوديو الذكاء الاصطناعي والتقنية · ليلاً' },
    caption: {
      en: 'Deep moonlit indigo night outside the casement windows, dim lounge doorway, cool twilight desk shadows, and optional warm brass lamp.',
      ar: 'ليلة هادئة مقمرة خارج النوافذ مع ظلال مسائية باردة وإضاءة خافتة في الصالة ومصباح مكتب نحاسي.',
    },
  },
];

export function GalleryViewerModal({
  lang,
  soundMuted = false,
  onClose,
  onOpenDesignGallery,
}: GalleryViewerModalProps) {
  const isRtl = lang === 'ar';
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [flash, setFlash] = useState(false);
  const flashTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current !== null) {
        window.clearTimeout(flashTimerRef.current);
      }
    };
  }, []);

  const triggerShutter = (nextIndex?: number) => {
    setFlash(true);
    playCameraShutterSound(soundMuted);
    if (typeof nextIndex === 'number') {
      setIndex(nextIndex);
      setZoomed(false);
    }
    if (flashTimerRef.current !== null) {
      window.clearTimeout(flashTimerRef.current);
    }
    flashTimerRef.current = window.setTimeout(() => {
      setFlash(false);
      flashTimerRef.current = null;
    }, 180);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight')
        triggerShutter((index + (isRtl ? -1 : 1) + STUDIO_PLATES.length) % STUDIO_PLATES.length);
      else if (e.key === 'ArrowLeft')
        triggerShutter((index + (isRtl ? 1 : -1) + STUDIO_PLATES.length) % STUDIO_PLATES.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, isRtl, onClose, soundMuted]);

  const plate = STUDIO_PLATES[index];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/88 p-3 sm:p-6"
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
        className="animate-overlay-rise relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#2E2E2E] bg-[#1F1F1F] text-[#F5F5F5] shadow-2xl"
      >
        {/* Subtle camera optical flash on slide snap */}
        {flash && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 bg-[#fffaf0]/65 transition-opacity duration-150"
          />
        )}

        <div className="flex shrink-0 items-center justify-between border-b border-[#2E2E2E] px-5 py-3.5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FF8340] tabular-nums">
              {index + 1} / {STUDIO_PLATES.length}
            </p>
            <h2 className="font-display text-lg font-semibold text-[#F5F5F5]">{plate.title[lang]}</h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => triggerShutter()}
              aria-label={lang === 'ar' ? 'التقاط لقطة' : 'Capture shutter'}
              title={lang === 'ar' ? 'صوت الكاميرا' : 'Camera shutter'}
              className="inline-flex h-9 items-center gap-1.5 cursor-pointer rounded-lg border border-[#FF8340]/45 bg-[#FF8340]/14 px-3 text-[11px] font-semibold text-[#FF8340] hover:bg-[#FF8340]/24"
            >
              <span className="h-2 w-2 rounded-full bg-[#FF8340]" aria-hidden="true" />
              <span>{lang === 'ar' ? 'التقاط' : 'Snap'}</span>
            </button>
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#2E2E2E] bg-[#171717] text-[#F5F5F5] hover:border-[#FF8340]/50"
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
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#2E2E2E] bg-[#171717] text-[#F5F5F5] hover:border-[#FF8340]/50"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 overflow-auto bg-[#141414] p-3 sm:p-5">
          <img
            src={plate.src}
            alt={plate.title[lang]}
            referrerPolicy="no-referrer"
            className={`mx-auto max-h-[54vh] rounded-lg object-contain shadow-xl transition-transform duration-300 ${
              zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
            }`}
            onClick={() => setZoomed((z) => !z)}
          />
        </div>

        {/* Contact-sheet filmstrip thumbnails */}
        <div className="flex shrink-0 gap-2 overflow-x-auto border-t border-[#2E2E2E] bg-[#171717] px-4 py-2.5">
          {STUDIO_PLATES.map((p, idx) => (
            <button
              key={p.src}
              type="button"
              onClick={() => triggerShutter(idx)}
              aria-label={p.title[lang]}
              className={`relative h-12 w-20 shrink-0 cursor-pointer overflow-hidden rounded-md border transition-all ${
                idx === index
                  ? 'border-[#FF8340] ring-2 ring-[#FF8340]/45'
                  : 'border-[#2E2E2E] opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={p.src}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#2E2E2E] px-5 py-3">
          <p className="text-xs text-[#A8A8A8]">{plate.caption[lang]}</p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                triggerShutter((index - 1 + STUDIO_PLATES.length) % STUDIO_PLATES.length)
              }
              aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous image'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#2E2E2E] bg-[#171717] text-[#F5F5F5] hover:border-[#FF8340]/50"
            >
              {isRtl ? (
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => triggerShutter((index + 1) % STUDIO_PLATES.length)}
              aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next image'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#2E2E2E] bg-[#171717] text-[#F5F5F5] hover:border-[#FF8340]/50"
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
              className="cursor-pointer rounded-lg bg-[#FF8340] px-4 py-2 text-xs font-bold text-[#171717] hover:bg-[#ff945b]"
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/82 p-4"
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
        className="animate-overlay-rise w-full max-w-xl overflow-hidden rounded-2xl border border-[#2E2E2E] bg-[#1F1F1F] text-[#F5F5F5] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#2E2E2E] bg-[#171717] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <FolderOpen className="h-5 w-5 text-[#FF8340]" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
              {lang === 'ar' ? 'درج الملفات والأرشيف' : 'Documents & Archive Drawer'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#2E2E2E] text-[#8A8A8A] hover:border-[#FF8340]/50 hover:text-[#F5F5F5]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] divide-y divide-[#2E2E2E] overflow-y-auto px-6">
          {resources.map((res) => (
            <div key={res.id} className="flex items-start gap-3 py-4">
              <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8340]" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#F5F5F5]">
                  {res.title[lang]}
                </p>
                <p className="mt-0.5 text-xs text-[#8A8A8A]">
                  {res.description[lang]}
                </p>
                <p className="mt-1.5 text-[11px] font-medium text-[#FF8340]">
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

        <div className="flex items-center justify-end gap-2 border-t border-[#2E2E2E] bg-[#171717] px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-[#2E2E2E] px-4 py-2 text-xs font-medium text-[#A8A8A8] hover:text-[#F5F5F5]"
          >
            {lang === 'ar' ? 'إغلاق' : 'Close'}
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenLibrary();
            }}
            className="cursor-pointer rounded-xl bg-[#FF8340] px-5 py-2 text-xs font-bold text-[#171717] hover:bg-[#ff945b]"
          >
            {lang === 'ar' ? 'فتح المكتبة الرقمية' : 'Open Digital Library'}
          </button>
        </div>
      </div>
    </div>
  );
}
