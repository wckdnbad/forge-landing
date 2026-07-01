/**
 * FORGE design tokens — mirrors the `:root` custom properties from the
 * source mockup (forge_landing.html). These are the single source of truth
 * and are consumed by `tailwind.config.ts`. Raw CSS variables are also
 * emitted in `globals.css` for the handful of effects that are clearer in
 * plain CSS (gradient glows, pseudo-element rings, keyframes).
 */

export const colors = {
  bg: "#0a0a0a",
  "bg-deep": "#050505",
  surface: "#141414",
  "surface-2": "#1c1c1c",
  "surface-3": "#242424",
  border: "rgba(255,255,255,0.08)",
  "border-2": "rgba(255,255,255,0.14)",
  "border-strong": "rgba(255,255,255,0.22)",
  text: "#ffffff",
  "text-dim": "rgba(255,255,255,0.55)",
  "text-dimmer": "rgba(255,255,255,0.32)",
  accent: "#d4ff3a",
  "accent-soft": "#e8ff7e",
  "accent-dim": "rgba(212,255,58,0.12)",
  "accent-glow": "rgba(212,255,58,0.18)",
  danger: "#ff5b3a",
} as const;

export const fontFamily = {
  display: ["var(--font-display)", "-apple-system", "sans-serif"],
  body: ["var(--font-body)", "-apple-system", "sans-serif"],
  mono: ["var(--font-mono)", "monospace"],
};

export const layout = {
  container: "1380px",
  gutter: "32px",
} as const;

/** Breakpoints match the mockup's two custom media queries exactly. */
export const screens = {
  tablet: { max: "1100px" },
  mobile: { max: "700px" },
} as const;

/**
 * Fluid display sizes from the mockup. Kept as raw clamp() strings so the
 * responsive scaling is byte-for-byte identical to the original.
 */
export const fontSize = {
  "display-mega": "clamp(64px, 11vw, 168px)",
  "display-xl": "clamp(48px, 7vw, 104px)",
  "display-lg": "clamp(36px, 4.5vw, 64px)",
  "display-md": "clamp(28px, 3vw, 40px)",
} as const;
