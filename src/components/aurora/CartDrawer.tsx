import { X, Minus, Plus, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useEffect } from "react";

export function CartDrawer() {
  const { isOpen, close, items, subtotal, setQty, remove } = useCart();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 12;
  const total = subtotal + shipping;

  return (
    <div className="fixed inset-0 z-50">
      <button
        aria-label="Close cart"
        onClick={close}
        className="absolute inset-0 animate-fade-in bg-black/60 backdrop-blur-md"
      />
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slide-in-right flex-col bg-gradient-to-b from-neutral-950 to-black shadow-2xl shadow-black"
      >
        <header className="flex items-center justify-between border-b border-white/10 px-6 py-6">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] font-bold text-amber-300">Your bag</div>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              {items.length === 0 ? "Empty" : `${items.length} item${items.length > 1 ? "s" : ""}`}
            </h2>
          </div>
          <button
            onClick={close}
            aria-label="Close"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-neutral-300 transition-all duration-300 hover:bg-amber-500/20 hover:text-amber-400"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="font-display text-3xl font-bold text-white">A blank canvas.</div>
            <p className="mt-3 max-w-xs text-sm text-neutral-400">
              Add a few considered pieces and they'll appear here.
            </p>
            <button
              onClick={close}
              className="mt-8 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-bold text-black hover:shadow-lg hover:shadow-amber-500/40 transition-all duration-300"
            >
              Browse the catalogue
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-white/10 overflow-y-auto px-6">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-5">
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-neutral-800 to-black ring-1 ring-white/5">
                    <img src={product.image} alt={product.name} width={160} height={200} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="truncate font-display text-base font-bold text-white">{product.name}</div>
                        <div className="mt-1 truncate text-xs text-neutral-400">{product.material} · {product.color}</div>
                      </div>
                      <div className="shrink-0 text-sm font-bold tabular-nums text-amber-300">${product.price * quantity}</div>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-4">
                      <div className="inline-flex items-center rounded-full border border-white/20 bg-white/5">
                        <button
                          aria-label="Decrease quantity"
                          onClick={() => setQty(product.id, quantity - 1)}
                          className="grid h-8 w-8 place-items-center rounded-full text-neutral-400 hover:text-amber-400 transition-colors duration-300"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold text-white tabular-nums">{quantity}</span>
                        <button
                          aria-label="Increase quantity"
                          onClick={() => setQty(product.id, quantity + 1)}
                          className="grid h-8 w-8 place-items-center rounded-full text-neutral-400 hover:text-amber-400 transition-colors duration-300"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => remove(product.id)}
                        className="text-xs uppercase tracking-wider text-neutral-500 font-semibold transition-colors duration-300 hover:text-amber-400"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-white/10 bg-gradient-to-b from-black to-neutral-950 px-6 py-6">
              <dl className="space-y-3 text-sm font-semibold">
                <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
                <Row label="Shipping" value={shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`} />
                <Row label="Total" value={`$${total.toFixed(2)}`} strong />
              </dl>
              {subtotal > 0 && subtotal < 150 && (
                <p className="mt-3 text-xs text-neutral-400">
                  Add <span className="text-amber-300 font-semibold">${(150 - subtotal).toFixed(2)}</span> more for complimentary shipping.
                </p>
              )}
              <a href="/checkout" onClick={close} className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-bold text-black transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/40 hover:-translate-y-1">
                Checkout
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between ${strong ? "border-t border-white/10 pt-3 text-base font-bold text-transparent bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text" : "text-neutral-400"}`}>
      <dt>{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}
