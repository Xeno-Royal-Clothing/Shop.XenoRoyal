import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
export default async function Account(){const s=await createClient();const {data:{user}}=await s.auth.getUser();return <main className="section wrap"><h1 className="serif">My account</h1><div className="panel"><p>Signed in as {user?.email}</p><Link href="/track">Track an order</Link></div></main>}
