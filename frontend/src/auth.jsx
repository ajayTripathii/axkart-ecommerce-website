import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  apiFetch,
  getRefreshToken,
  getToken,
  setRefreshToken,
  setToken,
} from "./api.js";

const AuthCtx = createContext(null);
const SESSION_KEY = "axkart_session";

function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, val) {
  try {
    if (val === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJSON(SESSION_KEY, null));

  useEffect(() => {
    writeJSON(SESSION_KEY, user);
  }, [user]);

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    let active = true;
    apiFetch("/api/auth/me").then((res) => {
      if (!active) return;
      if (res.ok && res.data?.user) {
        setUser(res.data.user);
      } else if (res.status === 401) {
        setToken("");
        setUser(null);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async ({ identifier, password }) => {
    const res = await apiFetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ identifier, password }),
    });
    if (!res.ok) {
      return { ok: false, error: res.error };
    }
    setToken(res.data.token);
    if (res.data.refreshToken) setRefreshToken(res.data.refreshToken);
    setUser(res.data.user);
    return { ok: true, user: res.data.user };
  }, []);

  const register = useCallback(async ({ name, email, phone, password }) => {
    const res = await apiFetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, phone, password }),
    });
    if (!res.ok) {
      return { ok: false, error: res.error };
    }
    setToken(res.data.token);
    if (res.data.refreshToken) setRefreshToken(res.data.refreshToken);
    setUser(res.data.user);
    return { ok: true, user: res.data.user };
  }, []);

  const loginWithOtp = useCallback(async ({ channel = "email", email, phone, otp }) => {
    const res = await apiFetch(`/api/otp/${channel}/verify`, {
      method: "POST",
      body: JSON.stringify({ email, phone, otp }),
    });
    if (!res.ok) return { ok: false, error: res.error };
    setToken(res.data.token);
    if (res.data.refreshToken) setRefreshToken(res.data.refreshToken);
    setUser(res.data.user);
    return { ok: true, user: res.data.user };
  }, []);

  const updateProfile = useCallback(async (payload) => {
    const res = await apiFetch("/api/auth/profile", {
      method: "PUT",
      body: JSON.stringify(payload),
    });
    if (res.ok && res.data?.user) {
      setUser(res.data.user);
      return { ok: true, user: res.data.user };
    }
    return { ok: false, error: res.error };
  }, []);

  const refreshUser = useCallback(async () => {
    const res = await apiFetch("/api/auth/me");
    if (res.ok && res.data?.user) {
      setUser(res.data.user);
    }
  }, []);

  const logout = useCallback(() => {
    const refreshToken = getRefreshToken();
    if (refreshToken) {
      apiFetch("/api/auth/logout", {
        method: "POST",
        body: JSON.stringify({ refreshToken }),
      }).catch(() => {});
    }
    setUser(null);
    setToken("");
    setRefreshToken("");
    writeJSON(SESSION_KEY, null);
    return true;
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoggedIn: Boolean(user),
      login,
      register,
      loginWithOtp,
      updateProfile,
      refreshUser,
      logout,
    }),
    [user, login, register, loginWithOtp, updateProfile, refreshUser, logout],
  );

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
