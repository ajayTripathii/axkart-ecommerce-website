import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import mongoose from "mongoose";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import addressRoutes from "./routes/address.routes.js";
import orderRoutes from "./routes/order.routes.js";
import rewardRoutes from "./routes/reward.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import commerceRoutes from "./routes/commerce.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import otpRoutes from "./routes/otp.routes.js";

const app = express();

export function getCorsOrigins() {
  const raw =
    process.env.CORS_ORIGIN || "http://localhost:5173,http://localhost:5174,http://localhost:5199,http://localhost:5200";
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

const DEV_ORIGIN_RE =
  /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\]|192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})(:\d+)?$/i;

export function isOriginAllowed(origin) {
  if (!origin) return true;
  const allowed = getCorsOrigins();
  if (allowed.includes(origin)) return true;
  for (const pattern of allowed) {
    if (pattern.includes("*")) {
      const escaped = pattern
        .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
        .replace(/\*/g, ".*");
      if (new RegExp(`^${escaped}$`, "i").test(origin)) return true;
    }
  }
  if (process.env.NODE_ENV !== "production" && DEV_ORIGIN_RE.test(origin)) {
    return true;
  }
  return false;
}

export const corsOptions = {
  origin(origin, callback) {
    if (isOriginAllowed(origin)) return callback(null, true);
    return callback(Object.assign(new Error("Origin not allowed by CORS."), { status: 403 }));
  },
  credentials: true,
};

export function validateEnvironment() {
  const production = process.env.NODE_ENV === "production";
  const livePayments = process.env.PAYMENT_MODE === "live";
  if (
    production &&
    (!process.env.MONGO_URI || process.env.MONGO_URI.includes("127.0.0.1"))
  ) {
    throw new Error("Production requires a configured MONGO_URI.");
  }
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET must be configured with at least 32 characters.");
  }
  if (
    production &&
    (!process.env.JWT_REFRESH_SECRET ||
      process.env.JWT_REFRESH_SECRET.length < 32)
  ) {
    throw new Error(
      "Production requires JWT_REFRESH_SECRET with at least 32 characters.",
    );
  }
  if (process.env.PAYMENT_MODE === "test" && process.env.PAYMENT_KEY_ID && !process.env.PAYMENT_KEY_ID.startsWith("rzp_test_")) {
    throw new Error("PAYMENT_MODE=test requires a Razorpay test key beginning with rzp_test_.");
  }
  if (process.env.PAYMENT_MODE === "live" && process.env.PAYMENT_KEY_ID?.startsWith("rzp_test_")) {
    throw new Error("PAYMENT_MODE=live requires a live Razorpay key.");
  }
  const origins = getCorsOrigins();
  if (
    production &&
    (origins.length === 0 || origins.some((o) => o.includes("localhost")))
  ) {
    throw new Error(
      "Production CORS_ORIGIN must contain only approved deployment origins.",
    );
  }
  if (production && livePayments && (!process.env.PAYMENT_KEY_ID || !process.env.PAYMENT_KEY_SECRET || !process.env.PAYMENT_WEBHOOK_SECRET)) {
    throw new Error(
      "Live payments require PAYMENT_KEY_ID, PAYMENT_KEY_SECRET, and PAYMENT_WEBHOOK_SECRET.",
    );
  }
}

app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(cors(corsOptions));
app.use(helmet());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 1500,
    standardHeaders: "draft-7",
    legacyHeaders: false,
  }),
);
app.use(
  express.json({
    limit: "2mb",
    verify: (req, _res, buffer) => {
      req.rawBody = Buffer.from(buffer);
    },
  }),
);
app.use(morgan("dev"));

app.get("/", (_req, res) => {
  res.json({
    ok: true,
    service: "AXKART API",
    health: "/api/health",
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    dbState:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    dbName: mongoose.connection.name,
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/addresses", addressRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/rewards", rewardRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api", commerceRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/otp", otpRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` });
});

app.use((err, _req, res, _next) => {
  console.error("[error]", err);
  res.status(err.status || 500).json({
    error: err.message || "Internal server error",
  });
});

export default app;
