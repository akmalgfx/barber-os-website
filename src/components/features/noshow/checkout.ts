// Behaviour shared by every ClientCheckout: payment choice, amounts, the notice and the agreement.
export type Method = 'person' | 'card';
export const TAX = 0.13;
export const money = (n: number) => `$${n.toFixed(2)}`;

// A sample appointment three days out at 10:00 AM, so a 48-hour notice still ends in the future.
export function sampleAppt() {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  d.setHours(10, 0, 0, 0);
  return d;
}

export interface Sale { total: number; hours: number; pct: number; appt: Date }
interface Done { when: string; pay: (m: Method, total: number) => string }

export function setupCheckout(host: HTMLElement, sale: () => Sale, done: Done, onChange?: (m: Method) => void) {
  const root = host.querySelector<HTMLElement>('[data-checkout]')!;
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const methods = [...root.querySelectorAll<HTMLElement>('[data-method]')];
  const agree = $<HTMLInputElement>('[data-ck-agree]'), err = $('[data-ck-err]');
  const body = $('[data-ck-body]'), doneBox = $('[data-ck-done]');
  let method = methods.find((b) => b.getAttribute('aria-checked') === 'true')!.dataset.method as Method;

  const render = () => {
    const { total, hours, pct, appt } = sale();
    const cutoff = new Date(appt.getTime() - hours * 3600e3);
    const date = cutoff.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    const time = cutoff.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    root.querySelectorAll('[data-ck-total]').forEach((el) => (el.textContent = money(total)));
    $('[data-ck-due]').textContent = money(method === 'card' ? total : 0);
    $('[data-ck-policy]').innerHTML = `We require at least <mark>${hours} hours’ notice</mark> to cancel or reschedule. Cancellations or rescheduling after ${date}, ${time} will incur a <mark>${pct}% charge</mark> of the service price.`;
  };
  const showForm = () => { doneBox.hidden = true; };
  // Brings a part of the phone's screen into view without moving the page.
  const reveal = (el: HTMLElement) => {
    if (body.scrollHeight <= body.clientHeight) return;
    const b = body.getBoundingClientRect(), r = el.getBoundingClientRect();
    const by = r.bottom > b.bottom ? r.bottom - b.bottom + 12 : r.top < b.top ? r.top - b.top - 12 : 0;
    if (by) body.scrollBy({ top: by, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  methods.forEach((b) => b.addEventListener('click', () => {
    methods.forEach((o) => o.setAttribute('aria-checked', String(o === b)));
    method = b.dataset.method as Method;
    onChange?.(method);
    render();
  }));
  agree.addEventListener('change', () => { if (agree.checked) err.textContent = ''; });
  $('[data-ck-go]').addEventListener('click', () => {
    if (!agree.checked) {
      err.textContent = 'Please agree to the policy to continue.';
      err.classList.remove('is-shake'); void err.offsetWidth; err.classList.add('is-shake');
      reveal(err);
      return;
    }
    const { total, hours } = sale();
    $('[data-ck-done-when]').textContent = done.when;
    $('[data-ck-done-pay]').textContent = done.pay(method, total);
    $('[data-ck-done-policy]').textContent = `You agreed to ${hours} hours’ notice for changes.`;
    doneBox.hidden = false;
    $('[data-ck-again]').focus({ preventScroll: true });
  });
  $('[data-ck-again]').addEventListener('click', () => {
    agree.checked = false; body.scrollTop = 0;
    showForm();
    $('[data-ck-go]').focus({ preventScroll: true });
  });
  render();

  return {
    render,
    /** The shop changed its policy: back to the form, and the client has to agree again. */
    policyChanged() {
      agree.checked = false; err.textContent = '';
      showForm(); render();
      reveal($('.ck2__note'));
      return root.querySelectorAll('[data-ck-policy] mark');
    },
    showForm,
  };
}
