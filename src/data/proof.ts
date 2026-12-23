// Proof shown on the homepage. Figures and shops are the ones on the live
// barber-os.com/personalized-offer page (read December 2026).
export const proof = {
  asOf: 'December 2026',
  shops: '150+',
  stats: [
    { value: 1658, prefix: '', suffix: '+', label: 'barbers on Barber-OS' },
    { value: 150, prefix: '', suffix: '+', label: 'barbershops' },
    { value: 800780, prefix: '', suffix: '+', label: 'services completed' },
    { value: 28, prefix: '$', suffix: 'M+', label: 'in transactions' },
  ],
};

// Shop logos, in public/img/shops. `h` evens out how heavy each one looks;
// `glow` marks a logo whose coloured halo has to be held back when it is shown in one tone.
const logo = (name: string) => `/img/shops/${name}.png`;
export const shopLogos = [
  { name: 'Saint', src: logo('saint'), w: 556, height: 160, h: 34 },
  { name: 'Masterblade Barbershop', src: logo('masterblade'), w: 472, height: 300, h: 84 },
  { name: 'La Gare', src: logo('la-gare'), w: 500, height: 300, h: 78 },
  { name: 'Denim & Smith Barbershops', src: logo('denim-and-smith'), w: 461, height: 300, h: 78 },
  { name: 'Barber Authority Barbershop', src: logo('barber-authority'), w: 760, height: 205, h: 46 },
  { name: '37 Street Barbershop', src: logo('37-street'), w: 512, height: 205, h: 62, glow: true },
];
