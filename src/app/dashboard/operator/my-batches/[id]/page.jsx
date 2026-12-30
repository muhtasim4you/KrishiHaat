"use client";

import { use } from "react";
import { batches } from "@/data/krishihaat";
import { useApiData } from "@/lib/use-api-data";
import StatCard from "@/components/dashboard/StatCard";
import { ClipboardList, PackageCheck, Scale, WalletCards } from "lucide-react";

const demoOrders = [
  { id:"1001", buyerName:"Mina Rahman", buyerEmail:"mina@buyer.test", buyerPhone:"+8801712340001", deliveryDistrict:"Dhaka", deliveryAddress:"Dhanmondi, Dhaka", quantityKg:12, totalAmount:1600, status:"confirmed", paymentStatus:"paid" },
  { id:"1002", buyerName:"Hasan Ali", buyerEmail:"hasan@buyer.test", buyerPhone:"+8801712340002", deliveryDistrict:"Gazipur", deliveryAddress:"Tongi, Gazipur", quantityKg:20, totalAmount:2560, status:"dispatched", paymentStatus:"paid" },
  { id:"1003", buyerName:"Tahmina Chowdhury", buyerEmail:"tahmina@buyer.test", buyerPhone:"+8801712340003", deliveryDistrict:"Dhaka", deliveryAddress:"Uttara, Dhaka", quantityKg:8, totalAmount:1120, status:"confirmed", paymentStatus:"paid" },
];

export default function BatchOrdersPage({ params }) {
  const { id } = use(params);
  const demoBatch = batches.find((item) => item.id === id);
  const fallback = { orders: demoOrders, summary: { totalOrders:18, totalKgSold:760, kgLeft:1240, revenue:91360 } };
  const { data, error, loading } = useApiData(`/api/batches/${id}/orders`, fallback, { authenticated:true });
  const batch = demoBatch || data.batch;
  const orders = data.orders || [];
  const summary = data.summary || fallback.summary;

  if (loading) return <div className="empty-state"><span className="loading-mark"/><p>Loading batch orders…</p></div>;
  if (error || !batch) return <div className="empty-state"><h2>Batch orders are unavailable</h2><p>{error || "This batch was not found."}</p></div>;

  return <div><div className="dashboard-heading"><div><p>{batch.farmName}</p><h1>{batch.title}</h1></div></div><div className="stats-grid"><StatCard title="Total orders" value={summary.totalOrders} icon={ClipboardList}/><StatCard title="Kg sold" value={Number(summary.totalKgSold).toLocaleString()} icon={Scale}/><StatCard title="Kg left" value={Number(summary.kgLeft).toLocaleString()} icon={PackageCheck}/><StatCard title="Revenue" value={`৳${Number(summary.revenue).toLocaleString()}`} icon={WalletCards}/></div><section className="dashboard-panel table-panel">{orders.length?<div className="responsive-table"><table><thead><tr><th>Buyer</th><th>Phone</th><th>District & address</th><th>Kg</th><th>Amount</th><th>Order</th><th>Payment</th></tr></thead><tbody>{orders.map((order)=><tr key={order.id||order._id}><td><strong>{order.buyerName}</strong><span className="table-sub">{order.buyerEmail}</span></td><td>{order.buyerPhone}</td><td>{order.deliveryDistrict}<span className="table-sub">{order.deliveryAddress}</span></td><td>{order.quantityKg} kg</td><td>৳{Number(order.totalAmount).toLocaleString()}</td><td><span className={`status-badge ${order.status==="confirmed"?"badge-green":order.status==="dispatched"?"badge-blue":"badge-gray"}`}>{order.status}</span></td><td><span className={`status-badge ${order.paymentStatus==="paid"?"badge-green":"badge-yellow"}`}>{order.paymentStatus}</span></td></tr>)}</tbody></table></div>:<div className="empty-state"><h2>No orders on this batch yet</h2><p>Buyer orders will appear here after checkout.</p></div>}</section></div>;
}
