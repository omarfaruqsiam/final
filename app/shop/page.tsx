import TopNav from "@/components/nav/TopNav";
import CategoryScroll from "@/components/shop/CategoryScroll";
import ProductRow from "@/components/shop/ProductRow";
import { getCategories, getAllProducts } from "@/lib/data/products";

export default async function ShopPage() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getAllProducts()
  ]);

  return (
    <section className="shop-page" id="shopPage">
      <TopNav />
      <h2 className="shop-page-head">Shop Hadiya</h2>
      <p className="shop-page-sub">All products, in one place.</p>
      <CategoryScroll categories={categories} />
      <ProductRow title="All Products" products={products} />
    </section>
  );
}
