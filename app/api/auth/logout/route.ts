import { NextResponse } from "next/server";
import { clearSession, getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";

export async function POST() {
  try {
    const user = await getCurrentUser();
    if (user) {
      await query(
        `UPDATE users
         SET session_version = COALESCE(session_version, 1) + 1,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $1`,
        [user.id]
      );
    }
  } catch (error) {
    console.error("[API_AUTH_LOGOUT_REVOKE_ERROR]:", error);
  }
  await clearSession();
  return NextResponse.json({ success: true });
}
