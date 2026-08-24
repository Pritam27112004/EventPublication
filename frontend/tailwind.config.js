/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ieee: {
          navy: '#002855',
          blue: '#00629B',
          royal: '#006699',
          light: '#E6F0F8',
          accent: '#0284C7',
          dark: '#001B3A',
        },
        slate: {
          850: '#151F32',
          950: '#0B1120',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        'card': '0 4px 6px -1px rgba(0, 40, 85, 0.07), 0 2px 4px -1px rgba(0, 40, 85, 0.04)',
        'elevated': '0 10px 25px -3px rgba(0, 40, 85, 0.1), 0 4px 6px -2px rgba(0, 40, 85, 0.05)',
      },
    },
  },
  plugins: [],
};

