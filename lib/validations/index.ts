import { z } from "zod";
import { EVENT_TIME_ZONES } from "@/lib/event-time";
import { isHttpUrl, isSafeImageUrl, isSafeInternalHref } from "@/lib/http-url";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value: string): boolean {
  return UUID_RE.test(value);
}

/**
 * Format error Zod menjadi pesan ringkas dalam Bahasa Indonesia
 */
export function formatZodError(error: z.ZodError): string {
  if (!error.issues || error.issues.length === 0) return "Validasi input gagal.";
  return error.issues.map((issue) => issue.message).join(". ");
}

/**
 * Schema Autentikasi: Login
 */
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email({ message: "Format email tidak valid." }),
  password: z
    .string()
    .min(1, { message: "Kata sandi wajib diisi." }),
});

export type LoginInput = z.infer<typeof loginSchema>;

/**
 * Schema Autentikasi: Registrasi
 */
export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Nama lengkap minimal 2 karakter." })
    .max(150, { message: "Nama lengkap maksimal 150 karakter." }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email({ message: "Format email tidak valid." }),
  university: z
    .string()
    .trim()
    .min(2, { message: "Nama universitas/instansi wajib diisi." })
    .max(255, { message: "Nama universitas maksimal 255 karakter." }),
  password: z
    .string()
    .min(8, { message: "Kata sandi minimal 8 karakter." })
    .max(128, { message: "Kata sandi maksimal 128 karakter." }),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const resendVerificationSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email({ message: "Format email tidak valid." }),
});

export const emailVerificationTokenSchema = z.object({
  token: z.string().regex(/^[a-f0-9]{64}$/, { message: "Tautan verifikasi tidak valid." }),
});

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email({ message: "Format email tidak valid." }),
});

export const resetPasswordSchema = z.object({
  token: z.string().regex(/^[a-f0-9]{64}$/, { message: "Tautan reset kata sandi tidak valid." }),
  password: z
    .string()
    .min(8, { message: "Kata sandi baru minimal 8 karakter." })
    .max(128, { message: "Kata sandi baru maksimal 128 karakter." }),
});

export const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, { message: "Kata sandi saat ini wajib diisi." }),
  newPassword: z
    .string()
    .min(8, { message: "Kata sandi baru minimal 8 karakter." })
    .max(128, { message: "Kata sandi baru maksimal 128 karakter." }),
}).superRefine((data, ctx) => {
  if (data.newPassword === data.currentPassword) {
    ctx.addIssue({
      code: "custom",
      path: ["newPassword"],
      message: "Kata sandi baru harus berbeda dari kata sandi saat ini.",
    });
  }
});

/**
 * Schema Profil Pengguna: Update
 */
export const updateProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Nama lengkap minimal 2 karakter." })
    .max(150, { message: "Nama lengkap maksimal 150 karakter." })
    .optional(),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email({ message: "Format email tidak valid." })
    .optional(),
  university: z
    .string()
    .trim()
    .max(255)
    .nullable()
    .optional(),
  avatarUrl: z
    .string()
    .trim()
    .max(2048, { message: "URL foto profil terlalu panjang." })
    .refine((value) => value === "" || isSafeImageUrl(value), {
      message: "URL foto profil harus menggunakan HTTP(S) atau path lokal yang valid.",
    })
    .nullable()
    .optional(),
  currentPassword: z
    .string()
    .min(1, { message: "Kata sandi saat ini wajib diisi untuk mengubah email." })
    .max(128, { message: "Kata sandi terlalu panjang." })
    .optional(),
});

export const descriptionBlockSchema = z.discriminatedUnion("type", [
  z.object({
    id: z.string().trim().min(1).max(100),
    type: z.enum(["heading1", "heading2", "heading3", "paragraph"]),
    content: z.string().max(10_000, { message: "Konten blok teks maksimal 10.000 karakter." }),
  }),
  z.object({
    id: z.string().trim().min(1).max(100),
    type: z.literal("image"),
    content: z
      .string()
      .trim()
      .min(1, { message: "URL gambar blok deskripsi wajib diisi." })
      .max(2048, { message: "URL gambar blok deskripsi terlalu panjang." })
      .refine((value) => isSafeImageUrl(value), {
        message: "URL gambar blok deskripsi harus menggunakan HTTP(S) atau path lokal yang valid.",
      }),
    alt: z.string().trim().max(300, { message: "Teks alternatif gambar maksimal 300 karakter." }).optional(),
  }),
]);

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

/**
 * Schema Pembuatan Event
 */
const createEventBaseSchema = z.object({
  eventType: z.enum(["event", "information"]).default("event"),
  title: z
    .string()
    .trim()
    .min(3, { message: "Judul event minimal 3 karakter." })
    .max(255, { message: "Judul event maksimal 255 karakter." }),
  description: z
    .string()
    .trim()
    .min(10, { message: "Deskripsi event minimal 10 karakter." })
    .max(20_000, { message: "Deskripsi event maksimal 20.000 karakter." }),
  category: z
    .string()
    .trim()
    .min(1, { message: "Kategori event wajib diisi." })
    .max(64, { message: "Kategori event maksimal 64 karakter." }),
  date: z
    .string()
    .trim()
    .min(1, { message: "Tanggal event wajib diisi." })
    .max(64, { message: "Tanggal event terlalu panjang." }),
  timeZone: z.enum(EVENT_TIME_ZONES).default("Asia/Jakarta"),
  durationDays: z
    .number()
    .int()
    .min(1, { message: "Durasi event minimal 1 hari." })
    .max(365, { message: "Durasi event maksimal 365 hari." })
    .default(1),
  time: z.string().trim().max(64, { message: "Waktu event maksimal 64 karakter." }).optional(),
  location: z
    .string()
    .trim()
    .min(1, { message: "Lokasi event wajib diisi." })
    .max(255, { message: "Lokasi event maksimal 255 karakter." }),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  eventMode: z.enum(["offline", "online", "hybrid"]).default("offline"),
  image: z
    .string()
    .trim()
    .min(1, { message: "Poster event wajib diisi." })
    .max(2048, { message: "URL poster event terlalu panjang." })
    .refine((value) => isSafeImageUrl(value), {
      message: "URL poster event harus menggunakan HTTP(S) atau path lokal yang valid.",
    }),
  price: z
    .number()
    .int({ message: "Harga event harus berupa bilangan bulat." })
    .min(0, { message: "Harga event harus berupa angka positif atau 0 (gratis)." })
    .max(2147483647, { message: "Harga event melebihi batas maksimal." })
    .default(0),
  organizer: z
    .string()
    .trim()
    .min(1, { message: "Penyelenggara event wajib diisi." })
    .max(255, { message: "Penyelenggara event maksimal 255 karakter." }),
  quota: z
    .number()
    .int({ message: "Kuota event harus berupa bilangan bulat." })
    .min(0, { message: "Kuota event harus berupa angka lebih besar atau sama dengan 0." })
    .max(2147483647, { message: "Kuota event melebihi batas maksimal." })
    .default(100),
  organizerType: z.string().trim().max(64).optional(),
  institution: z.string().trim().max(255).optional(),
  organizerContact: z.string().trim().max(255).optional(),
  registrationDeadline: z.string().trim().max(64).optional(),
  registrationUrl: z
    .string()
    .trim()
    .max(2048, { message: "URL registrasi terlalu panjang." })
    .optional()
    .refine((value) => !value || isHttpUrl(value), {
      message: "URL registrasi harus menggunakan HTTP atau HTTPS.",
    }),
  descriptionBlocks: z.array(descriptionBlockSchema).max(10, { message: "Maksimal 10 blok konten." }).optional().default([]),
  requirements: z.array(z.string().trim().max(500)).max(50, { message: "Maksimal 50 item persyaratan." }).optional().default([]),
  purpose: z.string().max(5000, { message: "Tujuan kegiatan maksimal 5.000 karakter." }).optional(),
  targetParticipants: z.string().max(5000, { message: "Target peserta maksimal 5.000 karakter." }).optional(),
  speakers: z.string().max(5000, { message: "Informasi pembicara maksimal 5.000 karakter." }).optional(),
  facilities: z.array(z.string().trim().max(300)).max(50, { message: "Maksimal 50 item fasilitas." }).optional(),
  contactPic: z.string().trim().max(255).optional(),
});

export const createEventSchema = createEventBaseSchema.superRefine((data, ctx) => {
  if (data.eventType !== "information" && data.quota < 1) {
    ctx.addIssue({
      code: "custom",
      path: ["quota"],
      message: "Kuota event minimal 1 peserta.",
    });
  }
});

export type CreateEventInput = z.infer<typeof createEventSchema>;

/**
 * Schema Update Event
 *
 * Wajib mempertahankan sifat "hanya field yang dikirim". `createEventSchema.partial()`
 * pada zod 4 tetap menerapkan `.default()` milik field yang tidak dikirim, sehingga
 * permintaan seperti { status: "active" } akan berisi durationDays: 1, eventMode:
 * "offline", price: 0, quota: 100, requirements: [], descriptionBlocks: [], dan
 * menimpa data event asli dengan nilai default.
 */
const updateEventFields = {
  eventType: z.enum(["event", "information"]),
  title: createEventBaseSchema.shape.title,
  description: createEventBaseSchema.shape.description,
  category: createEventBaseSchema.shape.category,
  date: createEventBaseSchema.shape.date,
  timeZone: z.enum(EVENT_TIME_ZONES),
  durationDays: z.number().int().min(1, { message: "Durasi event minimal 1 hari." }),
  time: createEventBaseSchema.shape.time,
  location: createEventBaseSchema.shape.location,
  latitude: createEventBaseSchema.shape.latitude,
  longitude: createEventBaseSchema.shape.longitude,
  eventMode: z.enum(["offline", "online", "hybrid"]),
  image: createEventBaseSchema.shape.image,
  price: z
    .number()
    .int({ message: "Harga event harus berupa bilangan bulat." })
    .min(0, { message: "Harga event harus berupa angka positif atau 0 (gratis)." })
    .max(2147483647, { message: "Harga event melebihi batas maksimal." }),
  organizer: createEventBaseSchema.shape.organizer,
  quota: z
    .number()
    .int({ message: "Kuota event harus berupa bilangan bulat." })
    .min(0, { message: "Kuota event harus berupa angka lebih besar atau sama dengan 0." })
    .max(2147483647, { message: "Kuota event melebihi batas maksimal." }),
  organizerType: createEventBaseSchema.shape.organizerType,
  institution: createEventBaseSchema.shape.institution,
  organizerContact: createEventBaseSchema.shape.organizerContact,
  registrationDeadline: createEventBaseSchema.shape.registrationDeadline,
  registrationUrl: createEventBaseSchema.shape.registrationUrl,
  descriptionBlocks: z.array(descriptionBlockSchema).max(10, { message: "Maksimal 10 blok konten." }),
  requirements: z.array(z.string().trim().max(500)).max(50, { message: "Maksimal 50 item persyaratan." }),
  purpose: createEventBaseSchema.shape.purpose,
  targetParticipants: createEventBaseSchema.shape.targetParticipants,
  speakers: createEventBaseSchema.shape.speakers,
  facilities: createEventBaseSchema.shape.facilities,
  contactPic: createEventBaseSchema.shape.contactPic,
  status: z.enum(["pending_review", "needs_revision", "rejected", "active"]),
  rejectionReason: z.string().max(2000, { message: "Alasan penolakan/revisi maksimal 2.000 karakter." }),
};

export const updateEventSchema = z.object(updateEventFields).partial().superRefine((data, ctx) => {
  if (data.quota !== undefined && data.eventType !== "information" && data.quota < 1) {
    ctx.addIssue({
      code: "custom",
      path: ["quota"],
      message: "Kuota event minimal 1 peserta.",
    });
  }
});

export type UpdateEventInput = z.infer<typeof updateEventSchema>;

/**
 * Schema Registrasi Tiket
 */
export const registerTicketSchema = z.object({
  action: z.literal("register", { message: "Action harus berupa 'register'." }),
});

/**
 * Schema Wishlist
 */
export const wishlistActionSchema = z.object({
  eventId: z.string().trim().min(1, { message: "Event ID wajib diisi." }),
  action: z.enum(["toggle", "add", "remove"]).optional().default("toggle"),
});

/**
 * Schema Preferensi Notifikasi
 */
export const notificationPreferencesSchema = z.object({
  reminderEvent: z.boolean().optional(),
  updateEvent: z.boolean().optional(),
  generalInfo: z.boolean().optional(),
  eventReminders: z
    .record(z.string().min(1).max(64), z.enum(["7d", "3d", "1d"]).nullable())
    .refine((obj) => Object.keys(obj).length <= 200, {
      message: "Maksimal 200 pengingat event.",
    })
    .optional(),
});

/**
 * Schema Notifikasi Admin
 */
export const adminCreateNotificationSchema = z.object({
  userId: z.string().trim().refine((value) => isUuid(value), {
    message: "Format userId tidak valid.",
  }),
  title: z
    .string()
    .trim()
    .min(1, { message: "Judul notifikasi wajib diisi." })
    .max(255, { message: "Judul notifikasi maksimal 255 karakter." }),
  message: z
    .string()
    .trim()
    .min(1, { message: "Pesan notifikasi wajib diisi." })
    .max(2000, { message: "Pesan notifikasi maksimal 2.000 karakter." }),
  href: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value ? value : undefined))
    .refine((value) => value === undefined || isSafeInternalHref(value), {
      message: "Tautan notifikasi harus berupa path internal yang valid (diawali '/').",
    }),
});
