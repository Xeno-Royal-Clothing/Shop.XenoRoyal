import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, getProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "Shop" };

const FILTERS = ["All", "New Arrivals", ...CATEGORIES];

export default async function Shop({ searchParams }: { searchParams: Promise<{ category?: string; q?: string }> }) {
  const params = await searchParams;
  const category = typeof params.category === "string" && FILTERS.includes(params.category) ? params.category : undefined;
  const q = typeof params.q === "string" ? params.q.slice(0, 60) : undefined;
  const products = getProducts({ category, q });

  return (
    <main className="section wrap">
      <div className="eyebrow">THE XENO ROYAL EDIT</div>
      <h1 className="serif page-title">{category ?? "Shop all"}</h1>
      <form className="search" action="/shop" role="search">
        <label htmlFor="q" className="sr-only">Search the collection</label>
        <input id="q" name="q" type="search" placeholder="Search the collection..." defaultValue={q} maxLength={60} />
        <button className="btn">Search</button>
      </form>
      <nav className="chips" aria-label="Categories">
        {FILTERS.map((f) => {
          const active = (f === "All" && !category) || f === category;
          return (
            <Link
              key={f}
              href={f === "All" ? "/shop" : `/shop?category=${encodeURIComponent(f)}`}
              className={active ? "chip active" : "chip"}
              aria-current={active ? "page" : undefined}
            >
              {f}
            </Link>
          );
        })}
      </nav>
      {products.length ? (
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="panel stack">
          <p className="muted">No pieces match your search.</p>
          <Link className="btn secondary" href="/shop">View all products</Link>
        </div>
      )}
    </main>
  );
}
