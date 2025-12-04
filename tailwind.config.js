/** @type {import('tailwindcss').Config} */
const defaultConfig = require("shadcn/ui/tailwind.config")

module.exports = {
  ...defaultConfig,
  content: ["./index.html", "./src/**/*.{js,html}", "*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    ...defaultConfig.theme,
    extend: {
      ...defaultConfig.theme.extend,
      colors: {
        ...defaultConfig.theme.extend.colors,
        // Light mode palette
        primary: {
          ...defaultConfig.theme.extend.colors.primary,
          50: "#f0f7ff",
          100: "#e0eeff",
          200: "#c7e0ff",
          300: "#a3cdff",
          400: "#7ab1ff",
          500: "#4f8fff", // Primary accent
          600: "#3b68d6",
          700: "#2c4aa3",
          800: "#243e7f",
          900: "#1f3354",
        },
        // Semantic colors for light mode
        surface: {
          light: "#ffffff",
          light_alt: "#f8f9fa",
          light_elevated: "#f0f2f5",
        },
        // Dark mode colors (refined)
        dark: {
          bg: "#0a0e27",
          surface: "#12172f",
          surface_alt: "#1a2043",
          border: "#2d3857",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-in",
        "slide-up": "slideUp 0.3s ease-out",
        "pulse-soft": "pulseSoft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        confetti: "confetti 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        confetti: {
          "0%": { transform: "translate(0, 0) scale(1)", opacity: "1" },
          "100%": { transform: "translate(var(--tx, 0), var(--ty, -100px)) scale(0)", opacity: "0" },
        },
      },
    },
  },
  plugins: [...defaultConfig.plugins, require("@tailwindcss/forms")],
}
