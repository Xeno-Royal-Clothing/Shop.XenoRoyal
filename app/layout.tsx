import type { Metadata, Viewport } from "next";
import "./globals.css";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { getCart } from "@/lib/cart";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: { default: "XENO ROYAL | Rule Your Style", template: "%s | XENO ROYAL" },
  description: "Premium everyday fashion from XENO ROYAL. Considered essentials with cash on delivery across Bangladesh.",
  manifest: "/manifest.json",
  generator: null,
  applicationName: "XENO ROYAL",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#080808",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { itemCount } = await getCart();
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="topbar">CASH ON DELIVERY. NATIONWIDE SHIPPING ACROSS BANGLADESH.</div>
        <SiteHeader cartCount={itemCount} />
        <div id="main">{children}</div>
        <footer className="footer">
          <div className="wrap footer-grid">
            <div>
              <div className="logo">XENO ROYAL</div>
              <p className="muted">A different standard of fashion. Rule your style.</p>
            </div>
            <div className="footer-col">
              <b>EXPLORE</b>
              <Link href="/shop">Shop all</Link>
              <Link href="/about">Our story</Link>
              <Link href="/track">Track order</Link>
              <Link href="/signup">Create account</Link>
            </div>
            <div className="footer-col">
              <b>CUSTOMER CARE</b>
              <a href={whatsappLink("Hello XENO ROYAL, I need help with an order.")} target="_blank" rel="noopener noreferrer">
                WhatsApp support
              </a>
              <a href="mailto:contact.stellararc@gmail.com">Email us</a>
            </div>
          </div>
          <div className="wrap muted copyright">© {new Date().getFullYear()} XENO ROYAL. All rights reserved.</div>
        </footer>
      </body>
    </html>
  );
}
