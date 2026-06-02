import { X } from "lucide-react";
import { ProductRating } from "./ProductRating";
import type { Product } from "@/lib/products";

export function ComparisonView({ products, onClose }: { products: Product[]; onClose: () => void }) {
  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-8 text-center">
        <p className="text-neutral-400">No products to compare yet</p>
      </div>
    );
  }

  return (
    <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black overflow-hidden">
      <button
        onClick={onClose}
        className="absolute right-4 top-4 z-10 text-neutral-400 hover:text-white transition-colors"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="px-6 py-4 text-left text-sm font-bold text-white">Feature</th>
              {products.map((p) => (
                <th key={p.id} className="px-6 py-4 text-left">
                  <div>
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-16 w-12 rounded object-cover mb-3"
                    />
                    <p className="font-bold text-white text-sm">{p.name}</p>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/10">
              <td className="px-6 py-4 text-sm font-semibold text-white">Price</td>
              {products.map((p) => (
                <td key={p.id} className="px-6 py-4 text-amber-300 font-bold">
                  ${p.price}
                </td>
              ))}
            </tr>
            <tr className="border-b border-white/10">
              <td className="px-6 py-4 text-sm font-semibold text-white">Category</td>
              {products.map((p) => (
                <td key={p.id} className="px-6 py-4 text-neutral-400 text-sm">
                  {p.category}
                </td>
              ))}
            </tr>
            <tr className="border-b border-white/10">
              <td className="px-6 py-4 text-sm font-semibold text-white">Material</td>
              {products.map((p) => (
                <td key={p.id} className="px-6 py-4 text-neutral-400 text-sm">
                  {p.material}
                </td>
              ))}
            </tr>
            <tr className="border-b border-white/10">
              <td className="px-6 py-4 text-sm font-semibold text-white">Rating</td>
              {products.map((p) => (
                <td key={p.id} className="px-6 py-4">
                  <ProductRating rating={p.rating} count={p.reviewCount} />
                </td>
              ))}
            </tr>
            <tr className="border-b border-white/10">
              <td className="px-6 py-4 text-sm font-semibold text-white">Colors</td>
              {products.map((p) => (
                <td key={p.id} className="px-6 py-4 text-neutral-400 text-sm">
                  {p.colors?.join(", ") || "N/A"}
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-6 py-4 text-sm font-semibold text-white">In Stock</td>
              {products.map((p) => (
                <td key={p.id} className="px-6 py-4">
                  <span className={`text-sm font-bold ${p.inStock ? "text-emerald-400" : "text-red-400"}`}>
                    {p.inStock ? "✓ In stock" : "Out of stock"}
                  </span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
