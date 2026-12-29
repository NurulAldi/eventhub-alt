import { NextRequest, NextResponse } from "next/server";
import { queryOne } from "@/lib/db";
import { clearSession, hashPassword } from "@/lib/auth";
import { hashPasswordResetToken } from "@/lib/password-reset";
import { resetPasswordSchema, formatZodError } from "@/lib/validations";
import { checkRateLimit, createRateLimitErrorResponse, getClientIp } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  try {
    const clientIp = getClientIp(request);
    const rateLimit = await checkRateLimit(`auth:reset-password:${clientIp}`, 10, 5 * 60_000);
    if (!rateLimit.success) {
      return createRateLimitErrorResponse(rateLimit);
    }

    const body = await request.json().catch(() => null);
    const validation = resetPasswordSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: formatZodError(validation.error) },
        { status: 400 }
      );
    }

    const tokenHash = hashPasswordResetToken(validation.data.token);
    const newPasswordHash = await hashPassword(validation.data.password);

    const updated = await queryOne<{ id: string }>(
      `UPDATE users
       SET password_hash = $1,
           password_reset_token_hash = NULL,
           password_reset_expires_at = NULL,
           session_version = COALESCE(session_version, 1) + 1,
           updated_at = CURRENT_TIMESTAMP
       WHERE password_reset_token_hash = $2
         AND password_reset_expires_at > CURRENT_TIMESTAMP
         AND is_active = TRUE
         AND email_verified = TRUE
       RETURNING id`,
      [newPasswordHash, tokenHash]
    );

    if (!updated) {
      return NextResponse.json(
        { error: "Tautan reset kata sandi tidak valid atau sudah kedaluwarsa. Silakan minta tautan baru." },
        { status: 400 }
      );
    }

    await clearSession();

    return NextResponse.json(
      { message: "Kata sandi berhasil diperbarui. Silakan masuk dengan kata sandi baru Anda." },
      { status: 200 }
    );
  } catch (error) {
    console.error("[API_AUTH_RESET_PASSWORD_ERROR]:", error);
    return NextResponse.json(
      { error: "Reset kata sandi gagal diproses." },
      { status: 500 }
    );
  }
}
