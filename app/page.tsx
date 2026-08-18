import HeroSlider from "@/components/hero/HeroSlider";
import TopNav from "@/components/nav/TopNav";
import CategoryScroll from "@/components/shop/CategoryScroll";
import ProductRow from "@/components/shop/ProductRow";
import { getCategories, getBestSellers, getSuperFoodProducts } from "@/lib/data/products";

export default async function HomePage() {
  const [categories, bestSellers, superFood] = await Promise.all([
    getCategories(),
    getBestSellers(),
    getSuperFoodProducts()
  ]);

  return (
    <>
      <TopNav />
      <HeroSlider />

      <section className="shop-page" id="shopPage">
        <h2 className="shop-page-head">Shop Hadiya</h2>
        <p className="shop-page-sub">
          Small-batch, naturally made — browse our best loved jars and bottles.
        </p>

        <CategoryScroll categories={categories} />
        <ProductRow title="Our Best Sellers" products={bestSellers} />
        <ProductRow title="Super Food" products={superFood} />
      </section>
    </>
  );
}
