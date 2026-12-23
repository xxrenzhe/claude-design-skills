'use client';
import React, { useEffect, useState } from 'react';

export interface NavbarProps {
  brand?: string;
  links?: { label: string; href: string }[];
  ctaLabel?: string;
  ctaHref?: string;
}

export function Navbar({
  brand = "Ribbon Press",
  links = [
    { label: 'Product', href: '/product' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Compare', href: '/compare' },
    { label: 'Docs', href: '/docs' },
  ],
  ctaLabel = 'Get started',
  ctaHref = '/signup',
}: NavbarProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-kf-border)] bg-[var(--color-kf-bg)]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="/" className="font-[var(--font-display)] text-xl font-bold tracking-tight text-[var(--color-kf-ink)]">
          {brand}
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-[var(--color-kf-muted)] transition hover:text-[var(--color-kf-ink)]">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={ctaHref}
            className="inline-flex h-10 items-center rounded-[var(--radius-kf)] bg-[var(--color-kf-accent)] px-4 text-sm font-semibold text-[var(--color-kf-on-accent)] transition hover:bg-[var(--color-kf-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-kf-accent)]"
          >
            {ctaLabel}
          </a>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="kf-mobile-drawer"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-kf)] border border-[var(--color-kf-border)] text-[var(--color-kf-ink)] md:hidden"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
      {open && (
        <div id="kf-mobile-drawer" className="border-t border-[var(--color-kf-border)] bg-[var(--color-kf-bg)] px-4 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex min-h-[44px] items-center text-base font-medium text-[var(--color-kf-ink)]">
                {l.label}
              </a>
            ))}
            <a
              href={ctaHref}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-[var(--radius-kf)] bg-[var(--color-kf-accent)] px-4 text-sm font-semibold text-[var(--color-kf-on-accent)]"
            >
              {ctaLabel}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
