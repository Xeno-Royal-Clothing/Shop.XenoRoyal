"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export default function Login(){const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [msg,setMsg]=useState("");
async function submit(e:React.FormEvent){e.preventDefault();const s=createClient();const {error}=await s.auth.signInWithPassword({email,password});setMsg(error?.message||"Signed in. You can now continue.");if(!error)location.href="/account";}
return <main className="section wrap"><h1 className="serif">Welcome back</h1><form className="form panel" onSubmit={submit}><div className="field"><label>Email</label><input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></div><div className="field"><label>Password</label><input type="password" required value={password} onChange={e=>setPassword(e.target.value)}/></div><button className="btn">Sign in</button><p className="muted">{msg}</p></form></main>}
