/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(214, 22%, 14%)',
        accent: 'hsl(290, 90%, 60%)',
        primary: 'hsl(210, 96%, 48%)',
        surface: 'hsl(214, 22%, 18%)',
        'text-primary': 'hsl(210, 20%, 95%)',
        'text-secondary': 'hsl(210, 20%, 75%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '8px',
        'sm': '4px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0,0%,0%,0.1)',
        'modal': '0 16px 32px hsla(0,0%,0%,0.2)',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
      },
    },
  },
  plugins: [],
}