// Star markup shared by the reviews demos (Lucide's star outline, filled for the rating).
const POLY = '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2';
export const star = (on: boolean, size = 14) =>
  `<svg class="rv-s${on ? ' is-on' : ''}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><polygon points="${POLY}"/></svg>`;
export const stars = (n: number, size = 14) => `<span class="rv-stars" role="img" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map((i) => star(i <= n, size)).join('')}</span>`;
export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const shortName = (full: string) => {
  const p = full.trim().split(/\s+/);
  return p.length > 1 ? `${p[0]} ${p[p.length - 1][0].toUpperCase()}.` : p[0];
};
