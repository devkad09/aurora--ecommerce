import { Plus, Heart, Scale } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { useUser } from "@/lib/user-context";
import { ProductRating } from "./ProductRating";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const { wishlist, compareList, toggleWishlist, toggleCompare } = useUser();
  const isWishlisted = wishlist.has(product.id);
  const isCompared = compareList.has(product.id);

  return (
    <article className="group reveal">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-neutral-800 to-black ring-1 ring-white/5 group-hover:ring-amber-500/50 transition-all duration-300">
        <img
          src={product.image}
          alt={product.name}
          width={800}
          height={1000}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        
        {product.isNew && (
          <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-black font-bold backdrop-blur-sm">
            New
          </span>
        )}
        
        {product.discount && (
          <span className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-red-500 to-orange-500 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-white font-bold">
            -{product.discount}%
          </span>
        )}

        <div className="absolute inset-0 flex flex-col items-end justify-between p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex flex-col gap-2">
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`rounded-full p-2.5 transition-all duration-300 ${
                isWishlisted
                  ? "bg-red-500 text-white shadow-lg shadow-red-500/40"
                  : "bg-white/10 text-white hover:bg-red-500/20 hover:text-red-400"
              }`}
              aria-label="Add to wishlist"
            >
              <Heart className="h-4 w-4" fill={isWishlisted ? "currentColor" : "none"} />
            </button>
            <button
              onClick={() => toggleCompare(product.id)}
              className={`rounded-full p-2.5 transition-all duration-300 ${
                isCompared
                  ? "bg-blue-500 text-white shadow-lg shadow-blue-500/40"
                  : "bg-white/10 text-white hover:bg-blue-500/20 hover:text-blue-400"
              }`}
              aria-label="Add to compare"
            >
              <Scale className="h-4 w-4" />
            </button>
          </div>
        </div>

        <button
          onClick={() => add(product)}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-4 right-4 inline-flex translate-y-4 items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-3 text-xs font-bold text-black opacity-0 shadow-xl shadow-amber-500/40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 hover:shadow-2xl hover:shadow-amber-500/60"
        >
          <Plus className="h-4 w-4" />
          Add
        </button>
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-lg font-bold text-white group-hover:text-amber-300 transition-colors duration-300">{product.name}</h3>
          <p className="mt-1 truncate text-sm text-neutral-400 group-hover:text-neutral-300 transition-colors duration-300">{product.tagline}</p>
          {product.rating && (
            <div className="mt-2">
              <ProductRating rating={product.rating} count={product.reviewCount} />
            </div>
          )}
        </div>
        <div className="shrink-0 text-right">
          <div className="flex items-baseline gap-2 justify-end">
            {product.originalPrice && (
              <span className="text-sm text-neutral-500 line-through">${product.originalPrice}</span>
            )}
            <div className="text-lg font-bold text-amber-300">
              ${product.price}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
