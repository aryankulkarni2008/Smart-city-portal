/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#DC2626",
          dark: "#B91C1C",
          light: "#EF4444",
        },
        surface: {
          white: "#FFFFFF",
          soft: "#FEF2F2",
          pale: "#FEE2E2",
          veryLight: "#FFF7F7",
        },
        text: {
          heading: "#1F2937",
          muted: "#6B7280",
        },
        line: "#E5E7EB",
      },
    },
  },
  plugins: [],
};
