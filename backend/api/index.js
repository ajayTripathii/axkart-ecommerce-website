import app, { validateEnvironment } from "../src/app.js";
import { connectDB } from "../src/config/db.js";

export default async function handler(req, res) {
  validateEnvironment();
  await connectDB();
  return app(req, res);
}
