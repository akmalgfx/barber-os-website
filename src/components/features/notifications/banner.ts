// The Barber-OS push banners, rebuilt from "APP NOTIFICATION - New Appointment / Low Stock /
// Appointment Cancelled.png". The wording is the real notification text; the emoji in the
// originals become small line icons.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const SHOP = 'Steel Edge Barbershop';

const svg = (d: string) =>
  `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

export const kinds = {
  booked: { cls: 'new', icon: svg('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'), text: () => `New Appointment has been booked at ${SHOP}.` },
  low: { cls: 'low', icon: svg('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>'), text: (name = 'Shampoo') => `Low Stock for ${name}.` },
  cancelled: { cls: 'cancel', icon: svg('<path d="M18 6 6 18M6 6l12 12"/>'), text: () => `Appointment Cancelled at ${SHOP}.` },
} as const;

export type Kind = keyof typeof kinds;

export function banner(kind: Kind, arg?: string, when = 'Just now') {
  const k = kinds[kind];
  return `<span class="nt-ban__tile"><img src="${base}/img/bos-mark-light.png" alt="" width="40" height="40"></span><p><b>Barber-OS</b><small>${when}</small><span class="nt-ban__msg"><i class="nt-ban__em nt-ban__em--${k.cls}">${k.icon}</i>${k.text(arg)}</span></p>`;
}
