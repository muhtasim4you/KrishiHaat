"use client";

import { useState } from "react";
import { useApiData } from "@/lib/use-api-data";

const demoTransactions=[
  {id:"KH-260612-1001",buyer:"Mina Rahman",operator:"Barind Mango Growers",crop:"Mango",amount:1600,method:"Stripe Card",status:"VALID",date:"2026-01-12"},
  {id:"KH-261208-1002",buyer:"Hasan Ali",operator:"Jashore Seed Circle",crop:"Rice",amount:2100,method:"Stripe Card",status:"VALID",date:"2026-01-14"},
];
export default function AdminTransactionsPage() {
  const [status,setStatus]=useState("");
  const {data:transactions,error,loading}=useApiData(`/api/admin/payments${status?`?status=${status}`:""}`,demoTransactions,{authenticated:true,dataKey:"payments"});
  const revenue=loading?0:transactions.filter((item)=>item.status==="VALID").reduce((sum,item)=>sum+Number(item.amount),0);
  return <div><div className="dashboard-heading"><div><p>Payment operations</p><h1>Transactions</h1></div><div className="revenue-total"><span>Valid revenue</span><strong>৳{revenue.toLocaleString()}</strong></div></div><div className="filter-row">{["","VALID","FAILED","CANCELLED"].map((item)=><button key={item||"all"} className={status===item?"active":""} onClick={()=>setStatus(item)}>{item||"All statuses"}</button>)}</div>{error&&<p className="form-alert">{error}</p>}<section className="dashboard-panel table-panel">{loading?<div className="empty-state"><span className="loading-mark"/><p>Loading payments…</p></div>:<div className="responsive-table"><table><thead><tr><th>Transaction</th><th>Buyer</th><th>Operator</th><th>Crop</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr></thead><tbody>{transactions.map((item)=><tr key={item.id||item._id}><td>{item.id||item.tranId}</td><td>{item.buyer||item.buyerEmail}</td><td>{item.operator||item.operatorEmail}</td><td>{item.crop||item.cropName}</td><td>৳{Number(item.amount).toLocaleString()}</td><td>{item.method||item.cardType||"Stripe"}</td><td><span className={`status-badge ${item.status==="VALID"?"badge-green":item.status==="FAILED"?"badge-red":"badge-gray"}`}>{item.status}</span></td><td>{new Date(item.date||item.createdAt).toLocaleDateString("en-BD")}</td></tr>)}</tbody></table></div>}</section></div>;
}
