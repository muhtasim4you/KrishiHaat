export default function AdminTransactionsPage() {
  const transactions=[
    {id:"KH-260612-1001",buyer:"Mina Rahman",operator:"Barind Mango Growers",crop:"Mango",amount:1600,method:"Stripe Card",status:"VALID",date:"2026-01-12"},
    {id:"KH-261208-1002",buyer:"Hasan Ali",operator:"Jashore Seed Circle",crop:"Rice",amount:2100,method:"Stripe Card",status:"VALID",date:"2026-01-14"},
  ];
  const revenue=transactions.filter((item)=>item.status==="VALID").reduce((sum,item)=>sum+item.amount,0);
  return <div><div className="dashboard-heading"><div><p>Payment operations</p><h1>Transactions</h1></div><div className="revenue-total"><span>Valid revenue</span><strong>৳{revenue.toLocaleString()}</strong></div></div><section className="dashboard-panel table-panel"><div className="responsive-table"><table><thead><tr><th>Transaction</th><th>Buyer</th><th>Operator</th><th>Crop</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr></thead><tbody>{transactions.map((item)=><tr key={item.id}><td>{item.id}</td><td>{item.buyer}</td><td>{item.operator}</td><td>{item.crop}</td><td>৳{item.amount}</td><td>{item.method}</td><td><span className="status-badge badge-green">{item.status}</span></td><td>{item.date}</td></tr>)}</tbody></table></div></section></div>;
}
