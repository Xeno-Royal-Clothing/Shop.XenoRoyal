"use client";

import Link from "next/link";
import { useRef } from "react";
import { Menu } from "lucide-react";

export default function MobileMenu({ items }: { items: { href: string; label: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => ref.current?.removeAttribute("open");
  const links = [...items, { href: "/track", label: "TRACK ORDER" }];
  return (
    <details className="mobile-menu" ref={ref}>
      <summary aria-label="Menu">
        <Menu size={20} aria-hidden="true" />
      </summary>
      <nav className="mobile-panel" aria-label="Mobile">
        {links.map((item) => (
          <Link key={item.href} href={item.href} onClick={close}>{item.label}</Link>
        ))}
        <div className="mobile-auth">
          <Link className="btn" href="/signup" onClick={close}>Sign up</Link>
          <Link className="btn secondary" href="/login" onClick={close}>Sign in</Link>
        </div>
      </nav>
    </details>
  );
}
