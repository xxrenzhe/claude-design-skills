---
name: safe-existing-repo-redesign
description: Redesign marketing, landing, or pricing pages inside an existing production repository without breaking routes, authentication, APIs, or billing logic.
---

# Safe Existing-Repository Redesign

Use this skill when upgrading the UI of an existing web app (Next.js, React, Astro, Remix, Rails, etc.) using a new design system or template.

## Non-Negotiable Guardrails

1. **Inventory before editing**:
   - Inspect existing route paths, layout wrappers, auth guards, analytics/tracking snippets, and billing/checkout endpoints first.
   - List explicitly which files will be modified and which files are strictly read-only.
2. **Preserve contracts**:
   - Never rename or remove existing URL routes, OAuth callbacks, webhook endpoints, form `action` targets, or checkout product/price IDs.
   - Keep existing environment variables, database queries, and pricing data sources intact—bind the new UI directly to the existing data layer.
3. **Scope CSS safely**:
   - Namespace new design tokens (`--kf-*` or Tailwind `@theme` tokens) so redesigning `/pricing` or `/` does not accidentally break logged-in app views or `/dashboard`.
4. **No invented business facts**:
   - Do not fabricate customer counts, testimonials, discount strikethrough prices, or feature tiers that do not exist in the repository. Ask the user for missing copy.
5. **Regression verification**:
   - Run the repository's existing typecheck, build, and test suite after every redesign step.
   - Do not submit live forms, trigger real charges, or deploy to production without explicit confirmation.

---
Every Kitfold kit includes `START.md` and `FRAMEWORK-PORT.md` built around these exact guardrails: https://kitfold.dev/templates.
