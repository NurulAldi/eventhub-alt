import { NextRequest, NextResponse } from "next/server";
import { authErrorResponse, requireAdmin } from "@/lib/auth";
import { adminCreateNotificationSchema, formatZodError } from "@/lib/validations";
import { createUserNotification } from "@/lib/services/notification-service";

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
    const body = await request.json().catch(() => null);

    const validation = adminCreateNotificationSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: formatZodError(validation.error) },
        { status: 400 }
      );
    }

    const { userId, title, message, href } = validation.data;
    await createUserNotification(userId, title, message, href);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("[API_CREATE_NOTIFICATION_ERROR]:", error);
    const authError = authErrorResponse(error);
    if (authError) {
      return NextResponse.json({ error: authError.error }, { status: authError.status });
    }
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      (error as { code?: unknown }).code === "23503"
    ) {
      return NextResponse.json({ error: "Pengguna tidak ditemukan." }, { status: 404 });
    }
    return NextResponse.json(
      { error: "Gagal membuat notifikasi." },
      { status: 500 }
    );
  }
}