import { createFileRoute } from "@tanstack/react-router";
import { CheckoutPage } from "@/components/aurora/CheckoutPage";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Aurora" },
      { name: "description", content: "Complete your purchase at Aurora." },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  return <CheckoutPage />;
}
