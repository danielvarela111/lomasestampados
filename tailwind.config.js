import defaultTheme from 'tailwindcss/defaultTheme';
import plugin from 'tailwindcss/plugin';
import typographyPlugin from '@tailwindcss/typography';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,json,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--aw-color-primary)',
        secondary: 'var(--aw-color-secondary)',
        accent: 'var(--aw-color-accent)',
        default: 'var(--aw-color-text-default)',
        muted: 'var(--aw-color-text-muted)',
      },
      fontFamily: {
        sans: ['var(--aw-font-sans, ui-sans-serif)', ...defaultTheme.fontFamily.sans],
        serif: ['var(--aw-font-serif, ui-serif)', ...defaultTheme.fontFamily.serif],
        heading: ['var(--aw-font-heading, ui-sans-serif)', ...defaultTheme.fontFamily.sans],
        bebas: ['"Bebas Neue"', ...defaultTheme.fontFamily.sans],
        druk: ['Druk', ...defaultTheme.fontFamily.sans],
        'druk-condensed': ['"Druk Condensed"', ...defaultTheme.fontFamily.sans],
        'druk-xcond': ['"Druk XCond"', ...defaultTheme.fontFamily.sans],
        'druk-xxcond': ['"Druk XXCond"', ...defaultTheme.fontFamily.sans],
        'druk-text': ['"Druk Text"', ...defaultTheme.fontFamily.sans],
        'druk-text-wide': ['"Druk Text Wide"', ...defaultTheme.fontFamily.sans],
        'druk-wide': ['"Druk Wide"', ...defaultTheme.fontFamily.sans],
        futura: ['Futura', ...defaultTheme.fontFamily.sans],
        'futura-condensed': ['"Futura Condensed"', ...defaultTheme.fontFamily.sans],
        geist: ['Geist', ...defaultTheme.fontFamily.sans],
        'geist-mono': ['"Geist Mono"', ...defaultTheme.fontFamily.mono],
        'gt-walsheim': ['"GT Walsheim"', ...defaultTheme.fontFamily.sans],
        'gt-walsheim-condensed': ['"GT Walsheim Condensed"', ...defaultTheme.fontFamily.sans],
        'heading-now-01': ['"Heading Now 01"', ...defaultTheme.fontFamily.sans],
        'heading-now-11': ['"Heading Now 11"', ...defaultTheme.fontFamily.sans],
        'heading-now-21': ['"Heading Now 21"', ...defaultTheme.fontFamily.sans],
        'heading-now-31': ['"Heading Now 31"', ...defaultTheme.fontFamily.sans],
        'heading-now-41': ['"Heading Now 41"', ...defaultTheme.fontFamily.sans],
        'heading-now-51': ['"Heading Now 51"', ...defaultTheme.fontFamily.sans],
        'heading-now-61': ['"Heading Now 61"', ...defaultTheme.fontFamily.sans],
        helvetica: ['Helvetica', ...defaultTheme.fontFamily.sans],
        'helvetica-compressed': ['"Helvetica Compressed"', ...defaultTheme.fontFamily.sans],
        'helvetica-rounded': ['"Helvetica Rounded"', ...defaultTheme.fontFamily.sans],
        koowachi: ['Koowachi', ...defaultTheme.fontFamily.sans],
      },

      animation: {
        fade: 'fadeInUp 1s both',
      },

      keyframes: {
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(2rem)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    typographyPlugin,
    plugin(({ addVariant }) => {
      addVariant('intersect', '&:not([no-intersect])');
    }),
  ],
  darkMode: 'class',
};
