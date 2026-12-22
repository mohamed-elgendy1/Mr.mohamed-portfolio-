import { useEffect, useMemo, useRef, useState } from 'react';

interface DraggableStickerProps {
  children: React.ReactNode;
  className?: string;
  idleClassName?: string;
  ariaLabel?: string;
  style?: React.CSSProperties;
  innerStyle?: React.CSSProperties;
}

const AIRY_GRAVITY = 680; // px/s² — light, feather-like fall
const AIR_DRAG_X = 0.94; // gentle horizontal air resistance per 60Hz frame
const AIR_DRAG_Y = 0.988; // subtle vertical float resistance per 60Hz frame
const FLOOR_BOUNCE = 0.56; // playful, soft bounce restitution
const WALL_BOUNCE = 0.52;

/**
 * Pointer-enabled draggable sticker wrapper with light, airy throw & drop
 * physics so visitors can toss the star & lightning stickers and watch them
 * drift down with a gentle bounce. Double-click glides the sticker back home.
 */
export function DraggableSticker({
  children,
  className = '',
  idleClassName = '',
  ariaLabel = 'Draggable sticker',
  style,
  innerStyle,
}: DraggableStickerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [pose, setPose] = useState({ x: 0, y: 0, r: 0, sx: 1, sy: 1 });
  const [isDragging, setIsDragging] = useState(false);
  const [isFalling, setIsFalling] = useState(false);

  const poseRef = useRef({ x: 0, y: 0, r: 0, sx: 1, sy: 1 });
  const rafRef = useRef<number | null>(null);
  const dragRef = useRef<{
    pointerX: number;
    pointerY: number;
    startX: number;
    startY: number;
    samples: Array<{ x: number; y: number; t: number }>;
  } | null>(null);

  const stopPhysics = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsFalling(false);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const updatePose = (next: { x: number; y: number; r: number; sx: number; sy: number }) => {
    poseRef.current = next;
    setPose(next);
  };

  const resetHome = () => {
    stopPhysics();
    updatePose({ x: 0, y: 0, r: 0, sx: 1, sy: 1 });
  };

  const launchAiryDrop = (initVx: number, initVy: number) => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced) return;

    const el = wrapperRef.current;
    if (!el) return;

    // Compute home rect bounds so sticker drifts softly & stays visible in viewport
    const rect = el.getBoundingClientRect();
    const cur = poseRef.current;
    const homeLeft = rect.left - cur.x;
    const homeRight = rect.right - cur.x;
    const homeTop = rect.top - cur.y;
    const homeBottom = rect.bottom - cur.y;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = 12;

    const minX = -homeLeft + pad;
    const maxX = Math.max(minX, vw - homeRight - pad);
    const minY = -homeTop + pad;
    // Allow a light, playful downward float landing cleanly inside the viewport (or modest drop)
    const viewportFloor = vh - homeBottom - pad;
    const maxY = Math.max(cur.y, Math.min(viewportFloor, Math.max(cur.y + 180, 260)));

    let x = cur.x;
    let y = cur.y;
    let vx = Math.max(-720, Math.min(720, initVx * 0.65));
    let vy = Math.max(-520, Math.min(620, initVy * 0.65));
    let r = cur.r;
    let sx = 1;
    let sy = 1;

    setIsFalling(true);
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const frameScale = dt * 60;

      // Light feather-like gravity & smooth air resistance
      vy += AIRY_GRAVITY * dt;
      vx *= Math.pow(AIR_DRAG_X, frameScale);
      vy *= Math.pow(AIR_DRAG_Y, frameScale);

      // Gentle sideways leaf-like flutter while drifting downwards
      if (vy > 30 && y < maxY - 2) {
        vx += Math.sin(now / 150) * 14 * dt;
      }

      x += vx * dt;
      y += vy * dt;

      // Soft horizontal wall bounces
      if (x < minX) {
        x = minX;
        vx = -vx * WALL_BOUNCE;
        sx = 0.9;
        sy = 1.1;
      } else if (x > maxX) {
        x = maxX;
        vx = -vx * WALL_BOUNCE;
        sx = 0.9;
        sy = 1.1;
      }

      // Soft ceiling bounce
      if (y < minY) {
        y = minY;
        vy = -vy * 0.45;
      }

      // Soft airy floor bounce with playful squash-and-stretch
      if (y >= maxY) {
        y = maxY;
        if (Math.abs(vy) > 55) {
          const impact = Math.min(1, Math.abs(vy) / 520);
          vy = -vy * FLOOR_BOUNCE;
          vx *= 0.84;
          sx = 1 + impact * 0.16;
          sy = 1 - impact * 0.14;
        } else {
          vy = 0;
          vx *= Math.pow(0.84, frameScale);
        }
      }

      // Relax tilt & squash-stretch smoothly back to neutral
      const targetR = Math.max(-22, Math.min(22, vx * 0.045));
      r += (targetR - r) * Math.min(1, dt * 10);
      sx += (1 - sx) * Math.min(1, dt * 12);
      sy += (1 - sy) * Math.min(1, dt * 12);

      updatePose({ x, y, r, sx, sy });

      const settled =
        Math.abs(y - maxY) < 0.8 &&
        Math.abs(vy) < 8 &&
        Math.abs(vx) < 8 &&
        Math.abs(r) < 0.4 &&
        Math.abs(sx - 1) < 0.01 &&
        Math.abs(sy - 1) < 0.01;

      if (settled) {
        updatePose({ x, y: maxY, r: 0, sx: 1, sy: 1 });
        rafRef.current = null;
        setIsFalling(false);
        return;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    stopPhysics();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic or non-capturable pointer events on older mobile browsers
    }
    setIsDragging(true);
    const now = performance.now();
    dragRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      startX: poseRef.current.x,
      startY: poseRef.current.y,
      samples: [{ x: e.clientX, y: e.clientY, t: now }],
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragRef.current) return;
    const now = performance.now();
    const dx = e.clientX - dragRef.current.pointerX;
    const dy = e.clientY - dragRef.current.pointerY;

    const samples = dragRef.current.samples;
    samples.push({ x: e.clientX, y: e.clientY, t: now });
    while (samples.length > 6 || (samples.length > 2 && now - samples[0].t > 120)) {
      samples.shift();
    }

    const prev = samples.length >= 2 ? samples[samples.length - 2] : samples[0];
    const dt = Math.max(8, now - prev.t) / 1000;
    const instVx = (e.clientX - prev.x) / dt;
    const tilt = Math.max(-18, Math.min(18, instVx * 0.025));

    updatePose({
      x: dragRef.current.startX + dx,
      y: dragRef.current.startY + dy,
      r: tilt,
      sx: 1.08,
      sy: 1.08,
    });
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore pointer release errors if capture was already lost
    }
    const drag = dragRef.current;
    dragRef.current = null;
    setIsDragging(false);

    if (!drag) return;

    const now = performance.now();
    const first = drag.samples[0];
    const last = drag.samples[drag.samples.length - 1];
    let vx = 0;
    let vy = 0;
    if (first && last && last.t > first.t && now - last.t < 90) {
      const dt = (last.t - first.t) / 1000;
      vx = (last.x - first.x) / dt;
      vy = (last.y - first.y) / dt;
    }

    launchAiryDrop(vx, vy);
  };

  return (
    <div
      ref={wrapperRef}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      title={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onDoubleClick={resetHome}
      onKeyDown={(e) => {
        const step = e.shiftKey ? 24 : 10;
        const cur = poseRef.current;
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stopPhysics();
          updatePose({ ...cur, x: cur.x - step, r: 0, sx: 1, sy: 1 });
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          stopPhysics();
          updatePose({ ...cur, x: cur.x + step, r: 0, sx: 1, sy: 1 });
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          stopPhysics();
          updatePose({ ...cur, y: cur.y - step, r: 0, sx: 1, sy: 1 });
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          stopPhysics();
          updatePose({ ...cur, y: cur.y + step, r: 0, sx: 1, sy: 1 });
        } else if (e.key === 'Enter' || e.key === 'Escape') {
          resetHome();
        }
      }}
      style={{
        ...style,
        transform: `translate3d(${pose.x}px, ${pose.y}px, 0) rotate(${pose.r}deg) scale(${pose.sx}, ${pose.sy})`,
        transition:
          isDragging || isFalling
            ? 'none'
            : 'transform 420ms cubic-bezier(0.22, 1.35, 0.36, 1)',
      }}
      className={`touch-none select-none cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A78BFA] rounded-full ${
        isDragging ? 'z-50 drop-shadow-[0_14px_24px_rgba(124,58,237,0.45)]' : ''
      } ${className}`}
    >
      <div
        style={innerStyle}
        className={`h-full w-full ${!isDragging && !isFalling ? idleClassName : ''}`}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Playful bold 4-point sparkle star sticker with purple offset rim shadow.
 */
export function SparkleStarSticker({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M34 4 C35.5 20, 44 28.5, 60 30 C44 31.5, 35.5 40, 34 56 C32.5 40, 24 31.5, 8 30 C24 28.5, 32.5 20, 34 4 Z"
        fill="#7C3AED"
        transform="translate(2, 2)"
        opacity="0.9"
      />
      <path
        d="M32 6 C33.5 21, 41 28.5, 56 30 C41 31.5, 33.5 39, 32 54 C30.5 39, 23 31.5, 8 30 C23 28.5, 30.5 21, 32 6 Z"
        className="fill-[#121212] stroke-[#A78BFA] dark:fill-[#F5F5F5] dark:stroke-[#7C3AED]"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Chunky gliding lightning bolt sticker with violet offset outline.
 */
export function LightningBoltSticker({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 76"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M38 4 L12 40 H30 L24 72 L52 34 H34 L38 4 Z"
        fill="#7C3AED"
        transform="translate(2.5, 2.5)"
        opacity="0.92"
      />
      <path
        d="M38 4 L12 40 H30 L24 72 L52 34 H34 L38 4 Z"
        className="fill-[#121212] stroke-[#A78BFA] dark:fill-[#121212] dark:stroke-[#C5FF41]"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MiniStarDot({
  color,
  className = '',
}: {
  color: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M14 2 C15 9, 19 13, 26 14 C19 15, 15 19, 14 26 C13 19, 9 15, 2 14 C9 13, 13 9, 14 2 Z"
        fill={color}
      />
    </svg>
  );
}

interface ScrollWordRevealProps {
  text: string;
  className?: string;
}

/**
 * Scroll-linked word-by-word opacity reveal inspired by the user's reference video:
 * words start softly muted (~0.18 opacity) and illuminate smoothly one by one
 * as the visitor scrolls the statement through the viewport.
 */
export function ScrollWordReveal({ text, className = '' }: ScrollWordRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(0);

  const words = useMemo(() => text.trim().split(/\s+/), [text]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Starts revealing when top enters 88% of viewport, completes around 34%
      const start = vh * 0.88;
      const end = vh * 0.32;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [text]);

  const total = Math.max(1, words.length);

  return (
    <p
      ref={containerRef}
      className={`sawad-display text-balance font-extrabold leading-[1.24] tracking-[-0.02em] ${className}`}
    >
      {words.map((word, idx) => {
        const start = idx / total;
        const span = Math.max(0.08, 1.8 / total);
        const local = Math.max(0, Math.min(1, (progress - start) / span));
        const opacity = 0.16 + local * 0.84;

        return (
          <span
            key={`${idx}-${word}`}
            style={{ opacity }}
            className="inline-block transition-opacity duration-150 will-change-[opacity]"
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        );
      })}
    </p>
  );
}
