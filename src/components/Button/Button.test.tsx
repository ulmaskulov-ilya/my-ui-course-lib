import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Button } from './Button.tsx';

describe('Button', () => {
  it('вызывает onClick при клике по обычной кнопке', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Кнопка</Button>);

    await user.click(screen.getByRole('button', { name: 'Кнопка' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('не вызывает onClick, если кнопка disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Button disabled onClick={onClick}>
        Кнопка
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Кнопка' });

    expect(button).toBeDisabled();

    await user.click(button);

    expect(onClick).not.toHaveBeenCalled();
  });
});
