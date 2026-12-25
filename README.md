# claude-design-skills

`SKILL.md` design rules, a check of layouts at 1440px and 390px, and a runnable SaaS pricing page to start from, for **Claude Code**, **Cursor**, and **Codex**.

> **Disclosure:** Maintained by [Kitfold](https://kitfold.dev). Everything in this repository is MIT-licensed and free to use in personal and commercial projects.

---

## What we tested, and what we did not

In December 2026 we asked a coding agent to build after one chosen design, two builds for each way of describing it. Four AI judges who did not know which was which scored how close each build came to that design:

| What the agent got | Likeness, average of 100 | Judges who accepted it |
|---|---:|---:|
| Sizes, colors and copy, but no description of how each block looks | 46 | 0 of 4 |
| The same, plus a description of how each block looks | 73 in the first round; a second draft got 81 in the next | 4 of 4 |
| Screenshots of the design | 82, then 78 | 4 of 4 |

That is a small test of one design, and the two rounds used different photos. It says one thing: **if you want an agent to follow a certain design, describe how each block looks. Sizes and colors alone are not enough.** The skills here are written that way.

It does not say that a design package makes a better website. We asked that too, in a separate test of two designs with three AI judges: when they chose which build they would rather start their own site from, builds from a plain request won 12 to 0 against builds from our full package. We have not measured what the skills in this repository change on their own, except on [one page, before and after](https://kitfold.dev/blog/claude-design-skills).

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

## Install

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

- **Command-line tool ([`url-to-design-md`](https://www.npmjs.com/package/url-to-design-md) on npm):** Generate `DESIGN.md`, `SKILL.md`, Tailwind v4 `theme.css`, and `tokens.json` straight from your terminal → **[github.com/xxrenzhe/url-to-design-md](https://github.com/xxrenzhe/url-to-design-md)** (`npx url-to-design-md https://example.com --format tailwind`)
- **Free URL → `DESIGN.md` & `SKILL.md` Extractor (No Login):** Paste any public URL, DevTools snapshot, or HTML/CSS to extract colors, fonts, spacing, radii, and WCAG contrast into `SKILL.md`, `DESIGN.md`, `theme.css` (CSS vars / Tailwind v4 `@theme` / shadcn), and `tokens.json` → **[kitfold.dev/extract](https://kitfold.dev/extract)**
- **Live Brand Preview Studio (1440 / 768 / 390px):** Try your own brand name and accent color live in the browser → **[kitfold.dev/studio](https://kitfold.dev/studio)**
- **Full Multi-Page Kits (Paid):** Need complete multi-page clean-room runnable HTML/CSS/JS starter code + Next.js/Tailwind porting prompts + MCP server access? → **[kitfold.dev/templates](https://kitfold.dev/templates)** ($29 once per kit, or $99 once for the full library).

---

## License

MIT — see [LICENSE](./LICENSE).
