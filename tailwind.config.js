/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#1c2430',
        paper: '#f6f1e8',
        card: '#fffdf9',
        line: '#e6dccb',
        muted: '#6e655c',
        moss: '#2f6a4e',
        clay: '#9d3c3c',
        sea: '#1e3a5f',
        sun: '#c56a3a',
        wash: '#f3f6fa',
        sand: '#fbf4ec',
        sage: '#f2f7f4',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'ui-serif', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
