import React, { useEffect, useState } from "react";
import { request } from "../api.js";

const EMPTY_CAT = { name: "", slug: "", description: "", sortOrder: "0" };

export default function CategoriesView({ toast }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | { mode, id? }
  const [form, setForm] = useState(EMPTY_CAT);

  async function load() {
    setLoading(true);
    try {
      const data = await request("/api/admin/categories");
      setCategories(data.categories || []);
    } catch (err) {
      toast(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function openCreate() {
    setForm(EMPTY_CAT);
    setModal({ mode: "create" });
  }

  function openEdit(c) {
    setForm({
      name: c.name || "",
      slug: c.slug || "",
      description: c.description || "",
      sortOrder: String(c.sortOrder ?? 0),
    });
    setModal({ mode: "edit", id: c._id });
  }

  async function save(e) {
    e.preventDefault();
    try {
      const payload = {
        name: form.name.trim(),
        slug: form.slug.trim().toLowerCase(),
        description: form.description.trim(),
        sortOrder: Number(form.sortOrder || 0),
      };
      if (modal.mode === "create") {
        await request("/api/categories", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast("Category created");
      } else {
        await request(`/api/categories/${modal.id}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        toast("Category updated");
      }
      setModal(null);
      load();
    } catch (err) {
      toast(err.message);
    }
  }

  async function toggleActive(c) {
    try {
      await request(`/api/categories/${c._id}`, {
        method: "PATCH",
        body: JSON.stringify({ isActive: !c.isActive }),
      });
      toast(`Category ${!c.isActive ? "enabled" : "disabled"}`);
      load();
    } catch (err) {
      toast(err.message);
    }
  }

  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <h2>Categories</h2>
          <span>{categories.length} categories · Keep your catalogue easy to browse</span>
        </div>
        <button type="button" className="btn btn-primary" onClick={openCreate}>
          + Add Category
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading categories…</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Slug</th>
                <th>Sort Order</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c._id}>
                  <td>
                    <strong>{c.name}</strong>
                    {c.description && (
                      <>
                        <br />
                        <small style={{ color: "#64748b" }}>
                          {c.description}
                        </small>
                      </>
                    )}
                  </td>
                  <td>
                    <code>{c.slug}</code>
                  </td>
                  <td>{c.sortOrder ?? 0}</td>
                  <td>
                    <span
                      className={`badge ${c.isActive ? "badge-green" : "badge-gray"}`}
                    >
                      {c.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => openEdit(c)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm ${c.isActive ? "btn-danger" : "btn-success"}`}
                        onClick={() => toggleActive(c)}
                      >
                        {c.isActive ? "Disable" : "Enable"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {categories.length === 0 && (
            <div className="empty">No categories available.</div>
          )}
        </div>
      )}

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <form
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
            onSubmit={save}
          >
            <div className="modal-head">
              <h3>
                {modal.mode === "create" ? "Add Category" : "Edit Category"}
              </h3>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setModal(null)}
              >
                ✕
              </button>
            </div>
            <div className="form-grid">
              <label className="field">
                Name *
                <input
                  className="input"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>
              <label className="field">
                Slug *
                <input
                  className="input"
                  required
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                />
              </label>
              <label className="field">
                Sort Order
                <input
                  className="input"
                  type="number"
                  value={form.sortOrder}
                  onChange={(e) =>
                    setForm({ ...form, sortOrder: e.target.value })
                  }
                />
              </label>
              <label className="field full">
                Description
                <input
                  className="input"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setModal(null)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save Category
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
