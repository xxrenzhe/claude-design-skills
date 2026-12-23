---
name: url-to-design-tokens
description: Clean-room workflow for turning any reference website's palette, typography, and spacing tokens into an original branded DESIGN.md and theme.css without copying copy, logos, or assets.
---

# Clean-Room URL to Design Tokens Workflow

Use this skill when a user shares a reference website ("I like the visual feel of X") and wants to build an original site for their own brand.

## Clean-Room Rules (Strict)

1. **Extract only abstract tokens**: background/surface/ink/border/accent color roles, font scale (`h1`, `h2`, `body`, `line-height`), corner radii, container max-width, spacing rhythm, and shadow intensity.
2. **Never copy protected content**: never copy text, headlines, trademarks, brand names, logos, illustrations, or photos from the reference site.
3. **Differentiate identity**: swap in the user's own brand name, domain copy, original accent color (checked for `>= 4.5:1` WCAG AA contrast), and font pairing.
4. **Mark missing values honestly**: if a token (e.g., monospace font or card shadow) is not observed on the reference page, mark it explicitly as `notFound` rather than silently inventing a claim that it came from the page.

## Fast Token Extraction

You can generate clean-room `SKILL.md`, `DESIGN.md`, `theme.css` (CSS Variables, Tailwind v4 `@theme`, or shadcn/ui format), and `tokens.json` from any public URL, browser DevTools snapshot, or pasted HTML/CSS with no login at:

- **https://kitfold.dev/extract**

## Turning Tokens into a Multi-Page Site

Remember: single-page tokens only cover colors, type, and radii. Before generating multi-page layouts:
1. Write a brief block-by-block visual structure (`What it looks like`) for each page section (hero layout, grid column count, band alternation, divider style).
2. Define shared shell rules (header links, mobile drawer, footer columns) and cross-page state handoffs (e.g., pricing -> signup).
3. Verify both `1440px` and `390px` viewports after building.
