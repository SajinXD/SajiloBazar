import { Router } from "express";
import { query } from "../db.js";

const router = Router();

// GET bids for a request (sorted cheapest first)
router.get("/request/:requestId", async (req, res) => {
  const { rows } = await query(
    `SELECT b.*, u.business_name AS supplier_name, u.email AS supplier_email
     FROM bids b JOIN users u ON b.supplier_id = u.id
     WHERE b.request_id=$1 ORDER BY b.unit_price ASC`,
    [req.params.requestId]
  );
  res.json(rows.map((b, i) => ({ ...b, best: i === 0 })));
});

// GET orders for a buyer (accepted bids on their requests)
router.get("/buyer/:buyerId", async (req, res) => {
  const { rows } = await query(
    `SELECT b.*, pr.product, pr.qty, pr.unit, pr.location, pr.deadline, pr.category,
            s.email AS supplier_email, s.business_name AS supplier_name
     FROM bids b
     JOIN procurement_requests pr ON b.request_id = pr.id
     JOIN users s ON b.supplier_id = s.id
     WHERE pr.buyer_id=$1 AND b.accepted=TRUE
     ORDER BY b.accepted_at DESC`,
    [req.params.buyerId]
  );
  res.json(rows);
});

// GET won orders for a supplier
router.get("/supplier/:supplierId", async (req, res) => {
  const { rows } = await query(
    `SELECT b.*, pr.product, pr.qty, pr.unit, pr.location, pr.deadline, pr.category,
            u.email AS buyer_email, u.business_name AS buyer_name
     FROM bids b
     JOIN procurement_requests pr ON b.request_id = pr.id
     JOIN users u ON pr.buyer_id = u.id
     WHERE b.supplier_id=$1 AND b.accepted=TRUE
     ORDER BY b.accepted_at DESC`,
    [req.params.supplierId]
  );
  res.json(rows);
});

// POST submit/update a bid
router.post("/", async (req, res) => {
  const { requestId, supplierId, unitPrice, totalPrice, currency = "NPR", deliveryDays, notes } = req.body;
  if (!requestId || !supplierId || !unitPrice) return res.status(400).json({ error: "requestId, supplierId, unitPrice required" });
  const { rows } = await query(
    `INSERT INTO bids (request_id, supplier_id, unit_price, total_price, currency, delivery_days, notes)
     VALUES ($1,$2,$3,$4,$5,$6,$7)
     ON CONFLICT (request_id, supplier_id) DO UPDATE
       SET unit_price=$3, total_price=$4, delivery_days=$6, notes=$7
     RETURNING *`,
    [requestId, supplierId, unitPrice, totalPrice, currency, deliveryDays, notes]
  );
  // Notify the buyer
  try {
    const { rows: rr } = await query("SELECT buyer_id, product FROM procurement_requests WHERE id=$1", [requestId]);
    const { rows: sr } = await query("SELECT business_name FROM users WHERE id=$1", [supplierId]);
    if (rr[0]) {
      await query("INSERT INTO notifications (user_id, title, body, type) VALUES ($1,$2,$3,$4)", [
        rr[0].buyer_id,
        "New bid received",
        `${sr[0]?.business_name || "A supplier"} submitted a bid of NPR ${unitPrice}/unit on your ${rr[0].product} request`,
        "bid",
      ]);
    }
  } catch (e) { console.error("notify:", e.message); }
  res.status(201).json(rows[0]);
});

// PATCH accept a bid → fulfill request + notify both parties
router.patch("/:id/accept", async (req, res) => {
  const { rows } = await query(
    "UPDATE bids SET accepted=TRUE, accepted_at=NOW() WHERE id=$1 RETURNING *",
    [req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: "Bid not found" });
  const bid = rows[0];
  try {
    const { rows: r } = await query(
      `SELECT pr.product, pr.buyer_id, s.business_name AS sup_name
       FROM procurement_requests pr JOIN users s ON s.id=$2 WHERE pr.id=$1`,
      [bid.request_id, bid.supplier_id]
    );
    if (r[0]) {
      await query("UPDATE procurement_requests SET status='fulfilled' WHERE id=$1", [bid.request_id]);
      await query("INSERT INTO notifications (user_id, title, body, type) VALUES ($1,$2,$3,$4)", [
        bid.supplier_id, "Bid accepted!",
        `Your bid on "${r[0].product}" was accepted. Prepare for delivery — a digital PO has been generated.`, "bid",
      ]);
      await query("INSERT INTO notifications (user_id, title, body, type) VALUES ($1,$2,$3,$4)", [
        r[0].buyer_id, "Order confirmed",
        `Your order for "${r[0].product}" is confirmed with ${r[0].sup_name || "the supplier"}.`, "order",
      ]);
    }
  } catch (e) { console.error("notify:", e.message); }
  res.json({ bid, message: "Bid accepted. Digital PO generated." });
});

export default router;
