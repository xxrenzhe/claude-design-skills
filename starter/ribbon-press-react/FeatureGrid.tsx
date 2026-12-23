import React from 'react';

export interface FeatureItem {
  eyebrow: string;
  title: string;
  description: string;
}

const DEFAULT_ITEMS: FeatureItem[] = [
  {
    eyebrow: '01 · Tokens',
    title: 'Semantic color & typography ladder',
    description: 'Every surface, hairline border, muted label, focus ring, and interactive state derives from one Tailwind v4 @theme block.',
  },
  {
    eyebrow: '02 · States',
    title: 'Hover, active, focus, disabled & error',
    description: 'Controls ship with accessible keyboard rings, 44px phone hit targets, and explicit disabled and validation styles.',
  },
  {
    eyebrow: '03 · Handoff',
    title: 'Stateful URL query transitions',
    description: 'Plan tier, billing interval, and volume carry seamlessly from the pricing calculator into your existing signup route.',
  },
];

export function FeatureGrid({
  heading = 'Built to drop straight into your codebase',
  items = DEFAULT_ITEMS,
}: {
  heading?: string;
  items?: FeatureItem[];
}) {
  return (
    <section className="bg-[var(--color-kf-bg)] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="max-w-xl font-[var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-kf-ink)] sm:text-4xl">
          {heading}
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-[var(--radius-kf)] border border-[var(--color-kf-border)] bg-[var(--color-kf-surface)] p-6 transition hover:-translate-y-0.5 hover:border-[var(--color-kf-border-strong)]"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-kf-accent)]">
                {item.eyebrow}
              </p>
              <h3 className="mt-3 font-[var(--font-display)] text-lg font-bold text-[var(--color-kf-ink)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-kf-muted)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
