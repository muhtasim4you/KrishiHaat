"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { BarChart3, Boxes, ChevronLeft, ClipboardList, CreditCard, LayoutDashboard, Leaf, Menu, PackagePlus, Sprout, UserRound, Users, Wheat, X } from "lucide-react";
import { useSession } from "@/lib/auth-client";

const menus = {
  user: [
    ["Overview", "/dashboard/user", LayoutDashboard],
    ["My Orders", "/dashboard/user/orders", ClipboardList],
    ["Payments", "/dashboard/user/payments", CreditCard],
  ],
  operator: [
    ["Overview", "/dashboard/operator", LayoutDashboard],
    ["Add a Batch", "/dashboard/operator/add-batch", PackagePlus],
    ["My Batches", "/dashboard/operator/my-batches", Wheat],
  ],
  admin: [
    ["Overview", "/dashboard/admin", LayoutDashboard],
    ["Manage Crops", "/dashboard/admin/crops", Sprout],
    ["Manage Users", "/dashboard/admin/users", Users],
    ["All Batches", "/dashboard/admin/batches", Boxes],
    ["Transactions", "/dashboard/admin/transactions", CreditCard],
  ],
};

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, isPending } = useSession();
  const [open, setOpen] = useState(false);
  const roleParam = searchParams.get("role");
  const role = session?.user?.role || (["user","operator","admin"].includes(roleParam) ? roleParam : "user");
  const user = session?.user || { name: `${role[0].toUpperCase()}${role.slice(1)} Preview`, email: `${role}@krishihaat.test`, role };

  useEffect(() => {
    if (!isPending && !session && pathname.startsWith("/dashboard") && !pathname.includes("?")) {
      // Demo mode keeps private routes visible; production authentication will redirect here.
    }
  }, [isPending, session, pathname]);

  if (role === "operator" && pathname.startsWith("/dashboard/admin")) router.replace("/dashboard/operator");
  if (role === "admin" && pathname.startsWith("/dashboard/user")) router.replace("/dashboard/admin");
  if (role === "admin" && pathname.startsWith("/dashboard/operator")) router.replace("/dashboard/admin");

  return (
    <div className="dashboard-shell">
      <aside className={`dashboard-sidebar ${open ? "open" : ""}`}>
        <div className="dashboard-brand"><Link href="/" className="brand"><span className="brand-mark"><Leaf size={20}/></span><span>Krishi<span>Haat</span></span></Link><button onClick={() => setOpen(false)}><X size={20}/></button></div>
        <div className="dashboard-role"><span>{role}</span></div>
        <nav className="dashboard-nav">
          {menus[role]?.map(([label, href, Icon]) => <Link href={href} key={href} className={pathname === href ? "active" : ""}><Icon size={18}/><span>{label}</span></Link>)}
          <Link href="/dashboard/profile" className={pathname === "/dashboard/profile" ? "active" : ""}><UserRound size={18}/><span>Profile</span></Link>
        </nav>
        <Link href="/" className="back-home"><ChevronLeft size={17}/> Back to website</Link>
      </aside>
      {open && <button className="sidebar-overlay" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <div className="dashboard-workspace">
        <header className="dashboard-topbar">
          <button className="dashboard-menu" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={21}/></button>
          <div className="dashboard-account"><div><strong>{user.name}</strong><span>{role}</span></div>{user.image ? <img src={user.image} alt="" /> : <span className="avatar-fallback">{user.name?.[0] || "K"}</span>}</div>
        </header>
        <main className="dashboard-main">{children}</main>
      </div>
    </div>
  );
}
