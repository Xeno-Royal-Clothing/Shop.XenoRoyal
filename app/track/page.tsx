"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/utils";

const ORDER_NUMBER = /^XR-[0-9A-F]{8}$/;

export default function Track() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (!ORDER_NUMBER.test(normalized)) {
      setError("Enter the order number from your confirmation, for example XR-1A2B3C4D.");
      return;
    }
    setError("");
    window.open(whatsappLink(`Hello XENO ROYAL, could you share the status of order ${normalized}?`), "_blank", "noopener,noreferrer");
  }

  return (
    <main className="section wrap auth">
      <div className="eyebrow">ORDER STATUS</div>
      <h1 className="serif">Track your order</h1>
      <p className="muted">Enter your order number and our team will send you a live update on WhatsApp.</p>
      <form className="form panel" onSubmit={submit}>
        <div className="field">
          <label htmlFor="order">Order number</label>
          <input id="order" value={code} onChange={(e) => setCode(e.target.value)} required maxLength={11} placeholder="XR-XXXXXXXX" autoCapitalize="characters" />
        </div>
        <button className="btn">Get order update</button>
        <p className="form-error" role="alert">{error}</p>
      </form>
    </main>
  );
}
