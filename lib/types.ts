// Shared types used across the app.
// These mirror the future Supabase/Postgres tables (see README "Database plan").

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string; // svg path data or icon key
}

export interface ProductImage {
  id: string;
  productId: string;
  url: string;
  altText: string;
  sortOrder: number;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  categorySlug: string;
  price: number; // in BDT (taka), smallest currency unit avoided for simplicity
  compareAtPrice?: number; // "was" price, optional
  discountPercent?: number;
  images: ProductImage[];
  isActive: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface HeroSlide {
  id: string;
  flavor: string;
  bg: string;
  glow: string;
}
