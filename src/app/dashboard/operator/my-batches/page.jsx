"use client";

import Link from "next/link";
import { useState } from "react";
import { batches } from "@/data/krishihaat";
import { useApiData } from "@/lib/use-api-data";
import { apiRequest } from "@/lib/api-contract";
import { useSession } from "@/lib/auth-client";
import { toast } from "sonner";
import ConfirmDialog from "@/components/dashboard/ConfirmDialog";

export default function MyBatchesPage() {
  const { data: session } = useSession();
  const verified = Boolean(session?.user?.isVerified);
  const [statusFilter, setStatusFilter] = useState("");
  const [busyId, setBusyId] = useState("");
  const [pendingAction, setPendingAction] = useState(null);
  const { data: batchesData, error, loading, refresh } = useApiData(`/api/batches/my${statusFilter ? `?status=${statusFilter}` : ""}`, batches, { authenticated: true, dataKey: "batches" });

  function changeStatus(batch) {
    const nextStatus = batch.status === "open" ? "dispatched" : batch.status === "dispatched" ? "delivered" : null;
    if (!nextStatus) return;
    setPendingAction({ type:"status", batch, nextStatus });
  }

  function cancelBatch(batch) {
    setPendingAction({ type:"cancel", batch });
  }

  function deleteBatch(batch) {
    setPendingAction({ type:"delete", batch });
  }

  async function confirmAction() {
    if (!pendingAction) return;
    const { type, batch, nextStatus } = pendingAction;
    const batchId = batch.id || batch._id;
    setBusyId(batchId);
    try {
      if (type === "delete") {
        await apiRequest(`/api/batches/${batchId}`, { method:"DELETE", authenticated:true });
        toast.success("Batch deleted.");
      } else {
        const status = type === "cancel" ? "cancelled" : nextStatus;
        await apiRequest(`/api/batches/${batchId}/status`, { method:"PATCH", authenticated:true, body:JSON.stringify({ status }) });
        toast.success(type === "cancel" ? "Batch cancelled. Paid orders are marked refund pending." : `Batch marked ${status}.`);
      }
      setPendingAction(null);
      refresh();
    } catch (requestError) {
      toast.error(requestError.message);
    } finally {
      setBusyId("");
    }
  }

  const confirmation = pendingAction?.type === "cancel"
    ? { title:"Cancel this batch?", description:`Cancel "${pendingAction.batch.title}"? All confirmed, paid orders will be marked refund pending.`, confirmLabel:"Cancel batch", danger:true }
    : pendingAction?.type === "delete"
      ? { title:"Delete this batch?", description:`Delete "${pendingAction.batch.title}"? Batches with confirmed or in-progress orders cannot be deleted.`, confirmLabel:"Delete batch", danger:true }
      : { title:`Mark batch ${pendingAction?.nextStatus || ""}?`, description:`Move "${pendingAction?.batch.title || "this batch"}" to ${pendingAction?.nextStatus || "the next status"}.`, confirmLabel:"Update status", danger:false };

  return <div><div className="dashboard-heading"><div><p>Batch management</p><h1>My Batches</h1></div>{verified&&<Link className="button button-primary" href="/dashboard/operator/add-batch">Add batch</Link>}</div>{!verified&&<div className="verification-banner"><div><strong>Your account is waiting for admin verification.</strong><p>You can view your batches, but only verified operators can change them.</p></div><span>Pending</span></div>}<div className="filter-row">{["","open","dispatched","delivered","cancelled"].map((item)=><button key={item||"all"} className={statusFilter===item?"active":""} onClick={()=>setStatusFilter(item)}>{item||"All statuses"}</button>)}</div><section className="dashboard-panel table-panel">{loading?<div className="empty-state"><span className="loading-mark"/><p>Loading batches…</p></div>:error?<div className="empty-state"><h2>Batches are unavailable</h2><p>{error}</p></div>:batchesData.length?<div className="responsive-table"><table><thead><tr><th>Batch</th><th>Harvest</th><th>Sold / Total</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead><tbody>{batchesData.map((batch) => {const batchId=batch.id||batch._id;return <tr key={batchId}><td><div className="table-product"><img src={batch.image} alt=""/><div><strong>{batch.title}</strong><span>{batch.cropName}</span></div></div></td><td>{new Date(batch.harvestDate).toLocaleDateString("en-BD")}</td><td>{Number(batch.totalKg)-Number(batch.availableKg)} / {batch.totalKg} kg</td><td>৳{batch.pricePerKg}/kg</td><td><span className={`status-badge badge-${batch.status==="open"?"green":batch.status==="dispatched"?"blue":"gray"}`}>{batch.status}</span></td><td><Link className="table-link" href={`/dashboard/operator/my-batches/${batchId}`}>Orders</Link>{verified&&batch.status==="open"&&<><Link className="table-link" href={`/dashboard/operator/my-batches/${batchId}/edit`}>Edit</Link><button className="table-link danger" disabled={busyId===batchId} onClick={()=>cancelBatch(batch)}>Cancel</button><button className="table-link danger" disabled={busyId===batchId} onClick={()=>deleteBatch(batch)}>Delete</button><button className="table-link" disabled={busyId===batchId} onClick={()=>changeStatus(batch)}>Dispatch</button></>}{verified&&batch.status==="dispatched"&&<button className="table-link" disabled={busyId===batchId} onClick={()=>changeStatus(batch)}>Deliver</button>}</td></tr>})}</tbody></table></div>:<div className="empty-state"><h2>No batches found</h2><p>Create a harvest batch to begin taking pre-orders.</p></div>}</section><ConfirmDialog open={Boolean(pendingAction)} title={confirmation.title} description={confirmation.description} confirmLabel={confirmation.confirmLabel} danger={confirmation.danger} busy={Boolean(busyId)} onCancel={()=>setPendingAction(null)} onConfirm={confirmAction}/></div>;
}
