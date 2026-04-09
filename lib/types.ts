export type ProductStatus = 'active' | 'draft' | 'archived';
export type Season = 'Spring/Summer' | 'Fall/Winter' | 'Resort' | 'Pre-Fall';
export type CollectionStatus = 'planning' | 'active' | 'archived';
export type Category = 'Women' | 'Men' | 'Accessories' | 'Footwear' | 'Kids';

export interface ProductVariant {
  size: string;
  color: string;
  stock: number;
  sku: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: Category;
  collectionId: string;
  price: number;
  cost: number;
  status: ProductStatus;
  colors: string[];
  sizes: string[];
  variants: ProductVariant[];
  imageUrl: string;
  description: string;
  tags: string[];
  createdAt: string;
  merchandiseOrder?: number;
}

export interface Collection {
  id: string;
  name: string;
  season: Season;
  year: number;
  status: CollectionStatus;
  description: string;
  heroImage: string;
  productIds: string[];
  launchDate: string;
  budget: number;
  revenue: number;
}

export interface InventoryAlert {
  productId: string;
  variantSku: string;
  currentStock: number;
  threshold: number;
}

export interface SalesData {
  month: string;
  revenue: number;
  units: number;
}
