"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp, useSession } from "@/lib/auth-client";
import { districts } from "@/data/krishihaat";
import { Leaf } from "lucide-react";
import { toast } from "sonner";

function passwordError(password) {
  if (password.length < 6) return "Use at least 6 characters.";
  if (!/[A-Z]/.test(password)) return "Add at least one uppercase letter.";
  if (!/[a-z]/.test(password)) return "Add at least one lowercase letter.";
  return "";
}

export default function RegisterPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [accountType, setAccountType] = useState("user");
  const [error, setError] = useState("");
  const [passwordErrorText, setPasswordErrorText] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isPending && session) router.replace("/dashboard");
  }, [isPending, session, router]);

  async function submit(event) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    const password = data.get("password");
    const validationError = passwordError(password);
    if (validationError) { setPasswordErrorText(validationError); return; }
    setPasswordErrorText("");
    setBusy(true);
    const role = accountType === "operator" ? "operator" : "user";
    try {
      const result = await signUp.email({
        name: data.get("name").trim(),
        email: data.get("email"),
        password,
        role,
        phone: data.get("phone"),
        district: data.get("district"),
        address: data.get("address"),
        farmName: role === "operator" ? data.get("farmName") : "",
        isVerified: false,
      });
      if (result?.error) throw new Error(result.error.message || "This email is already registered.");
      toast.success("Account created successfully.");
      router.push(role === "operator" ? "/dashboard/operator" : "/dashboard/user");
    } catch (submitError) {
      setError(submitError.message);
      toast.error(submitError.message);
    } finally {
      setBusy(false);
    }
  }

  if (isPending || session) return <div className="loading-screen"><span className="loading-mark"></span><p>Opening your account…</p></div>;

  return (
    <main className="auth-shell register-shell">
      <Link href="/" className="auth-brand"><span><Leaf size={20}/></span>Krishi<span>Haat</span></Link>
      <section className="auth-card register-card">
        <p className="eyebrow">Join the harvest</p><h1>Create your account</h1><p className="auth-lead">Choose how you want to use KrishiHaat.</p>
        {error && <p className="form-alert">{error}</p>}
        <form onSubmit={submit} className="auth-form">
          <div className="role-options">
            <label className={accountType === "user" ? "selected" : ""}><input type="radio" name="accountType" value="user" checked={accountType === "user"} onChange={() => setAccountType("user")} /><span><strong>Buyer</strong><small>Pre-order fresh harvests</small></span></label>
            <label className={accountType === "operator" ? "selected" : ""}><input type="radio" name="accountType" value="operator" checked={accountType === "operator"} onChange={() => setAccountType("operator")} /><span><strong>Operator</strong><small>Sell through your farm</small></span></label>
          </div>
          <div className="form-grid">
            <label><span>Full name</span><input name="name" required placeholder="Your name" /></label>
            <label><span>Phone</span><input name="phone" required placeholder="+880" /></label>
            <label><span>Email address</span><input name="email" type="email" required placeholder="you@example.com" /></label>
            <label><span>District</span><select name="district" required><option value="">Select district</option>{districts.map((item) => <option key={item}>{item}</option>)}</select></label>
            {accountType === "operator" && <label className="full-field"><span>Farm / group name</span><input name="farmName" required placeholder="Example: Barind Mango Growers" /></label>}
            <label className="full-field"><span>{accountType === "operator" ? "Farm address" : "Address"}</span><textarea name="address" required placeholder="Area, road and delivery details" /></label>
            <label className="full-field"><span>Password</span><input name="password" type="password" required minLength={6} placeholder="6+ characters, upper & lowercase" onChange={()=>setPasswordErrorText("")}/><small>At least 6 characters, with an uppercase and a lowercase letter.</small>{passwordErrorText&&<small className="input-error" role="alert">{passwordErrorText}</small>}</label>
          </div>
          <button className="button button-primary button-full" disabled={busy}>{busy ? "Creating account…" : "Create account"}</button>
        </form>
        <p className="auth-switch">Already have an account? <Link href="/login">Log in</Link></p>
      </section>
    </main>
  );
}
