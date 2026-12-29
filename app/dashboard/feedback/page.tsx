"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import ConfirmDialog from "@/components/ConfirmDialog";

interface FeedbackItem {
  id: string;
  user_id: string | null;
  user_email: string | null;
  name: string;
  category: "saran" | "fitur" | "bug" | "konten" | "lainnya" | string;
  rating: number | null;
  message: string;
  created_at: string;
}

const CATEGORY_META: Record<string, { label: string; badgeClass: string }> = {
  saran: { label: "Saran Perbaikan", badgeClass: "bg-blue-50 text-blue-700 border-blue-200" },
  fitur: { label: "Usulan Fitur", badgeClass: "bg-purple-50 text-purple-700 border-purple-200" },
  bug: { label: "Laporan Bug", badgeClass: "bg-red-50 text-red-700 border-red-200" },
  konten: { label: "Kualitas Konten", badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  lainnya: { label: "Lainnya", badgeClass: "bg-gray-100 text-gray-700 border-gray-200" },
};

export default function AdminFeedbackPage() {
  const router = useRouter();
  const { user, isLoading: isAuthLoading } = useAuth();

  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("semua");
  const [deleteTarget, setDeleteTarget] = useState<FeedbackItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const reqSeqRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isAuthLoading) return;
    if (user?.role !== "admin") {
      router.replace("/");
    }
  }, [isAuthLoading, router, user?.role]);

  const fetchFeedback = async () => {
    const seq = ++reqSeqRef.current;
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/feedback", { cache: "no-store" });
      const data = await res.json().catch(() => []);
      if (!res.ok) {
        throw new Error((data as { error?: string }).error || "Gagal memuat daftar feedback.");
      }
      if (reqSeqRef.current === seq) {
        setItems(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      if (reqSeqRef.current === seq) {
        setError(err instanceof Error ? err.message : "Gagal memuat daftar feedback.");
      }
    } finally {
      if (reqSeqRef.current === seq) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    if (isAuthLoading || user?.role !== "admin") return;
    void fetchFeedback();
  }, [isAuthLoading, user?.role]);

  const showToast = (msg: string) => {
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    setToastMsg(msg);
    toastTimerRef.current = window.setTimeout(() => {
      toastTimerRef.current = null;
      setToastMsg(null);
    }, 3500);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || isDeleting) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/feedback?id=${encodeURIComponent(deleteTarget.id)}`, {
        method: "DELETE",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error((data as { error?: string }).error || "Gagal menghapus feedback.");
      }
      setItems((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      setDeleteTarget(null);
      showToast("Feedback berhasil dihapus.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus feedback.");
    } finally {
      setIsDeleting(false);
    }
  };

  const stats = useMemo(() => {
    const rated = items.filter((i) => typeof i.rating === "number");
    const avgRating =
      rated.length > 0
        ? (rated.reduce((sum, i) => sum + (i.rating || 0), 0) / rated.length).toFixed(1)
        : "-";
    const bugCount = items.filter((i) => i.category === "bug").length;
    const suggestionCount = items.filter((i) => i.category === "saran" || i.category === "fitur").length;
    return { total: items.length, avgRating, ratedCount: rated.length, bugCount, suggestionCount };
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategory !== "semua" && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q) ||
        (item.user_email && item.user_email.toLowerCase().includes(q))
      );
    });
  }, [items, searchQuery, selectedCategory]);

  if (isAuthLoading || user?.role !== "admin") {
    return (
      <div className="flex-1 flex items-center justify-center p-12 text-sm text-[#6F7580]">
        Memeriksa akses admin...
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#29374A] tracking-tight">
            Feedback &amp; Saran Masuk
          </h1>
          <p className="text-xs sm:text-sm text-[#6F7580] mt-1">
            Daftar masukan, usulan fitur, dan laporan kendala yang dikirim pengguna website.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void fetchFeedback()}
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#FFFCF6] border border-[#E4DCCF] text-[#29374A] text-xs font-bold rounded-lg hover:bg-[#F7F4EE] transition cursor-pointer disabled:opacity-50 self-start sm:self-auto"
        >
          <svg className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Muat Ulang
        </button>
      </div>

      {/* Toast & Error */}
      {toastMsg && (
        <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs sm:text-sm font-semibold">
          {toastMsg}
        </div>
      )}
      {error && (
        <div className="p-3.5 rounded-xl border border-red-200 bg-red-50 text-red-700 text-xs sm:text-sm font-semibold">
          {error}
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#FFFCF6] border border-[#E4DCCF] rounded-xl p-4 shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6F7580]">Total Masukan</span>
          <p className="text-2xl font-extrabold text-[#29374A] mt-1">{stats.total}</p>
        </div>
        <div className="bg-[#FFFCF6] border border-[#E4DCCF] rounded-xl p-4 shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6F7580]">Rata-rata Rating</span>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">
            {stats.avgRating}
            {stats.ratedCount > 0 && <span className="text-xs font-medium text-[#6F7580] ml-1">/ 5 ({stats.ratedCount})</span>}
          </p>
        </div>
        <div className="bg-[#FFFCF6] border border-[#E4DCCF] rounded-xl p-4 shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6F7580]">Saran &amp; Fitur</span>
          <p className="text-2xl font-extrabold text-[#315E9E] mt-1">{stats.suggestionCount}</p>
        </div>
        <div className="bg-[#FFFCF6] border border-[#E4DCCF] rounded-xl p-4 shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6F7580]">Laporan Bug</span>
          <p className="text-2xl font-extrabold text-red-600 mt-1">{stats.bugCount}</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#FFFCF6] border border-[#E4DCCF] rounded-xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="flex-1 flex items-center gap-2 bg-[#F7F4EE] border border-[#E4DCCF] rounded-lg px-3 py-2">
          <svg className="w-4 h-4 text-[#6F7580] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama pengirim, email, atau isi pesan..."
            className="w-full bg-transparent text-xs sm:text-sm text-[#29374A] placeholder-[#92959C] outline-none"
          />
        </div>
        <select
          aria-label="Filter kategori feedback"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-3 py-2 rounded-lg border border-[#E4DCCF] bg-[#F7F4EE] text-xs sm:text-sm font-semibold text-[#29374A] outline-none cursor-pointer"
        >
          <option value="semua">Semua Kategori</option>
          <option value="saran">Saran Perbaikan</option>
          <option value="fitur">Usulan Fitur</option>
          <option value="bug">Laporan Bug</option>
          <option value="konten">Kualitas Konten</option>
          <option value="lainnya">Lainnya</option>
        </select>
      </div>

      {/* Feedback List */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-[#FFFCF6] border border-[#E4DCCF] rounded-xl p-5 animate-pulse space-y-3">
              <div className="h-4 bg-[#EAE2D4] rounded w-1/4" />
              <div className="h-3 bg-[#EAE2D4] rounded w-3/4" />
              <div className="h-3 bg-[#EAE2D4] rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-[#FFFCF6] border border-dashed border-[#E4DCCF] rounded-xl p-12 text-center flex flex-col items-center gap-2">
          <p className="text-sm font-bold text-[#29374A]">Belum ada feedback yang ditemukan</p>
          <p className="text-xs text-[#6F7580]">
            {items.length === 0
              ? "Masukan dari pengguna melalui halaman /feedback akan muncul di sini."
              : "Coba ubah kata kunci pencarian atau filter kategori."}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredItems.map((item) => {
            const meta = CATEGORY_META[item.category] || CATEGORY_META.lainnya;
            const dateText = new Date(item.created_at).toLocaleString("id-ID", {
              day: "numeric",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            });

            return (
              <div
                key={item.id}
                className="bg-[#FFFCF6] border border-[#E4DCCF] rounded-xl p-5 shadow-xs flex flex-col gap-3 hover:border-[#CBBFA8] transition"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-[#29374A]">{item.name}</span>
                    {item.user_email ? (
                      <span className="text-xs text-[#6F7580] bg-[#F7F4EE] border border-[#E4DCCF] px-2 py-0.5 rounded-full">
                        {item.user_email}
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#92959C] bg-[#F7F4EE] px-2 py-0.5 rounded-full">
                        Tamu
                      </span>
                    )}
                    <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${meta.badgeClass}`}>
                      {meta.label}
                    </span>
                    {typeof item.rating === "number" && (
                      <span className="text-xs font-bold text-amber-600 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                        {"★".repeat(item.rating)}
                        <span className="text-amber-300">{"★".repeat(5 - item.rating)}</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs text-[#92959C]">{dateText}</span>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      className="text-xs font-semibold text-red-600 hover:text-red-800 hover:underline cursor-pointer"
                    >
                      Hapus
                    </button>
                  </div>
                </div>

                <p className="text-sm text-[#29374A] leading-relaxed whitespace-pre-line bg-[#F7F4EE]/70 border border-[#E4DCCF]/70 rounded-lg p-3.5">
                  {item.message}
                </p>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Feedback"
        description={`Apakah Anda yakin ingin menghapus feedback dari "${deleteTarget?.name || "Anonim"}"? Tindakan ini tidak dapat dibatalkan.`}
        confirmLabel="Ya, Hapus"
        cancelLabel="Batal"
        variant="danger"
        isLoading={isDeleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
