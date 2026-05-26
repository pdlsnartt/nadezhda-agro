import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#eef6ef",
          100: "#d8ead9",
          500: "#2f6f3d",
          700: "#1e4b2b",
          900: "#102f1d",
        },
        wheat: {
          100: "#fff5d6",
          300: "#e9c86f",
          500: "#c9932b",
        },
        soil: "#7a5a39",
        mist: "#f3f5f0",
      },
      fontFamily: {
        sans: ["Inter", "Manrope", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 60px rgba(16, 47, 29, 0.12)",
      },
    },
  },
  plugins: [],
} satisfies Config;
