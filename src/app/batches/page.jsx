"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PublicLayout from "@/components/public/PublicLayout";
import BatchCard from "@/components/public/BatchCard";
import { districts } from "@/data/krishihaat";
import { Search } from "lucide-react";
import { toast } from "sonner";
import { API_BASE_URL, apiRequest, getDemoBatches } from "@/lib/api-contract";

export default function BatchesPage() {
  const router = useRouter();
  const params = useSearchParams();
  const paramsKey = params.toString();
  const [search, setSearch] = useState(params.get("search") || "");
  const [remoteState, setRemoteState] = useState(null);
  const query = useMemo(() => new URLSearchParams(paramsKey), [paramsKey]);
  const category = query.get("category") || "";
  const district = query.get("district") || "";
  const sort = query.get("sort") || "";
  const page = Math.max(1, Number(query.get("page") || 1));

  useEffect(() => {
    if (!API_BASE_URL) return;
    const controller = new AbortController();
    apiRequest(`/api/batches?${paramsKey}${paramsKey ? "&" : ""}limit=9`, { signal: controller.signal })
      .then((result) => setRemoteState({ key: paramsKey, data: result, error: null }))
      .catch((error) => {
        if (error.name !== "AbortError") {
          setRemoteState({ key: paramsKey, data: null, error: error.message });
          toast.error(error.message);
        }
      });
    return () => controller.abort();
  }, [paramsKey]);

  function updateParams(next) {
    const values = new URLSearchParams(paramsKey);
    Object.entries(next).forEach(([key, value]) => value ? values.set(key, value) : values.delete(key));
    values.set("page", "1");
    router.push(`/batches?${values.toString()}`);
  }

  const perPage = 9;
  const demoResults = useMemo(() => getDemoBatches(query, perPage), [query]);
  const apiResults = remoteState?.key === paramsKey ? remoteState.data : null;
  const requestError = remoteState?.key === paramsKey ? remoteState.error : null;
  const current = API_BASE_URL ? apiResults?.batches || [] : demoResults.batches;
  const totalPages = API_BASE_URL ? apiResults?.totalPages || 1 : demoResults.totalPages;
  const loading = Boolean(API_BASE_URL && !apiResults && !requestError);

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
            <select value={sort} onChange={(event) => updateParams({ sort: event.target.value })}><option value="">Newest</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option><option value="soonest">Harvest: Soonest</option></select>
          </div>
          {loading ? <div className="batch-grid">{Array.from({ length: 3 }, (_, index) => <div className="batch-skeleton" key={index} />)}</div> : requestError ? <div className="empty-state"><h2>Harvests are temporarily unavailable</h2><p>{requestError}</p><button className="button button-primary" onClick={() => window.location.reload()}>Try again</button></div> : current.length ? <div className="batch-grid">{current.map((batch, index) => <BatchCard batch={batch} index={index} key={batch.id || batch._id} />)}</div> : (
            <div className="empty-state"><Search size={32} /><h2>No harvests match those filters</h2><p>Try a different crop, district or search term.</p><button className="button button-primary" onClick={() => router.push("/batches")}>Clear filters</button></div>
          )}
          {totalPages > 1 && <nav className="pagination" aria-label="Batches pagination">
            <button disabled={page <= 1} onClick={() => { const next = new URLSearchParams(paramsKey); next.set("page", String(page - 1)); router.push(`/batches?${next}`); }}>Previous</button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => <button key={number} className={number === page ? "active" : ""} onClick={() => { const next = new URLSearchParams(paramsKey); next.set("page", String(number)); router.push(`/batches?${next}`); }}>{number}</button>)}
            <button disabled={page >= totalPages} onClick={() => { const next = new URLSearchParams(paramsKey); next.set("page", String(page + 1)); router.push(`/batches?${next}`); }}>Next</button>
          </nav>}
        </div>
      </section>
    </PublicLayout>
  );
}
