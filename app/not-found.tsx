import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-20 px-6 bg-[#F7F4EE]">
      <div className="w-full max-w-md p-8 sm:p-10 card-sand border rounded-xl shadow-sm text-center flex flex-col items-center gap-4">
        <span className="px-3 py-1 rounded-full bg-[#EAE2D4] text-[#29374A] text-xs font-bold tracking-wider uppercase">
          404 &bull; Tidak Ditemukan
        </span>
        <h1 className="text-2xl font-extrabold text-[#29374A] tracking-tight">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-xs sm:text-sm text-[#6F7580] leading-relaxed">
          Maaf, halaman atau event yang Anda cari tidak tersedia, sudah diarsipkan, atau tautannya keliru.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3 w-full">
          <Link
            href="/"
            className="px-5 py-2.5 bg-[#315E9E] text-white font-bold text-xs sm:text-sm rounded-md hover:bg-[#244777] transition"
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/event"
            className="px-5 py-2.5 bg-[#FFFCF6] border border-[#E4DCCF] text-[#29374A] font-semibold text-xs sm:text-sm rounded-md hover:bg-[#F0E9DC] transition"
          >
            Jelajahi Event
          </Link>
        </div>
      </div>
    </div>
  );
}
