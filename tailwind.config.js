/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#dce7fd",
          200: "#c0d4fc",
          300: "#94b8fa",
          400: "#6191f5",
          500: "#3d6bef",
          600: "#274ce3",
          700: "#1f3ad0",
          800: "#2032a9",
          900: "#1f2f85",
          950: "#171e51"
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"],
        resume: ["Georgia", "Cambria", "Times New Roman", "serif"]
      },
      animation: {
        "fade-in": "fadeIn .5s ease both",
        "fade-up": "fadeUp .6s ease both",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite"
      },
      keyframes: {
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: ".55" }
        }
      }
    }
  },
  plugins: []
};
