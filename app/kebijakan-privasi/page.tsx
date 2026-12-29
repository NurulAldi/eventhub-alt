import type { Metadata } from "next";
import Link from "next/link";
import InfoPageShell from "@/components/InfoPageShell";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan Privasi EventHub Kampus mengenai pengumpulan, penggunaan, penyimpanan, dan perlindungan data pribadi pengguna sesuai ketentuan UU PDP.",
};

export default function KebijakanPrivasiPage() {
  return (
    <InfoPageShell
      activeSlug="kebijakan-privasi"
      badge="Perlindungan Data"
      title="Kebijakan Privasi"
      subtitle="Bagaimana EventHub Kampus mengumpulkan, menggunakan, menyimpan, dan melindungi data pribadi Anda."
      lastUpdated="29 Desember 2026"
    >
      <div className="space-y-8 text-sm sm:text-base text-gray-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-900">1. Komitmen Perlindungan Data</h2>
          <p>
            <strong>EventHub Kampus</strong> menghormati privasi setiap pengguna dan berkomitmen
            melindungi data pribadi Anda sesuai dengan peraturan perundang-undangan yang berlaku di
            Republik Indonesia, termasuk Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data
            Pribadi (UU PDP).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-900">2. Data Pribadi yang Kami Kumpulkan</h2>
          <p>Kami mengumpulkan data yang Anda berikan secara langsung saat menggunakan platform:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Data Akun:</strong> nama lengkap, alamat email, asal universitas/instansi, foto
              profil (opsional), serta kata sandi yang disimpan dalam bentuk terenkripsi (hash).
            </li>
            <li>
              <strong>Data Aktivitas Event:</strong> riwayat pendaftaran event, daftar
              simpan (wishlist), preferensi notifikasi, dan data pengajuan event bagi penyelenggara.
            </li>
            <li>
              <strong>Data Teknis &amp; Keamanan:</strong> alamat IP untuk pembatasan laju permintaan
              (rate limiting) dan pencegahan penyalahgunaan sistem, serta cookie sesi autentikasi
              (`HttpOnly`) agar Anda tetap masuk dengan aman.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-900">3. Tujuan Penggunaan Data</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Memverifikasi kepemilikan email, mengelola akun, dan memulihkan kata sandi.</li>
            <li>Memproses pendaftaran event dan menampilkan daftar peserta kepada penyelenggara event terkait.</li>
            <li>Meninjau serta memoderasi pengajuan publikasi kegiatan kampus.</li>
            <li>Mengirimkan notifikasi pengingat jadwal dan pembaruan status pengajuan event.</li>
            <li>Menjaga keamanan platform dari akses tidak sah, spam, maupun penyalahgunaan.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-900">4. Pembagian Data dengan Pihak Ketiga</h2>
          <p>
            EventHub Kampus <strong>tidak menjual</strong> data pribadi Anda kepada pihak mana pun.
            Data hanya dibagikan secara terbatas apabila diperlukan untuk operasional layanan:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Penyelenggara Event:</strong> saat Anda mendaftar pada suatu event, nama dan
              alamat email Anda dapat dilihat oleh penyelenggara event tersebut untuk keperluan
              verifikasi peserta.
            </li>
            <li>
              <strong>Penyedia Infrastruktur:</strong> layanan penyimpanan database/gambar dan layanan
              pengiriman email transaksional (verifikasi email, reset kata sandi, dan pengingat event).
            </li>
            <li>
              <strong>Kewajiban Hukum:</strong> apabila diwajibkan oleh hukum atau permintaan resmi
              dari otoritas yang berwenang.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-900">5. Penyimpanan &amp; Keamanan Data</h2>
          <p>
            Kata sandi disimpan menggunakan algoritma hashing kriptografis (`scrypt`), komunikasi
            dilindungi melalui HTTPS, dan akses terhadap data akun dibatasi dengan kontrol otorisasi.
            Data disimpan selama akun Anda aktif atau selama diperlukan untuk memenuhi tujuan layanan
            dan kewajiban hukum.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-900">6. Hak Pengguna atas Data Pribadi</h2>
          <p>Anda berhak untuk:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Mengakses dan memperbarui data profil Anda melalui halaman <Link href="/profil" className="text-blue-700 font-semibold hover:underline">Profil Saya</Link>.</li>
            <li>Mengatur preferensi notifikasi atau mengubah kata sandi kapan saja.</li>
            <li>Meminta penghapusan akun serta data pribadi terkait melalui halaman <Link href="/feedback" className="text-blue-700 font-semibold hover:underline">Feedback &amp; Saran</Link>.</li>
          </ul>
        </section>

        <section className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-gray-600">
          <span>Punya masukan atau permintaan terkait privasi data? Sampaikan melalui halaman feedback kami.</span>
          <Link href="/feedback" className="text-blue-700 font-semibold hover:underline shrink-0">
            Kirim Feedback &rarr;
          </Link>
        </section>
      </div>
    </InfoPageShell>
  );
}
