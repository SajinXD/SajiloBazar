import { Router } from "express";
import { query } from "../db.js";

const router = Router();

router.get("/", async (req, res) => {
  const { category, status, location, buyer_id } = req.query;
  let sql = `SELECT r.*, COUNT(b.id)::int AS bid_count
             FROM procurement_requests r
             LEFT JOIN bids b ON r.id = b.request_id
             WHERE 1=1`;
  const vals = [];
  if (category) { vals.push(category); sql += ` AND r.category=$${vals.length}`; }
  if (status) { vals.push(status); sql += ` AND r.status=$${vals.length}`; }
  if (location) { vals.push(location); sql += ` AND r.location=$${vals.length}`; }
  if (buyer_id) { vals.push(buyer_id); sql += ` AND r.buyer_id=$${vals.length}`; }
  sql += " GROUP BY r.id ORDER BY r.created_at DESC";
  const { rows } = await query(sql, vals);
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const { rows } = await query(
    `SELECT r.*, COUNT(b.id)::int AS bid_count
     FROM procurement_requests r LEFT JOIN bids b ON r.id=b.request_id
     WHERE r.id=$1 GROUP BY r.id`,
    [req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: "Request not found" });
  res.json(rows[0]);
});

router.post("/", async (req, res) => {
  const { buyerId, product, qty, unit, category, specs, deadline, location, priceMin, priceMax } = req.body;
  if (!product || !qty || !category) return res.status(400).json({ error: "product, qty, category required" });
  const { rows } = await query(
    `INSERT INTO procurement_requests (buyer_id, product, qty, unit, category, specs, deadline, location, price_min, price_max)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
    [buyerId, product, qty, unit, category, specs, deadline, location, priceMin || null, priceMax || null]
  );
  // Notify all suppliers
  try {
    const { rows: suppliers } = await query("SELECT id FROM users WHERE role='supplier'");
    for (const s of suppliers) {
      await query(
        "INSERT INTO notifications (user_id, title, body, type) VALUES ($1,$2,$3,$4)",
        [s.id, "New procurement request", `New request: ${product} — ${qty} ${unit || ""} in ${location || "Nepal"}`, "system"]
      );
    }
  } catch (e) { console.error("Notification error:", e.message); }
  res.status(201).json(rows[0]);
});

router.patch("/:id/status", async (req, res) => {
  const { rows } = await query(
    "UPDATE procurement_requests SET status=$1 WHERE id=$2 RETURNING *",
    [req.body.status, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: "Request not found" });
  res.json(rows[0]);
});

router.delete("/:id", async (req, res) => {
  await query("DELETE FROM procurement_requests WHERE id=$1", [req.params.id]);
  res.status(204).end();
});

export default router;
