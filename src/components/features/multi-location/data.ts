// Sample numbers for the multi-location demos. Shop names are the sample shops used on the
// live Barber-OS Multi-Location page; every figure is made up and labelled "Sample" in the UI.
export type Staff = [name: string, sales: number, appts: number];
export type Shop = {
  id: string;
  name: string;
  short: string;
  staff: Staff[];
  stock: [item: string, units: number][];
};

export const shops: Shop[] = [
  {
    id: 'cf', name: 'Steel Edge Barbershop - The One', short: 'The One',
    staff: [['Tyrone Anderson', 4120, 58], ['Zahra Khalid', 3560, 52], ['Charles Williams', 3140, 46], ['Michael Davis', 2380, 40]],
    stock: [['Matte Clay', 14], ['Beard Oil', 3], ['Pomade', 9]],
  },
  {
    id: 'gg', name: 'The Grooming Gallery', short: 'Grooming Gallery',
    staff: [['Nia Torrez', 3480, 49], ['Gabriela Castro', 3020, 44], ['Marcus Hale', 2640, 37]],
    stock: [['Matte Clay', 6], ['Shave Cream', 2], ['Pomade', 11]],
  },
  {
    id: 'ca', name: 'Cut Above Barbers', short: 'Cut Above',
    staff: [['Devon Price', 2910, 41], ['Leo Martin', 2250, 33]],
    stock: [['Beard Oil', 8], ['Pomade', 4], ['Matte Clay', 12]],
  },
];

export const totals = (s: Shop) => ({
  appts: s.staff.reduce((a, x) => a + x[2], 0),
  sales: s.staff.reduce((a, x) => a + x[1], 0),
  units: s.stock.reduce((a, x) => a + x[1], 0),
  barbers: s.staff.length,
});
export const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
