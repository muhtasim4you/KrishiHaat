"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";

export default function DashboardIndexPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (isPending) return;
    if (!session) {
      router.replace("/login?callbackURL=/dashboard");
      return;
    }
    const role = session.user.role;
    router.replace(role === "admin" ? "/dashboard/admin" : role === "operator" ? "/dashboard/operator" : "/dashboard/user");
  }, [isPending, session, router]);

  return <div className="loading-screen"><span className="loading-mark"></span><p>Opening your dashboard…</p></div>;
}
