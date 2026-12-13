-- Soft deletion for financial transactions: items remain recoverable indefinitely.
ALTER TABLE financial_transactions ADD COLUMN IF NOT EXISTS deleted_at timestamptz;
CREATE INDEX IF NOT EXISTS idx_transactions_trash ON financial_transactions(company_id, deleted_at) WHERE deleted_at IS NOT NULL;
