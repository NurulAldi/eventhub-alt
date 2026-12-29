import type { PoolClient } from "pg";

/**
 * Menghapus kolom qr_code_mock dari tabel event_registrations.
 */
export async function up(client: PoolClient): Promise<void> {
  await client.query(`
    ALTER TABLE event_registrations
      DROP COLUMN IF EXISTS qr_code_mock;
  `);
}
