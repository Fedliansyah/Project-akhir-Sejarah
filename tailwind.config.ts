import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#322214",
        "secondary": "#78583e",
        "surface": "#fff8f1",
        "on-surface": "#221b0a",
        "on-surface-variant": "#4e453e",
        "surface-container-highest": "#f0e1c5",
        "surface-container-low": "#fff2dc",
        "outline-variant": "#d2c4bb",
        "tertiary-fixed-dim": "#f0bd8b",
        "secondary-container": "#fdd2b1",
        "on-secondary-container": "#79583e",
      },
      fontFamily: {
        headline: ["var(--font-headline)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      // Tambahkan ini untuk efek yang lebih halus
      transitionDuration: {
        '2000': '2000ms',
      }
    },
  },
  plugins: [],
};
export default config;