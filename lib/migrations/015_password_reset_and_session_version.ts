import type { PoolClient } from "pg";

/**
 * Menambahkan kolom token reset password dan session_version untuk
 * invalidasi sesi lama saat pengguna mengubah atau mereset kata sandi.
 */
export async function up(client: PoolClient): Promise<void> {
  await client.query(`
    ALTER TABLE users
      ADD COLUMN IF NOT EXISTS password_reset_token_hash TEXT,
      ADD COLUMN IF NOT EXISTS password_reset_expires_at TIMESTAMPTZ,
      ADD COLUMN IF NOT EXISTS session_version INTEGER NOT NULL DEFAULT 1;

    CREATE INDEX IF NOT EXISTS idx_users_password_reset_token
      ON users (password_reset_token_hash)
      WHERE password_reset_token_hash IS NOT NULL;
  `);
}
