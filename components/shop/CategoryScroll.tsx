import { Category } from "@/lib/types";

interface CategoryScrollProps {
  categories: Category[];
  activeSlug?: string;
}

export default function CategoryScroll({ categories, activeSlug = "popular" }: CategoryScrollProps) {
  return (
    <div className="category-scroll">
      {categories.map((cat) => (
        <div key={cat.id} className={`category-item${cat.slug === activeSlug ? " active" : ""}`}>
          <div className="cat-icon">
            {/* Icon shape kept generic here; swap per-category icon later */}
            <svg viewBox="0 0 24 24">
              <path d="M20 8c-3-3-8-3-11 0-3 3-4 8-3 11 3 1 8 0 11-3 3-3 4-8 3-8Z" />
            </svg>
          </div>
          <span>{cat.name}</span>
        </div>
      ))}
    </div>
  );
}
