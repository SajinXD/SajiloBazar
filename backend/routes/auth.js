import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { query } from "../db.js";

const router     = Router();
const JWT_SECRET = process.env.JWT_SECRET || "sajilonepal-dev-secret";

function makeToken(u) {
  return jwt.sign({ id: u.id, email: u.email, role: u.role }, JWT_SECRET, { expiresIn: "7d" });
}
function toUser(u) {
  return { id: u.id, email: u.email, fullName: u.full_name, businessName: u.business_name, panNumber: u.pan_number, phone: u.phone, district: u.district, role: u.role };
}

router.post("/register", async (req, res) => {
  const { email, password, businessName, fullName, pan, phone, district, role = "buyer" } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Email and password required" });
  const hash = await bcrypt.hash(password, 10);
  try {
    const { rows } = await query(
      `INSERT INTO users (email, password_hash, business_name, full_name, pan_number, phone, district, role)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
       RETURNING id, email, full_name, business_name, pan_number, phone, district, role`,
      [email, hash, businessName, fullName, pan, phone, district, role]
    );
    res.status(201).json({ token: makeToken(rows[0]), user: toUser(rows[0]) });
  } catch (e) {
    if (e.code === "23505") return res.status(409).json({ error: "Email already registered" });
    console.error(e);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const { rows } = await query("SELECT * FROM users WHERE email=$1", [email]);
  const user = rows[0];
  if (!user || !(await bcrypt.compare(password, user.password_hash)))
    return res.status(401).json({ error: "Invalid email or password" });
  res.json({ token: makeToken(user), user: toUser(user) });
});

// GET current user profile
router.get("/me", async (req, res) => {
  const h = req.headers.authorization;
  if (!h?.startsWith("Bearer ")) return res.status(401).json({ error: "Unauthorized" });
  try {
    const { id } = jwt.verify(h.slice(7), JWT_SECRET);
    const { rows } = await query(
      "SELECT id, email, full_name, business_name, pan_number, phone, district, role FROM users WHERE id=$1", [id]
    );
    if (!rows[0]) return res.status(404).json({ error: "Not found" });
    res.json(toUser(rows[0]));
  } catch { res.status(401).json({ error: "Invalid token" }); }
});

// PATCH update profile
router.patch("/profile", async (req, res) => {
  const h = req.headers.authorization;
  if (!h?.startsWith("Bearer ")) return res.status(401).json({ error: "Unauthorized" });
  try {
    const { id } = jwt.verify(h.slice(7), JWT_SECRET);
    const { fullName, businessName, phone, district } = req.body;
    const { rows } = await query(
      `UPDATE users SET full_name=$1, business_name=$2, phone=$3, district=$4
       WHERE id=$5
       RETURNING id, email, full_name, business_name, pan_number, phone, district, role`,
      [fullName, businessName, phone, district, id]
    );
    res.json(toUser(rows[0]));
  } catch { res.status(401).json({ error: "Invalid token" }); }
});

export default router;
