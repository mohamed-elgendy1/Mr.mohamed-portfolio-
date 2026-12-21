export interface CameraState {
  /** Horizontal translation of image origin (0,0) in viewport CSS pixels */
  tx: number;
  /** Vertical translation of image origin (0,0) in viewport CSS pixels */
  ty: number;
  /** Uniform zoom scale (viewport CSS pixels per source image pixel) */
  scale: number;
}

export interface Point2D {
  x: number;
  y: number;
}

export interface Size2D {
  width: number;
  height: number;
}

export interface PinchMetrics {
  midpoint: Point2D;
  distance: number;
}

/**
 * Compute the uniform scale that fits an image cleanly inside a viewport
 * using either 'contain' (whole 3D diorama visible) or 'cover' (edge-to-edge).
 */
export function computeFitScale(
  viewport: Size2D,
  image: Size2D,
  mode: 'contain' | 'cover' = 'contain',
  paddingRatio = 0.04
): number {
  const safeVw = Math.max(1, viewport.width * (1 - paddingRatio * 2));
  const safeVh = Math.max(1, viewport.height * (1 - paddingRatio * 2));
  const sx = safeVw / Math.max(1, image.width);
  const sy = safeVh / Math.max(1, image.height);
  return mode === 'cover' ? Math.max(sx, sy) : Math.min(sx, sy);
}

/**
 * Compute a centered camera showing the entire image at the requested scale.
 */
export function createCenteredCamera(
  viewport: Size2D,
  image: Size2D,
  scale: number
): CameraState {
  return {
    tx: (viewport.width - image.width * scale) / 2,
    ty: (viewport.height - image.height * scale) / 2,
    scale,
  };
}

/**
 * Zoom smoothly around an exact screen coordinate (cursor or pinch midpoint)
 * so the image pixel directly beneath that coordinate stays stationary.
 */
export function zoomAtPoint(
  current: CameraState,
  anchor: Point2D,
  requestedScale: number,
  minScale: number,
  maxScale: number
): CameraState {
  const nextScale = Math.max(minScale, Math.min(maxScale, requestedScale));
  if (nextScale === current.scale || current.scale <= 0) {
    return current;
  }

  const worldX = (anchor.x - current.tx) / current.scale;
  const worldY = (anchor.y - current.ty) / current.scale;

  return {
    scale: nextScale,
    tx: anchor.x - worldX * nextScale,
    ty: anchor.y - worldY * nextScale,
  };
}

/**
 * Keep the image comfortably reachable inside the viewport during panning
 * and zooming without ever disappearing off-screen.
 */
export function clampCameraOffset(
  camera: CameraState,
  viewport: Size2D,
  image: Size2D,
  overscrollRatio = 0
): CameraState {
  const drawnW = image.width * camera.scale;
  const drawnH = image.height * camera.scale;
  const padX = viewport.width * overscrollRatio;
  const padY = viewport.height * overscrollRatio;

  let tx = camera.tx;
  let ty = camera.ty;

  if (drawnW <= viewport.width) {
    tx = (viewport.width - drawnW) / 2;
  } else {
    const minTx = viewport.width - drawnW - padX;
    const maxTx = padX;
    tx = Math.max(minTx, Math.min(maxTx, tx));
  }

  if (drawnH <= viewport.height) {
    ty = (viewport.height - drawnH) / 2;
  } else {
    const minTy = viewport.height - drawnH - padY;
    const maxTy = padY;
    ty = Math.max(minTy, Math.min(maxTy, ty));
  }

  return { tx, ty, scale: camera.scale };
}

/**
 * Convert a viewport screen coordinate into normalized [0..100] image percentage
 * coordinates for world-locked hit-testing and glow rendering.
 */
export function screenToWorldPct(
  camera: CameraState,
  screen: Point2D,
  image: Size2D
): Point2D {
  const wx = (screen.x - camera.tx) / Math.max(1e-6, camera.scale);
  const wy = (screen.y - camera.ty) / Math.max(1e-6, camera.scale);
  return {
    x: (wx / Math.max(1, image.width)) * 100,
    y: (wy / Math.max(1, image.height)) * 100,
  };
}

/**
 * Convert normalized [0..100] image percentage coordinates into viewport pixels.
 */
export function worldPctToScreen(
  camera: CameraState,
  pct: Point2D,
  image: Size2D
): Point2D {
  const wx = (pct.x / 100) * image.width;
  const wy = (pct.y / 100) * image.height;
  return {
    x: wx * camera.scale + camera.tx,
    y: wy * camera.scale + camera.ty,
  };
}

/**
 * Compute midpoint and Euclidean distance between two touch points.
 */
export function computePinchMetrics(a: Point2D, b: Point2D): PinchMetrics {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return {
    midpoint: {
      x: (a.x + b.x) / 2,
      y: (a.y + b.y) / 2,
    },
    distance: Math.hypot(dx, dy),
  };
}

/**
 * Apply frame-rate independent inertia decay to panning velocity (px/ms).
 */
export function decayVelocity(
  vx: number,
  vy: number,
  dtMs: number,
  frictionPer16ms = 0.89
): Point2D {
  const clampedDt = Math.max(0, Math.min(64, dtMs));
  const factor = Math.pow(frictionPer16ms, clampedDt / 16.6667);
  const nextX = vx * factor;
  const nextY = vy * factor;
  return {
    x: Math.abs(nextX) < 0.002 ? 0 : nextX,
    y: Math.abs(nextY) < 0.002 ? 0 : nextY,
  };
}

/**
 * Frame-rate independent smooth damping between two camera states.
 */
export function dampCamera(
  current: CameraState,
  target: CameraState,
  dtMs: number,
  smoothness = 0.22
): CameraState {
  const clampedDt = Math.max(0, Math.min(64, dtMs));
  const alpha = 1 - Math.pow(1 - smoothness, clampedDt / 16.6667);
  return {
    tx: current.tx + (target.tx - current.tx) * alpha,
    ty: current.ty + (target.ty - current.ty) * alpha,
    scale: current.scale + (target.scale - current.scale) * alpha,
  };
}

/**
 * Compute a camera centered on a specific normalized image region [0..100].
 */
export function computeFocusCamera(
  viewport: Size2D,
  image: Size2D,
  targetPct: Point2D,
  targetScale: number
): CameraState {
  const wx = (targetPct.x / 100) * image.width;
  const wy = (targetPct.y / 100) * image.height;
  return {
    scale: targetScale,
    tx: viewport.width / 2 - wx * targetScale,
    ty: viewport.height / 2 - wy * targetScale,
  };
}

/**
 * Cap devicePixelRatio cleanly to preserve crisp rendering without excessive
 * offscreen memory usage on ultra-high-density mobile displays.
 */
export function clampPixelRatio(dpr: number): number {
  if (!Number.isFinite(dpr) || dpr <= 0) return 1;
  return Math.max(1, Math.min(3, dpr));
}
