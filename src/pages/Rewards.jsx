import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Coins, Wallet, Crown, Gift, CheckCircle2 } from "lucide-react";
import AccountSidebar from "../components/AccountSidebar.jsx";
import { REWARDS_TXNS } from "../data.js";
import { useCart } from "../cart.jsx";
import { useAuth } from "../auth.jsx";
import { apiFetch, getToken } from "../api.js";

export default function Rewards() {
  const [pts, setPts] = useState(200);
  const [rewardPoints, setRewardPoints] = useState(450);
  const [walletCredit, setWalletCredit] = useState(150);
  const [txns, setTxns] = useState(REWARDS_TXNS);
  const cart = useCart();
  const { isLoggedIn, refreshUser } = useAuth();

  useEffect(() => {
    if (!isLoggedIn || !getToken()) return;
    let active = true;
    apiFetch("/api/rewards").then((res) => {
      if (!active || !res.ok || !res.data) return;
      setRewardPoints(res.data.rewardPoints ?? 450);
      setWalletCredit(res.data.walletCredit ?? 150);
      if (Array.isArray(res.data.transactions) && res.data.transactions.length > 0) {
        setTxns(res.data.transactions);
      }
    });
    return () => {
      active = false;
    };
  }, [isLoggedIn]);

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} />
        <Link to="/account">My Account</Link> <ChevronRight size={14} />
        <span>Rewards &amp; Credits</span>
      </div>

      <div className="account-layout">
        <AccountSidebar />

        <div className="account-main">
          <div
            className="rewards-hero rewards-hero-photo page-banner-with-bg banner-warm"
            style={{
              backgroundImage: "url(/assets/banners/rewards-bg.svg)",
            }}
          >
            <div>
              <h1>AXKART <span>Rewards</span></h1>
              <p>Shop More. Earn More. Save More. Earn reward points on every eligible purchase and unlock exclusive offers.</p>
            </div>
            <div className="banner-badge-box">
              <Coins size={26} />
              <div>
                <b>{rewardPoints} Points</b>
                <small>Gold Tier Member</small>
              </div>
            </div>
          </div>

          <div className="split-two">
            <div className="reward-bal-card blue">
              <Coins size={28} />
              <div>
                <small>Available Reward Points</small>
                <b>{rewardPoints} pts</b>
                <span>≈ ₹{(rewardPoints / 10).toFixed(2)} shopping value</span>
              </div>
            </div>
            <div className="reward-bal-card warm">
              <Wallet size={28} />
              <div>
                <small>AXKART Credits</small>
                <b>₹{Number(walletCredit).toFixed(2)}</b>
                <span>Use directly at checkout</span>
              </div>
            </div>
          </div>

          {/* Loyalty Journey */}
          <div className="section-card">
            <div className="sec-head">
              <h3>Your Loyalty Journey</h3>
              <span className="tag-blue"><Crown size={13} /> Silver Member</span>
            </div>
            <p className="muted-p">Earn 1 point per ₹100 on eligible orders · 550 more points to unlock Gold Member</p>
            <div className="loyalty-bar"><i style={{ width: "45%" }} /></div>
            <div className="loyalty-tiers">
              <div className="tier on"><b>Silver</b><small>0 – 999 pts</small></div>
              <div className="tier"><b>Gold</b><small>1,000 – 4,999 pts</small></div>
              <div className="tier"><b>Platinum</b><small>5,000+ pts</small></div>
            </div>
          </div>

          {/* Redeem Reward Points */}
          <div className="section-card">
            <div className="sec-head">
              <h3><Gift size={17} className="blue" /> Redeem Reward Points</h3>
              <span className="tag-blue">Available: {rewardPoints} pts</span>
            </div>
            <p className="muted-p">Convert your reward points into instant shopping discount (10 points = ₹1).</p>
            <div className="redeem-box">
              <div>
                <label>Points to Redeem: <b>{pts} pts</b></label>
                <input
                  type="range"
                  min={50}
                  max={Math.max(50, rewardPoints)}
                  step={50}
                  value={Math.min(pts, Math.max(50, rewardPoints))}
                  onChange={(e) => setPts(Number(e.target.value))}
                />
              </div>
              <div className="redeem-est">
                <small>Estimated Discount</small>
                <b>₹{(pts / 10).toFixed(2)}</b>
              </div>
              <button
                type="button"
                className="btn-orange"
                onClick={async () => {
                  if (getToken()) {
                    const res = await apiFetch("/api/rewards/redeem", {
                      method: "POST",
                      body: JSON.stringify({ points: pts }),
                    });
                    if (res.ok && res.data) {
                      setRewardPoints(res.data.rewardPoints);
                      setWalletCredit(res.data.walletCredit);
                      if (res.data.transaction) {
                        setTxns((prev) => [res.data.transaction, ...prev]);
                      }
                      refreshUser();
                      cart.showToast(`Redeemed ${pts} pts for ₹${pts / 10} AXKART Credit!`);
                      return;
                    }
                    cart.showToast(res.error || "Unable to redeem points");
                    return;
                  }
                  cart.showToast(`Redeemed ${pts} pts for ₹${pts / 10} discount!`);
                }}
              >
                Redeem Now →
              </button>
            </div>
          </div>

          {/* Transaction History */}
          <div className="section-card">
            <h3>Rewards &amp; Credits Transaction History</h3>
            <div className="txn-table-wrap">
              <table className="txn-table">
                <thead>
                  <tr>
                    <th>Date &amp; Time</th>
                    <th>Transaction</th>
                    <th>Points / Credits</th>
                    <th>Order ID / Ref.</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {txns.map((t, i) => (
                    <tr key={t._id || t.ref || i}>
                      <td>{t.date}</td>
                      <td><b>{t.title}</b><br /><small>{t.sub}</small></td>
                      <td className={t.positive ? "green-txt" : "red-txt"}><b>{t.delta}</b></td>
                      <td>{t.ref}</td>
                      <td><span className="tag-green-soft"><CheckCircle2 size={11} /> {t.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
