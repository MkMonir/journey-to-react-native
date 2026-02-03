/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#000000", // main bg
        secondary: "#141414", // cards / tab bar
        ratingBox: "#1F1F1F", // small boxes
        searchBar: "#1C1C1C", // input bg
        text: "#B3B3B3", // muted text
        darkAccent: "#E50914", // netflix red
        accentText: "#FFFFFF", // main text
        secondaryText: "#E5E5E5", // light gray text
      },
    },
  },
  plugins: [],
};
