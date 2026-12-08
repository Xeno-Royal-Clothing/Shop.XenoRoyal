import { createClient } from "@/lib/supabase/server";
import ProductCard from "@/components/ProductCard";
export const revalidate = 60;
export default async function Shop({ searchParams }: { searchParams: Promise<{category?:string; q?:string}> }) {
  const params = await searchParams; const supabase = await createClient();
  let query = supabase.from("products").select("*, product_variants(id,size,color,stock)").eq("is_active",true).order("created_at",{ascending:false});
  if(params.category) query=query.eq("category",params.category);
  if(params.q) query=query.ilike("name",`%${params.q}%`);
  const {data:products}=await query;
  return <main className="section wrap"><div className="eyebrow">THE XENO ROYAL EDIT</div><h1 className="serif" style={{fontSize:48}}>Shop all</h1>
    <form className="form" action="/shop" style={{display:"flex",maxWidth:500,margin:"20px 0"}}><input name="q" placeholder="Search collection..." defaultValue={params.q} className="field"/><button className="btn">Search</button></form>
    {products?.length ? <div className="grid">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="panel muted">No products found. Add products from your admin dashboard or run the demo seed SQL.</div>}
  </main>;
}
