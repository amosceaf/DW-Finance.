ALTER TABLE public.subscription_payments
  ADD COLUMN IF NOT EXISTS callback_token_hash text,
  ADD COLUMN IF NOT EXISTS checkout_url text;

CREATE UNIQUE INDEX IF NOT EXISTS subscription_payments_callback_token_hash_key
  ON public.subscription_payments(callback_token_hash)
  WHERE callback_token_hash IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_subscription_payments_pending_company
  ON public.subscription_payments(company_id, duration_months, created_at DESC)
  WHERE status = 'pending';
