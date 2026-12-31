"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, RefreshCw, Sprout, WalletCards, Truck } from "lucide-react";
import { batches, crops as demoCrops } from "@/data/krishihaat";
import { API_BASE_URL, apiRequest } from "@/lib/api-contract";
import { useApiData } from "@/lib/use-api-data";
import BatchCard from "./BatchCard";

export default function HomePage() {
  const previewBatches = batches
    .filter((batch) => batch.status === "open" && batch.availableKg > 0)
    .sort((a, b) => new Date(a.harvestDate) - new Date(b.harvestDate))
    .slice(0, 6);
  const [remoteState, setRemoteState] = useState({ loading: Boolean(API_BASE_URL), data: [], error: null });
  const [revision, setRevision] = useState(0);
  const { data: crops, error: cropsError, loading: cropsLoading } = useApiData("/api/crops", demoCrops, { dataKey: "crops" });
  const activeCrops = cropsLoading ? [] : crops.filter((crop) => crop.isActive);

  useEffect(() => {
    if (!API_BASE_URL) return;
    const controller = new AbortController();
    apiRequest("/api/batches?limit=6&sort=soonest&availableOnly=true", { signal: controller.signal })
      .then((result) => {
        if (!Array.isArray(result?.batches)) throw new Error("The harvest list response was invalid.");
        const available = result.batches
          .filter((batch) => batch.status === "open" && Number(batch.availableKg) > 0)
          .sort((a, b) => new Date(a.harvestDate) - new Date(b.harvestDate))
          .slice(0, 6);
        setRemoteState({ loading: false, data: available, error: null });
      })
      .catch((error) => {
        if (error.name !== "AbortError") setRemoteState({ loading: false, data: [], error: error.message });
      });
    return () => controller.abort();
  }, [revision]);

  const openBatches = API_BASE_URL ? remoteState.data : previewBatches;
  function retryBatches() {
    setRemoteState({ loading: true, data: [], error: null });
    setRevision((value) => value + 1);
  }

  return (
    <>
      <section className="hero">
        <div className="hero-pattern" />
        <motion.div className="container hero-grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <motion.div className="hero-copy" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65 }}>
            <div className="eyebrow"><Sprout size={16} /> Bangladesh&apos;s harvest marketplace</div>
            <h1>Pre-order this season&apos;s harvest, <em>straight from the farmer.</em></h1>
            <p>Reserve fresh produce before harvest and build a clearer, fairer supply chain from field to family.</p>
            <div className="hero-actions">
              <Link className="button button-primary button-large" href="/batches">Browse Harvests <ArrowRight size={18} /></Link>
              <Link className="button button-light button-large" href="/register">Sell Your Harvest</Link>
            </div>
            <div className="hero-proof"><BadgeCheck size={18} /> Verified farmer groups <span /> Secure Stripe payments</div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <div className="hero-image-frame">
              <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=88" alt="Fresh produce in a green farm landscape" />
              <div className="harvest-note"><span>Next harvest</span><strong>1,240 kg</strong><small>Rajshahi Himsagar Mango</small></div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div><p className="eyebrow">Fresh from the field</p><h2>Open harvest batches</h2></div>
            <Link href="/batches" className="text-link">View all batches <ArrowRight size={16} /></Link>
          </div>
          {remoteState.loading ? (
            <div className="batch-grid" aria-label="Loading harvest batches">
              {Array.from({ length: 3 }, (_, index) => <div className="batch-skeleton" key={index} />)}
            </div>
          ) : remoteState.error ? (
            <div className="empty-state">
              <h2>Harvests are temporarily unavailable</h2>
              <p>{remoteState.error}</p>
              <button className="button button-primary" onClick={retryBatches}>
                <RefreshCw size={16} /> Try again
              </button>
            </div>
          ) : openBatches.length ? (
            <div className="batch-grid">{openBatches.map((batch, index) => <BatchCard key={batch.id || batch._id} batch={batch} index={index} />)}</div>
          ) : (
            <div className="empty-state">
              <h2>No open harvests right now</h2>
              <p>Please check back soon or browse all batches.</p>
              <Link href="/batches" className="button button-primary">Browse all batches</Link>
            </div>
          )}
        </div>
      </section>

      <section className="section steps-section">
        <div className="container">
          <div className="section-heading centered"><div><p className="eyebrow">Simple and transparent</p><h2>How KrishiHaat works</h2></div></div>
          <div className="steps-grid">
            {[
              ["01", "Choose a harvest", "Browse open batches by crop, district or harvest date.", Sprout],
              ["02", "Pre-order in kg", "Choose the quantity that fits your family or business.", ShoppingIcon],
              ["03", "Pay securely", "Complete checkout safely with Stripe.", WalletCards],
              ["04", "Get it delivered", "Receive the harvest after dispatch and fulfilment.", Truck],
            ].map(([number, title, text, Icon]) => (
              <motion.div className="step-card" key={number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <span className="step-number">{number}</span><div className="step-icon"><Icon size={24} /></div><h3>{title}</h3><p>{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section crop-section">
        <div className="container crop-layout">
          <div className="crop-copy">
            <p className="eyebrow">Crops in season</p>
            <h2>Know what&apos;s growing near you</h2>
            <p>Explore seasonal produce while you track each harvest from district to delivery.</p>
            <Link href="/batches" className="button button-primary">Explore crops <ArrowRight size={17} /></Link>
          </div>
          <div className="crop-grid">
            {!activeCrops.length && <p>{cropsLoading ? "Loading crops…" : cropsError ? "Crops are temporarily unavailable." : "No crops in season right now."}</p>}
            {activeCrops.map((crop) => (
              <Link href={`/batches?search=${encodeURIComponent(crop.name)}`} className="crop-card" key={crop.id || crop._id}>
                <img src={crop.image} alt={crop.name} />
                <div><h3>{crop.name}</h3><span>{crop.category} · {crop.season}</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ShoppingIcon({ size = 24 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h7.78a2 2 0 0 0 1.95-1.57L20 7H5.12"/></svg>;
}
