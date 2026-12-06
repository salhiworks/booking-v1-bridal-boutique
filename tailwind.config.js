/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // "Magazine cover": square, printed edges everywhere (2px at most); round only for dots and switches.
    borderRadius: {
      none: '0',
      sm: '2px',
      DEFAULT: '2px',
      md: '2px',
      lg: '2px',
      xl: '2px',
      '2xl': '2px',
      '3xl': '2px',
      full: '9999px',
    },
    extend: {
      colors: {
        // Art direction: white page, blush paper bands, ink type, one rosewood for action.
        page: '#FFFFFF',
        band: '#F7ECE8',
        ink: { DEFAULT: '#141012', muted: '#6E6266', soft: '#7C6F73' },
        primary: { DEFAULT: '#A9505F', dark: '#8C3E4C', deep: '#141012', tint: '#F6E3E5' },
        // Small status highlights in the dashboard only (a quiet sage, never decoration).
        accent: { DEFAULT: '#7C8C7E', soft: '#ECEFEA', ink: '#3F5546' },
        line: '#E4D6D2',
        // Form field borders: 3.8:1 on white, 3.3:1 on blush.
        field: '#8F7E83',
        danger: { DEFAULT: '#A32727', soft: '#FBECEC' },
        warn: { DEFAULT: '#7A5A00', soft: '#FBF1DE' },
      },
      fontFamily: {
        display: ['"Bodoni Moda"', 'Didot', '"Bodoni 72"', 'Georgia', 'serif'],
        sans: ['"Albert Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(20,16,18,0.04), 0 8px 24px -12px rgba(20,16,18,0.14)',
        lift: '0 2px 4px rgba(20,16,18,0.06), 0 24px 48px -24px rgba(20,16,18,0.3)',
      },
      maxWidth: { site: '80rem' },
      keyframes: {
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        slidein: { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
      },
      animation: {
        fade: 'fade 150ms ease-out',
        slidein: 'slidein 200ms ease-out',
      },
    },
  },
  plugins: [],
}
