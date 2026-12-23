# claude-design-skills

Production-tested `SKILL.md` design rules, a 1440px/390px layout verification protocol, and a clean-room runnable SaaS pricing starter for **Claude Code**, **Cursor**, and **Codex**.

> **Disclosure:** Maintained by [Kitfold](https://kitfold.dev). Everything in this repository is MIT-licensed and free to use in personal and commercial projects.

---

## Why this repo exists (our blind test findings)

Most "design prompt" repos fail for a predictable reason. In December 2026, we ran a blind forced-choice evaluation across 12 isolated first builds comparing raw prompts, screenshots, and Markdown design specs in an AI coding agent:

| What we gave the agent | Layout fidelity score | Blind reviewers accepting the build |
|---|---:|---:|
| Abstract design tokens & copy spec (no visual block descriptions) | 46.25 / 100 | 0 / 4 |
| Design spec + explicit block-by-block visual structure (`What it looks like`) | **80.75 / 100** | **4 / 4** |
| Reference screenshot alone | 78.25–81.5 / 100 | 4 / 4 |

Two practical takeaways shaped every skill in this repository:
1. **Abstract taste adjectives fail.** Telling an AI "make it clean and modern" produces generic purple-gradient cards. Concrete constraints (surface elevation ladder, exact typographic ratio, explicit section rhythm, forbidden patterns, and interactive state handoff rules) work.
2. **Spec + runnable reference code beats spec alone.** That is why this repo ships `SKILL.md` rules **plus** clean-room runnable pricing starters in both zero-dependency HTML/CSS/JS ([`starter/ribbon-press-pricing/`](./starter/ribbon-press-pricing/)) and **React + TypeScript + Tailwind v4** ([`starter/ribbon-press-react/`](./starter/ribbon-press-react/)).

---

## Included Skills (MIT)

| Skill | Best for | File |
|---|---|---|
| `anti-slop-editorial` | Warm editorial light SaaS product sites (serif headings, hairline dividers, zero generic gradients) | [`skills/anti-slop-editorial/SKILL.md`](./skills/anti-slop-editorial/SKILL.md) |
| `saas-pricing-to-signup` | Usage sliders, monthly/yearly toggles, and preserving plan/volume query params into `/signup` | [`skills/saas-pricing-to-signup/SKILL.md`](./skills/saas-pricing-to-signup/SKILL.md) |
| `dark-devtool-catalog` | Crisp dark developer tool & template catalog UI with real elevation steps and WCAG AA contrast | [`skills/dark-devtool-catalog/SKILL.md`](./skills/dark-devtool-catalog/SKILL.md) |
| `dual-width-verify` | Automated 1440px desktop + 390px mobile overflow, occlusion, and keyboard focus audit | [`skills/dual-width-verify/SKILL.md`](./skills/dual-width-verify/SKILL.md) |
| `safe-existing-repo-redesign` | Redesigning marketing/pricing pages inside an existing app without breaking routes, auth, or billing | [`skills/safe-existing-repo-redesign/SKILL.md`](./skills/safe-existing-repo-redesign/SKILL.md) |
| `url-to-design-tokens` | Clean-room workflow for turning any public site's tokens into `DESIGN.md` + `theme.css` | [`skills/url-to-design-tokens/SKILL.md`](./skills/url-to-design-tokens/SKILL.md) |

---

## Quick Install (10 seconds)

### Via `skills` CLI (Claude Code, Cursor, Codex, Antigravity, Windsurf)
```bash
npx skills add xxrenzhe/claude-design-skills
```

### Or via curl into Claude Code (`.claude/skills/`)
```bash
curl -fsSL https://raw.githubusercontent.com/xxrenzhe/claude-design-skills/main/scripts/install.sh | bash
```

Or install a single skill:
```bash
curl -fsSL https://raw.githubusercontent.com/xxrenzhe/claude-design-skills/main/scripts/install.sh | bash -s -- saas-pricing-to-signup
```

### Cursor (`.cursor/rules/`)
```bash
curl -fsSL https://raw.githubusercontent.com/xxrenzhe/claude-design-skills/main/scripts/install.sh | bash -s -- --cursor
```

### Preview the included runnable pricing starter
```bash
npx serve starter/ribbon-press-pricing
# open http://localhost:3000/pricing/
```

Or drop the native **React + TypeScript + Tailwind v4** starter components directly into Next.js App Router or React + Vite from [`starter/ribbon-press-react/`](./starter/ribbon-press-react/) (`theme.css`, `Navbar.tsx`, `Hero.tsx`, `PricingCalculator.tsx`, `SignupHandoff.tsx`).

---

## Free Companion Tools

- **Zero-Dependency CLI (`url-to-design-md`):** Generate `DESIGN.md`, `SKILL.md`, Tailwind v4 `theme.css`, and `tokens.json` straight from your terminal → **[github.com/xxrenzhe/url-to-design-md](https://github.com/xxrenzhe/url-to-design-md)** (`npx github:xxrenzhe/url-to-design-md https://example.com --format tailwind`)
- **Free URL → `DESIGN.md` & `SKILL.md` Extractor (No Login):** Paste any public URL, DevTools snapshot, or HTML/CSS to extract colors, fonts, spacing, radii, and WCAG contrast into `SKILL.md`, `DESIGN.md`, `theme.css` (CSS vars / Tailwind v4 `@theme` / shadcn), and `tokens.json` → **[kitfold.dev/extract](https://kitfold.dev/extract)**
- **Live Brand Preview Studio (1440 / 768 / 390px):** Try your own brand name and accent color live in the browser → **[kitfold.dev/studio](https://kitfold.dev/studio)**
- **Full Multi-Page Kits (Paid):** Need complete multi-page clean-room runnable HTML/CSS/JS starter code + Next.js/Tailwind porting prompts + MCP server access across 20 website styles? → **[kitfold.dev/templates](https://kitfold.dev/templates)** ($29 once per kit, or $99 once for the full library).

---

## License

MIT — see [LICENSE](./LICENSE).
