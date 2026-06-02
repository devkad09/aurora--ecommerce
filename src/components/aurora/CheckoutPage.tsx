import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { CheckoutForm } from "@/components/aurora/CheckoutForm";
import { OrderConfirmation } from "@/components/aurora/OrderConfirmation";
import { useOrders } from "@/lib/order-context";

export function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { getOrder } = useOrders();
  const [orderId, setOrderId] = useState<string | null>(null);

  if (orderId) {
    const order = getOrder(orderId);
    if (!order) return null;

    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-neutral-950 to-black pt-24 pb-12 px-6 lg:px-10">
        <div className="mx-auto max-w-2xl">
          <OrderConfirmation order={order} />
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-neutral-950 to-black pt-24 pb-12 px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-display text-4xl font-black text-white mb-4">Your cart is empty</h1>
          <p className="text-lg text-neutral-300 mb-8">Add some products before checking out</p>
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-8 py-4 text-lg font-bold text-black transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/40"
          >
            <ArrowLeft className="h-5 w-5" />
            Return to Shop
          </a>
        </div>
      </div>
    );
  }

  const handleCheckoutSuccess = (newOrderId: string) => {
    clearCart();
    setOrderId(newOrderId);
  };

  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 12;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-neutral-950 to-black pt-24 pb-12 px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-amber-300 hover:text-amber-200 transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Store
          </a>
          <h1 className="font-display text-5xl font-black text-white sm:text-6xl">Checkout</h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-8">
              <CheckoutForm onSuccess={handleCheckoutSuccess} />
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-6">
              <h2 className="font-display text-lg font-bold text-white mb-6">Order Summary</h2>

              {/* Items */}
              <div className="divide-y divide-white/10 mb-6">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex gap-3 mb-2">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-12 w-10 rounded object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white truncate">{product.name}</p>
                        <p className="text-xs text-neutral-400">Qty: {quantity}</p>
                      </div>
                    </div>
                    <p className="text-sm font-bold text-amber-300 text-right">
                      ${(product.price * quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 border-t border-white/10 pt-6">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-400">Subtotal</span>
                  <span className="text-white font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-400">Shipping</span>
                  <span className={shipping === 0 ? "text-emerald-400 font-semibold" : "text-white font-semibold"}>
                    {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {subtotal > 0 && subtotal < 150 && shipping > 0 && (
                  <p className="text-xs text-neutral-500 pt-2">
                    Add ${(150 - subtotal).toFixed(2)} more for free shipping
                  </p>
                )}
                <div className="flex justify-between text-lg font-black pt-3 border-t border-white/10">
                  <span className="text-white">Total</span>
                  <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
