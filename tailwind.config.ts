import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--nb-canvas)",
        foreground: "var(--nb-fg)",
        muted: "var(--nb-fg-muted)",
        soft: "var(--nb-fg-soft)",
        subtle: "var(--nb-fg-subtle)",
        surface: "var(--nb-surface)",
        elevated: "var(--nb-elevated)",
        line: "var(--nb-line)",
        "line-strong": "var(--nb-line-strong)",
      },
      maxWidth: {
        shell: "1120px",
      },
      borderRadius: {
        sm: "var(--nb-radius-xs, 0.375rem)",
        DEFAULT: "var(--nb-radius-sm, 0.625rem)",
        md: "var(--nb-radius-md, 0.875rem)",
        lg: "var(--nb-radius-lg, 1rem)",
        xl: "var(--nb-radius-xl, 1.25rem)",
        "2xl": "var(--nb-radius-2xl, 1.5rem)",
        "3xl": "var(--nb-radius-3xl, 2rem)",
      },
    },
  },
  plugins: [],
} satisfies Config;
