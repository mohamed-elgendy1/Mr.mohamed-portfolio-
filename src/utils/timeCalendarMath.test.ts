import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCalendarMonth,
  getAnalogClockAngles,
  getDaysInMonth,
  getDigitalClockParts,
  isLeapYear,
  shiftMonth,
} from './timeCalendarMath';

test('getDigitalClockParts handles midnight, noon, AM, and PM accurately', () => {
  const midnight = getDigitalClockParts(new Date(2026, 5, 10, 0, 5, 9));
  assert.equal(midnight.hours12, '12');
  assert.equal(midnight.minutes, '05');
  assert.equal(midnight.seconds, '09');
  assert.equal(midnight.period, 'AM');

  const noon = getDigitalClockParts(new Date(2026, 5, 10, 12, 0, 0));
  assert.equal(noon.hours12, '12');
  assert.equal(noon.period, 'PM');

  const evening = getDigitalClockParts(new Date(2026, 5, 10, 19, 30, 45));
  assert.equal(evening.hours12, '07');
  assert.equal(evening.minutes, '30');
  assert.equal(evening.seconds, '45');
  assert.equal(evening.period, 'PM');
});

test('getAnalogClockAngles computes accurate clockwise degrees for hour, minute, and second hands', () => {
  const threeOClock = getAnalogClockAngles(new Date(2026, 0, 1, 3, 0, 0, 0));
  assert.equal(threeOClock.hourDeg, 90);
  assert.equal(threeOClock.minuteDeg, 0);
  assert.equal(threeOClock.secondDeg, 0);

  const halfPastSix = getAnalogClockAngles(new Date(2026, 0, 1, 18, 30, 30, 0));
  assert.equal(halfPastSix.secondDeg, 180);
  assert.ok(Math.abs(halfPastSix.minuteDeg - 183) < 1e-6);
  assert.ok(Math.abs(halfPastSix.hourDeg - 195.25) < 1e-6);
});

test('isLeapYear and getDaysInMonth handle Gregorian leap-year rules accurately', () => {
  assert.equal(isLeapYear(2024), true);
  assert.equal(isLeapYear(2000), true);
  assert.equal(isLeapYear(1900), false);
  assert.equal(isLeapYear(2026), false);

  assert.equal(getDaysInMonth(2024, 1), 29);
  assert.equal(getDaysInMonth(2026, 1), 28);
  assert.equal(getDaysInMonth(2026, 3), 30);
  assert.equal(getDaysInMonth(2026, 0), 31);
});

test('shiftMonth rolls cleanly across December and January', () => {
  assert.deepEqual(shiftMonth(2026, 11, 1), { year: 2027, month: 0 });
  assert.deepEqual(shiftMonth(2026, 0, -1), { year: 2025, month: 11 });
  assert.deepEqual(shiftMonth(2026, 5, 0), { year: 2026, month: 5 });
});

test('buildCalendarMonth aligns weekdays and highlights today accurately', () => {
  const today = new Date(2024, 1, 29); // Leap day, Thursday (day 4)
  const feb2024 = buildCalendarMonth(2024, 1, today);
  assert.equal(feb2024.cells.length % 7, 0);

  const inMonth = feb2024.cells.filter((c) => c.inCurrentMonth);
  assert.equal(inMonth.length, 29);

  // Feb 1, 2024 was a Thursday (index 4)
  const feb1 = inMonth.find((c) => c.day === 1);
  assert.equal(feb1?.dayOfWeek, 4);

  const feb29 = inMonth.find((c) => c.day === 29);
  assert.equal(feb29?.isToday, true);
  assert.equal(feb29?.dayOfWeek, 4);

  // March 2024's leading week includes Feb 29 (out of month), so no in-month cell is today
  const march2024 = buildCalendarMonth(2024, 2, today);
  assert.equal(
    march2024.cells.filter((c) => c.inCurrentMonth).some((c) => c.isToday),
    false
  );
  // April 2024 has zero cells matching Feb 29
  const april2024 = buildCalendarMonth(2024, 3, today);
  assert.equal(
    april2024.cells.some((c) => c.isToday),
    false
  );
});

test('buildCalendarMonth never truncates 28, 29, 30, 31-day or 6-row months', () => {
  const cases = [
    { year: 2026, month: 1, expectedDays: 28, firstDow: 0, lastDow: 6 }, // Feb 2026 non-leap
    { year: 2028, month: 1, expectedDays: 29, firstDow: 2, lastDow: 2 }, // Feb 2028 leap
    { year: 2026, month: 3, expectedDays: 30, firstDow: 3, lastDow: 4 }, // Apr 2026
    { year: 2026, month: 4, expectedDays: 31, firstDow: 5, lastDow: 0 }, // May 2026 (6 rows!)
    { year: 2026, month: 7, expectedDays: 31, firstDow: 6, lastDow: 1 }, // Aug 2026 (6 rows!)
    { year: 2026, month: 11, expectedDays: 31, firstDow: 2, lastDow: 4 }, // Dec 2026
  ];

  for (const tc of cases) {
    const today = new Date(tc.year, tc.month, tc.expectedDays);
    const view = buildCalendarMonth(tc.year, tc.month, today);
    const inMonth = view.cells.filter((c) => c.inCurrentMonth);
    assert.equal(inMonth.length, tc.expectedDays, `Expected ${tc.expectedDays} days for ${tc.year}-${tc.month + 1}`);
    assert.deepEqual(
      inMonth.map((c) => c.day),
      Array.from({ length: tc.expectedDays }, (_, i) => i + 1)
    );
    assert.equal(inMonth[0].dayOfWeek, tc.firstDow);
    assert.equal(inMonth[inMonth.length - 1].dayOfWeek, tc.lastDow);
    assert.equal(inMonth[inMonth.length - 1].isToday, true);
    assert.equal(view.cells.length % 7, 0);
  }
});

