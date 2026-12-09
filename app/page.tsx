import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts } from "@/lib/catalog";

const CATEGORY_TILES = [
  { label: "T-Shirts", image: "/products/essential-black-tee.png" },
  { label: "Hoodies", image: "/products/midnight-hoodie.png" },
  { label: "Accessories", image: "/products/crest-cap.png" },
];

export default function Home() {
  const products = getFeaturedProducts();
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <div className="eyebrow">THE NEW COLLECTION · XENO ROYAL</div>
            <h1 className="text-balance">Elevate your presence.</h1>
            <p className="muted hero-text">
              Discover a different standard of everyday fashion. Considered essentials, confident silhouettes and timeless expression.
            </p>
            <div className="row-wrap">
              <Link className="btn" href="/shop">Shop the collection</Link>
              <Link className="btn secondary" href="/signup">Create account</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">THE LATEST EDIT</div>
            <h2>Featured pieces</h2>
          </div>
          <Link className="muted" href="/shop">VIEW ALL →</Link>
        </div>
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">CURATED FOR YOU</div>
            <h2>Shop by category</h2>
          </div>
        </div>
        <div className="category-grid">
          {CATEGORY_TILES.map((c) => (
            <Link
              className="category"
              href={`/shop?category=${encodeURIComponent(c.label)}`}
              key={c.label}
              style={{ backgroundImage: `linear-gradient(180deg, #08080810 30%, #080808e6 100%), url(${c.image})` }}
            >
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="perks">
          <div className="panel"><b>Cash on delivery</b><p className="muted">Pay when your order arrives at your door.</p></div>
          <div className="panel"><b>Nationwide shipping</b><p className="muted">BDT 70 inside Faridpur, BDT 150 everywhere else.</p></div>
          <div className="panel"><b>Real support</b><p className="muted">Talk to us directly on WhatsApp, every day.</p></div>
        </div>
      </section>

      <section className="section band">
        <div className="wrap band-inner">
          <div className="eyebrow">THE XENO ROYAL STANDARD</div>
          <h2 className="serif text-balance">Beyond ordinary. Above the standard.</h2>
          <p className="muted">Designed for those who define their own presence.</p>
          <Link className="btn secondary" href="/about">Discover our story</Link>
        </div>
      </section>
    </>
  );
}
