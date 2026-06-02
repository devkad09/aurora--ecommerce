import { useMemo, useState } from "react";
import { Check, SlidersHorizontal } from "lucide-react";
import { products, categories, materials, type Category, type Material } from "@/lib/products";
import { ProductCard } from "./ProductCard";

type Sort = "featured" | "low" | "high" | "new" | "rating";

export function Shop() {
  const [activeCats, setActiveCats] = useState<Set<Category>>(new Set());
  const [activeMats, setActiveMats] = useState<Set<Material>>(new Set());
  const [activeColors, setActiveColors] = useState<Set<string>>(new Set());
  const [maxPrice, setMaxPrice] = useState(800);
  const [sort, setSort] = useState<Sort>("featured");

  const availableColors = useMemo(() => {
    const colors = new Set<string>();
    products.forEach((p) => {
      if (p.colors) p.colors.forEach((c) => colors.add(c));
    });
    return Array.from(colors).sort();
  }, []);

  const filtered = useMemo(() => {
    const list = products.filter((p) => {
      if (activeCats.size && !activeCats.has(p.category)) return false;
      if (activeMats.size && !activeMats.has(p.material)) return false;
      if (activeColors.size && !(p.colors && p.colors.some((c) => activeColors.has(c)))) return false;
      if (p.price > maxPrice) return false;
      return true;
    });
    switch (sort) {
      case "low": return [...list].sort((a, b) => a.price - b.price);
      case "high": return [...list].sort((a, b) => b.price - a.price);
      case "new": return [...list].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
      case "rating": return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
      default: return list;
    }
  }, [activeCats, activeMats, activeColors, maxPrice, sort]);

  const toggle = <T,>(set: Set<T>, v: T, setter: (s: Set<T>) => void) => {
    const next = new Set(set);
    next.has(v) ? next.delete(v) : next.add(v);
    setter(next);
  };

  return (
    <section id="shop" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28 bg-gradient-to-b from-neutral-950 via-black to-neutral-950">
      <div className="mb-12 flex items-end justify-between gap-6">
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-amber-300 font-bold">The catalogue</div>
          <h2 className="mt-3 font-display text-5xl font-black text-white sm:text-6xl">All things considered</h2>
        </div>
        <div className="hidden text-sm text-neutral-400 sm:block font-semibold">
          {filtered.length} <span className="text-neutral-600">of {products.length}</span>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
        {/* Sidebar facets */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-bold text-amber-300">
            <SlidersHorizontal className="h-4 w-4" /> Filter
          </div>

          <FacetGroup title="Category">
            {categories.map((c) => (
              <FacetChip
                key={c}
                active={activeCats.has(c)}
                onClick={() => toggle(activeCats, c, setActiveCats)}
              >
                {c}
              </FacetChip>
            ))}
          </FacetGroup>

          <FacetGroup title="Material">
            {materials.map((m) => (
              <FacetChip
                key={m}
                active={activeMats.has(m)}
                onClick={() => toggle(activeMats, m, setActiveMats)}
              >
                {m}
              </FacetChip>
            ))}
          </FacetGroup>

          <FacetGroup title="Color">
            {availableColors.map((c) => (
              <FacetChip
                key={c}
                active={activeColors.has(c)}
                onClick={() => toggle(activeColors, c, setActiveColors)}
              >
                {c}
              </FacetChip>
            ))}
          </FacetGroup>

          <FacetGroup title="Max price">
            <div className="w-full">
              <input
                type="range"
                min={40}
                max={800}
                step={20}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="aurora-range w-full accent-amber-400"
              />
              <div className="mt-3 flex justify-between text-xs font-semibold text-neutral-400">
                <span>$40</span>
                <span className="text-amber-300 tabular-nums">${maxPrice}</span>
              </div>
            </div>
          </FacetGroup>

          {(activeCats.size > 0 || activeMats.size > 0 || activeColors.size > 0 || maxPrice < 800) && (
            <button
              onClick={() => { setActiveCats(new Set()); setActiveMats(new Set()); setActiveColors(new Set()); setMaxPrice(800); }}
              className="mt-3 text-xs uppercase tracking-wider font-bold text-amber-300 hover:text-amber-200 transition-colors duration-300"
            >
              Clear all
            </button>
          )}
        </aside>

        {/* Grid */}
        <div>
          <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
            <div className="text-sm text-neutral-400 sm:hidden">{filtered.length} items</div>
            <div className="ml-auto flex items-center gap-3 text-sm">
              <label htmlFor="sort" className="text-neutral-400 font-semibold">Sort</label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/40 transition-all duration-300"
              >
                <option value="featured">Featured</option>
                <option value="new">Newest</option>
                <option value="rating">Highest Rated</option>
                <option value="low">Price · Low to high</option>
                <option value="high">Price · High to low</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="grid place-items-center rounded-2xl border border-dashed border-white/10 py-24 text-center">
              <p className="font-display text-2xl font-bold text-white">Nothing matches — yet.</p>
              <p className="mt-2 text-sm text-neutral-400">Loosen a filter to see more pieces.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function FacetGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8 border-b border-white/10 pb-6 last:border-b-0 last:pb-0">
      <div className="mb-4 text-xs font-bold uppercase text-amber-300">{title}</div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function FacetChip({
  active, onClick, children,
}: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs transition-all duration-300 font-bold ${
        active
          ? "border-amber-500/50 bg-gradient-to-r from-amber-400 to-orange-500 text-black shadow-lg shadow-amber-500/40"
          : "border-white/10 bg-white/5 text-neutral-300 hover:border-amber-400/50 hover:text-amber-300 hover:bg-white/10"
      }`}
    >
      {active && <Check className="h-3.5 w-3.5" />}
      {children}
    </button>
  );
}
