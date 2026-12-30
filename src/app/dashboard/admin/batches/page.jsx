"use client";

import { useState } from "react";
import { batches } from "@/data/krishihaat";
import { useApiData } from "@/lib/use-api-data";

export default function AdminBatchesPage() {
  const [status,setStatus]=useState("");
  const {data:batchRows,error,loading}=useApiData(`/api/admin/batches${status?`?status=${status}`:""}`,batches,{authenticated:true,dataKey:"batches"});
  return <div><div className="dashboard-heading"><div><p>Marketplace</p><h1>All Batches</h1></div></div><div className="filter-row">{["","open","dispatched","delivered","cancelled"].map((item)=><button key={item||"all"} className={status===item?"active":""} onClick={()=>setStatus(item)}>{item||"All statuses"}</button>)}</div>{error&&<p className="form-alert">{error}</p>}<section className="dashboard-panel table-panel">{loading?<div className="empty-state"><span className="loading-mark"/><p>Loading batches…</p></div>:<div className="responsive-table"><table><thead><tr><th>Batch</th><th>Operator</th><th>Crop</th><th>Harvest</th><th>Sold / Total</th><th>Status</th></tr></thead><tbody>{batchRows.map((batch)=><tr key={batch.id||batch._id}><td><strong>{batch.title}</strong></td><td>{batch.farmName}</td><td>{batch.cropName}</td><td>{new Date(batch.harvestDate).toLocaleDateString("en-BD")}</td><td>{Number(batch.totalKg)-Number(batch.availableKg)} / {batch.totalKg} kg</td><td><span className={`status-badge badge-${batch.status==="open"?"green":batch.status==="dispatched"?"blue":"gray"}`}>{batch.status}</span></td></tr>)}</tbody></table></div>}</section></div>;
}
