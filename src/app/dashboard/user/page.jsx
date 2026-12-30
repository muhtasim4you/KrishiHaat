import StatCard from "@/components/dashboard/StatCard";
import { ClipboardList, PackageCheck, ShoppingBasket, WalletCards } from "lucide-react";

export default function UserDashboard() {
  return (
    <div>
      <div className="dashboard-heading"><div><p>Buyer dashboard</p><h1>Good morning</h1></div></div>
      <div className="stats-grid">
        <StatCard title="Total orders" value="3" icon={ClipboardList}/>
        <StatCard title="Active orders" value="2" icon={PackageCheck}/>
        <StatCard title="Kg purchased" value="40" icon={ShoppingBasket}/>
        <StatCard title="Total spent" value="৳4,360" icon={WalletCards}/>
      </div>
      <section className="dashboard-panel"><div className="panel-heading"><div><p>Recent activity</p><h2>Your latest harvest</h2></div></div><div className="mini-order"><img src="https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=300&q=80" alt=""/><div><strong>Rajshahi Himsagar Mango</strong><span>Barind Mango Growers · 12 kg</span></div><span className="status-badge badge-green">Confirmed</span></div></section>
    </div>
  );
}
