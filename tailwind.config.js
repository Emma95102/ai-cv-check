/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.25rem',
        md: '1.5rem',
        lg: '2rem',
        xl: '2.5rem',
      },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        brand: {
          50:  '#ecfeff', 100: '#cffafe', 200: '#a5f3fc', 300: '#67e8f9',
          400: '#22d3ee', 500: '#06b6d4', 600: '#0891b2', 700: '#0e7490',
          800: '#155e75', 900: '#164e63', 950: '#0b2f3a',
        },
        ink: {
          50: '#f8fafc', 100:'#f1f5f9', 200:'#e2e8f0', 300:'#cbd5e1',
          400:'#94a3b8', 500:'#64748b', 600:'#475569', 700:'#334155',
          800:'#1f2937', 900:'#0f172a', 950:'#0b1220',
        },
      },
      fontFamily: {
        sans: ['Inter','Noto Sans TC','system-ui','Segoe UI','Helvetica','Arial','Apple Color Emoji','Segoe UI Emoji'],
        mono: ['JetBrains Mono','ui-monospace','SFMono-Regular','Menlo','Monaco','Consolas','monospace'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(2,12,27,.25)',
        glow: '0 0 0 3px rgba(6,182,212,.25)',
      },
      borderRadius: {
        xl: '0.9rem', '2xl':'1.25rem', '3xl':'1.75rem',
      },
      backgroundImage: {
        grid: 'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
        'radial-glow': 'radial-gradient(60% 60% at 30% 10%, rgba(6,182,212,0.18), transparent 60%), radial-gradient(50% 50% at 90% 40%, rgba(255,255,255,0.10), transparent 60%)',
      },
      backgroundSize: { grid: '24px 24px' },
      keyframes: {
        floaty: { '0%,100%':{transform:'translateY(0)'}, '50%':{transform:'translateY(-4px)'} },
        shimmer: { '0%':{backgroundPosition:'0% 50%'}, '100%':{backgroundPosition:'200% 50%'} },
      },
      animation: {
        floaty: 'floaty 4s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/line-clamp'),
  ],
}
