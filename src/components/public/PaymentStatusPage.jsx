"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import PublicLayout from "@/components/public/PublicLayout";
import { useSession } from "@/lib/auth-client";
import { API_BASE_URL, apiRequest } from "@/lib/api-contract";
import { CheckCircle2, CirclePause, CircleX } from "lucide-react";

const icons = {
  success: CheckCircle2,
  fail: CircleX,
  cancel: CirclePause,
};

const copy = {
  success: { eyebrow: "Stripe checkout", title: "Checking your payment", detail: "We’re confirming your payment status with the server." },
  fail: { eyebrow: "Payment unsuccessful", title: "Nothing was charged", detail: "Your payment could not be completed. You can safely try again." },
  cancel: { eyebrow: "Checkout cancelled", title: "Your order was not completed", detail: "No charge was made. You can return to the harvest and try again." },
};

export default function PaymentStatusPage({ status }) {
  const router = useRouter();
  const params = useSearchParams();
  const { data: session, isPending } = useSession();
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const Icon = icons[status];
  const sessionId = params.get("session_id");
  const orderId = params.get("orderId");
  const paymentQuery = params.toString();
  const batchId = result?.batchId || params.get("batchId");

  useEffect(() => {
    if (isPending) return;
    if (!session) {
      const currentPath = `/payment/${status}${paymentQuery ? `?${paymentQuery}` : ""}`;
      router.replace(`/login?callbackURL=${encodeURIComponent(currentPath)}`);
      return;
    }
    if (session.user.role !== "user") {
      const target = session.user.role === "admin" ? "/dashboard/admin" : "/dashboard/operator";
      router.replace(target);
    }
  }, [isPending, session, router, status, paymentQuery]);

  useEffect(() => {
    if (status !== "success" || !API_BASE_URL || (!sessionId && !orderId) || !session) return;
    const controller = new AbortController();
    const search = new URLSearchParams();
    if (sessionId) search.set("session_id", sessionId);
    if (orderId) search.set("orderId", orderId);
    apiRequest(`/api/payments/stripe/session?${search}`, { authenticated: true, signal: controller.signal })
      .then((response) => setResult(response.order || response))
      .catch((requestError) => {
        if (requestError.name !== "AbortError") setError(requestError.message);
      });
    return () => controller.abort();
  }, [status, sessionId, orderId, session]);

  if (isPending || !session || session.user.role !== "user") return <div className="loading-screen"><span className="loading-mark"></span><p>Verifying your account…</p></div>;
  const needsConfirmation = status === "success" && !result;
  const heading = status === "success" && result
    ? result.paymentStatus === "refund_pending" ? "Batch no longer available — refund pending" : "Your pre-order is confirmed"
    : copy[status].title;
  const detail = status === "success" && result
    ? `${result.batchTitle} · ${result.quantityKg} kg · ৳${Number(result.totalAmount).toLocaleString()}`
    : status === "success" && error
      ? error
      : status === "success" && !API_BASE_URL
        ? "This frontend preview does not process payments. Configure the Express API to verify Stripe Checkout."
        : status === "success" && !sessionId && !orderId
          ? "We haven’t received a Stripe session reference. Your order can only be confirmed by the payment server."
          : copy[status].detail;

  return <PublicLayout><section className="payment-page"><div className={`payment-card ${status === "success" && result?.paymentStatus !== "refund_pending" ? "success" : ""}`}><Icon size={54}/><p className="eyebrow">{status === "success" && result ? "Payment verified" : copy[status].eyebrow}</p><h1>{heading}</h1><p>{detail}</p>{status === "success" && result?.tranId && <p className="transaction-reference">Transaction ID: <strong>{result.tranId}</strong></p>}<div className="payment-actions"><Link className="button button-primary" href="/dashboard/user/orders">View my orders</Link>{status === "success" && batchId ? <Link className="button button-ghost" href={`/batches/${batchId}`}>Back to batch</Link> : <Link className="button button-ghost" href="/batches">Browse harvests</Link>}</div>{needsConfirmation && API_BASE_URL && !error && <small className="payment-waiting">Waiting for the payment confirmation from the server…</small>}</div></section></PublicLayout>;
}
