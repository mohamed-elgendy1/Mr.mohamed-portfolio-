import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Brush,
  Download,
  Eraser,
  Highlighter,
  PenTool,
  Pencil,
  Redo2,
  Trash2,
  Undo2,
  X,
} from 'lucide-react';
import type { Language } from '../types/portfolio';

interface SketchpadModalProps {
  lang: Language;
  onClose: () => void;
}

type BrushTool = 'pen' | 'brush' | 'pencil' | 'highlighter' | 'eraser';

const SKETCH_STORAGE_KEY = 'eduverse_tablet_sketch_v1';
const MAX_HISTORY = 25;

const COLOR_SWATCHES = [
  { hex: '#171717', en: 'Ink Black', ar: 'أسود حبر' },
  { hex: '#475569', en: 'Graphite', ar: 'رمادي داكن' },
  { hex: '#DC2626', en: 'Crimson', ar: 'أحمر' },
  { hex: '#2563EB', en: 'Cobalt Blue', ar: 'أزرق' },
  { hex: '#059669', en: 'Emerald', ar: 'أخضر' },
  { hex: '#D97706', en: 'Amber', ar: 'عنبر' },
  { hex: '#7C3AED', en: 'Violet', ar: 'بنفسجي' },
  { hex: '#0D9488', en: 'Teal', ar: 'تركوازي' },
  { hex: '#DB2777', en: 'Rose', ar: 'وردي' },
];

const SIZE_PRESETS = [2, 5, 10, 18, 28];

const TOOL_DEFAULT_SIZES: Record<BrushTool, number> = {
  pen: 3,
  brush: 12,
  pencil: 4,
  highlighter: 24,
  eraser: 22,
};

interface StrokePoint {
  x: number;
  y: number;
  pressure: number;
}

export function SketchpadModal({ lang, onClose }: SketchpadModalProps) {
  const isRtl = lang === 'ar';

  const [tool, setTool] = useState<BrushTool>('pen');
  const [color, setColor] = useState<string>('#171717');
  const [size, setSize] = useState<number>(3);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [isEmpty, setIsEmpty] = useState(true);
  const [savedToast, setSavedToast] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const logicalSizeRef = useRef<{ width: number; height: number }>({ width: 960, height: 560 });
  const dprRef = useRef<number>(1);

  const drawingRef = useRef(false);
  const lastPointRef = useRef<StrokePoint | null>(null);
  const lastMidRef = useRef<{ x: number; y: number } | null>(null);
  const undoStackRef = useRef<string[]>([]);
  const redoStackRef = useRef<string[]>([]);
  const saveTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const toolRef = useRef(tool);
  toolRef.current = tool;
  const colorRef = useRef(color);
  colorRef.current = color;
  const sizeRef = useRef(size);
  sizeRef.current = size;

  const syncHistoryFlags = useCallback(() => {
    setCanUndo(undoStackRef.current.length > 0);
    setCanRedo(redoStackRef.current.length > 0);
  }, []);

  const persistCanvas = useCallback((dataUrl?: string) => {
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
    }
    saveTimerRef.current = window.setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      try {
        const payload = dataUrl ?? canvas.toDataURL('image/png');
        window.localStorage.setItem(SKETCH_STORAGE_KEY, payload);
      } catch {
        // Ignore quota / privacy storage errors
      }
    }, 180);
  }, []);

  const drawDataUrlToCanvas = useCallback((dataUrl: string) => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!canvas || !ctx) return;
    const img = new Image();
    img.onload = () => {
      const { width, height } = logicalSizeRef.current;
      ctx.save();
      ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, width, height);
      // Draw fitted cleanly across the logical sheet without stretching
      ctx.drawImage(img, 0, 0, width, height);
      ctx.restore();
    };
    img.src = dataUrl;
  }, []);

  const snapshotCurrent = useCallback((): string | null => {
    const canvas = canvasRef.current;
    if (!canvas || canvas.width === 0 || canvas.height === 0) return null;
    try {
      return canvas.toDataURL('image/png');
    } catch {
      return null;
    }
  }, []);

  const pushUndoSnapshot = useCallback(() => {
    const snap = snapshotCurrent();
    if (!snap) return;
    undoStackRef.current.push(snap);
    if (undoStackRef.current.length > MAX_HISTORY) {
      undoStackRef.current.shift();
    }
    redoStackRef.current = [];
    syncHistoryFlags();
  }, [snapshotCurrent, syncHistoryFlags]);

  const handleUndo = useCallback(() => {
    if (undoStackRef.current.length === 0) return;
    const currentSnap = snapshotCurrent();
    if (currentSnap) {
      redoStackRef.current.push(currentSnap);
    }
    const prev = undoStackRef.current.pop()!;
    drawDataUrlToCanvas(prev);
    persistCanvas(prev);
    syncHistoryFlags();
  }, [drawDataUrlToCanvas, persistCanvas, snapshotCurrent, syncHistoryFlags]);

  const handleRedo = useCallback(() => {
    if (redoStackRef.current.length === 0) return;
    const currentSnap = snapshotCurrent();
    if (currentSnap) {
      undoStackRef.current.push(currentSnap);
    }
    const next = redoStackRef.current.pop()!;
    drawDataUrlToCanvas(next);
    persistCanvas(next);
    syncHistoryFlags();
  }, [drawDataUrlToCanvas, persistCanvas, snapshotCurrent, syncHistoryFlags]);

  const handleClear = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    pushUndoSnapshot();
    const { width, height } = logicalSizeRef.current;
    ctx.save();
    ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, width, height);
    ctx.restore();
    setIsEmpty(true);
    try {
      window.localStorage.removeItem(SKETCH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, [pushUndoSnapshot]);

  const handleDownload = useCallback(() => {
    const inkCanvas = canvasRef.current;
    if (!inkCanvas) return;
    const out = document.createElement('canvas');
    out.width = inkCanvas.width;
    out.height = inkCanvas.height;
    const outCtx = out.getContext('2d');
    if (!outCtx) return;
    // Composite ink cleanly over solid pure white sheet for PNG export
    outCtx.fillStyle = '#FFFFFF';
    outCtx.fillRect(0, 0, out.width, out.height);
    outCtx.drawImage(inkCanvas, 0, 0);
    const link = document.createElement('a');
    const stamp = new Date().toISOString().slice(0, 10);
    link.download = `eduverse-sketch-${stamp}.png`;
    link.href = out.toDataURL('image/png');
    link.click();

    setSavedToast(true);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setSavedToast(false), 1800);
  }, []);

  // Initialize HiDPI backing store and preserve existing drawing on resize
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const resizeCanvas = (restoreInitial = false) => {
      const rect = stage.getBoundingClientRect();
      const width = Math.max(280, Math.floor(rect.width));
      const height = Math.max(220, Math.floor(rect.height));
      const dpr = Math.min(2, window.devicePixelRatio || 1);

      let preserved: string | null = null;
      if (!restoreInitial && canvas.width > 0 && canvas.height > 0) {
        try {
          preserved = canvas.toDataURL('image/png');
        } catch {
          preserved = null;
        }
      }

      dprRef.current = dpr;
      logicalSizeRef.current = { width, height };
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctxRef.current = ctx;

      if (restoreInitial) {
        try {
          const saved = window.localStorage.getItem(SKETCH_STORAGE_KEY);
          if (saved) {
            drawDataUrlToCanvas(saved);
            setIsEmpty(false);
          }
        } catch {
          // Ignore storage read errors
        }
      } else if (preserved) {
        drawDataUrlToCanvas(preserved);
      }
    };

    resizeCanvas(true);

    const observer = new ResizeObserver(() => {
      resizeCanvas(false);
    });
    observer.observe(stage);

    return () => {
      observer.disconnect();
      if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current);
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, [drawDataUrlToCanvas]);

  // Keyboard shortcuts: Escape to close, Ctrl/Cmd+Z undo, Ctrl/Cmd+Y / Shift+Z redo
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleRedo, handleUndo, onClose]);

  const getPointerPoint = (e: React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const pressure =
      e.pointerType === 'pen' && e.pressure > 0 ? Math.min(1.6, Math.max(0.35, e.pressure * 1.4)) : 1;
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      pressure,
    };
  };

  const applyStrokeStyle = (ctx: CanvasRenderingContext2D, pressure = 1) => {
    const activeTool = toolRef.current;
    const baseSize = sizeRef.current;

    ctx.lineCap = activeTool === 'highlighter' ? 'square' : 'round';
    ctx.lineJoin = 'round';
    ctx.shadowBlur = 0;

    if (activeTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.globalAlpha = 1;
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = Math.max(4, baseSize * pressure);
      ctx.fillStyle = 'rgba(0,0,0,1)';
    } else if (activeTool === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.28;
      ctx.strokeStyle = colorRef.current;
      ctx.fillStyle = colorRef.current;
      ctx.lineWidth = Math.max(8, baseSize * pressure);
    } else if (activeTool === 'brush') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.92;
      ctx.strokeStyle = colorRef.current;
      ctx.fillStyle = colorRef.current;
      ctx.lineWidth = Math.max(2, baseSize * (0.8 + pressure * 0.45));
      ctx.shadowColor = colorRef.current;
      ctx.shadowBlur = Math.min(3, baseSize * 0.14);
    } else if (activeTool === 'pencil') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.56;
      ctx.strokeStyle = colorRef.current;
      ctx.fillStyle = colorRef.current;
      ctx.lineWidth = Math.max(1, baseSize * (0.75 + pressure * 0.25));
    } else {
      // Fine pen
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.strokeStyle = colorRef.current;
      ctx.fillStyle = colorRef.current;
      ctx.lineWidth = Math.max(1, baseSize * (0.75 + pressure * 0.35));
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const ctx = ctxRef.current;
    if (!ctx) return;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Safe fallback for environments rejecting capture
    }

    pushUndoSnapshot();
    const pt = getPointerPoint(e);
    drawingRef.current = true;
    lastPointRef.current = pt;
    lastMidRef.current = { x: pt.x, y: pt.y };

    // Stamp immediate dot for single click/tap
    ctx.save();
    applyStrokeStyle(ctx, pt.pressure);
    const radius = Math.max(0.75, ctx.lineWidth * 0.5);
    ctx.beginPath();
    if (toolRef.current === 'highlighter') {
      ctx.fillRect(pt.x - radius, pt.y - radius, radius * 2, radius * 2);
    } else {
      ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    if (toolRef.current !== 'eraser') {
      setIsEmpty(false);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = ctxRef.current;
    const prev = lastPointRef.current;
    const prevMid = lastMidRef.current;
    if (!ctx || !prev || !prevMid) return;

    const pt = getPointerPoint(e);
    const midX = (prev.x + pt.x) * 0.5;
    const midY = (prev.y + pt.y) * 0.5;

    ctx.save();
    applyStrokeStyle(ctx, (prev.pressure + pt.pressure) * 0.5);
    ctx.beginPath();
    ctx.moveTo(prevMid.x, prevMid.y);
    ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
    ctx.stroke();

    // Subtle secondary graphite pass gives pencil strokes organic paper texture
    if (toolRef.current === 'pencil') {
      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      ctx.moveTo(prevMid.x + 0.6, prevMid.y - 0.5);
      ctx.quadraticCurveTo(prev.x + 0.6, prev.y - 0.5, midX + 0.6, midY - 0.5);
      ctx.stroke();
    }
    ctx.restore();

    lastPointRef.current = pt;
    lastMidRef.current = { x: midX, y: midY };
  };

  const finishStroke = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    lastMidRef.current = null;
    persistCanvas();
  };

  const handleSelectTool = (nextTool: BrushTool) => {
    setTool(nextTool);
    setSize(TOOL_DEFAULT_SIZES[nextTool]);
  };

  const tools: Array<{ id: BrushTool; en: string; ar: string; icon: typeof PenTool }> = [
    { id: 'pen', en: 'Pen', ar: 'قلم حبر', icon: PenTool },
    { id: 'brush', en: 'Brush', ar: 'فرشاة', icon: Brush },
    { id: 'pencil', en: 'Pencil', ar: 'رصاص', icon: Pencil },
    { id: 'highlighter', en: 'Highlight', ar: 'تظليل', icon: Highlighter },
    { id: 'eraser', en: 'Eraser', ar: 'ممحاة', icon: Eraser },
  ];

  const previewDiameter = Math.min(28, Math.max(4, size));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/85 p-2 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'ar' ? 'سبورة السكتش التفاعلية' : 'Interactive Sketchpad Whiteboard'}
        data-testid="sketchpad-modal"
        dir={isRtl ? 'rtl' : 'ltr'}
        className="animate-overlay-rise flex h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#2E2E2E] bg-[#171717] text-[#F5F5F5] shadow-2xl"
      >
        {/* Top studio tablet bar */}
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[#2E2E2E] bg-[#1F1F1F] px-3.5 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <PenTool className="h-4 w-4 shrink-0 text-[#FF8340]" aria-hidden="true" />
            <h2 className="truncate font-display text-sm font-semibold tracking-wide text-[#F5F5F5] sm:text-base">
              {lang === 'ar' ? 'سبورة السكتش التفاعلية' : 'Studio Sketchpad'}
            </h2>
            {savedToast && (
              <span className="whitespace-nowrap text-[11px] font-medium text-[#FF8340]">
                {lang === 'ar' ? 'تم حفظ الصورة' : 'Saved PNG'}
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={handleUndo}
              disabled={!canUndo}
              title={lang === 'ar' ? 'تراجع (Ctrl+Z)' : 'Undo (Ctrl+Z)'}
              aria-label={lang === 'ar' ? 'تراجع' : 'Undo'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#2E2E2E] bg-[#171717] text-[#F5F5F5] transition-colors hover:border-[#FF8340]/60 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <Undo2 className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={!canRedo}
              title={lang === 'ar' ? 'إعادة (Ctrl+Y)' : 'Redo (Ctrl+Y)'}
              aria-label={lang === 'ar' ? 'إعادة' : 'Redo'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#2E2E2E] bg-[#171717] text-[#F5F5F5] transition-colors hover:border-[#FF8340]/60 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <Redo2 className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleClear}
              title={lang === 'ar' ? 'مسح الورقة' : 'Clear sheet'}
              aria-label={lang === 'ar' ? 'مسح الورقة' : 'Clear sheet'}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#2E2E2E] bg-[#171717] px-2.5 text-xs font-medium text-[#F5F5F5]/90 transition-colors hover:border-red-400/60 hover:text-red-300"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{lang === 'ar' ? 'مسح' : 'Clear'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              data-testid="sketchpad-save-button"
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#FF8340] px-3 text-xs font-bold text-[#171717] transition-colors hover:bg-[#ff945b]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{lang === 'ar' ? 'حفظ صورة' : 'Save PNG'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#2E2E2E] bg-[#171717] text-[#F5F5F5] transition-colors hover:border-[#FF8340]/60"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Drawing surface container — crisp pure white paper sheet */}
        <div
          ref={stageRef}
          className="relative min-h-0 flex-1 overflow-hidden bg-white shadow-inner"
        >
          {isEmpty && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-medium text-[#171717]/25 select-none"
            >
              {lang === 'ar'
                ? 'ابدأ الرسم هنا بالماوس أو اللمس أو القلم...'
                : 'Start sketching here with mouse, touch, or stylus...'}
            </div>
          )}
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishStroke}
            onPointerCancel={finishStroke}
            onPointerLeave={finishStroke}
            data-testid="sketchpad-canvas"
            style={{ touchAction: 'none' }}
            className={`block h-full w-full ${tool === 'eraser' ? 'cursor-cell' : 'cursor-crosshair'}`}
          />
        </div>

        {/* Bottom tactile sketch toolbar: pens, size, colors */}
        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#2E2E2E] bg-[#1F1F1F] px-3 py-2.5 sm:px-5">
          {/* Pen types */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#2E2E2E] bg-[#171717] p-1">
            {tools.map((item) => {
              const Icon = item.icon;
              const active = tool === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTool(item.id)}
                  data-testid={`sketch-tool-${item.id}`}
                  aria-pressed={active}
                  className={`inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#FF8340] font-semibold text-[#171717]'
                      : 'text-[#F5F5F5]/80 hover:bg-[#262626] hover:text-[#F5F5F5]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden md:inline">{lang === 'ar' ? item.ar : item.en}</span>
                </button>
              );
            })}
          </div>

          {/* Stroke size slider + quick presets + live preview dot */}
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#2E2E2E] bg-white"
              title={lang === 'ar' ? 'معاينة حجم القلم' : 'Stroke preview'}
            >
              <span
                className="rounded-full"
                style={{
                  width: `${previewDiameter}px`,
                  height: `${previewDiameter}px`,
                  backgroundColor: tool === 'eraser' ? '#E5E7EB' : color,
                  opacity: tool === 'highlighter' ? 0.35 : tool === 'pencil' ? 0.6 : 1,
                }}
              />
            </div>

            <div className="flex items-center gap-1.5">
              <label
                htmlFor="sketch-size-slider"
                className="whitespace-nowrap font-mono text-[11px] text-[#F5F5F5]/75 tabular-nums"
              >
                {size}px
              </label>
              <input
                id="sketch-size-slider"
                type="range"
                min={1}
                max={40}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="h-1.5 w-20 cursor-pointer accent-[#FF8340] sm:w-24"
              />
            </div>

            <div className="hidden items-center gap-1 lg:flex">
              {SIZE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setSize(preset)}
                  aria-label={`${preset}px`}
                  className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border transition-colors ${
                    size === preset
                      ? 'border-[#FF8340] bg-[#262626]'
                      : 'border-[#2E2E2E] bg-[#171717] hover:border-[#3E3E3E]'
                  }`}
                >
                  <span
                    className="rounded-full bg-[#F5F5F5]"
                    style={{
                      width: `${Math.min(16, Math.max(3, preset * 0.62))}px`,
                      height: `${Math.min(16, Math.max(3, preset * 0.62))}px`,
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Curated color palette + custom color picker */}
          <div className="flex flex-wrap items-center gap-1.5">
            {COLOR_SWATCHES.map((swatch) => {
              const selected = tool !== 'eraser' && color.toLowerCase() === swatch.hex.toLowerCase();
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => {
                    setColor(swatch.hex);
                    if (tool === 'eraser') setTool('pen');
                  }}
                  title={lang === 'ar' ? swatch.ar : swatch.en}
                  aria-label={lang === 'ar' ? swatch.ar : swatch.en}
                  aria-pressed={selected}
                  className={`h-7 w-7 cursor-pointer rounded-full border-2 transition-transform hover:scale-110 ${
                    selected ? 'scale-110 border-[#FF8340]' : 'border-white/25'
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              );
            })}
            <label
              title={lang === 'ar' ? 'لون مخصص' : 'Custom color'}
              className="relative flex h-7 w-7 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-[#F5F5F5]/40 transition-transform hover:scale-110"
              style={{
                background:
                  'conic-gradient(#ef4444, #f59e0b, #10b981, #3b82f6, #8b5cf6, #ec4899, #ef4444)',
              }}
            >
              <input
                type="color"
                value={color}
                onChange={(e) => {
                  setColor(e.target.value);
                  if (tool === 'eraser') setTool('pen');
                }}
                aria-label={lang === 'ar' ? 'اختيار لون مخصص' : 'Pick custom color'}
                className="h-10 w-10 cursor-pointer opacity-0"
              />
            </label>
          </div>
        </footer>
      </div>
    </div>
  );
}
