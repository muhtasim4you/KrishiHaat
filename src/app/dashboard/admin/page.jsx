"use client";

import StatCard from "@/components/dashboard/StatCard";
import { Boxes, Sprout, Users, WalletCards } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useApiData } from "@/lib/use-api-data";

const demoChart = [
  { name:"Fruit", revenue: 420000 },{ name:"Rice", revenue: 280000 },{ name:"Fish", revenue: 190000 },{ name:"Honey", revenue: 150000 },
];
const demoStats = { totalUsers:1284, totalOperators:86, pendingOperators:8, totalBatches:214, totalRevenue:1040000, revenueByCategory:demoChart };

export default function AdminDashboard() {
  const { data: stats, error, loading } = useApiData("/api/admin/stats", demoStats, { authenticated:true });
  const chart = loading || error ? [] : stats.revenueByCategory || [];
  return <div><div className="dashboard-heading"><div><p>Platform analytics</p><h1>Admin overview</h1></div></div>{error&&<p className="form-alert">{error}</p>}<div className="stats-grid"><StatCard title="Total users" value={loading||error?"—":Number(stats.totalUsers).toLocaleString()} icon={Users}/><StatCard title={loading || error ? "Operators" : `Operators · ${stats.pendingOperators||0} pending`} value={loading||error?"—":Number(stats.totalOperators).toLocaleString()} icon={Sprout}/><StatCard title="Total batches" value={loading||error?"—":Number(stats.totalBatches).toLocaleString()} icon={Boxes}/><StatCard title="Revenue" value={loading||error?"—":`৳${Number(stats.totalRevenue).toLocaleString()}`} icon={WalletCards}/></div><section className="dashboard-panel chart-panel"><div className="panel-heading"><div><p>Revenue by category</p><h2>Marketplace performance</h2></div></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={chart} margin={{left:-10,right:10}}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="revenue" fill="#3f7d55" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></div></section></div>;
}
