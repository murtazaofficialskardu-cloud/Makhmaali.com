export type CategoryId =
  | 'all'
  | 'organic-wellness'
  | 'winter-collection'
  | 'makeup-beauty'
  | 'kitchen-home';

export type SortOption = 'featured' | 'price-asc' | 'discount-desc';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  badgeText?: string;
  verifiedLabel?: string;
  certificationNote?: string;
  shortDescription: string;
  highlights: string[];
  benefits?: string[];
  usageGuideTitle?: string;
  usageGuideText?: string;
  packageIncludes?: string[];
  specifications?: { label: string; value: string }[];
  disclaimer?: string;
  images: string[];
  variants: ProductVariant[];
}

export interface CategorySummary {
  id: Exclude<CategoryId, 'all'>;
  name: string;
  subtitle: string;
  image: string;
  status: 'active' | 'coming-soon';
  itemCountLabel: string;
}

export interface ComingSoonProduct {
  id: string;
  name: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  description: string;
  image: string;
  expectedNote: string;
}

export interface CartItem {
  key: string;
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  unitPrice: number;
  compareAtPrice?: number;
  image: string;
  quantity: number;
}

export interface CodOrderForm {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
}

export interface ConfirmedOrder {
  orderNumber: string;
  createdAt: string;
  customer: CodOrderForm;
  items: CartItem[];
  subtotalPkr: number;
  savingsPkr: number;
  deliveryNote: string;
}

export type PolicyDocId = 'shipping' | 'returns' | 'privacy' | 'terms' | 'faqs' | 'contact';
