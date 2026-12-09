import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartForm from "@/components/AddToCartForm";
import { getProductBySlug, PRODUCTS } from "@/lib/catalog";
import { money, whatsappLink } from "@/lib/utils";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const product = getProductBySlug((await params).slug);
  return product ? { title: product.name, description: product.description ?? undefined } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProductBySlug((await params).slug);
  if (!p) notFound();
  const message = `Hello XENO ROYAL, I have a question about ${p.name} (${money(p.price)}).`;
  const onSale = p.compare_at_price && p.compare_at_price > p.price;

  return (
    <main className="section wrap">
      <Link className="muted back-link" href="/shop">← Back to shop</Link>
      <div className="pdp">
        <div className="pdp-media">
          {p.image_url ? <Image src={p.image_url} alt={p.name} fill priority sizes="(max-width: 800px) 100vw, 50vw" /> : null}
        </div>
        <div className="pdp-info">
          <div className="eyebrow">{p.category.toUpperCase()}</div>
          <h1 className="serif pdp-title">{p.name}</h1>
          <div className="pdp-price">
            {money(p.price)}
            {onSale ? <span className="old">{money(p.compare_at_price!)}</span> : null}
          </div>
          <p className="muted pdp-desc">{p.description}</p>
          <AddToCartForm productId={p.id} variants={p.product_variants ?? []} />
          <a className="text-link" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
            Questions about sizing? Ask us on WhatsApp
          </a>
          <ul className="pdp-perks muted">
            <li>Cash on delivery across Bangladesh</li>
            <li>Delivery BDT 70 inside Faridpur, BDT 150 elsewhere</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
