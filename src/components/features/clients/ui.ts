// Shared behaviour for the Notes and Activity Timeline panels used by the client demos.
import type { Client, Item } from './data';

const svg = (d: string) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const CAL = svg('<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>');
const BAG = svg('<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>');
const X = svg('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>').replace('width="18" height="18"', 'width="14" height="14"');
const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Notes: type a quick note (optionally tagged), it lands at the top of the list. */
export function mountNotes(panel: HTMLElement, get: () => Client) {
  const form = panel.querySelector<HTMLFormElement>('[data-form]')!;
  const input = form.querySelector<HTMLInputElement>('input')!;
  const list = panel.querySelector<HTMLElement>('[data-list]')!;
  let cat = '';
  let fresh = -1;

  const render = () => {
    const c = get();
    list.innerHTML = c.notes.length
      ? c.notes.map((n, i) => `<li class="cl-note${i === fresh ? ' is-new' : ''}" data-i="${i}">
          <div>${n.cat ? `<span class="cl-chip">${esc(n.cat)}</span>` : ''}<p>${esc(n.text)}</p><small>${esc(n.when)}</small></div>
          <button type="button" class="cl-x" aria-label="Remove note" data-rm="${i}">${X}</button>
        </li>`).join('')
      : '<li class="cl-empty">No notes yet. Add one above.</li>';
    fresh = -1;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    get().notes.unshift({ cat, text, when: 'Just now' });
    input.value = '';
    fresh = 0;
    render();
  });
  panel.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const chip = t.closest<HTMLElement>('[data-cat]');
    if (chip) {
      cat = cat === chip.dataset.cat ? '' : chip.dataset.cat!;
      panel.querySelectorAll<HTMLElement>('[data-cat]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.cat === cat)));
      return;
    }
    const rm = t.closest<HTMLElement>('[data-rm]');
    if (rm) {
      const li = rm.closest<HTMLElement>('.cl-note')!;
      const drop = () => { get().notes.splice(Number(rm.dataset.rm), 1); render(); };
      if (reduce) return drop();
      li.classList.add('is-out');
      li.addEventListener('animationend', drop, { once: true });
    }
  });
  return render;
}

/** Timeline: filter by activity type, open a visit's details, or rebook a cancelled one. */
export function mountTimeline(panel: HTMLElement, get: () => Client) {
  const body = panel.querySelector<HTMLElement>('[data-list]')!;
  const filter = panel.querySelector<HTMLSelectElement>('[data-filter]')!;
  const toast = panel.querySelector<HTMLElement>('[data-toast]')!;
  const open = new Set<number>();
  let fresh = -1;
  let timer = 0;

  const row = (it: Item) => `
    <div class="cl-item cl-item--${it.state}${open.has(it.id) ? ' is-open' : ''}${it.id === fresh ? ' is-new' : ''}">
      <span class="cl-ico">${it.kind === 'buy' ? BAG : CAL}</span>
      <div class="cl-it"><p><b>${it.title}</b><span class="cl-stamp">${it.stamp}</span></p><p class="cl-sub">${it.sub}</p></div>
      ${it.state === 'cancelled'
        ? `<button type="button" class="cl-btn" data-act="rebook" data-id="${it.id}"${it.rebooked ? ' disabled' : ''}>${it.rebooked ? 'Rebooked' : 'Rebook'}</button>`
        : `<button type="button" class="cl-btn" data-act="view" data-id="${it.id}" aria-expanded="${open.has(it.id)}">View</button>`}
      <div class="cl-detail"><div><span>${it.detail}</span></div></div>
    </div>`;

  const render = () => {
    const f = filter.value;
    const items = get().items.filter((i) => f === 'all' || i.kind === f);
    const months: string[] = [];
    items.forEach((i) => { if (!months.includes(i.month)) months.push(i.month); });
    body.innerHTML = items.length
      ? months.map((m) => `<section><h4 class="cl-gh${m === 'Upcoming' ? ' cl-gh--up' : ''}">${m}</h4>${items.filter((i) => i.month === m).map(row).join('')}</section>`).join('')
      : '<p class="cl-empty">Nothing here yet.</p>';
    fresh = -1;
  };

  filter.addEventListener('change', render);
  body.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-act]');
    if (!b || b.disabled) return;
    const id = Number(b.dataset.id);
    const c = get();
    const it = c.items.find((i) => i.id === id)!;
    if (b.dataset.act === 'view') {
      const el = b.closest<HTMLElement>('.cl-item')!;
      const on = !el.classList.contains('is-open');
      el.classList.toggle('is-open', on);
      b.setAttribute('aria-expanded', String(on));
      on ? open.add(id) : open.delete(id);
    } else {
      const nid = Math.max(...c.items.map((i) => i.id)) + 1;
      const when = 'Created for 4 June 2025, 10:00 AM';
      it.rebooked = true;
      c.items.unshift({ id: nid, kind: 'appt', title: `Appointment #${nid}`, stamp: 'Just now', sub: when, month: 'Upcoming', state: 'upcoming', detail: it.detail });
      // The order keeps Upcoming first in the list.
      c.items.sort((a, z) => Number(z.month === 'Upcoming') - Number(a.month === 'Upcoming'));
      fresh = nid;
      render();
      toast.textContent = `Rebooked for 4 June 2025, 10:00 AM`;
      toast.classList.add('is-on');
      clearTimeout(timer);
      timer = window.setTimeout(() => toast.classList.remove('is-on'), 2200);
    }
  });
  return render;
}
