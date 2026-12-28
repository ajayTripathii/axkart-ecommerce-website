function resolveAdminApiBase() {
  const raw = String(import.meta.env.VITE_API_URL || "")
    .trim()
    .replace(/\/+$/, "");

  if (typeof window === "undefined") return raw || "http://localhost:5001";

  const isLocalBrowser = ["localhost", "127.0.0.1", "::1"].includes(
    window.location.hostname,
  );
  const isLocalTarget = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(
    raw || "http://localhost:5001",
  );

  if (isLocalTarget && (!isLocalBrowser || import.meta.env.PROD)) {
    return "";
  }
  if (window.location.protocol === "https:" && raw.startsWith("http://")) {
    return raw.replace(/^http:\/\//i, "https://");
  }
  return raw || "http://localhost:5001";
}

export const API = resolveAdminApiBase();
export const tokenKey = "axkart_admin_token";

export const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

export const formatDate = (value) => {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export async function request(path, options = {}) {
  const token = localStorage.getItem(tokenKey);
  let response;
  try {
    response = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
    });
  } catch {
    throw new Error(
      "Unable to reach the server. Please check your internet connection and API configuration.",
    );
  }
  const contentType = response.headers.get("content-type") || "";
  if (response.ok && contentType && !contentType.includes("application/json")) {
    throw new Error(
      "API configuration error: server returned non-JSON response. Please check VITE_API_URL.",
    );
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

export const ORDER_STATUSES = [
  "Confirmed",
  "Processing",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
  "Returned & Refunded",
];

export const STOCK_STATUSES = ["in", "low", "out"];
