(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
const store = {get(k, s = localStorage) { try { return s.getItem(k); } catch { return null; } }, set(k, v, s = localStorage) { try { s.setItem(k, v); } catch {} }, del(k) { try { localStorage.removeItem(k); } catch {} }};
window.PW = {$, $$, still, store, fresh(el) { el.classList.remove('fresh'); void el.offsetWidth; el.classList.add('fresh'); }};
if (store.get('pw-account')) root.classList.add('signed');

/* Page finder. Keep "/" available for the customer directory on its own page. */
const findButton = $('[data-find]');
if (findButton) {
  const destinations = [
    ['Overview', '/'], ['Inventory and shipping', '/product/'], ['Order pricing', '/pricing/'],
    ['Compare with a spreadsheet', '/compare/'], ['Customer examples', '/customers/'],
    ['Guides', '/guides/'], ['First stock count', '/guides/first-stock-count/']
  ];
  const dialog = document.createElement('dialog');
  dialog.className = 'pw-find';
  dialog.setAttribute('aria-label','Find a page');
  dialog.innerHTML = '<div><input type="search" maxlength="64" aria-label="Find a page" placeholder="Find a page"><button type="button">Close</button></div><p role="status"></p><nav aria-label="Page results"></nav>';
  document.body.append(dialog);
  const input = $('input',dialog), results = $('nav',dialog);
  const refresh = () => {
    const term = input.value.toLowerCase().trim();
    const pages = destinations.filter(([name]) => name.toLowerCase().includes(term));
    results.replaceChildren(...pages.map(([title,path])=>{
      const link = document.createElement('a');
      link.href = path; link.textContent = title;
      return link;
    }));
    $('p', dialog).textContent = pages.length ? pages.length + (pages.length===1?' page':' pages') : 'No results. Try another word.';
  };
  let invoker;
  const show = () => {
    if (!dialog.open) {
      invoker = document.activeElement;
      input.value = ''; refresh(); dialog.showModal();
    }
    input.focus();
  };
  findButton.onclick = show;
  $('button',dialog).onclick = ()=>dialog.close();
  dialog.onclose = ()=>{(invoker && invoker!==document.body ? invoker : findButton).focus({preventScroll:true})};
  input.oninput = refresh;
  dialog.addEventListener('keydown', e=>{
    if(e.key==='Escape'){e.preventDefault();dialog.close();return}
    const links = [...results.querySelectorAll('a')];
    if (!links.length) return;
    if (e.key==='Enter' && e.target===input) {e.preventDefault();links[0].click();return}
    if (!['ArrowUp','ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const i = links.indexOf(e.target);
    const next = i<0 ? (e.key==='ArrowDown'?0:links.length-1) : i+(e.key==='ArrowDown'?1:-1);
    (links[next] || input).focus();
  });
  document.addEventListener('keydown', e=>{
    if (e.defaultPrevented || e.isComposing || e.altKey || e.target.closest('input,textarea,select,[contenteditable]')) return;
    const slash = e.key==='/' && !e.ctrlKey && !e.metaKey && !$('[data-customers] [data-q]');
    if (slash || ((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==='k')) {e.preventDefault();show()}
  });
}
/* header: its line fades in once the page has been scrolled (home and comparison page) */
const head = $('[data-head]'), mega = $('[data-mega]');
if (head) { const line = () => head.classList.toggle('scrolled', scrollY > 0); addEventListener('scroll', line, {passive:true}); line(); }

/* header menus */
if (mega) {
  const btns = $$('[data-menu]'); let cur = null, openT, closeT, hideT;
  const close = focus => { clearTimeout(openT); clearTimeout(closeT); if (!cur) return; const b = btns.find(b => b.dataset.menu === cur); b.setAttribute('aria-expanded', 'false'); cur = null; mega.classList.remove('on'); head.classList.remove('menu-on');
    clearTimeout(hideT); hideT = setTimeout(() => { if (!cur) mega.hidden = true; }, still.matches ? 0 : 220); if (focus) b.focus(); };
  const open = b => { clearTimeout(openT); clearTimeout(closeT); clearTimeout(hideT); const k = b.dataset.menu; if (cur === k) return; const was = cur; cur = k;
    btns.forEach(x => x.setAttribute('aria-expanded', String(x === b)));
    $$('[data-panel]', mega).forEach(p => p.hidden = p.dataset.panel !== k);
    const p = $(`[data-panel="${k}"]`, mega), wrap = $('.head-w').getBoundingClientRect(), w = Math.min(+p.dataset.w, innerWidth - 48);
    if (!was) { mega.classList.add('still'); mega.hidden = false; }
    mega.style.width = w + 'px'; mega.style.left = Math.max(24, Math.min(b.parentElement.getBoundingClientRect().left - 8, wrap.right - w)) + 'px';
    p.style.width = w + 'px'; mega.style.height = p.offsetHeight + 'px';
    head.classList.add('menu-on');
    if (!was) { void mega.offsetWidth; mega.classList.remove('still'); } mega.classList.add('on'); };
  btns.forEach(b => {
    b.addEventListener('click', e => { if (cur === b.dataset.menu && !(e.detail && b._hover && Date.now() - b._hover < 400)) close(); else open(b); });
    b.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; clearTimeout(closeT); openT = setTimeout(() => { if (cur !== b.dataset.menu) { b._hover = Date.now(); open(b); } }, 80); });
    b.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse') return; clearTimeout(openT); closeT = setTimeout(close, 250); });
    b.addEventListener('keydown', e => { if (e.key === 'ArrowDown' && cur === b.dataset.menu) { e.preventDefault(); $(`[data-panel="${cur}"] a`, mega).focus(); } });
  });
  mega.addEventListener('pointerenter', () => clearTimeout(closeT));
  mega.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') closeT = setTimeout(close, 250); });
  document.addEventListener('pointerdown', e => { if (cur && !e.target.closest('.nav')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && cur) close(true); });
  // Tab goes from the button into its panel and from the end of the panel to the next entry
  document.addEventListener('keydown', e => { if (e.key !== 'Tab' || !cur) return; const b = btns.find(b => b.dataset.menu === cur), l = $$(`[data-panel="${cur}"] a`, mega), a = document.activeElement;
    if (!e.shiftKey && a === b) { e.preventDefault(); l[0].focus(); }
    else if (e.shiftKey && a === l[0]) { e.preventDefault(); b.focus(); }
    else if (!e.shiftKey && a === l.at(-1)) { e.preventDefault(); const n = b.parentElement.nextElementSibling.firstElementChild; close(); n.focus(); } });
  mega.addEventListener('click', e => { if (e.target.closest('a')) close(); });
  addEventListener('resize', () => close());
}

/* phone menu */
const burger = $('[data-burger]'), pm = $('[data-phone-menu]');
if (burger) {
  let t; const main = $$('main,.foot,.float-w,.band');
  const set = on => { clearTimeout(t); burger.setAttribute('aria-expanded', String(on)); document.body.classList.toggle('locked', on); main.forEach(m => m.inert = on);
    if (on) { pm.hidden = false; void pm.offsetWidth; pm.classList.add('on'); } else { pm.classList.remove('on'); t = setTimeout(() => pm.hidden = true, still.matches ? 0 : 320); } };
  burger.addEventListener('click', () => set(burger.getAttribute('aria-expanded') !== 'true'));
  pm.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { set(false); burger.focus(); } });
  matchMedia('(min-width:1101px)').addEventListener('change', e => { if (e.matches) set(false); });
}

/* tab lists: Left and Right move between them */
PW.tabs = (list, on) => { const t = $$('[role=tab]', list);
  const pick = (i, by) => { t.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; }); on(i, by); };
  t.forEach((b, i) => b.addEventListener('click', () => pick(i, 'user')));
  list.addEventListener('keydown', e => { const i = t.indexOf(document.activeElement), n = {ArrowRight:i + 1, ArrowLeft:i - 1, Home:0, End:t.length - 1}[e.key]; if (n === undefined || i < 0) return; e.preventDefault(); const k = (n + t.length) % t.length; t[k].focus(); pick(k, 'user'); });
  return pick; };

/* selects */
const select = (el, on) => { const b = $('.sel-b', el), l = $('.sel-l', el), o = $$('[role=option]', l); let act = 0, word = '', wt;
  const mark = i => { act = (i + o.length) % o.length; o.forEach((x, k) => x.classList.toggle('act', k === act)); l.setAttribute('aria-activedescendant', o[act].id); };
  const open = () => { l.hidden = false; b.setAttribute('aria-expanded', 'true'); mark(o.findIndex(x => x.getAttribute('aria-selected') === 'true')); l.focus({preventScroll:true}); };
  const close = f => { if (l.hidden) return; l.hidden = true; b.setAttribute('aria-expanded', 'false'); if (f) b.focus({preventScroll:true}); };
  const pick = i => { o.forEach((x, k) => x.setAttribute('aria-selected', String(k === i))); $('.sel-v', b).textContent = o[i].textContent; b.setAttribute('aria-label', b.dataset.label + ': ' + o[i].textContent); close(true); on(i); };
  b.addEventListener('click', () => l.hidden ? open() : close(true));
  b.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
  o.forEach((x, i) => { x.addEventListener('click', () => pick(i)); x.addEventListener('pointermove', () => mark(i)); });
  l.addEventListener('keydown', e => { if (e.key === 'ArrowDown') mark(act + 1); else if (e.key === 'ArrowUp') mark(act - 1); else if (e.key === 'Home') mark(0); else if (e.key === 'End') mark(o.length - 1); else if (e.key === 'Enter' || e.key === ' ') pick(act); else if (e.key === 'Escape') close(true); else if (e.key === 'Tab') return close(true);
    else if (e.key.length === 1) { clearTimeout(wt); word += e.key.toLowerCase(); wt = setTimeout(() => word = '', 600); const i = o.findIndex(x => x.textContent.toLowerCase().startsWith(word)); if (i >= 0) mark(i); } else return; e.preventDefault(); });
  document.addEventListener('pointerdown', e => { if (!el.contains(e.target)) close(); });
  l.addEventListener('focusout', e => { if (e.relatedTarget && !el.contains(e.relatedTarget)) close(); }); };

/* product windows */
$$('[data-win]').forEach(w => { let t = 0, o = 0; const body = $('.win-b', w), views = $$('.view', w);
  const show = () => { views.forEach(v => { v.hidden = +v.dataset.t !== t || +v.dataset.o !== o; if (!v.hidden) PW.fresh(v); }); body.setAttribute('aria-labelledby', $$('[role=tab]', w)[t].id); };
  PW.tabs($('[role=tablist]', w), i => { t = i; show(); }); select($('[data-select]', w), i => { o = i; show(); }); });
$$('[data-proc]').forEach(p => { const d = $('.proc-d', p); p.addEventListener('click', e => { const n = e.target.closest('.node'); if (!n || !d) return; $$('.node', p).forEach(x => x.setAttribute('aria-pressed', String(x === n))); d.firstElementChild.textContent = $('b', n).textContent; d.lastElementChild.textContent = n.dataset.d; }); });
$$('[data-fig]').forEach(f => f.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', f).forEach(x => x.setAttribute('aria-pressed', String(x === b))); const v = $('[data-fig-f]', f); v.textContent = b.dataset.v; PW.fresh(v); }));

/* copy */
$$('[data-copy]').forEach(b => { let t; b.addEventListener('click', async () => { const s = $('.copied', b); try { await navigator.clipboard.writeText(b.dataset.copy); s.textContent = 'Copied'; b.classList.add('ok'); } catch { s.textContent = 'Press Ctrl+C'; } clearTimeout(t); t = setTimeout(() => { b.classList.remove('ok'); s.textContent = ''; }, 2000); }); });

/* headings: copy the address of the part */
$$('[data-mark]').forEach(b => { let t; const s = $('[role=status]', b); b.addEventListener('click', async () => { const u = location.origin + location.pathname + '#' + b.dataset.mark; try { await navigator.clipboard.writeText(u); b.classList.add('ok'); s.textContent = 'Copied'; } catch { history.replaceState(null, '', '#' + b.dataset.mark); s.textContent = 'The address is in the address bar now'; } clearTimeout(t); t = setTimeout(() => { b.classList.remove('ok'); s.textContent = ''; }, 2000); }); });

/* names of customers: hover and focus are CSS; a tap opens and closes */
$$('.logo-b').forEach(b => { b.addEventListener('click', () => { const c = b.nextElementSibling, on = !c.classList.contains('open'); $$('.logo-card.open').forEach(x => x.classList.remove('open')); c.classList.toggle('open', on); if (!on) b.blur(); }); });
document.addEventListener('pointerdown', e => { if (!e.target.closest('.logo-b')) $$('.logo-card.open').forEach(x => x.classList.remove('open')); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { $$('.logo-card.open').forEach(x => x.classList.remove('open')); if (document.activeElement?.matches('.logo-b')) document.activeElement.blur(); } });

/* floating card */
const fl = $('[data-float]');
if (fl) { if (store.get('pw-float', sessionStorage)) fl.remove(); else { const card = $('.float', fl);
  // Keep the price controls tappable even on the first screen of a short phone.
  const controls = $$('#vol, [data-prices] a, main [data-buy], main th .btn');
  if (controls.length) {
    const clearControls = () => {
      if (!fl.isConnected) return;
      const box = card.getBoundingClientRect();
      const overlap = controls.some(el => {
        const r = el.getBoundingClientRect();
        return r.width && r.height && r.top < box.bottom + 6 && r.bottom > box.top - 6 &&
          r.left < box.right + 6 && r.right > box.left - 6;
      });
      card.style.visibility = overlap ? 'hidden' : '';
    };
    clearControls();
    addEventListener('scroll', clearControls, {passive:true, capture:true});
    addEventListener('resize', clearControls);
    card.addEventListener('animationend', clearControls);
    document.fonts.ready.then(clearControls);
    if ('ResizeObserver' in window) {
      const reflow = new ResizeObserver(clearControls);
      for (const part of [card, $('main'), ...controls]) reflow.observe(part);
    }
  }
  $('[data-float-x]', fl).addEventListener('click', () => { store.set('pw-float', '1', sessionStorage); card.classList.add('bye'); setTimeout(() => fl.remove(), still.matches ? 0 : 180); });
  // near the footer it folds into a square with only the icon
  const foot = $('.foot-in'); if (foot && 'IntersectionObserver' in window) new IntersectionObserver(l => card.classList.toggle('fold', l.at(-1).isIntersecting)).observe(foot); } }

/* drawings arrive once, when a fifth of them is in view */
// the word for the state of the result changes once
const turn = s => { if (s) setTimeout(() => { s.textContent = s.dataset.last; s.classList.add('turn'); }, 3500); };
const draw = $$('.hp-b,[data-draw]');
if (!still.matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); x.target.classList.add('go'); turn($('[data-first]', x.target)); setTimeout(() => x.target.classList.remove('will', 'go'), +x.target.dataset.hold || 2800); } }), {threshold:.2});
  draw.forEach(d => { if (d.getBoundingClientRect().top < innerHeight) return; const v = $('.view:not([hidden])', d) || d; let k = 0; $$('.node,.did li,.bubble,.out,.cl-n,.paper>*,.fig li,.health li,.tr,.step2,.lab2,.ln2', v).forEach(x => x.style.setProperty('--k', x.matches('.lab2') ? k : x.matches('.ln2') ? k - 1 : k++));
    const s = $('[data-first]', d); if (s) { s.dataset.last = s.textContent; s.textContent = s.dataset.first; }
    d.classList.add('will'); io.observe(d); });
}
/* small demo buttons that answer in place */
$$('[data-approve]').forEach(b => b.addEventListener('click', () => { b.textContent = 'Approved'; b.disabled = true; const s = $('[data-approve-state]'); if (s) s.textContent = 'Preview only. No message sent.'; }));
})();
/* the process in the long guide: the steps after the selected one are faint */
document.querySelectorAll('[data-guide-proc]').forEach(p => { const n = [...p.querySelectorAll('.node')], li = n.map(x => x.closest('li')), line = p.querySelector('.gd-x'), note = p.querySelector('.gd-o');
  n.forEach((b, i) => b.addEventListener('click', () => { n.forEach((x, k) => { x.setAttribute('aria-pressed', String(k === i)); li[k].classList.toggle('off', k > i); }); const on = i >= 3; line.style.opacity = on ? 1 : .35; note.style.opacity = on ? 1 : .35; })); });
