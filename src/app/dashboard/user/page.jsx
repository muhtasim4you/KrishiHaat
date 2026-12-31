"use client";

import StatusBadge from "@/components/dashboard/StatusBadge";
import StatCard from "@/components/dashboard/StatCard";
import { ClipboardList, PackageCheck, ShoppingBasket, WalletCards } from "lucide-react";
import { demoOrders } from "@/data/krishihaat";
import { useApiData } from "@/lib/use-api-data";

export default function UserDashboard() {
  const { data: orders, error, loading } = useApiData("/api/orders/my", demoOrders, { authenticated: true, dataKey: "orders" });
  const totalKg = orders.filter((order) => order.paymentStatus === "paid").reduce((sum, order) => sum + Number(order.quantityKg || 0), 0);
  const totalSpent = orders.filter((order) => order.paymentStatus === "paid").reduce((sum, order) => sum + Number(order.totalAmount || 0), 0);
  const activeOrders = orders.filter((order) => ["confirmed", "dispatched"].includes(order.status)).length;
  const latest = orders[0];
  return (
    <div>
      <div className="dashboard-heading"><div><p>Buyer dashboard</p><h1>Good morning</h1></div></div>
      {error && <p className="form-alert">{error}</p>}
      <div className="stats-grid">
        <StatCard title="Total orders" value={loading ? "—" : orders.length} icon={ClipboardList}/>
        <StatCard title="Active orders" value={loading ? "—" : activeOrders} icon={PackageCheck}/>
        <StatCard title="Kg purchased" value={loading ? "—" : totalKg.toLocaleString()} icon={ShoppingBasket}/>
        <StatCard title="Total spent" value={loading ? "—" : `৳${totalSpent.toLocaleString()}`} icon={WalletCards}/>
      </div>
      <section className="dashboard-panel"><div className="panel-heading"><div><p>Recent activity</p><h2>Your latest harvest</h2></div></div>{latest ? <div className="mini-order"><img src={latest.image} alt=""/><div><strong>{latest.batchTitle}</strong><span>{latest.farmName} · {latest.quantityKg} kg</span></div><StatusBadge status={latest.status}/></div> : <div className="empty-state"><p>No pre-orders yet. Browse harvests to get started.</p></div>}</section>
    </div>
  );
}
