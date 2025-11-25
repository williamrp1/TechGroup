/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,js}",
    "./src/index.html"
  ],
  safelist: [
    "font-[Montserrat]",
    "gradient",
    "color"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
