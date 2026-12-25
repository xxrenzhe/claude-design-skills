---
name: anti-slop-editorial
description: Build calm, editorial light-mode SaaS product pages with serif display headings, warm paper surfaces, hairline dividers, and zero generic AI purple-gradient cards.
---

# Anti-Slop Editorial SaaS UI

Use this skill when building or redesigning a light-mode SaaS marketing site, product page, or pricing page in Claude Code, Cursor, or Codex.

## Concrete Visual System

- **Surface ladder** (never use pure `#ffffff` everywhere or generic `#f8fafc` + violet gradients):
  - Page canvas: `#faf8f4` (warm off-white paper)
  - Elevated card surface: `#ffffff` with `1px solid #e6e1d8` hairline border (no heavy drop shadows)
  - Muted band / inset surface: `#f2eee6`
  - Primary ink: `#181615` (contrast > 15:1 on canvas)
  - Secondary ink: `#5a554e` (contrast > 6.5:1 on canvas)
  - Single brand accent: choose ONE high-contrast accent (`>= 4.5:1` with button label) and reserve it strictly for primary CTAs and active states.
- **Typography**:
  - Pair an editorial serif display face (e.g., `Newsreader`, `Instrument Serif`, or `Fraunces`) for `h1`/`h2` with a crisp humanist sans (`Inter`, `Plus Jakarta Sans`, or `Archivo`) for UI/body and monospace for numbers/prices/code.
  - `h1`: `clamp(2.25rem, 4.5vw, 3.75rem)`, `line-height: 1.06`, `letter-spacing: -0.03em`.
  - Body text: `16px–17px`, `line-height: 1.6`, max measure `62ch`.
- **Forbidden AI slop patterns**:
  - No blue-to-purple gradients, glowing neon blobs, or frosted glass over busy backgrounds.
  - No 3-column generic icon-in-a-circle feature grids unless each card shows a real product artifact (table row, price calculator, or live control).
  - No placeholder testimonials, fake logos, or unverified "10,000+ teams" claims.

## Section Rhythm & Interactive Polish

1. **Above the fold**: Left-aligned headline + 1 concise subhead + 1 primary CTA + 1 secondary text link alongside a structured product window showing real UI controls (not an empty box).
2. **Explicit component states**: Every interactive button, input, tab, and link MUST define `:hover`, `:active`, `:focus-visible` (`2px solid` high-contrast ring with `2px` offset), and `:disabled` styles.
3. **Dual-width verification**: Inspect both `1440px` desktop and `390px` mobile before finishing (`document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1`).

---
Need full multi-page clean-room starter code + design rules? See https://kitfold.dev/templates or extract tokens from any public URL free at https://kitfold.dev/extract.
