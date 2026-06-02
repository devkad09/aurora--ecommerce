import { products } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export function ProductRecommendations() {
  const recommended = products
    .filter((p) => p.rating && p.rating >= 4.7)
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
      <div className="mb-12">
        <div className="text-xs uppercase tracking-[0.22em] font-bold text-amber-300">Customer Favorites</div>
        <h2 className="mt-3 font-display text-5xl font-black text-white sm:text-6xl">
          Highly Rated Picks
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-neutral-300 font-light">
          Our most loved products, recommended by customers who've experienced their quality firsthand.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
        {recommended.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
