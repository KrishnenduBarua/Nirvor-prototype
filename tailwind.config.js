/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#effaf8",
          100: "#d5f3ed",
          200: "#a9e6da",
          300: "#6ed2c3",
          400: "#35b9aa",
          500: "#159e91",
          600: "#0d827b",
          700: "#096a66",
          800: "#0b5554",
          900: "#0c4548",
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(9, 52, 69, 0.08)",
      },
    },
  },
  plugins: [],
};
