-- Soft deletion for invoices. Keep records and payment history recoverable.
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS deleted_at timestamptz;
CREATE INDEX IF NOT EXISTS idx_invoices_trash ON invoices(company_id, deleted_at) WHERE deleted_at IS NOT NULL;
