"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { batches, crops as demoCrops, districts } from "@/data/krishihaat";
import { useApiData } from "@/lib/use-api-data";
import { apiRequest } from "@/lib/api-contract";
import { useSession } from "@/lib/auth-client";
import { toast } from "sonner";

export default function EditBatchPage({ params }) {
  const { id } = use(params);
  const fallbackBatch = batches.find((batch) => batch.id === id);
  const { data: batch, error, loading } = useApiData(`/api/batches/${id}`, fallbackBatch, { authenticated:true, dataKey:"batch" });
  const { data: crops, error: cropsError, loading: cropsLoading } = useApiData("/api/crops", demoCrops, { dataKey:"crops" });
  const { data: session } = useSession();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const totalKg = Number(formData.get("totalKg"));
    const soldKg = Number(batch.totalKg) - Number(batch.availableKg);
    if (totalKg < soldKg) return toast.error(`Total kg cannot be below ${soldKg} kg already sold.`);
    setBusy(true);
    try {
      await apiRequest(`/api/batches/${id}`, {
        method:"PATCH",
        authenticated:true,
        body:JSON.stringify({
          cropId:formData.get("cropId"),
          title:formData.get("title"),
          description:formData.get("description"),
          image:formData.get("image"),
          district:formData.get("district"),
          harvestDate:formData.get("harvestDate"),
          totalKg,
          pricePerKg:Number(formData.get("pricePerKg")),
          minOrderKg:Number(formData.get("minOrderKg")),
          deliveryCharge:Number(formData.get("deliveryCharge")),
        }),
      });
      toast.success("Batch updated.");
      router.push("/dashboard/operator/my-batches");
    } catch (requestError) {
      toast.error(requestError.message || "Could not update batch.");
    } finally {
      setBusy(false);
    }
  }

  if (loading || cropsLoading) return <div className="empty-state"><span className="loading-mark"/><p>Loading batch…</p></div>;
  if (error || cropsError || !batch) return <div className="empty-state"><h2>Batch unavailable</h2><p>{error || cropsError || "This batch was not found."}</p></div>;
  if (batch.status !== "open" || !session?.user?.isVerified) return <div className="empty-state"><h2>This batch cannot be edited</h2><p>Only verified owners can edit batches while their status is open.</p></div>;

  return <div><div className="dashboard-heading"><div><p>Edit open harvest</p><h1>{batch.title}</h1></div></div><section className="dashboard-panel form-panel"><form onSubmit={submit} className="auth-form"><div className="form-grid">
    <label><span>Crop</span><select name="cropId" defaultValue={batch.cropId} required>{crops.filter((crop)=>crop.isActive||crop.id===batch.cropId).map((crop)=><option value={crop.id} key={crop.id}>{crop.name}</option>)}</select></label>
    <label><span>District</span><select name="district" defaultValue={batch.district} required>{districts.map((district)=><option key={district}>{district}</option>)}</select></label>
    <label className="full-field"><span>Title</span><input name="title" defaultValue={batch.title} required/></label>
    <label className="full-field"><span>Description</span><textarea name="description" defaultValue={batch.description} required/></label>
    <label className="full-field"><span>Image URL</span><input name="image" type="url" defaultValue={batch.image} required/></label>
    <label><span>Harvest date</span><input name="harvestDate" type="date" defaultValue={new Date(batch.harvestDate).toISOString().slice(0,10)} required/></label>
    <label><span>Total kg · {Number(batch.totalKg)-Number(batch.availableKg)} already sold</span><input name="totalKg" type="number" min={Number(batch.totalKg)-Number(batch.availableKg)} defaultValue={batch.totalKg} required/></label>
    <label><span>Price per kg</span><input name="pricePerKg" type="number" min="1" defaultValue={batch.pricePerKg} required/></label>
    <label><span>Minimum order (kg)</span><input name="minOrderKg" type="number" min="1" defaultValue={batch.minOrderKg} required/></label>
    <label><span>Delivery charge</span><input name="deliveryCharge" type="number" min="0" defaultValue={batch.deliveryCharge} required/></label>
  </div><button className="button button-primary" disabled={busy}>{busy?"Saving…":"Save changes"}</button></form></section></div>;
}
