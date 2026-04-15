
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        primary: "#1B3A6B",
        secondary: "#F2A900",
        accent: "#2E8B57",
        "soft-bg": "#EEF4FB",
        body: "#2D2D2D",
        coral: "#E8553E",
      },
      fontFamily: {
        heading: ["Merriweather", "serif"],
        body: ["Nunito", "sans-serif"],
      },
      animation: {
        ticker: "ticker 30s linear infinite",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
}
