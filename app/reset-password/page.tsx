"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ResetPasswordPage() {
  const [token, setToken] = useState<string>("");
  const [tokenReady, setTokenReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const hashToken = window.location.hash.slice(1).trim();
    if (hashToken) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    const timer = window.setTimeout(() => {
      if (hashToken) setToken(hashToken);
      setTokenReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    setErrorMsg("");

    if (!token) {
      setErrorMsg("Tautan reset kata sandi tidak valid atau sudah digunakan.");
      return;
    }

    if (password.length < 8) {
      setErrorMsg("Kata sandi baru minimal 8 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Konfirmasi kata sandi tidak cocok.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || "Gagal memperbarui kata sandi.");
      }
      setSuccessMsg(
        result.message || "Kata sandi berhasil diperbarui. Silakan masuk dengan kata sandi baru Anda."
      );
      setPassword("");
      setConfirmPassword("");
      setToken("");
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : "Gagal memperbarui kata sandi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center py-12 px-6 bg-[#F7F4EE]">
      <div className="w-full max-w-[480px] p-8 sm:p-10 card-sand border rounded-xl shadow-sm flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-extrabold text-[#29374A] tracking-tight">
            Atur Ulang Kata Sandi
          </h1>
          <p className="text-xs sm:text-sm text-[#6F7580]">
            Buat kata sandi baru minimal 8 karakter untuk akun EventHub Anda.
          </p>
        </div>

        <div className="h-px bg-[#E4DCCF]" />

        {errorMsg && (
          <div role="alert" className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md">
            {errorMsg}
          </div>
        )}

        {successMsg ? (
          <div className="flex flex-col gap-4">
            <div role="status" className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-md leading-relaxed">
              {successMsg}
            </div>
            <Link
              href="/login"
              className="w-full py-3 bg-[#315E9E] text-white text-center font-bold text-sm rounded-md hover:bg-[#244777] transition"
            >
              Masuk Sekarang
            </Link>
          </div>
        ) : tokenReady && !token ? (
          <div className="flex flex-col gap-4">
            <div role="alert" className="p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-md leading-relaxed">
              Tautan reset kata sandi tidak ditemukan atau sudah tidak berlaku. Silakan ajukan permintaan reset baru.
            </div>
            <Link
              href="/lupa-password"
              className="w-full py-3 bg-[#315E9E] text-white text-center font-bold text-sm rounded-md hover:bg-[#244777] transition"
            >
              Minta Tautan Reset Baru
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="new-password"
                className="text-xs font-bold text-[#29374A] uppercase tracking-wide"
              >
                Kata Sandi Baru
              </label>
              <input
                id="new-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 8 karakter"
                minLength={8}
                maxLength={128}
                required
                disabled={isLoading}
                className="w-full px-3.5 py-3 text-xs sm:text-sm bg-[#F7F4EE] border border-[#E4DCCF] rounded-md focus:bg-[#FFFCF6] focus:outline-none focus:border-[#315E9E] transition disabled:opacity-60"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="confirm-password"
                className="text-xs font-bold text-[#29374A] uppercase tracking-wide"
              >
                Konfirmasi Kata Sandi Baru
              </label>
              <input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi kata sandi baru"
                minLength={8}
                maxLength={128}
                required
                disabled={isLoading}
                className="w-full px-3.5 py-3 text-xs sm:text-sm bg-[#F7F4EE] border border-[#E4DCCF] rounded-md focus:bg-[#FFFCF6] focus:outline-none focus:border-[#315E9E] transition disabled:opacity-60"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full py-3 bg-[#315E9E] text-white font-bold text-sm rounded-md hover:bg-[#244777] transition cursor-pointer disabled:opacity-50 shadow-xs"
            >
              {isLoading ? "Menyimpan..." : "Simpan Kata Sandi Baru"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
