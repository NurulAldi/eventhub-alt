import type { MetadataRoute } from "next";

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

export default function robots(): MetadataRoute.Robots {
  const origin = getSiteOrigin();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/dashboard",
        "/profil",
        "/notifikasi",
        "/verifikasi-email",
        "/lupa-password",
        "/reset-password",
      ],
    },
    sitemap: `${origin}/sitemap.xml`,
  };
}
