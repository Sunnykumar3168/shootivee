-- =========================================================================
-- SHOOTIVE by UNIFIROLABS — Production Supabase PostgreSQL Schema
-- Complete Booking & Production Management Database
-- Idempotent: 100% Safe to run and re-run in the Supabase SQL Editor
-- =========================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. CUSTOM ENUMS
DO $$ BEGIN
  CREATE TYPE payment_status_type AS ENUM (
    'PENDING_VERIFICATION',
    'ADVANCE_VERIFIED',
    'PAYMENT_REJECTED',
    'REFUNDED'
  );
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE booking_status_type AS ENUM (
    'REQUESTED',
    'CONFIRMED',
    'CREW_ASSIGNED',
    'SHOOT_COMPLETED',
    'EDITING_IN_PROGRESS',
    'COMPLETED',
    'CANCELLED'
  );
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 3. CREATE BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_ref VARCHAR(20) UNIQUE NOT NULL, -- e.g. 'SHT-8492'

  -- 01. Package Information
  package_id VARCHAR(50) NOT NULL, -- 'rapid-shoot' | 'half-day-shoot'
  package_name VARCHAR(100) NOT NULL, -- 'RAPID SHOOT' | 'HALF-DAY SHOOT'
  package_tag VARCHAR(50) DEFAULT 'QUICK CONTENT',
  total_price NUMERIC(10, 2) NOT NULL, -- 1999.00 or 4999.00
  advance_amount NUMERIC(10, 2) NOT NULL, -- 999.50 or 2499.50
  remaining_balance NUMERIC(10, 2) NOT NULL, -- 999.50 or 2499.50
  duration VARCHAR(50) NOT NULL, -- 'Up to 2 Hours' | 'Up to 5 Hours'
  reels_count VARCHAR(50) NOT NULL, -- '1–2 Edited Reels' | '3 Edited Reels'
  crew_count VARCHAR(50) NOT NULL, -- '2 Professional Crew Members'
  bonus_item VARCHAR(100) DEFAULT '1 Free Promotional Poster',
  extra_hour_rate NUMERIC(10, 2) DEFAULT 500.00,

  -- 02. Client & Business Details
  brand_name VARCHAR(255) NOT NULL,
  contact_person VARCHAR(255) NOT NULL,
  mobile_number VARCHAR(50) NOT NULL,
  business_category VARCHAR(100) NOT NULL,
  instagram_profile VARCHAR(255),

  -- 02.1 Freelancer / Influencer Promotion (Conditional)
  need_freelancer BOOLEAN NOT NULL DEFAULT false,
  target_city VARCHAR(100),
  freelancer_duration VARCHAR(50), -- '1 Day Campaign', '2 Days Campaign'
  freelancer_date DATE,

  -- 03. Shoot Schedule
  shoot_date DATE NOT NULL,
  shoot_time VARCHAR(100) NOT NULL, -- 'Morning (09:00 AM - 12:00 PM)'
  shoot_location TEXT NOT NULL,
  additional_notes TEXT,

  -- 04. Payment & Verification
  payment_method VARCHAR(50) NOT NULL DEFAULT 'UPI', -- 'UPI' or 'Bank Transfer'
  transaction_id VARCHAR(100), -- UTR number or Bank Reference
  screenshot_url TEXT, -- Cloud CDN URL of uploaded receipt
  agreed_to_terms BOOLEAN NOT NULL DEFAULT true,

  -- Operational Tracking
  payment_status payment_status_type DEFAULT 'PENDING_VERIFICATION',
  booking_status booking_status_type DEFAULT 'REQUESTED',
  advance_verified_at TIMESTAMPTZ,
  balance_paid BOOLEAN NOT NULL DEFAULT false,
  balance_paid_at TIMESTAMPTZ,
  assigned_crew TEXT[], -- e.g. ARRAY['Videographer 1', 'Director']
  admin_notes TEXT,

  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 4. PERFORMANCE INDEXES
CREATE INDEX IF NOT EXISTS idx_bookings_ref ON public.bookings(booking_ref);
CREATE INDEX IF NOT EXISTS idx_bookings_mobile ON public.bookings(mobile_number);
CREATE INDEX IF NOT EXISTS idx_bookings_shoot_date ON public.bookings(shoot_date);
CREATE INDEX IF NOT EXISTS idx_bookings_booking_status ON public.bookings(booking_status);
CREATE INDEX IF NOT EXISTS idx_bookings_payment_status ON public.bookings(payment_status);
CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON public.bookings(created_at DESC);

-- 5. AUTOMATIC UPDATED_AT TRIGGER
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_update_bookings_updated_at ON public.bookings;
CREATE TRIGGER trigger_update_bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 6. ROW LEVEL SECURITY (RLS) FOR TABLE
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public inserts to bookings" ON public.bookings;
CREATE POLICY "Allow public inserts to bookings"
  ON public.bookings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public read by booking reference" ON public.bookings;
CREATE POLICY "Allow public read by booking reference"
  ON public.bookings
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Service role full control" ON public.bookings;
CREATE POLICY "Service role full control"
  ON public.bookings
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- 7. SUPABASE STORAGE BUCKET (FOR PAYMENT SCREENSHOTS)
INSERT INTO storage.buckets (id, name, public)
VALUES ('payment-proofs', 'payment-proofs', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Allow public uploads to payment-proofs" ON storage.objects;
CREATE POLICY "Allow public uploads to payment-proofs"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (bucket_id = 'payment-proofs');

DROP POLICY IF EXISTS "Allow public read of payment-proofs" ON storage.objects;
CREATE POLICY "Allow public read of payment-proofs"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'payment-proofs');

DROP POLICY IF EXISTS "Allow service role full control on payment-proofs" ON storage.objects;
CREATE POLICY "Allow service role full control on payment-proofs"
  ON storage.objects
  FOR ALL
  TO service_role
  USING (bucket_id = 'payment-proofs')
  WITH CHECK (bucket_id = 'payment-proofs');
