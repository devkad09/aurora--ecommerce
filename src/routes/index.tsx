import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/aurora/Header";
import { Hero } from "@/components/aurora/Hero";
import { Shop } from "@/components/aurora/Shop";
import { Editorial } from "@/components/aurora/Editorial";
import { Footer } from "@/components/aurora/Footer";
import { CartDrawer } from "@/components/aurora/CartDrawer";
import { PromoBanner } from "@/components/aurora/PromoBanner";
import { ProductRecommendations } from "@/components/aurora/ProductRecommendations";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aurora — Quiet objects, made to last" },
      { name: "description", content: "A considered catalogue of premium homeware, apparel and tools — sourced from independent ateliers." },
      { property: "og:title", content: "Aurora — Quiet objects, made to last" },
      { property: "og:description", content: "A premium storefront for considered design. Faceted search, fast filtering, sliding cart." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-black">
      <PromoBanner />
      <Header />
      <main>
        <Hero />
        <Shop />
        <ProductRecommendations />
        <Editorial />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
