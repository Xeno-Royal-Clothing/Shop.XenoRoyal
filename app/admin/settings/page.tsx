import { createClient } from "@/lib/supabase/server";
import { money } from "@/lib/utils";

export default async function Settings() {
  const s = await createClient();
  const { data } = await s
    .from("store_settings")
    .select("faridpur_delivery_max,national_delivery_max,free_delivery_enabled,free_delivery_minimum")
    .single();
  return (
    <main className="section wrap">
      <h1 className="serif">Store settings</h1>
      <div className="panel stack">
        {data ? (
          <>
            <div className="summary-row"><span>Delivery inside Faridpur</span><span>{money(data.faridpur_delivery_max)}</span></div>
            <div className="summary-row"><span>Delivery elsewhere</span><span>{money(data.national_delivery_max)}</span></div>
            <div className="summary-row">
              <span>Free delivery</span>
              <span>{data.free_delivery_enabled ? `Over ${money(data.free_delivery_minimum ?? 0)}` : "Off"}</span>
            </div>
          </>
        ) : (
          <p className="muted">Settings are unavailable.</p>
        )}
      </div>
    </main>
  );
}
