# Ribbon Press · Flagship React + TypeScript + Tailwind v4 Component Library

Copy these 10 files into a **Next.js App Router** or **React + Vite + Tailwind v4** project:

1. Import `theme.css` in your root stylesheet (`app/globals.css`).
2. Compose `<Navbar />`, `<Hero />`, `<FeatureGrid />`, `<PricingCalculator />`, `<FaqAccordion />`, and `<Footer />` on your marketing routes, and `<SignupHandoff />` on `/signup`.
3. Replace placeholder prices and pass your own `onSubmitEmail` handler into `<SignupHandoff />`.
4. `theme.css` names the fonts and does not load them. The files are in `../ribbon-press-pricing/fonts/`, the `@font-face` rules in `../ribbon-press-pricing/css/site.css`. Or load the same families your own way.

## Files (10)
- `theme.css` — Tailwind v4 `@theme` semantic color, font, radius, and status token block
- `tokens.ts` — Typed TypeScript token map for JS/charts/motion
- `Button.tsx` — `Button` and `LinkButton` with primary/secondary/ghost variants, sizes, loading, disabled, and focus ring
- `Navbar.tsx` — Sticky responsive header + accessible 390px mobile drawer (`Escape` to close)
- `Hero.tsx` — Editorial/product hero with kicker, H1, and dual CTAs
- `FeatureGrid.tsx` — Responsive 3-column feature grid with hairline surfaces
- `PricingCalculator.tsx` — Volume slider + billing toggle with URL query sync (`?plan=&interval=&volume=`)
- `FaqAccordion.tsx` — Accessible native `<details>` FAQ accordion
- `Footer.tsx` — Structured multi-column footer
- `SignupHandoff.tsx` — Preserves selected plan & volume across reloads with validated email state
