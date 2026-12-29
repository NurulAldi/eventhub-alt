import type { PoolClient } from "pg";

/**
 * Menghapus seluruh tabel, kolom, dan constraint terkait fitur monetisasi
 * dari database (aman dijalankan pada database baru maupun database lama).
 */
export async function up(client: PoolClient): Promise<void> {
  await client.query(`
    DROP TABLE IF EXISTS payment_admin_audit CASCADE;
    DROP TABLE IF EXISTS payment_email_outbox CASCADE;
    DROP TABLE IF EXISTS event_promotions CASCADE;
    DROP TABLE IF EXISTS refunds CASCADE;
    DROP TABLE IF EXISTS order_fulfillments CASCADE;
    DROP TABLE IF EXISTS webhook_inbox CASCADE;
    DROP TABLE IF EXISTS payment_attempts CASCADE;
    DROP TABLE IF EXISTS order_status_history CASCADE;
    DROP TABLE IF EXISTS entitlement_audit CASCADE;
    DROP TABLE IF EXISTS posting_entitlements CASCADE;
    DROP TABLE IF EXISTS orders CASCADE;
    DROP TABLE IF EXISTS products CASCADE;

    DROP INDEX IF EXISTS idx_events_extended_archive;
    ALTER TABLE events DROP CONSTRAINT IF EXISTS events_archive_after_listing;
    ALTER TABLE events
      DROP COLUMN IF EXISTS listing_expires_at,
      DROP COLUMN IF EXISTS archive_expires_at;

    ALTER TABLE event_lifecycle_email_outbox
      DROP CONSTRAINT IF EXISTS event_lifecycle_email_outbox_event_id_dedupe_key_key;
    ALTER TABLE event_lifecycle_email_outbox
      DROP COLUMN IF EXISTS listing_expires_at,
      DROP COLUMN IF EXISTS archive_expires_at,
      DROP COLUMN IF EXISTS dedupe_key;

    DELETE FROM event_lifecycle_email_outbox a
    USING event_lifecycle_email_outbox b
    WHERE a.event_id = b.event_id
      AND a.email_type = b.email_type
      AND a.id < b.id;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'event_lifecycle_email_outbox_event_id_email_type_key'
          AND conrelid = 'event_lifecycle_email_outbox'::regclass
      ) THEN
        ALTER TABLE event_lifecycle_email_outbox
          ADD CONSTRAINT event_lifecycle_email_outbox_event_id_email_type_key
          UNIQUE (event_id, email_type);
      END IF;
    END $$;
  `);
}
