# FORGE — Landing Page

Production Next.js 14 (App Router, TypeScript, Tailwind) build of the FORGE
landing page. The design source of truth is the original `forge_landing.html`
mockup; this implementation matches it pixel-for-pixel.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — custom colors, fonts, spacing, breakpoints, and keyframes
  configured from the mockup's `:root` tokens
- **next/font/google** — Bricolage Grotesque (display), Manrope (body),
  JetBrains Mono (mono), self-hosted with zero layout shift
- Scroll reveals via **IntersectionObserver** (no animation library), matching
  the mockup's original behavior and respecting `prefers-reduced-motion`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

> **Build requires network access to Google Fonts.** `next/font/google` fetches
> and self-hosts the font files at build time from `fonts.googleapis.com` /
> `fonts.gstatic.com`. In a fully air-gapped CI you'd either allowlist those
> hosts or switch to `next/font/local` with vendored font files. Normal
> environments need no action.

## Structure

```
app/
  layout.tsx        # fonts, SEO metadata, Open Graph, viewport
  page.tsx          # composes all sections in order
  fonts.ts          # next/font/google font definitions → CSS variables
  globals.css       # Tailwind layers + ported component styles (token-driven)
components/
  sections/         # one component per page section
    Nav, Hero, ThreeDoors, AICoach, ProgressiveOverload, Creators,
    Explore, Nutrition, Progress, Identity, FinalCTA, Footer
  ui/               # shared primitives
    StoreButton, NoopLink, Eyebrow, LimeDot, Reveal
lib/
  tokens.ts         # design tokens (single source, consumed by tailwind.config.ts)
tailwind.config.ts  # tokens → Tailwind theme (colors, fonts, spacing, screens, keyframes)
public/
  og-image.png      # placeholder Open Graph image — replace with the real asset
```

## Design tokens

All `:root` values from the mockup live in `lib/tokens.ts` and feed
`tailwind.config.ts` (colors, font families, fluid display sizes, spacing,
the two custom breakpoints `tablet` ≤1100px and `mobile` ≤700px, and the four
keyframe animations). The same values are mirrored as CSS custom properties in
`globals.css` so the authored component styles render identically to the source.

## Animations

Ported verbatim and gated behind `prefers-reduced-motion: reduce`:

- Hero phone float (`floatPhone`)
- Floating card drifts (`floatCard1`, `floatCard2`)
- Video play-button pulse ring (`pulseRing`)
- Scroll-triggered fade-up reveals (`.reveal` / `IntersectionObserver`)

## Notes

- No backend/CMS — all content is static. The code-entry input and the
  "Get plan" / store / follow buttons are intentional no-ops (visual only).
- Replace `public/og-image.png` and the `metadataBase` URL in `app/layout.tsx`
  before going live.
```
