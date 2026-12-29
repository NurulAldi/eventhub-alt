export function isHttpUrl(value: string): boolean {
  try {
    const protocol = new URL(value).protocol;
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

function isAllowedImageHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (lower === "images.unsplash.com") return true;
  if (lower.endsWith(".supabase.co") && lower.length > ".supabase.co".length) return true;

  const configuredSupabaseUrl =
    process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (configuredSupabaseUrl) {
    try {
      const configuredHost = new URL(configuredSupabaseUrl).hostname.toLowerCase();
      if (configuredHost && lower === configuredHost) return true;
    } catch {
      // Abaikan URL env yang tidak valid
    }
  }

  return false;
}

export function isSafeImageUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//") && !/\s/.test(trimmed)) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    const isLocalDevHost =
      process.env.NODE_ENV !== "production" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1");

    if (parsed.protocol === "https:") {
      return isAllowedImageHostname(parsed.hostname) || isLocalDevHost;
    }
    if (parsed.protocol === "http:" && isLocalDevHost) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function isSafeInternalHref(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 2048) return false;
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return false;
  }
  return !/[\s\u0000-\u001f\u007f]/.test(trimmed);
}
