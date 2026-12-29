import { NextRequest, NextResponse } from "next/server";
import { queryOne } from "@/lib/db";
import { authErrorResponse, hashPassword, requireUser, setSession, verifyPassword } from "@/lib/auth";
import { changePasswordSchema, formatZodError } from "@/lib/validations";
import { checkRateLimit, createRateLimitErrorResponse } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  try {
    const user = await requireUser();

    const rateLimit = await checkRateLimit(`user:change-password:${user.id}`, 5, 5 * 60_000);
    if (!rateLimit.success) {
      return createRateLimitErrorResponse(rateLimit);
    }

    const body = await request.json().catch(() => null);
    const validation = changePasswordSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: formatZodError(validation.error) },
        { status: 400 }
      );
    }

    const account = await queryOne<{ id: string; password_hash: string }>(
      `SELECT id, password_hash
       FROM users
       WHERE id = $1 AND is_active = TRUE`,
      [user.id]
    );

    if (!account) {
      return NextResponse.json({ error: "Akun tidak ditemukan." }, { status: 404 });
    }

    const isCurrentPasswordValid = await verifyPassword(
      validation.data.currentPassword,
      account.password_hash
    );
    if (!isCurrentPasswordValid) {
      return NextResponse.json(
        { error: "Kata sandi saat ini tidak sesuai." },
        { status: 400 }
      );
    }

    const newPasswordHash = await hashPassword(validation.data.newPassword);
    const updated = await queryOne<{ sessionVersion: number }>(
      `UPDATE users
       SET password_hash = $1,
           password_reset_token_hash = NULL,
           password_reset_expires_at = NULL,
           session_version = COALESCE(session_version, 1) + 1,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING session_version AS "sessionVersion"`,
      [newPasswordHash, user.id]
    );

    if (!updated) {
      return NextResponse.json({ error: "Gagal memperbarui kata sandi." }, { status: 500 });
    }

    // Perbarui sesi browser saat ini sementara sesi perangkat lain otomatis tidak berlaku.
    await setSession(user.id, updated.sessionVersion);

    return NextResponse.json(
      { message: "Kata sandi berhasil diperbarui." },
      { status: 200 }
    );
  } catch (error) {
    console.error("[API_USER_CHANGE_PASSWORD_ERROR]:", error);
    const authError = authErrorResponse(error);
    if (authError) {
      return NextResponse.json({ error: authError.error }, { status: authError.status });
    }
    return NextResponse.json(
      { error: "Terjadi kesalahan saat mengubah kata sandi." },
      { status: 500 }
    );
  }
}
