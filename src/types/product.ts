export type ProductMaterial = 'Gold' | 'Rose Gold' | 'White Gold' | 'Platinum' | 'Diamond';

export interface Product {
  id: string;
  name: string;
  material: ProductMaterial;
  price: number;
  image: string;
  imageAlt: string;
  category: string;
  sku: string;
  description: string;
  sizes?: string[];
}