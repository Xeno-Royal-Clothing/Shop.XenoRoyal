import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { updateCartLine } from "@/app/actions/cart";
import { getCart } from "@/lib/cart";
import { money } from "@/lib/utils";

export const metadata: Metadata = { title: "Cart" };
export const dynamic = "force-dynamic";

export default async function Cart() {
  const { lines, subtotal, itemCount } = await getCart();

  return (
    <main className="section wrap">
      <div className="eyebrow">YOUR SELECTION</div>
      <h1 className="serif page-title">Shopping cart</h1>
      {lines.length === 0 ? (
        <div className="panel stack">
          <p className="muted">Your cart is empty.</p>
          <Link className="btn" href="/shop">Start shopping</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <ul className="cart-lines">
            {lines.map((l) => (
              <li key={l.variantId} className="cart-line">
                <Link href={`/products/${l.slug}`} className="cart-thumb">
                  {l.imageUrl ? <Image src={l.imageUrl} alt={l.name} fill sizes="96px" /> : null}
                </Link>
                <div className="cart-line-info">
                  <Link href={`/products/${l.slug}`}><b>{l.name}</b></Link>
                  <span className="muted small">Size {l.variantLabel} · {money(l.unitPrice)}</span>
                  <div className="cart-line-actions">
                    <form action={updateCartLine} className="qty qty-sm">
                      <input type="hidden" name="productId" value={l.productId} />
                      <input type="hidden" name="variantId" value={l.variantId} />
                      <button name="quantity" value={l.quantity - 1} aria-label={`Decrease ${l.name} quantity`}>−</button>
                      <span aria-label="Quantity">{l.quantity}</span>
                      <button name="quantity" value={l.quantity + 1} aria-label={`Increase ${l.name} quantity`} disabled={l.quantity >= l.maxQuantity}>+</button>
                    </form>
                    <form action={updateCartLine}>
                      <input type="hidden" name="productId" value={l.productId} />
                      <input type="hidden" name="variantId" value={l.variantId} />
                      <button name="quantity" value={0} className="text-link remove-btn">Remove</button>
                    </form>
                  </div>
                </div>
                <b className="cart-line-total">{money(l.lineTotal)}</b>
              </li>
            ))}
          </ul>
          <aside className="panel summary">
            <h2 className="summary-title">Order summary</h2>
            <div className="summary-row"><span>Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span><span>{money(subtotal)}</span></div>
            <div className="summary-row muted"><span>Delivery</span><span>From BDT 70</span></div>
            <Link className="btn btn-block" href="/checkout">Checkout</Link>
            <Link className="text-link center" href="/shop">Continue shopping</Link>
          </aside>
        </div>
      )}
    </main>
  );
}
