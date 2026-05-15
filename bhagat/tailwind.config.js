/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#2563EB',
        'primary-light': '#38BDF8',
        'primary-bg': '#F0F9FF',
        'sky-blue': '#0EA5E9',
        'slate-900': '#0f172a',
        'slate-700': '#334155',
        'slate-600': '#475569',
        'slate-500': '#64748b',
      },
      animation: {
        'float': 'float 5s ease-in-out infinite',
        'float-slow': 'float 7s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
      },
      boxShadow: {
        'card': '0 8px 24px -12px rgba(15,23,42,0.18)',
        'glow': '0 20px 60px -20px #2563eb73',
        'soft': '0 10px 30px -10px rgba(37,99,235,0.35)',
      },
      borderRadius: {
        DEFAULT: '0.625rem',
      },
    },
  },
  plugins: [],
}
