import React from 'react';

export interface FaqItem {
  q: string;
  a: string;
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    q: 'Can I wire these components into my existing Next.js or Vite app?',
    a: 'Yes. Import theme.css into your root stylesheet and drop any component into your existing routes without changing your auth or billing backend.',
  },
  {
    q: 'How do I switch brand colors and fonts?',
    a: 'Edit the --color-kf-* and --font-* variables in react/theme.css once. Every component reads from those CSS variables.',
  },
  {
    q: 'Are desktop and 390px mobile layouts handled?',
    a: 'Yes. Every component ships with responsive breakpoints, 44px mobile tap targets, and accessible keyboard focus rings.',
  },
];

export function FaqAccordion({
  heading = 'Frequently asked questions',
  items = DEFAULT_FAQS,
}: {
  heading?: string;
  items?: FaqItem[];
}) {
  return (
    <section className="bg-[var(--color-kf-bg)] py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="font-[var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-kf-ink)] sm:text-3xl">
          {heading}
        </h2>
        <div className="mt-8 divide-y divide-[var(--color-kf-border)] border-y border-[var(--color-kf-border)]">
          {items.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-[var(--color-kf-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-kf-accent)]">
                <span>{item.q}</span>
                <span aria-hidden="true" className="text-xl text-[var(--color-kf-muted)] transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 pr-6 text-sm leading-relaxed text-[var(--color-kf-muted)]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
