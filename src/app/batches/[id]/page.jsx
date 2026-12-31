"use client";

import { use, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import PublicLayout from "@/components/public/PublicLayout";
import { batches, districts } from "@/data/krishihaat";
import { useSession } from "@/lib/auth-client";
import { CalendarDays, MapPin, ShieldCheck, Store } from "lucide-react";
import { toast } from "sonner";
import { API_BASE_URL, apiRequest } from "@/lib/api-contract";

export default function BatchDetailsPage({ params }) {
  const resolvedParams = use(params);
  const demoBatch = batches.find((item) => item.id === resolvedParams.id);
  const [remoteState, setRemoteState] = useState(null);
  const { data: session } = useSession();
  const router = useRouter();
  const [enteredQuantity, setQuantity] = useState(null);
  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!API_BASE_URL) return;
    const controller = new AbortController();
    apiRequest(`/api/batches/${resolvedParams.id}`, { signal: controller.signal })
      .then((result) => setRemoteState({ batch: result.batch || result, error: null }))
      .catch((error) => {
        if (error.name !== "AbortError") setRemoteState({ batch: null, error: error.message, status: error.status });
      });
    return () => controller.abort();
  }, [resolvedParams.id]);
  const batch = API_BASE_URL ? remoteState?.batch : demoBatch;
  const quantity = enteredQuantity ?? batch?.minOrderKg ?? 1;
  const loadingBatch = Boolean(API_BASE_URL && !remoteState);

  const soldOut = batch?.availableKg <= 0;
  const harvestPassed = batch ? new Date(batch.harvestDate) < new Date() : false;
  const role = session?.user?.role || "guest";
  const user = session?.user;
  const total = useMemo(() => (Number(quantity) || 0) * (batch?.pricePerKg || 0) + (batch?.deliveryCharge || 0), [quantity, batch]);
  const quantityError = !batch ? "" : !Number.isInteger(Number(quantity)) ? "Quantity must be a whole number." : Number(quantity) < batch.minOrderKg ? `Minimum order is ${batch.minOrderKg} kg.` : Number(quantity) > batch.availableKg ? `Only ${batch.availableKg} kg is available.` : "";

  if (loadingBatch) return <PublicLayout><div className="loading-screen"><span className="loading-mark"></span><p>Loading harvest details…</p></div></PublicLayout>;
  if (!batch && (!API_BASE_URL || remoteState.status === 404)) notFound();
  if (!batch) return <PublicLayout><div className="empty-state not-found"><h1>Harvest details unavailable</h1><p>{remoteState.error}</p><Link className="button button-primary" href="/batches">Back to harvests</Link></div></PublicLayout>;

  async function checkout(event) {
    event.preventDefault();
    if (busy || quantityError) return quantityError && toast.error(quantityError);
    if (!phone || !district || !address) return toast.error("Complete all delivery details.");
    if (!API_BASE_URL) return toast.error("Order checkout is unavailable until the backend API is configured.");
    setBusy(true);
    try {
      const result = await apiRequest("/api/orders", {
        method: "POST",
        authenticated: true,
        body: JSON.stringify({
          batchId: batch.id || batch._id,
          quantityKg: Number(quantity),
          buyerPhone: phone,
          deliveryDistrict: district,
          deliveryAddress: address,
        }),
      });
      const checkoutUrl = result.checkoutUrl || result.url;
      if (!checkoutUrl) throw new Error("The server did not return a Stripe Checkout URL.");
      window.location.href = checkoutUrl;
    } catch (error) {
      setBusy(false);
      toast.error(error.message || "Could not start Stripe Checkout.");
    }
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
                <span><MapPin size={18} /> {batch.district}</span><span>Minimum order: {batch.minOrderKg} kg</span><span>Delivery: ৳{batch.deliveryCharge}</span><span><CalendarDays size={18} /> Harvest {new Date(batch.harvestDate).toLocaleDateString("en-BD")}</span>
              </div>
              <div className="availability"><div><span>Pre-ordered {progress}%</span><strong>{batch.availableKg.toLocaleString()} of {batch.totalKg.toLocaleString()} kg available</strong></div><div className="progress-track"><span style={{ width: `${progress}%` }} /></div></div>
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
                <label><span>Quantity (kg)</span><input type="number" step="1" min={batch.minOrderKg} max={batch.availableKg} value={quantity} onChange={(event) => setQuantity(event.target.value)} /></label>
                {quantityError && <p className="input-error">{quantityError}</p>}
                <div className="price-summary"><div><span>{quantity || 0} kg × ৳{batch.pricePerKg}</span><strong>৳{(Number(quantity) || 0) * batch.pricePerKg}</strong></div><div><span>Delivery</span><strong>৳{batch.deliveryCharge}</strong></div><div className="total"><span>Total</span><strong>৳{total}</strong></div></div>
                <button className="button button-primary button-full" type="submit" disabled={busy || !preorderAllowed || Boolean(quantityError)}>{busy ? "Opening Stripe…" : "Pre-order Now"}</button>
              </form>
            )}
            <div className="farm-summary"><span className="farm-icon"><Store size={20} /></span><div><small>Sold by</small><strong>{batch.farmName}</strong><span><ShieldCheck size={14} /> {batch.operatorName} · {batch.district}</span></div></div>
          </aside>
        </div>
      </section>
    </PublicLayout>
  );
}
