import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        droid: { 300: "#86efac", 400: "#5ee6a0", 500: "#3ddc84", 600: "#22c55e" },
        primary: "#1e293b",
        accent: "#0ea5e9",
        success: "#10b981",
        warning: "#f59e0b",
        error: "#ef4444",
        muted: "#94a3b8",
        foreground: "#0f172a",
        "foreground-light": "#f8fafc",
      },
      fontFamily: {},
      animation: {
        "slide-up": "slide-up 0.5s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "float": "float 3s ease-in-out infinite",
        "pulse-slow": "pulse-slow 2s ease-in-out infinite",
        "shimmer": "shimmer 2s infinite",
      },
      keyframes: {
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
      backdropBlur: {
        glass: "10px",
      },
      boxShadow: {
        "glow": "0 0 20px rgba(14, 165, 233, 0.5)",
        "glow-lg": "0 0 30px rgba(14, 165, 233, 0.8)",
      },
    },
  },
  plugins: [],
};

export default config;
