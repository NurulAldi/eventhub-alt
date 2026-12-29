import { NextResponse } from "next/server";
import { connection } from "next/server";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  await connection();
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ user: null });

    return NextResponse.json({ user });
  } catch (error) {
    console.error("[API_AUTH_ME_ERROR]:", error);
    return NextResponse.json({ error: "Sesi gagal diperiksa." }, { status: 500 });
  }
}
