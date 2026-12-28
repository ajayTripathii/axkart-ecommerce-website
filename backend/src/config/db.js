import dns from "node:dns";
import mongoose from "mongoose";

try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch {
  // Ignore DNS override failures in restricted environments.
}

/**
 * Connect to MongoDB using MONGO_URI from environment.
 * Reuses an active or pending connection across serverless invocations.
 */
export async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }
  if (!globalThis.__axkartMongoPromise) {
    const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/axkart";
    mongoose.set("strictQuery", true);
    globalThis.__axkartMongoPromise = mongoose
      .connect(uri, {
        maxPoolSize: Number(process.env.MONGO_MAX_POOL_SIZE) || 20,
        minPoolSize: Number(process.env.MONGO_MIN_POOL_SIZE) || 0,
        serverSelectionTimeoutMS:
          Number(process.env.MONGO_SERVER_SELECTION_TIMEOUT_MS) || 5000,
        socketTimeoutMS: Number(process.env.MONGO_SOCKET_TIMEOUT_MS) || 30000,
      })
      .then((conn) => {
        console.log(`[db] Connected to MongoDB: ${mongoose.connection.name}`);
        return conn;
      })
      .catch((err) => {
        globalThis.__axkartMongoPromise = null;
        throw err;
      });
  }
  return globalThis.__axkartMongoPromise;
}
