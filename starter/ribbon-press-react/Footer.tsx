import React from 'react';

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Overview', href: '/product' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Compare', href: '/compare' },
      { label: 'Changelog', href: '/changelog' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Guides', href: '/guides' },
      { label: 'Customers', href: '/customers' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
];

export function Footer({
  brand = "Ribbon Press",
  tagline = 'Replace with your company summary and real legal links.',
  columns = DEFAULT_COLUMNS,
}: {
  brand?: string;
  tagline?: string;
  columns?: FooterColumn[];
}) {
  return (
    <footer className="border-t border-[var(--color-kf-border)] bg-[var(--color-kf-muted-surface)] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <a href="/" className="font-[var(--font-display)] text-lg font-bold text-[var(--color-kf-ink)]">
              {brand}
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--color-kf-muted)]">{tagline}</p>
          </div>
          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-kf-ink)]">{col.heading}</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-[var(--color-kf-muted)] transition hover:text-[var(--color-kf-ink)]">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-[var(--color-kf-border)] pt-6 text-xs text-[var(--color-kf-muted)]">
          © {new Date().getFullYear()} {brand}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
