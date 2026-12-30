"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PublicLayout from "@/components/public/PublicLayout";
import BatchCard from "@/components/public/BatchCard";
import { batches, districts } from "@/data/krishihaat";
import { Search } from "lucide-react";

export default function BatchesPage() {
  const router = useRouter();
  const params = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const category = params.get("category") || "";
  const district = params.get("district") || "";
  const sort = params.get("sort") || "";
  const page = Math.max(1, Number(params.get("page") || 1));

  function updateParams(next) {
    const values = new URLSearchParams(params.toString());
    Object.entries(next).forEach(([key, value]) => value ? values.set(key, value) : values.delete(key));
    values.set("page", "1");
    router.push(`/batches?${values.toString()}`);
  }

  const filtered = useMemo(() => {
    let result = batches.filter((batch) => batch.status === "open");
    if (params.get("search")) result = result.filter((batch) => `${batch.title} ${batch.cropName}`.toLowerCase().includes(params.get("search").toLowerCase()));
    if (category) result = result.filter((batch) => batch.category === category);
    if (district) result = result.filter((batch) => batch.district === district);
    if (sort === "price-asc") result = [...result].sort((a, b) => a.pricePerKg - b.pricePerKg);
    if (sort === "price-desc") result = [...result].sort((a, b) => b.pricePerKg - a.pricePerKg);
    if (sort === "soonest") result = [...result].sort((a, b) => new Date(a.harvestDate) - new Date(b.harvestDate));
    return result;
  }, [params, category, district, sort]);

  const perPage = 9;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = filtered.slice((page - 1) * perPage, page * perPage);

  function submitSearch(event) {
    event.preventDefault();
    updateParams({ search });
  }

  return (
    <PublicLayout>
      <section className="page-hero compact"><div className="container"><p className="eyebrow">Marketplace</p><h1>Harvest batches</h1><p>Reserve produce directly from verified farm groups across Bangladesh.</p></div></section>
      <section className="section batch-list-section">
        <div className="container">
          <div className="batch-toolbar">
            <form className="search-box" onSubmit={submitSearch}><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search batch or crop" /><button type="submit">Search</button></form>
            <select value={category} onChange={(event) => updateParams({ category: event.target.value })}><option value="">All categories</option>{["Fruit","Vegetable","Rice & Grain","Fish","Honey & Dairy","Spice"].map((item) => <option key={item}>{item}</option>)}</select>
            <select value={district} onChange={(event) => updateParams({ district: event.target.value })}><option value="">All districts</option>{districts.map((item) => <option key={item}>{item}</option>)}</select>
            <select value={sort} onChange={(event) => updateParams({ sort: event.target.value })}><option value="">Recommended</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option><option value="soonest">Harvest: Soonest</option></select>
          </div>
          {current.length ? <div className="batch-grid">{current.map((batch, index) => <BatchCard batch={batch} index={index} key={batch.id} />)}</div> : (
            <div className="empty-state"><Search size={32} /><h2>No harvests match those filters</h2><p>Try a different crop, district or search term.</p><button className="button button-primary" onClick={() => router.push("/batches")}>Clear filters</button></div>
          )}
          {totalPages > 1 && <nav className="pagination" aria-label="Batches pagination">
            <button disabled={page <= 1} onClick={() => { const next = new URLSearchParams(params.toString()); next.set("page", String(page - 1)); router.push(`/batches?${next}`); }}>Previous</button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => <button key={number} className={number === page ? "active" : ""} onClick={() => { const next = new URLSearchParams(params.toString()); next.set("page", String(number)); router.push(`/batches?${next}`); }}>{number}</button>)}
            <button disabled={page >= totalPages} onClick={() => { const next = new URLSearchParams(params.toString()); next.set("page", String(page + 1)); router.push(`/batches?${next}`); }}>Next</button>
          </nav>}
        </div>
      </section>
    </PublicLayout>
  );
}
