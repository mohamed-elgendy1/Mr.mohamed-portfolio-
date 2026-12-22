import {
  MONTH_NAMES_AR,
  MONTH_NAMES_EN,
  buildCalendarMonth,
  getAnalogClockAngles,
  getDigitalClockParts,
} from './timeCalendarMath';
import type { Language } from '../types/portfolio';
import type { SimRoomId } from './simulationLogic';

export interface DiegeticWindowQuad {
  points: [number, number][];
  hasMoon?: boolean;
  /** Optional explicit world-percent [x, y] center for the crescent moon inside steeply sloped panes. */
  moonAt?: [number, number];
}

export interface DiegeticLampGlow {
  x: number;
  y: number;
  radiusPct: number;
  innerColor: string;
  outerColor: string;
  coreColor?: string;
}

export interface RoomAtmosphereDef {
  windows: DiegeticWindowQuad[];
  lamps: DiegeticLampGlow[];
  /** Warm interior shadow color tint at full night (0..1 mix) */
  nightVeilAlpha: number;
}

/** Generates a smooth semi-elliptical arched window polygon inside world percentages (0..100). */
function buildArchWindowPoints(
  left: number,
  right: number,
  apexY: number,
  springY: number,
  bottomPoints: [number, number][],
  steps = 14
): [number, number][] {
  const cx = (left + right) / 2;
  const rx = (right - left) / 2;
  const ry = springY - apexY;
  const arch: [number, number][] = [];
  for (let i = 0; i <= steps; i += 1) {
    const theta = Math.PI - (i / steps) * Math.PI;
    arch.push([
      Number((cx + Math.cos(theta) * rx).toFixed(2)),
      Number((springY - Math.sin(theta) * ry).toFixed(2)),
    ]);
  }
  return [...arch, ...bottomPoints];
}

/**
 * Exact window polygons & practical lamp coordinates in world percentage coordinates (0..100)
 * matching our 5 curated 16:9 hand-painted v3 studio rooms.
 */
export const ROOM_ATMOSPHERE: Record<SimRoomId, RoomAtmosphereDef> = {
  hub: {
    windows: [
      {
        // Left outer clerestory glass strictly inside v4 walnut reveal & sloped sill
        points: [
          [4.3, 0],
          [10.7, 0],
          [10.7, 10.6],
          [4.3, 4.2],
        ],
      },
      {
        // Left inner clerestory glass matching exact perspective-sloped top & bottom timber frames
        points: [
          [12.6, 1.3],
          [16.5, 5.1],
          [16.5, 16.0],
          [12.6, 12.5],
        ],
      },
      {
        // Right inner clerestory glass with crescent moon framed cleanly inside the pane
        points: [
          [83.5, 5.1],
          [87.4, 1.3],
          [87.4, 12.5],
          [83.5, 16.0],
        ],
        hasMoon: true,
        moonAt: [85.4, 8.2],
      },
      {
        // Right outer clerestory glass strictly inside v4 walnut reveal & sloped sill
        points: [
          [89.2, 0],
          [95.7, 0],
          [95.7, 4.2],
          [89.2, 10.6],
        ],
      },
    ],
    lamps: [
      {
        // Central traditional Egyptian brass & frosted-glass ceiling pendant lamp
        x: 49.4,
        y: 27.7,
        radiusPct: 44,
        innerColor: 'rgba(255, 208, 122, 0.36)',
        outerColor: 'rgba(255, 172, 78, 0)',
        coreColor: 'rgba(255, 240, 192, 0.48)',
      },
      {
        // Warm overhead spill illuminating Mohamed Alaa, sofa, prayer rug, and coffee table
        x: 49.5,
        y: 59,
        radiusPct: 36,
        innerColor: 'rgba(255, 210, 126, 0.24)',
        outerColor: 'rgba(255, 182, 92, 0)',
      },
      {
        // Cozy warm doorway spill from Mathematics Room
        x: 8.5,
        y: 52,
        radiusPct: 18,
        innerColor: 'rgba(255, 198, 114, 0.22)',
        outerColor: 'rgba(255, 178, 86, 0)',
      },
      {
        // Subtle gallery spill from Design Studio
        x: 29.5,
        y: 49,
        radiusPct: 17,
        innerColor: 'rgba(255, 214, 146, 0.16)',
        outerColor: 'rgba(255, 188, 104, 0)',
      },
      {
        // Warm amber reading glow from Library doorway
        x: 70.5,
        y: 49,
        radiusPct: 20,
        innerColor: 'rgba(255, 196, 108, 0.28)',
        outerColor: 'rgba(255, 174, 80, 0)',
      },
      {
        // Soft desk lamp spill from Tech & AI Studio doorway
        x: 92.5,
        y: 54,
        radiusPct: 19,
        innerColor: 'rgba(255, 202, 114, 0.24)',
        outerColor: 'rgba(255, 180, 88, 0)',
      },
    ],
    nightVeilAlpha: 0.64,
  },
  math: {
    windows: [
      {
        // Main olive-hill recessed window strictly inside v3 walnut reveal & sill
        points: [
          [62.3, 17.8],
          [73.6, 14.5],
          [73.6, 59.7],
          [62.3, 58.6],
        ],
        hasMoon: true,
      },
    ],
    lamps: [
      {
        x: 50.4,
        y: 22,
        radiusPct: 38,
        innerColor: 'rgba(255, 214, 128, 0.42)',
        outerColor: 'rgba(255, 190, 90, 0)',
        coreColor: 'rgba(255, 240, 190, 0.52)',
      },
      {
        x: 52,
        y: 72,
        radiusPct: 28,
        innerColor: 'rgba(255, 214, 136, 0.24)',
        outerColor: 'rgba(255, 186, 94, 0)',
      },
    ],
    nightVeilAlpha: 0.66,
  },
  tech: {
    windows: [
      {
        // Left glass pane strictly inside v3 recessed walnut frame & sloped top lintel
        points: [
          [84.6, 5.4],
          [91.5, 0],
          [95.0, 0],
          [95.0, 52.8],
          [84.6, 50.8],
        ],
        hasMoon: true,
      },
      {
        // Right glass pane strictly right of center wooden mullion & brass latch
        points: [
          [96.9, 0],
          [100, 0],
          [100, 54.0],
          [96.9, 53.3],
        ],
      },
    ],
    lamps: [
      {
        x: 37.2,
        y: 37.8,
        radiusPct: 32,
        innerColor: 'rgba(255, 208, 118, 0.46)',
        outerColor: 'rgba(255, 180, 82, 0)',
        coreColor: 'rgba(255, 242, 198, 0.65)',
      },
      {
        x: 52.2,
        y: 53.5,
        radiusPct: 18,
        innerColor: 'rgba(155, 205, 255, 0.22)',
        outerColor: 'rgba(110, 165, 240, 0)',
      },
    ],
    nightVeilAlpha: 0.66,
  },
  design: {
    windows: [
      {
        // Left foreground sunlit window strictly inside v3 timber reveal
        points: [
          [0, 0],
          [9.8, 0],
          [9.8, 70.6],
          [0, 77.6],
        ],
        hasMoon: true,
      },
      {
        // Mid gallery window in perspective, hugging the white storyboard canvas edge cleanly
        points: [
          [18.0, 5.0],
          [22.9, 12.8],
          [22.9, 34.2],
          [22.3, 34.2],
          [23.0, 57.2],
          [18.0, 63.0],
        ],
      },
    ],
    lamps: [
      {
        x: 45,
        y: 28,
        radiusPct: 26,
        innerColor: 'rgba(255, 218, 148, 0.34)',
        outerColor: 'rgba(255, 190, 102, 0)',
        coreColor: 'rgba(255, 244, 214, 0.42)',
      },
      {
        x: 62,
        y: 28,
        radiusPct: 26,
        innerColor: 'rgba(255, 218, 148, 0.34)',
        outerColor: 'rgba(255, 190, 102, 0)',
        coreColor: 'rgba(255, 244, 214, 0.42)',
      },
    ],
    nightVeilAlpha: 0.65,
  },
  library: {
    windows: [
      {
        // Left arched window strictly inside v3 arch glass and behind cognac armchair top
        points: buildArchWindowPoints(35.6, 42.8, 27.6, 35.0, [
          [42.8, 54.6],
          [42.2, 52.6],
          [36.3, 52.9],
          [35.6, 54.8],
        ]),
      },
      {
        // Center arched window strictly inside v3 arch glass down to window sill
        points: buildArchWindowPoints(
          46.5,
          53.6,
          27.6,
          35.0,
          [
            [53.6, 55.2],
            [46.5, 55.2],
          ]
        ),
        hasMoon: true,
      },
      {
        // Right arched window strictly inside v3 arch glass and behind cognac armchair top
        points: buildArchWindowPoints(57.1, 64.2, 27.6, 35.0, [
          [64.2, 54.8],
          [63.5, 52.8],
          [57.6, 52.8],
          [57.1, 54.8],
        ]),
      },
      {
        // Doorway left partial arched window inside v3 timber reveal above sofa
        points: [
          [9.5, 27.8],
          [10.2, 28.6],
          [10.8, 30.2],
          [11.2, 32.0],
          [11.4, 34.0],
          [11.4, 51.8],
          [9.5, 51.8],
        ],
      },
      {
        // Doorway right arched window inside v3 arch frame above sofa
        points: [
          [15.8, 34.2],
          [16.1, 31.6],
          [16.7, 29.7],
          [17.6, 28.4],
          [18.8, 27.8],
          [19.9, 28.1],
          [19.9, 52.0],
          [15.8, 52.0],
        ],
      },
    ],
    lamps: [
      {
        x: 79.2,
        y: 62.5,
        radiusPct: 34,
        innerColor: 'rgba(255, 212, 122, 0.48)',
        outerColor: 'rgba(255, 180, 78, 0)',
        coreColor: 'rgba(255, 244, 200, 0.58)',
      },
      {
        x: 50,
        y: 80,
        radiusPct: 24,
        innerColor: 'rgba(255, 206, 122, 0.22)',
        outerColor: 'rgba(255, 178, 86, 0)',
      },
    ],
    nightVeilAlpha: 0.67,
  },
};

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Draws the starry twilight sky, twinkling stars, subtle crescent moon,
 * twilight grading veil, and warm practical lamp pools directly onto the
 * illustrated world canvas so Day and Night stay 100% pixel-aligned with zero
 * duplicated props.
 */
export interface NightAtmosphereOptions {
  /** 0..1 illumination mix for the interactive Tech & AI Studio brass desk lamp */
  techLampOnMix?: number;
}

export function drawNightAtmosphere(
  ctx: CanvasRenderingContext2D,
  roomId: SimRoomId,
  camTx: number,
  camTy: number,
  drawW: number,
  drawH: number,
  nightMix: number,
  nowMs: number,
  prefersReduced: boolean,
  options?: NightAtmosphereOptions
): void {
  if (nightMix <= 0.005) return;
  const atm = ROOM_ATMOSPHERE[roomId];
  const techLampMix = options?.techLampOnMix ?? 1;
  const worldToScreen = (xp: number, yp: number) => ({
    x: camTx + (xp / 100) * drawW,
    y: camTy + (yp / 100) * drawH,
  });

  // 1) Grade interior architecture FIRST into a natural twilight atmosphere (keeps ink outlines crisp!)
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = `rgba(38, 52, 88, ${atm.nightVeilAlpha * nightMix})`;
  ctx.fillRect(camTx, camTy, drawW, drawH);
  ctx.restore();

  // Gentle midnight ambient lift around edges without crushing foreground detail
  ctx.save();
  const edgeGrad = ctx.createRadialGradient(
    camTx + drawW * 0.5,
    camTy + drawH * 0.48,
    drawW * 0.18,
    camTx + drawW * 0.5,
    camTy + drawH * 0.5,
    drawW * 0.72
  );
  edgeGrad.addColorStop(0, `rgba(12, 20, 40, ${0.06 * nightMix})`);
  edgeGrad.addColorStop(1, `rgba(8, 14, 30, ${0.26 * nightMix})`);
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(camTx, camTy, drawW, drawH);
  ctx.restore();

  // Gently soften the baked daytime clerestory sunbeams on the lounge upper-left wall at night
  if (roomId === 'hub') {
    const beamOrigin = worldToScreen(35, 24);
    const beamR = drawW * 0.28;
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    const wallCool = ctx.createRadialGradient(
      beamOrigin.x,
      beamOrigin.y,
      beamR * 0.1,
      beamOrigin.x,
      beamOrigin.y,
      beamR
    );
    wallCool.addColorStop(0, `rgba(165, 178, 208, ${0.36 * nightMix})`);
    wallCool.addColorStop(1, 'rgba(165, 178, 208, 0)');
    ctx.fillStyle = wallCool;
    ctx.beginPath();
    ctx.arc(beamOrigin.x, beamOrigin.y, beamR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 2) Render crisp UN-MUDDIED starry night sky, glowing crescent moon & cool moonlight glass wash
  // strictly inside each room's exact window polygons AFTER interior grading so stars stay luminous!
  for (let wi = 0; wi < atm.windows.length; wi++) {
    const win = atm.windows[wi];
    if (win.points.length < 3) continue;

    ctx.save();
    ctx.beginPath();
    const p0 = worldToScreen(win.points[0][0], win.points[0][1]);
    ctx.moveTo(p0.x, p0.y);
    let minX = p0.x;
    let maxX = p0.x;
    let minY = p0.y;
    let maxY = p0.y;
    for (let i = 1; i < win.points.length; i++) {
      const p = worldToScreen(win.points[i][0], win.points[i][1]);
      ctx.lineTo(p.x, p.y);
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    ctx.closePath();
    ctx.clip();

    // Rich deep indigo-to-twilight-horizon sky gradient (translucent low down so dark hills/trees remain visible)
    const skyGrad = ctx.createLinearGradient(0, minY, 0, maxY);
    skyGrad.addColorStop(0, `rgba(8, 17, 42, ${0.90 * nightMix})`);
    skyGrad.addColorStop(0.5, `rgba(17, 34, 72, ${0.80 * nightMix})`);
    skyGrad.addColorStop(0.82, `rgba(26, 44, 82, ${0.60 * nightMix})`);
    skyGrad.addColorStop(1, `rgba(22, 36, 66, ${0.46 * nightMix})`);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(minX, minY, maxX - minX, maxY - minY);

    // Subtle twinkling stars in upper sky area
    const winW = Math.max(1, maxX - minX);
    const winH = Math.max(1, maxY - minY);
    const starCount = Math.min(28, Math.max(9, Math.round((winW * winH) / 980)));
    for (let s = 0; s < starCount; s++) {
      const seed = (wi + 1) * 100 + s * 7.3;
      const sx = minX + seededRandom(seed) * winW;
      const sy = minY + seededRandom(seed + 1) * winH * 0.64;
      const r = 0.7 + seededRandom(seed + 2) * 1.15;
      const twinkle = prefersReduced
        ? 0.88
        : 0.48 + 0.52 * (0.5 + 0.5 * Math.sin(nowMs * 0.0022 + seed * 3.1));
      ctx.fillStyle = `rgba(255, 248, 222, ${twinkle * nightMix * 0.96})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft glowing crescent moon with delicate cool halo on the primary sky window
    if (win.hasMoon && winW > 18 && winH > 18) {
      const explicit = win.moonAt ? worldToScreen(win.moonAt[0], win.moonAt[1]) : null;
      const mx = explicit ? explicit.x : minX + winW * 0.66;
      const my = explicit ? explicit.y : minY + winH * 0.25;
      const mr = Math.max(4.5, Math.min(13, Math.min(winW, winH) * 0.14));

      const halo = ctx.createRadialGradient(mx, my, mr * 0.2, mx, my, mr * 3.4);
      halo.addColorStop(0, `rgba(218, 232, 255, ${0.30 * nightMix})`);
      halo.addColorStop(1, 'rgba(140, 175, 235, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(mx, my, mr * 3.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(255, 244, 206, ${0.96 * nightMix})`;
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(11, 22, 52, ${0.94 * nightMix})`;
      ctx.beginPath();
      ctx.arc(mx + mr * 0.36, my - mr * 0.14, mr * 0.86, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle cool diagonal glass sheen matching recessed exterior frame
    const sheen = ctx.createLinearGradient(minX, minY, maxX, maxY);
    sheen.addColorStop(0, `rgba(195, 218, 255, ${0.08 * nightMix})`);
    sheen.addColorStop(0.45, 'rgba(195, 218, 255, 0)');
    sheen.addColorStop(1, `rgba(145, 178, 235, ${0.05 * nightMix})`);
    ctx.fillStyle = sheen;
    ctx.fillRect(minX, minY, maxX - minX, maxY - minY);

    ctx.restore();

    // Soft cool moonlight bounce cast onto interior room air directly beneath moon window
    if (win.hasMoon) {
      const mcx = (minX + maxX) * 0.5;
      const mcy = maxY;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const mbR = Math.max(drawW * 0.11, (maxX - minX) * 1.4);
      const mbG = ctx.createRadialGradient(mcx, mcy * 0.88, 0, mcx, mcy, mbR);
      mbG.addColorStop(0, `rgba(140, 178, 238, ${0.14 * nightMix})`);
      mbG.addColorStop(1, 'rgba(100, 140, 210, 0)');
      ctx.fillStyle = mbG;
      ctx.beginPath();
      ctx.arc(mcx, mcy * 0.94, mbR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // 3) Warm tungsten practical lamp light pools radiating onto desks, walls, and floorboards
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let li = 0; li < atm.lamps.length; li++) {
    const lamp = atm.lamps[li];
    // In Tech & AI Studio, the articulated brass desk lamp (index 0) is strictly user-controlled!
    const lampPower = roomId === 'tech' && li === 0 ? techLampMix : 1;
    if (lampPower <= 0.005) continue;

    const sp = worldToScreen(lamp.x, lamp.y);
    const radius = (lamp.radiusPct / 100) * Math.max(drawW, drawH);
    const g = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, radius);
    g.addColorStop(
      0,
      lamp.innerColor.replace(/[\d.]+\)$/, (m) => `${parseFloat(m) * nightMix * lampPower})`)
    );
    g.addColorStop(1, lamp.outerColor);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, radius, 0, Math.PI * 2);
    ctx.fill();

    if (lamp.coreColor) {
      const cr = radius * 0.18;
      const cg = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, cr);
      cg.addColorStop(
        0,
        lamp.coreColor.replace(/[\d.]+\)$/, (m) => `${parseFloat(m) * nightMix * lampPower})`)
      );
      cg.addColorStop(1, 'rgba(255, 224, 150, 0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, cr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Soft glowing frosted-glass dome & downward warm cone for the central Egyptian ceiling pendant lamp
  if (roomId === 'hub') {
    const shade = worldToScreen(49.4, 27.7);
    const shadeR = Math.max(26, drawW * 0.055);
    const sg = ctx.createRadialGradient(shade.x, shade.y, 0, shade.x, shade.y, shadeR);
    sg.addColorStop(0, `rgba(255, 234, 172, ${0.52 * nightMix})`);
    sg.addColorStop(0.55, `rgba(255, 196, 108, ${0.26 * nightMix})`);
    sg.addColorStop(1, 'rgba(255, 172, 76, 0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(shade.x, shade.y, shadeR, 0, Math.PI * 2);
    ctx.fill();

    // Gentle wide chandelier cone illuminating sofa, prayer rug & coffee table
    const cone = ctx.createLinearGradient(shade.x, shade.y, shade.x, shade.y + drawH * 0.48);
    cone.addColorStop(0, `rgba(255, 214, 134, ${0.20 * nightMix})`);
    cone.addColorStop(1, 'rgba(255, 182, 90, 0)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(worldToScreen(46.2, 27.2).x, worldToScreen(46.2, 27.2).y);
    ctx.lineTo(worldToScreen(52.6, 27.2).x, worldToScreen(52.6, 27.2).y);
    ctx.lineTo(worldToScreen(78.0, 86.0).x, worldToScreen(78.0, 86.0).y);
    ctx.lineTo(worldToScreen(24.0, 86.0).x, worldToScreen(24.0, 86.0).y);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draws the interactive articulated Brass Desk Lamp light cone & warm tabletop pool
 * inside the Tech & AI Studio in BOTH Day and Night modes.
 * Switching the lamp OFF softly darkens the desk corner around the unlit shade;
 * switching it ON casts a rich warm tungsten beam across the walnut desk and notebook.
 */
export function drawTechLampLightOverlay(
  ctx: CanvasRenderingContext2D,
  camTx: number,
  camTy: number,
  drawW: number,
  drawH: number,
  lampOnMix: number,
  nightMix: number
): void {
  const pt = (xp: number, yp: number) => ({
    x: camTx + (xp / 100) * drawW,
    y: camTy + (yp / 100) * drawH,
  });

  // Subtle ambient dimming near the bulb mouth when switched OFF so OFF state reads clearly in Day too
  if (lampOnMix < 0.995) {
    const offStrength = (1 - lampOnMix) * (nightMix > 0.5 ? 0.34 : 0.16);
    const bulb = pt(38.6, 39.2);
    const dimR = drawW * 0.2;
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    const dimGrad = ctx.createRadialGradient(bulb.x, bulb.y, 0, bulb.x, bulb.y, dimR);
    dimGrad.addColorStop(0, `rgba(60, 56, 62, ${offStrength})`);
    dimGrad.addColorStop(0.5, `rgba(88, 86, 98, ${offStrength * 0.55})`);
    dimGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = dimGrad;
    ctx.beginPath();
    ctx.arc(bulb.x, bulb.y, dimR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  if (lampOnMix <= 0.005) return;

  const bulb = pt(38.5, 38.6);
  const coneLeft = pt(26.5, 72.5);
  const coneRight = pt(56.5, 68.5);
  const deskSpot = pt(41.5, 64.5);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Directional warm beam falling diagonally from the brass shade onto the desk
  const coneGrad = ctx.createLinearGradient(bulb.x, bulb.y, deskSpot.x, deskSpot.y);
  const beamAlpha = (nightMix * 0.44 + (1 - nightMix) * 0.28) * lampOnMix;
  coneGrad.addColorStop(0, `rgba(255, 236, 174, ${beamAlpha})`);
  coneGrad.addColorStop(0.45, `rgba(255, 210, 126, ${beamAlpha * 0.52})`);
  coneGrad.addColorStop(1, 'rgba(255, 194, 102, 0)');

  ctx.fillStyle = coneGrad;
  ctx.beginPath();
  ctx.moveTo(pt(35.8, 39.2).x, pt(35.8, 39.2).y);
  ctx.lineTo(pt(41.2, 36.6).x, pt(41.2, 36.6).y);
  ctx.lineTo(coneRight.x, coneRight.y);
  ctx.lineTo(coneLeft.x, coneLeft.y);
  ctx.closePath();
  ctx.fill();

  // Soft warm oval light spill across the walnut tabletop & cream notebook
  const poolR = drawW * 0.14;
  ctx.save();
  ctx.translate(deskSpot.x, deskSpot.y);
  ctx.scale(1.35, 0.48);
  const poolGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, poolR);
  const poolAlpha = (nightMix * 0.36 + (1 - nightMix) * 0.22) * lampOnMix;
  poolGrad.addColorStop(0, `rgba(255, 226, 152, ${poolAlpha})`);
  poolGrad.addColorStop(0.6, `rgba(255, 196, 106, ${poolAlpha * 0.42})`);
  poolGrad.addColorStop(1, 'rgba(255, 190, 96, 0)');
  ctx.fillStyle = poolGrad;
  ctx.beginPath();
  ctx.arc(0, 0, poolR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Bright warm glowing bulb filament core inside the brass shade
  const coreR = Math.max(10, drawW * 0.026);
  const coreGrad = ctx.createRadialGradient(bulb.x, bulb.y, 0, bulb.x, bulb.y, coreR);
  coreGrad.addColorStop(0, `rgba(255, 250, 222, ${(0.88 * lampOnMix)})`);
  coreGrad.addColorStop(0.45, `rgba(255, 218, 134, ${(0.52 * lampOnMix)})`);
  coreGrad.addColorStop(1, 'rgba(255, 198, 108, 0)');
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.arc(bulb.x, bulb.y, coreR, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draws the interactive Main Lounge arched brass floor lamp ON/OFF illumination
 * without neon or harsh bloom. Works smoothly in both Day and Night modes:
 * switching OFF softly shades the lamp hood and adjacent sofa corner; switching ON
 * casts a gentle, natural warm tungsten pool onto the sofa, sketchbook, and coffee table.
 */
export function drawHubFloorLampOverlay(
  ctx: CanvasRenderingContext2D,
  camTx: number,
  camTy: number,
  drawW: number,
  drawH: number,
  lampOnMix: number,
  nightMix: number
): void {
  const pt = (xp: number, yp: number) => ({
    x: camTx + (xp / 100) * drawW,
    y: camTy + (yp / 100) * drawH,
  });

  const shade = pt(50.0, 26.6);

  // When switched OFF, gently dim the central frosted-glass pendant & overhead lounge pool
  if (lampOnMix < 0.995) {
    const offPower = 1 - lampOnMix;
    const dimR = drawW * (nightMix > 0.45 ? 0.42 : 0.16);
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    const dim = ctx.createRadialGradient(shade.x, shade.y + drawH * 0.18, drawW * 0.02, shade.x, shade.y + drawH * 0.18, dimR);
    const alpha = offPower * (nightMix > 0.45 ? 0.56 : 0.14);
    dim.addColorStop(0, `rgba(24, 30, 46, ${alpha})`);
    dim.addColorStop(0.55, `rgba(40, 46, 64, ${alpha * 0.52})`);
    dim.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = dim;
    ctx.beginPath();
    ctx.arc(shade.x, shade.y + drawH * 0.18, dimR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Subtle shadowed glass bowl when OFF
    ctx.save();
    ctx.fillStyle = `rgba(38, 42, 56, ${offPower * (nightMix > 0.45 ? 0.44 : 0.2)})`;
    ctx.beginPath();
    ctx.ellipse(shade.x, shade.y, drawW * 0.024, drawH * 0.026, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  if (lampOnMix <= 0.005) return;

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Soft warm tungsten glow at the frosted-glass Egyptian pendant bowl
  const shadeR = Math.max(24, drawW * 0.052);
  const sg = ctx.createRadialGradient(shade.x, shade.y, 0, shade.x, shade.y, shadeR);
  const shadeAlpha = (nightMix * 0.34 + (1 - nightMix) * 0.12) * lampOnMix;
  sg.addColorStop(0, `rgba(255, 240, 186, ${shadeAlpha})`);
  sg.addColorStop(0.55, `rgba(255, 206, 124, ${shadeAlpha * 0.46})`);
  sg.addColorStop(1, 'rgba(255, 178, 86, 0)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(shade.x, shade.y, shadeR, 0, Math.PI * 2);
  ctx.fill();

  // Wide gentle chandelier beam illuminating sofa, prayer rug, Mohamed & coffee table
  const coneGrad = ctx.createLinearGradient(shade.x, shade.y, shade.x, shade.y + drawH * 0.52);
  const coneAlpha = (nightMix * 0.20 + (1 - nightMix) * 0.08) * lampOnMix;
  coneGrad.addColorStop(0, `rgba(255, 224, 152, ${coneAlpha})`);
  coneGrad.addColorStop(0.55, `rgba(255, 198, 116, ${coneAlpha * 0.42})`);
  coneGrad.addColorStop(1, 'rgba(255, 178, 88, 0)');
  ctx.fillStyle = coneGrad;
  ctx.beginPath();
  ctx.moveTo(pt(46.5, 26.2).x, pt(46.5, 26.2).y);
  ctx.lineTo(pt(53.5, 26.2).x, pt(53.5, 26.2).y);
  ctx.lineTo(pt(78.0, 84.0).x, pt(78.0, 84.0).y);
  ctx.lineTo(pt(24.0, 84.0).x, pt(24.0, 84.0).y);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

/**
 * Draws the brief physical arc of the folded broadsheet newspaper moving smoothly
 * from Mohamed's hands on the sofa down onto the coffee table.
 */
export function drawNewspaperFoldTransition(
  ctx: CanvasRenderingContext2D,
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  width: number,
  progress: number
): void {
  const t = Math.max(0, Math.min(1, progress));
  const eased = 1 - Math.pow(1 - t, 3);
  const arcLift = Math.sin(t * Math.PI) * width * 0.42;
  const x = fromX + (toX - fromX) * eased;
  const y = fromY + (toY - fromY) * eased - arcLift;
  const rot = -0.32 + eased * 0.48;
  const scaleX = 1.25 - eased * 0.35;
  const scaleY = 1.15 - eased * 0.52;
  const h = width * 0.62;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scaleX, scaleY);

  // Soft shadow underneath moving sheet
  ctx.fillStyle = `rgba(34, 24, 14, ${0.22 * (1 - t * 0.3)})`;
  ctx.beginPath();
  ctx.roundRect(-width * 0.46, -h * 0.42 + width * 0.08, width * 0.96, h * 0.9, 3);
  ctx.fill();

  // Authentic uncoated cool-gray newsprint body
  ctx.fillStyle = '#e7e6e1';
  ctx.strokeStyle = '#1f1f1f';
  ctx.lineWidth = Math.max(1.2, width * 0.018);
  ctx.beginPath();
  ctx.roundRect(-width * 0.5, -h * 0.5, width, h, 2);
  ctx.fill();
  ctx.stroke();

  // Miniature masthead & column rules
  ctx.fillStyle = '#141414';
  ctx.fillRect(-width * 0.42, -h * 0.36, width * 0.84, Math.max(2, h * 0.1));
  ctx.fillStyle = 'rgba(42, 34, 26, 0.38)';
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(-width * 0.42, -h * 0.14 + i * h * 0.12, width * 0.38, Math.max(1, h * 0.045));
    ctx.fillRect(width * 0.04, -h * 0.14 + i * h * 0.12, width * 0.38, Math.max(1, h * 0.045));
  }
  ctx.restore();
}

/**
 * Draws the live, hand-inked Brass Analog Wall Clock mounted physically on the
 * sunlit cream plaster wall centered in the Main Lounge.
 * Hour, minute, and second hands sweep smoothly in exact sync with local device time.
 */
export function drawDiegeticAnalogWallClock(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  radius: number,
  now: Date,
  nightMix: number,
  isHovered: boolean
): void {
  const { hourDeg, minuteDeg, secondDeg } = getAnalogClockAngles(now);
  const ink = nightMix > 0.55 ? '#261d14' : '#35271a';

  ctx.save();
  ctx.translate(centerX, centerY);

  // Soft architectural wall contact shadow falling down-right matching Main Lounge morning sun
  ctx.save();
  const shGrad = ctx.createRadialGradient(
    radius * 0.14,
    radius * 0.18,
    radius * 0.55,
    radius * 0.14,
    radius * 0.18,
    radius * 1.24
  );
  shGrad.addColorStop(0, `rgba(42, 30, 18, ${0.30 + nightMix * 0.22})`);
  shGrad.addColorStop(0.75, `rgba(42, 30, 18, ${0.14 + nightMix * 0.10})`);
  shGrad.addColorStop(1, 'rgba(42, 30, 18, 0)');
  ctx.fillStyle = shGrad;
  ctx.beginPath();
  ctx.arc(radius * 0.14, radius * 0.18, radius * 1.24, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Subtle top wall-hook / mounting shadow notch
  ctx.fillStyle = `rgba(38, 28, 18, ${0.28 + nightMix * 0.16})`;
  ctx.beginPath();
  ctx.ellipse(0, -radius * 1.03, radius * 0.11, radius * 0.045, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle warm hover halo when pointer hovers directly over the mounted clock
  if (isHovered) {
    ctx.save();
    ctx.strokeStyle = nightMix > 0.55 ? 'rgba(255, 214, 128, 0.72)' : 'rgba(155, 110, 42, 0.58)';
    ctx.lineWidth = Math.max(1.8, radius * 0.065);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Physical cylindrical brass case side-depth rim (offset slightly down-right)
  const depthGrad = ctx.createLinearGradient(-radius, -radius, radius, radius);
  depthGrad.addColorStop(0, nightMix > 0.5 ? '#5b421c' : '#7b5824');
  depthGrad.addColorStop(1, nightMix > 0.5 ? '#2f200c' : '#4d3514');
  ctx.fillStyle = depthGrad;
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(1.1, radius * 0.036);
  ctx.beginPath();
  ctx.arc(radius * 0.06, radius * 0.075, radius * 1.02, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Front turned-brass bezel face
  const bezelGrad = ctx.createLinearGradient(-radius, -radius, radius, radius);
  bezelGrad.addColorStop(0, nightMix > 0.5 ? '#d0a85b' : '#ebd08f');
  bezelGrad.addColorStop(0.38, nightMix > 0.5 ? '#a47d3b' : '#c79c4f');
  bezelGrad.addColorStop(0.76, nightMix > 0.5 ? '#7c5a26' : '#966d2e');
  bezelGrad.addColorStop(1, nightMix > 0.5 ? '#5e421b' : '#765221');
  ctx.fillStyle = bezelGrad;
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(1.1, radius * 0.038);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cream parchment dial with recessed inner shadow lip
  const faceR = radius * 0.84;
  const faceGrad = ctx.createRadialGradient(-faceR * 0.28, -faceR * 0.28, 0, 0, 0, faceR);
  if (nightMix > 0.5) {
    faceGrad.addColorStop(0, '#f4e6c4');
    faceGrad.addColorStop(0.78, '#dfd0ab');
    faceGrad.addColorStop(1, '#bfae86');
  } else {
    faceGrad.addColorStop(0, '#fdfaf1');
    faceGrad.addColorStop(0.8, '#f4ecda');
    faceGrad.addColorStop(1, '#dfd2b8');
  }
  ctx.fillStyle = faceGrad;
  ctx.strokeStyle = 'rgba(62, 46, 28, 0.55)';
  ctx.lineWidth = Math.max(0.8, radius * 0.022);
  ctx.beginPath();
  ctx.arc(0, 0, faceR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Recessed upper-left rim shadow inside glass dial
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, faceR, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = 'rgba(46, 34, 20, 0.22)';
  ctx.lineWidth = radius * 0.1;
  ctx.beginPath();
  ctx.arc(-radius * 0.035, -radius * 0.035, faceR * 0.99, Math.PI * 0.78, Math.PI * 1.9);
  ctx.stroke();
  ctx.restore();

  // Delicate inner chapter ring
  ctx.strokeStyle = 'rgba(92, 68, 40, 0.28)';
  ctx.lineWidth = Math.max(0.6, radius * 0.014);
  ctx.beginPath();
  ctx.arc(0, 0, faceR * 0.74, 0, Math.PI * 2);
  ctx.stroke();

  // 12 hand-inked tick marks + crisp serif numerals on 12 / 3 / 6 / 9
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const isQuarter = i % 3 === 0;
    const inner = faceR * (isQuarter ? 0.76 : 0.83);
    const outer = faceR * 0.92;
    ctx.strokeStyle = '#312519';
    ctx.lineWidth = Math.max(0.85, radius * (isQuarter ? 0.045 : 0.022));
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(Math.sin(a) * inner, -Math.cos(a) * inner);
    ctx.lineTo(Math.sin(a) * outer, -Math.cos(a) * outer);
    ctx.stroke();
  }

  ctx.fillStyle = '#2d2217';
  ctx.font = `600 ${Math.max(5.5, radius * 0.19)}px "Lora", Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('12', 0, -faceR * 0.56);
  ctx.fillText('3', faceR * 0.58, 0.5);
  ctx.fillText('6', 0, faceR * 0.58);
  ctx.fillText('9', -faceR * 0.58, 0.5);

  // Subtle shadow directly beneath the clock hands on the dial
  const drawHandShadow = (angleDeg: number, backLen: number, frontLen: number, w: number) => {
    ctx.save();
    ctx.translate(radius * 0.025, radius * 0.032);
    ctx.rotate((angleDeg * Math.PI) / 180);
    ctx.strokeStyle = 'rgba(40, 28, 16, 0.18)';
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, backLen);
    ctx.lineTo(0, -frontLen);
    ctx.stroke();
    ctx.restore();
  };

  drawHandShadow(hourDeg, faceR * 0.12, faceR * 0.46, Math.max(1.8, radius * 0.078));
  drawHandShadow(minuteDeg, faceR * 0.15, faceR * 0.69, Math.max(1.3, radius * 0.052));

  // Tapered illustrated hour hand — strictly pivoted from exact (0, 0) center!
  ctx.save();
  ctx.rotate((hourDeg * Math.PI) / 180);
  ctx.fillStyle = '#221a13';
  ctx.beginPath();
  ctx.moveTo(-radius * 0.036, faceR * 0.12);
  ctx.lineTo(-radius * 0.026, -faceR * 0.42);
  ctx.lineTo(0, -faceR * 0.5);
  ctx.lineTo(radius * 0.026, -faceR * 0.42);
  ctx.lineTo(radius * 0.036, faceR * 0.12);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Tapered illustrated minute hand — exact shared (0, 0) pivot!
  ctx.save();
  ctx.rotate((minuteDeg * Math.PI) / 180);
  ctx.fillStyle = '#2e241b';
  ctx.beginPath();
  ctx.moveTo(-radius * 0.024, faceR * 0.15);
  ctx.lineTo(-radius * 0.017, -faceR * 0.65);
  ctx.lineTo(0, -faceR * 0.74);
  ctx.lineTo(radius * 0.017, -faceR * 0.65);
  ctx.lineTo(radius * 0.024, faceR * 0.15);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Fine counterweight vermilion second needle — exact shared (0, 0) pivot!
  ctx.save();
  ctx.rotate((secondDeg * Math.PI) / 180);
  ctx.strokeStyle = '#a8442c';
  ctx.lineWidth = Math.max(0.85, radius * 0.024);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, faceR * 0.24);
  ctx.lineTo(0, -faceR * 0.8);
  ctx.stroke();
  ctx.fillStyle = '#a8442c';
  ctx.beginPath();
  ctx.arc(0, faceR * 0.18, Math.max(1.2, radius * 0.032), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Domed brushed-brass center cap locking all 3 hands with zero gaps
  const pinR = Math.max(2.6, radius * 0.088);
  const pinGrad = ctx.createRadialGradient(-pinR * 0.3, -pinR * 0.3, 0, 0, 0, pinR);
  pinGrad.addColorStop(0, '#f3d893');
  pinGrad.addColorStop(1, '#7a5520');
  ctx.fillStyle = pinGrad;
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(0.7, radius * 0.018);
  ctx.beginPath();
  ctx.arc(0, 0, pinR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Delicate curved window glass specular reflection arc
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
  ctx.lineWidth = Math.max(1, radius * 0.045);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, faceR * 0.82, Math.PI * 1.12, Math.PI * 1.52);
  ctx.stroke();

  ctx.restore();
}

/**
 * Draws ONLY the delicate hand-inked clock ticks, serif numerals, and live ticking
 * hands directly inside the blank cream dial of the painted antique-brass wall clock
 * in hub_day_seated_v12 — making the clock 100% part of the physical room painting.
 */
export function drawClockHandsOnPaintedDial(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  radius: number,
  now: Date,
  nightMix: number,
  isHovered: boolean
): void {
  const { hourDeg, minuteDeg, secondDeg } = getAnalogClockAngles(now);
  const ink = nightMix > 0.5 ? 'rgba(30, 22, 16, 0.90)' : 'rgba(54, 39, 25, 0.88)';
  const softInk = nightMix > 0.5 ? 'rgba(42, 32, 22, 0.65)' : 'rgba(66, 48, 32, 0.56)';

  ctx.save();
  ctx.translate(centerX, centerY);

  // Subtle hover ring directly around the painted clock bezel
  if (isHovered) {
    ctx.save();
    ctx.strokeStyle = nightMix > 0.5 ? 'rgba(255, 214, 128, 0.68)' : 'rgba(255, 131, 64, 0.62)';
    ctx.lineWidth = Math.max(1.6, radius * 0.06);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Clean subtle opaque dial face matching room light to prevent double hands over painted art
  const faceR = radius * 0.94;
  const dialGrad = ctx.createRadialGradient(-faceR * 0.25, -faceR * 0.25, 0, 0, 0, faceR);
  if (nightMix > 0.5) {
    dialGrad.addColorStop(0, '#ded2b8');
    dialGrad.addColorStop(0.82, '#cfc1a4');
    dialGrad.addColorStop(1, '#baaa8a');
  } else {
    dialGrad.addColorStop(0, '#f5eedc');
    dialGrad.addColorStop(0.82, '#ebe0c9');
    dialGrad.addColorStop(1, '#ddd0b6');
  }
  ctx.fillStyle = dialGrad;
  ctx.beginPath();
  ctx.arc(0, 0, faceR, 0, Math.PI * 2);
  ctx.fill();

  // Delicate ink hour tick marks blending seamlessly onto the dial paper
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const isQuarter = i % 3 === 0;
    const inner = radius * (isQuarter ? 0.72 : 0.80);
    const outer = radius * 0.90;
    ctx.strokeStyle = isQuarter ? ink : softInk;
    ctx.lineWidth = Math.max(0.7, radius * (isQuarter ? 0.042 : 0.02));
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(Math.sin(a) * inner, -Math.cos(a) * inner);
    ctx.lineTo(Math.sin(a) * outer, -Math.cos(a) * outer);
    ctx.stroke();
  }

  // Tiny classic serif quarter numerals
  ctx.fillStyle = ink;
  ctx.font = `600 ${Math.max(5.5, radius * 0.21)}px "Lora", Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('12', 0, -radius * 0.54);
  ctx.fillText('3', radius * 0.56, 0.5);
  ctx.fillText('6', 0, radius * 0.56);
  ctx.fillText('9', -radius * 0.56, 0.5);

  // Subtle hand contact shadows across the painted cream paper
  const drawHandShadow = (angleDeg: number, backLen: number, frontLen: number, w: number) => {
    ctx.save();
    ctx.translate(radius * 0.028, radius * 0.036);
    ctx.rotate((angleDeg * Math.PI) / 180);
    ctx.strokeStyle = `rgba(38, 26, 16, ${0.14 + nightMix * 0.08})`;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, backLen);
    ctx.lineTo(0, -frontLen);
    ctx.stroke();
    ctx.restore();
  };
  drawHandShadow(hourDeg, radius * 0.12, radius * 0.48, Math.max(1.6, radius * 0.08));
  drawHandShadow(minuteDeg, radius * 0.14, radius * 0.68, Math.max(1.2, radius * 0.055));

  // Tapered sepia-ink hour hand
  ctx.save();
  ctx.rotate((hourDeg * Math.PI) / 180);
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.moveTo(-radius * 0.038, radius * 0.12);
  ctx.lineTo(-radius * 0.024, -radius * 0.42);
  ctx.lineTo(0, -radius * 0.51);
  ctx.lineTo(radius * 0.024, -radius * 0.42);
  ctx.lineTo(radius * 0.038, radius * 0.12);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Tapered sepia-ink minute hand
  ctx.save();
  ctx.rotate((minuteDeg * Math.PI) / 180);
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.moveTo(-radius * 0.026, radius * 0.14);
  ctx.lineTo(-radius * 0.016, -radius * 0.64);
  ctx.lineTo(0, -radius * 0.72);
  ctx.lineTo(radius * 0.016, -radius * 0.64);
  ctx.lineTo(radius * 0.026, radius * 0.14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Fine muted terracotta-ink second needle
  ctx.save();
  ctx.rotate((secondDeg * Math.PI) / 180);
  ctx.strokeStyle = nightMix > 0.5 ? 'rgba(196, 86, 56, 0.85)' : 'rgba(154, 62, 40, 0.88)';
  ctx.lineWidth = Math.max(0.75, radius * 0.024);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, radius * 0.22);
  ctx.lineTo(0, -radius * 0.76);
  ctx.stroke();
  ctx.restore();

  // Tiny painted brass center cap
  const pinR = Math.max(2, radius * 0.075);
  ctx.fillStyle = nightMix > 0.5 ? '#c49b50' : '#b2873c';
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(0.65, radius * 0.02);
  ctx.beginPath();
  ctx.arc(0, 0, pinR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

/**
 * Draws the live walnut & matte-charcoal Digital Desk Clock resting physically on the
 * Tech & AI Studio desk in perspective with real updating 12-hour AM/PM time.
 */
export function drawDiegeticDigitalDeskClock(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  width: number,
  now: Date,
  nightMix: number,
  isHovered: boolean
): void {
  const height = width * 0.5;
  const parts = getDigitalClockParts(now);

  ctx.save();
  ctx.translate(centerX, centerY);
  // Subtle natural desk perspective tilt matching the walnut desk angle
  ctx.transform(1, -0.05, -0.06, 1, 0, 0);

  // Soft grounding shadow on the walnut tabletop
  ctx.fillStyle = `rgba(24, 16, 10, ${0.34 + nightMix * 0.24})`;
  ctx.beginPath();
  ctx.ellipse(width * 0.04, height * 0.46, width * 0.56, height * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();

  if (isHovered) {
    ctx.strokeStyle = nightMix > 0.5 ? 'rgba(255, 214, 128, 0.78)' : 'rgba(155, 110, 42, 0.65)';
    ctx.lineWidth = Math.max(1.8, width * 0.03);
    ctx.beginPath();
    ctx.roundRect(-width * 0.54, -height * 0.54, width * 1.08, height * 1.08, width * 0.1);
    ctx.stroke();
  }

  // Hand-inked wooden & brass tabletop housing
  const woodGrad = ctx.createLinearGradient(0, -height * 0.5, 0, height * 0.5);
  woodGrad.addColorStop(0, nightMix > 0.5 ? '#5c4128' : '#a87d52');
  woodGrad.addColorStop(1, nightMix > 0.5 ? '#3a2718' : '#735131');
  ctx.fillStyle = woodGrad;
  ctx.strokeStyle = '#241a12';
  ctx.lineWidth = Math.max(1.1, width * 0.02);
  ctx.beginPath();
  ctx.roundRect(-width * 0.5, -height * 0.5, width, height, width * 0.08);
  ctx.fill();
  ctx.stroke();

  // Recessed matte dark OLED display
  const padX = width * 0.085;
  const padY = height * 0.14;
  ctx.fillStyle = '#141a1f';
  ctx.strokeStyle = '#2f2419';
  ctx.lineWidth = Math.max(0.8, width * 0.014);
  ctx.beginPath();
  ctx.roundRect(
    -width * 0.5 + padX,
    -height * 0.5 + padY,
    width - padX * 2,
    height - padY * 2,
    width * 0.04
  );
  ctx.fill();
  ctx.stroke();

  // Subtle warm glow around digits in Night mode
  if (nightMix > 0.25) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, width * 0.55);
    glow.addColorStop(0, `rgba(255, 198, 108, ${0.26 * nightMix})`);
    glow.addColorStop(1, 'rgba(255, 180, 80, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-width * 0.5, -height * 0.5, width, height);
    ctx.restore();
  }

  // Crisp real local time (HH:MM cleanly separated from :SS & AM/PM)
  const digitColor = nightMix > 0.4 ? '#ffd784' : '#f4d38a';
  ctx.fillStyle = digitColor;
  ctx.textBaseline = 'middle';

  ctx.textAlign = 'center';
  ctx.font = `700 ${Math.max(8, width * 0.205)}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.fillText(`${parts.hours12}:${parts.minutes}`, -width * 0.145, -height * 0.05);

  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.max(5.5, width * 0.095)}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.fillStyle = nightMix > 0.4 ? 'rgba(255,215,132,0.88)' : 'rgba(244,211,138,0.88)';
  ctx.fillText(`:${parts.seconds}`, width * 0.215, -height * 0.13);
  ctx.fillText(parts.period, width * 0.23, height * 0.09);

  // Subtle hairline date strip below the digits
  ctx.textAlign = 'center';
  ctx.font = `500 ${Math.max(5.2, width * 0.08)}px "Inter", system-ui, sans-serif`;
  ctx.fillStyle = 'rgba(218, 224, 232, 0.76)';
  ctx.fillText(
    `${MONTH_NAMES_EN[now.getMonth()].slice(0, 3).toUpperCase()} ${now.getDate()}`,
    -width * 0.04,
    height * 0.26
  );

  ctx.restore();
}

/**
 * Draws the live, hand-inked Open Paper Desk Calendar resting physically on the
 * sunlit right corner of the Mathematics Drafting Room oak table in true perspective.
 * Displays the real current month, year, weekday alignment, and highlighted today!
 */
export function drawDiegeticDeskCalendar(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  width: number,
  now: Date,
  nightMix: number,
  isHovered: boolean,
  lang: Language = 'en'
): void {
  const height = width * 0.84;
  const view = buildCalendarMonth(now.getFullYear(), now.getMonth(), now);
  const isRtl = lang === 'ar';
  const shortDays = isRtl
    ? ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س']
    : ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const monthLabel = isRtl
    ? `${MONTH_NAMES_AR[now.getMonth()]} ${now.getFullYear()}`
    : `${MONTH_NAMES_EN[now.getMonth()].toUpperCase()} ${now.getFullYear()}`;
  const ink = '#332518';

  ctx.save();
  ctx.translate(centerX, centerY);

  // Soft realistic cast shadow resting firmly on the oak drafting table grain
  ctx.save();
  ctx.fillStyle = `rgba(34, 22, 12, ${0.28 + nightMix * 0.22})`;
  ctx.beginPath();
  ctx.moveTo(-width * 0.56, height * 0.28);
  ctx.lineTo(width * 0.48, height * 0.12);
  ctx.lineTo(width * 0.62, height * 0.34);
  ctx.lineTo(-width * 0.42, height * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Visible dark walnut/linen A-frame back easel support stand (gives true physical standing depth!)
  ctx.save();
  ctx.fillStyle = nightMix > 0.5 ? '#463322' : '#6f5134';
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(1, width * 0.012);
  ctx.beginPath();
  ctx.moveTo(width * 0.36, -height * 0.44);
  ctx.lineTo(width * 0.56, height * 0.18);
  ctx.lineTo(width * 0.42, height * 0.26);
  ctx.lineTo(width * 0.22, -height * 0.36);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Grounded bottom oak tray lip of the easel stand
  ctx.fillStyle = nightMix > 0.5 ? '#553d28' : '#8d6844';
  ctx.beginPath();
  ctx.moveTo(-width * 0.54, height * 0.34);
  ctx.lineTo(width * 0.46, height * 0.22);
  ctx.lineTo(width * 0.52, height * 0.3);
  ctx.lineTo(-width * 0.49, height * 0.42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Front upright tilted calendar card matching exact perspective of the oak drafting table
  ctx.transform(0.98, -0.115, -0.13, 0.85, 0, -height * 0.045);

  if (isHovered) {
    ctx.strokeStyle = nightMix > 0.5 ? 'rgba(255, 214, 128, 0.78)' : 'rgba(145, 98, 28, 0.72)';
    ctx.lineWidth = Math.max(2, width * 0.025);
    ctx.beginPath();
    ctx.roundRect(-width * 0.55, -height * 0.55, width * 1.12, height * 1.12, width * 0.055);
    ctx.stroke();
  }

  // Thick layered paper stack side-edges visible on the right edge (physical sheet depth!)
  for (let layer = 3; layer >= 1; layer--) {
    ctx.fillStyle =
      layer % 2 === 0
        ? nightMix > 0.5
          ? '#cbbba0'
          : '#e5dac3'
        : nightMix > 0.5
          ? '#b8a78c'
          : '#d6c8ad';
    ctx.strokeStyle = 'rgba(54, 40, 26, 0.5)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.roundRect(
      -width * 0.5 + layer * width * 0.015,
      -height * 0.5 + layer * height * 0.014,
      width,
      height,
      width * 0.028
    );
    ctx.fill();
    ctx.stroke();
  }

  // Top cream archival linen backing board
  ctx.fillStyle = nightMix > 0.5 ? '#59422b' : '#7b5c3b';
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(1.1, width * 0.014);
  ctx.beginPath();
  ctx.roundRect(-width * 0.5, -height * 0.5, width, height, width * 0.032);
  ctx.fill();
  ctx.stroke();

  // Warm cream top calendar leaf
  const pad = width * 0.038;
  ctx.fillStyle = nightMix > 0.5 ? '#e8dac0' : '#fcf8ee';
  ctx.strokeStyle = 'rgba(84, 66, 46, 0.65)';
  ctx.lineWidth = Math.max(0.75, width * 0.009);
  ctx.beginPath();
  ctx.roundRect(
    -width * 0.5 + pad,
    -height * 0.5 + pad,
    width - pad * 2,
    height - pad * 2,
    width * 0.02
  );
  ctx.fill();
  ctx.stroke();

  // Subtle folded top forest-green month banner
  const barH = height * 0.2;
  ctx.fillStyle = '#244032';
  ctx.fillRect(-width * 0.5 + pad, -height * 0.5 + pad, width - pad * 2, barH);

  // Double-loop brass spiral wire binding along top ridge with delicate drop shadows
  for (let r = 0; r < 6; r++) {
    const rx = -width * 0.36 + r * (width * 0.144);
    ctx.fillStyle = 'rgba(30, 20, 12, 0.34)';
    ctx.beginPath();
    ctx.ellipse(rx, -height * 0.435, width * 0.022, height * 0.022, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#dfba6a';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.roundRect(rx - width * 0.016, -height * 0.535, width * 0.032, height * 0.1, 2.5);
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = '#f8f2e4';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${Math.max(6.2, width * 0.088)}px ${isRtl ? '"IBM Plex Sans Arabic", sans-serif' : '"Lora", Georgia, serif'}`;
  ctx.fillText(monthLabel, 0, -height * 0.5 + pad + barH * 0.58);

  // Weekday headers (RTL column order in Arabic mode)
  const gridLeft = -width * 0.43;
  const gridW = width * 0.86;
  const colW = gridW / 7;
  const wdY = -height * 0.5 + pad + barH + height * 0.07;
  ctx.fillStyle = '#8b6428';
  ctx.font = `700 ${Math.max(4.5, width * 0.052)}px ${isRtl ? '"IBM Plex Sans Arabic", sans-serif' : '"Inter", system-ui, sans-serif'}`;
  for (let c = 0; c < 7; c++) {
    const drawCol = isRtl ? 6 - c : c;
    ctx.fillText(shortDays[c], gridLeft + colW * (drawCol + 0.5), wdY);
  }

  // Crisp full aligned monthly grid with generous bottom margin so 6-row months never clip!
  const gridTop = wdY + height * 0.048;
  const leafBottom = height * 0.5 - pad - height * 0.048;
  const gridH = Math.max(20, leafBottom - gridTop);
  const rowCount = Math.ceil(view.cells.length / 7);
  const rowH = gridH / rowCount;
  const cellFontPx = Math.max(4.2, Math.min(width * 0.054, rowH * 0.66));

  ctx.font = `600 ${cellFontPx}px "Inter", system-ui, sans-serif`;
  for (let idx = 0; idx < view.cells.length; idx++) {
    const cell = view.cells[idx];
    const row = Math.floor(idx / 7);
    const col = isRtl ? 6 - (idx % 7) : idx % 7;
    const cx = gridLeft + colW * (col + 0.5);
    const cy = gridTop + rowH * (row + 0.5);

    if (cell.isToday) {
      ctx.fillStyle = '#c8892e';
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(colW, rowH) * 0.44, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#181108';
    } else if (cell.inCurrentMonth) {
      ctx.fillStyle = '#261e16';
    } else {
      ctx.fillStyle = 'rgba(110, 96, 78, 0.34)';
    }
    ctx.fillText(String(cell.day), cx, cy + 0.35);
  }

  ctx.restore();
}

/**
 * Draws the live desk flip calendar modeled directly on the user's reference photo:
 * matte black rectangular base, brushed-brass rounded wire arch frame, delicate brass
 * wire bicycle with front basket and two balloons tied to the upper rail on the left,
 * and three white hanging flip cards on brass rings showing live DD + vertical MMM.
 * No explanatory or poetic text appears beneath the calendar.
 */
export function drawDiegeticBicycleCalendar(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  width: number,
  now: Date,
  nightMix: number,
  isHovered: boolean
): void {
  const height = width * 0.56;
  const dayStr = String(now.getDate()).padStart(2, '0');
  const monthAbbr = MONTH_NAMES_EN[now.getMonth()].slice(0, 3).toUpperCase();
  const baseH = height * 0.14;
  const baseY = height * 0.36;

  ctx.save();
  ctx.translate(centerX, centerY);
  // Natural subtle perspective aligning with the right corner of the oak drafting desk
  ctx.transform(1, -0.075, -0.04, 1, 0, 0);

  // Soft realistic contact shadow on oak desk
  ctx.save();
  ctx.fillStyle = `rgba(28, 19, 10, ${0.30 + nightMix * 0.22})`;
  ctx.beginPath();
  ctx.ellipse(width * 0.02, baseY + baseH * 0.85, width * 0.54, baseH * 0.72, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (isHovered) {
    ctx.save();
    ctx.strokeStyle = nightMix > 0.5 ? 'rgba(255, 214, 128, 0.78)' : 'rgba(155, 108, 36, 0.68)';
    ctx.lineWidth = Math.max(1.8, width * 0.02);
    ctx.beginPath();
    ctx.roundRect(-width * 0.53, -height * 0.49, width * 1.06, height * 0.99, width * 0.06);
    ctx.stroke();
    ctx.restore();
  }

  // Matte black rectangular flat wooden/metal base with front beveled edge
  const baseGrad = ctx.createLinearGradient(0, baseY - baseH * 0.35, 0, baseY + baseH * 0.75);
  baseGrad.addColorStop(0, nightMix > 0.5 ? '#26282e' : '#303134');
  baseGrad.addColorStop(0.45, '#191a1d');
  baseGrad.addColorStop(1, '#0e0f11');
  ctx.fillStyle = baseGrad;
  ctx.strokeStyle = '#090a0c';
  ctx.lineWidth = Math.max(0.8, width * 0.008);
  ctx.beginPath();
  ctx.roundRect(-width * 0.49, baseY - baseH * 0.32, width * 0.98, baseH * 1.02, width * 0.022);
  ctx.fill();
  ctx.stroke();

  // Top surface sheen of matte black base
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(-width * 0.46, baseY - baseH * 0.24, width * 0.92, Math.max(1, baseH * 0.16));

  // Brushed brass wire arch frame (matches photo)
  const brass = nightMix > 0.5 ? '#cfa75d' : '#b89448';
  const brassHi = nightMix > 0.5 ? '#ecd08c' : '#dec074';
  const frameL = -width * 0.39;
  const frameR = width * 0.39;
  const frameTop = -height * 0.36;
  const cornerR = width * 0.075;

  const frameGrad = ctx.createLinearGradient(frameL, frameTop, frameR, baseY);
  frameGrad.addColorStop(0, brassHi);
  frameGrad.addColorStop(0.5, brass);
  frameGrad.addColorStop(1, '#7e6028');

  ctx.strokeStyle = '#2d2112';
  ctx.lineWidth = Math.max(2.6, width * 0.031);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(frameL, baseY - baseH * 0.2);
  ctx.lineTo(frameL, frameTop + cornerR);
  ctx.quadraticCurveTo(frameL, frameTop, frameL + cornerR, frameTop);
  ctx.lineTo(frameR - cornerR, frameTop);
  ctx.quadraticCurveTo(frameR, frameTop, frameR, frameTop + cornerR);
  ctx.lineTo(frameR, baseY - baseH * 0.2);
  ctx.stroke();

  ctx.strokeStyle = frameGrad;
  ctx.lineWidth = Math.max(1.8, width * 0.022);
  ctx.stroke();

  // Left-side delicate brass wire vintage bicycle silhouette + front basket + two balloons
  ctx.save();
  ctx.strokeStyle = brass;
  ctx.fillStyle = brass;
  ctx.lineWidth = Math.max(0.85, width * 0.009);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const wY = baseY - baseH * 0.72;
  const rWheel = width * 0.068;
  const rearX = -width * 0.29;
  const frontX = -width * 0.14;

  // Rear & front wheels
  ctx.beginPath();
  ctx.arc(rearX, wY, rWheel, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(frontX, wY, rWheel, 0, Math.PI * 2);
  ctx.stroke();

  // Simple wire spokes
  for (const wx of [rearX, frontX]) {
    ctx.beginPath();
    ctx.moveTo(wx - rWheel * 0.88, wY);
    ctx.lineTo(wx + rWheel * 0.88, wY);
    ctx.moveTo(wx, wY - rWheel * 0.88);
    ctx.lineTo(wx, wY + rWheel * 0.88);
    ctx.stroke();
  }

  // Bicycle frame, seat & handlebars
  const seatX = -width * 0.255;
  const seatY = wY - rWheel * 1.48;
  const headX = -width * 0.17;
  const headY = wY - rWheel * 1.56;
  ctx.beginPath();
  ctx.moveTo(rearX, wY);
  ctx.lineTo(seatX + width * 0.02, wY + rWheel * 0.05);
  ctx.lineTo(frontX - width * 0.03, wY - rWheel * 1.1);
  ctx.lineTo(seatX + width * 0.005, seatY + rWheel * 0.3);
  ctx.closePath();
  ctx.moveTo(frontX, wY);
  ctx.lineTo(headX, headY);
  ctx.moveTo(headX - width * 0.02, headY - rWheel * 0.18);
  ctx.lineTo(headX + width * 0.025, headY - rWheel * 0.12);
  ctx.moveTo(seatX - width * 0.022, seatY);
  ctx.lineTo(seatX + width * 0.026, seatY);
  ctx.stroke();

  // Small front basket
  const basketX = headX + width * 0.022;
  const basketY = headY + rWheel * 0.36;
  ctx.fillStyle = brassHi;
  ctx.beginPath();
  ctx.moveTo(basketX - width * 0.024, basketY);
  ctx.lineTo(basketX + width * 0.028, basketY);
  ctx.lineTo(basketX + width * 0.02, basketY + rWheel * 0.65);
  ctx.lineTo(basketX - width * 0.016, basketY + rWheel * 0.65);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Two delicate balloon strings rising from the basket to the top rail with oval brass balloons
  const b1X = -width * 0.16;
  const b2X = -width * 0.09;
  const bY = frameTop + height * 0.03;
  ctx.beginPath();
  ctx.moveTo(basketX + width * 0.002, basketY);
  ctx.quadraticCurveTo(basketX - width * 0.015, -height * 0.08, b1X, bY + height * 0.06);
  ctx.moveTo(basketX + width * 0.014, basketY);
  ctx.quadraticCurveTo(basketX + width * 0.055, -height * 0.09, b2X, bY + height * 0.07);
  ctx.stroke();

  for (const [bx, by, rx, ry] of [
    [b1X, bY, width * 0.028, height * 0.065],
    [b2X, bY + height * 0.015, width * 0.032, height * 0.072],
  ] as const) {
    ctx.fillStyle = nightMix > 0.5 ? '#c6a056' : '#c9ae74';
    ctx.beginPath();
    ctx.ellipse(bx, by, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // Three hanging white rectangular flip cards on brushed-brass rings (DD + vertical MMM)
  const cardW = width * 0.128;
  const cardH = height * 0.44;
  const cardTop = frameTop + height * 0.145;
  const cardXs = [width * 0.015, width * 0.158, width * 0.301];
  const cardFill = nightMix > 0.5 ? '#e4dccb' : '#fbfaf7';
  const cardShadow = nightMix > 0.5 ? 'rgba(18, 14, 10, 0.38)' : 'rgba(42, 34, 24, 0.2)';

  const cards: { text: string; vertical?: boolean }[] = [
    { text: dayStr[0] },
    { text: dayStr[1] },
    { text: monthAbbr, vertical: true },
  ];

  cards.forEach((card, idx) => {
    const cx = cardXs[idx];
    // Brass hanging ring encircling top rail
    ctx.strokeStyle = '#6c5020';
    ctx.lineWidth = Math.max(1.2, width * 0.013);
    ctx.beginPath();
    ctx.ellipse(cx, frameTop + height * 0.07, width * 0.012, height * 0.088, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = brassHi;
    ctx.lineWidth = Math.max(0.75, width * 0.0075);
    ctx.stroke();

    // Subtle hanging card shadow
    ctx.fillStyle = cardShadow;
    ctx.beginPath();
    ctx.roundRect(cx - cardW / 2 + 1.5, cardTop + 2, cardW, cardH, 2);
    ctx.fill();

    // White hanging card leaf
    ctx.fillStyle = cardFill;
    ctx.strokeStyle = 'rgba(48, 42, 36, 0.42)';
    ctx.lineWidth = Math.max(0.65, width * 0.006);
    ctx.beginPath();
    ctx.roundRect(cx - cardW / 2, cardTop, cardW, cardH, 1.8);
    ctx.fill();
    ctx.stroke();

    // Small punched eyelet hole near top of card
    ctx.fillStyle = '#332b20';
    ctx.beginPath();
    ctx.arc(cx, cardTop + cardH * 0.095, Math.max(1, width * 0.009), 0, Math.PI * 2);
    ctx.fill();

    // Crisp matte-black typography matching reference photo
    ctx.save();
    ctx.fillStyle = '#181818';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (card.vertical) {
      ctx.translate(cx, cardTop + cardH * 0.56);
      ctx.rotate(-Math.PI / 2);
      ctx.font = `700 ${Math.max(5.5, cardW * 0.54)}px "Inter", system-ui, sans-serif`;
      ctx.fillText(card.text, 0, 0.5);
    } else {
      ctx.font = `700 ${Math.max(8, cardH * 0.56)}px "Inter", system-ui, sans-serif`;
      ctx.fillText(card.text, cx, cardTop + cardH * 0.57);
    }
    ctx.restore();
  });

  ctx.restore();
}

export interface PaintedCalendarCardSpec {
  centerXPct: number;
  centerYPct: number;
  widthPct: number;
  heightPct: number;
  /** Vertical perspective skew dy/dx (e.g., +0.24 for right-tilting Math oak desk) */
  skewY: number;
  /** Optional subtle horizontal lean */
  skewX?: number;
}

/**
 * Renders ONLY the live bold condensed Day (DD) and vertical Month (MMM) ink typography
 * directly onto the TWO blank white hanging flip cards painted physically inside
 * studio_math_v4 and studio_tech_v4 — matching the user's reference photo (2_ba29e292.jpg)
 * so the calendar is 100% part of the room artwork rather than an overlaid sticker.
 */
export function drawCalendarNumeralsOnPaintedCards(
  ctx: CanvasRenderingContext2D,
  dayCard: PaintedCalendarCardSpec,
  monthCard: PaintedCalendarCardSpec,
  camTx: number,
  camTy: number,
  drawW: number,
  drawH: number,
  now: Date,
  nightMix: number,
  isHovered: boolean
): void {
  const dayStr = String(now.getDate()).padStart(2, '0');
  const monthAbbr = MONTH_NAMES_EN[now.getMonth()].slice(0, 3).toUpperCase();
  // Match charcoal-sepia ink tone so letters sit naturally inside the watercolor lighting
  const ink =
    nightMix > 0.5
      ? `rgba(26, 22, 18, ${0.84 - (nightMix - 0.5) * 0.14})`
      : 'rgba(26, 22, 18, 0.90)';

  const renderCardText = (
    spec: PaintedCalendarCardSpec,
    text: string,
    vertical: boolean
  ) => {
    const cx = camTx + (spec.centerXPct / 100) * drawW;
    const cy = camTy + (spec.centerYPct / 100) * drawH;
    const w = (spec.widthPct / 100) * drawW;
    const h = (spec.heightPct / 100) * drawH;
    if (w < 8 || h < 10) return;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.transform(1, spec.skewY, spec.skewX ?? 0, 1, 0, 0);

    if (isHovered) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 131, 64, 0.55)';
      ctx.lineWidth = Math.max(1.2, w * 0.045);
      ctx.strokeRect(-w * 0.52, -h * 0.52, w * 1.04, h * 1.04);
      ctx.restore();
    }

    ctx.fillStyle = ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (vertical) {
      ctx.rotate(-Math.PI / 2);
      const fs = Math.max(6, Math.min(h * 0.34, w * 0.56));
      ctx.font = `800 ${fs.toFixed(1)}px "Outfit", "Inter", system-ui, sans-serif`;
      ctx.fillText(text, 0, 0.5);
    } else {
      const fs = Math.max(7, Math.min(h * 0.56, w * 0.72));
      ctx.font = `800 ${fs.toFixed(1)}px "Outfit", "Inter", system-ui, sans-serif`;
      ctx.fillText(text, 0, 1.0);
    }
    ctx.restore();
  };

  renderCardText(dayCard, dayStr, false);
  renderCardText(monthCard, monthAbbr, true);
}

/**
 * Draws a museum-grade 2D hand-illustrated framed artwork mounted naturally onto
 * a studio wall with soft architectural contact shadow, carved antique walnut molding,
 * thin brushed-brass inner fillet, archival cream passe-partout mat, bespoke watercolor
 * plate, razor-sharp verbatim English serif typography, and subtle Day/Night lighting.
 */
export function drawArtisticWallFrame(
  ctx: CanvasRenderingContext2D,
  left: number,
  top: number,
  width: number,
  height: number,
  artworkImg: HTMLImageElement | null,
  quote: string,
  nightMix: number,
  isHovered: boolean,
  shadowDir: 'right' | 'left' = 'right'
): void {
  if (width < 12 || height < 12) return;
  ctx.save();

  // 1) Soft painted wall contact shadow matching the room's directional daylight
  const sx = (shadowDir === 'right' ? 1 : -1) * Math.max(2, width * 0.036);
  const sy = Math.max(3, height * 0.028);
  ctx.fillStyle = `rgba(26, 20, 14, ${0.22 + nightMix * 0.16})`;
  ctx.beginPath();
  ctx.roundRect(left + sx, top + sy, width, height, 3);
  ctx.fill();

  // Soft hover glow behind frame (subtle amber halo, zero loud borders)
  if (isHovered) {
    ctx.save();
    ctx.shadowColor = nightMix > 0.5 ? 'rgba(255, 214, 128, 0.72)' : 'rgba(182, 128, 42, 0.62)';
    ctx.shadowBlur = Math.max(10, width * 0.12);
    ctx.strokeStyle = nightMix > 0.5 ? 'rgba(255, 216, 134, 0.85)' : 'rgba(164, 112, 34, 0.78)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(left - 2, top - 2, width + 4, height + 4, 4);
    ctx.stroke();
    ctx.restore();
  }

  // 2) Outer carved antique-walnut wooden frame molding
  const frameGrad = ctx.createLinearGradient(left, top, left + width, top + height);
  if (nightMix > 0.5) {
    frameGrad.addColorStop(0, '#6a4c30');
    frameGrad.addColorStop(0.5, '#4c3520');
    frameGrad.addColorStop(1, '#332213');
  } else {
    frameGrad.addColorStop(0, '#967049');
    frameGrad.addColorStop(0.5, '#735232');
    frameGrad.addColorStop(1, '#523820');
  }
  ctx.fillStyle = frameGrad;
  ctx.strokeStyle = 'rgba(32, 22, 14, 0.86)';
  ctx.lineWidth = Math.max(1, width * 0.011);
  ctx.beginPath();
  ctx.roundRect(left, top, width, height, 2.5);
  ctx.fill();
  ctx.stroke();

  // Subtle top bevel highlight along upper molding rail
  const border = Math.max(4, width * 0.058);
  ctx.strokeStyle = `rgba(255, 240, 206, ${0.22 - nightMix * 0.06})`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(left + 2, top + 1.5);
  ctx.lineTo(left + width - 2, top + 1.5);
  ctx.stroke();

  // 3) Thin brushed-brass inner fillet
  const brassX = left + border * 0.82;
  const brassY = top + border * 0.82;
  const brassW = width - border * 1.64;
  const brassH = height - border * 1.64;
  ctx.strokeStyle = nightMix > 0.5 ? '#c8a258' : '#b88b3d';
  ctx.lineWidth = Math.max(0.9, width * 0.012);
  ctx.strokeRect(brassX, brassY, brassW, brassH);

  // 4) Archival warm cream passe-partout mat
  const matX = left + border;
  const matY = top + border;
  const matW = width - border * 2;
  const matH = height - border * 2;
  const matGrad = ctx.createLinearGradient(matX, matY, matX, matY + matH);
  if (nightMix > 0.5) {
    matGrad.addColorStop(0, '#ddd2ba');
    matGrad.addColorStop(1, '#cfc2a6');
  } else {
    matGrad.addColorStop(0, '#fcf7ec');
    matGrad.addColorStop(1, '#efe6d2');
  }
  ctx.fillStyle = matGrad;
  ctx.fillRect(matX, matY, matW, matH);

  // 5) Inner artwork window opening (leaves generous bottom mat band for crisp English quote)
  const padX = Math.max(3, matW * 0.085);
  const padTop = Math.max(3, matH * 0.065);
  const captionBandH = Math.max(16, matH * 0.21);
  const artX = matX + padX;
  const artY = matY + padTop;
  const artW = Math.max(6, matW - padX * 2);
  const artH = Math.max(8, matH - padTop - captionBandH);

  ctx.save();
  ctx.beginPath();
  ctx.rect(artX, artY, artW, artH);
  ctx.clip();

  if (artworkImg && artworkImg.complete && artworkImg.naturalWidth > 0) {
    // Cover-crop cleanly inside the mat window
    const imgRatio = artworkImg.naturalWidth / artworkImg.naturalHeight;
    const boxRatio = artW / artH;
    let dw = artW;
    let dh = artH;
    let dx = artX;
    let dy = artY;
    if (imgRatio > boxRatio) {
      dh = artH;
      dw = dh * imgRatio;
      dx = artX - (dw - artW) * 0.5;
    } else {
      dw = artW;
      dh = dw / imgRatio;
      dy = artY - (dh - artH) * 0.5;
    }
    ctx.drawImage(artworkImg, dx, dy, dw, dh);
  } else {
    // Warm watercolor placeholder while decoding
    ctx.fillStyle = '#e7dcc4';
    ctx.fillRect(artX, artY, artW, artH);
  }

  // Gentle ambient tint when night settles so the painting sits naturally inside the lit wall
  if (nightMix > 0.01) {
    ctx.fillStyle = `rgba(38, 48, 74, ${0.14 * nightMix})`;
    ctx.fillRect(artX, artY, artW, artH);
  }

  // Subtle diagonal museum glass reflection sheen
  const sheen = ctx.createLinearGradient(artX, artY, artX + artW, artY + artH);
  sheen.addColorStop(0, `rgba(255, 250, 236, ${0.14 - nightMix * 0.04})`);
  sheen.addColorStop(0.38, 'rgba(255, 250, 236, 0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(artX, artY, artW, artH);
  ctx.restore();

  // Crisp recessed bevel border around inner artwork window
  ctx.strokeStyle = 'rgba(72, 54, 34, 0.42)';
  ctx.lineWidth = 0.85;
  ctx.strokeRect(artX, artY, artW, artH);

  // 6) Delicate brass hairline divider & exact verbatim English serif quote in bottom mat band
  const divY = artY + artH + captionBandH * 0.22;
  ctx.strokeStyle = nightMix > 0.5 ? 'rgba(130, 96, 44, 0.45)' : 'rgba(155, 118, 56, 0.48)';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(matX + matW * 0.34, divY);
  ctx.lineTo(matX + matW * 0.66, divY);
  ctx.stroke();

  const maxTextW = matW * 0.88;
  const baseFont = Math.max(4.8, Math.min(11.5, matW * 0.068));
  ctx.fillStyle = nightMix > 0.5 ? '#261d14' : '#2b2016';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `italic 600 ${baseFont}px "Lora", Georgia, serif`;

  // Clean word-wrap into at most 2–3 balanced lines inside the mat band
  const words = quote.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (ctx.measureText(candidate).width <= maxTextW || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);

  const lineHeight = baseFont * 1.18;
  const textAreaTop = divY + captionBandH * 0.14;
  const textAreaCenterY = textAreaTop + (matY + matH - textAreaTop) * 0.46;
  const startY = textAreaCenterY - ((lines.length - 1) * lineHeight) / 2;

  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], matX + matW * 0.5, startY + i * lineHeight, maxTextW);
  }

  ctx.restore();
}

/**
 * Multi-stage interactive studio cat curled on the Main Lounge terracotta woven rug.
 * Crafted in the exact hand-inked sepia line-art + warm watercolor/gouache storybook
 * illustration style of the room (varied ink contour, soft fur washes, delicate hatching,
 * tapering ringed tail, tufted ears, and tucked paws).
 * Supports 5 progressive states:
 *   0 = deep curled sleep, 1 = sleepy sigh/ear twitch, 2 = notices visitor & peeks,
 *   3 = stretches & rises slowly, 4 = perched alert with gentle blinking & meow.
 */
export type CatWakeStage = 0 | 1 | 2 | 3 | 4;

export function drawDiegeticCat(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  width: number,
  nowMs: number,
  nightMix: number,
  isHovered: boolean,
  meowAgeMs: number | null,
  _lang: 'en' | 'ar',
  prefersReduced: boolean,
  catStage: CatWakeStage = 0,
  stageAgeMs = 9999
): void {
  const isMeowing = meowAgeMs !== null && meowAgeMs >= 0 && meowAgeMs < 1350;
  const h = width * 0.66;

  // Smooth stage transition easing (0 -> 1 over 560ms)
  const tr = prefersReduced ? 1 : Math.min(1, Math.max(0, stageAgeMs / 560));
  const ease = 1 - Math.pow(1 - tr, 3);

  // Progressive wakefulness (0 = curled asleep, 1 = perched upright alert)
  const lift =
    catStage === 0
      ? 0
      : catStage === 1
        ? 0.03 * ease
        : catStage === 2
          ? 0.14 * ease
          : catStage === 3
            ? 0.14 + 0.50 * ease
            : 0.64 + 0.36 * ease;

  // Organic breathing rhythm (extra deep sigh on stage 1)
  const sigh =
    catStage === 1 && stageAgeMs < 950 && !prefersReduced
      ? Math.sin(Math.min(1, stageAgeMs / 950) * Math.PI) * 0.044
      : 0;
  const breath = prefersReduced
    ? 0
    : Math.sin(nowMs * (catStage >= 3 ? 0.0029 : 0.0017)) * (catStage >= 3 ? 0.017 : 0.025) + sigh;

  // Gentle tail tip motion
  const tailWave = prefersReduced
    ? 0
    : catStage === 0
      ? Math.sin(nowMs * 0.0008) * width * 0.008
      : catStage === 1
        ? Math.sin(nowMs * 0.0013) * width * 0.015
        : catStage === 2
          ? Math.sin(stageAgeMs * 0.014) * Math.max(0, 1 - stageAgeMs / 1100) * width * 0.055 +
            Math.sin(nowMs * 0.0016) * width * 0.016
          : Math.sin(nowMs * (catStage === 4 ? 0.0028 : 0.002)) * width * (catStage === 4 ? 0.058 : 0.04) +
            (isMeowing ? Math.sin(meowAgeMs * 0.016) * width * 0.032 : 0);

  // Subtle ear twitch on stage 1 & perk on stage 2
  const earTwitch =
    !prefersReduced && catStage === 1 && stageAgeMs < 650
      ? Math.sin(stageAgeMs * 0.026) * Math.max(0, 1 - stageAgeMs / 650) * 0.25
      : !prefersReduced && catStage === 2 && stageAgeMs < 520
        ? Math.sin(Math.min(1, stageAgeMs / 520) * Math.PI) * 0.14
        : 0;

  // Eye state
  const stage2Peek =
    catStage === 2 && !prefersReduced && stageAgeMs > 120 && stageAgeMs < 960
      ? Math.sin(((stageAgeMs - 120) / 840) * Math.PI) * 0.44
      : 0;
  const blinkPhase = prefersReduced ? 1 : nowMs % 4500;
  const blinking = catStage >= 3 && !isMeowing && blinkPhase > 4320;
  const eyeOpen =
    catStage <= 1
      ? 0
      : catStage === 2
        ? stage2Peek
        : blinking
          ? 0.05
          : catStage === 3
            ? 0.52 + 0.15 * ease
            : 1;

  // Subtle paw stretch forward when waking up
  const pawStretch = catStage === 3 ? ease * width * 0.038 : catStage === 4 ? width * 0.024 : 0;

  // Hand-inked storybook watercolor palette tuned directly to Main Lounge v6 (warm ginger tabby + sage collar)
  const ink = nightMix > 0.55 ? '#1f160f' : '#2e2116';
  const furLight = nightMix > 0.55 ? '#cea274' : '#ead0a8';
  const furMid = nightMix > 0.55 ? '#aa7847' : '#cc945d';
  const furDeep = nightMix > 0.55 ? '#754d2b' : '#9c683a';
  const stripeCol = nightMix > 0.55 ? 'rgba(66, 40, 20, 0.58)' : 'rgba(104, 62, 30, 0.48)';
  const cream = nightMix > 0.55 ? '#d0bc9d' : '#f4e8d2';
  const earPink = nightMix > 0.55 ? '#9e685c' : '#d29888';
  const collarSage = nightMix > 0.55 ? '#485f4e' : '#6f8a74';
  const lineW = Math.max(1.1, width * 0.014);
  const hatchCol = nightMix > 0.55 ? 'rgba(34, 22, 14, 0.28)' : 'rgba(62, 42, 24, 0.22)';

  ctx.save();
  ctx.translate(centerX, centerY);

  // Soft watercolor contact shadow falling slightly right on the terracotta striped rug
  ctx.save();
  const sh = ctx.createRadialGradient(width * 0.05, h * 0.27, width * 0.06, width * 0.05, h * 0.27, width * 0.56);
  sh.addColorStop(0, `rgba(38, 22, 12, ${0.34 + nightMix * 0.22})`);
  sh.addColorStop(0.62, `rgba(38, 22, 12, ${0.14 + nightMix * 0.1})`);
  sh.addColorStop(1, 'rgba(38, 22, 12, 0)');
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.ellipse(width * 0.05, h * 0.27, width * 0.56, h * 0.21, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Subtle warm hover wash (no flat neon circles)
  if (isHovered || isMeowing) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const aura = ctx.createRadialGradient(0, 0, width * 0.06, 0, 0, width * 0.58);
    aura.addColorStop(0, `rgba(255, 226, 162, ${isMeowing ? 0.2 : 0.12})`);
    aura.addColorStop(1, 'rgba(255, 204, 118, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, width * 0.58, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 1) Tapering illustrated tabby tail (filled polygon outline, NOT a uniform thick stroke!)
  ctx.save();
  const tStartX = width * 0.24;
  const tStartY = h * 0.20;
  const tTipX = width * (0.31 + lift * 0.12) + tailWave;
  const tTipY = h * (0.04 - lift * 0.34);
  const tMidX = width * (0.50 + lift * 0.06) + tailWave * 0.45;
  const tMidY = h * (0.14 - lift * 0.14);

  const tailGrad = ctx.createLinearGradient(tStartX, tStartY, tTipX, tTipY);
  tailGrad.addColorStop(0, furMid);
  tailGrad.addColorStop(0.7, furDeep);
  tailGrad.addColorStop(0.92, cream);
  tailGrad.addColorStop(1, cream);

  ctx.fillStyle = tailGrad;
  ctx.strokeStyle = ink;
  ctx.lineWidth = lineW;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(tStartX - width * 0.02, tStartY - h * 0.055);
  ctx.bezierCurveTo(
    width * 0.43,
    tStartY - h * 0.05,
    tMidX - width * 0.015,
    tMidY - h * 0.03,
    tTipX,
    tTipY
  );
  ctx.bezierCurveTo(
    tTipX + width * 0.025,
    tTipY + h * 0.055,
    tMidX + width * 0.055,
    tMidY + h * 0.14,
    tStartX,
    tStartY + h * 0.075
  );
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Subtle inked tail rings
  ctx.strokeStyle = stripeCol;
  ctx.lineWidth = Math.max(0.9, width * 0.014);
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const f = 0.28 + i * 0.22;
    const rx = tStartX + (tMidX - tStartX) * f + tailWave * f * 0.4;
    const ry = tStartY + (tTipY - tStartY) * f * 0.65;
    ctx.beginPath();
    ctx.moveTo(rx - width * 0.016, ry - h * 0.018);
    ctx.quadraticCurveTo(rx, ry + h * 0.012, rx + width * 0.018, ry - h * 0.008);
    ctx.stroke();
  }
  ctx.restore();

  // 2) Organic sleeping loaf / rising perched body (hand-drawn bezier contour)
  ctx.save();
  ctx.scale(1 - breath * 0.25, 1 + breath);

  const bLeft = -width * (0.28 - lift * 0.02);
  const bRight = width * (0.37 - lift * 0.05);
  const bTop = -h * (0.09 + lift * 0.15);
  const bBot = h * 0.27;

  const bodyGrad = ctx.createLinearGradient(bLeft, bTop, bRight, bBot);
  bodyGrad.addColorStop(0, furLight);
  bodyGrad.addColorStop(0.45, furMid);
  bodyGrad.addColorStop(1, furDeep);

  ctx.fillStyle = bodyGrad;
  ctx.strokeStyle = ink;
  ctx.lineWidth = lineW;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(bLeft, h * 0.16);
  // Gently rounded shoulder rising along spine toward haunch
  ctx.bezierCurveTo(
    -width * 0.26,
    bTop - h * 0.04,
    -width * 0.02,
    bTop - h * 0.08,
    width * 0.18,
    bTop + h * (0.02 + lift * 0.06)
  );
  // Soft rounded rear haunch
  ctx.bezierCurveTo(
    bRight + width * 0.04,
    bTop + h * (0.08 + lift * 0.08),
    bRight + width * 0.03,
    bBot - h * 0.01,
    width * 0.16,
    bBot
  );
  // Grounded flat belly edge resting on rug
  ctx.bezierCurveTo(0, bBot + h * 0.025, -width * 0.18, bBot + h * 0.02, bLeft, h * 0.16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Clip interior for clean watercolor tabby stripes, cream belly wash, and sepia pen hatching
  ctx.save();
  ctx.clip();

  // Warm cream chest / lower belly highlight
  ctx.fillStyle = cream;
  ctx.beginPath();
  ctx.ellipse(-width * 0.14, h * (0.19 - lift * 0.06), width * 0.14, h * (0.13 + lift * 0.04), 0.18, 0, Math.PI * 2);
  ctx.fill();

  // Soft painterly flank tabby mackerel stripes (organic curved tapered brushes)
  ctx.strokeStyle = stripeCol;
  ctx.lineCap = 'round';
  const stripeSpecs = [
    { x: -0.02, w: 0.026, len: 0.21, bend: 0.03 },
    { x: 0.075, w: 0.028, len: 0.24, bend: 0.028 },
    { x: 0.175, w: 0.026, len: 0.22, bend: -0.01 },
    { x: 0.265, w: 0.022, len: 0.17, bend: -0.025 },
  ];
  for (const s of stripeSpecs) {
    ctx.lineWidth = Math.max(1.2, width * s.w);
    ctx.beginPath();
    ctx.moveTo(width * s.x, bTop - h * 0.02);
    ctx.quadraticCurveTo(
      width * (s.x + s.bend),
      bTop + h * s.len * 0.52,
      width * (s.x - 0.012),
      bTop + h * s.len
    );
    ctx.stroke();
  }

  // Subtle shaded sepia cross-hatching along lower haunch matching the room's architectural inkwork
  ctx.strokeStyle = hatchCol;
  ctx.lineWidth = Math.max(0.65, width * 0.007);
  for (let i = 0; i < 6; i++) {
    const hx = width * (0.04 + i * 0.048);
    ctx.beginPath();
    ctx.moveTo(hx, bBot - h * 0.085);
    ctx.lineTo(hx + width * 0.026, bBot - h * 0.01);
    ctx.stroke();
  }

  // Delicate cream fur highlight stroke along sunlit upper spine
  ctx.strokeStyle = `rgba(255, 246, 224, ${nightMix > 0.55 ? 0.16 : 0.42})`;
  ctx.lineWidth = Math.max(1, width * 0.015);
  ctx.beginPath();
  ctx.moveTo(-width * 0.08, bTop - h * 0.015);
  ctx.quadraticCurveTo(width * 0.09, bTop - h * 0.032, width * 0.22, bTop + h * 0.04);
  ctx.stroke();
  ctx.restore();

  // Soft inked curve separating hind haunch from side
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(0.85, lineW * 0.72);
  ctx.beginPath();
  ctx.moveTo(width * 0.14, h * (0.14 - lift * 0.04));
  ctx.quadraticCurveTo(width * 0.24, h * (0.07 - lift * 0.03), width * 0.29, h * 0.19);
  ctx.stroke();

  // 3) Tucked front cream paws with delicate inked toe creases
  const drawPaw = (px: number, py: number, rx: number, ry: number, rot: number) => {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.fillStyle = cream;
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(0.9, lineW * 0.85);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Two subtle toe-division ink ticks
    ctx.lineWidth = Math.max(0.65, width * 0.007);
    ctx.beginPath();
    ctx.moveTo(-rx * 0.38, -ry * 0.08);
    ctx.lineTo(-rx * 0.42, ry * 0.75);
    ctx.moveTo(rx * 0.08, -ry * 0.02);
    ctx.lineTo(rx * 0.06, ry * 0.78);
    ctx.stroke();
    ctx.restore();
  };
  drawPaw(-width * 0.22 - pawStretch, h * 0.265, width * (0.086 + (catStage === 3 ? 0.018 : 0)), h * 0.056, 0.05);
  drawPaw(-width * 0.065 - pawStretch * 0.4, h * 0.285, width * 0.082, h * 0.052, -0.04);

  // Subtle muted sage linen collar ribbon + tiny antique-brass bell matching the green sofa
  ctx.strokeStyle = collarSage;
  ctx.lineWidth = Math.max(2.1, width * 0.034);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-width * 0.165, h * (0.075 - lift * 0.12), width * 0.124, 0.55, Math.PI * 0.88);
  ctx.stroke();

  ctx.fillStyle = '#d3af64';
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(0.75, width * 0.01);
  ctx.beginPath();
  ctx.arc(-width * 0.205, h * (0.175 - lift * 0.12), Math.max(2.2, width * 0.028), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 4) Hand-illustrated expressive head with cheek ruffs, tufted ears & watercolor washes
  const headX = -width * (0.185 - lift * 0.022);
  const headY = h * (0.065 - lift * 0.29);
  const headTilt =
    catStage === 0
      ? -0.24
      : catStage === 1
        ? -0.21 + (prefersReduced ? 0 : Math.sin(nowMs * 0.0012) * 0.02)
        : catStage === 2
          ? -0.14
          : catStage === 3
            ? -0.04 + (prefersReduced ? 0 : Math.sin(nowMs * 0.0013) * 0.022)
            : (prefersReduced ? 0 : Math.sin(nowMs * 0.0011) * 0.026) +
              (isMeowing && !prefersReduced ? Math.sin(meowAgeMs * 0.009) * 0.07 : 0);

  ctx.save();
  ctx.translate(headX, headY);
  ctx.rotate(headTilt);

  const drawTuftedEar = (tx: number, ty: number, rot: number) => {
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(rot);
    ctx.fillStyle = furMid;
    ctx.strokeStyle = ink;
    ctx.lineWidth = lineW;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-width * 0.066, width * 0.032);
    ctx.bezierCurveTo(-width * 0.055, -width * 0.045, -width * 0.015, -width * 0.105, 0, -width * 0.128);
    ctx.bezierCurveTo(width * 0.022, -width * 0.095, width * 0.056, -width * 0.038, width * 0.065, width * 0.032);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Soft terracotta-pink watercolor inner ear
    ctx.fillStyle = earPink;
    ctx.beginPath();
    ctx.moveTo(-width * 0.035, width * 0.016);
    ctx.quadraticCurveTo(-width * 0.01, -width * 0.055, 0, -width * 0.078);
    ctx.quadraticCurveTo(width * 0.014, -width * 0.05, width * 0.034, width * 0.016);
    ctx.closePath();
    ctx.fill();

    // Tiny delicate cream ear-fluff tufts
    ctx.strokeStyle = cream;
    ctx.lineWidth = Math.max(0.8, width * 0.01);
    ctx.beginPath();
    ctx.moveTo(-width * 0.028, width * 0.01);
    ctx.lineTo(-width * 0.005, -width * 0.022);
    ctx.moveTo(width * 0.026, width * 0.012);
    ctx.lineTo(width * 0.008, -width * 0.016);
    ctx.stroke();
    ctx.restore();
  };

  const earPerk = lift * 0.14;
  drawTuftedEar(-width * 0.094, -width * 0.088, -0.46 + earPerk - earTwitch);
  drawTuftedEar(width * 0.098, -width * 0.092, 0.44 - earPerk + earTwitch * 0.65);

  // Subtle cheek-ruff head shape (slightly wider low down, softer top cranium — much more feline!)
  const headGrad = ctx.createLinearGradient(-width * 0.15, -width * 0.14, width * 0.14, width * 0.14);
  headGrad.addColorStop(0, furLight);
  headGrad.addColorStop(0.56, furMid);
  headGrad.addColorStop(1, furDeep);

  ctx.fillStyle = headGrad;
  ctx.strokeStyle = ink;
  ctx.lineWidth = lineW;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -width * 0.132);
  ctx.bezierCurveTo(width * 0.115, -width * 0.132, width * 0.172, -width * 0.055, width * 0.176, width * 0.018);
  // Subtle right cheek ruff point
  ctx.lineTo(width * 0.194, width * 0.036);
  ctx.bezierCurveTo(width * 0.16, width * 0.11, width * 0.09, width * 0.142, 0, width * 0.142);
  ctx.bezierCurveTo(-width * 0.09, width * 0.142, -width * 0.16, width * 0.11, -width * 0.192, width * 0.038);
  // Subtle left cheek ruff point
  ctx.lineTo(-width * 0.174, width * 0.016);
  ctx.bezierCurveTo(-width * 0.17, -width * 0.056, -width * 0.112, -width * 0.132, 0, -width * 0.132);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cream soft muzzle & chin wash
  ctx.fillStyle = cream;
  ctx.beginPath();
  ctx.ellipse(0, width * 0.056, width * 0.096, width * 0.062, 0, 0, Math.PI * 2);
  ctx.fill();

  // Classic soft tabby "M" forehead markings & delicate cheek stripes
  ctx.strokeStyle = stripeCol;
  ctx.lineWidth = Math.max(0.95, width * 0.014);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-width * 0.044, -width * 0.105);
  ctx.lineTo(-width * 0.022, -width * 0.058);
  ctx.moveTo(0, -width * 0.112);
  ctx.lineTo(0, -width * 0.055);
  ctx.moveTo(width * 0.044, -width * 0.105);
  ctx.lineTo(width * 0.022, -width * 0.058);
  ctx.stroke();

  // Soft cheek whisker-area blush marks
  ctx.lineWidth = Math.max(0.8, width * 0.01);
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(dir * width * 0.125, width * 0.008);
    ctx.lineTo(dir * width * 0.165, width * 0.018);
    ctx.moveTo(dir * width * 0.122, width * 0.032);
    ctx.lineTo(dir * width * 0.162, width * 0.048);
    ctx.stroke();
  }

  // Hand-inked eyes (peaceful closed sleeping arcs -> drowsy peek -> almond amber-olive eyes)
  if (eyeOpen <= 0.12) {
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1.15, width * 0.018);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-width * 0.102, -width * 0.006);
    ctx.quadraticCurveTo(-width * 0.072, width * 0.022, -width * 0.042, -width * 0.004);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(width * 0.042, -width * 0.004);
    ctx.quadraticCurveTo(width * 0.072, width * 0.022, width * 0.102, -width * 0.006);
    ctx.stroke();
  } else {
    for (const ex of [-width * 0.072, width * 0.072]) {
      const ry = Math.max(width * 0.009, width * 0.026 * eyeOpen);
      ctx.fillStyle = nightMix > 0.55 ? '#b38d46' : '#8c8a47';
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(0.9, width * 0.013);
      ctx.beginPath();
      ctx.ellipse(ex, -width * 0.012, width * 0.031, ry, ex < 0 ? -0.08 : 0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Delicate vertical feline pupil
      ctx.fillStyle = '#1b140f';
      ctx.beginPath();
      ctx.ellipse(ex, -width * 0.012, width * 0.01, Math.min(ry * 0.88, width * 0.021), 0, 0, Math.PI * 2);
      ctx.fill();

      if (eyeOpen > 0.45) {
        ctx.fillStyle = '#fff9ec';
        ctx.beginPath();
        ctx.arc(ex - width * 0.008, -width * 0.019, Math.max(0.8, width * 0.0085), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Tiny inked dusty-rose triangle nose
  ctx.fillStyle = '#b9786b';
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(0.6, width * 0.008);
  ctx.beginPath();
  ctx.moveTo(-width * 0.019, width * 0.026);
  ctx.lineTo(width * 0.019, width * 0.026);
  ctx.lineTo(0, width * 0.046);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gentle mouth (opens softly during synchronized meow)
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(0.8, width * 0.011);
  if (isMeowing) {
    ctx.fillStyle = '#924f49';
    ctx.beginPath();
    ctx.ellipse(0, width * 0.072, width * 0.021, width * 0.019, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(-width * 0.018, width * 0.056, width * 0.018, 0.12, Math.PI * 0.92);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(width * 0.018, width * 0.056, width * 0.018, 0.08, Math.PI * 0.88);
    ctx.stroke();
  }

  // Delicate tapering ink whiskers
  ctx.strokeStyle = nightMix > 0.55 ? 'rgba(232, 218, 194, 0.52)' : 'rgba(54, 38, 24, 0.54)';
  ctx.lineWidth = Math.max(0.65, width * 0.0072);
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(dir * width * 0.095, width * 0.042);
    ctx.quadraticCurveTo(dir * width * 0.17, width * 0.028, dir * width * 0.24, width * 0.032);
    ctx.moveTo(dir * width * 0.092, width * 0.058);
    ctx.quadraticCurveTo(dir * width * 0.165, width * 0.068, dir * width * 0.23, width * 0.082);
    ctx.stroke();
  }

  ctx.restore();
  ctx.restore();
  ctx.restore();
}

/**
 * Watercolor olive leaf particle system for interactive plants in the studio rooms.
 * Triggered when tapping/clicking the olive tree or window branches.
 */
export interface FallingLeafParticle {
  xPct: number;
  yPct: number;
  vxPct: number;
  vyPct: number;
  angle: number;
  spin: number;
  size: number;
  swayPhase: number;
  swayAmp: number;
  life: number;
  maxLife: number;
  hue: 'sage' | 'olive' | 'ochre';
}

export function createLeafBurst(originX: number, originY: number, count = 13): FallingLeafParticle[] {
  const hues: FallingLeafParticle['hue'][] = ['sage', 'olive', 'olive', 'sage', 'ochre'];
  const leaves: FallingLeafParticle[] = [];
  for (let i = 0; i < count; i++) {
    const spread = (Math.random() - 0.5) * 5.2;
    const lift = -1.4 - Math.random() * 2.1;
    leaves.push({
      xPct: originX + (Math.random() - 0.5) * 4.4,
      yPct: originY + (Math.random() - 0.5) * 7.5,
      vxPct: spread,
      vyPct: lift,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 4.4,
      // Smaller, delicate olive leaves matching the painted potted olive tree scale
      size: 2.8 + Math.random() * 2.6,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 0.7 + Math.random() * 1.1,
      life: 0,
      maxLife: 1.8 + Math.random() * 1.4,
      hue: hues[i % hues.length],
    });
  }
  return leaves;
}

export function drawLeafParticles(
  ctx: CanvasRenderingContext2D,
  leaves: FallingLeafParticle[],
  camTx: number,
  camTy: number,
  drawW: number,
  drawH: number,
  nightMix: number
): void {
  if (leaves.length === 0) return;

  for (const lf of leaves) {
    const t = lf.life / lf.maxLife;
    const alpha = t < 0.12 ? t / 0.12 : t > 0.68 ? Math.max(0, (1 - t) / 0.32) : 1;
    if (alpha <= 0.01) continue;

    const sx = camTx + (lf.xPct / 100) * drawW;
    const sy = camTy + (lf.yPct / 100) * drawH;
    // Exact muted olive-watercolor palette matching the painted olive tree inside the room
    const fillLight =
      lf.hue === 'sage'
        ? nightMix > 0.5
          ? '#6f826a'
          : '#a8b594'
        : lf.hue === 'ochre'
          ? nightMix > 0.5
            ? '#8c7d5a'
            : '#c9b485'
          : nightMix > 0.5
            ? '#596b53'
            : '#8c9b72';
    const fillDeep =
      lf.hue === 'sage'
        ? nightMix > 0.5
          ? '#4b5b47'
          : '#7f8f69'
        : lf.hue === 'ochre'
          ? nightMix > 0.5
            ? '#665a3f'
            : '#a89262'
          : nightMix > 0.5
            ? '#3c4b37'
            : '#687952';
    const ink = nightMix > 0.5 ? 'rgba(30, 26, 20, 0.72)' : 'rgba(62, 50, 34, 0.72)';

    ctx.save();
    ctx.globalAlpha = alpha * 0.92;
    ctx.translate(sx, sy);
    ctx.rotate(lf.angle);
    // Gentle 3D tumbling flutter foreshortening
    const flutter = Math.max(0.28, Math.abs(Math.cos(lf.life * 3.6 + lf.swayPhase)));
    ctx.scale(1, flutter);

    // Slender, lanceolate olive-leaf geometry with tiny stem matching the painted foliage
    const s = lf.size;
    const grad = ctx.createLinearGradient(-s * 1.1, 0, s * 1.1, 0);
    grad.addColorStop(0, fillDeep);
    grad.addColorStop(0.55, fillLight);
    grad.addColorStop(1, fillDeep);

    ctx.fillStyle = grad;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.moveTo(-s * 1.25, 0);
    ctx.quadraticCurveTo(0, -s * 0.42, s * 1.25, 0);
    ctx.quadraticCurveTo(0, s * 0.42, -s * 1.25, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Faint hand-inked central vein + tiny petiole stem
    ctx.strokeStyle = 'rgba(244, 238, 218, 0.42)';
    ctx.lineWidth = 0.45;
    ctx.beginPath();
    ctx.moveTo(-s * 0.95, 0);
    ctx.lineTo(s * 0.95, 0);
    ctx.stroke();

    ctx.restore();
  }
}

/**
 * Draws gentle, whisper-soft steam wisps drifting up from the Turkish tea glass.
 * Fuller & taller when the glass is freshly filled (reading state), softer after
 * Mohamed folds the newspaper and sips the tea down to ~30%.
 */
export function drawTeaSteamOverlay(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  scale: number,
  nowMs: number,
  intensity: number,
  nightMix: number,
  prefersReduced: boolean
): void {
  if (prefersReduced || intensity <= 0.05) return;

  ctx.save();
  ctx.lineCap = 'round';
  const color = nightMix > 0.5 ? '255, 244, 220' : '255, 250, 240';
  const strands = intensity > 0.6 ? 3 : 2;

  for (let i = 0; i < strands; i++) {
    const phase = (nowMs * 0.0011 + i * 2.1) % 3;
    const progress = phase / 3;
    const alpha = Math.sin(progress * Math.PI) * (0.28 + nightMix * 0.14) * intensity;
    if (alpha <= 0.02) continue;

    const rise = progress * scale * (intensity > 0.6 ? 2.4 : 1.55);
    const baseX = centerX + (i - (strands - 1) / 2) * scale * 0.28;
    const wobble = Math.sin(nowMs * 0.002 + i * 1.7) * scale * 0.22;

    ctx.strokeStyle = `rgba(${color}, ${alpha})`;
    ctx.lineWidth = Math.max(1.2, scale * 0.09);
    ctx.beginPath();
    ctx.moveTo(baseX, centerY - rise * 0.2);
    ctx.quadraticCurveTo(
      baseX + wobble,
      centerY - rise * 0.6,
      baseX - wobble * 0.6,
      centerY - rise
    );
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Adds ultra-subtle drifting golden sunlit motes floating inside natural daytime
 * window shafts to evoke a tranquil hand-painted 2D adventure game without clutter.
 */
export function drawAmbientSunlitAtmosphere(
  ctx: CanvasRenderingContext2D,
  camTx: number,
  camTy: number,
  drawW: number,
  drawH: number,
  nightMix: number,
  nowMs: number,
  prefersReduced: boolean
): void {
  const dayMix = Math.max(0, 1 - nightMix * 1.4);
  if (dayMix <= 0.04 || prefersReduced) return;

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const count = 14;
  for (let i = 0; i < count; i++) {
    const seed = 41.7 + i * 19.3;
    const bx = seededRandom(seed);
    const by = seededRandom(seed + 2.1);
    const driftX = Math.sin(nowMs * 0.00028 + seed) * 0.014;
    const driftY = Math.cos(nowMs * 0.00022 + seed * 1.3) * 0.018;
    const x = camTx + (bx + driftX) * drawW;
    const y = camTy + (by * 0.72 + 0.08 + driftY) * drawH;
    const r = 1.2 + seededRandom(seed + 4.4) * 1.6;
    const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(nowMs * 0.001 + seed * 2.7));
    ctx.fillStyle = `rgba(255, 246, 212, ${0.26 * dayMix * pulse})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
