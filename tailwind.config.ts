import type { Config } from "tailwindcss";
import animatePlugin from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px"
      }
    },
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0f172a",
          foreground: "#f8fafc"
        },
        primary: {
          DEFAULT: "#0ea5e9",
          foreground: "#041923"
        },
        holiday: {
          DEFAULT: "#e11d48",
          muted: "#f4c4ce"
        },
        accent: "#22c55e"
      },
      backgroundImage: {
        snowfall:
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,.2) 2px, transparent 2px), radial-gradient(circle at 80% 0%, rgba(255,255,255,.1) 2px, transparent 2px)"
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-thai)", "sans-serif"],
        body: ["var(--font-thai)", "var(--font-latin)", "sans-serif"]
      },
      keyframes: {
        snowfall: {
          "0%": { transform: "translateY(-10%)" },
          "100%": { transform: "translateY(10%)" }
        }
      },
      animation: {
        snowfall: "snowfall 20s linear infinite"
      }
    }
  },
  plugins: [animatePlugin]
};

export default config;
