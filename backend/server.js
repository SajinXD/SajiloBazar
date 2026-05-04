import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes    from "./routes/auth.js";
import requestRoutes from "./routes/requests.js";
import bidRoutes     from "./routes/bids.js";
import groupRoutes   from "./routes/groups.js";
import notifRoutes     from "./routes/notifications.js";
import supplierRoutes  from "./routes/suppliers.js";

const app  = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

app.get("/", (_req, res) => res.json({ status: "ok", message: "SajiloNepal Backend is running" }));
app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "SajiloNepal API" }));

app.use("/api/auth",          authRoutes);
app.use("/api/requests",      requestRoutes);
app.use("/api/bids",          bidRoutes);
app.use("/api/groups",        groupRoutes);
app.use("/api/notifications", notifRoutes);
app.use("/api/suppliers",    supplierRoutes);

app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => console.log(`SajiloNepal API  →  http://localhost:${PORT}`));
