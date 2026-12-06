/// <reference types="vite/client" />

import type { CSSProperties } from 'react';
import type { Decorator, Preview } from '@storybook/react-vite';

import { LocaleContext, allLocales, type Locale } from '../src/components/Calendar';
import { ThemeProvider, type Theme } from '../src/theme/ThemeContext';
import { vars } from '../src/theme/theme.css';
import '../src/index.css';

const locales = new Map<string, Locale>(
  allLocales.map((locale) => [locale.locale, locale]),
);

const visuallyHidden: CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
  border: 0,
};

const withProviders: Decorator = (Story, context) => {
  const theme = (context.globals.theme as Theme | undefined) ?? 'light';
  const locale = locales.get(context.globals.locale as string) ?? allLocales[0];

  return (
    <ThemeProvider theme={theme}>
      <LocaleContext.Provider value={locale}>
        <main
          dir={locale.dir}
          style={{
            boxSizing: 'border-box',
            padding: 32,
            backgroundColor: vars.calendarPageBg,
            color: vars.calendarPageText,
          }}
        >
          <h1 style={visuallyHidden}>{context.title ?? 'Storybook'}</h1>
          <Story />
        </main>
      </LocaleContext.Provider>
    </ThemeProvider>
  );
};

const preview: Preview = {
  decorators: [withProviders],
  globalTypes: {
    theme: {
      description: 'Тема компонентов дизайн-системы',
      toolbar: {
        title: 'Тема',
        items: [
          { value: 'light', title: 'Светлая' },
          { value: 'dark', title: 'Тёмная' },
        ],
        dynamicTitle: true,
      },
    },
    locale: {
      description: 'Локаль календаря',
      toolbar: {
        title: 'Язык',
        items: [
          { value: 'ru-RU', title: 'Русский' },
          { value: 'en-US', title: 'English' },
          { value: 'ar-EG', title: 'العربية' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
    locale: 'ru-RU',
  },
  parameters: {
    actions: {
      argTypesRegex: '^on[A-Z].*',
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'fullscreen',
    a11y: {
      test: 'todo',
    },
  },
};

export default preview;
