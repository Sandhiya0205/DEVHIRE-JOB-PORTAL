/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        display: ['"Cabinet Grotesk"', '"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#eef4ff',
          100: '#d9e8ff',
          200: '#bcd4fe',
          300: '#8eb8fc',
          400: '#5a92f8',
          500: '#3370f4',
          600: '#1a50e8',
          700: '#153ed5',
          800: '#1733ac',
          900: '#182f88',
          950: '#131f54',
        },
      },
    },
  },
  plugins: [],
}

