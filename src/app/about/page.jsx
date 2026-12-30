import PublicLayout from "@/components/public/PublicLayout";
import { Sprout, ShoppingBasket, CreditCard, Truck } from "lucide-react";

export default function AboutPage() {
  return (
    <PublicLayout>
      <section className="page-hero"><div className="container"><p className="eyebrow">Our story</p><h1>A shorter, fairer journey for every harvest.</h1><p>KrishiHaat connects verified farmer groups with city buyers before produce is picked.</p></div></section>
      <section className="section"><div className="container about-grid">
        <div className="about-copy"><p className="eyebrow">Why we exist</p><h2>Cut out the uncertainty, not the harvest.</h2><p>Bangladesh&apos;s freshest produce often passes through several middlemen. We give buyers clear traceability and help farmer groups plan demand before harvest.</p></div>
        <div className="about-values">
          {[["01","Choose a Harvest",Sprout],["02","Pre-order in kg",ShoppingBasket],["03","Pay securely",CreditCard],["04","Get it delivered",Truck]].map(([number,title,Icon]) => <div key={number}><span>{number}</span><Icon size={22}/><h3>{title}</h3></div>)}
        </div>
      </div></section>
    </PublicLayout>
  );
}
