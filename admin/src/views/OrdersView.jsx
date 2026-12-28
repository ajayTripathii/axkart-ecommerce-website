import React, { useEffect, useMemo, useState } from "react";
import { formatDate, money, ORDER_STATUSES, request } from "../api.js";

function statusTone(status) {
  if (status === "Delivered") return "badge-green";
  if (status === "Cancelled" || status === "Returned & Refunded")
    return "badge-red";
  if (status === "Shipped" || status === "Out for Delivery")
    return "badge-blue";
  return "badge-amber";
}

export default function OrdersView({ toast }) {
  const [orders, setOrders] = useState([]);
  const [tab, setTab] = useState("All");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const data = await request("/api/admin/orders");
      setOrders(data.orders || []);
    } catch (err) {
      toast(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(orderId, status) {
    try {
      const res = await request(`/api/admin/orders/${orderId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setOrders((prev) =>
        prev.map((o) =>
          o.orderId === orderId ? { ...o, status: res.order.status } : o,
        ),
      );
      if (selected?.orderId === orderId) {
        setSelected((s) => ({ ...s, status: res.order.status }));
      }
      toast(`Order ${orderId} → ${status}`);
    } catch (err) {
      toast(err.message);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    try {
      await request(`/api/admin/orders/${deleteTarget.orderId}`, {
        method: "DELETE",
      });
      if (selected?.orderId === deleteTarget.orderId) {
        setSelected(null);
      }
      const deletedId = deleteTarget.orderId;
      setDeleteTarget(null);
      toast(`Order ${deletedId} deleted.`);
      await load();
    } catch (err) {
      toast(err.message);
    } finally {
      setDeleting(false);
    }
  }

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (tab !== "All" && o.status !== tab) return false;
      if (q.trim()) {
        const hay = `${o.orderId} ${o.user?.name || ""} ${o.user?.email || ""}`.toLowerCase();
        if (!hay.includes(q.trim().toLowerCase())) return false;
      }
      return true;
    });
  }, [orders, tab, q]);

  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <h2>Orders Management</h2>
          <span>{filtered.length} orders · Review fulfilment, payment and delivery progress</span>
        </div>
        <div className="toolbar">
          <input
            className="input"
            placeholder="Search Order ID or customer..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button type="button" className="btn btn-secondary" onClick={load}>
            Refresh
          </button>
        </div>
      </div>

      <div className="tabs">
        {["All", ...ORDER_STATUSES].map((s) => (
          <button
            key={s}
            type="button"
            className={`tab ${tab === s ? "active" : ""}`}
            onClick={() => setTab(s)}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">Loading orders…</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Update Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o._id || o.orderId}>
                  <td>
                    <strong>{o.orderId}</strong>
                    <br />
                    <small style={{ color: "#64748b" }}>
                      {formatDate(o.createdAt)}
                    </small>
                  </td>
                  <td>
                    {o.user?.name || o.address?.name || "Customer"}
                    <br />
                    <small style={{ color: "#64748b" }}>
                      {o.user?.email || ""}
                    </small>
                  </td>
                  <td>{o.items?.length || 0} item(s)</td>
                  <td>
                    <strong>{money(o.payable)}</strong>
                  </td>
                  <td>
                    <span className={`badge ${statusTone(o.status)}`}>
                      {o.status}
                    </span>
                  </td>
                  <td>
                    <select
                      className="select"
                      value={o.status}
                      onChange={(e) => updateStatus(o.orderId, e.target.value)}
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => setSelected(o)}
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => setDeleteTarget(o)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="empty">No matching orders.</div>
          )}
        </div>
      )}

      {deleteTarget && (
        <div
          className="modal-backdrop"
          onClick={() => !deleting && setDeleteTarget(null)}
        >
          <div
            className="modal-card"
            style={{ maxWidth: 440 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <h3>Delete Order {deleteTarget.orderId}?</h3>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
              >
                ✕
              </button>
            </div>
            <p style={{ fontSize: 13.5, color: "#475569", lineHeight: 1.55 }}>
              Are you sure you want to permanently delete order{" "}
              <strong>{deleteTarget.orderId}</strong> for{" "}
              <strong>
                {deleteTarget.user?.name ||
                  deleteTarget.address?.name ||
                  "Customer"}
              </strong>{" "}
              ({money(deleteTarget.payable)})?
            </p>
            {deleteTarget.paymentStatus === "paid" && (
              <p
                style={{
                  fontSize: 12.5,
                  color: "#047857",
                  background: "#ecfdf5",
                  padding: "8px 10px",
                  borderRadius: 8,
                  marginTop: 8,
                }}
              >
                Note: This is a paid order. Its payment &amp; transaction
                history will be preserved.
              </p>
            )}
            <div
              style={{
                marginTop: 18,
                display: "flex",
                justifyContent: "flex-end",
                gap: 8,
              }}
            >
              <button
                type="button"
                className="btn btn-secondary"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                disabled={deleting}
                onClick={confirmDelete}
              >
                {deleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>Order {selected.orderId}</h3>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setSelected(null)}
              >
                ✕
              </button>
            </div>
            <p style={{ fontSize: 13, color: "#475569" }}>
              <strong>Customer:</strong>{" "}
              {selected.user?.name || selected.address?.name} (
              {selected.user?.email || "—"})
              <br />
              <strong>Delivery Address:</strong> {selected.address?.line},{" "}
              {selected.address?.city}, {selected.address?.state} –{" "}
              {selected.address?.pin}
              <br />
              <strong>Payment:</strong>{" "}
              {(selected.paymentMethod || "").toUpperCase()} ·{" "}
              <strong>Status:</strong> {selected.status}
            </p>
            <div className="table-wrap" style={{ marginTop: 12 }}>
              <table style={{ minWidth: 0 }}>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Qty</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {(selected.items || []).map((it, idx) => (
                    <tr key={idx}>
                      <td>{it.name}</td>
                      <td>{it.qty || 1}</td>
                      <td>{money(it.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div
              style={{
                marginTop: 14,
                display: "flex",
                justifyContent: "space-between",
                fontWeight: 700,
              }}
            >
              <span>Total Payable</span>
              <span>{money(selected.payable)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
