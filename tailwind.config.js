/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/patient/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/patient/**/**/*.{js,ts,jsx,tsx,mdx}",
    // add any shared components used in patient pages:
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}