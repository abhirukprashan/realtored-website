"use client";
import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export default function Login() {
  const [state, action, busy] = useActionState(login, null);
  return <form action={action} className="grid gap-5">
    <label className="t-sm font-medium">Email<input name="email" type="email" required autoComplete="username" className="field" /></label>
    <label className="t-sm font-medium">Password<input name="password" type="password" required autoComplete="current-password" className="field" /></label>
    {state?.message && <p role="alert" className="t-sm text-[#b3261e]">{state.message}</p>}
    <button className="btn" disabled={busy}>{busy ? "Signing in" : "Sign in"}</button>
  </form>;
}
