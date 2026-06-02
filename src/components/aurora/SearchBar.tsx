import { Search, X } from "lucide-react";
import { useState, useMemo } from "react";
import { products } from "@/lib/products";

export function SearchBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return products.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.tagline.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);
  }, [query]);

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsOpen(true)}
          className="w-full rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm text-white placeholder-neutral-600 transition-all duration-300 focus:bg-white/10 focus:border-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {isOpen && (query || results.length > 0) && (
        <>
          <button
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
            aria-hidden
          />
          <div className="absolute right-0 left-0 top-full z-50 mt-2 max-h-96 overflow-y-auto rounded-2xl border border-white/10 bg-gradient-to-b from-neutral-900 to-black shadow-xl">
            {results.length > 0 ? (
              <ul className="divide-y divide-white/10">
                {results.map((product) => (
                  <li key={product.id}>
                    <a
                      href={`#shop`}
                      onClick={() => setIsOpen(false)}
                      className="flex gap-4 px-4 py-3 transition-colors hover:bg-white/5"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-12 w-10 rounded object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-white text-sm">{product.name}</h4>
                        <p className="text-xs text-neutral-400">{product.tagline}</p>
                        <p className="mt-1 text-xs font-bold text-amber-300">${product.price}</p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-4 py-6 text-center text-sm text-neutral-400">
                No products found
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
