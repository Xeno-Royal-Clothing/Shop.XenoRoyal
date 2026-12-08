"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export default function Signup(){const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [name,setName]=useState("");const [msg,setMsg]=useState("");
async function submit(e:React.FormEvent){e.preventDefault();const s=createClient();const {error}=await s.auth.signUp({email,password,options:{data:{full_name:name}}});setMsg(error?.message||"Check your email to confirm your account.");}
return <main className="section wrap"><h1 className="serif">Create account</h1><form className="form panel" onSubmit={submit}><div className="field"><label>Full name</label><input required value={name} onChange={e=>setName(e.target.value)}/></div><div className="field"><label>Email</label><input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></div><div className="field"><label>Password (minimum 8 characters)</label><input type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)}/></div><button className="btn">Create account</button><p className="muted">{msg}</p></form></main>}
