import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const AuthCtx = createContext(null);

const USERS_KEY = "axkart_users";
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
    window.localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

function loadUsers() {
  const users = readJSON(USERS_KEY, []);
  if (!Array.isArray(users) || users.length === 0) {
    const seed = [
      {
        name: "Suraj Kumar",
        email: "suraj@axkart.in",
        phone: "9876543210",
        password: "axkart123",
      },
    ];
    writeJSON(USERS_KEY, seed);
    return seed;
  }
  return users;
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(loadUsers);
  const [user, setUser] = useState(() => readJSON(SESSION_KEY, null));

  useEffect(() => {
    writeJSON(SESSION_KEY, user);
  }, [user]);

  useEffect(() => {
    writeJSON(USERS_KEY, users);
  }, [users]);

  const login = useCallback(
    ({ identifier, password }) => {
      const id = String(identifier || "")
        .trim()
        .toLowerCase();
      const phone = id.replace(/\D/g, "");
      const found = users.find(
        (u) =>
          (u.email && u.email.toLowerCase() === id) ||
          (phone.length === 10 && u.phone === phone),
      );
      if (!found)
        return {
          ok: false,
          error:
            "No account found with this email / mobile. Please create one.",
        };
      if (String(found.password) !== String(password)) {
        return { ok: false, error: "Incorrect password. Please try again." };
      }
      setUser({ name: found.name, email: found.email, phone: found.phone });
      return { ok: true };
    },
    [users],
  );

  const register = useCallback(
    ({ name, email, phone, password }) => {
      const em = String(email || "")
        .trim()
        .toLowerCase();
      const ph = String(phone || "").replace(/\D/g, "");
      if (!name?.trim())
        return { ok: false, error: "Please enter your full name." };
      if (!/^\S+@\S+\.\S+$/.test(em))
        return { ok: false, error: "Please enter a valid email address." };
      if (ph.length !== 10)
        return { ok: false, error: "Mobile number must be exactly 10 digits." };
      if (String(password || "").length < 6)
        return { ok: false, error: "Password must be at least 6 characters." };
      if (users.some((u) => u.email.toLowerCase() === em))
        return {
          ok: false,
          error: "An account with this email already exists. Please login.",
        };
      if (users.some((u) => u.phone === ph))
        return {
          ok: false,
          error:
            "An account with this mobile number already exists. Please login.",
        };

      setUsers([
        ...users,
        { name: name.trim(), email: em, phone: ph, password: String(password) },
      ]);
      setUser({ name: name.trim(), email: em, phone: ph });
      return { ok: true };
    },
    [users],
  );

  const logout = useCallback(() => {
    setUser(null);
    writeJSON(SESSION_KEY, null);
    try {
      window.localStorage.removeItem("axkart_session");
    } catch {}
    return true;
  }, []);

  const value = useMemo(
    () => ({ user, isLoggedIn: Boolean(user), login, register, logout }),
    [user, login, register, logout],
  );

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
