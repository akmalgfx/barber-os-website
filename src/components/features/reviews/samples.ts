// Sample reviews for the reviews demos, newest first. `breakdown` is the count per star rating for
// the whole shop (34 reviews); every review under 5 stars is in the list, so sorting matches it.
export type Review = { name: string; when: string; stars: number; text: string };
export const samples: Review[] = [
  { name: 'Jake M.', when: 'Dec 14 2026 at 12:12 PM', stars: 5, text: 'Took the time to understand exactly what I wanted and nailed the cut.' },
  { name: 'Sarah L.', when: 'Dec 12 2026 at 4:30 PM', stars: 5, text: 'Great place for my boyfriend! Fantastic haircut and beard trim.' },
  { name: 'Tom R.', when: 'Dec 9 2026 at 11:30 AM', stars: 5, text: 'Best barbershop around! The attention to detail is unmatched.' },
  { name: 'Priya N.', when: 'Dec 6 2026 at 2:00 PM', stars: 4, text: 'Booked online, was seen on time and loved the result.' },
  { name: 'Marcus T.', when: 'Dec 2 2026 at 10:15 AM', stars: 5, text: 'Friendly team and a really clean fade.' },
  { name: 'Owen B.', when: 'Nov 28 2026 at 5:45 PM', stars: 5, text: 'My beard lineup has never looked better.' },
  { name: 'Lena K.', when: 'Nov 24 2026 at 1:20 PM', stars: 4, text: 'Lovely shop and a great kids haircut.' },
  { name: 'Andre W.', when: 'Nov 21 2026 at 3:10 PM', stars: 5, text: 'Quick, precise and professional.' },
  { name: 'Chris D.', when: 'Nov 17 2026 at 6:05 PM', stars: 4, text: 'Solid skin fade. Will be back for my next trim.' },
];
export const breakdown: Record<string, number> = { 5: 31, 4: 3, 3: 0, 2: 0, 1: 0 };
