import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { money, whatsappLink } from "@/lib/utils";
import Link from "next/link";
export default async function ProductPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const supabase=await createClient();
  const {data:p}=await supabase.from("products").select("*, product_variants(*)").eq("slug",slug).eq("is_active",true).single();
  if(!p) notFound();
  const message=`Hello XENO ROYAL, I would like to order: ${p.name} (${money(p.price)}). Please confirm sizes and availability.`;
  return <main className="section wrap"><div className="grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",alignItems:"start"}}>
    <img src={p.image_url||"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1000"} alt={p.name} style={{width:"100%",maxHeight:700,objectFit:"cover"}}/>
    <div><div className="eyebrow">{p.category}</div><h1 className="serif" style={{fontSize:44}}>{p.name}</h1><h2>{money(p.price)}</h2><p className="muted" style={{lineHeight:1.8}}>{p.description}</p>
      <form action="/api/cart" method="post" className="form"><input type="hidden" name="product_id" value={p.id}/><label>Size</label><select name="variant_id" required><option value="">Choose a size</option>{p.product_variants?.map((v: { id: string; size: string | null; color: string | null; stock: number }) =><option key={v.id} value={v.id} disabled={v.stock<1}>{v.size||v.color||"Standard"} {v.stock<1?"— Out of stock":""}</option>)}</select><label>Quantity</label><input name="quantity" type="number" min="1" max="10" defaultValue="1"/><button className="btn">Add to cart</button></form>
      <a className="btn secondary" style={{marginTop:12}} href={whatsappLink(message)} target="_blank" rel="noreferrer">Order via WhatsApp</a>
      <p className="muted">Nationwide delivery. Delivery charges are calculated using current store settings.</p>
    </div></div>
  </main>;
}
