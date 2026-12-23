# Ribbon Press · Flagship React + TypeScript + Tailwind v4 Component Library

Drop these 11 clean-room files directly into a **Next.js App Router** or **React + Vite + Tailwind v4** project:

1. Import `react/theme.css` in your root stylesheet (`app/globals.css`).
2. Compose `<Navbar />`, `<Hero />`, `<FeatureGrid />`, `<PricingCalculator />`, `<FaqAccordion />`, and `<Footer />` on your marketing routes, and `<SignupHandoff />` on `/signup`.
3. Replace placeholder prices and pass your own `onSubmitEmail` handler into `<SignupHandoff />`.

## Included Files (11)
- `react/theme.css` — Tailwind v4 `@theme` semantic color, font, radius, and status token block
- `react/tokens.ts` — Typed TypeScript token map for JS/charts/motion
- `react/Button.tsx` — `Button` and `LinkButton` with primary/secondary/ghost variants, sizes, loading, disabled, and focus ring
- `react/Navbar.tsx` — Sticky responsive header + accessible 390px mobile drawer (`Escape` to close)
- `react/Hero.tsx` — Editorial/product hero with kicker, H1, and dual CTAs
- `react/FeatureGrid.tsx` — Responsive 3-column feature grid with hairline surfaces
- `react/PricingCalculator.tsx` — Volume slider + billing toggle with URL query sync (`?plan=&interval=&volume=`)
- `react/FaqAccordion.tsx` — Accessible native `<details>` FAQ accordion
- `react/Footer.tsx` — Structured multi-column footer
- `react/SignupHandoff.tsx` — Preserves selected plan & volume across reloads with validated email state
