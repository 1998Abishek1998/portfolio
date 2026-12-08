/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        secondary: "#aaa6c3",
        "white-100": "#f3f3f3",
        black: { DEFAULT: "#000", 500: "#1D2235" },
      },
      fontFamily: {
        sans: ["sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },
    },
  },
};
