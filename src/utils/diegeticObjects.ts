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
        // Antique-brass arched floor lamp shade (studio_hub_v4) — warm amber tungsten
        x: 62.0,
        y: 41.8,
        radiusPct: 28,
        innerColor: 'rgba(255, 198, 106, 0.34)',
        outerColor: 'rgba(255, 166, 72, 0)',
        coreColor: 'rgba(255, 232, 174, 0.40)',
      },
      {
        // Warm spill illuminating Mohamed Alaa, sofa, and coffee table
        x: 52,
        y: 62,
        radiusPct: 30,
        innerColor: 'rgba(255, 206, 122, 0.24)',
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

  // Subtle glowing linen drum shade illumination for Main Lounge arched brass floor lamp at night
  if (roomId === 'hub') {
    const shade = worldToScreen(62.0, 41.8);
    const shadeR = Math.max(22, drawW * 0.044);
    const sg = ctx.createRadialGradient(shade.x, shade.y, 0, shade.x, shade.y, shadeR);
    sg.addColorStop(0, `rgba(255, 224, 152, ${0.46 * nightMix})`);
    sg.addColorStop(0.55, `rgba(255, 188, 96, ${0.22 * nightMix})`);
    sg.addColorStop(1, 'rgba(255, 168, 72, 0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(shade.x, shade.y, shadeR, 0, Math.PI * 2);
    ctx.fill();

    // Soft downward warm lamp cone over the right sofa cushion & Mohamed's sketchbook
    const cone = ctx.createLinearGradient(shade.x, shade.y, shade.x - drawW * 0.02, shade.y + drawH * 0.28);
    cone.addColorStop(0, `rgba(255, 208, 126, ${0.22 * nightMix})`);
    cone.addColorStop(1, 'rgba(255, 178, 86, 0)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(worldToScreen(59.0, 44.5).x, worldToScreen(59.0, 44.5).y);
    ctx.lineTo(worldToScreen(65.0, 44.5).x, worldToScreen(65.0, 44.5).y);
    ctx.lineTo(worldToScreen(71.0, 74.0).x, worldToScreen(71.0, 74.0).y);
    ctx.lineTo(worldToScreen(49.5, 74.0).x, worldToScreen(49.5, 74.0).y);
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
 * Draws a charming, hand-inked ginger-cream tabby studio cat curled peacefully on the
 * Main Lounge woven rug, matching the watercolor brushwork, sepia line art, and scale of
 * the room. Supports idle breathing/blinking/tail sway plus a lively happy meow reaction.
 */
export function drawDiegeticCat(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  width: number,
  nowMs: number,
  nightMix: number,
  isHovered: boolean,
  meowAgeMs: number | null,
  lang: 'en' | 'ar',
  prefersReduced: boolean
): void {
  const isMeowing = meowAgeMs !== null && meowAgeMs >= 0 && meowAgeMs < 1900;
  const meowT = isMeowing ? Math.min(1, meowAgeMs / 1900) : 0;
  const h = width * 0.62;

  // Gentle organic breathing, subtle ear twitch, graceful tail sweep; warm happy reaction on click
  const idleBreath = prefersReduced ? 0 : Math.sin(nowMs * 0.0021) * 0.024;
  const tailSway = prefersReduced
    ? 0
    : isMeowing
      ? Math.sin(meowAgeMs * 0.018) * width * 0.1
      : Math.sin(nowMs * 0.0014) * width * 0.038;
  const blinkCycle = prefersReduced ? 1 : nowMs % 4800;
  const isBlinking = !isMeowing && blinkCycle > 4620;
  const hopY =
    !prefersReduced && isMeowing
      ? -Math.sin(Math.min(1, meowAgeMs / 440) * Math.PI) * width * 0.085
      : 0;
  const headTilt =
    !prefersReduced && isMeowing
      ? Math.sin(meowAgeMs * 0.009) * 0.11
      : Math.sin(nowMs * 0.0009) * 0.025;

  // Palette tuned EXACTLY to the hand-painted studio rooms: fine sepia ink + muted warm ochre-ginger & sage linen
  const ink = nightMix > 0.55 ? '#231a12' : '#3a2c1e';
  const furHighlight = nightMix > 0.55 ? '#c69868' : '#dfc196';
  const furBase = nightMix > 0.55 ? '#a47344' : '#be8c5a';
  const furShadow = nightMix > 0.55 ? '#754e2c' : '#94673c';
  const furCream = nightMix > 0.55 ? '#cdb998' : '#eee0c7';
  const innerEar = nightMix > 0.55 ? '#9c6c60' : '#c99384';
  const collar = nightMix > 0.55 ? '#485f4e' : '#6f8772';
  const lineThin = Math.max(0.85, width * 0.0145);

  ctx.save();
  ctx.translate(centerX, centerY);

  // Layered soft watercolor contact shadow on the woven sage rug (matches sunlit direction down-right)
  ctx.save();
  const shadowScale = 1 - Math.abs(hopY) / (width * 0.6);
  const rugSh = ctx.createRadialGradient(
    width * 0.04,
    h * 0.31,
    width * 0.08,
    width * 0.04,
    h * 0.31,
    width * 0.54 * shadowScale
  );
  rugSh.addColorStop(0, `rgba(42, 30, 18, ${0.30 + nightMix * 0.24})`);
  rugSh.addColorStop(0.65, `rgba(42, 30, 18, ${0.14 + nightMix * 0.12})`);
  rugSh.addColorStop(1, 'rgba(42, 30, 18, 0)');
  ctx.fillStyle = rugSh;
  ctx.beginPath();
  ctx.ellipse(
    width * 0.04,
    h * 0.31,
    width * 0.54 * shadowScale,
    h * 0.22 * shadowScale,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();
  ctx.restore();

  // Subtle warm hover glow so visitors spot the interactive cat naturally without sticker outlines
  if (isHovered || isMeowing) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const aura = ctx.createRadialGradient(0, 0, width * 0.08, 0, 0, width * 0.68);
    const strength = isMeowing ? 0.28 * (1 - meowT * 0.7) : 0.18;
    aura.addColorStop(0, `rgba(255, 228, 166, ${strength})`);
    aura.addColorStop(1, 'rgba(255, 200, 110, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, width * 0.68, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.translate(0, hopY);

  // Graceful curled tabby tail tucked gently alongside the rug
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(5.5, width * 0.115);
  ctx.beginPath();
  ctx.moveTo(width * 0.25, h * 0.2);
  ctx.bezierCurveTo(
    width * 0.5,
    h * 0.22,
    width * 0.55 + tailSway * 0.5,
    -h * 0.08,
    width * 0.37 + tailSway,
    -h * 0.2
  );
  ctx.stroke();

  const tailGrad = ctx.createLinearGradient(width * 0.22, h * 0.2, width * 0.48, -h * 0.2);
  tailGrad.addColorStop(0, furBase);
  tailGrad.addColorStop(0.75, furShadow);
  tailGrad.addColorStop(1, furCream);
  ctx.strokeStyle = tailGrad;
  ctx.lineWidth = Math.max(3.8, width * 0.09);
  ctx.stroke();
  ctx.restore();

  // Natural three-quarter curled body silhouette with directional watercolor shading
  ctx.save();
  ctx.scale(1 - idleBreath * 0.32, 1 + idleBreath);

  const bodyGrad = ctx.createLinearGradient(-width * 0.2, -h * 0.22, width * 0.3, h * 0.36);
  bodyGrad.addColorStop(0, furHighlight);
  bodyGrad.addColorStop(0.45, furBase);
  bodyGrad.addColorStop(1, furShadow);
  ctx.fillStyle = bodyGrad;
  ctx.strokeStyle = ink;
  ctx.lineWidth = lineThin;
  ctx.beginPath();
  ctx.ellipse(width * 0.06, h * 0.1, width * 0.36, h * 0.24, -0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Soft watercolor cream chest fur
  ctx.fillStyle = furCream;
  ctx.beginPath();
  ctx.ellipse(-width * 0.14, h * 0.15, width * 0.135, h * 0.125, 0.22, 0, Math.PI * 2);
  ctx.fill();

  // Organic tapered sepia-umber tabby brush strokes across the back
  ctx.strokeStyle = `rgba(116, 74, 38, ${nightMix > 0.55 ? 0.55 : 0.48})`;
  ctx.lineWidth = Math.max(1.2, width * 0.026);
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const sx = width * (-0.02 + i * 0.095);
    ctx.beginPath();
    ctx.moveTo(sx, -h * 0.12);
    ctx.quadraticCurveTo(sx + width * 0.025, 0, sx - width * 0.01, h * 0.095);
    ctx.stroke();
  }

  // Delicate tucked cream paws matching room ink weight
  ctx.fillStyle = furCream;
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(0.8, lineThin * 0.88);
  ctx.beginPath();
  ctx.ellipse(-width * 0.22, h * 0.26, width * 0.088, h * 0.056, 0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(-width * 0.06, h * 0.29, width * 0.084, h * 0.052, -0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Muted sage-green fabric ribbon collar matching the Main Lounge sofa + subtle brass bell
  ctx.strokeStyle = collar;
  ctx.lineWidth = Math.max(1.8, width * 0.036);
  ctx.beginPath();
  ctx.arc(-width * 0.16, h * 0.04, width * 0.135, 0.45, Math.PI * 0.85);
  ctx.stroke();

  ctx.fillStyle = '#cfab62';
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(0.7, width * 0.01);
  ctx.beginPath();
  ctx.arc(-width * 0.205, h * 0.142, Math.max(1.9, width * 0.032), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Refined expressive feline head in gentle three-quarter perspective
  ctx.save();
  ctx.translate(-width * 0.19, -h * 0.09);
  ctx.rotate(headTilt);

  const drawEar = (tx: number, ty: number, rot: number) => {
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(rot);
    ctx.fillStyle = furBase;
    ctx.strokeStyle = ink;
    ctx.lineWidth = lineThin;
    ctx.beginPath();
    ctx.moveTo(-width * 0.062, width * 0.028);
    ctx.quadraticCurveTo(-width * 0.012, -width * 0.095, 0, -width * 0.118);
    ctx.quadraticCurveTo(width * 0.02, -width * 0.085, width * 0.062, width * 0.028);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = innerEar;
    ctx.beginPath();
    ctx.moveTo(-width * 0.032, width * 0.015);
    ctx.lineTo(0, -width * 0.068);
    ctx.lineTo(width * 0.032, width * 0.015);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  drawEar(-width * 0.095, -width * 0.095, -0.32);
  drawEar(width * 0.098, -width * 0.1, 0.34);

  const headGrad = ctx.createLinearGradient(-width * 0.16, -width * 0.14, width * 0.14, width * 0.15);
  headGrad.addColorStop(0, furHighlight);
  headGrad.addColorStop(0.55, furBase);
  headGrad.addColorStop(1, furShadow);
  ctx.fillStyle = headGrad;
  ctx.strokeStyle = ink;
  ctx.lineWidth = lineThin;
  ctx.beginPath();
  ctx.ellipse(0, 0, width * 0.18, width * 0.148, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Soft watercolor cream muzzle & cheek fur
  ctx.fillStyle = furCream;
  ctx.beginPath();
  ctx.ellipse(0, width * 0.052, width * 0.092, width * 0.058, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle forehead tabby markings
  ctx.strokeStyle = `rgba(116, 74, 38, ${nightMix > 0.55 ? 0.55 : 0.45})`;
  ctx.lineWidth = Math.max(0.85, width * 0.015);
  for (const ox of [-0.038, 0, 0.038]) {
    ctx.beginPath();
    ctx.moveTo(width * ox, -width * 0.115);
    ctx.lineTo(width * (ox * 0.65), -width * 0.06);
    ctx.stroke();
  }

  // Calm almond hazel-amber eyes (matches illustrated book art instead of round cartoon buttons!)
  ctx.strokeStyle = ink;
  if (isMeowing) {
    ctx.lineWidth = Math.max(1.2, width * 0.02);
    ctx.beginPath();
    ctx.arc(-width * 0.072, -width * 0.004, width * 0.032, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(width * 0.072, -width * 0.004, width * 0.032, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (isBlinking) {
    ctx.lineWidth = Math.max(1, width * 0.018);
    ctx.beginPath();
    ctx.moveTo(-width * 0.1, 0);
    ctx.lineTo(-width * 0.042, 0.5);
    ctx.moveTo(width * 0.042, 0.5);
    ctx.lineTo(width * 0.1, 0);
    ctx.stroke();
  } else {
    for (const ex of [-width * 0.072, width * 0.072]) {
      ctx.fillStyle = nightMix > 0.55 ? '#9c7838' : '#7b622c';
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(0.75, width * 0.012);
      ctx.beginPath();
      ctx.ellipse(ex, -width * 0.012, width * 0.028, width * 0.02, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#1f1812';
      ctx.beginPath();
      ctx.ellipse(ex, -width * 0.012, width * 0.011, width * 0.018, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fdf7e8';
      ctx.beginPath();
      ctx.arc(ex - width * 0.007, -width * 0.018, Math.max(0.65, width * 0.008), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Delicate dusty-rose nose & gentle mouth
  ctx.fillStyle = '#b6776c';
  ctx.beginPath();
  ctx.moveTo(-width * 0.02, width * 0.024);
  ctx.lineTo(width * 0.02, width * 0.024);
  ctx.lineTo(0, width * 0.045);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(0.75, width * 0.011);
  if (isMeowing) {
    ctx.fillStyle = '#924f49';
    ctx.beginPath();
    ctx.ellipse(0, width * 0.068, width * 0.022, width * 0.02, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(-width * 0.017, width * 0.052, width * 0.017, 0.1, Math.PI * 0.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(width * 0.017, width * 0.052, width * 0.017, 0.1, Math.PI * 0.9);
    ctx.stroke();
  }

  // Fine whiskers
  ctx.strokeStyle = 'rgba(58, 44, 30, 0.5)';
  ctx.lineWidth = Math.max(0.55, width * 0.0075);
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(dir * width * 0.1, width * 0.038);
    ctx.lineTo(dir * width * 0.22, width * 0.022);
    ctx.moveTo(dir * width * 0.1, width * 0.056);
    ctx.lineTo(dir * width * 0.215, width * 0.07);
    ctx.stroke();
  }

  ctx.restore();
  ctx.restore();

  // Delicate drifting "meow~" / "مياو~" note directly above the cat while reacting
  if (isMeowing) {
    const fade = meowT < 0.16 ? meowT / 0.16 : Math.max(0, 1 - (meowT - 0.16) / 0.84);
    const driftY = -h * 0.64 - meowT * width * 0.34;
    ctx.save();
    ctx.globalAlpha *= fade;
    ctx.font = `600 ${Math.max(12, width * 0.168)}px "Lora", Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const text = lang === 'ar' ? 'مياو~' : 'meow~';

    const tw = ctx.measureText(text).width + 18;
    const th = Math.max(22, width * 0.235);
    const bx = -width * 0.12;
    ctx.fillStyle = nightMix > 0.5 ? 'rgba(20, 29, 44, 0.92)' : 'rgba(252, 247, 236, 0.95)';
    ctx.strokeStyle = nightMix > 0.5 ? 'rgba(232, 189, 108, 0.55)' : 'rgba(62, 48, 32, 0.28)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.roundRect(bx - tw / 2, driftY - th / 2, tw, th, th * 0.48);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = nightMix > 0.5 ? '#f7e6c4' : '#244032';
    ctx.fillText(text, bx, driftY + 1);
    ctx.restore();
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
