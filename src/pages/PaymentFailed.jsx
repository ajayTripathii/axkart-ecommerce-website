import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Clock3,
  Home,
  LoaderCircle,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
} from "lucide-react";
import { apiFetch, getToken } from "../api.js";
import { inr } from "../data.js";

const safeMessage = (value) => {
  const text = String(value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/[\r\n\t]+/g, " ")
    .trim();
  return text ? text.slice(0, 200) : "";
};

export default function PaymentFailed() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const orderId =
    params.get("orderId") || location.state?.order?.orderId;
  const requested = params.get("status") || location.state?.status || "failed";

  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState(location.state?.reason || "");

  useEffect(() => {
    let live = true;
    if (!orderId || !getToken()) {
      setStatus(requested === "cancelled" ? "cancelled" : "failed");
      return () => {
        live = false;
      };
    }

    Promise.all([
      apiFetch(`/api/orders/${encodeURIComponent(orderId)}`),
      apiFetch(`/api/payments/${encodeURIComponent(orderId)}`),
    ])
      .then(([o, p]) => {
        if (!live) return;
        if (o.ok && o.data?.order) {
          const actual = o.data.order;
          setOrder(actual);
          const latest = p.ok ? p.data?.payments?.[0] : null;

          if (actual.paymentStatus === "paid") {
            navigate(
              `/order-success?orderId=${encodeURIComponent(orderId)}`,
              { replace: true }
            );
            return;
          }

          if (
            actual.paymentStatus === "pending" ||
            latest?.status === "created" ||
            latest?.status === "pending"
          ) {
            setStatus("pending");
          } else if (
            actual.paymentStatus === "cancelled" ||
            latest?.status === "cancelled" ||
            requested === "cancelled"
          ) {
            setStatus("cancelled");
          } else {
            setStatus("failed");
          }

          if (latest?.failureReason) {
            setMessage(latest.failureReason);
          }
        } else {
          setStatus(requested === "cancelled" ? "cancelled" : "failed");
        }
      })
      .catch(() => {
        if (live) setStatus("pending");
      });

    return () => {
      live = false;
    };
  }, [orderId, navigate, requested]);

  if (status === "loading") {
    return (
      <main className="pr-stage pr-stage--failed">
        <section className="pr-card pr-card--loading">
          <div className="pr-icon-wrap pr-icon-wrap--failed">
            <LoaderCircle className="pr-spin" style={{ color: "#f87171" }} size={38} />
          </div>
          <h1 className="pr-title">Checking Payment</h1>
          <p className="pr-subtitle">
            Verifying the latest transaction status with AXKART.
          </p>
        </section>
      </main>
    );
  }

  const isPending = status === "pending";
  const isCancelled = status === "cancelled";

  const stageClass = isPending
    ? "pr-stage pr-stage--pending"
    : isCancelled
    ? "pr-stage pr-stage--cancelled"
    : "pr-stage pr-stage--failed";

  const iconWrapClass = isPending
    ? "pr-icon-wrap pr-icon-wrap--pending"
    : isCancelled
    ? "pr-icon-wrap pr-icon-wrap--cancelled"
    : "pr-icon-wrap pr-icon-wrap--failed";

  const badgeClass = isPending
    ? "pr-badge-circle pr-badge-circle--pending"
    : isCancelled
    ? "pr-badge-circle pr-badge-circle--cancelled"
    : "pr-badge-circle pr-badge-circle--failed";

  const title = isPending
    ? "Payment Pending"
    : isCancelled
    ? "Payment Cancelled"
    : "Payment Failed";

  const subtitle = isPending
    ? "We haven't received final confirmation from your payment provider yet. Please wait before retrying."
    : isCancelled
    ? "You cancelled the payment window before completing the transaction. No amount was charged."
    : "Your payment could not be processed. Please try again or use a different payment method.";

  const cleanReason = safeMessage(message);

  return (
    <main className={stageClass}>
      <section className="pr-card" aria-label={title}>
        <div className={iconWrapClass}>
          <span className="pr-ring" />
          <span className="pr-ring pr-ring--delay" />
          <span className={badgeClass}>
            {isPending ? (
              <Clock3 size={34} />
            ) : (
              <svg
                className="pr-svg-icon"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="pr-x-line1"
                  d="M11.5 11.5L24.5 24.5"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  className="pr-x-line2"
                  d="M24.5 11.5L11.5 24.5"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </span>
        </div>

        <h1 className="pr-title">{title}</h1>
        <p className="pr-subtitle">{subtitle}</p>

        {Number.isFinite(Number(order?.payable)) && (
          <div className="pr-amount">{inr(order.payable)}</div>
        )}

        {cleanReason && !isPending && (
          <div
            className={`pr-reason-box ${
              isCancelled ? "pr-reason-box--neutral" : ""
            }`}
          >
            {cleanReason}
          </div>
        )}

        <div className="pr-actions">
          {isPending ? (
            <button
              type="button"
              className="pr-btn pr-btn--warning"
              onClick={() => window.location.reload()}
            >
              <RefreshCw size={16} /> Check Status Again
            </button>
          ) : (
            <Link className="pr-btn pr-btn--danger" to="/checkout">
              <RefreshCw size={16} /> Try Again
            </Link>
          )}
          <Link className="pr-btn pr-btn--secondary" to="/">
            <Home size={16} /> Back to Home Page
          </Link>
        </div>

        <div className="pr-sub-links">
          <Link to="/cart">
            <ShoppingCart size={14} /> Return to Cart
          </Link>
        </div>

        <div className="pr-safety-foot">
          <ShieldCheck size={14} />
          <span>Your cart items are safe with AXKART</span>
        </div>
      </section>
    </main>
  );
}
