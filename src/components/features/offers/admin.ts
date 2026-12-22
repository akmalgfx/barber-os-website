// Behaviour shared by the offer admin visuals.
export type Unit = 'pct' | 'amt';
export const DAY = 864e5;
export const money = (n: number) => `$${n.toFixed(2)}`;
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const fromIso = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const inDays = (n: number) => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); };
export const shortDay = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
export const discount = (price: number, unit: Unit, val: number) => Math.min(price, unit === 'pct' ? Math.round(price * val) / 100 : val);

/** Shows the date the way the app writes it ("Tue Dec 22 2026") over a native date input. */
export function dateField(input: HTMLInputElement, first: Date, onChange?: () => void) {
  const text = input.parentElement!.querySelector('b')!;
  const set = (v: string) => { input.value = v; text.textContent = fromIso(v).toDateString(); };
  set(iso(first));
  // Clicking anywhere on the field opens the calendar, not just the browser's own icon.
  input.addEventListener('click', () => { try { input.showPicker(); } catch { /* the browser opens it itself */ } });
  input.addEventListener('input', () => { if (!input.value) return; set(input.value); onChange?.(); });
  input.addEventListener('blur', () => { if (!input.value) set(iso(new Date(text.textContent!))); });
  return { get value() { return input.value; }, set };
}

/** The "2 selected / Edit" row. Returns the live set of chosen ids. */
export function criteria(el: HTMLElement, onChange?: () => void) {
  const count = el.querySelector<HTMLElement>('[data-count]')!;
  const edit = el.querySelector<HTMLButtonElement>('.oa-edit')!;
  const pick = el.querySelector<HTMLElement>('.oa-pick')!;
  const boxes = [...pick.querySelectorAll<HTMLInputElement>('input')];
  const on = new Set(boxes.filter((b) => b.checked).map((b) => b.value));
  edit.addEventListener('click', () => {
    pick.hidden = !pick.hidden;
    edit.setAttribute('aria-expanded', String(!pick.hidden));
    edit.textContent = pick.hidden ? 'Edit' : 'Done';
  });
  pick.addEventListener('change', (e) => {
    const b = e.target as HTMLInputElement;
    if (b.checked) on.add(b.value); else on.delete(b.value);
    count.textContent = `${on.size} selected`;
    onChange?.();
  });
  return on;
}

/** The % / $ switch next to an offer value, with its symbol inside the field. */
export function unitSwitch(root: HTMLElement, onChange?: (u: Unit) => void) {
  const btns = [...root.querySelectorAll<HTMLButtonElement>('[data-unit] button')];
  const sign = root.querySelector<HTMLElement>('[data-sign]')!;
  let unit: Unit = 'pct';
  const set = (u: Unit) => {
    unit = u;
    btns.forEach((b) => { const me = b.dataset.v === u; b.setAttribute('aria-checked', String(me)); b.tabIndex = me ? 0 : -1; });
    sign.textContent = u === 'pct' ? '%' : '$';
    sign.parentElement!.classList.toggle('is-pct', u === 'pct');
  };
  btns.forEach((b, i) => {
    b.addEventListener('click', () => { set(b.dataset.v as Unit); onChange?.(unit); });
    b.addEventListener('keydown', (e) => {
      if (!e.key.startsWith('Arrow')) return;
      e.preventDefault();
      const next = btns[1 - i]; next.focus(); next.click();
    });
  });
  set('pct');
  return { get value() { return unit; } };
}
