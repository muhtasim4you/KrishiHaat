"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
  const { data: session, isPending } = useSession();
  const [open, setOpen] = useState(false);
  const role = session?.user?.role || "user";
  const user = session?.user;
  const ownDashboard = role === "admin" ? "/dashboard/admin" : role === "operator" ? "/dashboard/operator" : "/dashboard/user";
  const requiredRole = pathname.startsWith("/dashboard/admin")
    ? "admin"
    : pathname.startsWith("/dashboard/operator")
      ? "operator"
      : pathname.startsWith("/dashboard/user")
        ? "user"
        : null;

  useEffect(() => {
    if (isPending) return;
    if (!session) {
      router.replace(`/login?callbackURL=${encodeURIComponent(pathname)}`);
      return;
    }
    if (requiredRole && role !== requiredRole) router.replace(ownDashboard);
  }, [isPending, session, pathname, requiredRole, role, ownDashboard, router]);

  if (isPending || !session || (requiredRole && role !== requiredRole)) {
    return <div className="loading-screen"><span className="loading-mark"></span><p>Checking your account…</p></div>;
  }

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
