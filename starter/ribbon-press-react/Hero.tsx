import React from 'react';

export interface HeroProps {
  kicker?: string;
  headline?: string;
  subhead?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function Hero({
  kicker = "Editorial SaaS Starter",
  headline = "Ship a calm product site with pricing that carries into signup.",
  subhead = "Clean-room React + Tailwind v4 starter built from the Ribbon Press tokens: warm paper canvas, hairline borders, and stateful URL handoff.",
  primaryLabel = 'See pricing',
  primaryHref = '/pricing',
  secondaryLabel = 'View live demo',
  secondaryHref = '#demo',
}: HeroProps) {
  return (
    <section className="bg-[var(--color-kf-bg)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="inline-flex items-center rounded-full border border-[var(--color-kf-border)] bg-[var(--color-kf-muted-surface)] px-3 py-1 text-xs font-semibold tracking-wide text-[var(--color-kf-muted)]">
            {kicker}
          </p>
          <h1 className="mt-5 font-[var(--font-display)] text-4xl font-bold leading-[1.08] tracking-tight text-[var(--color-kf-ink)] sm:text-6xl">
            {headline}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[var(--color-kf-muted)] sm:text-lg">
            {subhead}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={primaryHref}
              className="inline-flex h-12 items-center rounded-[var(--radius-kf)] bg-[var(--color-kf-accent)] px-6 text-sm font-semibold text-[var(--color-kf-on-accent)] transition hover:bg-[var(--color-kf-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-kf-accent)]"
            >
              {primaryLabel}
            </a>
            <a
              href={secondaryHref}
              className="inline-flex h-12 items-center rounded-[var(--radius-kf)] border border-[var(--color-kf-border)] bg-[var(--color-kf-surface)] px-5 text-sm font-semibold text-[var(--color-kf-ink)] transition hover:border-[var(--color-kf-border-strong)]"
            >
              {secondaryLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
