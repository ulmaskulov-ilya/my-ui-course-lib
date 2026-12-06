import { describe, expect, it } from 'vitest';

import { buildMonthWeeks, type MonthWeek } from './buildMonthWeeks.ts';

const getDates = (weeks: MonthWeek[]): Date[] =>
  weeks.flat().filter((date): date is Date => date !== null);

const toDateKeys = (dates: Date[]): string[] =>
  dates.map(
    (date) =>
      `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
        date.getDate(),
      ).padStart(2, '0')}`,
  );

describe('buildMonthWeeks', () => {
  it('собирает обычный февраль', () => {
    const weeks = buildMonthWeeks(new Date(2026, 1, 1), 1);
    const dates = getDates(weeks);

    expect(weeks).toHaveLength(5);
    expect(weeks[0].slice(0, 6)).toEqual([null, null, null, null, null, null]);
    expect(weeks[0][6]).toEqual(new Date(2026, 1, 1));
    expect(dates).toHaveLength(28);
    expect(toDateKeys(dates)[0]).toBe('2026-02-01');
    expect(toDateKeys(dates)[27]).toBe('2026-02-28');
  });

  it('собирает високосный февраль', () => {
    const weeks = buildMonthWeeks(new Date(2024, 1, 1), 1);
    const dates = getDates(weeks);

    expect(dates).toHaveLength(29);
    expect(toDateKeys(dates)[0]).toBe('2024-02-01');
    expect(toDateKeys(dates)[28]).toBe('2024-02-29');
  });

  it('ставит пустые ячейки в первой строке, если в ней есть дни из предыдущего месяца', () => {
    const weeks = buildMonthWeeks(new Date(2026, 3, 1), 1);

    expect(weeks[0].slice(0, 2)).toEqual([null, null]);
    expect(weeks[0][2]).toEqual(new Date(2026, 3, 1));
    expect(getDates(weeks)).toHaveLength(30);
  });
});
