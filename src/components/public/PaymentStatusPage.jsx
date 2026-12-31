"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, CirclePause, CircleX } from "lucide-react";
import { toast } from "sonner";
import PublicLayout from "@/components/public/PublicLayout";
import { useSession } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api-contract";

const icons = { success: CheckCircle2, fail: CircleX, cancel: CirclePause };

const copy = {
  success: { eyebrow: "Stripe checkout", title: "Checking your payment", detail: "We’re confirming your payment status with the server." },
  fail: { eyebrow: "Payment unsuccessful", title: "Nothing was charged", detail: "Your payment could not be completed. You can safely try again." },
  cancel: { eyebrow: "Checkout cancelled", title: "Nothing was charged", detail: "You cancelled the payment, so your order was not placed. You can return to the harvest and try again." },
  unverified: { eyebrow: "Payment not confirmed", title: "We couldn’t confirm your payment", detail: "Check My Orders in a few minutes before paying again." },
};

function describe(order) {
  const summary = `${order.batchTitle} · ${order.quantityKg} kg · ৳${Number(order.totalAmount).toLocaleString()}`;
  if (order.paymentStatus === "refund_pending") {
    return { eyebrow: "Refund pending", title: "Sold out — refund pending", detail: `${summary}. This batch became unavailable while you were paying, so your order was cancelled and your payment is waiting to be refunded.` };
  }
  if (order.paymentStatus === "paid") return { eyebrow: "Payment verified", title: "Your pre-order is confirmed", detail: summary };
  return copy.unverified;
}

export default function PaymentStatusPage({ status }) {
  const router = useRouter();
  const params = useSearchParams();
  const { data: session, isPending } = useSession();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const sessionId = params.get("session_id");
  const paymentQuery = params.toString();
  const role = session?.user?.role;
  const batchId = order?.batchId || params.get("batchId");

  useEffect(() => {
    if (isPending) return;
    if (!role) {
      const currentPath = `/payment/${status}${paymentQuery ? `?${paymentQuery}` : ""}`;
      router.replace(`/login?callbackURL=${encodeURIComponent(currentPath)}`);
    } else if (role !== "user") {
      router.replace(role === "admin" ? "/dashboard/admin" : "/dashboard/operator");
    }
  }, [isPending, role, router, status, paymentQuery]);

  useEffect(() => {
    if (role !== "user") return;
    if (status !== "success") {
      toast.error(status === "cancel" ? "Payment cancelled." : "Payment was not completed.", { id: "payment" });
      return;
    }
    if (!sessionId) return;
    const controller = new AbortController();
    apiRequest(`/api/payments/stripe/session?session_id=${encodeURIComponent(sessionId)}`, { authenticated: true, signal: controller.signal })
      .then((result) => {
        setOrder(result.order);
        if (result.order.paymentStatus === "paid") toast.success("Payment successful. Your pre-order is confirmed.", { id: "payment" });
        else toast.warning(describe(result.order).title, { id: "payment" });
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") setError(requestError.message);
      });
    return () => controller.abort();
  }, [status, sessionId, role]);

  if (isPending || role !== "user") return <div className="loading-screen"><span className="loading-mark"></span><p>Verifying your account…</p></div>;

  const unverified = params.get("reason") === "unverified" || (status === "success" && (error || !sessionId));
  const content = order ? describe(order) : unverified ? copy.unverified : copy[status];
  const confirmed = order?.paymentStatus === "paid";
  const Icon = order && !confirmed ? CirclePause : icons[status];

  return (
    <PublicLayout>
      <section className="payment-page">
        <div className={`payment-card ${confirmed ? "success" : ""}`}>
          <Icon size={54} />
          <p className="eyebrow">{content.eyebrow}</p>
          <h1>{content.title}</h1>
          <p>{content.detail}</p>
          {order && <p className="transaction-reference">Transaction ID: <strong>{order.tranId}</strong></p>}
          <div className="payment-actions">
            <Link className="button button-primary" href="/dashboard/user/orders">View my orders</Link>
            {batchId
              ? <Link className="button button-ghost" href={`/batches/${batchId}`}>Back to batch</Link>
              : <Link className="button button-ghost" href="/batches">Browse harvests</Link>}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
