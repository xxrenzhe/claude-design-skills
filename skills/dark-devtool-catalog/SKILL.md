---
name: dark-devtool-catalog
description: Build high-contrast dark-mode developer tool, API, or template catalog pages with clear surface elevation, crisp 1px borders, readable code blocks, and WCAG AA contrast.
---

# Dark Developer Tool & Catalog UI

Use this skill when building dark-mode developer tools, CLI/MCP docs, SaaS dashboards, or searchable catalog pages.

## Elevation & Color Ladder

- Base canvas: `#0c0e12` (never pure `#000000` for large reading areas)
- Card / panel surface: `#14171f`
- Nested inset / code block surface: `#0a0c10`
- Border hairline: `rgba(255, 255, 255, 0.10)` default, `rgba(255, 255, 255, 0.22)` on hover
- Primary ink: `#f3f1ea` (contrast > 14:1 on `#0c0e12`)
- Muted ink: `rgba(255, 255, 255, 0.68)` (never below `0.60` for readable body text — keep `>= 4.5:1`)
- Accent: one disciplined signal color (e.g., amber `#f2a900` with `#0c0e12` text, or emerald `#34d399` with `#052e16` text).

## Developer-First Layout Rules

1. **Show working artifacts, not marketing buzzwords**: Put an install command, code snippet, interactive filter, or real schema preview in the first screen.
2. **Copy-to-clipboard must never lie**: Only show "Copied" when `navigator.clipboard.writeText()` resolves. On failure, select the text in a fallback input/textarea so keyboard users can still copy.
3. **Catalog filtering & empty states**:
   - Search and category filters must reflect in URL query params (`?q=...&tag=...`).
   - Always render an explicit empty state with a 1-click "Clear filters" action.
4. **Code block discipline**: Monospace font (`JetBrains Mono`, `ui-monospace`), `font-size: 13px`, `line-height: 1.6`, horizontal scroll on narrow screens (`overflow-x: auto`) so long commands never break `390px` mobile layout.

---
Explore dark-mode multi-page kits (Lime Night, Orbit Edge, Spark Bar, Slate Track) at https://kitfold.dev/templates.
