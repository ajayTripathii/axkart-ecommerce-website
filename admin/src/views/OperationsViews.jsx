import React, { useEffect, useState } from "react";
import { formatDate, request } from "../api.js";

export function ReviewsView({ toast }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const data = await request("/api/admin/reviews");
      setReviews(data.reviews || []);
    } catch (err) {
      toast(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function setStatus(id, status) {
    try {
      await request(`/api/admin/reviews/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      toast(`Review marked ${status}`);
      load();
    } catch (err) {
      toast(err.message);
    }
  }

  async function removeReview(id) {
    try {
      await request(`/api/admin/reviews/${id}`, { method: "DELETE" });
      toast("Review deleted");
      load();
    } catch (err) {
      toast(err.message);
    }
  }

  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <h2>Product Reviews</h2>
          <span>{reviews.length} reviews · Monitor customer feedback and product quality</span>
        </div>
        <button type="button" className="btn btn-secondary" onClick={load}>
          Refresh
        </button>
      </div>
      {loading ? (
        <div className="loading">Loading reviews…</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Product ID</th>
                <th>Customer</th>
                <th>Rating &amp; Review</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((r) => (
                <tr key={r._id}>
                  <td>#{r.productId}</td>
                  <td>{r.user?.name || "Customer"}</td>
                  <td>
                    <strong>{"★".repeat(r.rating || 0)}</strong> ({r.rating}/5)
                    <br />
                    <small style={{ color: "#475569" }}>{r.body}</small>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        r.status === "approved"
                          ? "badge-green"
                          : r.status === "rejected"
                            ? "badge-red"
                            : "badge-amber"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button
                        type="button"
                        className="btn btn-success btn-sm"
                        onClick={() => setStatus(r._id, "approved")}
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => setStatus(r._id, "rejected")}
                      >
                        Reject
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => removeReview(r._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {reviews.length === 0 && (
            <div className="empty">No reviews submitted yet.</div>
          )}
        </div>
      )}
    </div>
  );
}

const TICKET_STATUSES = ["open", "in_progress", "resolved", "closed"];

export function SupportView({ toast }) {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const data = await request("/api/admin/support");
      setTickets(data.tickets || []);
    } catch (err) {
      toast(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id, status) {
    try {
      await request(`/api/admin/support/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      toast(`Ticket updated to ${status}`);
      load();
    } catch (err) {
      toast(err.message);
    }
  }

  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <h2>Support Tickets</h2>
          <span>{tickets.length} tickets · Stay on top of customer conversations</span>
        </div>
        <button type="button" className="btn btn-secondary" onClick={load}>
          Refresh
        </button>
      </div>
      {loading ? (
        <div className="loading">Loading support tickets…</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Subject &amp; Message</th>
                <th>Customer</th>
                <th>Status</th>
                <th>Created</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((t) => (
                <tr key={t._id}>
                  <td>
                    <strong>{t.subject}</strong>
                    <br />
                    <small style={{ color: "#475569" }}>{t.message}</small>
                  </td>
                  <td>
                    {t.user?.name || "Customer"}
                    <br />
                    <small style={{ color: "#64748b" }}>
                      {t.user?.email || ""}
                    </small>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        t.status === "resolved" || t.status === "closed"
                          ? "badge-green"
                          : t.status === "in_progress"
                            ? "badge-blue"
                            : "badge-amber"
                      }`}
                    >
                      {t.status}
                    </span>
                  </td>
                  <td>{formatDate(t.createdAt)}</td>
                  <td>
                    <select
                      className="select"
                      value={t.status}
                      onChange={(e) => updateStatus(t._id, e.target.value)}
                    >
                      {TICKET_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {tickets.length === 0 && (
            <div className="empty">No support tickets yet.</div>
          )}
        </div>
      )}
    </div>
  );
}

export function InventoryView({ toast }) {
  const [txns, setTxns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productId, setProductId] = useState("");
  const [delta, setDelta] = useState("10");
  const [reason, setReason] = useState("Manual restock");

  async function load() {
    setLoading(true);
    try {
      const data = await request("/api/admin/inventory/history");
      setTxns(data.transactions || []);
    } catch (err) {
      toast(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function adjust(e) {
    e.preventDefault();
    try {
      await request(`/api/admin/inventory/${Number(productId)}`, {
        method: "PATCH",
        body: JSON.stringify({ delta: Number(delta), reason }),
      });
      toast(`Stock updated for product #${productId}`);
      setProductId("");
      load();
    } catch (err) {
      toast(err.message);
    }
  }

  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <h2>Inventory History &amp; Adjustments</h2>
          <span>{txns.length} stock movements · Follow every inventory adjustment</span>
        </div>
        <form className="toolbar" onSubmit={adjust}>
          <input
            className="input"
            type="number"
            required
            placeholder="Product ID (e.g. 101)"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            style={{ width: 170 }}
          />
          <input
            className="input"
            type="number"
            required
            placeholder="Delta (+/-)"
            value={delta}
            onChange={(e) => setDelta(e.target.value)}
            style={{ width: 110 }}
          />
          <input
            className="input"
            placeholder="Reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            Adjust Stock
          </button>
        </form>
      </div>
      {loading ? (
        <div className="loading">Loading inventory history…</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Product ID</th>
                <th>Delta</th>
                <th>Reason</th>
                <th>Actor</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {txns.map((t) => (
                <tr key={t._id}>
                  <td>#{t.productId}</td>
                  <td>
                    <span
                      className={`badge ${t.delta > 0 ? "badge-green" : "badge-red"}`}
                    >
                      {t.delta > 0 ? `+${t.delta}` : t.delta}
                    </span>
                  </td>
                  <td>{t.reason}</td>
                  <td>{t.actor?.name || "System"}</td>
                  <td>{formatDate(t.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {txns.length === 0 && (
            <div className="empty">No inventory transactions recorded.</div>
          )}
        </div>
      )}
    </div>
  );
}
