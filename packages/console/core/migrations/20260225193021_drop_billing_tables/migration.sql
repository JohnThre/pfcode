-- Drop Zen/Billing-specific tables
DROP TABLE IF EXISTS subscription;
DROP TABLE IF EXISTS lite;

-- Drop billing-specific columns from billing table
ALTER TABLE billing DROP COLUMN IF EXISTS subscription;
ALTER TABLE billing DROP COLUMN IF EXISTS subscription_id;
ALTER TABLE billing DROP COLUMN IF EXISTS subscription_plan;
ALTER TABLE billing DROP COLUMN IF EXISTS time_subscription_booked;
ALTER TABLE billing DROP COLUMN IF EXISTS time_subscription_selected;
ALTER TABLE billing DROP COLUMN IF EXISTS lite_subscription_id;
ALTER TABLE billing DROP COLUMN IF EXISTS lite;

-- Drop payment table if exists
DROP TABLE IF EXISTS payment;
