export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gradient-to-b from-black via-neutral-950 to-black">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="font-display text-3xl font-bold text-white">Aurora<span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 bg-clip-text text-transparent">.</span></div>
            <p className="mt-4 max-w-sm text-sm text-neutral-400">
              A quietly considered store. Receive the weekly dispatch — one object, one story.
            </p>
            <form className="mt-6 flex max-w-sm gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="you@studio.com"
                className="flex-1 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-amber-500/40 transition-all duration-300"
              />
              <button className="rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-2.5 text-sm font-bold text-black hover:shadow-lg hover:shadow-amber-500/40 transition-all duration-300">
                Subscribe
              </button>
            </form>
          </div>
          <div className="grid grid-cols-3 gap-8 lg:col-span-7">
            <Col title="Shop" links={["New", "Objects", "Apparel", "Living"]} />
            <Col title="Studio" links={["About", "Ateliers", "Journal", "Stockists"]} />
            <Col title="Care" links={["Shipping", "Returns", "Repairs", "Contact"]} />
          </div>
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Aurora Goods Co. — Made with care.</span>
          <span>Shipping worldwide · Carbon-neutral by default</span>
        </div>
      </div>
    </footer>
  );
}

function Col({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="mb-4 text-xs uppercase tracking-[0.2em] font-bold text-amber-300">{title}</div>
      <ul className="space-y-2.5 text-sm text-neutral-400">
        {links.map((l) => (
          <li key={l}><a href="#shop" className="transition-colors duration-300 hover:text-amber-300">{l}</a></li>
        ))}
      </ul>
    </div>
  );
}
