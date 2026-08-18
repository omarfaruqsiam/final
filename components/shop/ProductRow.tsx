import { Product } from "@/lib/types";
import ProductCard from "./ProductCard";

interface ProductRowProps {
  title: string;
  products: Product[];
}

export default function ProductRow({ title, products }: ProductRowProps) {
  return (
    <div className="shop-section">
      <div className="section-head">
        <h3>{title}</h3>
      </div>
      <div className="product-scroll">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
