import { NextRequest, NextResponse } from "next/server";
import { query, queryOne } from "@/lib/db";
import { authErrorResponse, requireUser, verifyPassword, type AuthUser } from "@/lib/auth";
import { updateProfileSchema, formatZodError } from "@/lib/validations";
import {
  createEmailVerificationToken,
  sendEmailChangeNotice,
  sendVerificationEmail,
} from "@/lib/email-verification";
import { checkRateLimit, createRateLimitErrorResponse } from "@/lib/rate-limit";
import { deleteStorageObjectPaths, getStorageObjectPath } from "@/lib/services/storage-service";

export async function PATCH(request: NextRequest) {
  try {
    const currentUser = await requireUser();
    const rawBody = await request.json().catch(() => null);

    if (!rawBody || typeof rawBody !== "object") {
      return NextResponse.json({ error: "Payload data tidak valid." }, { status: 400 });
    }

    const validation = updateProfileSchema.safeParse(rawBody);
    if (!validation.success) {
      return NextResponse.json(
        { error: formatZodError(validation.error) },
        { status: 400 }
      );
    }

    const body = validation.data;
    const name = body.name ?? currentUser.name;
    const emailProvided = body.email !== undefined;
    const email = body.email ?? currentUser.email;
    const university = body.university !== undefined ? body.university : currentUser.university || null;
    const avatarUrl = body.avatarUrl !== undefined ? body.avatarUrl : currentUser.avatarUrl || null;

    if (!name || name.length < 2) {
      return NextResponse.json({ error: "Nama lengkap minimal 2 karakter." }, { status: 400 });
    }

    if (currentUser.role === "user" && !university?.trim()) {
      return NextResponse.json({ error: "Nama universitas/instansi wajib diisi." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json({ error: "Format email tidak valid." }, { status: 400 });
    }

    const emailChanged = emailProvided && email.toLowerCase() !== currentUser.email.toLowerCase();
    const verification = emailChanged ? createEmailVerificationToken() : null;

    if (emailChanged) {
      const rateLimit = await checkRateLimit(`profile:email-change:${currentUser.id}`, 3, 60_000);
      if (!rateLimit.success) {
        return createRateLimitErrorResponse(rateLimit);
      }

      if (!body.currentPassword) {
        return NextResponse.json(
          { error: "Kata sandi saat ini wajib diisi untuk mengubah email akun." },
          { status: 400 }
        );
      }

      const account = await queryOne<{ password_hash: string }>(
        `SELECT password_hash FROM users WHERE id = $1 AND is_active = TRUE`,
        [currentUser.id]
      );
      const isPasswordValid = account
        ? await verifyPassword(body.currentPassword, account.password_hash)
        : false;
      if (!isPasswordValid) {
        return NextResponse.json(
          { error: "Kata sandi saat ini tidak sesuai." },
          { status: 400 }
        );
      }

      const conflict = await queryOne<{ id: string }>(
        `SELECT id
         FROM users
         WHERE id != $2
           AND (LOWER(email) = $1 OR LOWER(pending_email) = $1)
         LIMIT 1`,
        [email, currentUser.id]
      );
      if (conflict) {
        return NextResponse.json({ error: "Email tersebut sudah digunakan atau sedang menunggu verifikasi." }, { status: 409 });
      }
    }

    const updatedUser = await queryOne<AuthUser>(
      `UPDATE users
       SET name = $1,
           pending_email = CASE WHEN $6 THEN $2 ELSE pending_email END,
           email_verification_token_hash = CASE WHEN $6 THEN $7 ELSE email_verification_token_hash END,
           email_verification_expires_at = CASE WHEN $6 THEN $8 ELSE email_verification_expires_at END,
           avatar_url = $3,
           university = $4,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $5
       RETURNING id, name, email, university, avatar_url AS "avatarUrl", role`,
      [
        name,
        email,
        avatarUrl,
        university,
        currentUser.id,
        emailChanged,
        verification?.tokenHash ?? null,
        verification?.expiresAt ?? null,
      ]
    );

    if (!updatedUser) {
      return NextResponse.json({ error: "Gagal memperbarui profil pengguna." }, { status: 500 });
    }

    // Hapus foto profil lama dari Supabase Storage jika diganti atau dihapus
    if (body.avatarUrl !== undefined && currentUser.avatarUrl && currentUser.avatarUrl !== avatarUrl) {
      const oldAvatarPath = getStorageObjectPath(currentUser.avatarUrl);
      if (oldAvatarPath) {
        const deletedAssets = await query<{ object_path: string }>(
          `DELETE FROM event_storage_assets
           WHERE object_path = $1
             AND owner_user_id = $2
             AND event_id IS NULL
           RETURNING object_path`,
          [oldAvatarPath, currentUser.id]
        ).catch(() => []);
        if (deletedAssets.length > 0) {
          await deleteStorageObjectPaths(deletedAssets.map((a) => a.object_path)).catch(() => undefined);
        }
      }
    }

    if (emailChanged && verification) {
      try {
        await sendVerificationEmail(email, name, verification.token);
        await sendEmailChangeNotice(currentUser.email, name, email).catch((noticeErr) => {
          console.error("[API_USER_PROFILE_EMAIL_NOTICE_ERROR]:", noticeErr);
        });
      } catch (error) {
        console.error("[API_USER_PROFILE_EMAIL_VERIFICATION_ERROR]:", error);
        return NextResponse.json(
          { error: "Profil tersimpan, tetapi tautan verifikasi email gagal dikirim. Silakan coba lagi." },
          { status: 503 }
        );
      }
    }

    return NextResponse.json(
      { ...updatedUser, emailChangePending: emailChanged },
      { status: 200 }
    );
  } catch (error) {
    console.error("[API_USER_PROFILE_PATCH_ERROR]:", error);
    const authError = authErrorResponse(error);
    if (authError) {
      return NextResponse.json({ error: authError.error }, { status: authError.status });
    }
    if ((error as { code?: string })?.code === "23505") {
      return NextResponse.json(
        { error: "Email tersebut sudah digunakan atau sedang menunggu verifikasi." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Terjadi kesalahan saat menyimpan profil." },
      { status: 500 }
    );
  }
}

