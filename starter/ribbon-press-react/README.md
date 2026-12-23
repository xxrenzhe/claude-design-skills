# Ribbon Press · React + TypeScript + Tailwind v4 Starter Components

Drop these files directly into a **Next.js App Router** or **React + Vite + Tailwind v4** project:

1. Import `react/theme.css` in your root stylesheet (`app/globals.css`).
2. Render `<Navbar />`, `<Hero />`, and `<PricingCalculator />` on your marketing/pricing routes, and `<SignupHandoff />` on `/signup`.
3. Replace placeholder prices and wire the `<form>` action in `SignupHandoff.tsx` to your existing auth/checkout handler.

## Files
- `react/theme.css` — Tailwind v4 `@theme` token block for Ribbon Press
- `react/Navbar.tsx` — Responsive header + accessible 390px mobile drawer
- `react/Hero.tsx` — Left-aligned hero with primary/secondary actions
- `react/PricingCalculator.tsx` — Volume slider + billing toggle with URL query sync (`?plan=&interval=&volume=`)
- `react/SignupHandoff.tsx` — Preserves selected plan & volume across navigation and reloads
