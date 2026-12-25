'use client';
import React, { useEffect, useState } from 'react';

export function SignupHandoff({
  onSubmitEmail,
}: {
  onSubmitEmail?: (payload: { email: string; plan: string; interval: string; volume: string }) => Promise<void> | void;
}) {
  const [selection, setSelection] = useState({ plan: 'growth', interval: 'year', volume: '2500' });
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setSelection({
      plan: q.get('plan') || 'growth',
      interval: q.get('interval') === 'month' ? 'month' : 'year',
      volume: /^\d{1,9}$/.test(q.get('volume') ?? '') ? q.get('volume')! : '2500',
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid work email address.');
      return;
    }
    setError('');
    setBusy(true);
    try {
      await onSubmitEmail?.({ email: email.trim(), ...selection });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="bg-[var(--color-kf-bg)] py-16">
      <div className="mx-auto grid max-w-4xl gap-8 px-4 sm:px-6 md:grid-cols-2">
        <aside className="rounded-[var(--radius-kf)] border border-[var(--color-kf-border)] bg-[var(--color-kf-muted-surface)] p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-kf-muted)]">Selected plan</p>
          <h1 className="mt-2 font-display text-2xl font-heading capitalize text-[var(--color-kf-ink)]">
            {selection.plan} ({selection.interval === 'year' ? 'Yearly' : 'Monthly'})
          </h1>
          <p className="mt-2 text-sm text-[var(--color-kf-muted)]">
            Volume tier: <strong className="font-mono tabular-nums text-[var(--color-kf-ink)]">{Number(selection.volume).toLocaleString()}</strong> / month
          </p>
          <a href={`/pricing?interval=${selection.interval}&volume=${selection.volume}`} className="mt-4 inline-block text-sm font-semibold text-[var(--color-kf-link)] underline">
            ← Change plan
          </a>
        </aside>
        <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-[var(--radius-kf)] border border-[var(--color-kf-border)] bg-[var(--color-kf-surface)] p-6">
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={error ? 'true' : undefined}
              aria-describedby={error ? 'kf-email-err' : undefined}
              placeholder="you@company.com"
              className={`mt-1.5 h-12 w-full rounded-[var(--radius-kf)] border bg-[var(--color-kf-bg)] px-3 text-base text-[var(--color-kf-ink)] sm:h-11 sm:text-sm ${
                error ? 'border-[var(--color-kf-error)]' : 'border-[var(--color-kf-border)]'
              }`}
            />
            {error && <p id="kf-email-err" role="alert" className="mt-1.5 text-xs font-medium text-[var(--color-kf-error)]">{error}</p>}
          </div>
          <button
            type="submit"
            disabled={busy}
            aria-busy={busy || undefined}
            className="inline-flex h-11 w-full items-center justify-center rounded-[var(--radius-kf)] bg-[var(--color-kf-accent)] px-4 text-sm font-semibold text-[var(--color-kf-on-accent)] transition hover:bg-[var(--color-kf-accent-hover)] disabled:opacity-45"
          >
            {busy ? 'Continuing…' : 'Continue to workspace →'}
          </button>
        </form>
      </div>
    </section>
  );
}
