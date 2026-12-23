// Sample shop and products for the Product Store demos, following the live sample store
// (booking.barber-os.com/store/barber-os). Pictures in /img/store are cropped from its screenshots.
export type Product = { id: string; name: string; price: number; brand: string; styling?: boolean; low?: boolean };

export const SHOP = { name: 'Steel Edge', freeShip: 50 };
export const brands = ['Agiva', 'BabylissPro', 'hanz de fuko'];
export const cats = [{ id: 'all', label: 'All products' }, { id: 'styling', label: 'Men’s Styling Products' }];
export const prices = [
  { id: 'any', label: 'Any price' },
  { id: '0-25', label: 'Under $25' },
  { id: '25-75', label: '$25 – $75' },
  { id: '75-', label: 'Over $75' },
];
export const sorts = [
  { id: 'featured', label: 'Featured' },
  { id: 'low', label: 'Price: low to high' },
  { id: 'high', label: 'Price: high to low' },
  { id: 'name', label: 'Name: a to z' },
];

// In "Featured" order. `id` is also the picture's file name.
export const products: Product[] = [
  { id: 'spray', name: 'Agiva Sea Salt Texturizing Spray 300 mL', price: 19.99, brand: 'Agiva', styling: true },
  { id: 'foam', name: 'Agiva Sea Salt Texturizing Foam 200 mL', price: 23.99, brand: 'Agiva', styling: true },
  { id: 'dust-red', name: 'Agiva Styling Hair Powder Wax Extra Strong Red 03 20g', price: 16.99, brand: 'Agiva', styling: true },
  { id: 'dust-blue', name: 'Agiva Styling Hair Powder Wax Flexible Blue 01 20g', price: 16.99, brand: 'Agiva', styling: true, low: true },
  { id: 'dust-black', name: 'Agiva Styling Hair Powder Wax Strong Black 02 20g', price: 16.99, brand: 'Agiva', styling: true },
  { id: 'claymation', name: 'Hanz De Fuko Claymation 2oz', price: 40.99, brand: 'hanz de fuko', styling: true },
  { id: 'fx3-shaver', name: 'BabylissPro FX3 Double Foil Shaver', price: 136.99, brand: 'BabylissPro', low: true },
  { id: 'corefx-trimmer', name: 'BabylissPro COREFX Performance Trimmer', price: 117.99, brand: 'BabylissPro' },
];
