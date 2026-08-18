"use client";

import Link from "next/link";
import { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
}

// Pure presentational component: every piece of text/price comes from the
// `product` prop, which today is placeholder data (lib/data/products.ts)
// and later will come straight from Supabase. Nothing here is hardcoded.
export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.slug}`} className="product-card">
      <div className="product-media">
        {product.discountPercent && (
          <span className="discount-badge">{product.discountPercent}% OFF</span>
        )}
        {/* Placeholder art until real product photos are uploaded to storage */}
        <svg viewBox="0 0 100 100">
          <rect x="28" y="28" width="44" height="44" rx="10" fill="#F3EDE0" stroke="#C9A227" strokeWidth={2} />
        </svg>
      </div>
      <div className="product-actions">
        <button aria-label="Compare" onClick={(e) => e.preventDefault()}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M8 3v18M16 3v18M4 8h4M16 8h4M4 16h4M16 16h4" />
          </svg>
        </button>
        <button aria-label="Add to cart" onClick={(e) => e.preventDefault()}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        </button>
      </div>
      <div className="product-info">
        <p className="product-title">{product.title}</p>
        <span className="product-price">
          ৳{product.price}
          {product.compareAtPrice && <span className="was">৳{product.compareAtPrice}</span>}
        </span>
      </div>
    </Link>
  );
}
