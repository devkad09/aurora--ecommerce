import { CheckCircle, Download } from "lucide-react";
import type { Order } from "@/lib/order-context";

export function OrderConfirmation({ order }: { order: Order }) {
  return (
    <div className="space-y-8">
      {/* Success Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 mb-6">
          <CheckCircle className="h-8 w-8 text-black" />
        </div>
        <h1 className="font-display text-4xl font-black text-white mb-2">Order Confirmed!</h1>
        <p className="text-lg text-neutral-300">Thank you for your purchase</p>
      </div>

      {/* Order Number */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-6">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-xs uppercase tracking-wider font-bold text-amber-300">Order Number</p>
            <p className="mt-1 font-display text-2xl font-bold text-white font-mono">{order.id}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider font-bold text-amber-300">Order Date</p>
            <p className="mt-1 font-display text-2xl font-bold text-white">
              {new Date(order.date).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      {/* Items */}
      <section>
        <h2 className="font-display text-xl font-bold text-white mb-4">Order Items</h2>
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black overflow-hidden">
          <div className="divide-y divide-white/10">
            {order.items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-4 p-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-20 w-16 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-white">{product.name}</h3>
                  <p className="text-sm text-neutral-400 mt-1">Qty: {quantity}</p>
                  <p className="text-sm font-bold text-amber-300 mt-2">${(product.price * quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shipping Address */}
      <section>
        <h2 className="font-display text-xl font-bold text-white mb-4">Shipping Address</h2>
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-6">
          <p className="font-bold text-white">{order.customer.name}</p>
          <p className="text-neutral-400 mt-2">
            {order.shipping_address.street}<br />
            {order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.zip}<br />
            {order.shipping_address.country}
          </p>
          <p className="text-neutral-400 mt-3">Email: {order.customer.email}</p>
          <p className="text-neutral-400">Phone: {order.customer.phone}</p>
        </div>
      </section>

      {/* Order Total */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-6">
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-neutral-400">Subtotal</span>
            <span className="text-white font-semibold">${order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-400">Shipping</span>
            <span className={order.shipping === 0 ? "text-emerald-400 font-semibold" : "text-white font-semibold"}>
              {order.shipping === 0 ? "FREE" : `$${order.shipping.toFixed(2)}`}
            </span>
          </div>
          <div className="flex justify-between text-xl font-black pt-3 border-t border-white/10">
            <span className="text-white">Total</span>
            <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
              ${order.total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <section className="rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-6">
        <h3 className="font-display text-lg font-bold text-white mb-4">What's Next?</h3>
        <ul className="space-y-3 text-sm text-neutral-300">
          <li className="flex gap-3">
            <span className="font-bold text-amber-300">1.</span>
            <span>Confirmation email sent to <span className="font-bold text-white">{order.customer.email}</span></span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-amber-300">2.</span>
            <span>Your order is now processing</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-amber-300">3.</span>
            <span>You'll receive a shipping notification within 24 hours</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-amber-300">4.</span>
            <span>Enjoy your new Aurora pieces!</span>
          </li>
        </ul>
      </section>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-white/10 flex items-center justify-center gap-2">
          <Download className="h-4 w-4" />
          Download Invoice
        </button>
        <a
          href="/"
          className="rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-bold text-black transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/40 flex items-center justify-center"
        >
          Continue Shopping
        </a>
      </div>
    </div>
  );
}
