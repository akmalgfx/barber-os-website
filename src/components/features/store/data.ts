// Sample shop and products for the Product Store demos. Names and prices follow the
// "Product Store" and "Product & Inventory Management" screenshots. Sample data only.
export type Product = { id: string; name: string; price: number; cat: 'haircare' | 'grooming'; img?: string; art?: 'tonic' | 'oil' | 'brush' };

export const SHOP = {
  name: 'Steel Edge Shop Front',
  about: 'A modern barbershop specializing in fades, tapers, and clean cuts.',
};

export const tabs = [
  { id: 'all', label: 'All Products' },
  { id: 'haircare', label: 'Haircare & Styling' },
  { id: 'grooming', label: 'Grooming Essentials' },
] as const;

export const products: Product[] = [
  { id: 'hanz', name: 'Hanz De Fuko Claymation 2oz', price: 19.99, cat: 'haircare', img: 'hanz-claymation' },
  { id: 'spray', name: 'Agiva Sea Salt Texturizing Spray 300 mL', price: 19.99, cat: 'haircare', img: 'agiva-spray' },
  { id: 'tonic', name: 'Aftershave Tonic', price: 51.99, cat: 'grooming', art: 'tonic' },
  { id: 'oil', name: 'Beard Oil – Cedarwood Blend', price: 34.99, cat: 'grooming', art: 'oil' },
  { id: 'gorilla', name: 'Slick Gorilla Curl Cream 100 ml', price: 19.99, cat: 'haircare', img: 'slick-gorilla' },
  { id: 'kit', name: 'Shaving Brush And Metal Bowl Kit', price: 14.99, cat: 'grooming', art: 'brush' },
  { id: 'dust', name: 'Agiva Styling Hair Powder Wax Strong Black 02 20g', price: 19.99, cat: 'haircare', img: 'agiva-dust' },
  { id: 'pomade', name: 'Immortal NYC Tobacco Perfumed Matte Pomade 100ML', price: 19.99, cat: 'haircare', img: 'immortal-tobacco' },
];
