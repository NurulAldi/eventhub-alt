import test from "node:test";
import assert from "node:assert/strict";
import { detectImageFormat } from "../lib/image-validation";
import { isSafeImageUrl, isSafeInternalHref } from "../lib/http-url";
import { getClientIp } from "../lib/rate-limit";
import {
  adminCreateNotificationSchema,
  changePasswordSchema,
  createEventSchema,
  descriptionBlockSchema,
  forgotPasswordSchema,
  notificationPreferencesSchema,
  resetPasswordSchema,
  updateProfileSchema,
} from "../lib/validations";
import {
  createPasswordResetToken,
  hashPasswordResetToken,
} from "../lib/password-reset";

test("detectImageFormat identifies valid JPEG, PNG, GIF, and WEBP magic bytes", () => {
  const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
  const gif89 = new Uint8Array([0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0, 0, 0, 0, 0, 0]);
  const webp = new Uint8Array([0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50]);

  assert.deepEqual(detectImageFormat(jpeg), { mimeType: "image/jpeg", extension: "jpg" });
  assert.deepEqual(detectImageFormat(png), { mimeType: "image/png", extension: "png" });
  assert.deepEqual(detectImageFormat(gif89), { mimeType: "image/gif", extension: "gif" });
  assert.deepEqual(detectImageFormat(webp), { mimeType: "image/webp", extension: "webp" });
});

test("detectImageFormat rejects spoofed HTML, SVG, text, and truncated buffers", () => {
  const svg = new TextEncoder().encode("<svg xmlns='http://www.w3.org/2000/svg'><script>alert(1)</script></svg>");
  const html = new TextEncoder().encode("<html><body>not an image</body></html>");
  const shortBuf = new Uint8Array([0xff, 0xd8, 0xff]);

  assert.equal(detectImageFormat(svg), null);
  assert.equal(detectImageFormat(html), null);
  assert.equal(detectImageFormat(shortBuf), null);
});

test("isSafeImageUrl allows trusted image hosts and root-relative paths, rejects untrusted hosts and dangerous schemes", () => {
  assert.equal(isSafeImageUrl("https://example.supabase.co/storage/v1/object/public/event-images/a.jpg"), true);
  assert.equal(isSafeImageUrl("https://images.unsplash.com/photo-1515187029135-18ee286d815b"), true);
  assert.equal(isSafeImageUrl("http://localhost:3000/poster.png"), true);
  assert.equal(isSafeImageUrl("/images/default-poster.jpg"), true);

  assert.equal(isSafeImageUrl("https://evil.example/tracker.png"), false);
  assert.equal(isSafeImageUrl("http://images.unsplash.com/photo.jpg"), false);
  assert.equal(isSafeImageUrl("javascript:alert(1)"), false);
  assert.equal(isSafeImageUrl("data:image/svg+xml,<svg/>"), false);
  assert.equal(isSafeImageUrl("//evil.example/a.jpg"), false);
  assert.equal(isSafeImageUrl("/images/a b.jpg"), false);
  assert.equal(isSafeImageUrl(""), false);
});

test("profile and event schemas reject unsafe image URLs", () => {
  const badAvatar = updateProfileSchema.safeParse({
    avatarUrl: "javascript:alert(1)",
  });
  assert.equal(badAvatar.success, false);

  const emptyAvatar = updateProfileSchema.safeParse({
    avatarUrl: "",
  });
  assert.equal(emptyAvatar.success, true);

  const badEventImage = createEventSchema.safeParse({
    title: "Seminar Teknologi",
    description: "Deskripsi seminar teknologi kampus minimal 10 karakter.",
    category: "Seminar",
    date: "2027-01-20",
    location: "Auditorium Kampus",
    image: "javascript:alert(1)",
    organizer: "HIMA TI",
  });
  assert.equal(badEventImage.success, false);
});

test("password reset and change password schemas validate tokens and password rules", () => {
  const { token, tokenHash, expiresAt } = createPasswordResetToken();
  assert.equal(token.length, 64);
  assert.equal(hashPasswordResetToken(token), tokenHash);
  assert.ok(expiresAt.getTime() > Date.now());

  assert.equal(forgotPasswordSchema.safeParse({ email: "user@example.com" }).success, true);
  assert.equal(forgotPasswordSchema.safeParse({ email: "bukan-email" }).success, false);

  assert.equal(
    resetPasswordSchema.safeParse({ token, password: "PasswordBaru123" }).success,
    true
  );
  assert.equal(
    resetPasswordSchema.safeParse({ token: "invalid-token", password: "PasswordBaru123" }).success,
    false
  );
  assert.equal(
    resetPasswordSchema.safeParse({ token, password: "short" }).success,
    false
  );

  assert.equal(
    changePasswordSchema.safeParse({
      currentPassword: "OldPassword123",
      newPassword: "NewPassword123",
    }).success,
    true
  );
  assert.equal(
    changePasswordSchema.safeParse({
      currentPassword: "SamePassword123",
      newPassword: "SamePassword123",
    }).success,
    false
  );
});

test("getClientIp prefers trusted proxy headers and ignores spoofed leftmost X-Forwarded-For", () => {
  const vercelReq = new Request("https://eventhub.example/api/auth/login", {
    headers: {
      "x-forwarded-for": "1.2.3.4, 5.6.7.8",
      "x-vercel-forwarded-for": "203.0.113.10",
    },
  });
  assert.equal(getClientIp(vercelReq), "203.0.113.10");

  const spoofedXffReq = new Request("https://eventhub.example/api/auth/login", {
    headers: {
      "x-forwarded-for": "198.51.100.99, 203.0.113.25",
    },
  });
  assert.equal(getClientIp(spoofedXffReq), "203.0.113.25");
});

test("descriptionBlockSchema rejects unsafe image URLs and non-string content", () => {
  assert.equal(
    descriptionBlockSchema.safeParse({
      id: "b1",
      type: "paragraph",
      content: "Konten paragraf aman",
    }).success,
    true
  );
  assert.equal(
    descriptionBlockSchema.safeParse({
      id: "b2",
      type: "paragraph",
      content: { injected: true },
    }).success,
    false
  );
  assert.equal(
    descriptionBlockSchema.safeParse({
      id: "b3",
      type: "image",
      content: "javascript:alert(1)",
    }).success,
    false
  );
  assert.equal(
    descriptionBlockSchema.safeParse({
      id: "b4",
      type: "image",
      content: "data:image/svg+xml,<svg/>",
    }).success,
    false
  );
  assert.equal(
    descriptionBlockSchema.safeParse({
      id: "b5",
      type: "image",
      content: "https://example.supabase.co/storage/v1/object/public/event-images/pic.png",
    }).success,
    true
  );
});

test("isSafeInternalHref and adminCreateNotificationSchema reject javascript and external URLs", () => {
  assert.equal(isSafeInternalHref("/event/evt_123"), true);
  assert.equal(isSafeInternalHref("/pengajuan-event?edit=evt_123"), true);
  assert.equal(isSafeInternalHref("javascript:alert(1)"), false);
  assert.equal(isSafeInternalHref("https://evil.example"), false);
  assert.equal(isSafeInternalHref("//evil.example/path"), false);

  const validUuid = "123e4567-e89b-12d3-a456-426614174000";
  assert.equal(
    adminCreateNotificationSchema.safeParse({
      userId: validUuid,
      title: "Info",
      message: "Pesan aman",
      href: "/profil",
    }).success,
    true
  );
  assert.equal(
    adminCreateNotificationSchema.safeParse({
      userId: validUuid,
      title: "Info",
      message: "Pesan berbahaya",
      href: "javascript:alert(1)",
    }).success,
    false
  );
});

test("notificationPreferencesSchema rejects oversized eventReminders maps and invalid triggers", () => {
  const oversized: Record<string, "1d"> = {};
  for (let i = 0; i < 201; i++) {
    oversized[`evt_${i}`] = "1d";
  }
  assert.equal(
    notificationPreferencesSchema.safeParse({ eventReminders: oversized }).success,
    false
  );
  assert.equal(
    notificationPreferencesSchema.safeParse({ eventReminders: { evt_1: "99d" } }).success,
    false
  );
  assert.equal(
    notificationPreferencesSchema.safeParse({ eventReminders: { evt_1: "3d" } }).success,
    true
  );
});
