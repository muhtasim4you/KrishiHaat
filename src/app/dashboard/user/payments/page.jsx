export default function UserPaymentsPage() {
  const payments = [
    { id:"1", batch:"Rajshahi Himsagar Mango", crop:"Mango", amount:1600, tran:"KH-260612-1001", method:"STRIPE_CARD", status:"VALID", date:"2026-01-12" },
    { id:"2", batch:"Jashore Aromatic Chinigura", crop:"Rice", amount:2100, tran:"KH-261208-1002", method:"STRIPE_CARD", status:"VALID", date:"2026-01-14" },
  ];
  return <div><div className="dashboard-heading"><div><p>Transactions</p><h1>Payment History</h1></div></div><section className="dashboard-panel table-panel"><div className="responsive-table"><table><thead><tr><th>Batch / Crop</th><th>Amount</th><th>Transaction ID</th><th>Method</th><th>Status</th><th>Date</th></tr></thead><tbody>{payments.map((payment) => <tr key={payment.id}><td><strong>{payment.batch}</strong><span className="table-sub">{payment.crop}</span></td><td>৳{payment.amount.toLocaleString()}</td><td>{payment.tran}</td><td>{payment.method}</td><td><span className="status-badge badge-green">{payment.status}</span></td><td>{new Date(payment.date).toLocaleDateString("en-BD")}</td></tr>)}</tbody></table></div></section></div>;
}
