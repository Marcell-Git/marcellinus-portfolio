/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        soft: 'var(--soft)',
        line: 'var(--line)',
        navy: 'var(--navy)',
        brick: 'var(--brick)',
      },
      fontFamily: {
        sans: ['"Atkinson Hyperlegible Next"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
