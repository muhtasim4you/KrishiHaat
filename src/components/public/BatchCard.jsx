"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, PackageCheck, Store } from "lucide-react";

export default function BatchCard({ batch, index = 0 }) {
  const soldOut = batch.availableKg <= 0;
  const batchId = batch.id || batch._id;
  return (
    <motion.article className="batch-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06, duration: 0.45 }} whileHover={{ y: -6 }}>
      <div className="batch-image-wrap">
        <img src={batch.image} alt={batch.title} className="batch-image" />
        {soldOut && <span className="status-badge badge-red sold-out">Sold Out</span>}
        <span className="crop-pill">{batch.category}</span>
      </div>
      <div className="batch-card-body">
        <p className="batch-crop">{batch.cropName}</p>
        <h3>{batch.title}</h3>
        <div className="batch-meta">
          <span><Store size={15} /> {batch.farmName}</span>
          <span><MapPin size={15} /> {batch.district}</span>
          <span><CalendarDays size={15} /> {new Date(batch.harvestDate).toLocaleDateString("en-BD", { month: "short", day: "numeric", year: "numeric" })}</span>
        </div>
        <div className="batch-card-foot">
          <div>
            <strong>৳{batch.pricePerKg}</strong><span> / kg</span>
            <small><PackageCheck size={14} /> {batch.availableKg.toLocaleString()} kg available</small>
          </div>
          <Link className="button button-outline" href={`/batches/${batchId}`}>View Details</Link>
        </div>
      </div>
    </motion.article>
  );
}
