import { useState } from "react";
import { ArrowRight, CheckCircle, Loader } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useOrders } from "@/lib/order-context";
import type { Order } from "@/lib/order-context";

export function CheckoutForm({ onSuccess }: { onSuccess: (orderId: string) => void }) {
  const { items, subtotal } = useCart();
  const { placeOrder } = useOrders();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 12;
  const total = subtotal + shipping;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate payment processing (1-2 seconds)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Create order
    const orderId = `ORD-${Date.now()}`;
    const order: Order = {
      id: orderId,
      date: new Date().toISOString(),
      items,
      subtotal,
      shipping,
      total,
      status: "processing",
      customer: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      },
      shipping_address: {
        street: formData.street,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
        country: formData.country,
      },
    };

    placeOrder(order);
    setLoading(false);
    onSuccess(orderId);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Shipping Information */}
      <section>
        <h3 className="font-display text-xl font-bold text-white mb-6">Shipping Address</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="col-span-2 rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-neutral-600 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all duration-300"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-neutral-600 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all duration-300"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-neutral-600 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all duration-300"
            />
            <input
              type="text"
              name="street"
              placeholder="Street Address"
              value={formData.street}
              onChange={handleChange}
              required
              className="col-span-2 rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-neutral-600 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all duration-300"
            />
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              required
              className="rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-neutral-600 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all duration-300"
            />
            <input
              type="text"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleChange}
              required
              className="rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-neutral-600 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all duration-300"
            />
            <input
              type="text"
              name="zip"
              placeholder="ZIP Code"
              value={formData.zip}
              onChange={handleChange}
              required
              className="rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-neutral-600 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all duration-300"
            />
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all duration-300"
            >
              <option value="United States">United States</option>
              <option value="Canada">Canada</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Australia">Australia</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      </section>

      {/* Payment Information */}
      <section>
        <h3 className="font-display text-xl font-bold text-white mb-6">Payment Method</h3>
        <div className="space-y-4">
          <input
            type="text"
            name="cardNumber"
            placeholder="Card Number (4111 1111 1111 1111)"
            value={formData.cardNumber}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-neutral-600 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all duration-300 font-mono"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="expiry"
              placeholder="MM/YY"
              value={formData.expiry}
              onChange={handleChange}
              required
              className="rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-neutral-600 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all duration-300"
            />
            <input
              type="text"
              name="cvc"
              placeholder="CVC"
              value={formData.cvc}
              onChange={handleChange}
              required
              maxLength={3}
              className="rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-neutral-600 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all duration-300 font-mono"
            />
          </div>
          <p className="text-xs text-neutral-500">
            🔒 Use test card <span className="font-mono font-bold text-amber-300">4111 1111 1111 1111</span> for demo
          </p>
        </div>
      </section>

      {/* Order Summary */}
      <section className="border-t border-white/10 pt-6">
        <h3 className="font-display text-xl font-bold text-white mb-4">Order Summary</h3>
        <div className="space-y-3">
          <div className="flex justify-between text-sm text-neutral-400">
            <span>Subtotal</span>
            <span className="text-white font-semibold">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-neutral-400">
            <span>Shipping</span>
            <span className={`font-semibold ${shipping === 0 ? "text-emerald-400" : "text-white"}`}>
              {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
            </span>
          </div>
          <div className="flex justify-between text-lg font-bold text-white border-t border-white/10 pt-3">
            <span>Total</span>
            <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>
      </section>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-4 text-lg font-bold text-black transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/40 disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader className="h-5 w-5 animate-spin" />
            Processing Payment...
          </>
        ) : (
          <>
            Complete Purchase
            <ArrowRight className="h-5 w-5" />
          </>
        )}
      </button>

      <p className="text-center text-xs text-neutral-500">
        Your payment information is secure and encrypted.
      </p>
    </form>
  );
}
