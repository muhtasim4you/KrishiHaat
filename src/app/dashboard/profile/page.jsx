"use client";

import { useState } from "react";
import Image from "next/image";
import { districts } from "@/data/krishihaat";
import { toast } from "sonner";
import { useSession, authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const { data: session, isPending } = useSession();
  const role = session?.user?.role || "user";
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setBusy(true);
    try {
      const { error } = await authClient.updateUser({
        name: formData.get("name"),
        image: formData.get("image") || undefined,
        phone: formData.get("phone"),
        district: formData.get("district"),
        address: formData.get("address"),
        ...(role === "operator" ? { farmName: formData.get("farmName") } : {}),
      });
      if (error) throw new Error(error.message || "Profile update failed.");
      toast.success("Profile updated.");
    } catch (requestError) {
      toast.error(requestError.message || "Profile update failed.");
    } finally {
      setBusy(false);
    }
  }
  if (isPending || !session) return <div className="loading-screen"><span className="loading-mark"/><p>Loading profile…</p></div>;
  const user = session.user;
  return <div><div className="dashboard-heading"><div><p>Account settings</p><h1>Profile</h1></div></div><section className="dashboard-panel form-panel"><form className="auth-form" onSubmit={submit}><div className="profile-editor"><span className="profile-large">{user.image?<Image src={user.image} alt="" width={64} height={64} unoptimized/>:user.name?.[0]||"K"}</span><div><strong>Profile photo</strong><small>Update with a public image URL below</small></div></div><div className="form-grid"><label><span>Name</span><input name="name" defaultValue={user.name||""} required /></label><label><span>Email</span><input value={user.email||""} readOnly /></label><label><span>Role</span><input value={role} readOnly /></label><label><span>Phone</span><input name="phone" defaultValue={user.phone||""} /></label><label><span>District</span><select name="district" defaultValue={user.district||""}><option value="">Select district</option>{districts.map((district)=><option key={district}>{district}</option>)}</select></label><label className="full-field"><span>Photo URL</span><input name="image" type="url" defaultValue={user.image||""} placeholder="https://..." /></label><label className="full-field"><span>Address</span><textarea name="address" defaultValue={user.address||""} /></label>{role==="operator"&&<label className="full-field"><span>Farm name</span><input name="farmName" defaultValue={user.farmName||""} /></label>}</div><button className="button button-primary" disabled={busy}>{busy?"Saving…":"Save changes"}</button></form></section></div>;
}
