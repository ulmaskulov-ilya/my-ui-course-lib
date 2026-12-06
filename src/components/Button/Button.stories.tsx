import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { Button } from './Button.tsx';
import type { ButtonSize, ButtonVariant } from './Button.types.ts';

const variants: ButtonVariant[] = ['fill', 'outline', 'text'];
const sizes: ButtonSize[] = ['s', 'm', 'l'];

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="2"
        y="3"
        width="12"
        height="11"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M2 6.25h12" stroke="currentColor" strokeWidth="1.5" />
      <rect
        x="4.75"
        y="1.25"
        width="1.5"
        height="3.5"
        rx="0.75"
        fill="currentColor"
      />
      <rect
        x="9.75"
        y="1.25"
        width="1.5"
        height="3.5"
        rx="0.75"
        fill="currentColor"
      />
    </svg>
  );
}

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Кнопка',
    variant: 'fill',
    size: 's',
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: variants,
      description: 'Визуальный вариант кнопки.',
      table: { defaultValue: { summary: 'fill' } },
    },
    size: {
      control: 'inline-radio',
      options: sizes,
      description: 'Размер кнопки.',
      table: { defaultValue: { summary: 's' } },
    },
    disabled: {
      control: 'boolean',
      description: 'Блокирует кнопку и отключает обработчик клика.',
      table: { defaultValue: { summary: 'false' } },
    },
    iconPosition: {
      control: 'inline-radio',
      options: ['start', 'end'],
      description: 'Позиция иконки относительно текста.',
      table: { defaultValue: { summary: 'start' } },
    },
    icon: {
      control: false,
      description: 'Иконка слева или справа от текста.',
    },
    onClick: {
      control: false,
      description: 'Обработчик клика. События видны во вкладке Actions.',
    },
    children: {
      control: 'text',
      description: 'Содержимое кнопки.',
    },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'Базовая кнопка дизайн-системы. Поддерживает три варианта (`fill`, `outline`, `text`),',
          'три размера (`s`, `m`, `l`), иконку в начале или в конце, состояние `disabled`,',
          'а также полиморфный рендер через `as="a"`.',
          '',
          '### Использование',
          '',
          '```tsx',
          "import { Button } from './components/Button';",
          '',
          '<Button variant="fill" size="m" onClick={() => console.log(\'click\')}>',
          '  Кнопка',
          '</Button>',
          '```',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 12,
      }}
    >
      {sizes.map((size) => (
        <Button key={size} {...args} size={size}>
          Размер {size}
        </Button>
      ))}
    </div>
  ),
};

export const WithIcon: Story = {
  args: {
    children: 'Сегодня',
    icon: <CalendarIcon />,
    iconPosition: 'start',
    variant: 'outline',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Недоступно',
  },
};
