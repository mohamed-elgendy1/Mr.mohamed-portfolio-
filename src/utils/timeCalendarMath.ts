export interface DigitalClockParts {
  hours12: string;
  minutes: string;
  seconds: string;
  period: 'AM' | 'PM';
  periodAr: 'ص' | 'م';
  dateLabelEn: string;
  dateLabelAr: string;
}

export interface AnalogClockAngles {
  secondDeg: number;
  minuteDeg: number;
  hourDeg: number;
}

export interface CalendarCell {
  dateKey: string;
  year: number;
  month: number; // 0-indexed (0 = January)
  day: number;
  inCurrentMonth: boolean;
  isToday: boolean;
  dayOfWeek: number; // 0 = Sunday .. 6 = Saturday
}

export interface MonthView {
  year: number;
  month: number; // 0-indexed
  cells: CalendarCell[];
}

export function pad2(n: number): string {
  return String(Math.floor(Math.abs(n))).padStart(2, '0');
}

export function getDigitalClockParts(date: Date): DigitalClockParts {
  const rawHours = date.getHours();
  const rawMinutes = date.getMinutes();
  const rawSeconds = date.getSeconds();
  const isPm = rawHours >= 12;
  const h12 = rawHours % 12 === 0 ? 12 : rawHours % 12;

  const dateLabelEn = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);

  const dateLabelAr = new Intl.DateTimeFormat('ar-EG', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);

  return {
    hours12: pad2(h12),
    minutes: pad2(rawMinutes),
    seconds: pad2(rawSeconds),
    period: isPm ? 'PM' : 'AM',
    periodAr: isPm ? 'م' : 'ص',
    dateLabelEn,
    dateLabelAr,
  };
}

/**
 * Returns smooth continuous hand angles (0 deg = 12 o'clock, clockwise positive).
 */
export function getAnalogClockAngles(date: Date): AnalogClockAngles {
  const ms = date.getMilliseconds();
  const s = date.getSeconds() + ms / 1000;
  const m = date.getMinutes() + s / 60;
  const h = (date.getHours() % 12) + m / 60;

  return {
    secondDeg: (s / 60) * 360,
    minuteDeg: (m / 60) * 360,
    hourDeg: (h / 12) * 360,
  };
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getDaysInMonth(year: number, month: number): number {
  const normalizedMonth = ((month % 12) + 12) % 12;
  switch (normalizedMonth) {
    case 1:
      return isLeapYear(year) ? 29 : 28;
    case 3:
    case 5:
    case 8:
    case 10:
      return 30;
    default:
      return 31;
  }
}

export function shiftMonth(
  year: number,
  month: number,
  delta: number
): { year: number; month: number } {
  const total = year * 12 + month + delta;
  const nextYear = Math.floor(total / 12);
  const nextMonth = ((total % 12) + 12) % 12;
  return { year: nextYear, month: nextMonth };
}

export function buildCalendarMonth(
  year: number,
  month: number,
  today: Date = new Date()
): MonthView {
  const firstOfMonth = new Date(year, month, 1);
  const startDow = firstOfMonth.getDay(); // 0 = Sunday
  const daysInThisMonth = getDaysInMonth(year, month);
  const prev = shiftMonth(year, month, -1);
  const daysInPrevMonth = getDaysInMonth(prev.year, prev.month);
  const next = shiftMonth(year, month, 1);

  const todayY = today.getFullYear();
  const todayM = today.getMonth();
  const todayD = today.getDate();

  const totalCells = Math.ceil((startDow + daysInThisMonth) / 7) * 7;
  const cells: CalendarCell[] = [];

  for (let i = 0; i < totalCells; i++) {
    let cellYear = year;
    let cellMonth = month;
    let day = i - startDow + 1;
    let inCurrentMonth = true;

    if (day < 1) {
      cellYear = prev.year;
      cellMonth = prev.month;
      day = daysInPrevMonth + day;
      inCurrentMonth = false;
    } else if (day > daysInThisMonth) {
      cellYear = next.year;
      cellMonth = next.month;
      day = day - daysInThisMonth;
      inCurrentMonth = false;
    }

    const dow = i % 7;
    cells.push({
      dateKey: `${cellYear}-${pad2(cellMonth + 1)}-${pad2(day)}`,
      year: cellYear,
      month: cellMonth,
      day,
      inCurrentMonth,
      isToday: cellYear === todayY && cellMonth === todayM && day === todayD,
      dayOfWeek: dow,
    });
  }

  return { year, month, cells };
}

export const MONTH_NAMES_EN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const MONTH_NAMES_AR = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

export const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const WEEKDAYS_AR = ['أحد', 'إثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'];
