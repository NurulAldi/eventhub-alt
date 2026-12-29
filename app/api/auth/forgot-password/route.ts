import { NextRequest, NextResponse } from "next/server";
import { queryOne } from "@/lib/db";
import { createPasswordResetToken, sendPasswordResetEmail } from "@/lib/password-reset";
import { forgotPasswordSchema, formatZodError } from "@/lib/validations";
import { checkRateLimit, createRateLimitErrorResponse, getClientIp } from "@/lib/rate-limit";

const GENERIC_SUCCESS_MESSAGE =
  "Jika email tersebut terdaftar dan terverifikasi, tautan pengaturan ulang kata sandi telah dikirim ke kotak masuk Anda.";

export async function POST(request: NextRequest) {
  try {
    const clientIp = getClientIp(request);
    const ipRateLimit = await checkRateLimit(`auth:forgot-password:ip:${clientIp}`, 5, 5 * 60_000);
    if (!ipRateLimit.success) {
      return createRateLimitErrorResponse(ipRateLimit);
    }

    const body = await request.json().catch(() => null);
    const validation = forgotPasswordSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: formatZodError(validation.error) },
        { status: 400 }
      );
    }

    const { email } = validation.data;
    const emailRateLimit = await checkRateLimit(`auth:forgot-password:email:${email}`, 3, 5 * 60_000);
    if (!emailRateLimit.success) {
      return createRateLimitErrorResponse(emailRateLimit);
    }

    const reset = createPasswordResetToken();
    const user = await queryOne<{ id: string; name: string; email: string }>(
      `UPDATE users
       SET password_reset_token_hash = $1,
           password_reset_expires_at = $2,
           updated_at = CURRENT_TIMESTAMP
       WHERE LOWER(email) = LOWER($3)
         AND is_active = TRUE
         AND email_verified = TRUE
       RETURNING id, name, email`,
      [reset.tokenHash, reset.expiresAt, email]
    );

    if (user) {
      try {
        await sendPasswordResetEmail(user.email, user.name, reset.token);
      } catch (emailError) {
        console.error("[API_AUTH_FORGOT_PASSWORD_EMAIL_ERROR]:", emailError);
        return NextResponse.json(
          { error: "Gagal mengirim email reset kata sandi. Silakan coba beberapa saat lagi." },
          { status: 503 }
        );
      }
    }

    return NextResponse.json({ message: GENERIC_SUCCESS_MESSAGE }, { status: 200 });
  } catch (error) {
    console.error("[API_AUTH_FORGOT_PASSWORD_ERROR]:", error);
    return NextResponse.json(
      { error: "Permintaan reset kata sandi gagal diproses." },
      { status: 500 }
    );
  }
}
