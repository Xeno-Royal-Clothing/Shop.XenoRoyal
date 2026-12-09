import type { Metadata } from "next";
import Link from "next/link";
import CheckoutForm from "@/components/CheckoutForm";
import { DELIVERY_ZONES, getCart } from "@/lib/cart";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Checkout() {
  const cart = await getCart();
  return (
    <main className="section wrap">
      <div className="eyebrow">SECURE CHECKOUT</div>
      <h1 className="serif page-title">Checkout</h1>
      {cart.lines.length === 0 ? (
        <div className="panel stack">
          <p className="muted">Your cart is empty.</p>
          <Link className="btn" href="/shop">Start shopping</Link>
        </div>
      ) : (
        <CheckoutForm
          lines={cart.lines.map((l) => ({ key: l.variantId, name: l.name, variantLabel: l.variantLabel, quantity: l.quantity, lineTotal: l.lineTotal }))}
          subtotal={cart.subtotal}
          zones={DELIVERY_ZONES}
        />
      )}
    </main>
  );
}
