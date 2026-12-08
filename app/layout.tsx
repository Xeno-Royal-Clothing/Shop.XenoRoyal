import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { ShoppingBag, Search, UserRound } from "lucide-react";

export const metadata: Metadata = {
  title: "XENO ROYAL | Rule Your Style",
  description: "Discover the new standard of premium fashion at XENO ROYAL."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <div className="topbar">COMPLIMENTARY STYLE. NATIONWIDE DELIVERY. SHOP XENO ROYAL.</div>
    <header className="header"><div className="wrap nav">
      <Link href="/" className="logo">XENO ROYAL</Link>
      <nav className="links"><Link href="/shop">SHOP</Link><Link href="/shop?category=New%20Arrivals">NEW ARRIVALS</Link><Link href="/shop?category=Accessories">ACCESSORIES</Link><Link href="/about">OUR STORY</Link></nav>
      <div className="actions"><Link href="/shop" aria-label="Search"><Search size={18}/></Link><Link href="/account" aria-label="Account"><UserRound size={18}/></Link><Link href="/cart" aria-label="Cart"><ShoppingBag size={18}/></Link></div>
    </div></header>
    {children}
    <footer className="footer"><div className="wrap footer-grid">
      <div><div className="logo">XENO ROYAL</div><p className="muted">A different standard of fashion. Rule your style.</p></div>
      <div><b>EXPLORE</b><p><Link href="/shop">Shop all</Link></p><p><Link href="/about">Our story</Link></p><p><Link href="/track">Track order</Link></p></div>
      <div><b>CONTACT</b><p><a href="mailto:contact.stellararc@gmail.com">contact.stellararc@gmail.com</a></p><p>WhatsApp: +8801703498975</p></div>
    </div><div className="wrap muted" style={{marginTop:35,fontSize:12}}>© {new Date().getFullYear()} XENO ROYAL. All rights reserved.</div></footer>
  </body></html>;
}
