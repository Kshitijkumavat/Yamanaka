/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#c81a1f",
          700: "#a31314",
        },
        secondary: "#ffd600",
        background: "#0f0f10",
        surface: "#141416",
        neutral: {
          900: "#0b0b0b",
          800: "#1a1a1a",
          700: "#2b2b2b",
          500: "#6b6b6b",
          300: "#a1a1a1",
          100: "#f5f5f5",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Oswald", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        lg: "24px",
        xl: "40px",
        "2xl": "64px",
        pill: "9999px",
      },
      boxShadow: {
        level1: "0 2px 6px rgba(0,0,0,0.5)",
        level2: "0 8px 20px rgba(0,0,0,0.6)",
        elevated: "0 20px 40px rgba(0,0,0,0.7)",
        glow: "0 0 20px rgba(200, 26, 31, 0.3)",
      },
      animation: {
        slideUp: "slideUp 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        fadeIn: "fadeIn 0.3s ease-out forwards",
      },
      keyframes: {
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
