"use client";

import { useCallback, useEffect, useState } from "react";
import { API_BASE_URL, apiRequest } from "@/lib/api-contract";

export function useApiData(path, fallback, { authenticated = false, dataKey } = {}) {
  const [revision, setRevision] = useState(0);
  const [state, setState] = useState({ path: null, data: fallback, error: null });
  const refresh = useCallback(() => setRevision((value) => value + 1), []);

  useEffect(() => {
    if (!API_BASE_URL) return;
    const controller = new AbortController();
    apiRequest(path, { authenticated, signal: controller.signal })
      .then((result) => setState({ path, data: dataKey ? result[dataKey] || result : result, error: null }))
      .catch((error) => {
        if (error.name !== "AbortError") setState({ path, data: fallback, error: error.message });
      });
    return () => controller.abort();
  }, [path, authenticated, fallback, dataKey, revision]);

  const current = state.path === path;
  // Never present sample rows as real data when the live API fails.
  const unavailable = Array.isArray(fallback) ? [] : fallback;
  return {
    data: !current ? fallback : state.error ? unavailable : state.data,
    error: current ? state.error : null,
    loading: Boolean(API_BASE_URL && !current),
    refresh,
  };
}
