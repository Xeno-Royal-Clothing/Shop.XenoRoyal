"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { addToCart, type AddToCartState } from "@/app/actions/cart";
import type { ProductVariant } from "@/lib/types";

const INITIAL: AddToCartState = { status: "idle" };

export default function AddToCartForm({ productId, variants }: { productId: string; variants: ProductVariant[] }) {
  const [state, formAction, pending] = useActionState(addToCart, INITIAL);
  const firstAvailable = variants.length === 1 && variants[0].stock > 0 ? variants[0].id : "";
  const [variantId, setVariantId] = useState(firstAvailable);
  const [quantity, setQuantity] = useState(1);
  const selected = variants.find((v) => v.id === variantId);
  const max = Math.min(10, selected?.stock ?? 10);

  return (
    <form action={formAction} className="stack">
      <input type="hidden" name="productId" value={productId} />
      <input type="hidden" name="variantId" value={variantId} />
      <fieldset className="sizes">
        <legend>Size</legend>
        <div className="size-row">
          {variants.map((v) => {
            const label = v.size || v.color || "Standard";
            const out = v.stock < 1;
            return (
              <button
                key={v.id}
                type="button"
                className={variantId === v.id ? "size active" : "size"}
                aria-pressed={variantId === v.id}
                disabled={out}
                onClick={() => {
                  setVariantId(v.id);
                  setQuantity((q) => Math.min(q, Math.min(10, v.stock)));
                }}
              >
                {label}
                {out ? <span className="sr-only"> (out of stock)</span> : null}
              </button>
            );
          })}
        </div>
        {selected && selected.stock <= 5 ? <p className="muted small">Only {selected.stock} left in this size.</p> : null}
      </fieldset>
      <div className="qty" role="group" aria-label="Quantity">
        <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((q) => Math.max(1, q - 1))} disabled={quantity <= 1}>
          −
        </button>
        <input name="quantity" value={quantity} readOnly aria-label="Quantity" inputMode="numeric" />
        <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((q) => Math.min(max, q + 1))} disabled={quantity >= max}>
          +
        </button>
      </div>
      <button className="btn btn-block" disabled={pending || !variantId}>
        {pending ? "Adding..." : variantId ? "Add to cart" : "Select a size"}
      </button>
      <div role="status" aria-live="polite">
        {state.status === "added" ? (
          <p className="success-msg">
            {state.message} <Link className="text-link" href="/cart">View cart</Link>
          </p>
        ) : state.status === "error" ? (
          <p className="form-error">{state.message}</p>
        ) : null}
      </div>
    </form>
  );
}
