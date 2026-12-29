import type { Metadata } from "next";
import Link from "next/link";
import InfoPageShell from "@/components/InfoPageShell";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description:
    "Syarat dan Ketentuan penggunaan layanan EventHub Kampus, aturan moderasi konten, kontrol risiko, serta kewajiban penyelenggara.",
};

const PROHIBITED_CONTENT = [
  "Unsur SARA (Suku, Agama, Ras, dan Antargolongan), ujaran kebencian, diskriminasi, atau provokasi yang mengancam ketertiban umum.",
  "Penipuan (scam), phishing, skema investasi ilegal, pengumpulan dana tanpa izin yang sah, atau informasi palsu/menyesatkan.",
  "Perjudian dalam bentuk apa pun, taruhan daring, maupun promosi situs/aplikasi terlarang.",
  "Konten pornografi, kekerasan, penyalahgunaan narkotika, pelanggaran hak kekayaan intelektual, atau kegiatan yang melanggar hukum yang berlaku di Negara Kesatuan Republik Indonesia.",
];

export default function SyaratKetentuanPage() {
  return (
    <InfoPageShell
      activeSlug="syarat-ketentuan"
      badge="Dokumen Legal"
      title="Syarat & Ketentuan"
      subtitle="Ketentuan penggunaan platform, standar moderasi konten, dan tanggung jawab pengguna maupun penyelenggara di EventHub Kampus."
      lastUpdated="14 Desember 2026"
    >
      <div className="space-y-8 text-sm sm:text-base text-gray-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-900">1. Ketentuan Umum</h2>
          <p>
            Dengan mengakses, mendaftar akun, atau mengajukan event di{" "}
            <strong>EventHub Kampus</strong>, Anda menyatakan telah membaca, memahami, dan menyetujui
            seluruh Syarat &amp; Ketentuan ini. Apabila Anda bertindak atas nama organisasi mahasiswa,
            kepanitiaan, atau institusi, Anda menjamin memiliki wewenang sah untuk mengikatkan pihak
            tersebut pada ketentuan ini.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-900">2. Ruang Lingkup Platform</h2>
          <p>
            EventHub Kampus berfungsi sebagai agregator informasi kegiatan mahasiswa serta
            perguruan tinggi di seluruh Indonesia. Penyelenggara yang telah memiliki akun terverifikasi
            dapat mengajukan publikasi kegiatan kampus untuk ditinjau dan ditayangkan di platform.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-gray-900">
            3. Aturan Moderasi Konten &amp; Pengendalian Risiko
          </h2>
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 sm:p-5 text-red-950 space-y-2">
            <p className="text-sm font-bold">
              Hak Moderasi &amp; Penghapusan Konten
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-red-900">
              EventHub Kampus menerapkan moderasi konten aktif untuk melindungi pengguna dan menjaga
              kualitas informasi platform. <strong>EventHub berhak meninjau, menolak, menangguhkan,
              atau menghapus postingan event secara sepihak—serta menonaktifkan akun terkait—apabila
              ditemukan indikasi pelanggaran konten</strong>.
            </p>
          </div>
          <p>Konten atau kegiatan yang dilarang keras meliputi, namun tidak terbatas pada:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            {PROHIBITED_CONTENT.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-900">4. Kewajiban &amp; Kebenaran Data Penyelenggara</h2>
          <p>
            Penyelenggara wajib mencantumkan informasi yang akurat, jujur, dan dapat dipertanggungjawabkan,
            termasuk nama kegiatan, jadwal, lokasi atau tautan pelaksanaan, biaya pendaftaran (jika ada),
            serta kontak narahubung (PIC) yang aktif. Seluruh pelaksanaan teknis, perizinan acara, dan
            transaksi pendaftaran peserta di luar sistem EventHub menjadi tanggung jawab penuh penyelenggara.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-900">5. Batasan Tanggung Jawab &amp; Hukum yang Berlaku</h2>
          <p>
            EventHub Kampus tidak bertanggung jawab atas kerugian langsung maupun tidak langsung yang
            timbul akibat perubahan jadwal, pembatalan sepihak oleh penyelenggara, atau sengketa antara
            peserta dan penyelenggara acara. Syarat &amp; Ketentuan ini diatur dan ditafsirkan berdasarkan
            hukum Republik Indonesia.
          </p>
        </section>

        <section className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-gray-600">
          <span>Pertanyaan mengenai ketentuan layanan dapat dikirim melalui kanal resmi kami.</span>
          <div className="flex items-center gap-4 shrink-0">
            <Link href="/kebijakan-privasi" className="text-blue-700 font-semibold hover:underline">
              Kebijakan Privasi
            </Link>
            <Link href="/kontak" className="text-blue-700 font-semibold hover:underline">
              Hubungi Pengelola →
            </Link>
          </div>
        </section>
      </div>
    </InfoPageShell>
  );
}
