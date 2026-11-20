import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "var(--color-primary, #0284c7)",
          hover: "var(--color-primary-hover, #0369a1)",
          foreground: "var(--color-primary-fg, #ffffff)",
          50: "var(--color-primary-50, #f0f9ff)",
          100: "var(--color-primary-100, #e0f2fe)",
        },
        secondary: {
          DEFAULT: "var(--color-secondary, #0f172a)",
          hover: "var(--color-secondary-hover, #1e293b)",
          foreground: "var(--color-secondary-fg, #ffffff)",
        },
        accent: {
          DEFAULT: "var(--color-accent, #f59e0b)",
          hover: "var(--color-accent-hover, #d97706)",
          foreground: "var(--color-accent-fg, #ffffff)",
        },
        background: "var(--color-background, #ffffff)",
        surface: "var(--color-surface, #f8fafc)",
        text: {
          primary: "var(--color-text-primary, #0f172a)",
          secondary: "var(--color-text-secondary, #64748b)",
        },
      },
      borderRadius: {
        custom: "var(--border-radius, 8px)",
      },
      fontFamily: {
        heading: ["var(--font-heading, Inter, sans-serif)"],
        body: ["var(--font-body, Inter, sans-serif)"],
      },
    },
  },
  plugins: [],
};
export default config;

