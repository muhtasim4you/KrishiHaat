"use client";

import Link from "next/link";
import StatCard from "@/components/dashboard/StatCard";
import { Boxes, PackageCheck, ShoppingBasket, WalletCards } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { useApiData } from "@/lib/use-api-data";

const demoStats = { totalBatches:4, openBatches:3, totalKgSold:2450, totalRevenue:286400 };

export default function OperatorDashboard() {
  const { data: session } = useSession();
  const { data: stats, error, loading } = useApiData("/api/operator/stats", demoStats, { authenticated:true });
  const verified = Boolean(session?.user?.isVerified);
  return <div>
    {!verified && <div className="verification-banner"><div><strong>Your account is waiting for admin verification.</strong><p>You can create batches after you are verified.</p></div><span>Pending</span></div>}
    <div className="dashboard-heading"><div><p>Operator dashboard</p><h1>Farm overview</h1></div>{verified && <Link className="button button-primary" href="/dashboard/operator/add-batch">Add batch</Link>}</div>
    {error && <p className="form-alert">{error}</p>}
    <div className="stats-grid"><StatCard title="Total batches" value={loading||error?"—":stats.totalBatches} icon={Boxes}/><StatCard title="Open batches" value={loading||error?"—":stats.openBatches} icon={PackageCheck}/><StatCard title="Kg sold" value={loading||error?"—":Number(stats.totalKgSold).toLocaleString()} icon={ShoppingBasket}/><StatCard title="Revenue" value={loading||error?"—":`৳${Number(stats.totalRevenue).toLocaleString()}`} icon={WalletCards}/></div>
  </div>;
}
