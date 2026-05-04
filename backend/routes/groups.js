import { Router } from "express";
import { query } from "../db.js";

const router = Router();

router.get("/", async (req, res) => {
  const { category } = req.query;
  let sql = `SELECT g.*, COUNT(m.id)::int AS member_count
             FROM group_buys g LEFT JOIN group_buy_members m ON g.id=m.group_id
             WHERE g.status='open'`;
  const vals = [];
  if (category) { vals.push(category); sql += ` AND g.category=$1`; }
  sql += " GROUP BY g.id ORDER BY g.created_at DESC";
  const { rows } = await query(sql, vals);
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const { rows } = await query(
    `SELECT g.*, COUNT(m.id)::int AS member_count FROM group_buys g
     LEFT JOIN group_buy_members m ON g.id=m.group_id WHERE g.id=$1 GROUP BY g.id`,
    [req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: "Group not found" });
  res.json(rows[0]);
});

// POST create a group (buyer or supplier can create)
router.post("/", async (req, res) => {
  const { product, category, targetQty, unit, deadline, savingPct, creatorId } = req.body;
  if (!product || !targetQty || !category) return res.status(400).json({ error: "product, targetQty, category required" });
  const { rows } = await query(
    `INSERT INTO group_buys (product, category, target_qty, unit, deadline, saving_pct, creator_id)
     VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
    [product, category, targetQty, unit, deadline, savingPct, creatorId || null]
  );
  res.status(201).json(rows[0]);
});

// POST join a group
router.post("/:id/join", async (req, res) => {
  const { userId, qty } = req.body;
  if (!userId || !qty) return res.status(400).json({ error: "userId and qty required" });
  await query(
    "INSERT INTO group_buy_members (group_id, user_id, qty) VALUES ($1,$2,$3) ON CONFLICT (group_id,user_id) DO UPDATE SET qty=$3",
    [req.params.id, userId, qty]
  );
  const { rows } = await query(
    "UPDATE group_buys SET current_qty=(SELECT COALESCE(SUM(qty),0) FROM group_buy_members WHERE group_id=$1) WHERE id=$1 RETURNING *",
    [req.params.id]
  );
  const g = rows[0];
  // Notify creator when target is reached
  if (g && parseFloat(g.current_qty) >= parseFloat(g.target_qty) && g.creator_id) {
    try {
      await query("UPDATE group_buys SET status='funded' WHERE id=$1", [g.id]);
      await query("INSERT INTO notifications (user_id, title, body, type) VALUES ($1,$2,$3,$4)", [
        g.creator_id, "Group buy fully funded!",
        `Your ${g.product} group reached the target of ${g.target_qty} ${g.unit || ""}. Suppliers will be notified.`, "group",
      ]);
    } catch (e) { console.error("notify:", e.message); }
  }
  res.json({ group: rows[0], message: `Joined group buy. Savings: ${rows[0].saving_pct}` });
});

export default router;
