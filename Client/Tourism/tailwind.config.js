/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "primary-red": "#DC2626",
        "dark-red": "#B91C1C",
        "light-red": "#EF4444",
        charcoal: "#1F2937",
        "muted-grey": "#6B7280",
        "soft-red": "#FEF2F2",
        "pale-red": "#FEE2E2",
        "very-light-red": "#FFF7F7",
        "input-border": "#E5E7EB",
      },
    },
  },
  plugins: [],
};