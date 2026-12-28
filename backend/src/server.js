import { createServer } from "node:http";
import { Server as SocketServer } from "socket.io";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import { connectDB } from "./config/db.js";
import { seedDatabase } from "./seed/seedData.js";
import app, { getCorsOrigins, validateEnvironment } from "./app.js";

const httpServer = createServer(app);
const PORT = Number(process.env.PORT) || 5001;

const io = new SocketServer(httpServer, {
  cors: { origin: getCorsOrigins(), credentials: true },
});
app.set("io", io);
io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  try {
    if (!process.env.JWT_SECRET || !token) {
      return next(new Error("Unauthorized socket connection."));
    }
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = payload.sub;
    socket.join(`user:${payload.sub}`);
    User.findById(payload.sub)
      .then((user) => {
        if (["admin", "super_admin", "staff"].includes(user?.role)) {
          socket.join("admins");
        }
        next();
      })
      .catch(() => next(new Error("Unauthorized socket connection.")));
  } catch {
    next(new Error("Unauthorized socket connection."));
  }
});
io.on("connection", (socket) => {
  socket.emit("connection:ready", { userId: socket.userId });
});

export { app, io };

async function ensureAdminAccount() {
  const email = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = String(process.env.ADMIN_PASSWORD || "");
  const phone = String(process.env.ADMIN_PHONE || "").replace(/\D/g, "");
  const name = String(process.env.ADMIN_NAME || "AXKART Administrator").trim();
  if (!email && !password && !phone) {
    console.warn("[admin] ADMIN_* values not set; automatic admin bootstrap skipped.");
    return;
  }
  if (!email || password.length < 12 || phone.length !== 10) {
    throw new Error("Set ADMIN_EMAIL, ADMIN_PHONE (10 digits), and ADMIN_PASSWORD (12+ characters) together.");
  }
  const existing = await User.findOne({ email });
  if (existing) {
    if (!["admin", "super_admin", "staff"].includes(existing.role)) {
      existing.name = name;
      existing.phone = phone;
      existing.passwordHash = await bcrypt.hash(password, 12);
      existing.role = "super_admin";
      existing.isActive = true;
      await existing.save();
      console.log(`[admin] Existing account promoted to administrator: ${email}`);
      return;
    }
    console.log(`[admin] Existing administrator verified: ${email}`);
    return;
  }
  const passwordHash = await bcrypt.hash(password, 12);
  await User.create({ name, email, phone, passwordHash, role: "super_admin", isActive: true, rewardPoints: 0, walletCredit: 0 });
  console.log(`[admin] Initial administrator created: ${email}`);
}

async function start() {
  validateEnvironment();
  await connectDB();
  if (process.env.SEED_ON_STARTUP === "true") await seedDatabase();
  await ensureAdminAccount();
  httpServer.listen(PORT, () => {
    console.log(`[server] AXKART API listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("[startup] Failed to start server:", err);
  process.exit(1);
});
