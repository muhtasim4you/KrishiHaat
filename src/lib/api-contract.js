export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";

export async function apiRequest(path, options = {}) {
  const token = options.token;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || "The request could not be completed.");
  }
  return response.json();
}
