# Forge

**An AI fitness coach that actually adapts.** Claude writes each person's training plan, reacts to every workout and adjusts the plan each week. Weights go up automatically when you've earned it.

**Landing page:** [forge-landing-psi.vercel.app](https://forge-landing-psi.vercel.app/)

![The Forge landing page](docs/landing.jpg)

I designed, built and deployed Forge on my own: the mobile app, the API and this site. This repo is the public landing page. The app and API repos are private, and I'm happy to walk through them.

## The product

- **A plan written for you.** Onboarding asks about your goals, schedule, equipment and experience, then Claude writes a full program.
- **A coach after every session.** Log a workout and Claude leaves a short note on how it went and what to push next time.
- **Weekly check-ins.** Tell the coach how the week went. Claude replies and decides whether your plan needs rewriting.
- **Progressive overload, automatically.** Hit all your reps and the next session suggests 2.5 kg more for upper body, 5 kg for lower.
- **Nutrition that fits Accra.** Meal advice is built around West African staples like jollof, waakye, banku and fufu, not just chicken and rice.

## How it's built

```
Expo app (React Native)  ──JWT──▶  Rails 7.2 API  ──▶  PostgreSQL
  Expo Router · Zustand              │      │
  React Query · NativeWind           │      └── Claude API
                                     │            (plans, weekly check-ins, session notes)
                                     └── RSpec + FactoryBot
```

| Part        | Stack                                                                    |
| ----------- | ------------------------------------------------------------------------ |
| Mobile app  | React Native, Expo SDK 56, Expo Router, TypeScript, Zustand, React Query, NativeWind |
| API         | Ruby 3.3, Rails 7.2 (API only), PostgreSQL, Redis + Sidekiq, JWT          |
| AI          | Claude API with structured JSON replies. A failed session note never blocks saving the workout |
| Landing     | Next.js 14, TypeScript, Tailwind CSS (this repo)                         |

## This repo: the landing page

A Next.js 14 build of the Forge landing page, matched pixel-for-pixel to the original HTML mockup.

### Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — custom colors, fonts, spacing, breakpoints, and keyframes
  configured from the mockup's `:root` tokens
- **next/font/google** — Bricolage Grotesque (display), Manrope (body),
  JetBrains Mono (mono), self-hosted with zero layout shift
- Scroll reveals via **IntersectionObserver** (no animation library), matching
  the mockup's original behavior and respecting `prefers-reduced-motion`

### Run it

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

### Structure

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

### Design tokens

All `:root` values from the mockup live in `lib/tokens.ts` and feed
`tailwind.config.ts` (colors, font families, fluid display sizes, spacing,
the two custom breakpoints `tablet` ≤1100px and `mobile` ≤700px, and the four
keyframe animations). The same values are mirrored as CSS custom properties in
`globals.css` so the authored component styles render identically to the source.

### Animations

Ported verbatim and gated behind `prefers-reduced-motion: reduce`:

- Hero phone float (`floatPhone`)
- Floating card drifts (`floatCard1`, `floatCard2`)
- Video play-button pulse ring (`pulseRing`)
- Scroll-triggered fade-up reveals (`.reveal` / `IntersectionObserver`)

### Notes

- No backend/CMS — all content is static. The code-entry input and the
  "Get plan" / store / follow buttons are intentional no-ops (visual only).
- Replace `public/og-image.png` and the `metadataBase` URL in `app/layout.tsx`
  before going live.
```

---

Built by [Joel Cyril Odoom](https://portfolio-o-eight.vercel.app) in Accra, 2026.
