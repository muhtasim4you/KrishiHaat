"use client";

import ImageField from "@/components/dashboard/ImageField";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { useState } from "react";
import { crops as seedCrops } from "@/data/krishihaat";
import { apiRequest } from "@/lib/api-contract";
import { useApiData } from "@/lib/use-api-data";
import { toast } from "sonner";
import ConfirmDialog from "@/components/dashboard/ConfirmDialog";

export default function AdminCropsPage() {
  const [activeCrop, setActiveCrop] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [busy, setBusy] = useState(false);
  const { data: crops, error, loading, refresh } = useApiData("/api/crops", seedCrops, { authenticated: true, dataKey: "crops" });

  async function saveCrop(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setBusy(true);
    const payload = {
      name: formData.get("name"),
      category: formData.get("category"),
      image: formData.get("image"),
      season: formData.get("season"),
      description: formData.get("description"),
    };
    const editing = Boolean(activeCrop?.id || activeCrop?._id);
    try {
      await apiRequest(editing ? `/api/crops/${activeCrop.id || activeCrop._id}` : "/api/crops", {
        method: editing ? "PATCH" : "POST",
        authenticated: true,
        body: JSON.stringify(payload),
      });
      toast.success(editing ? "Crop updated." : "Crop created.");
      setActiveCrop(null);
      refresh();
    } catch (requestError) {
      toast.error(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  async function toggleActive(crop) {
    const cropId = crop.id || crop._id;
    try {
      await apiRequest(`/api/crops/${cropId}`, { method: "PATCH", authenticated: true, body: JSON.stringify({ isActive: !crop.isActive }) });
      toast.success(crop.isActive ? "Crop deactivated." : "Crop activated.");
      refresh();
    } catch (requestError) {
      toast.error(requestError.message);
    }
  }

  function deleteCrop(crop) {
    setPendingDelete(crop);
  }

  async function confirmDeleteCrop() {
    if (!pendingDelete) return;
    try {
      await apiRequest(`/api/crops/${pendingDelete.id || pendingDelete._id}`, { method: "DELETE", authenticated: true });
      toast.success("Crop deleted.");
      setPendingDelete(null);
      refresh();
    } catch (requestError) {
      toast.error(requestError.message);
    }
  }

  return <div><div className="dashboard-heading"><div><p>Master data</p><h1>Manage Crops</h1></div><button className="button button-primary" onClick={() => setActiveCrop({})}>Add crop</button></div>{error&&<p className="form-alert">{error}</p>}<section className="dashboard-panel table-panel">{loading?<div className="empty-state"><span className="loading-mark"/><p>Loading crops…</p></div>:<div className="responsive-table"><table><thead><tr><th>Crop</th><th>Category</th><th>Season</th><th>Status</th><th>Actions</th></tr></thead><tbody>{crops.map((crop) => <tr key={crop.id||crop._id}><td><div className="table-product"><img src={crop.image} alt=""/><div><strong>{crop.name}</strong></div></div></td><td>{crop.category}</td><td>{crop.season}</td><td><StatusBadge status={crop.isActive?"Active":"Inactive"}/></td><td><button className="table-link" onClick={() => setActiveCrop(crop)}>Edit</button><button className="table-link" onClick={() => toggleActive(crop)}>{crop.isActive?"Deactivate":"Activate"}</button><button className="table-link danger" onClick={() => deleteCrop(crop)}>Delete</button></td></tr>)}</tbody></table></div>}</section>{activeCrop&&<div className="modal-backdrop" role="presentation"><form className="crop-modal auth-form" onSubmit={saveCrop}><div className="panel-heading"><div><p>Crop catalog</p><h2>{activeCrop.id||activeCrop._id?"Edit crop":"Add crop"}</h2></div><button type="button" className="modal-close" onClick={()=>setActiveCrop(null)} aria-label="Close">×</button></div><label><span>Name</span><input name="name" defaultValue={activeCrop.name||""} required/></label><label><span>Category</span><select name="category" defaultValue={activeCrop.category||""} required><option value="">Select category</option>{["Fruit","Vegetable","Rice & Grain","Fish","Honey & Dairy","Spice"].map((item)=><option key={item}>{item}</option>)}</select></label><label><span>Season</span><input name="season" defaultValue={activeCrop.season||""} required/></label><ImageField defaultValue={activeCrop.image||""} required/><label><span>Description</span><textarea name="description" defaultValue={activeCrop.description||""}/></label><button className="button button-primary" disabled={busy}>{busy?"Saving…":"Save crop"}</button></form></div>}<ConfirmDialog open={Boolean(pendingDelete)} title={`Delete ${pendingDelete?.name || "this crop"}?`} description="If any harvest batch uses this crop, the server will reject deletion and you can deactivate the crop instead." confirmLabel="Delete crop" danger onCancel={()=>setPendingDelete(null)} onConfirm={confirmDeleteCrop}/></div>;
}
