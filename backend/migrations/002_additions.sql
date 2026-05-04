-- Run this in pgAdmin on your SajiloNepal database (Query Tool → paste → F5)

ALTER TABLE procurement_requests ADD COLUMN IF NOT EXISTS price_min NUMERIC;
ALTER TABLE procurement_requests ADD COLUMN IF NOT EXISTS price_max NUMERIC;

ALTER TABLE group_buys ADD COLUMN IF NOT EXISTS creator_id INT REFERENCES users(id);
ALTER TABLE group_buys ADD COLUMN IF NOT EXISTS creator_role VARCHAR(20) DEFAULT 'buyer';

CREATE INDEX IF NOT EXISTS idx_bids_supplier      ON bids(supplier_id);
CREATE INDEX IF NOT EXISTS idx_bids_accepted      ON bids(accepted);
CREATE INDEX IF NOT EXISTS idx_groups_status      ON group_buys(status);

-- Convenience view: orders (accepted bids with full context)
CREATE OR REPLACE VIEW order_details AS
SELECT
  b.id,
  b.request_id,
  b.supplier_id,
  b.unit_price,
  b.total_price,
  b.currency,
  b.delivery_days,
  b.notes,
  b.accepted_at,
  pr.product,
  pr.qty,
  pr.unit,
  pr.location,
  pr.deadline,
  pr.category,
  pr.buyer_id,
  buyer.email        AS buyer_email,
  buyer.business_name AS buyer_name,
  supplier.email        AS supplier_email,
  supplier.business_name AS supplier_name
FROM bids b
JOIN procurement_requests pr ON b.request_id = pr.id
JOIN users buyer    ON pr.buyer_id    = buyer.id
JOIN users supplier ON b.supplier_id  = supplier.id
WHERE b.accepted = TRUE;
