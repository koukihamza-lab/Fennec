-- ============================================================
-- FENNEC — Additive Migration 002
-- Adds missing tables and columns to existing Supabase schema
-- Nothing is dropped or destructively altered.
-- ============================================================

-- ============================================================
-- 1. Extend profiles table with FENNEC fields
-- ============================================================
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS first_name TEXT,
  ADD COLUMN IF NOT EXISTS last_name TEXT,
  ADD COLUMN IF NOT EXISTS phone TEXT,
  ADD COLUMN IF NOT EXISTS country TEXT,
  ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'customer'
    CHECK (role IN ('customer','support_agent','plan_manager','finance','admin','super_admin')),
  ADD COLUMN IF NOT EXISTS language TEXT NOT NULL DEFAULT 'en'
    CHECK (language IN ('en','fr','ar')),
  ADD COLUMN IF NOT EXISTS theme TEXT NOT NULL DEFAULT 'system'
    CHECK (theme IN ('light','dark','system')),
  ADD COLUMN IF NOT EXISTS avatar_url TEXT,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT now();

-- Backfill first_name/last_name from existing name column
UPDATE profiles SET
  first_name = COALESCE(SPLIT_PART(name, ' ', 1), ''),
  last_name = COALESCE(SUBSTRING(name FROM POSITION(' ' in name) + 1), '')
WHERE first_name IS NULL;

-- Re-create the handle_new_user function for the new schema
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, first_name, last_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'firstName', SPLIT_PART(COALESCE(NEW.raw_user_meta_data ->> 'name', ''), ' ', 1)),
    COALESCE(NEW.raw_user_meta_data ->> 'lastName', SUBSTRING(COALESCE(NEW.raw_user_meta_data ->> 'name', '') FROM POSITION(' ' IN COALESCE(NEW.raw_user_meta_data ->> 'name', ' ')) + 1))
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Update the is_admin function to check profiles table
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid()
    AND role IN ('admin', 'super_admin')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Update RLS on profiles — replace old policies with new ones
DROP POLICY IF EXISTS "Users update own profile" ON profiles;
DROP POLICY IF EXISTS "Users view own profile" ON profiles;

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can read all profiles"
  ON profiles FOR SELECT
  USING (is_admin());

CREATE POLICY "Admins can update all profiles"
  ON profiles FOR UPDATE
  USING (is_admin());

-- ============================================================
-- 2. Add updated_at to support_tickets
-- ============================================================
ALTER TABLE support_tickets
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT now();

-- ============================================================
-- 3. Create plans table
-- ============================================================
CREATE TABLE IF NOT EXISTS plans (
  id              TEXT PRIMARY KEY,
  name            TEXT NOT NULL,
  region          TEXT NOT NULL,
  countries       TEXT[] NOT NULL DEFAULT '{}',
  country_count   INT NOT NULL DEFAULT 0,
  data_amount     INT NOT NULL,
  data_unit       TEXT NOT NULL DEFAULT 'GB' CHECK (data_unit IN ('GB','MB')),
  duration        INT NOT NULL,
  duration_unit   TEXT NOT NULL DEFAULT 'days' CHECK (duration_unit IN ('days','months')),
  speed           TEXT NOT NULL DEFAULT '4G' CHECK (speed IN ('4G','5G')),
  type            TEXT NOT NULL DEFAULT 'data'
                  CHECK (type IN ('data','data+calls','data+calls+sms')),
  price_tnd       NUMERIC(10,2) NOT NULL,
  price_usd       NUMERIC(10,2),
  price_eur       NUMERIC(10,2),
  badge           TEXT CHECK (badge IN ('hot','popular','new', NULL)),
  featured        BOOLEAN NOT NULL DEFAULT false,
  sort_order      INT NOT NULL DEFAULT 0,
  description     TEXT,
  status          TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read active plans"
  ON plans FOR SELECT
  USING (status = 'active');

CREATE POLICY "Admins can manage plans"
  ON plans FOR ALL
  USING (is_admin());

-- ============================================================
-- 4. Create orders table
-- ============================================================
CREATE TABLE IF NOT EXISTS orders (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  plan_id         TEXT NOT NULL REFERENCES plans(id),
  plan_name       TEXT NOT NULL,
  amount          NUMERIC(10,2) NOT NULL,
  currency        TEXT NOT NULL DEFAULT 'TND',
  payment_method  TEXT NOT NULL CHECK (payment_method IN ('card','flouci','ussd','kash','stripe','paypal')),
  payment_status  TEXT NOT NULL DEFAULT 'pending'
                  CHECK (payment_status IN ('idle','initiating','redirecting','waiting','confirming','success','failed','cancelled','refunded')),
  order_status    TEXT NOT NULL DEFAULT 'pending'
                  CHECK (order_status IN ('pending','paid','provisioning','active','failed','refunded')),
  esim_id         UUID,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  activated_at    TIMESTAMPTZ,
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own orders"
  ON orders FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create orders"
  ON orders FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can manage orders"
  ON orders FOR ALL
  USING (is_admin());

-- ============================================================
-- 5. Create esims table
-- ============================================================
CREATE TABLE IF NOT EXISTS esims (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  order_id          UUID REFERENCES orders(id),
  plan_id           TEXT REFERENCES plans(id),
  provider          TEXT NOT NULL CHECK (provider IN ('airalo','celitech','esimgo')),
  provider_order_id TEXT,
  iccid             TEXT,
  activation_code   TEXT,
  smdp_address      TEXT,
  qr_code_url       TEXT,
  status            TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending','active','expired','depleted','error')),
  data_used_mb      NUMERIC NOT NULL DEFAULT 0,
  data_total_mb     INT NOT NULL,
  expires_at        TIMESTAMPTZ,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  activated_at      TIMESTAMPTZ,
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE esims ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own esims"
  ON esims FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage esims"
  ON esims FOR ALL
  USING (is_admin());

-- ============================================================
-- 6. Create payment_transactions table
-- ============================================================
CREATE TABLE IF NOT EXISTS payment_transactions (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id          UUID NOT NULL REFERENCES orders(id),
  gateway           TEXT NOT NULL CHECK (gateway IN ('konnect','cmi','flouci','kash','ussd','stripe','paypal')),
  gateway_txn_id    TEXT,
  amount            NUMERIC(10,2) NOT NULL,
  currency          TEXT NOT NULL DEFAULT 'TND',
  status            TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending','success','failed','refunded')),
  gateway_response  JSONB,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE payment_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage payment_transactions"
  ON payment_transactions FOR ALL
  USING (is_admin());

CREATE POLICY "Users can read own payment_transactions"
  ON payment_transactions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM orders WHERE orders.id = payment_transactions.order_id AND orders.user_id = auth.uid()
    )
  );

-- ============================================================
-- 7. Create promotions table
-- ============================================================
CREATE TABLE IF NOT EXISTS promotions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code            TEXT UNIQUE NOT NULL,
  description     TEXT,
  discount_type   TEXT NOT NULL CHECK (discount_type IN ('fixed','percentage')),
  discount_value  NUMERIC(10,2) NOT NULL,
  max_uses        INT,
  used_count      INT NOT NULL DEFAULT 0,
  applicable_plans TEXT[],
  expires_at      TIMESTAMPTZ,
  is_active       BOOLEAN NOT NULL DEFAULT true,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE promotions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read active promotions"
  ON promotions FOR SELECT
  USING (is_active = true AND (expires_at IS NULL OR expires_at > now()));

CREATE POLICY "Admins can manage promotions"
  ON promotions FOR ALL
  USING (is_admin());

-- ============================================================
-- 8. Seed plan data
-- ============================================================
INSERT INTO plans (id, name, region, countries, country_count, data_amount, data_unit, duration, duration_unit, speed, type, price_tnd, price_usd, price_eur, badge, featured, sort_order, description, status) VALUES
('global-5gb',    'Global 5GB',         'Global', ARRAY['Tunisia','France','Germany','Italy','Spain','UK','UAE','USA','Canada','Japan','China','Brazil','Australia','Egypt','Morocco'], 190, 5,  'GB',  7,  'days',  '5G', 'data',            29,  9,   8,   'popular', true,  1, 'Perfect for short trips - 5 GB of high-speed data in 190 countries.', 'active'),
('regional-10gb', 'Regional 10GB',      'MENA',   ARRAY['Tunisia','Algeria','Morocco','Egypt','UAE','Saudi Arabia','Qatar','Oman','Jordan','Lebanon'], 85,  10, 'GB',  15, 'days',  '5G', 'data+calls',     49,  15,  14,  'hot',     true,  2, '10 GB across MENA with voice - ideal for regional travelers.', 'active'),
('global-unlimited','Global Unlimited',  'Global', ARRAY['Tunisia','France','Germany','Italy','Spain','UK','UAE','USA'], 190, 50, 'GB',  30, 'days',  '5G', 'data+calls+sms', 89,  28,  26,  'new',     true,  3, 'Unlimited* data with calls & SMS. Best value for heavy users.', 'active'),
('europe-3gb',    'Europe 3GB',         'Europe', ARRAY['France','Germany','Italy','Spain','UK','Netherlands','Belgium','Switzerland','Portugal','Greece'], 36,  3,  'GB',  5,  'days',  '4G', 'data',            19,  6,   5,   NULL,     false, 4, 'Light & affordable - 3 GB for short European getaways.', 'active'),
('africa-5gb',    'Africa 5GB',         'Africa', ARRAY['Tunisia','Algeria','Morocco','Egypt','South Africa','Kenya','Nigeria','Ghana','Senegal','Ivory Coast'], 42,  5,  'GB',  10, 'days',  '4G', 'data',            25,  8,   7,   NULL,     false, 5, 'Stay connected across Africa - 5 GB at great value.', 'active'),
('global-20gb',   'Global 20GB',        'Global', ARRAY['Tunisia','France','Germany','Italy','Spain','UK','UAE','USA','Canada','Japan','China','Brazil','Australia','Egypt','Morocco'], 190, 20, 'GB',  30, 'days',  '5G', 'data+calls',     129, 40,  37,  NULL,     true,  6, '20 GB with voice - the power user choice for global travel.', 'active')
ON CONFLICT (id) DO NOTHING;
