/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f0f0f",
        foreground: "#e4e4e4",
        secondary: "#121212",
        accent: "#ffffff",
      },
      fontFamily: {
        lato: ["var(--font-lato)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
