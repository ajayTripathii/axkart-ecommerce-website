import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  Copy,
  CreditCard,
  Download,
  Home,
  LoaderCircle,
  Package,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { apiFetch, getToken } from "../api.js";
import { inr } from "../data.js";
import { useCart } from "../cart.jsx";

const methodNames = {
  upi: "UPI",
  card: "Credit / Debit Card",
  net: "Net Banking",
  cod: "Cash on Delivery",
};

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "—";

function downloadReceiptFile(order, payment, paymentMethod) {
  const referenceId = payment?.providerPaymentId || order.orderId;
  const items = Array.isArray(order.items) ? order.items : [];
  const rows = items
    .map(
      (item) =>
        `<tr><td>${item.name || "Item"} × ${item.qty || 1}</td><td style="text-align:right">${inr(
          Number(item.price || 0) * Number(item.qty || 1)
        )}</td></tr>`
    )
    .join("");

  const html = `<!doctype html><html><head><meta charset="utf-8"><title>AXKART Receipt - ${order.orderId}</title>
  <style>body{font-family:system-ui,-apple-system,sans-serif;max-width:560px;margin:40px auto;padding:24px;color:#0f172a}
  h1{margin:0 0 4px;font-size:22px}p.sub{margin:0 0 20px;color:#64748b;font-size:13px}
  .box{border:1px solid #e2e8f0;border-radius:12px;padding:18px;margin-bottom:18px}
  table{width:100%;border-collapse:collapse;font-size:13px}td{padding:8px 0;border-bottom:1px solid #f1f5f9}
  .total td{border-bottom:0;font-weight:700;font-size:15px;padding-top:12px}</style></head>
  <body><h1>AXKART Payment Receipt</h1><p class="sub">Order ${order.orderId} · ${formatDate(
    order.createdAt || order.date
  )}</p>
  <div class="box"><table>
    <tr><td>Status</td><td style="text-align:right"><b>${
      order.paymentMethod === "cod" ? "Order Confirmed (COD)" : "Paid"
    }</b></td></tr>
    <tr><td>Method</td><td style="text-align:right">${paymentMethod}</td></tr>
    <tr><td>Reference ID</td><td style="text-align:right">${referenceId}</td></tr>
  </table></div>
  <div class="box"><table>${rows}<tr class="total"><td>Total Paid</td><td style="text-align:right">${inr(
    order.payable
  )}</td></tr></table></div>
  </body></html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `AXKART-Receipt-${order.orderId}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const cart = useCart();
  const orderId =
    new URLSearchParams(location.search).get("orderId") ||
    location.state?.order?.orderId;

  const [order, setOrder] = useState(null);
  const [payment, setPayment] = useState(null);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    let live = true;
    if (!getToken() || !orderId) {
      setState("unknown");
      return () => {
        live = false;
      };
    }

    Promise.all([
      apiFetch(`/api/orders/${encodeURIComponent(orderId)}`),
      apiFetch(`/api/payments/${encodeURIComponent(orderId)}`),
    ])
      .then(([orderRes, paymentRes]) => {
        if (!live) return;
        if (!orderRes.ok) {
          setError(orderRes.error || "We couldn't retrieve this order.");
          setState("unknown");
          return;
        }
        const actualOrder = orderRes.data?.order;
        const latestPayment =
          paymentRes.ok && paymentRes.data?.payments?.[0]
            ? paymentRes.data.payments[0]
            : null;
        setOrder(actualOrder || null);
        setPayment(latestPayment);

        if (
          actualOrder?.paymentStatus === "paid" ||
          (actualOrder?.paymentMethod === "cod" &&
            actualOrder?.status !== "Pending Payment")
        ) {
          setState("success");
        } else if (
          actualOrder?.paymentStatus === "failed" ||
          actualOrder?.paymentStatus === "cancelled"
        ) {
          navigate(
            `/payment-failed?orderId=${encodeURIComponent(orderId)}&status=${
              actualOrder.paymentStatus
            }`,
            { replace: true }
          );
        } else {
          setState("pending");
        }
      })
      .catch(() => {
        if (live) {
          setError("We couldn't confirm the latest payment status.");
          setState("pending");
        }
      });

    return () => {
      live = false;
    };
  }, [orderId, navigate]);

  if (state === "loading") {
    return (
      <main className="pr-stage">
        <section className="pr-card pr-card--loading">
          <div className="pr-icon-wrap">
            <LoaderCircle className="pr-spin" size={38} />
          </div>
          <h1 className="pr-title">Confirming Payment</h1>
          <p className="pr-subtitle">
            Please wait while AXKART verifies your transaction.
          </p>
        </section>
      </main>
    );
  }

  if (state === "pending") {
    return (
      <main className="pr-stage pr-stage--pending">
        <section className="pr-card">
          <div className="pr-icon-wrap pr-icon-wrap--pending">
            <span className="pr-ring" />
            <span className="pr-ring pr-ring--delay" />
            <span className="pr-badge-circle pr-badge-circle--pending">
              <LoaderCircle className="pr-spin" style={{ color: "#fff" }} size={34} />
            </span>
          </div>
          <h1 className="pr-title">Payment Pending</h1>
          <p className="pr-subtitle">
            {error ||
              "Your payment is awaiting confirmation from the provider. Please do not pay again."}
          </p>
          <div className="pr-actions">
            <button
              type="button"
              className="pr-btn pr-btn--warning"
              onClick={() => window.location.reload()}
            >
              <RefreshCw size={16} /> Check Status Again
            </button>
            <Link className="pr-btn pr-btn--secondary" to="/">
              <Home size={16} /> Back to Home Page
            </Link>
          </div>
        </section>
      </main>
    );
  }

  if (state !== "success" || !order) {
    return (
      <main className="pr-stage pr-stage--cancelled">
        <section className="pr-card">
          <div className="pr-icon-wrap pr-icon-wrap--cancelled">
            <span className="pr-badge-circle pr-badge-circle--cancelled">
              <AlertTriangle size={34} />
            </span>
          </div>
          <h1 className="pr-title">Order Unavailable</h1>
          <p className="pr-subtitle">
            {error || "We couldn't find this order in your history."}
          </p>
          <div className="pr-actions">
            <Link className="pr-btn pr-btn--secondary" to="/orders">
              <Package size={16} /> View Order History
            </Link>
            <Link className="pr-btn pr-btn--secondary" to="/">
              <Home size={16} /> Back to Home Page
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const isCod = order.paymentMethod === "cod";
  const paymentMethod =
    methodNames[order.paymentMethod] || order.paymentMethod || "Online Payment";
  const referenceId = payment?.providerPaymentId || order.orderId;
  const orderDate = formatDate(order.createdAt || order.date);

  const copyRef = () => {
    navigator.clipboard?.writeText(referenceId);
    cart.showToast("Reference ID copied");
  };

  const handleDownloadReceipt = () => {
    downloadReceiptFile(order, payment, paymentMethod);
    cart.showToast("Receipt downloaded");
  };

  return (
    <main className="pr-stage">
      <section className="pr-card" aria-label="Payment Successful">
        <div className="pr-icon-wrap">
          <span className="pr-ring" />
          <span className="pr-ring pr-ring--delay" />
          <div className="pr-sparkles" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <span className="pr-badge-circle pr-badge-circle--success">
            <svg
              className="pr-svg-icon"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="pr-check-path"
                d="M9.5 18.5L15.5 24.5L27 12"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        <h1 className="pr-title">
          {isCod ? "Order Confirmed" : "Payment Successful"}
        </h1>
        <p className="pr-subtitle">
          {isCod
            ? "Your Cash on Delivery order has been placed"
            : "Your transaction was completed"}
        </p>

        <div className="pr-amount">{inr(order.payable)}</div>

        <span className={`pr-pill ${isCod ? "pr-pill--cod" : "pr-pill--paid"}`}>
          {isCod ? "Pay on Delivery" : "Paid"}
        </span>

        <div className="pr-details">
          <div className="pr-detail-row">
            <span className="pr-detail-label">Date</span>
            <span className="pr-detail-value">{orderDate}</span>
          </div>
          <div className="pr-detail-row">
            <span className="pr-detail-label">Method</span>
            <span className="pr-detail-value">
              <CreditCard size={15} />
              {paymentMethod}
            </span>
          </div>
          <div className="pr-detail-row">
            <span className="pr-detail-label">Reference ID</span>
            <span className="pr-detail-value">
              {referenceId}
              <button
                type="button"
                className="pr-copy-btn"
                onClick={copyRef}
                aria-label="Copy Reference ID"
              >
                <Copy size={12} />
              </button>
            </span>
          </div>
        </div>

        <div className="pr-actions">
          <button
            type="button"
            className="pr-btn pr-btn--success"
            onClick={handleDownloadReceipt}
          >
            <Download size={16} /> Download Receipt
          </button>
          <Link className="pr-btn pr-btn--secondary" to="/">
            <Home size={16} /> Back to Home Page
          </Link>
        </div>

        <div className="pr-sub-links">
          <Link
            to={`/orders/detail?id=${encodeURIComponent(order.orderId)}`}
            state={{ order }}
          >
            <Package size={14} /> Track Order
          </Link>
          <Link to="/orders">View All Orders</Link>
        </div>

        <div className="pr-safety-foot">
          <ShieldCheck size={14} />
          <span>Secured by AXKART Checkout</span>
        </div>
      </section>
    </main>
  );
}
