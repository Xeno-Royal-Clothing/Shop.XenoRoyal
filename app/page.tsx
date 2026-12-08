import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { createClient } from "@/lib/supabase/server";
export const revalidate = 60;
export default async function Home() {
  const supabase = await createClient();
  const { data: products } = await supabase.from("products").select("*, product_variants(id,size,color,stock)").eq("is_active",true).eq("is_featured",true).limit(4);
  return <>
    <section className="hero"><div className="wrap"><div className="hero-copy">
      <div className="eyebrow">THE NEW COLLECTION · XENO ROYAL</div>
      <h1>Elevate your presence.</h1><p className="muted" style={{maxWidth:430,lineHeight:1.8}}>Discover a different standard of everyday fashion. Considered essentials, confident silhouettes and timeless expression.</p>
      <Link className="btn" href="/shop" style={{marginTop:20}}>Discover the collection</Link>
    </div></div></section>
    <section className="section wrap"><div className="section-head"><div><div className="eyebrow">CURATED FOR YOU</div><h2>Shop by category</h2></div><Link className="muted" href="/shop">VIEW ALL →</Link></div>
      <div className="category-grid">{["Men's Collection","Women's Collection","Accessories"].map(x=><Link className="category" href={`/shop?category=${encodeURIComponent(x)}`} key={x}>{x}</Link>)}</div>
    </section>
    <section className="section wrap"><div className="section-head"><div><div className="eyebrow">THE LATEST EDIT</div><h2>Featured pieces</h2></div><Link className="muted" href="/shop">EXPLORE ALL →</Link></div>
      {products?.length ? <div className="grid">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="panel"><p className="muted">Our first collection is being prepared. Visit the shop soon.</p><Link className="btn secondary" href="/shop">Explore shop</Link></div>}
    </section>
    <section className="section" style={{background:"#111"}}><div className="wrap" style={{textAlign:"center",padding:"35px 0"}}><div className="eyebrow">THE XENO ROYAL STANDARD</div><h2 className="serif" style={{fontSize:42}}>Beyond ordinary. Above the standard.</h2><p className="muted">Designed for those who define their own presence.</p><Link className="btn secondary" href="/about">Discover our story</Link></div></section>
  </>;
}
