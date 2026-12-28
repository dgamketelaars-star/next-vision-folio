import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.5rem", md: "3rem" },
      screens: { "2xl": "1320px" },
    },
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        secondary: "hsl(var(--secondary))",
        muted: { foreground: "hsl(var(--muted-foreground))" },
        accent: "hsl(var(--accent))",
        danger: "hsl(var(--danger))",
      },
    },
  },
  plugins: [],
} satisfies Config;
