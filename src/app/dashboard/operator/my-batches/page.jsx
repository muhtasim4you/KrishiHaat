"use client";

import Link from "next/link";
import { useState } from "react";
import { batches } from "@/data/krishihaat";
import { useApiData } from "@/lib/use-api-data";
import { apiRequest } from "@/lib/api-contract";
import { toast } from "sonner";

export default function MyBatchesPage() {
  const [statusFilter, setStatusFilter] = useState("");
  const [busyId, setBusyId] = useState("");
  const { data: batchesData, error, loading, refresh } = useApiData(`/api/batches/my${statusFilter ? `?status=${statusFilter}` : ""}`, batches, { authenticated: true, dataKey: "batches" });

  async function changeStatus(batch) {
    const nextStatus = batch.status === "open" ? "dispatched" : batch.status === "dispatched" ? "delivered" : null;
    if (!nextStatus) return;
    if (!window.confirm(`Mark "${batch.title}" as ${nextStatus}?`)) return;
    setBusyId(batch.id || batch._id);
    try {
      await apiRequest(`/api/batches/${batch.id || batch._id}/status`, { method: "PATCH", authenticated: true, body: JSON.stringify({ status: nextStatus }) });
      toast.success(`Batch marked ${nextStatus}.`);
      refresh();
    } catch (requestError) {
      toast.error(requestError.message);
    } finally {
      setBusyId("");
    }
  }

  async function cancelBatch(batch) {
    if (!window.confirm(`Cancel "${batch.title}"? All paid orders will become refund pending.`)) return;
    const batchId = batch.id || batch._id;
    setBusyId(batchId);
    try {
      await apiRequest(`/api/batches/${batchId}/status`, { method:"PATCH", authenticated:true, body:JSON.stringify({status:"cancelled"}) });
      toast.success("Batch cancelled. Paid orders are marked refund pending.");
      refresh();
    } catch (requestError) {
      toast.error(requestError.message);
    } finally {
      setBusyId("");
    }
  }

  async function deleteBatch(batch) {
    if (!window.confirm(`Delete "${batch.title}"? Batches with confirmed orders cannot be deleted.`)) return;
    const batchId = batch.id || batch._id;
    try {
      await apiRequest(`/api/batches/${batchId}`, { method:"DELETE", authenticated:true });
      toast.success("Batch deleted.");
      refresh();
    } catch (requestError) {
      toast.error(requestError.message);
    }
  }

  return <div><div className="dashboard-heading"><div><p>Batch management</p><h1>My Batches</h1></div><Link className="button button-primary" href="/dashboard/operator/add-batch">Add batch</Link></div><div className="filter-row">{["","open","dispatched","delivered","cancelled"].map((item)=><button key={item||"all"} className={statusFilter===item?"active":""} onClick={()=>setStatusFilter(item)}>{item||"All statuses"}</button>)}</div><section className="dashboard-panel table-panel">{loading?<div className="empty-state"><span className="loading-mark"/><p>Loading batches…</p></div>:error?<div className="empty-state"><h2>Batches are unavailable</h2><p>{error}</p></div>:batchesData.length?<div className="responsive-table"><table><thead><tr><th>Batch</th><th>Harvest</th><th>Sold / Total</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead><tbody>{batchesData.map((batch) => {const batchId=batch.id||batch._id;return <tr key={batchId}><td><div className="table-product"><img src={batch.image} alt=""/><div><strong>{batch.title}</strong><span>{batch.cropName}</span></div></div></td><td>{new Date(batch.harvestDate).toLocaleDateString("en-BD")}</td><td>{Number(batch.totalKg)-Number(batch.availableKg)} / {batch.totalKg} kg</td><td>৳{batch.pricePerKg}/kg</td><td><span className={`status-badge badge-${batch.status==="open"?"green":batch.status==="dispatched"?"blue":"gray"}`}>{batch.status}</span></td><td><Link className="table-link" href={`/dashboard/operator/my-batches/${batchId}`}>Orders</Link>{batch.status==="open"&&<><Link className="table-link" href={`/dashboard/operator/my-batches/${batchId}/edit`}>Edit</Link><button className="table-link danger" disabled={busyId===batchId} onClick={()=>cancelBatch(batch)}>Cancel</button><button className="table-link danger" onClick={()=>deleteBatch(batch)}>Delete</button></>}{batch.status==="open"&&<button className="table-link" disabled={busyId===batchId} onClick={()=>changeStatus(batch)}>{busyId===batchId?"Saving…":"Dispatch"}</button>}{batch.status==="dispatched"&&<button className="table-link" disabled={busyId===batchId} onClick={()=>changeStatus(batch)}>{busyId===batchId?"Saving…":"Deliver"}</button>}</td></tr>})}</tbody></table></div>:<div className="empty-state"><h2>No batches found</h2><p>Create a harvest batch to begin taking pre-orders.</p></div>}</section></div>;
}
