/* Signature 3: the price slider. The steps are the real price steps. */
(() => {
const {$, $$, store} = PW;
const S = [[200, 0, 16.7, 'free'], [1000, 39, 38, 'growth'], [2500, 69, 48, 'growth'], [5000, 119, 58, 'growth'], [10000, 199, 68, 'growth'], [25000, 389, 78, 'growth'], [50000, 690, 88, 'growth'], ['more', null, 100, 'scale']];
const box = $('[data-prices]'), r = $('#vol'), n = x => x.toLocaleString('en-US'); let cur = 2;
const roll = (el, t, up) => { if (el.textContent === t) return; el.textContent = t; el.classList.remove('roll-up', 'roll-down'); void el.offsetWidth; el.classList.add(up ? 'roll-up' : 'roll-down'); };
const near = v => v < 33.3 ? 0 : S.reduce((b, s, i) => i && Math.abs(s[2] - v) < Math.abs(S[b][2] - v) ? i : b, 1);
const set = (i, save = true) => { const up = i > cur, s = S[i]; cur = i; r.value = s[2];
  $('[data-fill]').style.width = `calc(12px + (100% - 24px) * ${s[2] / 100})`;
  $$('[data-tick]').forEach((t, k) => t.classList.toggle('on', k === i)); box.dataset.active = s[3];
  // Growth always shows a price it really has: its first step below, its last step above
  const g = S[Math.min(Math.max(i, 1), 6)]; $$('[data-price]').forEach(p => roll(p, '$' + g[1], up)); roll($('[data-volume]'), n(g[0]), up);
  $$('[data-buy]').forEach(b => b.href = '/signup/?volume=' + g[0]);
  r.setAttribute('aria-valuetext', s[3] === 'free' ? 'Up to 200 orders a month, free' : s[3] === 'scale' ? 'More than 50,000 orders a month, price on request' : `Up to ${n(s[0])} orders a month, $${s[1]} a month`);
  if (save) { const u = new URL(location); u.searchParams.set('volume', s[0]); history.replaceState(null, '', u); } };
r.addEventListener('input', () => { const i = near(+r.value); if (i !== cur) set(i); else r.value = S[cur][2]; });
r.addEventListener('keydown', e => { const i = {ArrowRight:cur + 1, ArrowUp:cur + 1, ArrowLeft:cur - 1, ArrowDown:cur - 1, PageUp:cur + 1, PageDown:cur - 1, Home:0, End:S.length - 1}[e.key]; if (i === undefined) return; e.preventDefault(); if (S[i]) set(i); });
const q = new URLSearchParams(location.search).get('volume'), k = S.findIndex(s => String(s[0]) === q);
set(k < 0 ? 2 : k, false);
})();
