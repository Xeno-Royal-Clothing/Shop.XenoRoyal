import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function Admin() {
  const s = await createClient();
  const [{ count: products }, { count: orders }, { count: customers }] = await Promise.all([
    s.from("products").select("*", { count: "exact", head: true }),
    s.from("orders").select("*", { count: "exact", head: true }),
    s.from("profiles").select("*", { count: "exact", head: true }),
  ]);
  return (
    <main className="section wrap">
      <div className="eyebrow">MANAGEMENT</div>
      <h1 className="serif">Dashboard</h1>
      <div className="stats">
        {([["Products", products], ["Orders", orders], ["Customers", customers]] as const).map(([k, v]) => (
          <div className="panel" key={k}>
            <div className="muted">{k}</div>
            <h2>{v ?? "—"}</h2>
          </div>
        ))}
      </div>
      <div className="admin-layout">
        <aside className="panel admin-menu">
          <Link href="/admin/products">Products</Link>
          <Link href="/admin/orders">Orders</Link>
          <Link href="/admin/settings">Store settings</Link>
        </aside>
        <section className="panel">
          <h2>Welcome back</h2>
          <p className="muted">Manage your catalogue, orders and store settings.</p>
        </section>
      </div>
    </main>
  );
}
