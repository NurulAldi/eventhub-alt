import type { PoolClient } from "pg";

/**
 * Menambahkan tabel site_feedback untuk menampung saran dan masukan pengguna website.
 */
export async function up(client: PoolClient): Promise<void> {
  await client.query(`
    CREATE TABLE IF NOT EXISTS site_feedback (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID REFERENCES users(id) ON DELETE SET NULL,
      name VARCHAR(120) NOT NULL DEFAULT 'Anonim',
      category VARCHAR(48) NOT NULL DEFAULT 'saran',
      rating INTEGER CHECK (rating IS NULL OR (rating >= 1 AND rating <= 5)),
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_site_feedback_created_at
      ON site_feedback (created_at DESC);
  `);
}
