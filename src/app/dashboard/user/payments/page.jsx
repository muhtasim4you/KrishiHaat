"use client";

import { useApiData } from "@/lib/use-api-data";

const demoPayments = [
  { id:"1", batch:"Rajshahi Himsagar Mango", crop:"Mango", amount:1600, tran:"KH-260612-1001", method:"STRIPE_CARD", status:"VALID", date:"2026-01-12" },
  { id:"2", batch:"Jashore Aromatic Chinigura", crop:"Rice", amount:2100, tran:"KH-261208-1002", method:"STRIPE_CARD", status:"VALID", date:"2026-01-14" },
];

export default function UserPaymentsPage() {
  const { data: payments, error, loading } = useApiData("/api/payments/my", demoPayments, { authenticated: true, dataKey: "payments" });
  return <div><div className="dashboard-heading"><div><p>Transactions</p><h1>Payment History</h1></div></div><section className="dashboard-panel table-panel">{loading ? <div className="empty-state"><span className="loading-mark"/><p>Loading payment history…</p></div> : error ? <div className="empty-state"><h2>Payments are unavailable</h2><p>{error}</p></div> : payments.length ? <div className="responsive-table"><table><thead><tr><th>Batch / Crop</th><th>Amount</th><th>Transaction ID</th><th>Method</th><th>Status</th><th>Date</th></tr></thead><tbody>{payments.map((payment) => <tr key={payment.id || payment._id}><td><strong>{payment.batch || payment.batchTitle || payment.cropName}</strong><span className="table-sub">{payment.crop || payment.cropName}</span></td><td>৳{Number(payment.amount).toLocaleString()}</td><td>{payment.tran || payment.tranId}</td><td>{payment.method || payment.cardType || "Stripe"}</td><td><span className={`status-badge ${payment.status === "VALID" ? "badge-green" : payment.status === "FAILED" ? "badge-red" : "badge-gray"}`}>{payment.status}</span></td><td>{new Date(payment.date || payment.createdAt).toLocaleDateString("en-BD")}</td></tr>)}</tbody></table></div> : <div className="empty-state"><h2>No payments yet</h2><p>Completed checkout records appear here.</p></div>}</section></div>;
}
