import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { translations } from '../data/translations';
import { StudioFloorplan } from './StudioFloorplan';
import { WelcomeIntroPanel } from './WelcomeIntroPanel';
import { ARTWORK_FRAMES } from './ArtworkFrameModal';
import {
  createLeafBurst,
  drawAmbientSunlitAtmosphere,
  drawArtisticWallFrame,
  drawCalendarNumeralsOnPaintedCards,
  drawDiegeticCat,
  drawHubFloorLampOverlay,
  drawLeafParticles,
  drawNewspaperFoldTransition,
  drawNightAtmosphere,
  drawTeaSteamOverlay,
  drawTechLampLightOverlay,
  type CatWakeStage,
  type FallingLeafParticle,
} from '../utils/diegeticObjects';
import {
  playArtworkFrameSound,
  playCameraShutterSound,
  playCatMeow,
  playLampSwitchSound,
  playLeafRustleSound,
  playNewspaperFoldSound,
  playPaperRustleSound,
  speakGreeting,
  stopGreetingSpeech,
} from '../utils/studioAudio';
import {
  SIM_ROOMS,
  findRoomPath,
  getRoomTransitionVector,
  isPointInHitRect,
  type RoomDoor,
  type RoomStation,
  type SimRoomId,
} from '../utils/simulationLogic';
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
  type CameraState,
  type Point2D,
  type Size2D,
} from '../utils/cameraMath';
import type { Language, SceneObjectId } from '../types/portfolio';

interface ImmersiveWorldCanvasProps {
  lang: Language;
  theme: 'light' | 'dark';
  interactionLocked?: boolean;
  roomRequest?: { roomId: SimRoomId; token: number } | null;
  soundMuted?: boolean;
  techLampOn?: boolean;
  hubLampOn?: boolean;
  onToggleSound?: () => void;
  onToggleHubLamp?: () => void;
  onOpenLampModal?: () => void;
  onOpenNewspaper?: () => void;
  onReturnEntrance?: () => void;
  onOpenAboutMe?: () => void;
  onSelectObject: (id: SceneObjectId) => void;
  onInteractStation?: (station: RoomStation) => void;
}

interface HoverTarget {
  kind: 'door' | 'station';
  id: string;
  label: string;
  x: number;
  y: number;
  radiusPct: number;
}

const MAX_ZOOM_FACTOR = 7.5;
const DOUBLE_CLICK_ZOOM = 2.25;
const DRAG_THRESHOLD_PX = 6;
const TRANSITION_DURATION_MS = 320;
const THEME_FADE_DURATION_MS = 380;
const MAX_CANVAS_DPR = 1.5;

const LAMP_FADE_DURATION_MS = 340;
const NEWSPAPER_FOLD_DURATION_MS = 650;
const CAT_MEOW_ANIM_MS = 1350;
const CAT_STAGE_ANIM_MS = 1150;
const CAMERA_FLASH_MS = 240;
const HUB_READING_IMAGE = '/src/assets/images/hub_day_reading_v16_1797934796989.jpg';
const HUB_NIGHT_READING_IMAGE = '/src/assets/images/hub_night_reading_v16_clean_1797934834737.jpg';

export function ImmersiveWorldCanvas({
  lang,
  theme,
  interactionLocked = false,
  roomRequest,
  soundMuted = false,
  techLampOn = true,
  hubLampOn = true,
  onToggleSound,
  onToggleHubLamp,
  onOpenLampModal,
  onOpenNewspaper,
  onReturnEntrance,
  onOpenAboutMe,
  onSelectObject,
  onInteractStation,
}: ImmersiveWorldCanvasProps) {
  const t = translations[lang];
  const isDark = theme === 'dark';
  const isRtl = lang === 'ar';

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [roomId, setRoomId] = useState<SimRoomId>('hub');
  const [hoverText, setHoverText] = useState<string | null>(null);
  const hoverTooltipRef = useRef<HTMLDivElement>(null);
  const [welcomeVisible, setWelcomeVisible] = useState<boolean>(false);

  const lockedRef = useRef(interactionLocked);
  lockedRef.current = interactionLocked;
  const langRef = useRef(lang);
  langRef.current = lang;
  const soundMutedRef = useRef(soundMuted);
  soundMutedRef.current = soundMuted;
  const welcomeVisibleRef = useRef(welcomeVisible);
  welcomeVisibleRef.current = welcomeVisible;
  const techLampOnRef = useRef(techLampOn);
  const techLampMixRef = useRef(techLampOn ? 1 : 0);
  const techLampFadeStartRef = useRef<number>(0);
  const techLampFadeFromRef = useRef(techLampOn ? 1 : 0);
  const techLampFadeActiveRef = useRef(false);
  const hubLampOnRef = useRef(hubLampOn);
  const hubLampMixRef = useRef(hubLampOn ? 1 : 0);
  const hubLampFadeStartRef = useRef<number>(0);
  const hubLampFadeFromRef = useRef(hubLampOn ? 1 : 0);
  const hubLampFadeActiveRef = useRef(false);
  const newspaperFoldedRef = useRef(false);
  const newspaperFoldingRef = useRef(false);
  const newspaperFoldStartRef = useRef<number>(0);
  const catStageRef = useRef<CatWakeStage>(0);
  const catStageChangeRef = useRef<number>(0);
  const catMeowStartRef = useRef<number | null>(null);
  const leafParticlesRef = useRef<FallingLeafParticle[]>([]);
  const cameraFlashStartRef = useRef<number | null>(null);

  const imagesRef = useRef<Partial<Record<SimRoomId, HTMLImageElement>>>({});
  const nightImagesRef = useRef<Partial<Record<SimRoomId, HTMLImageElement>>>({});
  const hubReadingImgRef = useRef<HTMLImageElement | null>(null);
  const hubNightReadingImgRef = useRef<HTMLImageElement | null>(null);
  const artworkImagesRef = useRef<{
    knowledge: HTMLImageElement | null;
    wings: HTMLImageElement | null;
    verse: HTMLImageElement | null;
    birds: HTMLImageElement | null;
  }>({
    knowledge: null,
    wings: null,
    verse: null,
    birds: null,
  });
  const cursorRef = useRef<'grab' | 'grabbing' | 'pointer'>('grab');
  const viewportRef = useRef<Size2D>({ width: 1200, height: 740 });
  const roomIdRef = useRef<SimRoomId>('hub');
  const prevRoomRef = useRef<SimRoomId | null>(null);
  const transitionStartRef = useRef<number>(0);
  const transitionActiveRef = useRef(false);
  const exitGuardRef = useRef(false);
  const isDarkRef = useRef(isDark);
  const themeMixRef = useRef(isDark ? 1 : 0);
  const themeFadeStartRef = useRef<number>(0);
  const themeFadeFromRef = useRef(isDark ? 1 : 0);
  const themeFadeActiveRef = useRef(false);
  const routeQueueRef = useRef<SimRoomId[]>([]);
  const routeTimerRef = useRef<number | null>(null);
  const lastMoveTimeRef = useRef<number>(0);
  const isMovingRef = useRef(false);

  const currentCamRef = useRef<CameraState>({ tx: 0, ty: 0, scale: 1 });
  const targetCamRef = useRef<CameraState>({ tx: 0, ty: 0, scale: 1 });
  const prevCamRef = useRef<CameraState>({ tx: 0, ty: 0, scale: 1 });
  const velocityRef = useRef<Point2D>({ x: 0, y: 0 });
  const coverScaleRef = useRef<number>(1);
  const initializedRoomRef = useRef<SimRoomId | null>(null);
  const hoverRef = useRef<HoverTarget | null>(null);

  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(0);
  const drawFrameRef = useRef<() => void>(() => {});

  const pointersRef = useRef<Map<number, Point2D>>(new Map());
  const dragStartRef = useRef<Point2D | null>(null);
  const lastDragPointRef = useRef<Point2D | null>(null);
  const lastDragTimeRef = useRef<number>(0);
  const dragMovedRef = useRef(false);
  const lastTapRef = useRef<{ time: number; x: number; y: number }>({
    time: 0,
    x: 0,
    y: 0,
  });

  const setCanvasCursor = useCallback((next: 'grab' | 'grabbing' | 'pointer') => {
    if (cursorRef.current === next) return;
    cursorRef.current = next;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = next;
    }
  }, []);

  const scheduleRender = useCallback(() => {
    if (rafRef.current !== null) return;
    lastFrameRef.current = performance.now();
    rafRef.current = window.requestAnimationFrame(() => {
      drawFrameRef.current();
    });
  }, []);

  const getImageSize = useCallback((id: SimRoomId): Size2D => {
    const dayImg = imagesRef.current[id];
    const cropRatio = SIM_ROOMS[id].dayCropBottomRatio ?? 1;
    if (dayImg && dayImg.naturalWidth > 0) {
      return {
        width: dayImg.naturalWidth,
        height: Math.round(dayImg.naturalHeight * cropRatio),
      };
    }
    const nightImg = nightImagesRef.current[id];
    if (nightImg && nightImg.naturalWidth > 0) {
      return { width: nightImg.naturalWidth, height: nightImg.naturalHeight };
    }
    return id === 'hub' ? { width: 1376, height: 768 } : { width: 1200, height: 896 };
  }, []);

  const buildDefaultCamera = useCallback(
    (id: SimRoomId, vp: Size2D, imgSize: Size2D): { cam: CameraState; coverScale: number } => {
      // Every room always fills 100% of the viewport edge-to-edge ('cover', padding 0)
      // so there is never any empty gray or blank border on desktop or mobile.
      const coverScale = computeFitScale(vp, imgSize, 'cover', 0);
      const isNarrowHub = id === 'hub' && vp.width < 640;

      const rawCam = isNarrowHub
        ? computeFocusCamera(vp, imgSize, { x: 50, y: 58 }, coverScale)
        : createCenteredCamera(vp, imgSize, coverScale);

      return {
        coverScale,
        cam: clampCameraOffset(rawCam, vp, imgSize, 0),
      };
    },
    []
  );

  const resetCameraForRoom = useCallback(
    (id: SimRoomId, snap = false) => {
      const vp = viewportRef.current;
      const imgSize = getImageSize(id);
      const { cam, coverScale } = buildDefaultCamera(id, vp, imgSize);
      coverScaleRef.current = coverScale;
      targetCamRef.current = cam;
      if (snap || initializedRoomRef.current !== id) {
        currentCamRef.current = { ...cam };
      }
      velocityRef.current = { x: 0, y: 0 };
      initializedRoomRef.current = id;
      scheduleRender();
    },
    [buildDefaultCamera, getImageSize, scheduleRender]
  );

  // Smoothly cross-fade between sunny daylight and starry lamplit night artwork
  useEffect(() => {
    const prevDark = isDarkRef.current;
    isDarkRef.current = isDark;
    if (prevDark !== isDark) {
      themeFadeFromRef.current = themeMixRef.current;
      themeFadeStartRef.current = performance.now();
      themeFadeActiveRef.current = true;
    } else {
      themeMixRef.current = isDark ? 1 : 0;
    }
    scheduleRender();
  }, [isDark, scheduleRender]);

  // Smoothly animate Tech & AI Studio brass desk lamp ON/OFF lighting
  useEffect(() => {
    const prevOn = techLampOnRef.current;
    techLampOnRef.current = techLampOn;
    if (prevOn !== techLampOn) {
      techLampFadeFromRef.current = techLampMixRef.current;
      techLampFadeStartRef.current = performance.now();
      techLampFadeActiveRef.current = true;
    } else {
      techLampMixRef.current = techLampOn ? 1 : 0;
    }
    scheduleRender();
  }, [techLampOn, scheduleRender]);

  // Smoothly animate Main Lounge arched brass floor lamp ON/OFF lighting
  useEffect(() => {
    const prevOn = hubLampOnRef.current;
    hubLampOnRef.current = hubLampOn;
    if (prevOn !== hubLampOn) {
      hubLampFadeFromRef.current = hubLampMixRef.current;
      hubLampFadeStartRef.current = performance.now();
      hubLampFadeActiveRef.current = true;
    } else {
      hubLampMixRef.current = hubLampOn ? 1 : 0;
    }
    scheduleRender();
  }, [hubLampOn, scheduleRender]);

  // Stop any welcome speech on unmount
  useEffect(() => {
    return () => {
      stopGreetingSpeech();
    };
  }, []);

  // Two-phase image preloading: load only the visible Lounge + current-theme assets immediately,
  // then calmly stream the remaining rooms & opposite-theme paintings sequentially during idle time.
  useEffect(() => {
    let active = true;
    const isDarkNow = isDarkRef.current;

    const loadImg = (src: string, onReady: (img: HTMLImageElement) => void): Promise<void> =>
      new Promise((resolve) => {
        if (!active) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (active) onReady(img);
          resolve();
        };
        img.onerror = () => {
          if (active) scheduleRender();
          resolve();
        };
        img.src = src;
      });

    const loadRoomDay = (id: SimRoomId) =>
      imagesRef.current[id]
        ? Promise.resolve()
        : loadImg(SIM_ROOMS[id].image, (img) => {
            imagesRef.current[id] = img;
            if (id === roomIdRef.current && !transitionActiveRef.current) {
              resetCameraForRoom(id, true);
            } else {
              scheduleRender();
            }
          });

    const loadRoomNight = (id: SimRoomId) => {
      const nightUrl = SIM_ROOMS[id].nightImage;
      if (!nightUrl || nightUrl === SIM_ROOMS[id].image || nightImagesRef.current[id]) {
        return Promise.resolve();
      }
      return loadImg(nightUrl, (img) => {
        nightImagesRef.current[id] = img;
        if (id === roomIdRef.current && isDarkRef.current) {
          scheduleRender();
        }
      });
    };

    const loadHubReadingDay = () =>
      hubReadingImgRef.current
        ? Promise.resolve()
        : loadImg(HUB_READING_IMAGE, (img) => {
            hubReadingImgRef.current = img;
            if (roomIdRef.current === 'hub') scheduleRender();
          });

    const loadHubReadingNight = () =>
      !HUB_NIGHT_READING_IMAGE || hubNightReadingImgRef.current
        ? Promise.resolve()
        : loadImg(HUB_NIGHT_READING_IMAGE, (img) => {
            hubNightReadingImgRef.current = img;
            if (roomIdRef.current === 'hub' && isDarkRef.current) scheduleRender();
          });

    const loadArt = (key: 'knowledge' | 'wings' | 'verse' | 'birds') =>
      artworkImagesRef.current[key]
        ? Promise.resolve()
        : loadImg(ARTWORK_FRAMES[key].image, (img) => {
            artworkImagesRef.current[key] = img;
            scheduleRender();
          });

    // Phase 1: prioritize currently visible Lounge scene & framed prints immediately
    const priorityTasks: Array<Promise<void>> = [
      loadRoomDay('hub'),
      ...(isDarkNow ? [loadRoomNight('hub'), loadHubReadingNight()] : [loadHubReadingDay()]),
      loadArt('verse'),
      loadArt('birds'),
      loadArt('wings'),
    ];

    let idleHandle: number | null = null;
    let fallbackTimer: number | null = null;

    const startBackgroundQueue = async () => {
      const deferredTasks: Array<() => Promise<void>> = [
        () => (isDarkNow ? loadHubReadingDay() : loadHubReadingNight()),
        () => (isDarkNow ? Promise.resolve() : loadRoomNight('hub')),
        () => loadRoomDay('tech'),
        () => loadRoomNight('tech'),
        () => loadRoomDay('design'),
        () => loadRoomNight('design'),
        () => loadRoomDay('math'),
        () => loadRoomNight('math'),
        () => loadRoomDay('library'),
        () => loadRoomNight('library'),
        () => loadArt('knowledge'),
      ];
      for (const task of deferredTasks) {
        if (!active) return;
        await task();
      }
    };

    void Promise.all(priorityTasks).then(() => {
      if (!active) return;
      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof win.requestIdleCallback === 'function') {
        idleHandle = win.requestIdleCallback(() => void startBackgroundQueue(), { timeout: 1400 });
      } else {
        fallbackTimer = window.setTimeout(() => void startBackgroundQueue(), 700);
      }
    });

    return () => {
      active = false;
      const win = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleHandle !== null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleHandle);
      }
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
      }
    };
  }, [resetCameraForRoom, scheduleRender]);

  // Gentle idle tick so live diegetic wall/digital clocks, starry twilight sky,
  // and the studio cat's peaceful breathing/tail sway stay subtly alive without spinning 60Hz.
  // Pauses cleanly while the About Me typewriter intro is open to eliminate background flicker.
  useEffect(() => {
    const id = window.setInterval(() => {
      if (lockedRef.current || welcomeVisibleRef.current) return;
      const room = roomIdRef.current;
      const hasLiveClock = room === 'tech' || room === 'math';
      if (hasLiveClock || isDarkRef.current) {
        scheduleRender();
      }
    }, 450);
    return () => window.clearInterval(id);
  }, [scheduleRender]);

  // Repaint a single crisp frame when About intro opens (to show aura and freeze) or closes (to resume)
  useEffect(() => {
    scheduleRender();
  }, [welcomeVisible, scheduleRender]);

  const clearRouteQueue = useCallback(() => {
    routeQueueRef.current = [];
    if (routeTimerRef.current !== null) {
      window.clearTimeout(routeTimerRef.current);
      routeTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearRouteQueue();
  }, [clearRouteQueue]);

  const enterRoom = useCallback(
    (nextId: SimRoomId, focusPct?: Point2D, fromQueue = false) => {
      if (nextId === roomIdRef.current) {
        if (!fromQueue) clearRouteQueue();
        return;
      }

      // If jumping between two non-adjacent rooms (e.g. Math -> Tech on mini-map),
      // route physically step-by-step through the Main Lounge instead of teleporting through walls.
      if (!fromQueue) {
        clearRouteQueue();
        const path = findRoomPath(roomIdRef.current, nextId);
        if (path.length > 2) {
          routeQueueRef.current = path.slice(2);
          enterRoom(path[1], undefined, true);
          return;
        }
      }

      const curId = roomIdRef.current;
      const vp = viewportRef.current;
      const curSize = getImageSize(curId);

      prevRoomRef.current = curId;
      prevCamRef.current = focusPct
        ? clampCameraOffset(
            computeFocusCamera(
              vp,
              curSize,
              focusPct,
              Math.max(currentCamRef.current.scale * 1.45, coverScaleRef.current * 1.65)
            ),
            vp,
            curSize,
            0
          )
        : { ...currentCamRef.current };

      transitionStartRef.current = performance.now();
      transitionActiveRef.current = true;
      hoverRef.current = null;
      leafParticlesRef.current = [];
      velocityRef.current = { x: 0, y: 0 };

      roomIdRef.current = nextId;
      setRoomId(nextId);

      const nextSize = getImageSize(nextId);
      const { cam: target, coverScale } = buildDefaultCamera(nextId, vp, nextSize);
      coverScaleRef.current = coverScale;

      // Compass-directional arrival glide matching the physical studio floorplan
      // (walking left into Math, right into Tech, up into Design/Library, etc.)
      const dir = getRoomTransitionVector(curId, nextId);
      const arrivalScale = coverScale * 1.1;
      const panShiftX = -dir.x * Math.min(72, vp.width * 0.08);
      const panShiftY = -dir.y * Math.min(48, vp.height * 0.07);
      const arrivalCam = clampCameraOffset(
        {
          scale: arrivalScale,
          tx:
            vp.width / 2 -
            ((vp.width / 2 - target.tx) / target.scale) * arrivalScale +
            panShiftX,
          ty:
            vp.height / 2 -
            ((vp.height / 2 - target.ty) / target.scale) * arrivalScale +
            panShiftY,
        },
        vp,
        nextSize,
        0
      );

      currentCamRef.current = arrivalCam;
      targetCamRef.current = target;
      initializedRoomRef.current = nextId;
      setCanvasCursor('grab');
      scheduleRender();

      // Continue walking through the next doorway after briefly arriving in the Lounge
      if (routeQueueRef.current.length > 0) {
        const upcoming = routeQueueRef.current.shift()!;
        routeTimerRef.current = window.setTimeout(() => {
          routeTimerRef.current = null;
          enterRoom(upcoming, undefined, true);
        }, TRANSITION_DURATION_MS + 140);
      }
    },
    [buildDefaultCamera, clearRouteQueue, getImageSize, scheduleRender, setCanvasCursor]
  );

  // External room navigation requests (global search or brand logo click)
  useEffect(() => {
    if (!roomRequest) return;
    if (roomRequest.roomId === roomIdRef.current) {
      resetCameraForRoom(roomRequest.roomId, false);
      return;
    }
    enterRoom(roomRequest.roomId);
  }, [roomRequest, enterRoom, resetCameraForRoom]);

  // Clear hover label and active gesture state when an object modal locks background interaction
  useEffect(() => {
    if (interactionLocked) {
      hoverRef.current = null;
      setHoverText(null);
      pointersRef.current.clear();
      dragStartRef.current = null;
      lastDragPointRef.current = null;
      dragMovedRef.current = false;
      velocityRef.current = { x: 0, y: 0 };
      setCanvasCursor('grab');
    }
  }, [interactionLocked, setCanvasCursor]);

  // Escape returns smoothly to the panoramic 3D lounge (ignored when an object modal is open)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || lockedRef.current) return;
      if (roomIdRef.current !== 'hub') {
        enterRoom('hub');
      } else {
        resetCameraForRoom('hub', false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enterRoom, resetCameraForRoom]);

  // High-DPI opaque on-demand Canvas render engine (zero empty borders, cached night lighting)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const drawRoomLayer = (
      id: SimRoomId,
      cam: CameraState,
      alpha: number,
      nightMix: number,
      smoothingQuality: 'medium' | 'high'
    ) => {
      const dayImg = imagesRef.current[id];
      const nightImg = nightImagesRef.current[id];
      const baseImg = dayImg?.complete && dayImg.naturalWidth > 0 ? dayImg : nightImg;
      if (!baseImg || !baseImg.complete || baseImg.naturalWidth === 0) return;

      const vp = viewportRef.current;
      const logicalSize = getImageSize(id);
      const natW = logicalSize.width;
      const natH = logicalSize.height;
      const drawW = natW * cam.scale;
      const drawH = natH * cam.scale;

      // Clamp strictly to viewport and source bounds to prevent sub-pixel gaps or out-of-range reads
      const destLeft = Math.max(0, cam.tx);
      const destTop = Math.max(0, cam.ty);
      const destRight = Math.min(vp.width, cam.tx + drawW);
      const destBottom = Math.min(vp.height, cam.ty + drawH);
      const destW = destRight - destLeft;
      const destH = destBottom - destTop;
      if (destW <= 0 || destH <= 0) return;

      const srcX = Math.max(0, Math.min(natW, (destLeft - cam.tx) / cam.scale));
      const srcY = Math.max(0, Math.min(natH, (destTop - cam.ty) / cam.scale));
      const srcW = Math.max(0.01, Math.min(natW - srcX, destW / cam.scale));
      const srcH = Math.max(0.01, Math.min(natH - srcY, destH / cam.scale));

      const hasSeparateNight =
        Boolean(nightImg && nightImg.complete && nightImg.naturalWidth > 0) &&
        SIM_ROOMS[id].nightImage !== SIM_ROOMS[id].image;
      const hasDay = Boolean(dayImg && dayImg.complete && dayImg.naturalWidth > 0);
      const dayCropRatio = SIM_ROOMS[id].dayCropBottomRatio ?? 1;

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = smoothingQuality;

      const blit = (img: HTMLImageElement, layerAlpha: number, isDayLayer: boolean) => {
        if (layerAlpha <= 0.002) return;
        const effectiveH = isDayLayer ? img.naturalHeight * dayCropRatio : img.naturalHeight;
        const rx = img.naturalWidth / natW;
        const ry = effectiveH / natH;
        ctx.globalAlpha = layerAlpha;
        ctx.drawImage(
          img,
          srcX * rx,
          srcY * ry,
          srcW * rx,
          srcH * ry,
          destLeft,
          destTop,
          destW + 0.5,
          destH + 0.5
        );
      };

      const nowPerf = performance.now();
      const readingImg = hubReadingImgRef.current;
      const nightReadingImg = hubNightReadingImgRef.current;
      const hasReadingDay = Boolean(readingImg && readingImg.complete && readingImg.naturalWidth > 0);
      const hasReadingNight = Boolean(
        nightReadingImg && nightReadingImg.complete && nightReadingImg.naturalWidth > 0
      );
      const isHubReading = id === 'hub' && !newspaperFoldedRef.current && (hasReadingDay || hasReadingNight);
      const isHubFolding = id === 'hub' && newspaperFoldingRef.current;
      const foldProgress = isHubFolding
        ? Math.min(1, Math.max(0, (nowPerf - newspaperFoldStartRef.current) / NEWSPAPER_FOLD_DURATION_MS))
        : 0;

      const drawPair = (
        dImg: HTMLImageElement | null | undefined,
        nImg: HTMLImageElement | null | undefined,
        hasD: boolean,
        hasN: boolean,
        layerAlpha: number
      ) => {
        if (layerAlpha <= 0.002) return;
        if (!hasN) {
          if (hasD) blit(dImg!, layerAlpha, true);
        } else if (nightMix <= 0.002) {
          if (hasD) blit(dImg!, layerAlpha, true);
        } else if (nightMix >= 0.998 || !hasD) {
          blit(nImg!, layerAlpha, false);
        } else {
          blit(dImg!, layerAlpha, true);
          blit(nImg!, layerAlpha * nightMix, false);
        }
      };

      // Draw crisp pixel-aligned Day / Night room painting across all states
      if (isHubReading && !isHubFolding) {
        drawPair(readingImg, nightReadingImg, hasReadingDay, hasReadingNight, alpha);
      } else if (isHubFolding && (hasReadingDay || hasReadingNight)) {
        drawPair(readingImg, nightReadingImg, hasReadingDay, hasReadingNight, alpha * (1 - foldProgress));
        drawPair(dayImg, nightImg, hasDay, hasSeparateNight, alpha * foldProgress);
      } else {
        drawPair(dayImg, nightImg, hasDay, hasSeparateNight, alpha);
      }

      // Fallback procedural twilight ONLY if a separate night asset failed to load
      const usingRealNight = isHubReading && !isHubFolding ? hasReadingNight : hasSeparateNight;
      if (!usingRealNight && nightMix > 0.005) {
        ctx.globalAlpha = alpha;
        drawNightAtmosphere(
          ctx,
          id,
          cam.tx,
          cam.ty,
          drawW,
          drawH,
          nightMix,
          nowPerf,
          Boolean(prefersReduced),
          { techLampOnMix: techLampMixRef.current }
        );
      }

      // Ultra-subtle drifting sunlit dust motes in daytime window shafts
      ctx.globalAlpha = alpha;
      drawAmbientSunlitAtmosphere(
        ctx,
        cam.tx,
        cam.ty,
        drawW,
        drawH,
        nightMix,
        nowPerf,
        Boolean(prefersReduced) || welcomeVisibleRef.current
      );

      // Live directional illumination for the articulated brass desk lamp in Tech & AI Studio (Day & Night!)
      if (id === 'tech') {
        ctx.globalAlpha = alpha;
        drawTechLampLightOverlay(
          ctx,
          cam.tx,
          cam.ty,
          drawW,
          drawH,
          techLampMixRef.current,
          nightMix
        );
      }

      // Physically integrated diegetic timepieces, wall chart & studio cat in exact world perspective
      const hoveredId =
        id === roomIdRef.current && !isMovingRef.current ? hoverRef.current?.id ?? null : null;
      const wallNow = new Date();
      ctx.globalAlpha = alpha;

      if (id === 'hub') {
        // Functional arched brass floor lamp ON/OFF lighting (no neon or harsh bloom)
        drawHubFloorLampOverlay(
          ctx,
          cam.tx,
          cam.ty,
          drawW,
          drawH,
          hubLampMixRef.current,
          nightMix
        );

        // Wall clock stays cleanly static as part of the painted artwork.
        // Clicking it opens WallClockModal with the live ticking analog & digital clock.
        const drawFramedPrint = (
          img: HTMLImageElement | null,
          tlPct: { x: number; y: number },
          brPct: { x: number; y: number },
          isHovered: boolean
        ) => {
          if (!img || !img.complete || img.naturalWidth === 0) return;
          const tl = worldPctToScreen(cam, tlPct, { width: natW, height: natH });
          const br = worldPctToScreen(cam, brPct, { width: natW, height: natH });
          const w = br.x - tl.x;
          const h = br.y - tl.y;
          ctx.save();
          ctx.beginPath();
          ctx.rect(tl.x, tl.y, w, h);
          ctx.clip();
          // Cover-crop cleanly to fill the wooden frame mat with no distortion
          const imgRatio = img.naturalWidth / img.naturalHeight;
          const boxRatio = w / h;
          let sx = 0;
          let sy = 0;
          let sw = img.naturalWidth;
          let sh = img.naturalHeight;
          if (imgRatio > boxRatio) {
            sw = img.naturalHeight * boxRatio;
            sx = (img.naturalWidth - sw) * 0.5;
          } else {
            sh = img.naturalWidth / boxRatio;
            sy = (img.naturalHeight - sh) * 0.5;
          }
          ctx.drawImage(img, sx, sy, sw, sh, tl.x, tl.y, w, h);
          if (nightMix > 0.01) {
            ctx.globalCompositeOperation = 'multiply';
            ctx.fillStyle = `rgba(62, 74, 108, ${0.42 * nightMix})`;
            ctx.fillRect(tl.x, tl.y, w, h);
            ctx.globalCompositeOperation = 'source-over';
          }
          ctx.strokeStyle = isHovered
            ? nightMix > 0.5
              ? 'rgba(255, 214, 128, 0.85)'
              : 'rgba(255, 131, 64, 0.85)'
            : 'rgba(42, 30, 18, 0.30)';
          ctx.lineWidth = isHovered ? Math.max(1.5, drawW * 0.0018) : Math.max(0.75, drawW * 0.0008);
          ctx.strokeRect(tl.x, tl.y, w, h);
          ctx.restore();
        };

        // Render the EXACT same image files seen inside ArtworkFrameModal on all 3 wall frames
        // Unified pixel-locked coordinates across Day, Night, Reading, and Seated v14 scenes
        drawFramedPrint(
          artworkImagesRef.current.verse,
          { x: 49.95, y: 36.6 },
          { x: 53.25, y: 44.3 },
          hoveredId === 'hub-verse-frame'
        );
        drawFramedPrint(
          artworkImagesRef.current.birds,
          { x: 49.95, y: 47.0 },
          { x: 53.25, y: 54.8 },
          hoveredId === 'hub-birds-frame'
        );
        drawFramedPrint(
          artworkImagesRef.current.wings,
          { x: 55.6, y: 36.6 },
          { x: 61.35, y: 54.8 },
          hoveredId === 'hub-wings-frame'
        );

        // Brief folded newspaper animation moving from Mohamed's hands onto the round coffee table
        if (isHubFolding) {
          const fromPt = worldPctToScreen(cam, { x: 48.8, y: 64.0 }, { width: natW, height: natH });
          const toPt = worldPctToScreen(cam, { x: 56.8, y: 83.2 }, { width: natW, height: natH });
          drawNewspaperFoldTransition(
            ctx,
            fromPt.x,
            fromPt.y,
            toPt.x,
            toPt.y,
            Math.max(48, drawW * 0.072),
            foldProgress
          );
        }

        // Gentle rising steam wisps ONLY while reading (tea is still full & hot)
        if (!newspaperFoldedRef.current && !isHubFolding) {
          const teaSp = worldPctToScreen(cam, { x: 46.5, y: 79.0 }, { width: natW, height: natH });
          drawTeaSteamOverlay(
            ctx,
            teaSp.x,
            teaSp.y,
            Math.max(11, drawW * 0.014),
            nowPerf,
            0.9,
            nightMix,
            Boolean(prefersReduced) || welcomeVisibleRef.current
          );
        }

        // Subtle warm golden aura behind Mohamed while the About intro panel is open
        if (welcomeVisibleRef.current && alpha > 0.5) {
          const mohSp = worldPctToScreen(cam, { x: 43.2, y: 62.5 }, { width: natW, height: natH });
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const auraR = Math.max(48, drawW * 0.11);
          const g = ctx.createRadialGradient(mohSp.x, mohSp.y, 0, mohSp.x, mohSp.y, auraR);
          g.addColorStop(0, nightMix > 0.5 ? 'rgba(255, 224, 152, 0.22)' : 'rgba(255, 240, 194, 0.24)');
          g.addColorStop(1, 'rgba(255, 224, 152, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(mohSp.x, mohSp.y, auraR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Enlarged 5-stage interactive curled tabby studio cat on the warm terracotta striped rug
        const catSp = worldPctToScreen(cam, { x: 24.4, y: 87.2 }, { width: natW, height: natH });
        const catW = Math.max(106, drawW * 0.132);
        const meowAge =
          catMeowStartRef.current !== null ? nowPerf - catMeowStartRef.current : null;
        const stageAge =
          catStageChangeRef.current > 0 ? nowPerf - catStageChangeRef.current : 9999;
        drawDiegeticCat(
          ctx,
          catSp.x,
          catSp.y,
          catW,
          nowPerf,
          nightMix,
          hoveredId === 'hub-cat',
          meowAge,
          langRef.current,
          Boolean(prefersReduced) || welcomeVisibleRef.current,
          catStageRef.current,
          stageAge
        );
      } else if (id === 'math') {
        const chartTL = worldPctToScreen(cam, { x: 43.9, y: 23.4 }, { width: natW, height: natH });
        const chartBR = worldPctToScreen(cam, { x: 55.5, y: 48.6 }, { width: natW, height: natH });
        drawArtisticWallFrame(
          ctx,
          chartTL.x,
          chartTL.y,
          chartBR.x - chartTL.x,
          chartBR.y - chartTL.y,
          artworkImagesRef.current.knowledge,
          ARTWORK_FRAMES.knowledge.quote,
          nightMix,
          hoveredId === 'math-wall-chart',
          'right'
        );

        // Live bold ink numerals painted directly onto the 2 blank hanging cards of the brass bicycle calendar in studio_math_v4
        drawCalendarNumeralsOnPaintedCards(
          ctx,
          { centerXPct: 68.20, centerYPct: 59.38, widthPct: 3.27, heightPct: 9.89, skewY: 0.24 },
          { centerXPct: 72.35, centerYPct: 61.20, widthPct: 3.41, heightPct: 10.42, skewY: 0.24 },
          cam.tx,
          cam.ty,
          drawW,
          drawH,
          wallNow,
          nightMix,
          hoveredId === 'math-desk-calendar'
        );
      } else if (id === 'tech') {
        // Live bold ink numerals painted directly onto the 2 blank hanging cards of the brass bicycle calendar in studio_tech_v4
        drawCalendarNumeralsOnPaintedCards(
          ctx,
          { centerXPct: 71.37, centerYPct: 50.13, widthPct: 3.05, heightPct: 8.07, skewY: 0.0 },
          { centerXPct: 75.65, centerYPct: 50.13, widthPct: 3.05, heightPct: 8.07, skewY: 0.0 },
          cam.tx,
          cam.ty,
          drawW,
          drawH,
          wallNow,
          nightMix,
          hoveredId === 'tech-desk-calendar'
        );
      }

      // Whisper-soft painterly radial illumination on pointer hover (zero text, zero boxes)
      const hover = hoverRef.current;
      if (
        hover &&
        id === roomIdRef.current &&
        alpha > 0.7 &&
        pointersRef.current.size === 0 &&
        !isMovingRef.current
      ) {
        const sp = worldPctToScreen(cam, { x: hover.x, y: hover.y }, {
          width: natW,
          height: natH,
        });
        const rad = (hover.radiusPct / 100) * Math.max(drawW, drawH);
        const grad = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, rad);
        const darkGlow = nightMix > 0.5;
        grad.addColorStop(
          0,
          darkGlow ? 'rgba(255, 224, 152, 0.24)' : 'rgba(255, 244, 204, 0.24)'
        );
        grad.addColorStop(
          0.6,
          darkGlow ? 'rgba(244, 204, 122, 0.09)' : 'rgba(244, 206, 130, 0.08)'
        );
        grad.addColorStop(1, 'rgba(255, 240, 198, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // Scattered fluttering olive leaves when visitors touch a studio plant
      if (id === roomIdRef.current && leafParticlesRef.current.length > 0) {
        drawLeafParticles(
          ctx,
          leafParticlesRef.current,
          cam.tx,
          cam.ty,
          drawW,
          drawH,
          nightMix
        );
      }

      ctx.restore();
    };

    const render = () => {
      rafRef.current = null;

      const now = performance.now();
      const dt = Math.min(64, Math.max(1, now - lastFrameRef.current));
      lastFrameRef.current = now;

      const vp = viewportRef.current;
      const activeId = roomIdRef.current;
      const imgSize = getImageSize(activeId);
      const targetNight = isDarkRef.current ? 1 : 0;
      const activePointer = pointersRef.current.size > 0;

      let needsNextFrame = false;

      // Smooth Day ↔ Starry Night cross-fade animation
      if (themeFadeActiveRef.current) {
        if (prefersReduced) {
          themeMixRef.current = targetNight;
          themeFadeActiveRef.current = false;
        } else {
          const elapsed = now - themeFadeStartRef.current;
          const rawT = Math.min(1, elapsed / THEME_FADE_DURATION_MS);
          const eased = 1 - Math.pow(1 - rawT, 3);
          themeMixRef.current =
            themeFadeFromRef.current + (targetNight - themeFadeFromRef.current) * eased;
          if (rawT >= 1) {
            themeMixRef.current = targetNight;
            themeFadeActiveRef.current = false;
          } else {
            needsNextFrame = true;
          }
        }
      } else {
        themeMixRef.current = targetNight;
      }
      const nightMix = themeMixRef.current;

      // Smooth Tech desk lamp ON/OFF lighting fade
      const targetLamp = techLampOnRef.current ? 1 : 0;
      if (techLampFadeActiveRef.current) {
        if (prefersReduced) {
          techLampMixRef.current = targetLamp;
          techLampFadeActiveRef.current = false;
        } else {
          const elapsed = now - techLampFadeStartRef.current;
          const rawT = Math.min(1, elapsed / LAMP_FADE_DURATION_MS);
          const eased = 1 - Math.pow(1 - rawT, 3);
          techLampMixRef.current =
            techLampFadeFromRef.current + (targetLamp - techLampFadeFromRef.current) * eased;
          if (rawT >= 1) {
            techLampMixRef.current = targetLamp;
            techLampFadeActiveRef.current = false;
          } else {
            needsNextFrame = true;
          }
        }
      } else {
        techLampMixRef.current = targetLamp;
      }

      // Smooth Main Lounge floor lamp ON/OFF lighting fade
      const targetHubLamp = hubLampOnRef.current ? 1 : 0;
      if (hubLampFadeActiveRef.current) {
        if (prefersReduced) {
          hubLampMixRef.current = targetHubLamp;
          hubLampFadeActiveRef.current = false;
        } else {
          const elapsed = now - hubLampFadeStartRef.current;
          const rawT = Math.min(1, elapsed / LAMP_FADE_DURATION_MS);
          const eased = 1 - Math.pow(1 - rawT, 3);
          hubLampMixRef.current =
            hubLampFadeFromRef.current + (targetHubLamp - hubLampFadeFromRef.current) * eased;
          if (rawT >= 1) {
            hubLampMixRef.current = targetHubLamp;
            hubLampFadeActiveRef.current = false;
          } else {
            needsNextFrame = true;
          }
        }
      } else {
        hubLampMixRef.current = targetHubLamp;
      }

      // Newspaper folding animation onto coffee table
      if (newspaperFoldingRef.current) {
        const foldAge = now - newspaperFoldStartRef.current;
        if (foldAge >= NEWSPAPER_FOLD_DURATION_MS || prefersReduced) {
          newspaperFoldingRef.current = false;
          newspaperFoldedRef.current = true;
        } else {
          needsNextFrame = true;
        }
      }

      // Keep smooth animation frames running briefly while the cat transitions stages or meows
      if (catStageChangeRef.current > 0 && !prefersReduced) {
        if (now - catStageChangeRef.current < CAT_STAGE_ANIM_MS) {
          needsNextFrame = true;
        }
      }
      if (catMeowStartRef.current !== null) {
        const age = now - catMeowStartRef.current;
        if (age < CAT_MEOW_ANIM_MS && !prefersReduced) {
          needsNextFrame = true;
        } else if (age >= CAT_MEOW_ANIM_MS) {
          catMeowStartRef.current = null;
        }
      }

      // Step falling olive-leaf particles with gentle flutter physics
      if (leafParticlesRef.current.length > 0) {
        const dtSec = Math.min(0.05, dt / 1000);
        const nextLeaves: FallingLeafParticle[] = [];
        for (const lf of leafParticlesRef.current) {
          const life = lf.life + dtSec;
          if (life >= lf.maxLife) continue;
          const sway = Math.sin(life * 3.1 + lf.swayPhase) * lf.swayAmp;
          nextLeaves.push({
            ...lf,
            life,
            xPct: lf.xPct + (lf.vxPct + sway) * dtSec,
            yPct: lf.yPct + lf.vyPct * dtSec,
            vxPct: lf.vxPct * Math.pow(0.28, dtSec),
            vyPct: lf.vyPct + 8.4 * dtSec,
            angle: lf.angle + lf.spin * dtSec,
          });
        }
        leafParticlesRef.current = nextLeaves;
        if (nextLeaves.length > 0 && !prefersReduced) {
          needsNextFrame = true;
        }
      }

      // Optical camera shutter flash fade
      let cameraFlashAlpha = 0;
      if (cameraFlashStartRef.current !== null) {
        const flashAge = now - cameraFlashStartRef.current;
        if (flashAge >= CAMERA_FLASH_MS) {
          cameraFlashStartRef.current = null;
        } else {
          cameraFlashAlpha = Math.max(0, 1 - flashAge / CAMERA_FLASH_MS) * 0.72;
          needsNextFrame = true;
        }
      }

      // Inertial release panning strictly clamped to the painted image edges
      if (!activePointer) {
        const v = velocityRef.current;
        if (Math.abs(v.x) > 0 || Math.abs(v.y) > 0) {
          targetCamRef.current = clampCameraOffset(
            {
              ...targetCamRef.current,
              tx: targetCamRef.current.tx + v.x * dt,
              ty: targetCamRef.current.ty + v.y * dt,
            },
            vp,
            imgSize,
            0
          );
          const decayed = decayVelocity(v.x, v.y, dt, 0.91);
          velocityRef.current =
            Math.hypot(decayed.x, decayed.y) < 0.01 ? { x: 0, y: 0 } : decayed;
          if (velocityRef.current.x !== 0 || velocityRef.current.y !== 0) {
            needsNextFrame = true;
          }
          currentCamRef.current = { ...targetCamRef.current };
        }
      }

      // Direct 1:1 tracking while dragging/pinching (zero input lag);
      // crisp responsive damping for wheel zoom, double-click zoom & room fly-in.
      if (prefersReduced || activePointer) {
        currentCamRef.current = { ...targetCamRef.current };
      } else {
        const nextCam = dampCamera(currentCamRef.current, targetCamRef.current, dt, 0.42);
        const diff =
          Math.abs(nextCam.tx - targetCamRef.current.tx) +
          Math.abs(nextCam.ty - targetCamRef.current.ty) +
          Math.abs(nextCam.scale - targetCamRef.current.scale) * 200;
        if (diff < 0.12) {
          currentCamRef.current = { ...targetCamRef.current };
        } else {
          currentCamRef.current = clampCameraOffset(nextCam, vp, imgSize, 0);
          needsNextFrame = true;
        }
      }

      const movingNow = activePointer || needsNextFrame || transitionActiveRef.current;
      isMovingRef.current = movingNow;
      if (movingNow) {
        lastMoveTimeRef.current = now;
      }
      const smoothingQuality: 'medium' | 'high' = movingNow ? 'medium' : 'high';

      // Solid matching base fallback visible only briefly during initial image decode
      ctx.fillStyle = nightMix > 0.5 ? '#0e1629' : '#f2ece0';
      ctx.fillRect(0, 0, vp.width, vp.height);

      // Cross-fade directional transition between connected studio rooms
      if (transitionActiveRef.current && prevRoomRef.current) {
        const elapsed = now - transitionStartRef.current;
        const rawT = Math.min(1, elapsed / TRANSITION_DURATION_MS);
        const eased = 1 - Math.pow(1 - rawT, 3);

        drawRoomLayer(prevRoomRef.current, prevCamRef.current, 1 - eased, nightMix, 'medium');
        drawRoomLayer(activeId, currentCamRef.current, eased, nightMix, 'medium');

        if (rawT >= 1) {
          transitionActiveRef.current = false;
          prevRoomRef.current = null;
          exitGuardRef.current = false;
          // Trigger one crisp high-quality resting frame once transition finishes
          needsNextFrame = true;
        } else {
          needsNextFrame = true;
        }
      } else {
        drawRoomLayer(activeId, currentCamRef.current, 1, nightMix, smoothingQuality);
      }

      // Crisp brief camera shutter flash across viewport when clicking the vintage camera
      if (cameraFlashAlpha > 0.01) {
        ctx.fillStyle = `rgba(255, 252, 244, ${cameraFlashAlpha})`;
        ctx.fillRect(0, 0, vp.width, vp.height);
      }

      // While the About Me typewriter panel is open and camera is idle, freeze background rAF
      // after painting one crisp static frame so typing never competes with canvas redraws.
      const freezeForIntro =
        welcomeVisibleRef.current &&
        !activePointer &&
        !transitionActiveRef.current &&
        !themeFadeActiveRef.current &&
        !hubLampFadeActiveRef.current &&
        !newspaperFoldingRef.current &&
        velocityRef.current.x === 0 &&
        velocityRef.current.y === 0;

      if (needsNextFrame && !freezeForIntro) {
        rafRef.current = window.requestAnimationFrame(render);
      }
    };

    drawFrameRef.current = render;
    scheduleRender();

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [getImageSize, scheduleRender]);

  // Keep canvas backing store sharp at native devicePixelRatio and full-bleed on resize
  useEffect(() => {
    const el = containerRef.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(MAX_CANVAS_DPR, clampPixelRatio(window.devicePixelRatio || 1));

      viewportRef.current = { width, height };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext('2d', { alpha: false });
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      if (initializedRoomRef.current === roomIdRef.current) {
        const imgSize = getImageSize(roomIdRef.current);
        const prevCover = coverScaleRef.current;
        const wasAtBaseScale = currentCamRef.current.scale <= prevCover * 1.03;
        const { cam, coverScale } = buildDefaultCamera(
          roomIdRef.current,
          { width, height },
          imgSize
        );
        coverScaleRef.current = coverScale;

        // Re-center on the room focal subject when at base zoom across resizes;
        // preserve deep user zoom when already zoomed in.
        const nextCam = wasAtBaseScale
          ? cam
          : clampCameraOffset(
              {
                ...currentCamRef.current,
                scale: Math.max(coverScale, currentCamRef.current.scale),
              },
              { width, height },
              imgSize,
              0
            );

        targetCamRef.current = nextCam;
        currentCamRef.current = { ...nextCam };
        scheduleRender();
      } else {
        resetCameraForRoom(roomIdRef.current, true);
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [buildDefaultCamera, getImageSize, resetCameraForRoom, scheduleRender]);

  const findInteractiveAtScreen = useCallback(
    (
      screen: Point2D
    ): { kind: 'door'; door: RoomDoor } | { kind: 'station'; station: RoomStation } | null => {
      const id = roomIdRef.current;
      const room = SIM_ROOMS[id];
      const imgSize = getImageSize(id);
      const pct = screenToWorldPct(currentCamRef.current, screen, imgSize);
      if (pct.x < 0 || pct.x > 100 || pct.y < 0 || pct.y > 100) return null;

      for (const station of room.stations) {
        if (id === 'hub' && station.id === 'hub-newspaper' && !newspaperFoldedRef.current) {
          continue;
        }
        if (isPointInHitRect(pct, station.hitbox)) {
          return { kind: 'station', station };
        }
      }
      for (const door of room.doors) {
        if (isPointInHitRect(pct, door.hitbox)) {
          return { kind: 'door', door };
        }
      }
      return null;
    },
    [getImageSize]
  );

  // Continuous smooth wheel / trackpad zoom anchored strictly at cursor position
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onWheel = (e: WheelEvent) => {
      if (lockedRef.current) return;
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const anchor = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      const id = roomIdRef.current;
      const imgSize = getImageSize(id);
      const minScale = coverScaleRef.current;
      const maxScale = coverScaleRef.current * MAX_ZOOM_FACTOR;

      const deltaY =
        e.deltaMode === 1 ? e.deltaY * 18 : e.deltaMode === 2 ? e.deltaY * 260 : e.deltaY;
      const zoomFactor = Math.exp(-deltaY * (e.ctrlKey ? 0.0075 : 0.0026));
      const requestedScale = targetCamRef.current.scale * zoomFactor;

      // Zooming out when already at full-bleed edge of a side room returns smoothly to the hub
      if (
        id !== 'hub' &&
        !transitionActiveRef.current &&
        !exitGuardRef.current &&
        deltaY > 0 &&
        targetCamRef.current.scale <= minScale * 1.01 &&
        requestedScale < minScale
      ) {
        exitGuardRef.current = true;
        enterRoom('hub');
        return;
      }

      const nextCam = zoomAtPoint(
        targetCamRef.current,
        anchor,
        requestedScale,
        minScale,
        maxScale
      );
      targetCamRef.current = clampCameraOffset(nextCam, viewportRef.current, imgSize, 0);
      velocityRef.current = { x: 0, y: 0 };
      scheduleRender();
    };

    canvas.addEventListener('wheel', onWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', onWheel);
  }, [getImageSize, enterRoom, scheduleRender]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point2D => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (lockedRef.current) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer capture errors
    }
    const pt = getLocalPoint(e);
    pointersRef.current.set(e.pointerId, pt);
    velocityRef.current = { x: 0, y: 0 };

    if (pointersRef.current.size === 1) {
      dragStartRef.current = pt;
      lastDragPointRef.current = pt;
      lastDragTimeRef.current = performance.now();
      dragMovedRef.current = false;
      setHoverText(null);
      setCanvasCursor('grabbing');
    } else if (pointersRef.current.size === 2) {
      dragMovedRef.current = true;
      lastDragPointRef.current = null;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (lockedRef.current) return;
    const pt = getLocalPoint(e);
    const pointers = pointersRef.current;

    if (pointers.size === 0) {
      if (e.pointerType === 'mouse') {
        const hit = findInteractiveAtScreen(pt);
        const prevHoverId = hoverRef.current?.id ?? null;
        if (hit) {
          const item = hit.kind === 'door' ? hit.door : hit.station;
          let label = item.label[lang];
          if (hit.kind === 'station' && hit.station.id === 'hub-about') {
            label = lang === 'ar' ? 'أ. محمد علاء · نبذة عني' : 'Mr. Mohamed Alaa · About';
          }
          hoverRef.current = {
            kind: hit.kind,
            id: item.id,
            label,
            x: item.x,
            y: item.y,
            radiusPct: hit.kind === 'door' ? 14 : 16,
          };
          const tx = Math.max(76, Math.min(viewportRef.current.width - 76, pt.x));
          const ty = Math.max(36, pt.y - 14);
          if (hoverTooltipRef.current) {
            hoverTooltipRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -100%)`;
          }
          if (prevHoverId !== item.id) {
            setHoverText(label);
            setCanvasCursor('pointer');
            scheduleRender();
          }
        } else if (prevHoverId !== null) {
          hoverRef.current = null;
          setHoverText(null);
          setCanvasCursor('grab');
          scheduleRender();
        }
      }
      return;
    }

    if (pointers.size === 1 && pointers.has(e.pointerId)) {
      const prev = lastDragPointRef.current ?? pt;
      const now = performance.now();
      const dt = Math.max(4, now - lastDragTimeRef.current);
      const dx = pt.x - prev.x;
      const dy = pt.y - prev.y;
      if (dx === 0 && dy === 0) return;

      pointers.set(e.pointerId, pt);
      lastDragPointRef.current = pt;
      lastDragTimeRef.current = now;

      if (
        dragStartRef.current &&
        Math.hypot(pt.x - dragStartRef.current.x, pt.y - dragStartRef.current.y) > DRAG_THRESHOLD_PX
      ) {
        dragMovedRef.current = true;
      }

      const imgSize = getImageSize(roomIdRef.current);
      const nextCam = clampCameraOffset(
        {
          ...targetCamRef.current,
          tx: targetCamRef.current.tx + dx,
          ty: targetCamRef.current.ty + dy,
        },
        viewportRef.current,
        imgSize,
        0
      );
      targetCamRef.current = nextCam;
      currentCamRef.current = nextCam;

      const instVx = dx / dt;
      const instVy = dy / dt;
      velocityRef.current = {
        x: velocityRef.current.x * 0.35 + instVx * 0.65,
        y: velocityRef.current.y * 0.35 + instVy * 0.65,
      };
      scheduleRender();
      return;
    }

    if (pointers.size >= 2 && pointers.has(e.pointerId)) {
      const prevPair = Array.from(pointers.values());
      const prevMetrics = computePinchMetrics(prevPair[0], prevPair[1]);

      pointers.set(e.pointerId, pt);
      const nextPair = Array.from(pointers.values());
      const nextMetrics = computePinchMetrics(nextPair[0], nextPair[1]);

      if (prevMetrics.distance > 1 && nextMetrics.distance > 1) {
        const ratio = nextMetrics.distance / prevMetrics.distance;
        const id = roomIdRef.current;
        const imgSize = getImageSize(id);
        const minScale = coverScaleRef.current;
        const maxScale = coverScaleRef.current * MAX_ZOOM_FACTOR;

        const panX = nextMetrics.midpoint.x - prevMetrics.midpoint.x;
        const panY = nextMetrics.midpoint.y - prevMetrics.midpoint.y;
        const requestedScale = targetCamRef.current.scale * ratio;

        if (
          id !== 'hub' &&
          !transitionActiveRef.current &&
          !exitGuardRef.current &&
          ratio < 0.96 &&
          targetCamRef.current.scale <= minScale * 1.01
        ) {
          exitGuardRef.current = true;
          pointers.clear();
          enterRoom('hub');
          return;
        }

        const panned = {
          ...targetCamRef.current,
          tx: targetCamRef.current.tx + panX,
          ty: targetCamRef.current.ty + panY,
        };
        const zoomed = zoomAtPoint(
          panned,
          nextMetrics.midpoint,
          requestedScale,
          minScale,
          maxScale
        );
        const nextCam = clampCameraOffset(zoomed, viewportRef.current, imgSize, 0);
        targetCamRef.current = nextCam;
        currentCamRef.current = nextCam;
        scheduleRender();
      }
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = getLocalPoint(e);
    const wasSingleTap =
      pointersRef.current.size === 1 && !dragMovedRef.current && e.button !== 2;
    pointersRef.current.delete(e.pointerId);

    if (pointersRef.current.size === 0) {
      // Cancel residual inertia if pointer paused before lifting
      if (performance.now() - lastDragTimeRef.current > 85) {
        velocityRef.current = { x: 0, y: 0 };
      }
      lastDragPointRef.current = null;
      dragStartRef.current = null;
      setCanvasCursor('grab');
      scheduleRender();
    } else if (pointersRef.current.size === 1) {
      const remaining = Array.from(pointersRef.current.values())[0];
      lastDragPointRef.current = remaining;
      lastDragTimeRef.current = performance.now();
    }

    if (!wasSingleTap) return;

    const now = performance.now();
    const prevTap = lastTapRef.current;
    const isDoubleTap =
      now - prevTap.time < 280 && Math.hypot(pt.x - prevTap.x, pt.y - prevTap.y) < 28;

    if (isDoubleTap) {
      lastTapRef.current = { time: 0, x: 0, y: 0 };
      const imgSize = getImageSize(roomIdRef.current);
      const isDeeplyZoomed = targetCamRef.current.scale > coverScaleRef.current * 1.8;
      if (isDeeplyZoomed) {
        resetCameraForRoom(roomIdRef.current, false);
      } else {
        const nextScale = Math.min(
          coverScaleRef.current * MAX_ZOOM_FACTOR,
          targetCamRef.current.scale * DOUBLE_CLICK_ZOOM
        );
        targetCamRef.current = clampCameraOffset(
          zoomAtPoint(
            targetCamRef.current,
            pt,
            nextScale,
            coverScaleRef.current,
            coverScaleRef.current * MAX_ZOOM_FACTOR
          ),
          viewportRef.current,
          imgSize,
          0
        );
        scheduleRender();
      }
      return;
    }

    lastTapRef.current = { time: now, x: pt.x, y: pt.y };

    const hit = findInteractiveAtScreen(pt);
    if (!hit || lockedRef.current) return;

    if (hit.kind === 'door') {
      enterRoom(hit.door.targetRoom, { x: hit.door.x, y: hit.door.y });
    } else if (hit.station.interaction === 'entrance-door') {
      onReturnEntrance?.();
    } else if (hit.station.interaction === 'hub-lamp') {
      const nextOn = !hubLampOnRef.current;
      playLampSwitchSound(nextOn, soundMutedRef.current);
      onToggleHubLamp?.();
      scheduleRender();
    } else if (hit.station.interaction === 'newspaper') {
      playPaperRustleSound(soundMutedRef.current);
      onOpenNewspaper?.();
    } else if (hit.station.interaction === 'plant') {
      const originX = hit.station.x;
      const originY = hit.station.id === 'hub-olive-tree' ? 50.5 : hit.station.y;
      const burst = createLeafBurst(originX, originY, hit.station.id === 'hub-olive-tree' ? 14 : 9);
      leafParticlesRef.current = [...leafParticlesRef.current.slice(-26), ...burst];
      playLeafRustleSound(soundMutedRef.current);
      scheduleRender();
    } else if (hit.station.interaction === 'gallery') {
      playCameraShutterSound(soundMutedRef.current);
      cameraFlashStartRef.current = performance.now();
      scheduleRender();
      if (onInteractStation) {
        onInteractStation(hit.station);
      }
    } else if (hit.station.id === 'hub-about') {
      if (!newspaperFoldedRef.current && !newspaperFoldingRef.current) {
        newspaperFoldingRef.current = true;
        newspaperFoldStartRef.current = performance.now();
        playNewspaperFoldSound(soundMutedRef.current);
        scheduleRender();
      }
      setWelcomeVisible(true);
    } else if (hit.station.interaction === 'cat') {
      const nowPerf = performance.now();
      const prevStage = catStageRef.current;
      if (prevStage < 4) {
        const nextStage = (prevStage + 1) as CatWakeStage;
        catStageRef.current = nextStage;
        catStageChangeRef.current = nowPerf;
        if (nextStage === 4) {
          catMeowStartRef.current = nowPerf;
          playCatMeow(soundMutedRef.current, true);
        }
      } else {
        catStageChangeRef.current = nowPerf;
        catMeowStartRef.current = nowPerf;
        playCatMeow(soundMutedRef.current, false);
      }
      scheduleRender();
    } else if (hit.station.interaction === 'lamp') {
      if (onOpenLampModal) {
        onOpenLampModal();
      } else if (onInteractStation) {
        onInteractStation(hit.station);
      }
    } else if (hit.station.interaction === 'artwork-knowledge') {
      playArtworkFrameSound('knowledge', soundMutedRef.current);
      if (onInteractStation) onInteractStation(hit.station);
    } else if (hit.station.interaction === 'artwork-wings') {
      playArtworkFrameSound('wings', soundMutedRef.current);
      if (onInteractStation) onInteractStation(hit.station);
    } else if (hit.station.interaction === 'artwork-verse') {
      playArtworkFrameSound('verse', soundMutedRef.current);
      if (onInteractStation) onInteractStation(hit.station);
    } else if (hit.station.interaction === 'artwork-birds') {
      playArtworkFrameSound('birds', soundMutedRef.current);
      if (onInteractStation) onInteractStation(hit.station);
    } else if (onInteractStation) {
      onInteractStation(hit.station);
    } else {
      onSelectObject(hit.station.objectId);
    }
  };

  const handlePointerLeave = () => {
    if (pointersRef.current.size === 0 && hoverRef.current !== null) {
      hoverRef.current = null;
      setHoverText(null);
      setCanvasCursor('grab');
      scheduleRender();
    }
  };

  const activeRoom = SIM_ROOMS[roomId];

  return (
    <section
      ref={containerRef}
      aria-label={t.world.sceneAriaLabel}
      data-room={roomId}
      className="relative h-full w-full select-none overflow-hidden"
      style={{ contain: 'strict' }}
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        style={{ cursor: 'grab', touchAction: 'none' }}
        className="block h-full w-full"
        data-testid="immersive-world-canvas"
        aria-label={activeRoom.alt}
      />

      {/* Subtle warm ambient vignette only in Night mode */}
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'radial-gradient(ellipse 80% 76% at 50% 52%, rgba(8,12,26,0) 52%, rgba(8,12,26,0.28) 100%)',
          }}
        />
      )}

      {/* Minimal single back chevron only when exploring inside a side room */}
      {roomId !== 'hub' && (
        <button
          type="button"
          onClick={() => enterRoom('hub')}
          aria-label={lang === 'ar' ? 'العودة إلى الصالة' : 'Return to lounge'}
          className={`absolute top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-paper-edge)] bg-[var(--color-paper)]/85 text-[var(--color-ink)] shadow-sm transition-all duration-150 hover:scale-105 hover:bg-[var(--color-paper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-amber)] ${
            isRtl ? 'right-4' : 'left-4'
          }`}
        >
          {isRtl ? (
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      )}

      {/* Unobtrusive studio audio mute/unmute toggle */}
      {onToggleSound && (
        <button
          type="button"
          onClick={() => {
            if (!soundMuted) stopGreetingSpeech();
            onToggleSound();
          }}
          aria-label={
            soundMuted
              ? lang === 'ar'
                ? 'تفعيل المؤثرات الصوتية'
                : 'Unmute studio sound'
              : lang === 'ar'
                ? 'كتم المؤثرات الصوتية'
                : 'Mute studio sound'
          }
          title={
            soundMuted
              ? lang === 'ar'
                ? 'تفعيل الصوت'
                : 'Sound off'
              : lang === 'ar'
                ? 'كتم الصوت'
                : 'Sound on'
          }
          className={`absolute top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-paper-edge)] bg-[var(--color-paper)]/80 text-[var(--color-ink)] shadow-sm transition-all duration-150 hover:scale-105 hover:bg-[var(--color-paper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-amber)] ${
            isRtl ? 'left-4' : 'right-4'
          }`}
        >
          {soundMuted ? (
            <VolumeX className="h-4 w-4 opacity-70" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      )}

      {/* Editorial About intro panel opened strictly when clicking Mr. Mohamed Alaa */}
      {roomId === 'hub' && welcomeVisible && !interactionLocked && (
        <WelcomeIntroPanel
          lang={lang}
          isDark={isDark}
          soundMuted={soundMuted}
          autoDismiss={false}
          onListen={(text) => {
            if (!soundMuted) speakGreeting(text, lang, false);
          }}
          onStopAudio={stopGreetingSpeech}
          onOpenAbout={() => {
            if (onOpenAboutMe) {
              onOpenAboutMe();
            } else {
              onSelectObject('character');
            }
          }}
          onClose={() => {
            stopGreetingSpeech();
            setWelcomeVisible(false);
          }}
        />
      )}

      {/* Subtle contextual label on hover only (moved via compositor transform, zero per-pixel re-renders) */}
      <div
        ref={hoverTooltipRef}
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-20 rounded-lg border border-[#FF8340]/45 bg-[#171717]/94 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-[#F5F5F5] shadow-md transition-opacity duration-100 ${
          hoverText && !interactionLocked ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transform: 'translate3d(-9999px, -9999px, 0)' }}
      >
        {hoverText ?? ''}
      </div>

      {/* Hand-sketched interactive mini-floorplan linking all 5 studio rooms seamlessly */}
      <StudioFloorplan
        activeRoom={roomId}
        lang={lang}
        isDark={isDark}
        onSelectRoom={(target) => {
          if (interactionLocked) return;
          if (target === roomId) {
            resetCameraForRoom(target, false);
          } else {
            enterRoom(target);
          }
        }}
      />

      {/* Keyboard & screen-reader accessible world index (completely hidden visually) */}
      <nav aria-label={activeRoom.name[lang]} className="sr-only">
        {activeRoom.doors.map((door) => (
          <button
            key={door.id}
            type="button"
            onClick={() => enterRoom(door.targetRoom, { x: door.x, y: door.y })}
          >
            {door.label[lang]}
          </button>
        ))}
        {activeRoom.stations.map((station) => (
          <button
            key={station.id}
            type="button"
            onClick={() => {
              if (station.interaction === 'entrance-door') {
                onReturnEntrance?.();
                return;
              }
              if (station.interaction === 'hub-lamp') {
                playLampSwitchSound(!hubLampOnRef.current, soundMutedRef.current);
                onToggleHubLamp?.();
                scheduleRender();
                return;
              }
              if (station.interaction === 'newspaper') {
                playPaperRustleSound(soundMutedRef.current);
                onOpenNewspaper?.();
                return;
              }
              if (station.interaction === 'plant') {
                const originY = station.id === 'hub-olive-tree' ? 50.5 : station.y;
                const burst = createLeafBurst(station.x, originY, station.id === 'hub-olive-tree' ? 14 : 9);
                leafParticlesRef.current = [...leafParticlesRef.current.slice(-26), ...burst];
                playLeafRustleSound(soundMutedRef.current);
                scheduleRender();
                return;
              }
              if (station.interaction === 'gallery') {
                playCameraShutterSound(soundMutedRef.current);
                cameraFlashStartRef.current = performance.now();
                scheduleRender();
                if (onInteractStation) {
                  onInteractStation(station);
                }
                return;
              }
              if (station.id === 'hub-about') {
                if (!newspaperFoldedRef.current && !newspaperFoldingRef.current) {
                  newspaperFoldingRef.current = true;
                  newspaperFoldStartRef.current = performance.now();
                  playNewspaperFoldSound(soundMutedRef.current);
                  scheduleRender();
                }
                setWelcomeVisible(true);
                return;
              }
              if (station.interaction === 'cat') {
                const nowPerf = performance.now();
                const prevStage = catStageRef.current;
                if (prevStage < 4) {
                  const nextStage = (prevStage + 1) as CatWakeStage;
                  catStageRef.current = nextStage;
                  catStageChangeRef.current = nowPerf;
                  if (nextStage === 4) {
                    catMeowStartRef.current = nowPerf;
                    playCatMeow(soundMutedRef.current, true);
                  }
                } else {
                  catStageChangeRef.current = nowPerf;
                  catMeowStartRef.current = nowPerf;
                  playCatMeow(soundMutedRef.current, false);
                }
                scheduleRender();
                return;
              }
              if (onInteractStation) {
                onInteractStation(station);
              } else {
                onSelectObject(station.objectId);
              }
            }}
          >
            {station.label[lang]}
          </button>
        ))}
      </nav>
    </section>
  );
}
