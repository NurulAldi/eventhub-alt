import type { PoolClient } from "pg";

/**
 * Menghapus kolom price (biaya pendaftaran) dari tabel events.
 */
export async function up(client: PoolClient): Promise<void> {
  await client.query(`
    ALTER TABLE events
      DROP COLUMN IF EXISTS price;
  `);
}
