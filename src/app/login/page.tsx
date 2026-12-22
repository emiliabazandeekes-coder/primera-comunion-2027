"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
export default function Login() {
 const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
 const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
 async function submit(e:FormEvent){e.preventDefault();setError("");setBusy(true);
  try { const supabase=createClient(); const {error}=await supabase.auth.signInWithPassword({email,password}); if(error) throw error; window.location.href="/portal"; }
  catch(err){setError(err instanceof Error?err.message:"No se pudo iniciar sesión.");} finally{setBusy(false);}
 }
 return <main className="panel"><header className="panelhead"><div className="wrap topbar"><Link className="brand" href="/"><span className="brandmark">✝</span><span>PRIMERA<br/>COMUNIÓN 2027</span></Link><Link href="/">Volver al inicio</Link></div></header><form className="loginbox" onSubmit={submit}><span className="eyebrow">Portal familiar</span><h1>¡Bienvenidos!</h1><p className="muted">Ingresa con la cuenta proporcionada por coordinación.</p><label className="field">Correo electrónico<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label><label className="field">Contraseña<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/></label><button className="btn" disabled={busy} style={{width:"100%"}}>{busy?"Ingresando…":"Iniciar sesión"}</button>{error&&<p role="alert" style={{color:"#b42318"}}>{error}</p>}<p className="notice">¿No tienes acceso? Solicita tus credenciales al equipo de coordinación. No se habilita el registro público de cuentas.</p></form></main>;
}
