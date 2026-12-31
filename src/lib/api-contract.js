import { batches as demoBatchSource } from "@/data/krishihaat";

export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");

export async function getAuthToken() {
  const response = await fetch("/api/auth/token", { credentials: "include" });
  if (!response.ok) throw new Error("Your session expired. Please sign in again.");
  const result = await response.json();
  if (!result.token) throw new Error("Could not verify your session.");
  return result.token;
}

export async function apiRequest(path, options = {}) {
  const { token: suppliedToken, authenticated = false, headers: extraHeaders, ...requestOptions } = options;
  const token = suppliedToken || (authenticated ? await getAuthToken() : undefined);
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...requestOptions,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...extraHeaders,
    },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw Object.assign(new Error(body.message || "The request could not be completed."), { status: response.status });
  }
  if (response.status === 204) return null;
  const body = await response.text();
  return body ? JSON.parse(body) : null;
}

export function getDemoBatches(searchParams, limit = 9) {
  let result = demoBatchSource.filter((batch) => batch.status === "open");
  const search = searchParams.get("search")?.trim().toLowerCase();
  const category = searchParams.get("category");
  const district = searchParams.get("district");
  const sort = searchParams.get("sort");
  const page = Math.max(1, Number(searchParams.get("page") || 1));

  if (search) result = result.filter((batch) => `${batch.title} ${batch.cropName}`.toLowerCase().includes(search));
  if (category) result = result.filter((batch) => batch.category === category);
  if (district) result = result.filter((batch) => batch.district === district);
  if (sort === "price-asc") result.sort((a, b) => a.pricePerKg - b.pricePerKg);
  if (sort === "price-desc") result.sort((a, b) => b.pricePerKg - a.pricePerKg);
  if (sort === "soonest") result.sort((a, b) => new Date(a.harvestDate) - new Date(b.harvestDate));
  return { batches: result.slice((page - 1) * limit, page * limit), total: result.length, page, totalPages: Math.ceil(result.length / limit) };
}
