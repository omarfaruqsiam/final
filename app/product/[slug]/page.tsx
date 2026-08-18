import { notFound } from "next/navigation";
import TopNav from "@/components/nav/TopNav";
import { getProductBySlug } from "@/lib/data/products";

interface ProductPageProps {
  params: { slug: string };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <section className="shop-page">
      <TopNav />
      <h2 className="shop-page-head">{product.title}</h2>
      <p className="shop-page-sub">
        ৳{product.price}
        {product.compareAtPrice && <span className="was"> ৳{product.compareAtPrice}</span>}
      </p>
      {/* Full detail layout (gallery, description, reviews) to be built out
          once real product content and images exist in Supabase. */}
    </section>
  );
}
