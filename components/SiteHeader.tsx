import Link from "next/link";
import { Search, ShoppingBag, UserRound } from "lucide-react";
import MobileMenu from "@/components/MobileMenu";

const NAV = [
  { href: "/shop", label: "SHOP ALL" },
  { href: "/shop?category=New%20Arrivals", label: "NEW ARRIVALS" },
  { href: "/shop?category=Accessories", label: "ACCESSORIES" },
  { href: "/about", label: "OUR STORY" },
];

export default function SiteHeader({ cartCount }: { cartCount: number }) {
  return (
    <header className="header">
      <div className="wrap nav">
        <MobileMenu items={NAV} />
        <Link href="/" className="logo">XENO ROYAL</Link>
        <nav className="links" aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <div className="actions">
          <Link href="/signup" className="signup-link">SIGN UP</Link>
          <Link href="/shop" aria-label="Search products" className="icon-btn hide-sm">
            <Search size={18} aria-hidden="true" />
          </Link>
          <Link href="/account" aria-label="Account" className="icon-btn">
            <UserRound size={18} aria-hidden="true" />
          </Link>
          <Link href="/cart" aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`} className="icon-btn cart-btn">
            <ShoppingBag size={18} aria-hidden="true" />
            {cartCount > 0 ? <span className="cart-count" aria-hidden="true">{cartCount}</span> : null}
          </Link>
        </div>
      </div>
    </header>
  );
}
