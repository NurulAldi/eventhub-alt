import { NextRequest, NextResponse } from "next/server";
import { queryOne } from "@/lib/db";
import { setSession, verifyPassword, type AuthUser } from "@/lib/auth";
import { loginSchema, formatZodError } from "@/lib/validations";
import { checkRateLimit, createRateLimitErrorResponse, getClientIp, resetRateLimit } from "@/lib/rate-limit";

interface LoginRow extends AuthUser {
  password_hash: string;
  isActive: boolean;
  emailVerified: boolean;
  sessionVersion: number;
}

// Dummy scrypt hash valid agar waktu verifikasi tetap seimbang ketika email tidak ditemukan
const DUMMY_PASSWORD_HASH =
  "00000000000000000000000000000000:00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000";

export async function POST(request: NextRequest) {
  try {
    // 1. Rate limiting: Maksimal 5 percobaan login per menit per IP
    const clientIp = getClientIp(request);
    const rateLimit = await checkRateLimit(`auth:login:${clientIp}`, 5, 60_000);
    if (!rateLimit.success) {
      return createRateLimitErrorResponse(rateLimit);
    }

    // 2. Validasi input menggunakan Zod
    const body = await request.json().catch(() => null);
    const validation = loginSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: formatZodError(validation.error) },
        { status: 400 }
      );
    }

    const { email, password } = validation.data;

    // 2b. Rate limiting per akun (email) agar tidak dapat di-bypass dengan rotasi IP
    const emailRateLimit = await checkRateLimit(`auth:login:email:${email}`, 5, 5 * 60_000);
    if (!emailRateLimit.success) {
      return createRateLimitErrorResponse(emailRateLimit);
    }

    const user = await queryOne<LoginRow>(
      `SELECT id, name, email, university, avatar_url AS "avatarUrl", role, password_hash,
              is_active AS "isActive", email_verified AS "emailVerified",
              COALESCE(session_version, 1) AS "sessionVersion"
       FROM users
       WHERE LOWER(email) = LOWER($1)`,
      [email]
    );

    const passwordValid = await verifyPassword(
      password,
      user ? user.password_hash : DUMMY_PASSWORD_HASH
    );

    if (!user || !passwordValid) {
      return NextResponse.json(
        { error: "Email atau kata sandi salah." },
        { status: 401 }
      );
    }

    if (!user.isActive) {
      return NextResponse.json({ error: "Akun pengguna tidak aktif." }, { status: 403 });
    }

    if (!user.emailVerified) {
      return NextResponse.json(
        { error: "Email belum diverifikasi. Periksa kotak masuk atau kirim ulang email verifikasi." },
        { status: 403 }
      );
    }

    await resetRateLimit(`auth:login:email:${email}`).catch(() => undefined);
    await setSession(user.id, user.sessionVersion);

    return NextResponse.json({
      id: user.id,
      name: user.name,
      email: user.email,
      university: user.university,
      avatarUrl: user.avatarUrl || null,
      role: user.role,
    });
  } catch (error) {
    console.error("[API_AUTH_LOGIN_ERROR]:", error);
    return NextResponse.json({ error: "Login gagal diproses." }, { status: 500 });
  }
}
