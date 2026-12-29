// POS hardware, taken from barber-os.com/pos-hardware and its product pages.
export type Spec = [label: string, value: string];

export interface Product {
  id: string;
  name: string;
  price: number;
  tag?: string;
  short: string; // the one- or two-word name on /pos-hardware's switcher and chips
  text: string;
  photo: { src: string; alt: string }; // on its white ground
  shots: { src: string; alt: string; w: number; h: number }[]; // cut out, for coloured grounds
  inBox: string[];
  specs: Spec[];
  note?: string;
}

const img = (id: string, alt: string) => ({ src: `/img/hardware/${id}.webp`, alt });
const cut = (id: string, w: number, h: number, alt: string) => ({ src: `/img/hardware/cut/${id}.webp`, alt, w, h });

export const terminals: Product[] = [
  {
    id: 'sfo1', name: 'SFO1 Terminal', price: 576, tag: 'Trending',
    short: 'SFO1', text: 'A big 8-inch screen for the counter.',
    photo: img('sfo1', 'SFO1 terminal with an 8-inch screen showing a checkout total.'),
    shots: [cut('sfo1', 864, 614, 'SFO1 terminal with an 8-inch screen showing a checkout total.')],
    inBox: ['SFO1 terminal', 'Charging cable', 'Countertop stand'],
    specs: [
      ['Screen', '8" 1280×800 IPS touch'],
      ['Built-in printer', 'No'],
      ['Operating system', 'Adyen OS, Android 13'],
      ['Camera / scanner', '5MP front camera'],
      ['Connectivity', 'Cellular, Wi-Fi'],
      ['PCI validity', 'PCI PTS 6'],
      ['Size', '203 × 144 × 18 mm'],
    ],
  },
  {
    id: 's1f2', name: 'S1F2 Terminal', price: 576, tag: 'Best Selling',
    short: 'S1F2', text: 'Long battery life and a built-in printer.',
    photo: img('s1f2', 'S1F2 handheld terminal with a 5.5-inch screen and a built-in receipt printer.'),
    shots: [cut('s1f2', 367, 863, 'S1F2 handheld terminal with a 5.5-inch screen and a built-in receipt printer.')],
    inBox: ['S1F2 terminal', 'Charging cable'],
    specs: [
      ['Screen', '5.5" touch'],
      ['Built-in printer', 'Yes, 40 mm roll'],
      ['Operating system', 'Android 9'],
      ['Camera / scanner', 'Camera, optional barcode scanner'],
      ['Connectivity', 'Cellular, Wi-Fi'],
      ['PCI validity', 'April 2030 (v6)'],
      ['Size', '200 × 78 × 56 mm'],
    ],
  },
  {
    id: 'ams1', name: 'AMS1 Terminal', price: 299,
    short: 'AMS1', text: 'Small and light. Works offline.',
    photo: img('ams1', 'AMS1 compact terminal with a 4-inch screen reading tap, insert or swipe.'),
    shots: [cut('ams1', 476, 864, 'AMS1 compact terminal with a 4-inch screen reading tap, insert or swipe.')],
    inBox: ['AMS1 terminal', 'Charging cable'],
    specs: [
      ['Screen', '4" touch'],
      ['Built-in printer', 'No'],
      ['Operating system', 'Android 10'],
      ['Camera / scanner', 'Camera'],
      ['Connectivity', '—'],
      ['PCI validity', 'April 2031 (v6)'],
      ['Size', '122 × 67 × 18 mm'],
    ],
  },
];

export const countertop: Product[] = [
  {
    id: 'tablet-kit', name: 'Countertop Tablet Kit', price: 899,
    short: 'Tablet Kit', text: 'A full front desk on one stand.',
    photo: img('tablet-kit', 'Countertop tablet kit: a tablet showing the Barber-OS calendar on a stand.'),
    shots: [
      cut('tablet-kit-2', 738, 863, 'Countertop tablet kit: a tablet showing the Barber-OS calendar on a stand.'),
      cut('tablet-kit-3', 791, 864, 'The tablet stand from the back.'),
    ],
    inBox: ['Smart tablet', 'Tablet stand', 'Power adapter', 'Data cable'],
    specs: [
      ['Operating system', 'Android 13'],
      ['Memory', '8GB LPDDR4X'],
      ['Screen', 'Capacitive multi-touch'],
      ['Size', '278.8 W × 308.6 H mm'],
      ['Base', '160 × 148.5 mm'],
    ],
    note: 'Receipt printer not included.',
  },
  {
    id: 'cash-drawer', name: 'Cash Drawer', price: 79,
    short: 'Cash Drawer', text: 'Metal case, with a key lock.',
    photo: img('cash-drawer', 'Black metal cash drawer with a key lock, closed.'),
    shots: [
      cut('cash-drawer', 863, 456, 'Black metal cash drawer with a key lock, closed.'),
      cut('cash-drawer-2', 863, 401, 'The cash drawer open, showing the note and coin tray.'),
    ],
    inBox: ['Cash drawer', 'Key lock'],
    specs: [
      ['Size', '410 W × 415 D × 100 H mm'],
      ['Tray', 'Plastic cash tray'],
      ['Casing', 'Metal'],
    ],
  },
  {
    id: 'receipt-printer', name: 'Receipt Printer', price: 79,
    short: 'Printer', text: 'Clear receipts in seconds.',
    photo: img('receipt-printer', 'Black Barber-OS receipt printer.'),
    shots: [
      cut('receipt-printer', 863, 749, 'Black Barber-OS receipt printer.'),
      cut('receipt-printer-2', 688, 863, 'The receipt printer feeding out a receipt.'),
      cut('receipt-printer-3', 864, 712, 'The receipt printer open with a paper roll.'),
    ],
    inBox: ['Receipt printer'],
    specs: [
      ['Print speed', '250 mm/s'],
      ['Connections', 'USB, serial, LAN (Wi-Fi or Bluetooth optional)'],
      ['Paper width', '80 mm or 58 mm'],
      ['Size', '127 × 127 × 127 mm'],
    ],
  },
  {
    id: 'barcode-scanner', name: 'Barcode Scanner And Stand', price: 79,
    short: 'Scanner', text: 'Scan to sell. Stock updates itself.',
    photo: img('barcode-scanner', 'Barcode scanner standing in its charging stand, with a second scanner beside it.'),
    shots: [cut('barcode-scanner', 420, 864, 'Two barcode scanners, seen from the front and the back.')],
    inBox: ['Barcode scanner', 'Scanner stand'],
    specs: [
      ['Reads', 'EAN-13 and UPC barcodes, PDF417 and Data Matrix codes'],
      ['Scan angle', '360° roll, ±60° pitch and skew'],
      ['Wireless range', '2.4G up to 100 m, Bluetooth up to 80 m'],
    ],
  },
];

export const allHardware = [...terminals, ...countertop];
export const money = (n: number) => `$${n.toLocaleString('en-US')}`;
