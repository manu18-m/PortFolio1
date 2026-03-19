/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: "#00ffff",
        cyber: "#7c3aed",
        darkbg: "#020617",
      },
      boxShadow: {
        glow: "0 0 20px #00ffff",
      },
    },
  },
  plugins: [],
}