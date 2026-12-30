import { batches } from "@/data/krishihaat";
import StatCard from "@/components/dashboard/StatCard";
import { ClipboardList, Scale, PackageCheck, WalletCards } from "lucide-react";

export default function BatchOrdersPage({ params }) {
  const batch = batches[0];
  return <div><div className="dashboard-heading"><div><p>{batch.farmName}</p><h1>{batch.title}</h1></div></div><div className="stats-grid"><StatCard title="Total orders" value="18" icon={ClipboardList}/><StatCard title="Kg sold" value="760" icon={Scale}/><StatCard title="Kg left" value="1,240" icon={PackageCheck}/><StatCard title="Revenue" value="৳91,360" icon={WalletCards}/></div><section className="dashboard-panel table-panel"><div className="responsive-table"><table><thead><tr><th>Buyer</th><th>Phone</th><th>District</th><th>Kg</th><th>Amount</th><th>Status</th></tr></thead><tbody>{["Mina Rahman","Hasan Ali","Tahmina Chowdhury"].map((name,index)=><tr key={name}><td><strong>{name}</strong><span className="table-sub">Dhanmondi, Dhaka</span></td><td>+88017...{index+1}</td><td>Dhaka</td><td>{[12,20,8][index]} kg</td><td>৳{([1600,2560,1120][index]).toLocaleString()}</td><td><span className="status-badge badge-green">Confirmed</span></td></tr>)}</tbody></table></div></section></div>;
}
