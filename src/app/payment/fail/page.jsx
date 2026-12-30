import PublicLayout from "@/components/public/PublicLayout";
import Link from "next/link";
import { CircleX } from "lucide-react";
export default function PaymentFailPage(){return <PublicLayout><section className="payment-page"><div className="payment-card"><CircleX size={54}/><p className="eyebrow">Payment unsuccessful</p><h1>Nothing was charged</h1><p>Your payment could not be completed. You can safely try again.</p><Link className="button button-primary" href="/batches">Back to harvests</Link></div></section></PublicLayout>}
