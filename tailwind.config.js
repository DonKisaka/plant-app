/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#29b365',
        colorAppleGreen: "#a0d36c",
        colorLimeGreen: "#d0e57e",
        colorLightGrey: "#eee",
      },
    },
  },
  plugins: [],
}