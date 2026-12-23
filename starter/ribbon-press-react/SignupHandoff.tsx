'use client';
import React, { useEffect, useState } from 'react';

export function SignupHandoff() {
  const [selection, setSelection] = useState({ plan: 'growth', interval: 'year', volume: '2500' });

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setSelection({
      plan: q.get('plan') || 'growth',
      interval: q.get('interval') === 'month' ? 'month' : 'year',
      volume: q.get('volume') || '2500',
    });
  }, []);

  return (
    <section className="bg-[var(--color-kf-bg)] py-16">
      <div className="mx-auto grid max-w-4xl gap-8 px-4 sm:px-6 md:grid-cols-2">
        <aside className="rounded-[var(--radius-kf)] border border-[var(--color-kf-border)] bg-[var(--color-kf-muted-surface)] p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-kf-muted)]">Selected plan</p>
          <h1 className="mt-2 font-[var(--font-display)] text-2xl font-bold capitalize text-[var(--color-kf-ink)]">
            {selection.plan} ({selection.interval === 'year' ? 'Yearly' : 'Monthly'})
          </h1>
          <p className="mt-2 text-sm text-[var(--color-kf-muted)]">
            Volume tier: <strong className="font-mono text-[var(--color-kf-ink)]">{Number(selection.volume).toLocaleString()}</strong> / month
          </p>
          <a href={`/pricing?interval=${selection.interval}&volume=${selection.volume}`} className="mt-4 inline-block text-sm font-semibold text-[var(--color-kf-accent)] underline">
            ← Change plan
          </a>
        </aside>
        <form className="rounded-[var(--radius-kf)] border border-[var(--color-kf-border)] bg-[var(--color-kf-surface)] p-6 space-y-4">
          <input type="hidden" name="plan" value={selection.plan} />
          <input type="hidden" name="interval" value={selection.interval} />
          <input type="hidden" name="volume" value={selection.volume} />
          <div>
            <label htmlFor="kf-email" className="block text-sm font-medium text-[var(--color-kf-ink)]">Work email</label>
            <input
              id="kf-email"
              name="email"
              type="email"
              required
              placeholder="you@company.com"
              className="mt-1.5 h-11 w-full rounded-[var(--radius-kf)] border border-[var(--color-kf-border)] bg-[var(--color-kf-bg)] px-3 text-sm text-[var(--color-kf-ink)]"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-11 w-full items-center justify-center rounded-[var(--radius-kf)] bg-[var(--color-kf-accent)] px-4 text-sm font-semibold text-[var(--color-kf-on-accent)] transition hover:opacity-90"
          >
            Continue to workspace →
          </button>
        </form>
      </div>
    </section>
  );
}
