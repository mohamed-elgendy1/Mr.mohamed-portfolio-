import { useState } from 'react';
import { Compass, Map as MapIcon, X } from 'lucide-react';
import {
  SIM_ROOMS,
  areRoomsDirectlyConnected,
  type SimRoomId,
} from '../utils/simulationLogic';
import type { Language } from '../types/portfolio';

interface StudioFloorplanProps {
  activeRoom: SimRoomId;
  lang: Language;
  isDark: boolean;
  onSelectRoom: (roomId: SimRoomId) => void;
}

interface RoomGeometry {
  id: SimRoomId;
  x: number;
  y: number;
  w: number;
  h: number;
  labelY: number;
  pinX: number;
  pinY: number;
}

/**
 * Exact schematic matching the REAL painted doorway layout of the residence:
 * - Math (West) opens East into the Main Lounge
 * - Design (NW) opens East/SE into the Main Lounge
 * - Library (NE) opens West/SW into the Main Lounge
 * - Tech (East) opens West into the Main Lounge
 * No fake corridors connect side rooms directly to one another.
 */
const ROOM_RECTS: RoomGeometry[] = [
  { id: 'design', x: 34, y: 12, w: 80, h: 42, labelY: 36, pinX: 74, pinY: 22 },
  { id: 'library', x: 150, y: 12, w: 80, h: 42, labelY: 36, pinX: 190, pinY: 22 },
  { id: 'math', x: 10, y: 74, w: 66, h: 48, labelY: 102, pinX: 43, pinY: 86 },
  { id: 'hub', x: 92, y: 70, w: 80, h: 56, labelY: 102, pinX: 132, pinY: 84 },
  { id: 'tech', x: 188, y: 74, w: 66, h: 48, labelY: 102, pinX: 221, pinY: 86 },
];

interface CorridorLink {
  from: SimRoomId;
  to: SimRoomId;
  d: string;
  doorTickX: number;
  doorTickY: number;
  doorTickW: number;
  doorTickH: number;
}

const VALID_CORRIDORS: CorridorLink[] = [
  {
    from: 'hub',
    to: 'math',
    d: 'M 76 98 L 92 98',
    doorTickX: 82,
    doorTickY: 93,
    doorTickW: 4,
    doorTickH: 10,
  },
  {
    from: 'hub',
    to: 'tech',
    d: 'M 172 98 L 188 98',
    doorTickX: 178,
    doorTickY: 93,
    doorTickW: 4,
    doorTickH: 10,
  },
  {
    from: 'hub',
    to: 'design',
    d: 'M 94 54 L 114 70',
    doorTickX: 100,
    doorTickY: 59,
    doorTickW: 8,
    doorTickH: 4,
  },
  {
    from: 'hub',
    to: 'library',
    d: 'M 170 54 L 150 70',
    doorTickX: 156,
    doorTickY: 59,
    doorTickW: 8,
    doorTickH: 4,
  },
];

export function StudioFloorplan({
  activeRoom,
  lang,
  isDark,
  onSelectRoom,
}: StudioFloorplanProps) {
  const isRtl = lang === 'ar';
  const [mobileOpen, setMobileOpen] = useState(false);

  const surfaceCls = isDark
    ? 'border-[#e4ba6c]/32 bg-[#0b1322]/90 text-[#f3e6cb] shadow-[0_14px_34px_rgba(0,0,0,0.5)]'
    : 'border-[#5e4e38]/28 bg-[#f6f1e6]/92 text-[#1e1b16] shadow-[0_10px_28px_rgba(28,22,14,0.16)]';

  const subtleTextCls = isDark ? 'text-[#b7c4da]' : 'text-[#635847]';

  const renderMapBody = (compact = false) => (
    <div className="flex flex-col gap-1.5">
      {/* Header row showing current room name + compass */}
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="flex items-center justify-between gap-2 px-0.5"
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <Compass
            className={`h-3.5 w-3.5 shrink-0 ${
              isDark ? 'text-[#f0c674]' : 'text-[#8c6122]'
            }`}
            aria-hidden="true"
          />
          <span className="truncate text-[11px] font-semibold leading-none tracking-[0.01em]">
            {SIM_ROOMS[activeRoom].name[lang]}
          </span>
        </div>
        {compact && (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label={lang === 'ar' ? 'إغلاق الخريطة' : 'Close map'}
            className={`flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors ${
              isDark
                ? 'text-[#b7c4da] hover:bg-white/10 hover:text-white'
                : 'text-[#635847] hover:bg-black/5 hover:text-black'
            }`}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* True architectural blueprint SVG showing only real doorway connections */}
      <svg
        viewBox="0 0 264 136"
        role="img"
        aria-label={
          lang === 'ar'
            ? 'مخطط الشقة يوضح الغرف المتصلة بالصالة الرئيسية'
            : 'Apartment floorplan showing rooms connected to the main lounge'
        }
        className="w-[208px] select-none sm:w-[214px]"
        style={{ height: 'auto' }}
      >
        {/* Subtle grid drafting backdrop */}
        <defs>
          <pattern
            id="floorplan-grid"
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 12 0 L 0 0 0 12"
              fill="none"
              stroke={isDark ? 'rgba(180,200,235,0.06)' : 'rgba(90,74,50,0.07)'}
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect
          x="1"
          y="1"
          width="262"
          height="134"
          rx="8"
          fill="url(#floorplan-grid)"
          stroke={isDark ? 'rgba(228,186,108,0.16)' : 'rgba(94,78,56,0.14)'}
          strokeWidth="1"
        />

        {/* Real physical doorway corridors (ONLY hub <-> side wings!) */}
        {VALID_CORRIDORS.map((link) => {
          const isReachableNow =
            activeRoom === link.from || activeRoom === link.to;
          const stroke = isReachableNow
            ? isDark
              ? '#f1c77a'
              : '#9a6b24'
            : isDark
              ? 'rgba(155,175,210,0.38)'
              : 'rgba(96,82,62,0.35)';
          return (
            <g key={`${link.from}-${link.to}`}>
              <path
                d={link.d}
                fill="none"
                stroke={stroke}
                strokeWidth={isReachableNow ? 3.2 : 2}
                strokeLinecap="round"
                strokeDasharray={isReachableNow ? undefined : '2.5 2.5'}
              />
              <rect
                x={link.doorTickX}
                y={link.doorTickY}
                width={link.doorTickW}
                height={link.doorTickH}
                rx="1.2"
                fill={
                  isReachableNow
                    ? isDark
                      ? '#ffd98e'
                      : '#b77f28'
                    : isDark
                      ? '#2b3952'
                      : '#cfc3ae'
                }
              />
            </g>
          );
        })}

        {/* Rooms (interactive SVG buttons) */}
        {ROOM_RECTS.map((room) => {
          const isActive = activeRoom === room.id;
          const isDirectNeighbor =
            !isActive && areRoomsDirectlyConnected(activeRoom, room.id);
          const roomData = SIM_ROOMS[room.id];

          const fill = isActive
            ? isDark
              ? 'rgba(241,199,122,0.24)'
              : 'rgba(185,134,48,0.22)'
            : isDirectNeighbor
              ? isDark
                ? 'rgba(29,43,69,0.92)'
                : 'rgba(255,250,240,0.96)'
              : isDark
                ? 'rgba(18,26,42,0.72)'
                : 'rgba(237,230,217,0.76)';

          const stroke = isActive
            ? isDark
              ? '#ffd888'
              : '#8d5f1c'
            : isDirectNeighbor
              ? isDark
                ? 'rgba(241,199,122,0.62)'
                : 'rgba(141,95,28,0.58)'
              : isDark
                ? 'rgba(130,152,190,0.34)'
                : 'rgba(104,89,68,0.32)';

          const textColor = isActive
            ? isDark
              ? '#fff1ce'
              : '#1b150e'
            : isDirectNeighbor
              ? isDark
                ? '#e3ebf8'
                : '#2c251c'
              : isDark
                ? '#95a5c2'
                : '#6c6050';

          return (
            <g
              key={room.id}
              role="button"
              tabIndex={0}
              aria-label={roomData.name[lang]}
              aria-current={isActive ? 'location' : undefined}
              onClick={() => {
                onSelectRoom(room.id);
                if (compact) setMobileOpen(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectRoom(room.id);
                  if (compact) setMobileOpen(false);
                }
              }}
              className="cursor-pointer outline-none focus-visible:opacity-90"
            >
              <rect
                x={room.x}
                y={room.y}
                width={room.w}
                height={room.h}
                rx="6"
                fill={fill}
                stroke={stroke}
                strokeWidth={isActive ? 2 : 1.3}
              />

              {/* Tiny sage-sofa silhouette inside Main Lounge for instant architectural recognition */}
              {room.id === 'hub' && (
                <rect
                  x={room.x + 26}
                  y={room.y + room.h - 14}
                  width="28"
                  height="6"
                  rx="2.5"
                  fill={isDark ? 'rgba(142,175,152,0.55)' : 'rgba(92,124,102,0.45)'}
                />
              )}

              {/* Current-location beacon ring inside the active room */}
              {isActive && (
                <g>
                  <circle
                    cx={room.pinX}
                    cy={room.pinY}
                    r="6"
                    fill="none"
                    stroke={isDark ? '#ffd98e' : '#9a6b24'}
                    strokeWidth="1.2"
                    opacity="0.55"
                  />
                  <circle
                    cx={room.pinX}
                    cy={room.pinY}
                    r="3"
                    fill={isDark ? '#ffe3a3' : '#8f601d'}
                  />
                </g>
              )}

              {/* Small doorway indicator chevron dot on directly connected neighbors */}
              {isDirectNeighbor && (
                <circle
                  cx={room.pinX}
                  cy={room.pinY}
                  r="2.1"
                  fill={isDark ? 'rgba(241,199,122,0.68)' : 'rgba(141,95,28,0.55)'}
                />
              )}

              <text
                x={room.x + room.w / 2}
                y={room.labelY}
                textAnchor="middle"
                fill={textColor}
                fontSize={lang === 'ar' ? '10.2' : '9.6'}
                fontWeight={isActive ? '700' : '600'}
                style={{
                  fontFamily:
                    lang === 'ar'
                      ? 'Cairo, system-ui, sans-serif'
                      : 'Lora, Georgia, serif',
                }}
              >
                {roomData.shortName[lang]}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Quiet legend explaining valid routes */}
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className={`flex items-center justify-between px-0.5 text-[10px] ${subtleTextCls}`}
      >
        <span>
          {activeRoom === 'hub'
            ? lang === 'ar'
              ? '4 غرف متصلة بالصالة'
              : '4 connected wings'
            : lang === 'ar'
              ? 'يمر التنقل عبر الصالة'
              : 'Routes via Main Lounge'}
        </span>
      </div>
    </div>
  );

  return (
    <div
      dir="ltr"
      className={`absolute bottom-3 z-20 sm:bottom-4 ${
        isRtl ? 'left-3 sm:left-4' : 'right-3 sm:right-4'
      }`}
    >
      {/* Desktop: crisp always-visible architectural mini-map */}
      <nav
        aria-label={lang === 'ar' ? 'مخطط الشقة' : 'Apartment floorplan'}
        data-testid="studio-floorplan"
        className={`hidden rounded-xl border p-2.5 transition-colors duration-200 sm:block ${surfaceCls}`}
      >
        {renderMapBody(false)}
      </nav>

      {/* Mobile: compact toggle chip that never covers Mohamed or the tea glass */}
      <div className="sm:hidden">
        {mobileOpen ? (
          <nav
            aria-label={lang === 'ar' ? 'مخطط الشقة' : 'Apartment floorplan'}
            className={`rounded-xl border p-2.5 transition-colors duration-200 ${surfaceCls}`}
          >
            {renderMapBody(true)}
          </nav>
        ) : (
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={lang === 'ar' ? 'فتح خريطة الغرف' : 'Open room map'}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${surfaceCls}`}
          >
            <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{SIM_ROOMS[activeRoom].shortName[lang]}</span>
          </button>
        )}
      </div>
    </div>
  );
}
