import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { query, queryOne } from "@/lib/db";
import { authErrorResponse, getCurrentUser, requireAdmin } from "@/lib/auth";
import { checkRateLimit, createRateLimitErrorResponse, getClientIp } from "@/lib/rate-limit";
import { formatZodError } from "@/lib/validations";

const feedbackSchema = z.object({
  name: z
    .string()
    .trim()
    .max(120, { message: "Nama maksimal 120 karakter." })
    .optional()
    .default(""),
  category: z
    .enum(["saran", "fitur", "bug", "konten", "lainnya"])
    .default("saran"),
  rating: z
    .number()
    .int()
    .min(1, { message: "Penilaian minimal 1 bintang." })
    .max(5, { message: "Penilaian maksimal 5 bintang." })
    .nullable()
    .optional(),
  message: z
    .string()
    .trim()
    .min(10, { message: "Pesan masukan minimal 10 karakter." })
    .max(2000, { message: "Pesan masukan maksimal 2.000 karakter." }),
});

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rateLimit = await checkRateLimit(`feedback:submit:ip:${ip}`, 5, 10 * 60_000);
    if (!rateLimit.success) {
      return createRateLimitErrorResponse(rateLimit);
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Payload request tidak valid." }, { status: 400 });
    }

    const parsed = feedbackSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: formatZodError(parsed.error) }, { status: 400 });
    }

    const sessionUser = await getCurrentUser().catch(() => null);
    const displayName = parsed.data.name || sessionUser?.name || "Anonim";

    const inserted = await queryOne<{ id: string; created_at: Date }>(
      `INSERT INTO site_feedback (user_id, name, category, rating, message)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, created_at`,
      [
        sessionUser?.id ?? null,
        displayName,
        parsed.data.category,
        parsed.data.rating ?? null,
        parsed.data.message,
      ]
    );

    return NextResponse.json(
      {
        ok: true,
        id: inserted?.id,
        message: "Terima kasih! Masukan Anda telah berhasil dikirim.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[API_POST_FEEDBACK_ERROR]:", error);
    return NextResponse.json(
      { error: "Gagal mengirim masukan. Silakan coba lagi nanti." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await requireAdmin();
    const rows = await query<{
      id: string;
      user_id: string | null;
      name: string;
      category: string;
      rating: number | null;
      message: string;
      created_at: Date;
    }>(
      `SELECT id, user_id, name, category, rating, message, created_at
       FROM site_feedback
       ORDER BY created_at DESC
       LIMIT 200`
    );

    return NextResponse.json(rows, {
      status: 200,
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (error) {
    const authError = authErrorResponse(error);
    if (authError) {
      return NextResponse.json({ error: authError.error }, { status: authError.status });
    }
    console.error("[API_GET_FEEDBACK_ERROR]:", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar feedback." },
      { status: 500 }
    );
  }
}
