"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useApiData } from "@/lib/use-api-data";
import { apiRequest } from "@/lib/api-contract";

const demoUsers = [
  {id:"1",name:"Abdul Karim",email:"karim@barind.test",role:"operator",district:"Rajshahi",joined:"2026-01-10",verified:true,image:""},
  {id:"2",name:"Nasrin Akter",email:"nasrin@lychee.test",role:"operator",district:"Dinajpur",joined:"2026-01-18",verified:false,image:""},
  {id:"3",name:"Mina Rahman",email:"mina@buyer.test",role:"user",district:"Dhaka",joined:"2026-02-02",verified:false,image:""},
];
export default function AdminUsersPage() {
  const [filter,setFilter]=useState("All");
  const { data: users, error, loading, refresh }=useApiData(`/api/admin/users${filter==="All"?"":`?role=${filter.toLowerCase()}`}`,demoUsers,{authenticated:true,dataKey:"users"});
  async function setVerification(user){const verified=user.isVerified??user.verified??false;try{await apiRequest(`/api/admin/users/${user.id||user._id}/verify`,{method:"PATCH",authenticated:true,body:JSON.stringify({isVerified:!verified})});toast.success("Operator verification updated.");refresh();}catch(requestError){toast.error(requestError.message);}}
  return <div><div className="dashboard-heading"><div><p>User management</p><h1>Manage Users</h1></div></div><div className="filter-row">{["All","User","Operator","Admin"].map((item)=><button key={item} className={filter===item?"active":""} onClick={()=>setFilter(item)}>{item}</button>)}</div>{error&&<p className="form-alert">{error}</p>}<section className="dashboard-panel table-panel">{loading?<div className="empty-state"><span className="loading-mark"/><p>Loading users…</p></div>:<div className="responsive-table"><table><thead><tr><th>User</th><th>Role</th><th>District</th><th>Joined</th><th>Verification</th><th>Action</th></tr></thead><tbody>{users.map((user)=><tr key={user.id||user._id}><td><div className="table-product"><span className="avatar-fallback">{user.image?<img src={user.image} alt=""/>:user.name?.[0]}</span><div><strong>{user.name}</strong><span>{user.email}</span></div></div></td><td><span className="role-badge">{user.role}</span></td><td>{user.district}</td><td>{new Date(user.createdAt||user.joined).toLocaleDateString("en-BD")}</td><td>{user.role==="operator"?<span className={`status-badge ${user.isVerified||user.verified?"badge-green":"badge-yellow"}`}>{user.isVerified||user.verified?"Verified":"Waiting"}</span>: "—"}</td><td>{user.role==="operator"&&<button className="table-link" onClick={()=>setVerification(user)}>{user.isVerified||user.verified?"Unverify":"Verify"}</button>}</td></tr>)}</tbody></table></div>}</section></div>;
}
