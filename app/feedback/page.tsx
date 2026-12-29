import type { Metadata } from "next";
import Link from "next/link";
import InfoPageShell from "@/components/InfoPageShell";
import FeedbackForm from "./FeedbackForm";

export const metadata: Metadata = {
  title: "Feedback & Saran",
  description:
    "Kirimkan saran, ide fitur baru, atau laporan kendala untuk membantu pengembangan EventHub Kampus.",
};

const FEEDBACK_GUIDELINES = [
  {
    title: "Saran & Perbaikan",
    detail:
      "Bagikan ide untuk meningkatkan tampilan, kecepatan, atau kemudahan navigasi di EventHub Kampus.",
  },
  {
    title: "Usulan Fitur Baru",
    detail:
      "Punya gagasan fitur yang bermanfaat bagi mahasiswa atau penyelenggara event? Sampaikan langsung di sini.",
  },
  {
    title: "Laporan Kendala / Bug",
    detail:
      "Jelaskan halaman dan langkah yang Anda lakukan saat menemukan kendala agar tim dapat segera memperbaikinya.",
  },
];

export default function FeedbackPage() {
  return (
    <InfoPageShell
      activeSlug="feedback"
      badge="Masukan Pengguna"
      title="Feedback & Saran"
      subtitle="Bantu kami menjadikan EventHub Kampus lebih baik. Setiap saran, kritik membangun, dan laporan kendala sangat berarti bagi pengembangan platform ini."
    >
      <div className="space-y-8 text-sm sm:text-base text-gray-700 leading-relaxed">
        {/* Form Feedback */}
        <section>
          <FeedbackForm />
        </section>

        {/* Panduan Feedback */}
        <section className="space-y-3 pt-4 border-t border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Apa yang Bisa Anda Sampaikan?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FEEDBACK_GUIDELINES.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 bg-gray-50 p-4 space-y-1.5"
              >
                <h3 className="text-sm font-bold text-gray-900">{item.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pt-4 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-gray-600">
          <span>Pastikan Anda juga meninjau dokumen kebijakan layanan platform kami.</span>
          <div className="flex items-center gap-4">
            <Link href="/syarat-ketentuan" className="text-blue-700 font-semibold hover:underline">
              Syarat &amp; Ketentuan
            </Link>
            <Link href="/kebijakan-privasi" className="text-blue-700 font-semibold hover:underline">
              Kebijakan Privasi
            </Link>
          </div>
        </section>
      </div>
    </InfoPageShell>
  );
}
