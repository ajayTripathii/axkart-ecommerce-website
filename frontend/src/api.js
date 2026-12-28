const LOCAL_HOST_RE = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i;

export function resolveApiBase() {
  const raw = String(import.meta.env.VITE_API_URL || "")
    .trim()
    .replace(/\/+$/, "");

  if (typeof window === "undefined") {
    return raw;
  }

  const isLocalBrowser = ["localhost", "127.0.0.1", "::1"].includes(
    window.location.hostname,
  );
  const isLocalTarget = LOCAL_HOST_RE.test(raw);

  // Never send production or mobile-LAN browsers to localhost:5001.
  // In dev on a mobile LAN IP (e.g. 192.168.x.x), "" routes through Vite's /api proxy.
  if (isLocalTarget && (!isLocalBrowser || import.meta.env.PROD)) {
    return "";
  }

  if (window.location.protocol === "https:" && raw.startsWith("http://")) {
    return raw.replace(/^http:\/\//i, "https://");
  }

  return raw;
}

const API_BASE = resolveApiBase();
const TOKEN_KEY = "axkart_token";
const REFRESH_KEY = "axkart_refresh_token";

export function getToken() {
  try {
    return window.localStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

export function setToken(token) {
  try {
    if (token) window.localStorage.setItem(TOKEN_KEY, token);
    else window.localStorage.removeItem(TOKEN_KEY);
    window.dispatchEvent(new CustomEvent("axkart:auth-changed"));
  } catch {}
}

export function getRefreshToken() {
  try {
    return window.localStorage.getItem(REFRESH_KEY) || "";
  } catch {
    return "";
  }
}

export function setRefreshToken(token) {
  try {
    if (token) window.localStorage.setItem(REFRESH_KEY, token);
    else window.localStorage.removeItem(REFRESH_KEY);
  } catch {}
}

let refreshPromise = null;

async function tryRefreshSession() {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    try {
      const res = await fetch(`${API_BASE}/api/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      });
      if (!res.ok) return false;
      const data = await res.json().catch(() => ({}));
      if (data?.token) {
        setToken(data.token);
        if (data.refreshToken) setRefreshToken(data.refreshToken);
        return true;
      }
      return false;
    } catch {
      return false;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

export async function apiFetch(path, options = {}, _retried = false) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });

    if (
      res.status === 401 &&
      !_retried &&
      !path.startsWith("/api/auth/login") &&
      !path.startsWith("/api/auth/register") &&
      !path.startsWith("/api/auth/refresh")
    ) {
      const refreshed = await tryRefreshSession();
      if (refreshed) {
        return apiFetch(path, options, true);
      }
    }

    const contentType = res.headers.get("content-type") || "";
    if (res.ok && contentType && !contentType.includes("application/json")) {
      return {
        ok: false,
        status: res.status,
        error:
          "API configuration error: server returned non-JSON response. Please check VITE_API_URL.",
        data: null,
      };
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        error: data?.error || `Request failed (${res.status})`,
        data,
      };
    }
    return { ok: true, status: res.status, data };
  } catch {
    return {
      ok: false,
      status: 0,
      error:
        "Unable to reach the server. Please check your internet connection and API configuration.",
      data: null,
    };
  }
}
