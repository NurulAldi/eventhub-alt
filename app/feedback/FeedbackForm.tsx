"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";

type FeedbackCategory = "saran" | "fitur" | "bug" | "konten" | "lainnya";

const CATEGORIES: Array<{ value: FeedbackCategory; label: string }> = [
  { value: "saran", label: "Saran Perbaikan" },
  { value: "fitur", label: "Usulan Fitur" },
  { value: "bug", label: "Laporan Kendala / Bug" },
  { value: "konten", label: "Kualitas Konten" },
  { value: "lainnya", label: "Lainnya" },
];

const RATING_LABELS: Record<number, string> = {
  1: "Sangat Kurang",
  2: "Kurang",
  3: "Cukup Baik",
  4: "Baik",
  5: "Sangat Baik",
};

export default function FeedbackForm() {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [category, setCategory] = useState<FeedbackCategory>("saran");
  const [rating, setRating] = useState<number | null>(null);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (user?.name && !name) {
      setName(user.name);
    }
  }, [user?.name, name]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedMessage = message.trim();
    if (trimmedMessage.length < 10) {
      setError("Mohon tulis masukan minimal 10 karakter agar kami dapat memahaminya dengan jelas.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          category,
          rating,
          message: trimmedMessage,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Gagal mengirim masukan. Silakan coba lagi.");
      }

      setSubmitted(true);
      setMessage("");
      setRating(null);
      setCategory("saran");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan saat mengirim masukan.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 text-center flex flex-col items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl font-bold">
          ✓
        </div>
        <div className="space-y-1.5 max-w-md">
          <h2 className="text-lg font-bold text-gray-900">Terima Kasih atas Masukan Anda!</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Saran Anda sudah berhasil tersimpan dan akan kami jadikan bahan pertimbangan untuk pengembangan EventHub Kampus ke depannya.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-5 py-2.5 bg-blue-700 text-white text-xs sm:text-sm font-semibold rounded-xl hover:bg-blue-800 transition cursor-pointer"
        >
          Kirim Masukan Lainnya
        </button>
      </div>
    );
  }

  const activeRating = hoveredRating ?? rating ?? 0;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      {/* Kategori Masukan */}
      <div className="space-y-2">
        <label className="block text-sm font-bold text-gray-900">
          Kategori Masukan
        </label>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((item) => {
            const isSelected = category === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setCategory(item.value)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                  isSelected
                    ? "bg-blue-700 text-white border-blue-700 shadow-xs"
                    : "bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:text-blue-700"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Penilaian Pengalaman (Opsional) */}
      <div className="space-y-2">
        <label className="block text-sm font-bold text-gray-900">
          Penilaian Pengalaman Website{" "}
          <span className="font-normal text-gray-400 text-xs">(opsional)</span>
        </label>
        <div className="flex items-center gap-2 flex-wrap">
          <div
            className="flex items-center gap-1"
            onMouseLeave={() => setHoveredRating(null)}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(rating === star ? null : star)}
                onMouseEnter={() => setHoveredRating(star)}
                aria-label={`Beri nilai ${star} dari 5`}
                className="p-1 cursor-pointer transition-transform hover:scale-110"
              >
                <svg
                  className={`w-7 h-7 transition-colors ${
                    star <= activeRating
                      ? "text-amber-400 fill-amber-400"
                      : "text-gray-300 fill-none"
                  }`}
                  stroke="currentColor"
                  strokeWidth="1.75"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                  />
                </svg>
              </button>
            ))}
          </div>
          {activeRating > 0 && (
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
              {RATING_LABELS[activeRating]}
            </span>
          )}
        </div>
      </div>

      {/* Nama / Inisial */}
      <div className="space-y-1.5">
        <label htmlFor="feedback-name" className="block text-sm font-bold text-gray-900">
          Nama atau Inisial{" "}
          <span className="font-normal text-gray-400 text-xs">(opsional, kosongkan untuk Anonim)</span>
        </label>
        <input
          id="feedback-name"
          type="text"
          maxLength={120}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Contoh: Budi / Mahasiswa UNP"
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition"
        />
      </div>

      {/* Pesan / Saran */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="feedback-message" className="block text-sm font-bold text-gray-900">
            Saran / Masukan <span className="text-red-500">*</span>
          </label>
          <span className="text-xs text-gray-400">{message.length}/2000</span>
        </div>
        <textarea
          id="feedback-message"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tuliskan saran, ide fitur baru, atau kendala yang Anda temui saat menggunakan EventHub Kampus..."
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition resize-y"
        />
      </div>

      <div className="flex items-center justify-end">
        <button
          type="submit"
          disabled={isSubmitting || message.trim().length < 10}
          className="px-6 py-3 bg-blue-700 text-white text-sm font-bold rounded-xl hover:bg-blue-800 active:scale-98 transition shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Mengirim..." : "Kirim Feedback"}
        </button>
      </div>
    </form>
  );
}
