import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: "#800020",
          hover: "#5c0017",
        },
        secondary: "#0f172a",
        background: "#f8fafc",
        surface: "#ffffff",
        error: "#ef4444",
        success: "#22c55e",
        warning: "#f59e0b",
        text: {
          primary: "#0f172a",
          secondary: "#475569",
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'full': '9999px',
      },
    },
  },
  plugins: [],
} satisfies Config;
