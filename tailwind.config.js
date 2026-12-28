/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B2545',
          50: '#EEF4FA',
          100: '#D8E5F3',
          200: '#B0CAE7',
          300: '#7EA8D8',
          400: '#4982C4',
          500: '#1D63B8',
          600: '#134074',
          700: '#0B2545',
          800: '#081F3A',
          900: '#051527',
        },
        brand: {
          DEFAULT: '#134074',
          deep: '#0B2545',
          royal: '#1D63B8',
          sky: '#60A5FA',
          ice: '#DBEAFE',
          bg: '#F4F7FB',
          surface: '#FFFFFF',
          border: '#DCE5F0',
          text: '#0F1D2E',
          muted: '#52657A',
          red: '#C8102E',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Manrope"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 2px 14px -2px rgba(11, 37, 69, 0.06), 0 1px 4px -1px rgba(11, 37, 69, 0.04)',
        elevated: '0 20px 44px -14px rgba(11, 37, 69, 0.16), 0 6px 14px -4px rgba(11, 37, 69, 0.06)',
        card: '0 6px 28px -8px rgba(11, 37, 69, 0.09)',
      },
      keyframes: {
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.06)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        slowZoom: 'slowZoom 18s ease-out forwards',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
