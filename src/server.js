import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { connectDB } from "./config/db.js";
import app from "./app.js";

// PROJECT ROOT (TaskManager/.env)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.resolve(__dirname, "../.env");

const result = dotenv.config({ path: envPath });
if (result.error) {
  console.error("Failed to load .env from:", envPath);
  console.error(result.error);
  process.exit(1);
}

// Helpful debug
console.log("Loaded .env from:", envPath);
console.log("Env keys loaded:", Object.keys(result.parsed || {}).join(", ") || "(none)");

//Validate required env vars
function requireEnv(name) {
  const v = process.env[name];
  if (!v) {
    console.error("Missing env var:", name);
    console.error("Check your .env file at:", envPath);
    console.error("It must contain a line like:", `${name}=...`);
    process.exit(1);
  }
  return v;
}

const PORT = process.env.PORT || 4000;
const MONGODB_URI = requireEnv("MONGODB_URI");
requireEnv("JWT_SECRET");

//Start server
async function start() {
  await connectDB(MONGODB_URI);

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
