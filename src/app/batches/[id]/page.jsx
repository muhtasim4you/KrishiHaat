"use client";

import { use, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PublicLayout from "@/components/public/PublicLayout";
import { batches, districts } from "@/data/krishihaat";
import { useSession } from "@/lib/auth-client";
import { CalendarDays, MapPin, ShieldCheck, Store } from "lucide-react";
import { toast } from "sonner";

export default function BatchDetailsPage({ params }) {
  const resolvedParams = use(params);
  const batch = batches.find((item) => item.id === resolvedParams.id);
  const { data: session } = useSession();
  const router = useRouter();
  const [quantity, setQuantity] = useState(batch?.minOrderKg || 1);
  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const soldOut = batch?.availableKg <= 0;
  const harvestPassed = batch ? new Date(batch.harvestDate) < new Date() : false;
  const role = session?.user?.role || "guest";
  const user = session?.user;
  const total = useMemo(() => (Number(quantity) || 0) * (batch?.pricePerKg || 0) + (batch?.deliveryCharge || 0), [quantity, batch]);
  const quantityError = !batch ? "" : !Number.isInteger(Number(quantity)) ? "Quantity must be a whole number." : Number(quantity) < batch.minOrderKg ? `Minimum order is ${batch.minOrderKg} kg.` : Number(quantity) > batch.availableKg ? `Only ${batch.availableKg} kg is available.` : "";

  if (!batch) return <PublicLayout><div className="empty-state not-found"><h1>Harvest batch not found</h1><p>This batch may have moved or been removed.</p><Link className="button button-primary" href="/batches">Back to harvests</Link></div></PublicLayout>;

  function checkout(event) {
    event.preventDefault();
    if (quantityError) return toast.error(quantityError);
    if (!phone || !district || !address) return toast.error("Complete all delivery details.");
    toast.success("Stripe Checkout is ready to connect.");
  }

  function beginPreorder() {
    if (!user) router.push(`/login?callbackURL=/batches/${batch.id}`);
  }

  const preorderAllowed = Boolean(user && role === "user" && !soldOut && batch.status === "open" && !harvestPassed);
  const progress = Math.round(((batch.totalKg - batch.availableKg) / batch.totalKg) * 100);

  return (
    <PublicLayout>
      <section className="detail-shell">
        <div className="container detail-grid">
          <div>
            <div className="detail-image"><img src={batch.image} alt={batch.title} /><span className="crop-pill">{batch.category}</span>{soldOut && <span className="status-badge badge-red sold-out">Sold Out</span>}</div>
            <div className="detail-section">
              <p className="batch-crop">{batch.cropName}</p><h1>{batch.title}</h1><p className="detail-description">{batch.description}</p>
              <div className="detail-meta">
                <span><MapPin size={18} /> {batch.district}</span><span><CalendarDays size={18} /> Harvest {new Date(batch.harvestDate).toLocaleDateString("en-BD")}</span>
              </div>
              <div className="availability"><div><span>Pre-ordered {progress}%</span><strong>{batch.availableKg.toLocaleString()} kg available</strong></div><div className="progress-track"><span style={{ width: `${progress}%` }} /></div></div>
            </div>
          </div>
          <aside className="order-card">
            <div className="order-price"><strong>৳{batch.pricePerKg}</strong><span> / kg</span></div>
            {!user ? (
              <><button className="button button-primary button-full" onClick={beginPreorder}>Pre-order Now</button><p className="order-note">Log in to continue with a buyer account.</p></>
            ) : role !== "user" ? (
              <><button className="button button-disabled button-full" disabled>Pre-order Now</button><p className="order-note">Only buyers can place orders.</p></>
            ) : soldOut || batch.status !== "open" || harvestPassed ? (
              <><button className="button button-disabled button-full" disabled>Pre-order Now</button><p className="order-note">{soldOut ? "This batch is sold out." : harvestPassed ? "The harvest date has passed." : "This batch is no longer open."}</p></>
            ) : (
              <form onSubmit={checkout} className="order-form">
                <label><span>Name</span><input value={user.name || ""} readOnly /></label>
                <label><span>Email</span><input value={user.email || ""} readOnly /></label>
                <label><span>Phone</span><input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+880" /></label>
                <label><span>Delivery district</span><select value={district} onChange={(event) => setDistrict(event.target.value)}><option value="">Select district</option>{districts.map((item) => <option key={item}>{item}</option>)}</select></label>
                <label><span>Delivery address</span><textarea value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Area, road and house" /></label>
                <label><span>Quantity (kg)</span><input type="number" min={batch.minOrderKg} max={batch.availableKg} value={quantity} onChange={(event) => setQuantity(event.target.value)} /></label>
                {quantityError && <p className="field-error">{quantityError}</p>}
                <div className="price-summary"><div><span>{quantity || 0} kg × ৳{batch.pricePerKg}</span><strong>৳{(Number(quantity) || 0) * batch.pricePerKg}</strong></div><div><span>Delivery</span><strong>৳{batch.deliveryCharge}</strong></div><div className="total"><span>Total</span><strong>৳{total}</strong></div></div>
                <button className="button button-primary button-full" type="submit" disabled={!preorderAllowed || Boolean(quantityError)}>Continue to Stripe</button>
              </form>
            )}
            <div className="farm-summary"><span className="farm-icon"><Store size={20} /></span><div><small>Sold by</small><strong>{batch.farmName}</strong><span><ShieldCheck size={14} /> Verified operator · {batch.operatorName}</span></div></div>
          </aside>
        </div>
      </section>
    </PublicLayout>
  );
}
