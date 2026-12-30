import PublicLayout from "@/components/public/PublicLayout";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function PaymentSuccessPage() {
  return <PublicLayout><section className="payment-page"><div className="payment-card success"><CheckCircle2 size={54}/><p className="eyebrow">Stripe payment complete</p><h1>Your pre-order is confirmed</h1><p>Rajshahi Himsagar Mango · 12 kg · ৳1,600</p><div className="payment-actions"><Link className="button button-primary" href="/dashboard/user/orders">View my orders</Link><Link className="button button-ghost" href="/batches">Browse more harvests</Link></div></div></section></PublicLayout>;
}
