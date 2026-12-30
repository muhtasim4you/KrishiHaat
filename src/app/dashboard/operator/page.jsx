import Link from "next/link";
import StatCard from "@/components/dashboard/StatCard";
import { Boxes, PackageCheck, ShoppingBasket, WalletCards } from "lucide-react";

export default function OperatorDashboard() {
  return <div>
    <div className="verification-banner"><div><strong>Your account is waiting for admin verification.</strong><p>You can create batches after you are verified.</p></div><span>Pending</span></div>
    <div className="dashboard-heading"><div><p>Operator dashboard</p><h1>Farm overview</h1></div><Link className="button button-primary" href="/dashboard/operator/add-batch">Add batch</Link></div>
    <div className="stats-grid"><StatCard title="Total batches" value="4" icon={Boxes}/><StatCard title="Open batches" value="3" icon={PackageCheck}/><StatCard title="Kg sold" value="2,450" icon={ShoppingBasket}/><StatCard title="Revenue" value="৳286,400" icon={WalletCards}/></div>
  </div>;
}
