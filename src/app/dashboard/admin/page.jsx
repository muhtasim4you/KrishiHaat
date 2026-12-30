"use client";

import StatCard from "@/components/dashboard/StatCard";
import { Boxes, Sprout, Users, WalletCards } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const chart = [
  { name:"Fruit", revenue: 420000 },{ name:"Rice", revenue: 280000 },{ name:"Fish", revenue: 190000 },{ name:"Honey", revenue: 150000 },
];

export default function AdminDashboard() {
  return <div><div className="dashboard-heading"><div><p>Platform analytics</p><h1>Admin overview</h1></div></div><div className="stats-grid"><StatCard title="Total users" value="1,284" icon={Users}/><StatCard title="Operators" value="86" icon={Sprout}/><StatCard title="Total batches" value="214" icon={Boxes}/><StatCard title="Revenue" value="৳1.04M" icon={WalletCards}/></div><section className="dashboard-panel chart-panel"><div className="panel-heading"><div><p>Revenue by category</p><h2>Marketplace performance</h2></div></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={chart} margin={{left:-10,right:10}}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="revenue" fill="#3f7d55" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></div></section></div>;
}
