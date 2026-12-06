import { daysInMonth, startOfMonth } from './dateUtils.ts';

export type MonthCell = Date | null;
export type MonthWeek = MonthCell[];

export function buildMonthWeeks(
  month: Date,
  weekStartsOn: number,
): MonthWeek[] {
  const firstDay = startOfMonth(month);
  const offset = (firstDay.getDay() - weekStartsOn + 7) % 7;
  const totalDays = daysInMonth(month);
  const cellsCount = Math.ceil((offset + totalDays) / 7) * 7;
  const cells: MonthCell[] = [];

  for (let index = 0; index < cellsCount; index += 1) {
    const dayNumber = index - offset + 1;

    cells.push(
      dayNumber >= 1 && dayNumber <= totalDays
        ? new Date(month.getFullYear(), month.getMonth(), dayNumber)
        : null,
    );
  }

  const weeks: MonthWeek[] = [];

  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(cells.slice(index, index + 7));
  }

  return weeks;
}
