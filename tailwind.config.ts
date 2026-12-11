import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        page: "var(--bg-page)",
        surface: "var(--bg-surface)",
        card: "var(--bg-card)",
        "sidebar-dark": "var(--bg-sidebar-dark)",
        "border-default": "var(--border-default)",
        "border-strong": "var(--border-strong)",
        "ink-primary": "var(--text-primary)",
        "ink-secondary": "var(--text-secondary)",
        "ink-inverse": "var(--text-inverse)",
        brand: {
          DEFAULT: "var(--brand-primary)",
          hover: "var(--brand-hover)",
        },
        gold: "var(--accent-gold)",
        wiki: {
          link: "var(--wiki-link)",
          bg: "var(--wiki-link-bg)",
        },
        shopee: {
          DEFAULT: "var(--shopee-cta)",
          bg: "var(--shopee-bg)",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "12px",
      },
      boxShadow: {
        card: "0 3px 10px rgba(20, 36, 23, 0.06)",
        floating: "0 12px 32px rgba(16, 28, 19, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
