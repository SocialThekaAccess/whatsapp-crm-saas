/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
    './node_modules/@xyflow/react/dist/**/*.{js,css}',
  ],
  safelist: ['font-display', 'font-sans'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fffef0',
          100: '#fffde0',
          200: '#fff9b3',
          300: '#fff480',
          400: '#ffed4a',
          500: '#FFD700',
          600: '#f5c400',
          700: '#d4a900',
          800: '#a07d00',
          900: '#6b5300',
          950: '#3d3000',
        },
        surface: {
          50:  '#fafafa',
          100: '#f9fafb',
          200: '#f3f4f6',
          300: '#e5e7eb',
          400: '#d1d5db',
          500: '#9ca3af',
          600: '#6b7280',
          700: '#4b5563',
          800: '#374151',
          900: '#1f2937',
        },
        success: {
          light: '#f0fdf4',
          DEFAULT: '#16a34a',
          dark:  '#15803d',
        },
        warning: {
          light: '#fffbeb',
          DEFAULT: '#d97706',
          dark:  '#b45309',
        },
        danger: {
          light: '#fef2f2',
          DEFAULT: '#dc2626',
          dark:  '#b91c1c',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      boxShadow: {
        'card':       '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
        'card-hover': '0 4px 24px -2px rgb(255 215 0 / 0.25), 0 2px 8px -2px rgb(0 0 0 / 0.06)',
        'sidebar':    '4px 0 24px -6px rgb(0 0 0 / 0.05)',
        'dropdown':   '0 10px 40px -10px rgb(0 0 0 / 0.15)',
        'modal':      '0 25px 60px -15px rgb(0 0 0 / 0.25)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backgroundImage: {
        'gradient-brand':        'linear-gradient(135deg, #FFD700 0%, #fff480 50%, #fffde0 100%)',
        'gradient-brand-soft':   'linear-gradient(180deg, #fffef0 0%, #ffffff 100%)',
        'gradient-radial-brand': 'radial-gradient(ellipse at top, #fffde0 0%, #ffffff 70%)',
        'gradient-purple-soft':  'linear-gradient(180deg, #fffef0 0%, #ffffff 100%)',
        'gradient-radial-purple':'radial-gradient(ellipse at top, #fffde0 0%, #ffffff 70%)',
      },
      keyframes: {
        'fade-in':      { from: { opacity: '0' },                                    to: { opacity: '1' } },
        'slide-up':     { from: { opacity: '0', transform: 'translateY(12px)' },     to: { opacity: '1', transform: 'translateY(0)' } },
        'slide-in-right':{ from: { opacity: '0', transform: 'translateX(24px)' },    to: { opacity: '1', transform: 'translateX(0)' } },
        'scale-in':     { from: { opacity: '0', transform: 'scale(0.95)' },          to: { opacity: '1', transform: 'scale(1)' } },
        'shimmer':      { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        'fade-in':       'fade-in 0.3s ease-out',
        'slide-up':      'slide-up 0.3s ease-out',
        'slide-in-right':'slide-in-right 0.25s ease-out',
        'scale-in':      'scale-in 0.15s ease-out',
        'shimmer':       'shimmer 1.5s infinite linear',
      },
    },
  },
  plugins: [],
};
