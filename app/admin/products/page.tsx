import { createClient } from "@/lib/supabase/server";
import { money } from "@/lib/utils";

export default async function AdminProducts() {
  const s = await createClient();
  const { data } = await s.from("products").select("id,name,price,category,is_active").order("created_at", { ascending: false });
  return (
    <main className="section wrap">
      <h1 className="serif">Products</h1>
      <div className="panel">
        {data?.length ? (
          data.map((p) => (
            <div key={p.id} className="admin-row">
              {p.name} — {money(p.price)} — {p.category} — {p.is_active ? "Active" : "Hidden"}
            </div>
          ))
        ) : (
          <p className="muted">No products yet.</p>
        )}
      </div>
    </main>
  );
}
