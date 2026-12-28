import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { seedDatabase } from "./seedData.js";

async function run() {
  await connectDB();
  await seedDatabase({ force: true });
  await mongoose.disconnect();
  console.log("[seed] Done");
}

run().catch((err) => {
  console.error("[seed] Failed:", err);
  process.exit(1);
});
