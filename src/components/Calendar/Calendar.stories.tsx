import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { Calendar } from './Calendar.tsx';
import type { CalendarProps } from './Calendar.types.ts';
import { formatDateLabel, useLocale } from './locale.ts';

const INITIAL_VALUE = new Date(2026, 10, 17);
const INITIAL_MONTH = new Date(2026, 10, 1);
const MIN_DATE = new Date(2026, 10, 3);
const MAX_DATE = new Date(2026, 11, 25);

function CalendarDemo({
  value,
  month,
  onValueChange,
  onMonthChange,
  ...calendarProps
}: CalendarProps) {
  const locale = useLocale();
  const [selected, setSelected] = useState<Date | null>(value);
  const [shownMonth, setShownMonth] = useState<Date>(
    month ?? value ?? new Date(),
  );

  const handleValueChange = (date: Date) => {
    setSelected(date);
    onValueChange(date);
  };

  const handleMonthChange = (nextMonth: Date) => {
    setShownMonth(nextMonth);
    onMonthChange?.(nextMonth);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 16,
      }}
    >
      <Calendar
        {...calendarProps}
        value={selected}
        onValueChange={handleValueChange}
        month={shownMonth}
        onMonthChange={handleMonthChange}
      />

      <p
        style={{
          margin: 0,
          display: 'flex',
          gap: 8,
          alignItems: 'baseline',
          fontFamily: 'inherit',
          fontSize: 14,
        }}
      >
        <span style={{ opacity: 0.7 }}>Выбрано:</span>
        <strong>{selected ? formatDateLabel(selected, locale) : '—'}</strong>
      </p>
    </div>
  );
}

const meta = {
  title: 'Components/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  render: (args) => <CalendarDemo {...args} />,
  args: {
    value: INITIAL_VALUE,
    month: INITIAL_MONTH,
    minDate: MIN_DATE,
    maxDate: MAX_DATE,
    isDateDisabled: (date: Date) => date.getDate() === 13,
    onValueChange: fn(),
    onMonthChange: fn(),
  },
  argTypes: {
    value: {
      control: false,
      description:
        'Выбранная дата. Начальное значение для истории; дальше датой управляет сам пример.',
    },
    month: {
      control: false,
      description:
        'Отображаемый месяц. Начальное значение для истории; листание обновляет его внутри примера.',
    },
    onValueChange: {
      control: false,
      description:
        'Вызывается при выборе дня. Выбранная дата видна во вкладке Actions.',
    },
    onMonthChange: {
      control: false,
      description:
        'Вызывается при перелистывании месяца. Не меняет выбранную дату.',
    },
    minDate: {
      control: false,
      description: 'Минимальная доступная дата.',
    },
    maxDate: {
      control: false,
      description: 'Максимальная доступная дата.',
    },
    isDateDisabled: {
      control: false,
      description: 'Дополнительная проверка недоступных дней.',
    },
    autoFocus: {
      control: 'boolean',
      description: 'Переводит фокус на доступный день при первом рендере.',
      table: { defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'Календарь для выбора одной даты. Умеет листать месяцы, показывает кнопку «Сегодня»,',
          'поддерживает ограничения `minDate`/`maxDate`, недоступные дни и навигацию с клавиатуры.',
          '',
          'Локаль и тема подключаются через `LocaleContext` и `ThemeProvider`.',
          '',
          '### Использование',
          '',
          '```tsx',
          "import { useState } from 'react';",
          "import { Calendar, LocaleContext, ruRU } from './components/Calendar';",
          "import { ThemeProvider } from './theme/ThemeContext';",
          '',
          'export function App() {',
          '  const [date, setDate] = useState<Date | null>(new Date(2026, 10, 17));',
          '',
          '  return (',
          '    <ThemeProvider theme="light">',
          '      <LocaleContext.Provider value={ruRU}>',
          '        <Calendar value={date} onValueChange={setDate} />',
          '      </LocaleContext.Provider>',
          '    </ThemeProvider>',
          '  );',
          '}',
          '```',
          '',
          'Провайдеры можно заменить: `enUS` и `arEG` лежат там же, а `theme` принимает `light` или `dark`.',
          'Выбранная дата приходит в `onValueChange` обычным объектом `Date`.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Calendar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithoutRestrictions: Story = {
  args: {
    minDate: undefined,
    maxDate: undefined,
    isDateDisabled: undefined,
  },
};

export const EmptySelection: Story = {
  args: {
    value: null,
  },
};
