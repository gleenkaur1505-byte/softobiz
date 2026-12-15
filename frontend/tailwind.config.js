/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
        mono: ['"Geist Mono"', "monospace"]
      },
      colors: {
        sb: {
          bg: "#080808",
          alt: "#0F0F0F",
          panel: "#0A0A0E",
          paper: "#F6F1E4",
          ink: "#06211A",
          purple: "#AA00FF",
          purpleDark: "#8800CC",
          purpleSoft: "#BE7BFF",
          teal: "#00FEA8",
          tealDark: "#00CB86"
        }
      }
    }
  },
  plugins: []
};
