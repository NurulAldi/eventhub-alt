import { NextRequest, NextResponse } from "next/server";

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

function getAllowedOrigins(request: NextRequest): Set<string> {
  const allowed = new Set<string>([request.nextUrl.origin]);

  const appUrl = process.env.APP_URL;
  if (appUrl) {
    try {
      allowed.add(new URL(appUrl).origin);
    } catch {
      // Abaikan APP_URL yang tidak valid
    }
  }

  const forwardedHost = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (forwardedHost) {
    const rawProto = request.headers.get("x-forwarded-proto") || request.nextUrl.protocol.replace(":", "");
    const proto = rawProto.split(",")[0].trim();
    const host = forwardedHost.split(",")[0].trim();
    if ((proto === "http" || proto === "https") && host) {
      allowed.add(`${proto}://${host}`);
    }
  }

  return allowed;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/") && MUTATING_METHODS.has(request.method.toUpperCase())) {
    const secFetchSite = request.headers.get("sec-fetch-site");
    if (secFetchSite === "cross-site") {
      return NextResponse.json(
        { error: "Permintaan lintas situs tidak diizinkan." },
        { status: 403 }
      );
    }

    const origin = request.headers.get("origin");
    if (origin) {
      const allowedOrigins = getAllowedOrigins(request);
      if (!allowedOrigins.has(origin)) {
        return NextResponse.json(
          { error: "Origin permintaan tidak diizinkan." },
          { status: 403 }
        );
      }
    }
  }

  if (pathname.startsWith("/dashboard") && !request.cookies.has("eventhub_session")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/:path*"],
};
