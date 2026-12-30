"use client";

import { useState } from "react";
import { toast } from "sonner";

export default function AdminUsersPage() {
  const [filter,setFilter]=useState("All");
  const [users,setUsers]=useState([
    {id:"1",name:"Abdul Karim",email:"karim@barind.test",role:"operator",district:"Rajshahi",joined:"2026-01-10",verified:true,image:""},
    {id:"2",name:"Nasrin Akter",email:"nasrin@lychee.test",role:"operator",district:"Dinajpur",joined:"2026-01-18",verified:false,image:""},
    {id:"3",name:"Mina Rahman",email:"mina@buyer.test",role:"user",district:"Dhaka",joined:"2026-02-02",verified:false,image:""},
  ]);
  const filtered=filter==="All"?users:users.filter((user)=>user.role===filter.toLowerCase());
  return <div><div className="dashboard-heading"><div><p>User management</p><h1>Manage Users</h1></div></div><div className="filter-row">{["All","User","Operator","Admin"].map((item)=><button key={item} className={filter===item?"active":""} onClick={()=>setFilter(item)}>{item}</button>)}</div><section className="dashboard-panel table-panel"><div className="responsive-table"><table><thead><tr><th>User</th><th>Role</th><th>District</th><th>Joined</th><th>Verification</th><th>Action</th></tr></thead><tbody>{filtered.map((user)=><tr key={user.id}><td><div className="table-product"><span className="avatar-fallback">{user.name[0]}</span><div><strong>{user.name}</strong><span>{user.email}</span></div></div></td><td><span className="role-badge">{user.role}</span></td><td>{user.district}</td><td>{new Date(user.joined).toLocaleDateString("en-BD")}</td><td>{user.role==="operator"?<span className={`status-badge ${user.verified?"badge-green":"badge-yellow"}`}>{user.verified?"Verified":"Waiting"}</span>: "—"}</td><td>{user.role==="operator"&&<button className="table-link" onClick={()=>{setUsers((items)=>items.map((item)=>item.id===user.id?{...item,verified:!item.verified}:item));toast.success("Operator verification updated.");}}>{user.verified?"Unverify":"Verify"}</button>}</td></tr>)}</tbody></table></div></section></div>;
}
