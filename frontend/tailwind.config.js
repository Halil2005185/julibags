export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        petal: "#fdf6f6",
        blush: "#f7e1e2",
        rose: "#c98b90",
        wine: "#6e1c36",
        ink: "#35141f",
        mauve: "#7d5a64",
        gold: "#c8a064",
      },
      fontFamily: {
        sans: ['"Tajawal"', "system-ui", "sans-serif"],
        display: ['"El Messiri"', "serif"],
      },
      backgroundSize: {
        "300%": "300%",
      },
    },
  },
  plugins: [],
};
