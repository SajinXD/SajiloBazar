import { Router } from "express";
import { query } from "../db.js";

const router = Router();

router.get("/", async (req, res) => {
  const { userId } = req.query;
  if (!userId) return res.status(400).json({ error: "userId required" });
  const { rows } = await query(
    "SELECT * FROM notifications WHERE user_id=$1 ORDER BY created_at DESC LIMIT 50",
    [userId]
  );
  res.json(rows);
});

// mark-all-read MUST come before /:id/read to avoid route conflict
router.patch("/mark-all-read", async (req, res) => {
  const { userId } = req.body;
  if (!userId) return res.status(400).json({ error: "userId required" });
  await query("UPDATE notifications SET read=TRUE WHERE user_id=$1", [userId]);
  res.json({ message: "All notifications marked as read" });
});

router.patch("/:id/read", async (req, res) => {
  const { rows } = await query("UPDATE notifications SET read=TRUE WHERE id=$1 RETURNING *", [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: "Notification not found" });
  res.json(rows[0]);
});

router.post("/", async (req, res) => {
  const { userId, title, body, type } = req.body;
  const { rows } = await query(
    "INSERT INTO notifications (user_id, title, body, type) VALUES ($1,$2,$3,$4) RETURNING *",
    [userId, title, body, type]
  );
  res.status(201).json(rows[0]);
});

export default router;
