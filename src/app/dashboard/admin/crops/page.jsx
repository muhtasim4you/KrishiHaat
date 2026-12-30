"use client";

import { useState } from "react";
import { crops as seedCrops } from "@/data/krishihaat";
import { toast } from "sonner";

export default function AdminCropsPage() {
  const [crops, setCrops] = useState(seedCrops);
  return <div><div className="dashboard-heading"><div><p>Master data</p><h1>Manage Crops</h1></div><button className="button button-primary" onClick={() => toast.success("Crop form opened.")}>Add crop</button></div><section className="dashboard-panel table-panel"><div className="responsive-table"><table><thead><tr><th>Crop</th><th>Category</th><th>Season</th><th>Status</th><th>Actions</th></tr></thead><tbody>{crops.map((crop) => <tr key={crop.id}><td><div className="table-product"><img src={crop.image} alt=""/><div><strong>{crop.name}</strong></div></div></td><td>{crop.category}</td><td>{crop.season}</td><td><span className={`status-badge ${crop.isActive?"badge-green":"badge-gray"}`}>{crop.isActive?"Active":"Inactive"}</span></td><td><button className="table-link" onClick={() => setCrops((items) => items.map((item) => item.id===crop.id?{...item,isActive:!item.isActive}:item))}>{crop.isActive?"Deactivate":"Activate"}</button><button className="table-link danger" onClick={() => toast.error("This crop cannot be deleted while batches use it.")}>Delete</button></td></tr>)}</tbody></table></div></section></div>;
}
