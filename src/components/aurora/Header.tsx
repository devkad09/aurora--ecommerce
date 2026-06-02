import { ShoppingBag, Search } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { SearchBar } from "./SearchBar";

export function Header() {
  const { open, count } = useCart();
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-gradient-to-b from-black via-neutral-950 to-black/95 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
        <div className="flex items-center gap-10">
          <a href="/" className="group relative font-display text-3xl font-bold tracking-tighter text-white">
            Aurora<span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 bg-clip-text text-transparent">.</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#shop" className="text-neutral-300 transition-all duration-300 hover:text-amber-400">Shop</a>
            <a href="#shop" className="text-neutral-300 transition-all duration-300 hover:text-amber-400">New</a>
            <a href="#editorial" className="text-neutral-300 transition-all duration-300 hover:text-amber-400">Editorial</a>
            <a href="#shop" className="text-neutral-300 transition-all duration-300 hover:text-amber-400">Journal</a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <SearchBar />
          </div>
          <button
            aria-label="Search"
            className="grid h-11 w-11 place-items-center rounded-full bg-white/5 text-neutral-300 transition-all duration-300 hover:bg-amber-500/20 hover:text-amber-400 md:hidden"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            onClick={open}
            aria-label={`Open cart, ${count} items`}
            className="relative grid h-11 w-11 place-items-center rounded-full bg-white/5 text-neutral-300 transition-all duration-300 hover:bg-amber-500/20 hover:text-amber-400"
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-1.5 text-[11px] font-bold text-black">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
