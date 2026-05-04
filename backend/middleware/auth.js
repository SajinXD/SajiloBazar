import jwt from "jsonwebtoken";
const SECRET = process.env.JWT_SECRET || "sajilonepal-dev-secret";

export function requireAuth(req, res, next) {
  const h = req.headers.authorization;
  if (!h?.startsWith("Bearer ")) return res.status(401).json({ error: "Unauthorized" });
  try { req.user = jwt.verify(h.slice(7), SECRET); next(); }
  catch { res.status(401).json({ error: "Invalid token" }); }
}

export function optionalAuth(req, _res, next) {
  const h = req.headers.authorization;
  if (h?.startsWith("Bearer ")) {
    try { req.user = jwt.verify(h.slice(7), SECRET); } catch {}
  }
  next();
}
