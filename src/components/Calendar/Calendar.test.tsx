import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Calendar } from './Calendar.tsx';

describe('Calendar', () => {
  it('листает на декабрь и отдаёт выбранное 15 декабря в onValueChange', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn<(date: Date) => void>();

    render(
      <Calendar
        value={new Date(2026, 10, 17)}
        onValueChange={onValueChange}
      />,
    );

    expect(screen.getByText('Ноябрь 2026')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: 'Следующий месяц' }),
    );

    expect(screen.getByText('Декабрь 2026')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /15 декабря 2026/ }),
    );

    expect(onValueChange).toHaveBeenCalledTimes(1);

    const selected = onValueChange.mock.calls[0][0];

    expect(selected.getFullYear()).toBe(2026);
    expect(selected.getMonth()).toBe(11);
    expect(selected.getDate()).toBe(15);
  });

  it('не меняет выбранную дату при листании месяцев', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <Calendar
        value={new Date(2026, 10, 17)}
        onValueChange={onValueChange}
      />,
    );

    await user.click(
      screen.getByRole('button', { name: 'Следующий месяц' }),
    );

    expect(onValueChange).not.toHaveBeenCalled();
  });
});
