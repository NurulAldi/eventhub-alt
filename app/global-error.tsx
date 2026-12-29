"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[APP_GLOBAL_ERROR]:", error);
  }, [error]);

  return (
    <html lang="id">
      <body className="min-h-screen flex items-center justify-center bg-[#F7F4EE] text-[#29374A] p-6">
        <div className="w-full max-w-md p-8 bg-[#FFFCF6] border border-[#E4DCCF] rounded-xl shadow-sm text-center flex flex-col items-center gap-4">
          <h1 className="text-xl font-extrabold">Terjadi Gangguan Sistem</h1>
          <p className="text-sm text-[#6F7580]">
            Aplikasi mengalami kesalahan tak terduga. Silakan muat ulang halaman ini.
          </p>
          <button
            type="button"
            onClick={reset}
            className="px-5 py-2.5 bg-[#315E9E] text-white font-bold text-sm rounded-md hover:bg-[#244777] transition cursor-pointer"
          >
            Muat Ulang
          </button>
        </div>
      </body>
    </html>
  );
}
