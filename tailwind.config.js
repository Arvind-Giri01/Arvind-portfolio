/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0B1120',
        surface: '#101827',
        surface2: '#151F32',
        accent: '#38BDF8',
        accent2: '#8B5CF6',
        muted: '#8896AC',
      },
      fontFamily: {
        display: ['"Poppins"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(90deg, #3B82F6 0%, #8B5CF6 100%)',
        'radial-fade': 'radial-gradient(circle at 50% 0%, rgba(56,189,248,0.14), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(56,189,248,0.25)',
        card: '0 8px 30px rgba(0,0,0,0.35)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
}
