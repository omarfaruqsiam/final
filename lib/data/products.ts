import { Product, Category } from "@/lib/types";

/**
 * TEMPORARY PLACEHOLDER DATA
 * -----------------------------------------------------------------------
 * This file exists ONLY so the UI has something to render before Supabase
 * is connected. It is intentionally isolated here in lib/data/ so that in
 * Step 3 we can replace every function body below with a real Supabase
 * query WITHOUT touching any component. Components never import this
 * array directly — they only call the functions (getProducts, etc).
 * -----------------------------------------------------------------------
 */

const PLACEHOLDER_CATEGORIES: Category[] = [
  { id: "1", name: "Popular", slug: "popular", icon: "leaf" },
  { id: "2", name: "Mango", slug: "mango", icon: "mango" },
  { id: "3", name: "Nuts", slug: "nuts", icon: "nuts" },
  { id: "4", name: "Oil", slug: "oil", icon: "oil" },
  { id: "5", name: "Ghee", slug: "ghee", icon: "ghee" },
  { id: "6", name: "Honey", slug: "honey", icon: "honey" },
  { id: "7", name: "Herbs", slug: "herbs", icon: "herbs" },
  { id: "8", name: "Super Food", slug: "super-food", icon: "superfood" },
  { id: "9", name: "Wellness", slug: "wellness", icon: "wellness" }
];

const PLACEHOLDER_PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "classic-honey-combo",
    title: "Classic Honey Combo",
    categorySlug: "honey",
    price: 1400,
    compareAtPrice: 2000,
    discountPercent: 30,
    isActive: true,
    images: []
  },
  {
    id: "p2",
    slug: "spray-dried-beetroot-powder",
    title: "Spray Dried Beetroot Powder",
    categorySlug: "super-food",
    price: 1050,
    compareAtPrice: 1550,
    discountPercent: 32,
    isActive: true,
    images: []
  },
  {
    id: "p3",
    slug: "black-seed-garlic-honey",
    title: "Black Seed Garlic Honey",
    categorySlug: "honey",
    price: 850,
    compareAtPrice: 1050,
    discountPercent: 19,
    isActive: true,
    images: []
  },
  {
    id: "p4",
    slug: "black-garlic-single-clove",
    title: "Black Garlic Single Clove",
    categorySlug: "herbs",
    price: 1250,
    compareAtPrice: 1600,
    isActive: true,
    images: []
  },
  {
    id: "p5",
    slug: "raisins",
    title: "Raisins",
    categorySlug: "super-food",
    price: 780,
    compareAtPrice: 1050,
    isActive: true,
    images: []
  },
  {
    id: "p6",
    slug: "garlic-honey",
    title: "Garlic Honey",
    categorySlug: "super-food",
    price: 700,
    compareAtPrice: 850,
    isActive: true,
    images: []
  },
  {
    id: "p7",
    slug: "arabian-date-combo",
    title: "Arabian Date Combo",
    categorySlug: "super-food",
    price: 1150,
    compareAtPrice: 1450,
    isActive: true,
    images: []
  },
  {
    id: "p8",
    slug: "premium-nut-mix-jar",
    title: "Premium Nut Mix Jar",
    categorySlug: "super-food",
    price: 980,
    compareAtPrice: 1300,
    isActive: true,
    images: []
  }
];

// ---- Public data-access functions (call these from pages/components) ----

export async function getCategories(): Promise<Category[]> {
  return PLACEHOLDER_CATEGORIES;
}

export async function getBestSellers(): Promise<Product[]> {
  return PLACEHOLDER_PRODUCTS.slice(0, 4);
}

export async function getSuperFoodProducts(): Promise<Product[]> {
  return PLACEHOLDER_PRODUCTS.filter((p) => p.categorySlug === "super-food");
}

export async function getAllProducts(): Promise<Product[]> {
  return PLACEHOLDER_PRODUCTS;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return PLACEHOLDER_PRODUCTS.find((p) => p.slug === slug);
}
