import sweater from "@/assets/product-sweater.jpg";
import lamp from "@/assets/product-lamp.jpg";

export function Editorial() {
  return (
    <section id="editorial" className="border-t border-white/10 bg-gradient-to-b from-neutral-950 to-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-12 lg:px-10 lg:py-28">
        <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
          <div className="text-xs uppercase tracking-[0.22em] font-bold text-amber-300">Editorial · 03</div>
          <h2 className="mt-4 font-display text-4xl text-balance text-white sm:text-5xl font-black">
            The case for fewer, <em className="italic bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 bg-clip-text text-transparent">better</em> things.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-300 font-light">
            We commission every piece from independent makers — and only when we believe it will outlast a decade of use. Here's how we choose.
          </p>
          <a href="#shop" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-amber-300 underline-offset-4 hover:text-amber-200 transition-colors duration-300">
            Read our standards →
          </a>
        </div>
        <div className="grid gap-5 lg:col-span-7 lg:grid-cols-2">
          <Card
            tag="Material"
            title="Mongolian cashmere"
            body="Sourced from a single co-op in the Khangai mountains, spun in Italy."
            image={sweater}
            tall
          />
          <Card
            tag="Atelier"
            title="Studio Solene, Lyon"
            body="Solid brass, hand-finished. Each lamp ships with a 25-year repair guarantee."
            image={lamp}
          />
        </div>
      </div>
    </section>
  );
}

function Card({ tag, title, body, image, tall }: { tag: string; title: string; body: string; image: string; tall?: boolean }) {
  return (
    <article className={`lift overflow-hidden rounded-2xl bg-gradient-to-br from-neutral-800 to-black ring-1 ring-white/5 ${tall ? "lg:row-span-2" : ""}`}>
      <div className={`overflow-hidden ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
        <img
          src={image}
          alt={title}
          width={800}
          height={1000}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
        />
      </div>
      <div className="p-6">
        <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-amber-300">{tag}</div>
        <h3 className="mt-2 font-display text-2xl font-bold text-white">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-400">{body}</p>
      </div>
    </article>
  );
}
