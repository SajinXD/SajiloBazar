-- SajiloNepal database schema
-- Run: psql -U postgres -d sajilonepal -f migrations/001_init.sql

CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  email         VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name     VARCHAR(255),
  business_name VARCHAR(255),
  pan_number    VARCHAR(20),
  phone         VARCHAR(20),
  district      VARCHAR(100),
  address       TEXT,
  postal_code   VARCHAR(20),
  role          VARCHAR(20) NOT NULL DEFAULT 'buyer',  -- 'buyer' | 'supplier'
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS procurement_requests (
  id          SERIAL PRIMARY KEY,
  buyer_id    INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product     VARCHAR(255) NOT NULL,
  qty         NUMERIC NOT NULL,
  unit        VARCHAR(50),
  category    VARCHAR(100),
  specs       TEXT,
  deadline    DATE,
  location    VARCHAR(100),
  status      VARCHAR(50) NOT NULL DEFAULT 'active', -- 'active' | 'group' | 'closed' | 'fulfilled'
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bids (
  id           SERIAL PRIMARY KEY,
  request_id   INT NOT NULL REFERENCES procurement_requests(id) ON DELETE CASCADE,
  supplier_id  INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  unit_price   NUMERIC NOT NULL,
  total_price  NUMERIC,
  currency     VARCHAR(10) NOT NULL DEFAULT 'NPR',
  delivery_days INT,
  notes        TEXT,
  accepted     BOOLEAN NOT NULL DEFAULT FALSE,
  accepted_at  TIMESTAMPTZ,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (request_id, supplier_id)
);

CREATE TABLE IF NOT EXISTS group_buys (
  id           SERIAL PRIMARY KEY,
  product      VARCHAR(255) NOT NULL,
  category     VARCHAR(100),
  target_qty   NUMERIC NOT NULL,
  current_qty  NUMERIC NOT NULL DEFAULT 0,
  unit         VARCHAR(50),
  deadline     DATE,
  saving_pct   VARCHAR(10),
  status       VARCHAR(50) NOT NULL DEFAULT 'open',  -- 'open' | 'funded' | 'closed'
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS group_buy_members (
  id         SERIAL PRIMARY KEY,
  group_id   INT NOT NULL REFERENCES group_buys(id) ON DELETE CASCADE,
  user_id    INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  qty        NUMERIC NOT NULL,
  joined_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (group_id, user_id)
);

CREATE TABLE IF NOT EXISTS notifications (
  id         SERIAL PRIMARY KEY,
  user_id    INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title      VARCHAR(255) NOT NULL,
  body       TEXT,
  type       VARCHAR(50),   -- 'bid' | 'group' | 'order' | 'system'
  read       BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_requests_buyer    ON procurement_requests(buyer_id);
CREATE INDEX IF NOT EXISTS idx_requests_status   ON procurement_requests(status);
CREATE INDEX IF NOT EXISTS idx_bids_request      ON bids(request_id);
CREATE INDEX IF NOT EXISTS idx_notifs_user_unread ON notifications(user_id, read);

-- Seed demo data (optional — remove in production)
INSERT INTO group_buys (product, category, target_qty, current_qty, unit, deadline, saving_pct) VALUES
  ('Basmati Rice',      'Food & Beverage', 2000, 1800, 'Kg',     '2026-04-29', '12%'),
  ('Construction Sand', 'Construction',    30,   25,   'Tonnes', '2026-05-02', '9%')
ON CONFLICT DO NOTHING;
