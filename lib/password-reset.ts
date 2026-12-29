import { createHash, randomBytes } from "node:crypto";

const RESET_TOKEN_TTL_MS = 60 * 60 * 1000; // 1 jam

export function createPasswordResetToken(): {
  token: string;
  tokenHash: string;
  expiresAt: Date;
} {
  const token = randomBytes(32).toString("hex");
  return {
    token,
    tokenHash: hashPasswordResetToken(token),
    expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS),
  };
}

export function hashPasswordResetToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function sendPasswordResetEmail(
  email: string,
  name: string,
  token: string
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const appUrl = process.env.APP_URL;
  if (!apiKey || !from || !appUrl) {
    throw new Error("RESEND_API_KEY, EMAIL_FROM, dan APP_URL wajib dikonfigurasi.");
  }

  const appOrigin = new URL(appUrl);
  if (appOrigin.protocol !== "https:" && appOrigin.protocol !== "http:") {
    throw new Error("APP_URL harus menggunakan protokol HTTP atau HTTPS.");
  }

  const resetUrl = new URL("/reset-password", appOrigin.origin);
  resetUrl.hash = token;
  const safeName = escapeHtml(name);
  const safeUrl = escapeHtml(resetUrl.toString());

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: "Reset kata sandi akun EventHub",
      html: `<p>Halo ${safeName},</p><p>Kami menerima permintaan untuk mengatur ulang kata sandi akun EventHub Anda. Klik tautan berikut untuk membuat kata sandi baru. Tautan berlaku selama 1 jam.</p><p><a href="${safeUrl}">Atur ulang kata sandi</a></p><p>Jika Anda tidak meminta pengaturan ulang kata sandi, abaikan email ini. Akun Anda tetap aman.</p>`,
      text: `Halo ${name},\n\nKami menerima permintaan untuk mengatur ulang kata sandi akun EventHub Anda.\nBuka tautan berikut untuk membuat kata sandi baru (berlaku 1 jam):\n${resetUrl}\n\nJika Anda tidak meminta pengaturan ulang kata sandi, abaikan email ini.`,
    }),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });

  if (!response.ok) {
    const errorBody = (await response.json().catch(() => null)) as { message?: string } | null;
    const detail = typeof errorBody?.message === "string" && errorBody.message.trim()
      ? ` ${errorBody.message.trim()}`
      : "";
    throw new Error(`Layanan email menolak pengiriman (HTTP ${response.status}).${detail}`);
  }
}
