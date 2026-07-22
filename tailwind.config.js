/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        industrial: {
          50: '#f0f5f9',
          100: '#e1ebf2',
          200: '#c8dbe6',
          300: '#a1c2d4',
          400: '#73a1bc',
          500: '#5385a3',
          600: '#436a85',
          700: '#37566d',
          800: '#30485a',
          900: '#2a3d4c',
          950: '#1a2732',
        },
        primary: {
          DEFAULT: '#3b82f6',
          dark: '#2563eb',
        },
        accent: {
          DEFAULT: '#0ea5e9',
          dark: '#0284c7'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
