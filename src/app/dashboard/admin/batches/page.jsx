import { batches } from "@/data/krishihaat";

export default function AdminBatchesPage() {
  return <div><div className="dashboard-heading"><div><p>Marketplace</p><h1>All Batches</h1></div></div><section className="dashboard-panel table-panel"><div className="responsive-table"><table><thead><tr><th>Batch</th><th>Operator</th><th>Crop</th><th>Harvest</th><th>Sold / Total</th><th>Status</th></tr></thead><tbody>{batches.map((batch)=><tr key={batch.id}><td><strong>{batch.title}</strong></td><td>{batch.farmName}</td><td>{batch.cropName}</td><td>{new Date(batch.harvestDate).toLocaleDateString("en-BD")}</td><td>{batch.totalKg-batch.availableKg} / {batch.totalKg} kg</td><td><span className={`status-badge badge-${batch.status==="open"?"green":batch.status==="dispatched"?"blue":"gray"}`}>{batch.status}</span></td></tr>)}</tbody></table></div></section></div>;
}
