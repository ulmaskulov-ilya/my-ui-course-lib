# Design System

Небольшая дизайн-система на React + TypeScript + Vanilla Extract: кнопка, календарь,
светлая/тёмная тема, токены и три локали (`ru-RU`, `en-US`, `ar-EG`).

## Стек

- React 19 + TypeScript
- Vite 8 + Vanilla Extract
- Vitest + React Testing Library + jsdom + `@testing-library/user-event`
- Storybook 11 (`@storybook/react-vite`) + Docs + a11y

## Требования

- Node.js 20.19+ или 22.12+ (требование Vite 8)
- npm

## Установка

```bash
npm install
```

## Скрипты

| Команда | Что делает |
| --- | --- |
| `npm run dev` | Запускает приложение на `http://localhost:5173` |
| `npm test` | Запускает все тесты один раз (`vitest run`) |
| `npm run test:watch` | Запускает Vitest в watch-режиме |
| `npm run storybook` | Открывает Storybook на `http://localhost:6006` |
| `npm run build-storybook` | Собирает статический Storybook в `storybook-static` |
| `npm run build` | Проверяет типы и собирает production-бандл |
| `npm run lint` | Запускает ESLint |

## Тесты

Все тесты лежат рядом с компонентами:

- `src/components/Calendar/buildMonthWeeks.test.ts` — юнит-тесты функции
  `buildMonthWeeks`: обычный февраль, високосный февраль, месяц с пустыми
  ячейками в первой строке.
- `src/components/Button/Button.test.tsx` — клик по кнопке вызывает `onClick`,
  клик по `disabled`-кнопке — нет.
- `src/components/Calendar/Calendar.test.tsx` — старт в ноябре 2026, переход
  на декабрь, выбор 15-го числа и проверка даты в `onValueChange`.

Запуск:

```bash
npm test
```

Конфигурация Vitest находится в `vitest.config.ts`, окружение — `jsdom`,
общий setup — `src/test/setup.ts`.

## Storybook

```bash
npm run storybook
```

Storybook откроется на `http://localhost:6006`.

Где искать примеры:

- **Components / Button** — `src/components/Button/Button.stories.tsx`
- **Components / Calendar** — `src/components/Calendar/Calendar.stories.tsx`

У обеих историй есть вкладка **Docs** (Autodocs): короткое описание, таблица
основных пропсов и готовый пример использования.

Что можно попробовать:

- **Button**: в панели Controls меняйте `variant` (`fill`, `outline`, `text`),
  `size` (`s`, `m`, `l`) и `disabled`. Клик по кнопке появится во вкладке
  **Actions**.
- **Calendar**: листайте месяцы, выбирайте дни и смотрите выбранную дату под
  календарём. Вызовы `onValueChange` и `onMonthChange` видны в **Actions**.
- На верхней панели Storybook есть переключатели **Тема** (светлая/тёмная) и
  **Язык** (`Русский`, `English`, `العربية`). Они подключены через декораторы
  `ThemeProvider` и `LocaleContext.Provider` в `.storybook/preview.tsx`.
- Вкладка **Accessibility** появляется благодаря `@storybook/addon-a11y`.

## Структура

```text
.storybook/                 конфигурация Storybook и декораторы
src/
  components/
    Button/                 Button, стили, тесты, stories
    Calendar/               Calendar, сетка месяца, локали, тесты, stories
  test/setup.ts             настройка Testing Library и jest-dom
  theme/                    токены, глобальные темы, ThemeProvider
  App.tsx                   демонстрационная страница
vitest.config.ts            конфигурация Vitest
```
