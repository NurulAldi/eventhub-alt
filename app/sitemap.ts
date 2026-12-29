import type { MetadataRoute } from "next";
import { query } from "@/lib/db";

function getSiteOrigin(): string {
  const raw = process.env.APP_URL?.trim();
  if (raw) {
    try {
      return new URL(raw).origin;
    } catch {
      // fallback
    }
  }
  return "http://localhost:3000";
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getSiteOrigin();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${origin}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${origin}/event`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${origin}/kalender`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${origin}/tentang-kami`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${origin}/syarat-ketentuan`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${origin}/kebijakan-privasi`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${origin}/feedback`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  try {
    const rows = await query<{ id: string; updated_at: Date | string | null }>(
      `SELECT id, updated_at
       FROM events
       WHERE archived_at IS NULL
         AND status IN ('active', 'published')
       ORDER BY COALESCE(updated_at, created_at) DESC
       LIMIT 500`
    );

    const eventRoutes: MetadataRoute.Sitemap = rows.map((row) => ({
      url: `${origin}/event/${encodeURIComponent(row.id)}`,
      lastModified: row.updated_at ? new Date(row.updated_at) : now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    return [...staticRoutes, ...eventRoutes];
  } catch {
    return staticRoutes;
  }
}
