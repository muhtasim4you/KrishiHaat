"use client";

import { useState } from "react";
import { demoOrders } from "@/data/krishihaat";

export default function UserOrdersPage() {
  const [filter, setFilter] = useState("All");
  const orders = filter === "All" ? demoOrders : demoOrders.filter((order) => order.status === filter.toLowerCase());
  return (
    <div>
      <div className="dashboard-heading"><div><p>My harvests</p><h1>My Orders</h1></div></div>
      <div className="filter-row">{["All","Confirmed","Dispatched","Delivered","Cancelled","Failed"].map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}</div>
      <section className="dashboard-panel table-panel">
        {orders.length ? <div className="responsive-table"><table><thead><tr><th>Batch</th><th>Kg</th><th>Amount</th><th>Harvest</th><th>Order</th><th>Payment</th></tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td><div className="table-product"><img src={order.image} alt=""/><div><strong>{order.batchTitle}</strong><span>{order.farmName}</span></div></div></td><td>{order.quantityKg} kg</td><td>৳{order.totalAmount.toLocaleString()}</td><td>{new Date(order.harvestDate).toLocaleDateString("en-BD")}</td><td><span className={`status-badge badge-${order.status === "confirmed" ? "green" : order.status === "dispatched" ? "blue" : "gray"}`}>{order.status}</span></td><td><span className="status-badge badge-green">{order.paymentStatus}</span></td></tr>)}</tbody></table></div> : <div className="empty-state"><h2>No orders found</h2><p>Try another status filter.</p></div>}
      </section>
    </div>
  );
}
