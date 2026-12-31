"use client";

import { useState } from "react";
import { crops as demoCrops, districts } from "@/data/krishihaat";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api-contract";
import { useApiData } from "@/lib/use-api-data";

export default function AddBatchPage() {
  const [busy, setBusy] = useState(false);
  const { data: session } = useSession();
  const { data: crops, error: cropsError, loading: cropsLoading } = useApiData("/api/crops", demoCrops, { dataKey: "crops" });
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const harvestDate = new Date(formData.get("harvestDate"));
    if (harvestDate <= new Date()) return toast.error("Harvest date must be in the future.");
    setBusy(true);
    try {
      await apiRequest("/api/batches", {
        method: "POST",
        authenticated: true,
        body: JSON.stringify({
          cropId: formData.get("cropId"),
          title: formData.get("title"),
          description: formData.get("description"),
          image: formData.get("image"),
          district: formData.get("district"),
          harvestDate: formData.get("harvestDate"),
          totalKg: Number(formData.get("totalKg")),
          pricePerKg: Number(formData.get("pricePerKg")),
          minOrderKg: Number(formData.get("minOrderKg")),
          deliveryCharge: Number(formData.get("deliveryCharge")),
        }),
      });
      toast.success("Batch created and opened for pre-orders.");
      form.reset();
    } catch (error) {
      toast.error(error.message || "Could not create the batch.");
    } finally {
      setBusy(false);
    }
  }
  if (!session?.user?.isVerified) return <div><div className="dashboard-heading"><div><p>Operator verification</p><h1>Add a Harvest Batch</h1></div></div><div className="verification-banner"><div><strong>Your account is waiting for admin verification.</strong><p>You can create batches after you are verified.</p></div><span>Pending</span></div></div>;
  return <div><div className="dashboard-heading"><div><p>Verified operator</p><h1>Add a Harvest Batch</h1></div></div><section className="dashboard-panel form-panel"><form onSubmit={submit} className="auth-form">
    <div className="form-grid">
      <label><span>Operator name</span><input value={session.user.name || ""} readOnly /></label><label><span>Email</span><input value={session.user.email || ""} readOnly /></label>
      <label><span>Farm name</span><input value={session.user.farmName || ""} readOnly /></label><label><span>Crop</span><select name="cropId" required defaultValue=""><option value="">{cropsLoading ? "Loading crops…" : cropsError ? "Crops are unavailable" : "Select crop"}</option>{!cropsLoading && crops.filter((crop) => crop.isActive).map((crop) => <option key={crop.id} value={crop.id}>{crop.name}</option>)}</select></label>
      <label className="full-field"><span>Title</span><input name="title" required maxLength={120} placeholder="Rajshahi Himsagar Mango, early harvest" /></label>
      <label className="full-field"><span>Description</span><textarea name="description" required maxLength={1200} placeholder="Tell buyers about quality, growing method and packing." /></label>
      <label className="full-field"><span>Image URL</span><input name="image" type="url" required placeholder="https://..." /></label>
      <label><span>District</span><select name="district" required defaultValue=""><option value="">Select district</option>{districts.map((district) => <option key={district}>{district}</option>)}</select></label><label><span>Harvest date</span><input name="harvestDate" type="date" min={new Date().toISOString().slice(0,10)} required /></label>
      <label><span>Total kg</span><input name="totalKg" type="number" min="1" step="1" required /></label><label><span>Price per kg</span><input name="pricePerKg" type="number" min="1" step="1" required /></label>
      <label><span>Minimum order</span><input name="minOrderKg" type="number" min="1" step="1" required /></label><label><span>Delivery charge</span><input name="deliveryCharge" type="number" min="0" step="1" required /></label>
    </div><button className="button button-primary" disabled={busy}>{busy ? "Saving…" : "Save batch"}</button>
  </form></section></div>;
}
