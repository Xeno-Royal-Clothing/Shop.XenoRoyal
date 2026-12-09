import Link from "next/link";
import SignOutButton from "@/components/SignOutButton";
import { requireUser } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function Account() {
  const { user } = await requireUser();
  const name = typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : null;
  return (
    <main className="section wrap auth">
      <div className="eyebrow">MY ACCOUNT</div>
      <h1 className="serif">{name ? `Hello, ${name}` : "My account"}</h1>
      <div className="panel stack">
        <p className="muted">Signed in as {user.email}</p>
        <div className="row-wrap">
          <Link className="btn" href="/shop">Shop the collection</Link>
          <Link className="btn secondary" href="/track">Track an order</Link>
          <SignOutButton />
        </div>
      </div>
    </main>
  );
}
