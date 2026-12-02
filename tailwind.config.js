import { nextui } from '@nextui-org/theme'

/*
  Plant Pals — "Fresh Botanical" design system
  ------------------------------------------------
  common : brand forest green (buttons, links, headings, highlights)
  gray   : sage-tinted neutrals (text, borders, surfaces). Overrides Tailwind's
           gray so every existing gray-* class picks up the green tint.
  zinc   : same sage neutrals (a few components use zinc-*)
  blue   : leaf-teal accent (follow buttons, upvote highlight, links)
  leaf   : bright fresh green for small decorative accents
  cream  : warm off-white for soft section backgrounds
*/
const forest = {
  50: '#F1F8F2',
  100: '#DDEFE0',
  200: '#BCDFC3',
  300: '#8FC89D',
  400: '#5EAB73',
  500: '#3A8E55',
  600: '#2B7344',
  700: '#235C38',
  800: '#1E4A2F',
  900: '#193D28',
  950: '#0C2215',
}

const sage = {
  50: '#F6F9F6',
  100: '#ECF1ED',
  200: '#DAE3DC',
  300: '#BFCDC3',
  400: '#92A497',
  500: '#64766A',
  600: '#4F5F54',
  700: '#3B4940',
  800: '#26312A',
  900: '#18211B',
  950: '#0D1410',
}

const leafTeal = {
  50: '#EEFBF6',
  100: '#D5F5E8',
  200: '#AEEBD3',
  300: '#79DBB7',
  400: '#34B98B',
  500: '#178A67',
  600: '#126F53',
  700: '#115944',
  800: '#104838',
  900: '#0F3C2F',
  950: '#06231B',
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      colors: {
        common: forest,
        gray: sage,
        zinc: sage,
        blue: leafTeal,
        leaf: {
          300: '#B5E48C',
          400: '#99D98C',
          500: '#76C893',
        },
        cream: {
          50: '#FBFCF8',
          100: '#F5F8EF',
          200: '#ECF2E2',
        },
      },
      boxShadow: {
        // soft green-tinted shadows for cards
        leaf: '0 1px 2px rgba(25, 61, 40, 0.06), 0 8px 24px -8px rgba(25, 61, 40, 0.12)',
        'leaf-lg': '0 2px 4px rgba(25, 61, 40, 0.06), 0 20px 40px -12px rgba(25, 61, 40, 0.22)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        sway: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        sway: 'sway 6s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s ease-out both',
      },
    },
  },
  darkMode: 'class',
  plugins: [nextui({
    themes: {
      light: {
        colors: {
          background: '#F7FAF6',
          foreground: '#17241B',
          content1: '#FFFFFF',
          content2: '#F1F6F1',
          content3: '#E4EDE6',
          content4: '#D3E0D6',
          divider: 'rgba(25, 61, 40, 0.12)',
          focus: '#3A8E55',
          primary: { ...forest, DEFAULT: '#2B7344', foreground: '#FFFFFF' },
          success: { ...forest, DEFAULT: '#2B7344', foreground: '#FFFFFF' },
          secondary: { ...leafTeal, DEFAULT: '#178A67', foreground: '#FFFFFF' },
        },
      },
      dark: {
        colors: {
          background: '#0D1410',
          foreground: '#E4EDE6',
          content1: '#141E17',
          content2: '#1B271F',
          content3: '#243228',
          content4: '#2E3E33',
          divider: 'rgba(191, 205, 195, 0.12)',
          focus: '#5EAB73',
          primary: { ...forest, DEFAULT: '#5EAB73', foreground: '#0C2215' },
          success: { ...forest, DEFAULT: '#5EAB73', foreground: '#0C2215' },
          secondary: { ...leafTeal, DEFAULT: '#34B98B', foreground: '#06231B' },
        },
      },
    },
  })],
}
