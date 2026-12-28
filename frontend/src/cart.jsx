import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ALL_PRODUCTS, INITIAL_CART, INITIAL_WISHLIST, USER_ADDRESSES, isOutOfStock } from "./data.js";
import { apiFetch, getToken } from "./api.js";
import { useAuth } from "./auth.jsx";

const StoreCtx = createContext(null);
const CATALOG_BY_ID = new Map(ALL_PRODUCTS.map((p) => [p.id, p]));

function syncStock(list) {
  if (!Array.isArray(list)) return [];
  return list.map((item) => {
    const cat = CATALOG_BY_ID.get(Number(item?.id));
    const stock = item?.stock || cat?.stock || "in";
    return {
      ...item,
      stock,
      selected: stock === "out" ? false : (item?.selected ?? true),
    };
  });
}

function loadStored(key, fallback) {
  try {
    if (typeof window === "undefined") return syncStock(fallback);
    const raw = window.localStorage.getItem(key);
    return syncStock(raw ? JSON.parse(raw) : fallback);
  } catch {
    return syncStock(fallback);
  }
}

export function CartProvider({ children }) {
  const { isLoggedIn, user } = useAuth();
  const [items, setItems] = useState(() =>
    loadStored("axkart_cart", INITIAL_CART),
  );
  const [savedForLater, setSavedForLater] = useState(() =>
    loadStored("axkart_saved", []),
  );
  const [wishlist, setWishlist] = useState(() =>
    loadStored("axkart_wishlist", INITIAL_WISHLIST),
  );
  const [recentlyViewed, setRecentlyViewed] = useState(() =>
    loadStored("axkart_recent", []),
  );
  const [addresses, setAddresses] = useState(USER_ADDRESSES);
  const [toast, setToast] = useState(null);
  const hydratedRef = useRef(false);

  const refreshStore = useCallback(async () => {
    if (!getToken()) return;
    const [cartRes, addrRes] = await Promise.all([
      apiFetch("/api/cart"),
      apiFetch("/api/addresses"),
    ]);
    if (cartRes.ok && cartRes.data) {
      if (Array.isArray(cartRes.data.items)) setItems(cartRes.data.items);
      if (Array.isArray(cartRes.data.savedForLater))
        setSavedForLater(cartRes.data.savedForLater);
      if (Array.isArray(cartRes.data.wishlist))
        setWishlist(cartRes.data.wishlist);
      if (Array.isArray(cartRes.data.recentlyViewed))
        setRecentlyViewed(cartRes.data.recentlyViewed);
    }
    if (addrRes.ok && Array.isArray(addrRes.data?.addresses)) {
      setAddresses(addrRes.data.addresses);
    }
    hydratedRef.current = true;
  }, []);

  useEffect(() => {
    if (isLoggedIn && getToken()) {
      refreshStore();
    } else {
      hydratedRef.current = false;
    }
  }, [isLoggedIn, user?.id, refreshStore]);

  useEffect(() => {
    const handler = () => refreshStore();
    window.addEventListener("axkart:order-updated", handler);
    return () => window.removeEventListener("axkart:order-updated", handler);
  }, [refreshStore]);

  useEffect(() => {
    if (!isLoggedIn || !getToken() || !hydratedRef.current) return;
    const timer = window.setTimeout(() => {
      apiFetch("/api/cart", {
        method: "PUT",
        body: JSON.stringify({
          items,
          savedForLater,
          wishlist,
          recentlyViewed,
        }),
      });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [items, savedForLater, wishlist, recentlyViewed, isLoggedIn]);

  useEffect(() => {
    try {
      window.localStorage.setItem("axkart_cart", JSON.stringify(items));
    } catch {}
  }, [items]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        "axkart_saved",
        JSON.stringify(savedForLater),
      );
    } catch {}
  }, [savedForLater]);

  useEffect(() => {
    try {
      window.localStorage.setItem("axkart_wishlist", JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        "axkart_recent",
        JSON.stringify(recentlyViewed),
      );
    } catch {}
  }, [recentlyViewed]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    if (typeof window !== "undefined") {
      window.clearTimeout(window.__axToastTimer);
      window.__axToastTimer = window.setTimeout(() => setToast(null), 2600);
    }
  }, []);

  const add = useCallback(
    (product, qty = 1) => {
      if (!product?.id || !Number.isFinite(Number(qty)) || Number(qty) < 1)
        return;
      if (isOutOfStock(product)) {
        showToast(`"${product.name}" is currently out of stock`);
        return;
      }
      const amount = Math.floor(Number(qty));
      setItems((prev) => {
        const idx = prev.findIndex((i) => i.id === product.id);
        if (idx >= 0) {
          return prev.map((item, k) =>
            k === idx
              ? {
                  ...item,
                  price: product.price ?? item.price,
                  mrp: product.mrp ?? item.mrp,
                  selectedColor: product.selectedColor ?? item.selectedColor,
                  selectedSize: product.selectedSize ?? item.selectedSize,
                  colorImg: product.colorImg ?? item.colorImg,
                  colorFilter: product.colorFilter ?? item.colorFilter,
                  colorTint: product.colorTint ?? item.colorTint,
                  qty: (Number(item.qty) || 1) + amount,
                  selected: true,
                }
              : item,
          );
        }
        return [...prev, { ...product, qty: amount, selected: true }];
      });
      const variantLabel = [product.selectedColor, product.selectedSize]
        .filter(Boolean)
        .join(", ");
      showToast(
        variantLabel
          ? `Added "${product.name}" (${variantLabel}) to cart`
          : `Added "${product.name}" to cart`,
      );
    },
    [showToast],
  );

  const remove = useCallback(
    (id) => {
      setItems((prev) => prev.filter((i) => i.id !== id));
      showToast("Item removed from cart");
    },
    [showToast],
  );

  const setQty = useCallback(
    (id, qty) => {
      const amount = Math.floor(Number(qty));
      if (!Number.isFinite(amount) || amount < 1) {
        setItems((prev) => prev.filter((i) => i.id !== id));
        showToast("Item removed from cart");
        return;
      }
      setItems((prev) =>
        prev.map((i) => (i.id === id ? { ...i, qty: amount } : i)),
      );
    },
    [showToast],
  );

  const getItemQty = useCallback(
    (id) => {
      const found = items.find((i) => i.id === id);
      return found ? Number(found.qty) || 1 : 0;
    },
    [items],
  );

  const toggleSelect = useCallback((id) => {
    setItems((prev) =>
      prev.map((i) => {
        if (i.id !== id) return i;
        if (isOutOfStock(i)) return { ...i, selected: false };
        return { ...i, selected: !(i.selected ?? true) };
      }),
    );
  }, []);

  const selectAll = useCallback((checked) => {
    setItems((prev) =>
      prev.map((i) => ({ ...i, selected: isOutOfStock(i) ? false : checked })),
    );
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    showToast("Cart cleared");
  }, [showToast]);

  const saveForLater = useCallback(
    (product) => {
      setItems((prev) => prev.filter((i) => i.id !== product.id));
      setSavedForLater((prev) =>
        prev.some((s) => s.id === product.id)
          ? prev
          : [{ ...product, qty: 1 }, ...prev],
      );
      showToast(`Saved "${product.name}" for later`);
    },
    [showToast],
  );

  const moveToCart = useCallback(
    (product) => {
      if (isOutOfStock(product)) {
        showToast(`"${product.name}" is currently out of stock`);
        return;
      }
      setSavedForLater((prev) => prev.filter((s) => s.id !== product.id));
      setItems((prev) => {
        const idx = prev.findIndex((i) => i.id === product.id);
        if (idx >= 0) {
          return prev.map((item, k) =>
            k === idx
              ? { ...item, qty: (Number(item.qty) || 1) + 1, selected: true }
              : item,
          );
        }
        return [...prev, { ...product, qty: 1, selected: true }];
      });
      showToast(`Moved "${product.name}" to Cart`);
    },
    [showToast],
  );

  const removeSaved = useCallback(
    (id) => {
      setSavedForLater((prev) => prev.filter((s) => s.id !== id));
      showToast("Removed from Saved for later");
    },
    [showToast],
  );

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        const exists = prev.some((w) => w.id === product.id);
        if (exists) {
          showToast("Removed from Favourites");
          return prev.filter((w) => w.id !== product.id);
        }
        showToast(`Saved "${product.name}" to Favourites`);
        return [product, ...prev];
      });
    },
    [showToast],
  );

  const isWishlisted = useCallback(
    (id) => wishlist.some((w) => w.id === id),
    [wishlist],
  );

  const addRecentlyViewed = useCallback((product) => {
    if (!product?.id) return;
    setRecentlyViewed((prev) =>
      [product, ...prev.filter((p) => p.id !== product.id)].slice(0, 8),
    );
  }, []);

  const addAddress = useCallback(
    async (addr) => {
      if (getToken()) {
        const res = await apiFetch("/api/addresses", {
          method: "POST",
          body: JSON.stringify(addr),
        });
        if (res.ok && Array.isArray(res.data?.addresses)) {
          setAddresses(res.data.addresses);
          showToast("Delivery address saved");
          return;
        }
      }
      setAddresses((prev) => {
        const next = addr.primary
          ? prev.map((a) => ({ ...a, primary: false }))
          : prev;
        return [{ ...addr, id: Date.now() }, ...next];
      });
      showToast("Delivery address saved");
    },
    [showToast],
  );

  const setDefaultAddress = useCallback(
    async (id) => {
      if (getToken()) {
        const res = await apiFetch(`/api/addresses/${id}/default`, {
          method: "PATCH",
        });
        if (res.ok && Array.isArray(res.data?.addresses)) {
          setAddresses(res.data.addresses);
          showToast("Default delivery address updated");
          return;
        }
      }
      setAddresses((prev) => prev.map((a) => ({ ...a, primary: a.id === id })));
      showToast("Default delivery address updated");
    },
    [showToast],
  );

  const removeAddress = useCallback(
    async (id) => {
      if (getToken()) {
        const res = await apiFetch(`/api/addresses/${id}`, {
          method: "DELETE",
        });
        if (res.ok && Array.isArray(res.data?.addresses)) {
          setAddresses(res.data.addresses);
          showToast("Address removed");
          return;
        }
      }
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      showToast("Address removed");
    },
    [showToast],
  );

  // Total quantity across all cart lines. This drives the header badge.
  const count = useMemo(
    () => items.reduce((sum, item) => sum + (Number(item.qty) || 1), 0),
    [items],
  );
  const uniqueCount = items.length;
  const total = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + Number(item.price || 0) * (Number(item.qty) || 1),
        0,
      ),
    [items],
  );
  const mrpTotal = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          sum + Number(item.mrp || item.price || 0) * (Number(item.qty) || 1),
        0,
      ),
    [items],
  );
  const selectedItems = useMemo(
    () => items.filter((i) => (i.selected ?? true) && !isOutOfStock(i)),
    [items],
  );
  const selectedCount = useMemo(
    () => selectedItems.reduce((sum, item) => sum + (Number(item.qty) || 1), 0),
    [selectedItems],
  );
  const selectedTotal = useMemo(
    () =>
      selectedItems.reduce(
        (sum, item) => sum + Number(item.price || 0) * (Number(item.qty) || 1),
        0,
      ),
    [selectedItems],
  );
  const selectedMrpTotal = useMemo(
    () =>
      selectedItems.reduce(
        (sum, item) =>
          sum + Number(item.mrp || item.price || 0) * (Number(item.qty) || 1),
        0,
      ),
    [selectedItems],
  );

  const value = useMemo(
    () => ({
      items,
      savedForLater,
      wishlist,
      recentlyViewed,
      addresses,
      count,
      cartCount: count,
      uniqueCount,
      total,
      mrpTotal,
      selectedItems,
      selectedCount,
      selectedTotal,
      selectedMrpTotal,
      add,
      remove,
      setQty,
      getItemQty,
      toggleSelect,
      selectAll,
      clear,
      saveForLater,
      moveToCart,
      removeSaved,
      toggleWishlist,
      isWishlisted,
      addRecentlyViewed,
      addAddress,
      setDefaultAddress,
      removeAddress,
      refreshStore,
      showToast,
    }),
    [
      items,
      savedForLater,
      wishlist,
      recentlyViewed,
      addresses,
      count,
      uniqueCount,
      total,
      mrpTotal,
      selectedItems,
      selectedCount,
      selectedTotal,
      selectedMrpTotal,
      add,
      remove,
      setQty,
      getItemQty,
      toggleSelect,
      selectAll,
      clear,
      saveForLater,
      moveToCart,
      removeSaved,
      toggleWishlist,
      isWishlisted,
      addRecentlyViewed,
      addAddress,
      setDefaultAddress,
      removeAddress,
      refreshStore,
      showToast,
    ],
  );

  return (
    <StoreCtx.Provider value={value}>
      {children}
      {toast && (
        <div className="ax-toast" role="status" aria-live="polite">
          <span className="ax-toast-dot" />
          <span>{toast}</span>
        </div>
      )}
    </StoreCtx.Provider>
  );
}

export const useCart = () => {
  const context = useContext(StoreCtx);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
};
