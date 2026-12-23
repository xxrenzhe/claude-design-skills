'use client';
import React, { useEffect, useState } from 'react';

export interface PricingTier {
  id: string;
  name: string;
  monthly: number;
  summary: string;
  features: string[];
  highlighted?: boolean;
}

const DEFAULT_VOLUMES = [1000, 2500, 5000, 10000, 25000];
const DEFAULT_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthly: 29,
    summary: 'For solo founders launching their first product.',
    features: ['All core pages', 'Custom domain', 'Email support'],
  },
  {
    id: 'growth',
    name: 'Growth',
    monthly: 79,
    summary: 'For growing teams with higher usage.',
    features: ['Everything in Starter', 'Team seats & roles', 'Priority support', 'Usage analytics'],
    highlighted: true,
  },
  {
    id: 'scale',
    name: 'Scale',
    monthly: 199,
    summary: 'For agencies and multi-workspace deployments.',
    features: ['Everything in Growth', 'Unlimited workspaces', 'Dedicated onboarding'],
  },
];

export function PricingCalculator({
  tiers = DEFAULT_TIERS,
  volumes = DEFAULT_VOLUMES,
  signupPath = '/signup',
}: {
  tiers?: PricingTier[];
  volumes?: number[];
  signupPath?: string;
}) {
  const [interval, setInterval] = useState<'month' | 'year'>('year');
  const [volIndex, setVolIndex] = useState(1);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const iv = q.get('interval');
    if (iv === 'month' || iv === 'year') setInterval(iv);
    const vol = Number(q.get('volume'));
    const found = volumes.indexOf(vol);
    if (found >= 0) setVolIndex(found);
  }, [volumes]);

  const volume = volumes[volIndex] ?? volumes[0]!;
  const multiplier = 1 + volIndex * 0.45;

  const syncUrl = (nextInterval: 'month' | 'year', nextIdx: number) => {
    const u = new URL(window.location.href);
    u.searchParams.set('interval', nextInterval);
    u.searchParams.set('volume', String(volumes[nextIdx] ?? volumes[0]));
    window.history.replaceState({}, '', u.toString());
  };

  const priceFor = (base: number) => {
    const scaled = Math.round(base * multiplier);
    return interval === 'year' ? Math.round(scaled * 0.8) : scaled;
  };

  return (
    <section className="bg-[var(--color-kf-bg)] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 rounded-[var(--radius-kf)] border border-[var(--color-kf-border)] bg-[var(--color-kf-surface)] p-6 md:flex-row md:items-center">
          <div className="flex-1">
            <label htmlFor="kf-volume" className="block text-sm font-semibold text-[var(--color-kf-ink)]">
              Monthly volume: <span className="font-mono tabular-nums">{volume.toLocaleString()}</span>
            </label>
            <input
              id="kf-volume"
              type="range"
              min={0}
              max={volumes.length - 1}
              step={1}
              value={volIndex}
              onChange={(e) => {
                const next = Number(e.target.value);
                setVolIndex(next);
                syncUrl(interval, next);
              }}
              className="mt-3 w-full accent-[var(--color-kf-accent)]"
            />
          </div>
          <div role="group" aria-label="Billing interval" className="inline-flex rounded-full border border-[var(--color-kf-border)] bg-[var(--color-kf-muted-surface)] p-1">
            {(['month', 'year'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={interval === mode}
                onClick={() => {
                  setInterval(mode);
                  syncUrl(mode, volIndex);
                }}
                className={`h-10 rounded-full px-4 text-sm font-semibold transition ${
                  interval === mode
                    ? 'bg-[var(--color-kf-accent)] text-[var(--color-kf-on-accent)]'
                    : 'text-[var(--color-kf-muted)] hover:text-[var(--color-kf-ink)]'
                }`}
              >
                {mode === 'year' ? 'Yearly (save 20%)' : 'Monthly'}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3" aria-live="polite">
          {tiers.map((tier) => {
            const amount = priceFor(tier.monthly);
            const href = `${signupPath}?plan=${encodeURIComponent(tier.id)}&interval=${interval}&volume=${volume}`;
            return (
              <article
                key={tier.id}
                className={`flex flex-col rounded-[var(--radius-kf)] border p-6 ${
                  tier.highlighted
                    ? 'border-[var(--color-kf-accent)] bg-[var(--color-kf-surface)] shadow-sm'
                    : 'border-[var(--color-kf-border)] bg-[var(--color-kf-surface)]'
                }`}
              >
                <h2 className="font-[var(--font-display)] text-xl font-bold text-[var(--color-kf-ink)]">{tier.name}</h2>
                <p className="mt-1 text-sm text-[var(--color-kf-muted)]">{tier.summary}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-mono text-4xl font-bold tracking-tight tabular-nums text-[var(--color-kf-ink)]">${amount}</span>
                  <span className="text-sm text-[var(--color-kf-muted)]">/mo{interval === 'year' ? ' billed yearly' : ''}</span>
                </div>
                <ul className="mt-6 flex-1 space-y-2.5 text-sm text-[var(--color-kf-ink)]">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[var(--color-kf-accent)]">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={href}
                  className={`mt-8 inline-flex h-11 w-full items-center justify-center rounded-[var(--radius-kf)] px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-kf-accent)] ${
                    tier.highlighted
                      ? 'bg-[var(--color-kf-accent)] text-[var(--color-kf-on-accent)] hover:bg-[var(--color-kf-accent-hover)]'
                      : 'border border-[var(--color-kf-border)] text-[var(--color-kf-ink)] hover:bg-[var(--color-kf-muted-surface)]'
                  }`}
                >
                  Start {tier.name} →
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
