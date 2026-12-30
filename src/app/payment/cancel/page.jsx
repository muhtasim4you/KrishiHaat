import PublicLayout from "@/components/public/PublicLayout";
import Link from "next/link";
import { CirclePause } from "lucide-react";
export default function PaymentCancelPage(){return <PublicLayout><section className="payment-page"><div className="payment-card"><CirclePause size={54}/><p className="eyebrow">Checkout cancelled</p><h1>Your order was not completed</h1><p>No charge was made. The batch is still available.</p><Link className="button button-primary" href="/batches">Back to harvests</Link></div></section></PublicLayout>}
