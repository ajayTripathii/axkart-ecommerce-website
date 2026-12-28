import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  CheckCircle2,
  Clock3,
  KeyRound,
  LockKeyhole,
  Mail,
  MonitorSmartphone,
  RefreshCw,
  Save,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { formatDate, request } from "../api.js";

const SECTIONS = [
  ["profile", "Administrator profile", "Identity and contact details", UserRound],
  ["security", "Security & access", "Protected admin workspace", LockKeyhole],
  ["activity", "Recent activity", "Account and session overview", Activity],
];

function roleLabel(role) {
  return String(role || "admin")
    .replaceAll("_", " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function AccountView({ toast, user, onUserChange, initialSection = "profile" }) {
  const [section, setSection] = useState(initialSection);
  const [profile, setProfile] = useState({ name: "", email: "", language: "" });
  const [activity, setActivity] = useState([]);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [loadingActivity, setLoadingActivity] = useState(false);

  useEffect(() => {
    setSection(initialSection);
  }, [initialSection]);

  useEffect(() => {
    request("/api/auth/me")
      .then((data) => {
        if (data.user) {
          setProfile({
            name: data.user.name || "",
            email: data.user.email || "",
            language: data.user.language === "hi" ? "Hindi" : "English",
          });
          onUserChange?.(data.user);
        }
      })
      .catch((err) => toast(err.message));
  }, []);

  const loadActivity = async () => {
    setLoadingActivity(true);
    try {
      const data = await request("/api/admin/activity");
      setActivity(data.activity || []);
    } catch (err) {
      toast(err.message);
    } finally {
      setLoadingActivity(false);
    }
  };

  useEffect(() => {
    if (section === "activity") loadActivity();
  }, [section]);

  const sessionStarted = useMemo(() => new Date(), []);
  const createdAt = user?.createdAt ? formatDate(user.createdAt) : "—";

  async function saveProfile(event) {
    event.preventDefault();
    setSavingProfile(true);
    try {
      const data = await request("/api/auth/profile", {
        method: "PUT",
        body: JSON.stringify({ ...profile, language: profile.language === "Hindi" ? "hi" : "en" }),
      });
      onUserChange?.(data.user);
      toast("Administrator profile updated successfully.");
    } catch (err) {
      toast(err.message);
    } finally {
      setSavingProfile(false);
    }
  }

  async function changePassword(event) {
    event.preventDefault();
    setSavingPassword(true);
    try {
      const data = await request("/api/auth/password", {
        method: "PUT",
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setCurrentPassword("");
      setNewPassword("");
      toast(data.message || "Password updated successfully.");
    } catch (err) {
      toast(err.message);
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <div className="account-page">
      <section className="account-hero">
        <div>
          <p className="eyebrow"><ShieldCheck size={14} /> ACCOUNT & SECURITY</p>
          <h2>Administrator workspace</h2>
          <p>Manage your identity, access protection and live account activity from one place.</p>
        </div>
        <div className="account-hero-status"><CheckCircle2 size={16} /> Account active</div>
      </section>

      <div className="account-layout">
        <aside className="account-nav" aria-label="Account sections">
          {SECTIONS.map(([id, title, subtitle, Icon]) => (
            <button type="button" key={id} className={section === id ? "active" : ""} onClick={() => setSection(id)}>
              <span className="account-nav-icon"><Icon size={17} /></span>
              <span><strong>{title}</strong><small>{subtitle}</small></span>
            </button>
          ))}
        </aside>

        <div className="account-content">
          {section === "profile" && (
            <>
              <div className="account-card account-profile-card">
                <div className="account-card-head">
                  <div className="account-avatar-large">AX</div>
                  <div><p className="eyebrow">IDENTITY & CONTACT</p><h3>Administrator profile</h3><span>These details identify the signed-in store operator.</span></div>
                </div>
                <form className="account-form" onSubmit={saveProfile}>
                  <label><span>Display name</span><input value={profile.name} onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))} placeholder="Administrator name" required /></label>
                  <label><span>Email address</span><input type="email" value={profile.email} onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))} required /></label>
                  <label><span>Preferred language</span><select value={profile.language || "English"} onChange={(e) => setProfile((p) => ({ ...p, language: e.target.value }))}><option>English</option><option>Hindi</option></select></label>
                  <div className="account-readonly"><Mail size={15} /><span>Phone</span><strong>{user?.phone || "Not provided"}</strong></div>
                  <button className="btn btn-primary" type="submit" disabled={savingProfile}><Save size={15} /> {savingProfile ? "Saving..." : "Save profile"}</button>
                </form>
              </div>
              <div className="account-info-grid">
                <div className="account-info-card"><span>Role</span><strong>{roleLabel(user?.role)}</strong><small>Role-based admin permissions</small></div>
                <div className="account-info-card"><span>Account created</span><strong>{createdAt}</strong><small>Stored in AXKART database</small></div>
              </div>
            </>
          )}

          {section === "security" && (
            <>
              <div className="account-card">
                <div className="account-card-head"><div className="account-icon purple"><ShieldCheck size={19} /></div><div><p className="eyebrow">PROTECTED ADMIN WORKSPACE</p><h3>Security & access</h3><span>Update your password and review this session's access state.</span></div></div>
                <div className="security-grid">
                  <div><span>Access level</span><strong>{roleLabel(user?.role)}</strong><small>Can manage store operations</small></div>
                  <div><span>Account status</span><strong className="status-online"><CheckCircle2 size={15} /> Active</strong><small>Authentication is enabled</small></div>
                  <div><span>Current session</span><strong><MonitorSmartphone size={15} /> This browser</strong><small>Started {formatDate(sessionStarted)}</small></div>
                </div>
              </div>
              <div className="account-card">
                <div className="account-card-head compact"><div className="account-icon orange"><KeyRound size={18} /></div><div><h3>Change password</h3><span>Changing it revokes other refresh sessions for this account.</span></div></div>
                <form className="account-form password-form" onSubmit={changePassword}>
                  <label><span>Current password</span><input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} autoComplete="current-password" required /></label>
                  <label><span>New password</span><input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} minLength={8} autoComplete="new-password" required /></label>
                  <button className="btn btn-primary" type="submit" disabled={savingPassword}><KeyRound size={15} /> {savingPassword ? "Updating..." : "Update password"}</button>
                </form>
              </div>
            </>
          )}

          {section === "activity" && (
            <div className="account-card">
              <div className="account-card-head"><div className="account-icon blue"><Activity size={19} /></div><div><p className="eyebrow">LIVE ACCOUNT OVERVIEW</p><h3>Recent activity</h3><span>Latest persisted events from orders, inventory, support and reviews.</span></div><button className="btn btn-secondary btn-sm" type="button" onClick={loadActivity} disabled={loadingActivity}><RefreshCw size={14} /> Refresh</button></div>
              <div className="session-banner"><Clock3 size={16} /><div><strong>Current session</strong><span>This browser · active since {formatDate(sessionStarted)}</span></div><span className="badge badge-green">Secure</span></div>
              {loadingActivity ? <div className="loading">Loading activity…</div> : activity.length === 0 ? <div className="empty">No recent store activity found.</div> : <div className="activity-list">{activity.map((item, index) => <div className="activity-row" key={`${item.type}-${item.createdAt}-${index}`}><span className={`activity-dot ${item.type}`}><Activity size={13} /></span><div><strong>{item.title}</strong><span>{item.description}</span></div><div className="activity-meta"><span className="badge badge-blue">{item.status}</span><small>{formatDate(item.createdAt)}</small></div></div>)}</div>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
