const express = require("express");
const jwt     = require("jsonwebtoken");
const redis   = require("redis");

const app = express();
app.use(express.json());

const PORT           = process.env.PORT           || 3001;
const JWT_SECRET     = process.env.JWT_SECRET     || "local-dev-secret";
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "edward";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "changeme";
const REDIS_HOST     = process.env.REDIS_HOST     || "localhost";
const REDIS_PASSWORD = process.env.REDIS_PASSWORD || "";

const redisClient = redis.createClient({
  socket:   { host: REDIS_HOST, port: 6379 },
  password: REDIS_PASSWORD || undefined,
});

redisClient.connect().catch(err => console.error("Redis connection error:", err));

app.get("/auth/health", (req, res) => res.json({ status: "UP" }));

app.post("/auth/login", async (req, res) => {
  const { username, password } = req.body;
  if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  const token = jwt.sign({ username, role: "admin" }, JWT_SECRET, { expiresIn: "8h" });
  res.json({ token });
});

app.get("/auth/verify", async (req, res) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) return res.status(401).json({ error: "No token" });
  const token = auth.split(" ")[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    res.json({ valid: true, payload });
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
});

app.post("/auth/logout", async (req, res) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) return res.status(400).json({ error: "No token" });
  const token = auth.split(" ")[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const ttl = payload.exp - Math.floor(Date.now() / 1000);
    if (ttl > 0) await redisClient.setEx(`blacklist:${token}`, ttl, "1");
  } catch {}
  res.json({ message: "Logged out" });
});

app.listen(PORT, () => console.log(`auth-service running on :${PORT}`));
