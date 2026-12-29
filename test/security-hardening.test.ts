import test from "node:test";
import assert from "node:assert/strict";
import { detectImageFormat } from "../lib/image-validation";
import { isSafeImageUrl } from "../lib/http-url";
import {
  changePasswordSchema,
  createEventSchema,
  forgotPasswordSchema,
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

test("isSafeImageUrl allows HTTP(S) and root-relative paths, rejects dangerous schemes", () => {
  assert.equal(isSafeImageUrl("https://example.supabase.co/storage/v1/object/public/event-images/a.jpg"), true);
  assert.equal(isSafeImageUrl("http://localhost:3000/poster.png"), true);
  assert.equal(isSafeImageUrl("/images/default-poster.jpg"), true);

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
