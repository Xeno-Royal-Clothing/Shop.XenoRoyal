"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { clearCart, placeOrder, type CheckoutState } from "@/app/actions/cart";
import type { DeliveryZone } from "@/lib/cart";
import { money } from "@/lib/utils";

type Line = { key: string; name: string; variantLabel: string; quantity: number; lineTotal: number };
type Zones = Record<DeliveryZone, { label: string; fee: number }>;

const INITIAL: CheckoutState = { status: "idle" };

export default function CheckoutForm({ lines, subtotal, zones }: { lines: Line[]; subtotal: number; zones: Zones }) {
  const [state, formAction, pending] = useActionState(placeOrder, INITIAL);
  const [zone, setZone] = useState<DeliveryZone>("national");
  const delivery = zones[zone].fee;
  const errors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const values: Record<string, string> = state.status === "error" ? state.values : {};

  useEffect(() => {
    if (state.status === "placed") window.scrollTo({ top: 0, behavior: "smooth" });
  }, [state.status]);

  if (state.status === "placed") {
    return (
      <div className="panel stack confirm" role="status">
        <div className="eyebrow">ORDER {state.orderNumber}</div>
        <h2 className="serif">One last step</h2>
        <p className="muted">
          Send your order to us on WhatsApp to confirm it. Our team will reply to verify your details and delivery time.
          You pay {money(state.total)} in cash when it arrives.
        </p>
        <a className="btn btn-block" href={state.whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => clearCart()}>
          Send order on WhatsApp
        </a>
        <Link className="text-link center" href="/shop">Continue shopping</Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="checkout-layout" noValidate>
      <div className="panel stack">
        <h2 className="summary-title">Delivery details</h2>
        <Field name="name" label="Full name" autoComplete="name" maxLength={80} error={errors.name} defaultValue={values.name} />
        <Field name="phone" label="Mobile number" type="tel" autoComplete="tel" inputMode="tel" maxLength={16} placeholder="01XXXXXXXXX" error={errors.phone} defaultValue={values.phone} />
        <Field name="email" label="Email (optional)" type="email" autoComplete="email" maxLength={120} error={errors.email} required={false} defaultValue={values.email} />

        <fieldset className="zones">
          <legend>Delivery area</legend>
          {(Object.keys(zones) as DeliveryZone[]).map((z) => (
            <label key={z} className={zone === z ? "zone active" : "zone"}>
              <input type="radio" name="zone" value={z} checked={zone === z} onChange={() => setZone(z)} />
              <span>{zones[z].label}</span>
              <span className="muted">{money(zones[z].fee)}</span>
            </label>
          ))}
          {errors.zone ? <p className="form-error">{errors.zone}</p> : null}
        </fieldset>

        <Field name="district" label="District" autoComplete="address-level2" error={errors.district} maxLength={40} defaultValue={zone === "faridpur" ? "Faridpur" : values.district} key={zone} />
        <div className="field">
          <label htmlFor="address">Full address</label>
          <textarea id="address" name="address" rows={3} defaultValue={values.address} autoComplete="street-address" required maxLength={240} aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? "address-error" : undefined} />
          {errors.address ? <p className="form-error" id="address-error">{errors.address}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="notes">Order notes (optional)</label>
          <textarea id="notes" name="notes" rows={2} maxLength={300} defaultValue={values.notes} />
        </div>
      </div>

      <aside className="panel summary">
        <h2 className="summary-title">Your order</h2>
        <ul className="summary-lines">
          {lines.map((l) => (
            <li key={l.key} className="summary-row">
              <span>{l.name} <span className="muted">({l.variantLabel}) × {l.quantity}</span></span>
              <span>{money(l.lineTotal)}</span>
            </li>
          ))}
        </ul>
        <div className="summary-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
        <div className="summary-row"><span>Delivery</span><span>{money(delivery)}</span></div>
        <div className="summary-row total"><span>Total</span><span>{money(subtotal + delivery)}</span></div>
        <div className="pay-method">
          <b>Payment: Cash on delivery</b>
          <span className="muted small">Pay in cash when your order arrives.</span>
        </div>
        <button className="btn btn-block" disabled={pending}>{pending ? "Placing order..." : "Place order"}</button>
        <p className="form-error" role="alert">{state.status === "error" ? state.message : ""}</p>
      </aside>
    </form>
  );
}

function Field({
  name,
  label,
  error,
  required = true,
  ...rest
}: { name: string; label: string; error?: string; required?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} required={required} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} {...rest} />
      {error ? <p className="form-error" id={`${name}-error`}>{error}</p> : null}
    </div>
  );
}
