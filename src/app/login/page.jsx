"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn, useSession } from "@/lib/auth-client";
import { Leaf } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, isPending } = useSession();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const callback = searchParams.get("callbackURL");
  const loginDestination = callback?.startsWith("/") && !callback.startsWith("//") ? callback : "/dashboard";

  useEffect(() => {
    if (!isPending && session) router.replace(loginDestination);
  }, [isPending, session, loginDestination, router]);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const data = new FormData(event.currentTarget);
    try {
      const result = await signIn.email({ email: data.get("email"), password: data.get("password"), callbackURL: loginDestination });
      if (result?.error) throw new Error(result.error.message || "Wrong email or password.");
      toast.success("Welcome back to KrishiHaat.");
      router.push(loginDestination);
      router.refresh();
    } catch (submitError) {
      setError(submitError.message);
      toast.error(submitError.message);
    } finally {
      setBusy(false);
    }
  }

  async function googleLogin() {
    setBusy(true);
    try {
      await signIn.social({ provider: "google", callbackURL: loginDestination });
    } catch (submitError) {
      toast.error(submitError.message || "Google sign-in could not be started.");
      setBusy(false);
    }
  }

  if (isPending || session) return <div className="loading-screen"><span className="loading-mark"></span><p>Opening your account…</p></div>;

  return (
    <main className="auth-shell">
      <Link href="/" className="auth-brand"><span><Leaf size={20}/></span>Krishi<span>Haat</span></Link>
      <section className="auth-card wide">
        <p className="eyebrow">Welcome back</p><h1>Log in to your account</h1><p className="auth-lead">Continue your harvest journey.</p>
        {error && <p className="form-alert">{error}</p>}
        <form onSubmit={submit} className="auth-form">
          <label><span>Email address</span><input name="email" type="email" required placeholder="you@example.com" /></label>
          <label><span>Password</span><input name="password" type="password" required placeholder="Your password" /></label>
          <button className="button button-primary button-full" disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
        </form>
        <div className="auth-divider"><span>or</span></div>
        <button className="button button-google button-full" type="button" onClick={googleLogin} disabled={busy}><b>G</b> Continue with Google</button>
        <p className="auth-switch">New to KrishiHaat? <Link href="/register">Create an account</Link></p>
      </section>
    </main>
  );
}
