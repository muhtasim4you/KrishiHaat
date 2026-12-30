"use client";

import { useState } from "react";
import { crops, districts } from "@/data/krishihaat";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";

export default function AddBatchPage() {
  const [busy, setBusy] = useState(false);
  const { data: session } = useSession();
  function submit(event) { event.preventDefault(); setBusy(true); setTimeout(() => { setBusy(false); toast.success("Batch saved. It is now open."); }, 600); }
  if (!session?.user?.isVerified) return <div><div className="dashboard-heading"><div><p>Operator verification</p><h1>Add a Harvest Batch</h1></div></div><div className="verification-banner"><div><strong>Your account is waiting for admin verification.</strong><p>You can create batches after you are verified.</p></div><span>Pending</span></div></div>;
  return <div><div className="dashboard-heading"><div><p>Verified operator</p><h1>Add a Harvest Batch</h1></div></div><section className="dashboard-panel form-panel"><form onSubmit={submit} className="auth-form">
    <div className="form-grid">
      <label><span>Operator name</span><input value="Abdul Karim" readOnly /></label><label><span>Email</span><input value="karim@barind.test" readOnly /></label>
      <label><span>Farm name</span><input value="Barind Mango Growers" readOnly /></label><label><span>Crop</span><select required><option value="">Select crop</option>{crops.filter((crop) => crop.isActive).map((crop) => <option key={crop.id}>{crop.name}</option>)}</select></label>
      <label className="full-field"><span>Title</span><input required placeholder="Rajshahi Himsagar Mango, early harvest" /></label>
      <label className="full-field"><span>Description</span><textarea required placeholder="Tell buyers about quality, growing method and packing." /></label>
      <label className="full-field"><span>Image URL</span><input type="url" required placeholder="https://..." /></label>
      <label><span>District</span><select required><option value="">Select district</option>{districts.map((district) => <option key={district}>{district}</option>)}</select></label><label><span>Harvest date</span><input type="date" required /></label>
      <label><span>Total kg</span><input type="number" min="1" required /></label><label><span>Price per kg</span><input type="number" min="1" required /></label>
      <label><span>Minimum order</span><input type="number" min="1" required /></label><label><span>Delivery charge</span><input type="number" min="0" required /></label>
    </div><button className="button button-primary" disabled={busy}>{busy ? "Saving…" : "Save batch"}</button>
  </form></section></div>;
}
