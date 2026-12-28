import React, { useEffect, useState } from "react";
import { money, request } from "../api.js";

const EMPTY_COUPON = {
  code: "",
  type: "flat",
  value: "200",
  minOrder: "500",
  maxDiscount: "",
  usageLimit: "",
};

export default function CouponsView({ toast }) {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_COUPON);

  async function load() {
    setLoading(true);
    try {
      const data = await request("/api/admin/coupons");
      setCoupons(data.coupons || []);
    } catch (err) {
      toast(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function createCoupon(e) {
    e.preventDefault();
    try {
      await request("/api/admin/coupons", {
        method: "POST",
        body: JSON.stringify({
          code: form.code.trim().toUpperCase(),
          type: form.type,
          value: Number(form.value),
          minOrder: Number(form.minOrder || 0),
          maxDiscount: form.maxDiscount ? Number(form.maxDiscount) : undefined,
          usageLimit: form.usageLimit ? Number(form.usageLimit) : undefined,
        }),
      });
      toast("Coupon created");
      setOpen(false);
      setForm(EMPTY_COUPON);
      load();
    } catch (err) {
      toast(err.message);
    }
  }

  async function toggleActive(c) {
    try {
      await request(`/api/admin/coupons/${c._id}`, {
        method: "PATCH",
        body: JSON.stringify({ isActive: !c.isActive }),
      });
      toast(`Coupon ${c.code} ${!c.isActive ? "activated" : "paused"}`);
      load();
    } catch (err) {
      toast(err.message);
    }
  }

  async function removeCoupon(c) {
    if (!window.confirm(`Delete coupon ${c.code}?`)) return;
    try {
      await request(`/api/admin/coupons/${c._id}`, { method: "DELETE" });
      toast(`Deleted coupon ${c.code}`);
      load();
    } catch (err) {
      toast(err.message);
    }
  }

  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <h2>Coupons &amp; Discounts</h2>
          <span>{coupons.length} coupons · Create offers that bring customers back</span>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setOpen(true)}
        >
          + Create Coupon
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading coupons…</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Discount</th>
                <th>Min Order</th>
                <th>Usage</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c._id}>
                  <td>
                    <strong>{c.code}</strong>
                  </td>
                  <td>
                    {c.type === "percentage"
                      ? `${c.value}%${c.maxDiscount ? ` (max ${money(c.maxDiscount)})` : ""}`
                      : money(c.value)}
                  </td>
                  <td>{money(c.minOrder || 0)}</td>
                  <td>
                    {c.usedCount || 0}
                    {c.usageLimit ? ` / ${c.usageLimit}` : " / ∞"}
                  </td>
                  <td>
                    <span
                      className={`badge ${c.isActive ? "badge-green" : "badge-gray"}`}
                    >
                      {c.isActive ? "Active" : "Paused"}
                    </span>
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => toggleActive(c)}
                      >
                        {c.isActive ? "Pause" : "Activate"}
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => removeCoupon(c)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {coupons.length === 0 && (
            <div className="empty">No coupons created yet.</div>
          )}
        </div>
      )}

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <form
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
            onSubmit={createCoupon}
          >
            <div className="modal-head">
              <h3>Create Coupon</h3>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setOpen(false)}
              >
                ✕
              </button>
            </div>
            <div className="form-grid">
              <label className="field">
                Coupon Code *
                <input
                  className="input"
                  required
                  placeholder="AX200"
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                />
              </label>
              <label className="field">
                Type *
                <select
                  className="select"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option value="flat">Flat (₹)</option>
                  <option value="percentage">Percentage (%)</option>
                </select>
              </label>
              <label className="field">
                Value *
                <input
                  className="input"
                  type="number"
                  required
                  value={form.value}
                  onChange={(e) => setForm({ ...form, value: e.target.value })}
                />
              </label>
              <label className="field">
                Min Order (₹)
                <input
                  className="input"
                  type="number"
                  value={form.minOrder}
                  onChange={(e) =>
                    setForm({ ...form, minOrder: e.target.value })
                  }
                />
              </label>
              <label className="field">
                Max Discount (₹)
                <input
                  className="input"
                  type="number"
                  value={form.maxDiscount}
                  onChange={(e) =>
                    setForm({ ...form, maxDiscount: e.target.value })
                  }
                />
              </label>
              <label className="field">
                Usage Limit
                <input
                  className="input"
                  type="number"
                  value={form.usageLimit}
                  onChange={(e) =>
                    setForm({ ...form, usageLimit: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setOpen(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Create Coupon
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
