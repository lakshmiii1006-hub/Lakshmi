module.exports = {
  darkMode: "class", // ✅ enables class-based dark mode
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // all React files
    "./public/index.html",
  ],
  theme: {
    extend: {
      keyframes: {
        "bounce-fade": {
          "100%": { transform: "scale(0.75)", opacity: "0" },
          "50%": { transform: "scale(1.1)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        "bounce-fade": "bounce-fade 0.3s ease-out",
      },
    },
  },
  plugins: [],
},
],
};
