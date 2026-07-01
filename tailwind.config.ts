import type { Config } from "tailwindcss";
import { colors, fontFamily, fontSize, layout } from "./lib/tokens";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors,
      fontFamily,
      fontSize,
      letterSpacing: {
        // Tracking values used across the mockup's display + mono type.
        tightest: "-0.045em",
        "display-tight": "-0.04em",
        "display": "-0.035em",
        "display-md": "-0.025em",
        mono: "0.18em",
        "mono-wide": "0.22em",
        "mono-wider": "0.25em",
        "mono-widest": "0.28em",
      },
      maxWidth: {
        container: layout.container,
      },
      spacing: {
        gutter: layout.gutter,
        // Section rhythm from the mockup (.section / --tight / --loose).
        section: "140px",
        "section-tight": "100px",
        "section-loose": "180px",
      },
      keyframes: {
        floatPhone: {
          "0%, 100%": {
            transform:
              "translate(-50%, -50%) rotateY(-8deg) rotateX(2deg) rotateZ(-2deg) translateY(0)",
          },
          "50%": {
            transform:
              "translate(-50%, -50%) rotateY(-8deg) rotateX(2deg) rotateZ(-2deg) translateY(-12px)",
          },
        },
        floatCard1: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        floatCard2: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.4" },
          "100%": { transform: "scale(1.4)", opacity: "0" },
        },
      },
      animation: {
        floatPhone: "floatPhone 8s ease-in-out infinite",
        floatCard1: "floatCard1 7s ease-in-out infinite",
        floatCard2: "floatCard2 6s ease-in-out infinite 0.5s",
        pulseRing: "pulseRing 2s ease-out infinite",
      },
    },
    screens: {
      // Mockup uses max-width breakpoints only. Declared explicitly so the
      // `tablet:` and `mobile:` variants apply below these widths.
      tablet: { max: "1100px" },
      mobile: { max: "700px" },
    },
  },
  plugins: [],
};

export default config;
