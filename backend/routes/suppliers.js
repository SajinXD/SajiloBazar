import { Router } from "express";
import { query } from "../db.js";

const router = Router();

// GET all supplier profiles with stats
router.get("/", async (req, res) => {
  const { rows } = await query(
    `SELECT u.id, u.email, u.full_name, u.business_name, u.district, u.phone, u.created_at,
            COUNT(b.id)::int          AS total_bids,
            COUNT(CASE WHEN b.accepted=TRUE THEN 1 END)::int AS won_bids,
            MIN(b.unit_price)         AS lowest_price
     FROM users u
     LEFT JOIN bids b ON u.id = b.supplier_id
     WHERE u.role = 'supplier'
     GROUP BY u.id
     ORDER BY won_bids DESC, total_bids DESC`
  );
  res.json(rows);
});

// GET single supplier profile
router.get("/:id", async (req, res) => {
  const { rows } = await query(
    `SELECT u.id, u.email, u.full_name, u.business_name, u.district, u.phone, u.created_at,
            COUNT(b.id)::int          AS total_bids,
            COUNT(CASE WHEN b.accepted=TRUE THEN 1 END)::int AS won_bids
     FROM users u
     LEFT JOIN bids b ON u.id = b.supplier_id
     WHERE u.id=$1 AND u.role='supplier'
     GROUP BY u.id`,
    [req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: "Supplier not found" });
  res.json(rows[0]);
});

export default router;
