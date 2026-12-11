import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FBF7EF",
        ivoryDim: "#F3EDE0",
        forest: "#1F3D2B",
        forestDeep: "#142A1D",
        gold: "#C99A3B",
        goldSoft: "#E4C888",
        maroon: "#6B2B2B",
        charcoal: "#20221F",
        charcoalSoft: "#4B4E48",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-worksans)", "sans-serif"],
        mono: ["var(--font-plexmono)", "monospace"],
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
  plugins: [],
};
export default config;
