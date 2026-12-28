import React, { useEffect, useState } from "react";
import { money, request, STOCK_STATUSES } from "../api.js";

const EMPTY_FORM = {
  id: "",
  name: "",
  brand: "",
  cat: "electronics",
  price: "",
  mrp: "",
  off: "",
  stock: "in",
  stockCount: "25",
  seller: "AXKART Official",
  specs: "",
};

export default function ProductsView({ toast }) {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalMode, setModalMode] = useState(null); // "create" | "edit"
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const [stockTarget, setStockTarget] = useState(null);
  const [stockDelta, setStockDelta] = useState("10");
  const [stockReason, setStockReason] = useState("Restock");

  async function load(p = page, query = q) {
    setLoading(true);
    setError("");
    try {
      const data = await request(
        `/api/admin/products?page=${p}&limit=15&q=${encodeURIComponent(query)}`,
      );
      setProducts(data.products || []);
      setTotal(data.total || 0);
      setPages(Math.max(1, data.pages || 1));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(page, q);
  }, [page]);

  function openCreate() {
    const nextId =
      products.reduce((max, p) => Math.max(max, Number(p.id) || 0), 100) + 1;
    setForm({ ...EMPTY_FORM, id: String(nextId) });
    setModalMode("create");
  }

  function openEdit(p) {
    setForm({
      id: String(p.id),
      name: p.name || "",
      brand: p.brand || "",
      cat: p.cat || "electronics",
      price: String(p.price ?? ""),
      mrp: String(p.mrp ?? ""),
      off: p.off || "",
      stock: p.stock || "in",
      stockCount: String(p.stockCount ?? 0),
      seller: p.seller || "AXKART Official",
      specs: p.specs || "",
    });
    setModalMode("edit");
  }

  async function saveProduct(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        id: Number(form.id),
        name: form.name.trim(),
        brand: form.brand.trim(),
        cat: form.cat.trim().toLowerCase(),
        price: Number(form.price),
        mrp: Number(form.mrp || form.price),
        off: form.off.trim(),
        stock: form.stock,
        stockCount: Number(form.stockCount || 0),
        seller: form.seller.trim(),
        specs: form.specs.trim(),
      };
      if (modalMode === "create") {
        await request("/api/admin/products", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast("Product created");
      } else {
        await request(`/api/admin/products/${payload.id}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        toast("Product updated");
      }
      setModalMode(null);
      load(page, q);
    } catch (err) {
      toast(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteProduct(p) {
    if (!window.confirm(`Delete "${p.name}"?`)) return;
    try {
      await request(`/api/admin/products/${p.id}`, { method: "DELETE" });
      toast("Product deleted");
      load(page, q);
    } catch (err) {
      toast(err.message);
    }
  }

  async function adjustStock(e) {
    e.preventDefault();
    if (!stockTarget) return;
    try {
      await request(`/api/admin/inventory/${stockTarget.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          delta: Number(stockDelta),
          reason: stockReason.trim() || "Manual adjustment",
        }),
      });
      toast(`Stock adjusted for #${stockTarget.id}`);
      setStockTarget(null);
      load(page, q);
    } catch (err) {
      toast(err.message);
    }
  }

  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <h2>Products Catalog</h2>
          <span>{total} total products · Manage your live catalogue, pricing and stock</span>
        </div>
        <div className="toolbar">
          <input
            className="input"
            placeholder="Search name or brand..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setPage(1);
                load(1, q);
              }
            }}
          />
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setPage(1);
              load(1, q);
            }}
          >
            Search
          </button>
          <button type="button" className="btn btn-primary" onClick={openCreate}>
            + Add Product
          </button>
        </div>
      </div>

      {error && <div className="error" style={{ margin: 16 }}>{error}</div>}

      {loading ? (
        <div className="loading">Loading products…</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Product</th>
                <th>Category</th>
                <th>Price / MRP</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id || p.id}>
                  <td>#{p.id}</td>
                  <td>
                    <strong>{p.name}</strong>
                    <br />
                    <small style={{ color: "#64748b" }}>
                      {p.brand || "—"} · {p.seller || "AXKART"}
                    </small>
                  </td>
                  <td>
                    <span className="badge badge-gray">{p.cat}</span>
                  </td>
                  <td>
                    <strong>{money(p.price)}</strong>{" "}
                    <s style={{ color: "#94a3b8", fontSize: 12 }}>
                      {money(p.mrp)}
                    </s>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        p.stock === "out"
                          ? "badge-red"
                          : p.stock === "low"
                            ? "badge-amber"
                            : "badge-green"
                      }`}
                    >
                      {p.stock || "in"} ({p.stockCount ?? "—"})
                    </span>
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => openEdit(p)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setStockTarget(p);
                          setStockDelta("10");
                          setStockReason("Manual restock");
                        }}
                      >
                        Stock
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteProduct(p)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
            <div className="empty">No products found.</div>
          )}
        </div>
      )}

      <div className="pagination">
        <span>
          Page {page} of {pages}
        </span>
        <div className="toolbar">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={page >= pages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      </div>

      {modalMode && (
        <div className="modal-backdrop" onClick={() => setModalMode(null)}>
          <form
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
            onSubmit={saveProduct}
          >
            <div className="modal-head">
              <h3>
                {modalMode === "create" ? "Add New Product" : `Edit #${form.id}`}
              </h3>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setModalMode(null)}
              >
                ✕
              </button>
            </div>
            <div className="form-grid">
              <label className="field">
                Numeric ID *
                <input
                  className="input"
                  type="number"
                  required
                  disabled={modalMode === "edit"}
                  value={form.id}
                  onChange={(e) => setForm({ ...form, id: e.target.value })}
                />
              </label>
              <label className="field">
                Category *
                <input
                  className="input"
                  required
                  value={form.cat}
                  onChange={(e) => setForm({ ...form, cat: e.target.value })}
                />
              </label>
              <label className="field full">
                Product Name *
                <input
                  className="input"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>
              <label className="field">
                Brand
                <input
                  className="input"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                />
              </label>
              <label className="field">
                Seller
                <input
                  className="input"
                  value={form.seller}
                  onChange={(e) => setForm({ ...form, seller: e.target.value })}
                />
              </label>
              <label className="field">
                Selling Price (₹) *
                <input
                  className="input"
                  type="number"
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </label>
              <label className="field">
                MRP (₹)
                <input
                  className="input"
                  type="number"
                  value={form.mrp}
                  onChange={(e) => setForm({ ...form, mrp: e.target.value })}
                />
              </label>
              <label className="field">
                Stock Status
                <select
                  className="select"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                >
                  {STOCK_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                Stock Count
                <input
                  className="input"
                  type="number"
                  value={form.stockCount}
                  onChange={(e) =>
                    setForm({ ...form, stockCount: e.target.value })
                  }
                />
              </label>
              <label className="field full">
                Specs / Highlights
                <input
                  className="input"
                  value={form.specs}
                  onChange={(e) => setForm({ ...form, specs: e.target.value })}
                />
              </label>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setModalMode(null)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Product"}
              </button>
            </div>
          </form>
        </div>
      )}

      {stockTarget && (
        <div className="modal-backdrop" onClick={() => setStockTarget(null)}>
          <form
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
            onSubmit={adjustStock}
          >
            <div className="modal-head">
              <h3>Adjust Stock — {stockTarget.name}</h3>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setStockTarget(null)}
              >
                ✕
              </button>
            </div>
            <div className="form-grid">
              <label className="field">
                Delta (+ to add, - to deduct) *
                <input
                  className="input"
                  type="number"
                  required
                  value={stockDelta}
                  onChange={(e) => setStockDelta(e.target.value)}
                />
              </label>
              <label className="field">
                Reason
                <input
                  className="input"
                  value={stockReason}
                  onChange={(e) => setStockReason(e.target.value)}
                />
              </label>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setStockTarget(null)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Apply Adjustment
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
