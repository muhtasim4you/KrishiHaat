"use client";

import Link from "next/link";
import { batches } from "@/data/krishihaat";
import { toast } from "sonner";

export default function MyBatchesPage() {
  return <div><div className="dashboard-heading"><div><p>Batch management</p><h1>My Batches</h1></div><Link className="button button-primary" href="/dashboard/operator/add-batch">Add batch</Link></div><section className="dashboard-panel table-panel"><div className="responsive-table"><table><thead><tr><th>Batch</th><th>Harvest</th><th>Sold / Total</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead><tbody>{batches.slice(0,5).map((batch) => <tr key={batch.id}><td><div className="table-product"><img src={batch.image} alt=""/><div><strong>{batch.title}</strong><span>{batch.cropName}</span></div></div></td><td>{new Date(batch.harvestDate).toLocaleDateString("en-BD")}</td><td>{batch.totalKg-batch.availableKg} / {batch.totalKg} kg</td><td>৳{batch.pricePerKg}/kg</td><td><span className={`status-badge badge-${batch.status==="open"?"green":batch.status==="dispatched"?"blue":"gray"}`}>{batch.status}</span></td><td><Link className="table-link" href={`/dashboard/operator/my-batches/${batch.id}`}>View orders</Link>{batch.status==="open" && <button className="table-link" onClick={() => toast.success("Batch status updated.")}>Dispatch</button>}</td></tr>)}</tbody></table></div></section></div>;
}
