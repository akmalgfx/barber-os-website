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

// Shop logos, in public/img/shops, as the two rows of the hero's wall. No shop is in both.
// `h` evens out how heavy each one looks; `glow` marks a logo whose coloured halo has to be
// held back when it is shown in one tone.
const logo = (name: string) => `/img/shops/${name}.png`;
export const shopLogos = [
  [
    { name: 'Saint', src: logo('saint'), w: 556, height: 160, h: 34 },
    { name: 'South Trail Crossing Barbershop', src: logo('south-trail-crossing'), w: 316, height: 300, h: 94 },
    { name: 'Barber Authority Barbershop', src: logo('barber-authority'), w: 760, height: 205, h: 46 },
    { name: "The Skipper's Clippers Barbershop", src: logo('skippers-clippers'), w: 284, height: 300, h: 96 },
    { name: 'La Gare Barbier', src: logo('la-gare'), w: 400, height: 300, h: 84 },
    { name: 'Altimo Barber Shop & Hair Salon', src: logo('altimo'), w: 296, height: 300, h: 94 },
    { name: 'Masterblade Barbershop', src: logo('masterblade'), w: 472, height: 300, h: 84 },
  ],
  [
    { name: '37 Street Barbershop', src: logo('37-street'), w: 512, height: 205, h: 62, glow: true },
    { name: "Fady's Fades Barber Shop", src: logo('fadys-fades'), w: 323, height: 300, h: 94 },
    { name: 'Vina Avenue', src: logo('vina-avenue'), w: 332, height: 300, h: 84 },
    { name: 'Al-Rin Grooming Studio', src: logo('al-rin'), w: 308, height: 300, h: 92 },
    { name: 'Denim & Smith Barbershops', src: logo('denim-and-smith'), w: 461, height: 300, h: 78 },
    { name: 'Champion Barbershop', src: logo('champion'), w: 299, height: 300, h: 92 },
    { name: "O'Darby's Barbershop", src: logo('odarbys'), w: 336, height: 300, h: 92 },
  ],
];
