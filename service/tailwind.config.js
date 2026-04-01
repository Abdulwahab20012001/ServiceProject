/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      // English: Custom colors (optional)
      colors: {
        primary: "#1d4ed8", // blue
        whatsapp: "#22c55e",
      },
    },
  },
  plugins: [],
};