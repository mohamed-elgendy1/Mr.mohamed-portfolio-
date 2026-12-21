import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampCameraOffset,
  clampPixelRatio,
  computeFitScale,
  computeFocusCamera,
  computePinchMetrics,
  createCenteredCamera,
  dampCamera,
  decayVelocity,
  screenToWorldPct,
  worldPctToScreen,
  zoomAtPoint,
} from './cameraMath';

test('computeFitScale fits contain and cover accurately with padding', () => {
  const vp = { width: 1200, height: 800 };
  const img = { width: 1200, height: 900 };
  const contain = computeFitScale(vp, img, 'contain', 0);
  const cover = computeFitScale(vp, img, 'cover', 0);
  assert.ok(Math.abs(contain - 800 / 900) < 1e-6);
  assert.ok(Math.abs(cover - 1) < 1e-6);
});

test('zoomAtPoint keeps exact world pixel beneath cursor fixed', () => {
  const initial = { tx: 100, ty: 50, scale: 1 };
  const anchor = { x: 420, y: 290 };
  const img = { width: 1200, height: 900 };

  const before = screenToWorldPct(initial, anchor, img);
  const zoomed = zoomAtPoint(initial, anchor, 3.25, 0.5, 10);
  const after = screenToWorldPct(zoomed, anchor, img);

  assert.equal(zoomed.scale, 3.25);
  assert.ok(Math.abs(before.x - after.x) < 1e-6);
  assert.ok(Math.abs(before.y - after.y) < 1e-6);
});

test('zoomAtPoint clamps scale cleanly to min/max limits', () => {
  const initial = { tx: 0, ty: 0, scale: 2 };
  const over = zoomAtPoint(initial, { x: 200, y: 200 }, 99, 0.6, 8);
  const under = zoomAtPoint(initial, { x: 200, y: 200 }, 0.05, 0.6, 8);
  assert.equal(over.scale, 8);
  assert.equal(under.scale, 0.6);
});

test('screenToWorldPct and worldPctToScreen are exact inverses', () => {
  const cam = { tx: -180, ty: 75, scale: 2.4 };
  const img = { width: 1200, height: 900 };
  const pct = { x: 63.5, y: 41.2 };
  const screen = worldPctToScreen(cam, pct, img);
  const roundTrip = screenToWorldPct(cam, screen, img);
  assert.ok(Math.abs(roundTrip.x - pct.x) < 1e-6);
  assert.ok(Math.abs(roundTrip.y - pct.y) < 1e-6);
});

test('clampCameraOffset locks strictly to image edges with zero empty gap', () => {
  const vp = { width: 1000, height: 700 };
  const img = { width: 1200, height: 900 };
  const cam = createCenteredCamera(vp, img, 2);
  const clampedLow = clampCameraOffset({ ...cam, tx: -99999, ty: -99999 }, vp, img, 0);
  const clampedHigh = clampCameraOffset({ ...cam, tx: 99999, ty: 99999 }, vp, img, 0);
  assert.equal(clampedLow.tx, 1000 - 2400);
  assert.equal(clampedLow.ty, 700 - 1800);
  assert.equal(clampedHigh.tx, 0);
  assert.equal(clampedHigh.ty, 0);
});

test('computePinchMetrics calculates midpoint and distance accurately', () => {
  const m = computePinchMetrics({ x: 100, y: 200 }, { x: 220, y: 360 });
  assert.deepEqual(m.midpoint, { x: 160, y: 280 });
  assert.equal(m.distance, 200);
});

test('decayVelocity dampens velocity and stops tiny jitter', () => {
  const step = decayVelocity(1, -1, 16.6667, 0.5);
  assert.ok(Math.abs(step.x - 0.5) < 1e-3);
  assert.ok(Math.abs(step.y + 0.5) < 1e-3);
  const tiny = decayVelocity(0.001, -0.001, 16.6667, 0.5);
  assert.deepEqual(tiny, { x: 0, y: 0 });
});

test('dampCamera converges toward target and computeFocusCamera centers target', () => {
  const vp = { width: 1200, height: 800 };
  const img = { width: 1200, height: 900 };
  const target = computeFocusCamera(vp, img, { x: 50, y: 50 }, 2);
  const mid = dampCamera({ tx: 0, ty: 0, scale: 1 }, target, 16.6667, 0.5);
  assert.equal(mid.scale, 1.5);
  assert.equal(screenToWorldPct(target, { x: 600, y: 400 }, img).x, 50);
  assert.equal(screenToWorldPct(target, { x: 600, y: 400 }, img).y, 50);
  assert.equal(clampPixelRatio(4.5), 3);
  assert.equal(clampPixelRatio(0), 1);
});
