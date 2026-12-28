import React, { useEffect, useMemo, useState } from "react";
import { formatDate, money, request } from "../api.js";

export default function CustomersView({ toast }) {
  const [customers, setCustomers] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const data = await request("/api/admin/customers");
      setCustomers(data.customers || []);
    } catch (err) {
      toast(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleActive(c) {
    try {
      const res = await request(`/api/admin/customers/${c._id}`, {
        method: "PATCH",
        body: JSON.stringify({ isActive: !(c.isActive ?? true) }),
      });
      setCustomers((prev) =>
        prev.map((row) => (row._id === c._id ? res.customer : row)),
      );
      toast(
        `${c.name} is now ${res.customer.isActive ? "Active" : "Suspended"}`,
      );
    } catch (err) {
      toast(err.message);
    }
  }

  const filtered = useMemo(() => {
    if (!q.trim()) return customers;
    const s = q.trim().toLowerCase();
    return customers.filter((c) =>
      `${c.name} ${c.email} ${c.phone}`.toLowerCase().includes(s),
    );
  }, [customers, q]);

  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <h2>Customers</h2>
          <span>{filtered.length} registered customers · Understand and support your shoppers</span>
        </div>
        <div className="toolbar">
          <input
            className="input"
            placeholder="Search name, email, phone..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button type="button" className="btn btn-secondary" onClick={load}>
            Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading customers…</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Rewards</th>
                <th>Wallet</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const active = c.isActive ?? true;
                return (
                  <tr key={c._id}>
                    <td>
                      <strong>{c.name}</strong>
                      <br />
                      <small style={{ color: "#64748b" }}>{c.email}</small>
                    </td>
                    <td>{c.phone}</td>
                    <td>{c.rewardPoints ?? 0} pts</td>
                    <td>{money(c.walletCredit ?? 0)}</td>
                    <td>
                      <span
                        className={`badge ${active ? "badge-green" : "badge-red"}`}
                      >
                        {active ? "Active" : "Suspended"}
                      </span>
                    </td>
                    <td>{formatDate(c.createdAt)}</td>
                    <td>
                      <button
                        type="button"
                        className={`btn btn-sm ${active ? "btn-danger" : "btn-success"}`}
                        onClick={() => toggleActive(c)}
                      >
                        {active ? "Suspend" : "Activate"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="empty">No customers found.</div>
          )}
        </div>
      )}
    </div>
  );
}
