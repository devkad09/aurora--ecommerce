import hero from "@/assets/hero.jpg";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-black via-neutral-950 to-neutral-900">
      <div className="aurora-grain absolute inset-0 -z-10" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-16 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:pb-28 lg:pt-24">
        <div className="reveal flex flex-col justify-end lg:col-span-6">
          <span className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs uppercase tracking-[0.18em] font-semibold text-amber-300">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            Autumn collection · 26
          </span>
          <h1 className="font-display text-5xl leading-[1.02] tracking-tight text-balance text-white sm:text-6xl lg:text-7xl font-black">
            Quiet objects, <em className="italic bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 bg-clip-text text-transparent">made&nbsp;to&nbsp;last</em>.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-neutral-300 font-light">
            A considered catalogue of homeware, apparel and tools — sourced from small ateliers and shipped carbon-neutral.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#shop"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-8 py-3 text-sm font-bold text-black transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/40 hover:-translate-y-1"
            >
              Shop the collection
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#editorial"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-600 bg-white/5 px-8 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10 hover:border-amber-400/50"
            >
              Read the journal
            </a>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {[
              ["120+", "Ateliers"],
              ["24h", "Express ship"],
              ["100%", "Lifetime repair"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-4xl font-black bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">{n}</dt>
                <dd className="mt-1 text-xs uppercase tracking-wider text-neutral-400 font-semibold">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="reveal lg:col-span-6">
          <div className="relative aspect-[5/6] overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-800 to-black shadow-2xl shadow-black/50 ring-1 ring-white/10">
            <img
              src={hero}
              alt="A still life of curated objects in warm golden light"
              width={1920}
              height={1200}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between rounded-2xl bg-black/80 px-5 py-4 backdrop-blur-md border border-white/20">
              <div>
                <div className="text-xs uppercase tracking-wider font-bold text-amber-300">Featured</div>
                <div className="mt-0.5 font-display text-xl font-bold text-white">The Quiet Edit</div>
              </div>
              <a href="#shop" className="text-sm font-bold text-amber-300 underline-offset-4 hover:text-amber-200 transition-colors duration-300">
                Discover →
              </a>
            </div>
          </div>
        </div>
      </div>
      <Marquee />
    </section>
  );
}

function Marquee() {
  const items = ["Free shipping over $150", "Carbon-neutral delivery", "Lifetime repair guarantee", "Sourced from independent ateliers", "30-day considered returns"];
  const all = [...items, ...items];
  return (
    <div className="border-y border-white/10 bg-gradient-to-r from-black via-neutral-900 to-black py-4">
      <div className="flex overflow-hidden">
        <div className="marquee-track flex shrink-0 gap-12 whitespace-nowrap pr-12 text-xs uppercase tracking-[0.22em] font-semibold text-neutral-400">
          {all.map((t, i) => (
            <span key={i} className="flex items-center gap-12">
              {t}
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
