import type { SceneObjectId } from '../types/portfolio';

export type SimRoomId = 'hub' | 'math' | 'tech' | 'design' | 'library';
export type WallSide = 'north' | 'south' | 'east' | 'west';

export interface SimPoint {
  x: number;
  y: number;
}

export interface HitRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface RoomDoor {
  id: string;
  targetRoom: SimRoomId;
  wall: WallSide;
  x: number;
  y: number;
  hitbox: HitRect;
  label: { en: string; ar: string };
}

export type StationInteractionKind =
  | 'overlay'
  | 'book-math'
  | 'book-library'
  | 'book-studio'
  | 'computer'
  | 'calendar'
  | 'chalkboard'
  | 'engineering'
  | 'gallery'
  | 'drawer'
  | 'cat'
  | 'lamp'
  | 'hub-lamp'
  | 'newspaper'
  | 'entrance-door'
  | 'clock'
  | 'plant'
  | 'artwork-knowledge'
  | 'artwork-wings'
  | 'artwork-verse'
  | 'artwork-birds'
  | 'phone'
  | 'sketchpad';

export interface RoomStation {
  id: string;
  objectId: SceneObjectId;
  interaction?: StationInteractionKind;
  x: number;
  y: number;
  hitbox: HitRect;
  label: { en: string; ar: string };
}

export interface RoomNightGlow {
  x: number;
  y: number;
  radiusPct: number;
  color: string;
}

export interface SimRoomDef {
  id: SimRoomId;
  name: { en: string; ar: string };
  shortName: { en: string; ar: string };
  /** Wall inside this room that contains its painted doorway back to the Lounge (null for hub). */
  doorToHubWall: WallSide | null;
  image: string;
  nightImage: string;
  /** Optional bottom crop ratio (0..1) to trim paper margin strips on day artwork cleanly. */
  dayCropBottomRatio?: number;
  alt: string;
  doors: RoomDoor[];
  stations: RoomStation[];
  nightGlows: RoomNightGlow[];
}

/**
 * Single source of truth for physically valid doorway connections across the studio residence.
 * Every side room's painted wooden doorway visibly opens back into the central Main Lounge
 * (sage sofa visible right through each open door). No side room connects directly to another
 * side room — traveling between two wings routes naturally through the Lounge.
 */
export const ROOM_ADJACENCY: Record<SimRoomId, SimRoomId[]> = {
  hub: ['math', 'design', 'library', 'tech'],
  math: ['hub'],
  design: ['hub'],
  library: ['hub'],
  tech: ['hub'],
};

export const SIM_ROOMS: Record<SimRoomId, SimRoomDef> = {
  hub: {
    id: 'hub',
    name: {
      en: 'Main Lounge',
      ar: 'الصالة الرئيسية',
    },
    shortName: {
      en: 'Lounge',
      ar: 'الصالة',
    },
    doorToHubWall: null,
    image: '/src/assets/images/hub_day_seated_v17_1797935261228.jpg',
    nightImage: '/src/assets/images/hub_night_seated_v17_1797935259626.jpg',
    alt: 'Luminous hand-inked watercolor studio lounge with symmetrical plaster tray ceiling, raised brass and frosted-glass pendant lamp, twin tall multi-pane exterior casement windows flanking the Design and Library doorways, closed walnut entrance door, wooden shoe cabinet with key rack, olive tree, sage green linen sofa with Mohamed Alaa semi-reclined on the left striped cushions completely clear of the wall frames and clock, a single neatly folded rectangular burgundy-and-emerald Islamic prayer rug draped on the right side of the sofa, round X-leg coffee table with half-empty tea glass, empty dessert plate with crumbs and small fork/spoon, matte-black smartphone, and folded newsprint broadsheet, gallery wall with Surah Al-Qasas 28:16 frame, birds-head murmuration sunset print, winged shadow painting, static painted brass wall clock, and doorways to Design, Library, and Tech wings',
    doors: [
      {
        id: 'hub-to-design',
        targetRoom: 'design',
        wall: 'north',
        x: 35.6,
        y: 55.5,
        hitbox: { left: 29.8, top: 34.5, width: 11.4, height: 42.5 },
        label: { en: 'Design Gallery', ar: 'معرض التصميم' },
      },
      {
        id: 'hub-to-library',
        targetRoom: 'library',
        wall: 'north',
        x: 70.5,
        y: 55.5,
        hitbox: { left: 64.8, top: 34.5, width: 11.6, height: 42.0 },
        label: { en: 'Library & Archive', ar: 'المكتبة والأرشيف' },
      },
      {
        id: 'hub-to-tech',
        targetRoom: 'tech',
        wall: 'east',
        x: 94.5,
        y: 56.0,
        hitbox: { left: 89.2, top: 20.0, width: 10.6, height: 74.0 },
        label: { en: 'Tech & AI Studio', ar: 'استوديو التقنية' },
      },
    ],
    stations: [
      {
        id: 'hub-entrance-door',
        objectId: 'character',
        interaction: 'entrance-door',
        x: 6.7,
        y: 56.0,
        hitbox: { left: 1.5, top: 20.0, width: 10.8, height: 74.0 },
        label: { en: 'Apartment Entrance', ar: 'باب الشقة · العودة للخارج' },
      },
      {
        id: 'hub-olive-tree',
        objectId: 'character',
        interaction: 'plant',
        x: 25.5,
        y: 58.0,
        hitbox: { left: 21.8, top: 41.0, width: 7.4, height: 35.5 },
        label: { en: 'Olive Tree', ar: 'شجرة الزيتون' },
      },
      {
        id: 'hub-wall-clock',
        objectId: 'math-book',
        interaction: 'clock',
        x: 45.2,
        y: 44.3,
        hitbox: { left: 41.8, top: 38.2, width: 6.8, height: 12.2 },
        label: { en: 'Brass Wall Clock', ar: 'ساعة الحائط النحاسية' },
      },
      {
        id: 'hub-verse-frame',
        objectId: 'drawing-tools',
        interaction: 'artwork-verse',
        x: 52.0,
        y: 40.7,
        hitbox: { left: 49.5, top: 35.5, width: 4.9, height: 10.3 },
        label: {
          en: 'Surah Al-Qasas · 28:16',
          ar: 'رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي',
        },
      },
      {
        id: 'hub-birds-frame',
        objectId: 'drawing-tools',
        interaction: 'artwork-birds',
        x: 52.0,
        y: 51.0,
        hitbox: { left: 49.5, top: 46.2, width: 4.9, height: 9.8 },
        label: {
          en: 'Freedom of Thought',
          ar: 'ظل الطيور والحرية',
        },
      },
      {
        id: 'hub-wings-frame',
        objectId: 'drawing-tools',
        interaction: 'artwork-wings',
        x: 58.4,
        y: 45.7,
        hitbox: { left: 55.0, top: 35.5, width: 7.0, height: 20.5 },
        label: {
          en: 'If the world refuses to give you wings, grow your own.',
          ar: 'لوحة الأجنحة والظل',
        },
      },
      {
        id: 'hub-ceiling-lamp',
        objectId: 'laptop',
        interaction: 'hub-lamp',
        x: 50.0,
        y: 23.8,
        hitbox: { left: 45.6, top: 7.5, width: 8.8, height: 23.0 },
        label: { en: 'Ceiling Lamp (ON / OFF)', ar: 'مصباح السقف (تشغيل / إيقاف)' },
      },
      {
        id: 'hub-phone',
        objectId: 'laptop',
        interaction: 'phone',
        x: 49.0,
        y: 85.1,
        hitbox: { left: 45.8, top: 81.4, width: 6.4, height: 7.4 },
        label: { en: 'Smartphone · Time & Date', ar: 'الهاتف · الساعة والتاريخ' },
      },
      {
        id: 'hub-newspaper',
        objectId: 'documents',
        interaction: 'newspaper',
        x: 57.5,
        y: 83.2,
        hitbox: { left: 52.8, top: 78.6, width: 9.8, height: 9.4 },
        label: { en: 'The Morning Folio', ar: 'الجريدة التفاعلية' },
      },
      {
        id: 'hub-cat',
        objectId: 'character',
        interaction: 'cat',
        x: 24.4,
        y: 87.2,
        hitbox: { left: 16.8, top: 77.5, width: 15.2, height: 19.5 },
        label: { en: 'Studio Cat', ar: 'قطة الاستوديو' },
      },
      {
        id: 'hub-about',
        objectId: 'character',
        interaction: 'overlay',
        x: 44.5,
        y: 63.5,
        hitbox: { left: 39.6, top: 54.2, width: 9.8, height: 20.2 },
        label: { en: 'Mr. Mohamed · About', ar: 'أ. محمد علاء · عني' },
      },
    ],
    nightGlows: [
      { x: 50.0, y: 24.8, radiusPct: 44, color: 'rgba(255, 212, 132, 0.36)' },
    ],
  },
  math: {
    id: 'math',
    name: {
      en: 'Mathematics Room',
      ar: 'غرفة الرياضيات',
    },
    shortName: {
      en: 'Math',
      ar: 'الرياضيات',
    },
    doorToHubWall: 'east',
    image: '/src/assets/images/studio_math_v4_1797886789082.jpg',
    nightImage: '/src/assets/images/studio_math_v4_1797886789082.jpg',
    alt: 'Uncluttered sunlit mathematics drafting room with slate-green geometry chalkboard, brass pendant lamp, oak drafting desk holding an open spiral parabola sketchbook, brass compass, sage set square, painted brass wire bicycle flip desk calendar, and east doorway opening back to the main lounge',
    doors: [
      {
        id: 'math-to-hub',
        targetRoom: 'hub',
        wall: 'east',
        x: 88.5,
        y: 46,
        hitbox: { left: 79, top: 11, width: 19, height: 70 },
        label: { en: 'Return to Main Lounge', ar: 'العودة إلى الصالة' },
      },
    ],
    stations: [
      {
        id: 'math-wall-chart',
        objectId: 'drawing-tools',
        interaction: 'artwork-knowledge',
        x: 49.7,
        y: 36.0,
        hitbox: { left: 43.7, top: 23.2, width: 12.0, height: 25.6 },
        label: {
          en: 'Knowledge Gives Meaning to Freedom',
          ar: 'المعرفة تمنح الحرية معنى',
        },
      },
      {
        id: 'math-chalkboard',
        objectId: 'math-book',
        interaction: 'chalkboard',
        x: 22,
        y: 26,
        hitbox: { left: 3, top: 2, width: 38, height: 49 },
        label: { en: 'Interactive Chalkboard', ar: 'السبورة التفاعلية' },
      },
      {
        id: 'math-compass-tools',
        objectId: 'math-book',
        interaction: 'engineering',
        x: 33,
        y: 81,
        hitbox: { left: 26, top: 69, width: 13, height: 26 },
        label: { en: 'Compass & Set Square', ar: 'الفرجار وأدوات الهندسة' },
      },
      {
        id: 'math-drafting',
        objectId: 'math-book',
        interaction: 'book-math',
        x: 51,
        y: 78,
        hitbox: { left: 39, top: 66, width: 22, height: 25 },
        label: { en: 'Open Math Notebook', ar: 'فتح دفتر الرياضيات' },
      },
      {
        id: 'math-desk-calendar',
        objectId: 'math-book',
        interaction: 'calendar',
        x: 68.5,
        y: 59.5,
        hitbox: { left: 56.5, top: 44.5, width: 21.5, height: 26.5 },
        label: { en: 'Open Desk Calendar', ar: 'التقويم المكتبي' },
      },
    ],
    nightGlows: [{ x: 50.4, y: 22, radiusPct: 38, color: 'rgba(255, 214, 128, 0.42)' }],
  },
  tech: {
    id: 'tech',
    name: {
      en: 'Tech & AI Studio',
      ar: 'استوديو التقنية',
    },
    shortName: {
      en: 'Tech',
      ar: 'التقنية',
    },
    doorToHubWall: 'west',
    image: '/src/assets/images/studio_tech_v4_1797886790979.jpg',
    nightImage: '/src/assets/images/tech_night_aligned_v4_1797935258144.jpg',
    alt: 'Curated hand-painted AI and educational technology workspace with open silver laptop, articulated brass desk lamp, drawing tablet, painted brass wire bicycle flip desk calendar, two wooden desk drawers with brass pulls, minimalist corkboard, and west doorway opening back to the main lounge',
    doors: [
      {
        id: 'tech-to-hub',
        targetRoom: 'hub',
        wall: 'west',
        x: 13.5,
        y: 45,
        hitbox: { left: 3, top: 8, width: 21, height: 74 },
        label: { en: 'Return to Main Lounge', ar: 'العودة إلى الصالة' },
      },
    ],
    stations: [
      {
        id: 'tech-lamp',
        objectId: 'laptop',
        interaction: 'lamp',
        x: 34.0,
        y: 44.0,
        hitbox: { left: 25.0, top: 28.0, width: 17.4, height: 39.2 },
        label: { en: 'Brass Desk Lamp (ON / OFF)', ar: 'مصباح المكتب (تشغيل / إيقاف)' },
      },
      {
        id: 'tech-sketchbook',
        objectId: 'laptop',
        interaction: 'book-studio',
        x: 36,
        y: 71,
        hitbox: { left: 28, top: 64, width: 15, height: 14 },
        label: { en: 'Open Desk Notebook', ar: 'فتح دفتر الملاحظات' },
      },
      {
        id: 'tech-drawer',
        objectId: 'documents',
        interaction: 'drawer',
        x: 40,
        y: 90,
        hitbox: { left: 29, top: 81, width: 22, height: 18 },
        label: { en: 'Desk Drawers', ar: 'أدراج المكتب' },
      },
      {
        id: 'tech-notes',
        objectId: 'laptop',
        interaction: 'computer',
        x: 44.5,
        y: 25,
        hitbox: { left: 32, top: 9, width: 25, height: 32 },
        label: { en: 'Ideas Corkboard & Workspace', ar: 'لوحة الأفكار ومساحة العمل' },
      },
      {
        id: 'tech-laptop',
        objectId: 'laptop',
        interaction: 'computer',
        x: 51,
        y: 56,
        hitbox: { left: 42, top: 44, width: 18, height: 27 },
        label: { en: 'Open Computer OS', ar: 'فتح الحاسوب' },
      },
      {
        id: 'tech-desk-calendar',
        objectId: 'math-book',
        interaction: 'calendar',
        x: 70.0,
        y: 49.5,
        hitbox: { left: 61.5, top: 40.5, width: 17.8, height: 18.0 },
        label: { en: 'Open Desk Calendar', ar: 'التقويم المكتبي' },
      },
      {
        id: 'tech-tablet',
        objectId: 'drawing-tools',
        interaction: 'sketchpad',
        x: 73.5,
        y: 65.5,
        hitbox: { left: 63.5, top: 59.5, width: 20.0, height: 12.0 },
        label: { en: 'Drawing Tablet · Sketchpad', ar: 'التابلت · سبورة السكتش' },
      },
    ],
    nightGlows: [{ x: 37.2, y: 37.8, radiusPct: 32, color: 'rgba(255, 208, 118, 0.46)' }],
  },
  design: {
    id: 'design',
    name: {
      en: 'Design Gallery',
      ar: 'معرض التصميم',
    },
    shortName: {
      en: 'Design',
      ar: 'التصميم',
    },
    doorToHubWall: 'east',
    image: '/src/assets/images/studio_design_v3_1797845380460.jpg',
    nightImage: '/src/assets/images/design_night_aligned_1797881550664.jpg',
    alt: 'Calm hand-painted creative design gallery with tall sunlit windows, wooden storyboard easel, two balanced framed watercolor art prints, curated oak table with vintage rangefinder camera, color swatch fan, green ruler, watercolor palette, brush jar, and east doorway opening back to the main lounge',
    doors: [
      {
        id: 'design-to-hub',
        targetRoom: 'hub',
        wall: 'east',
        x: 88,
        y: 47,
        hitbox: { left: 79, top: 11, width: 18, height: 72 },
        label: { en: 'Return to Main Lounge', ar: 'العودة إلى الصالة' },
      },
    ],
    stations: [
      {
        id: 'design-easel',
        objectId: 'presentation-board',
        interaction: 'overlay',
        x: 31,
        y: 44,
        hitbox: { left: 21, top: 20, width: 20, height: 54 },
        label: { en: 'Storyboard Easel', ar: 'لوحة العروض' },
      },
      {
        id: 'design-prints',
        objectId: 'drawing-tools',
        interaction: 'gallery',
        x: 54.5,
        y: 34,
        hitbox: { left: 40, top: 19, width: 29, height: 30 },
        label: { en: 'Framed Gallery Prints', ar: 'عرض اللوحات' },
      },
      {
        id: 'design-window-plant',
        objectId: 'drawing-tools',
        interaction: 'plant',
        x: 4.5,
        y: 48.0,
        hitbox: { left: 0.5, top: 32.0, width: 8.5, height: 34.0 },
        label: { en: 'Olive Branch', ar: 'أغصان الزيتون' },
      },
      {
        id: 'design-camera',
        objectId: 'drawing-tools',
        interaction: 'gallery',
        x: 26.8,
        y: 85.0,
        hitbox: { left: 18.0, top: 74.0, width: 19.0, height: 22.0 },
        label: { en: 'Camera · Photo Gallery', ar: 'الكاميرا · معرض الصور' },
      },
      {
        id: 'design-tools',
        objectId: 'drawing-tools',
        interaction: 'gallery',
        x: 56.0,
        y: 85.0,
        hitbox: { left: 38.0, top: 73.0, width: 51.0, height: 26.0 },
        label: { en: 'Image Viewer & Swatches', ar: 'عارض الصور والألوان' },
      },
    ],
    nightGlows: [{ x: 45, y: 28, radiusPct: 26, color: 'rgba(255, 218, 148, 0.34)' }],
  },
  library: {
    id: 'library',
    name: {
      en: 'Library & Archive',
      ar: 'المكتبة والأرشيف',
    },
    shortName: {
      en: 'Library',
      ar: 'المكتبة',
    },
    doorToHubWall: 'west',
    image: '/src/assets/images/studio_library_v3_1797845378697.jpg',
    nightImage: '/src/assets/images/library_night_aligned_1797881550494.jpg',
    alt: 'Tranquil hand-painted double-height library and archive with three arched olive-hill windows, towering oak bookshelves and rolling ladder, cognac reading armchairs, foreground walnut desk holding an open archive book, tied linen folders, rolled blueprints, brass banker lamp, magnifying glass, and west doorway opening back to the main lounge',
    doors: [
      {
        id: 'library-to-hub',
        targetRoom: 'hub',
        wall: 'west',
        x: 16.5,
        y: 45,
        hitbox: { left: 8, top: 8, width: 17, height: 75 },
        label: { en: 'Return to Main Lounge', ar: 'العودة إلى الصالة' },
      },
    ],
    stations: [
      {
        id: 'library-book',
        objectId: 'treehouse-library',
        interaction: 'book-library',
        x: 50,
        y: 84,
        hitbox: { left: 32, top: 71, width: 36, height: 27 },
        label: { en: 'Open Archive Book', ar: 'فتح كتاب الأرشيف' },
      },
      {
        id: 'library-shelves',
        objectId: 'treehouse-library',
        interaction: 'overlay',
        x: 83,
        y: 35,
        hitbox: { left: 67, top: 0, width: 33, height: 70 },
        label: { en: 'Project Shelves', ar: 'أرفف المشاريع' },
      },
      {
        id: 'library-docs',
        objectId: 'documents',
        interaction: 'drawer',
        x: 20,
        y: 84,
        hitbox: { left: 6, top: 71, width: 27, height: 27 },
        label: { en: 'Documents & Blueprints', ar: 'الملفات والمخططات' },
      },
    ],
    nightGlows: [{ x: 79.2, y: 62.5, radiusPct: 34, color: 'rgba(255, 212, 122, 0.48)' }],
  },
};

export const SIM_ROOM_ORDER: SimRoomId[] = ['hub', 'math', 'tech', 'design', 'library'];

export const OBJECT_TO_ROOM: Record<SceneObjectId, SimRoomId> = {
  character: 'hub',
  'math-book': 'math',
  laptop: 'tech',
  'presentation-board': 'design',
  'drawing-tools': 'design',
  'treehouse-library': 'library',
  documents: 'library',
};

export interface ParallaxTransform {
  rotateX: number;
  rotateY: number;
  translateX: number;
  translateY: number;
}

export function computeParallaxTilt(
  normX: number,
  normY: number,
  maxRotateY = 3.8,
  maxRotateX = 2.4,
  maxShiftPct = 1.6
): ParallaxTransform {
  const cx = Math.max(-1, Math.min(1, normX));
  const cy = Math.max(-1, Math.min(1, normY));
  return {
    rotateX: -cy * maxRotateX || 0,
    rotateY: cx * maxRotateY || 0,
    translateX: -cx * maxShiftPct || 0,
    translateY: -cy * maxShiftPct * 0.72 || 0,
  };
}

export function clampFocalOrigin(point: SimPoint): SimPoint {
  return {
    x: Math.max(10, Math.min(90, point.x)),
    y: Math.max(15, Math.min(85, point.y)),
  };
}

/**
 * Check whether two rooms share a direct physical doorway.
 */
export function areRoomsDirectlyConnected(a: SimRoomId, b: SimRoomId): boolean {
  return ROOM_ADJACENCY[a].includes(b);
}

/**
 * Shortest physically valid walk path across real studio doorways (BFS).
 * Example: findRoomPath('math', 'tech') -> ['math', 'hub', 'tech'].
 */
export function findRoomPath(fromRoom: SimRoomId, toRoom: SimRoomId): SimRoomId[] {
  if (fromRoom === toRoom) return [fromRoom];

  const queue: SimRoomId[][] = [[fromRoom]];
  const visited = new Set<SimRoomId>([fromRoom]);

  while (queue.length > 0) {
    const path = queue.shift()!;
    const current = path[path.length - 1];
    for (const neighbor of ROOM_ADJACENCY[current]) {
      if (visited.has(neighbor)) continue;
      const nextPath = [...path, neighbor];
      if (neighbor === toRoom) return nextPath;
      visited.add(neighbor);
      queue.push(nextPath);
    }
  }
  return [fromRoom];
}

/**
 * Returns the doorway ID inside `currentRoom` that leads toward `targetRoom`,
 * or null if already in `targetRoom`.
 */
export function findDoorTowardRoom(
  currentRoom: SimRoomId,
  targetRoom: SimRoomId
): string | null {
  if (currentRoom === targetRoom) return null;
  const path = findRoomPath(currentRoom, targetRoom);
  const nextStep = path[1];
  if (!nextStep) return null;
  return SIM_ROOMS[currentRoom].doors.find((d) => d.targetRoom === nextStep)?.id ?? null;
}

export function isPointInHitRect(point: SimPoint, rect: HitRect): boolean {
  return (
    point.x >= rect.left &&
    point.x <= rect.left + rect.width &&
    point.y >= rect.top &&
    point.y <= rect.top + rect.height
  );
}

/**
 * Spatial compass coordinates of each room on the connected studio residence floorplan.
 * Matches the actual panoramic lounge layout: Math (left/west), Design (upper-left/NW),
 * Library (upper-right/NE), Tech (right/east), Main Lounge (center).
 */
export const ROOM_FLOORPLAN_COORDS: Record<SimRoomId, SimPoint> = {
  hub: { x: 0, y: 0.35 },
  math: { x: -1, y: 0.35 },
  design: { x: -0.65, y: -0.65 },
  library: { x: 0.65, y: -0.65 },
  tech: { x: 1, y: 0.35 },
};

export function getRoomTransitionVector(
  fromRoom: SimRoomId,
  toRoom: SimRoomId
): SimPoint {
  if (fromRoom === toRoom) return { x: 0, y: 0 };
  const a = ROOM_FLOORPLAN_COORDS[fromRoom];
  const b = ROOM_FLOORPLAN_COORDS[toRoom];
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return { x: 0, y: 0 };
  return { x: dx / len, y: dy / len };
}
