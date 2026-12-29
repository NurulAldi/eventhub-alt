/**
 * Script Seed Data Realistis EventHub UNP (15 Event + 5 Informasi = 20 Data)
 * Menyimpan data langsung ke tabel PostgreSQL `events` melalui Event Service layer.
 * Bersifat idempoten: data dengan ID yang sama tidak akan diduplikasi.
 *
 * Jalankan via: npm run db:seed (atau npx tsx scripts/seed-events.ts)
 */

import { ensureEnvLoaded, getPool, query, queryOne, testConnection } from "../lib/db";
import { createEvent, type CreateEventDTO } from "../lib/services/event-service";

interface SeedEntry {
  data: CreateEventDTO;
  /** Offset jam ke belakang dari waktu sekarang untuk kolom activated_at */
  activatedHoursAgo: number;
}

const SEED_ENTRIES: SeedEntry[] = [
  // â”€â”€ 1. SEMINAR (OFFLINE, GRATIS, HAMPIR PENUH) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 2,
    data: {
      id: "evt-unp-2027-01",
      eventType: "event",
      title: "Seminar Nasional AI & Masa Depan Pendidikan Vokasi 2027",
      category: "Seminar",
      eventMode: "offline",
      date: "2027-01-14",
      durationDays: 1,
      time: "08:30 - 12:30 WIB",
      timeZone: "Asia/Jakarta",
      location: "Auditorium Universitas Negeri Padang, Jl. Prof. Dr. Hamka, Air Tawar Barat, Padang",
      latitude: -0.8975,
      longitude: 100.3504,
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
      quota: 400,
      registeredCount: 348,
      status: "active",
      isPopular: true,
      organizer: "BEM Fakultas Teknik UNP",
      organizerType: "Organisasi mahasiswa",
      institution: "Universitas Negeri Padang",
      organizerContact: "bemft@unp.ac.id / 0821-7045-8812",
      contactPic: "Fadhil Ramadhan (Ketua Pelaksana) â€” 0821-7045-8812",
      registrationDeadline: "2027-01-11",
      registrationUrl: "https://s.id/semnas-ai-vokasi-unp2027",
      purpose: "Membekali mahasiswa dan pendidik dengan wawasan praktis mengenai adopsi kecerdasan buatan di dunia pendidikan vokasi dan industri manufaktur modern.",
      targetParticipants: "Mahasiswa umum",
      speakers: "Dr. Ir. Hendra Saputra, M.T. (Dekan FT UNP), Rina Kusuma (AI Lead Google Indonesia), Ahmad Fauzi, M.Kom. (Praktisi EdTech Nasional)",
      requirements: [
        "Mahasiswa aktif S1/D4/D3 atau dosen dari seluruh perguruan tinggi",
        "Membawa Kartu Tanda Mahasiswa (KTM) saat registrasi ulang di lokasi",
        "Mengikuti sesi seminar hingga selesai untuk mendapatkan e-sertifikat ber-SKP",
      ],
      facilities: [
        "E-Sertifikat Nasional 4 JP",
        "Seminar Kit & Notebook Eksklusif",
        "Coffee Break & Snack Box",
        "Akses Materi Presentasi Narasumber",
        "Doorprize Voucher Pelatihan Cloud",
      ],
      description:
        "Seminar Nasional tahunan BEM Fakultas Teknik UNP yang mengupas transformasi kecerdasan buatan generatif, otomasi industri, dan kesiapan talenta vokasi Indonesia menghadapi pasar kerja global 2027.",
      descriptionBlocks: [
        {
          id: "blk-01-1",
          type: "heading2",
          content: "Tentang Seminar Nasional",
        },
        {
          id: "blk-01-2",
          type: "paragraph",
          content:
            "Perkembangan teknologi Artificial Intelligence mengubah cara industri merancang produk, mengelola produksi, dan merekrut talenta muda. Melalui Seminar Nasional AI & Masa Depan Pendidikan Vokasi 2027, peserta akan mendengar langsung studi kasus implementasi AI dari praktisi industri teknologi dan akademisi Universitas Negeri Padang.",
        },
        {
          id: "blk-01-3",
          type: "heading3",
          content: "Topik Utama yang Dibahas",
        },
        {
          id: "blk-01-4",
          type: "paragraph",
          content:
            "Sesi pertama membahas peta kompetensi lulusan vokasi di era otomasi, dilanjutkan sesi panel mengenai etika pemanfaatan AI dalam riset akademik, serta demo langsung integrasi asisten AI untuk proyek rekayasa dan pembelajaran di kampus.",
        },
      ],
    },
  },

  // â”€â”€ 2. WORKSHOP (OFFLINE, BERBAYAR, SEGERA PENUH) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 4,
    data: {
      id: "evt-unp-2027-02",
      eventType: "event",
      title: "Workshop Full-Stack Next.js & PostgreSQL: Dari Desain hingga Deployment",
      category: "Workshop",
      eventMode: "offline",
      date: "2027-01-09",
      durationDays: 1,
      time: "09:00 - 16:00 WIB",
      timeZone: "Asia/Jakarta",
      location: "Lab Komputer Terpadu Lt. 2, Gedung Fakultas Teknik UNP, Air Tawar, Padang",
      latitude: -0.8992,
      longitude: 100.3526,
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80",
      quota: 60,
      registeredCount: 56,
      status: "active",
      isPopular: true,
      organizer: "UKM Robotika & Informatika (UKM-RI) UNP",
      organizerType: "Organisasi mahasiswa",
      institution: "Universitas Negeri Padang",
      organizerContact: "ukmri.unp@gmail.com / 0852-6311-4490",
      contactPic: "Naufal Hakim (Koordinator Divisi Web) â€” 0852-6311-4490",
      registrationDeadline: "2027-01-06",
      registrationUrl: "https://s.id/workshop-nextjs-ukmri",
      purpose: "Melatih mahasiswa membangun aplikasi web modern full-stack dengan arsitektur produksi yang siap dipublikasikan sebagai portofolio karier.",
      targetParticipants: "Mahasiswa umum",
      speakers: "Bima Pratama (Senior Software Engineer di Bukalapak), Dimas Alfarizi (Alumni Informatika UNP)",
      requirements: [
        "Membawa laptop pribadi dengan Node.js v20+ dan Git sudah terpasang",
        "Memiliki pemahaman dasar HTML, CSS, dan JavaScript",
        "Memiliki akun GitHub aktif untuk praktik deployment",
      ],
      facilities: [
        "Modul Praktik & Starter Repository",
        "E-Sertifikat Pelatihan 8 JP",
        "Makan Siang & Coffee Break",
        "Review Kode Langsung bersama Mentor",
        "Akses Grup Diskusi Alumni Workshop",
      ],
      description:
        "Pelatihan intensif satu hari penuh untuk membangun aplikasi web modern menggunakan Next.js App Router, TypeScript, Tailwind CSS, dan PostgreSQL hingga proses deployment online.",
      descriptionBlocks: [
        {
          id: "blk-02-1",
          type: "heading2",
          content: "Belajar Praktis Berbasis Proyek Nyata",
        },
        {
          id: "blk-02-2",
          type: "paragraph",
          content:
            "Peserta tidak hanya menyimak teori, tetapi langsung membangun aplikasi manajemen kegiatan kampus lengkap dengan autentikasi, validasi API, integrasi database PostgreSQL, dan deployment ke server cloud. Setiap peserta didampingi asisten mentor dari UKM-RI UNP.",
        },
        {
          id: "blk-02-3",
          type: "heading3",
          content: "Alur Materi Pelatihan",
        },
        {
          id: "blk-02-4",
          type: "paragraph",
          content:
            "Sesi pagi mencakup struktur App Router, perancangan skema relasional PostgreSQL, dan pembuatan REST API yang aman. Sesi siang berfokus pada state management, optimasi performa, keamanan dasar aplikasi web, dan deployment otomatis via GitHub.",
        },
      ],
    },
  },

  // â”€â”€ 3. LOMBA (HYBRID, MULTI-DAY, BERBAYAR) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 6,
    data: {
      id: "evt-unp-2027-03",
      eventType: "event",
      title: "UNP Hackathon 2027: Smart Campus & Green Mobility",
      category: "Lomba",
      eventMode: "hybrid",
      date: "2027-01-16",
      durationDays: 2,
      time: "08:00 - 17:00 WIB",
      timeZone: "Asia/Jakarta",
      location: "Gedung Research Center UNP & Zoom Meeting (Hybrid)",
      latitude: -0.898,
      longitude: 100.351,
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80",
      quota: 120,
      registeredCount: 94,
      status: "active",
      isPopular: true,
      organizer: "Himpunan Mahasiswa Departemen Elektronika UNP",
      organizerType: "Organisasi mahasiswa",
      institution: "Universitas Negeri Padang",
      organizerContact: "hackathon@hmde-unp.org / 0813-7410-2209",
      contactPic: "Aulia Rahmi (Sekretaris Panitia) â€” 0813-7410-2209",
      registrationDeadline: "2027-01-10",
      registrationUrl: "https://s.id/unp-hackathon-2027",
      purpose: "Mendorong inovasi teknologi mahasiswa untuk menghadirkan solusi kampus pintar, efisiensi energi, dan transportasi ramah lingkungan.",
      targetParticipants: "Pelajar dan mahasiswa",
      speakers: "Dewan Juri: Prof. Dr. Suryadi, M.T. (UNP), Reza Mahendra (CTO Startup Padang Digital), Nadia Putri (Product Manager GoTo)",
      requirements: [
        "Tim terdiri dari 2 sampai 4 orang mahasiswa aktif lintas jurusan diperbolehkan",
        "Mengirimkan proposal ide singkat (maks. 5 halaman) sebelum batas pendaftaran",
        "Karya prototipe merupakan orisinal dan belum pernah menjuarai lomba serupa",
      ],
      facilities: [
        "Total Hadiah Pembinaan Rp 15.000.000 + Trofi",
        "Sertifikat Finalis & Peserta Tingkat Nasional",
        "Mentoring Intensif bersama Praktisi Industri",
        "Konsumsi & Ruang Kerja Tim 2 Hari (Peserta Offline)",
      ],
      description:
        "Kompetisi inovasi teknologi 48 jam yang menantang tim mahasiswa merancang prototipe aplikasi atau perangkat IoT untuk mendukung ekosistem kampus berkelanjutan.",
      descriptionBlocks: [
        {
          id: "blk-03-1",
          type: "heading2",
          content: "Tantangan Inovasi 48 Jam",
        },
        {
          id: "blk-03-2",
          type: "paragraph",
          content:
            "UNP Hackathon 2027 membuka dua jalur kompetisi: Software & AI Solutions serta IoT & Smart Energy. Finalis akan mempresentasikan demo produk secara langsung di hadapan dewan juri dari akademisi dan pelaku industri teknologi.",
        },
        {
          id: "blk-03-3",
          type: "heading3",
          content: "Kriteria Penilaian",
        },
        {
          id: "blk-03-4",
          type: "paragraph",
          content:
            "Penilaian mencakup kebaruan ide (25%), kelayakan teknis dan fungsionalitas prototipe (35%), dampak lingkungan dan sosial bagi kampus (25%), serta kualitas presentasi dan validasi pengguna (15%).",
        },
      ],
    },
  },

  // â”€â”€ 4. KONSER & MUSIK (OFFLINE, BERBAYAR) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 8,
    data: {
      id: "evt-unp-2027-04",
      eventType: "event",
      title: "Minangkabau Acoustic Night & Charity Concert 2027",
      category: "Konser & Musik",
      eventMode: "offline",
      date: "2027-01-18",
      durationDays: 1,
      time: "18:30 - 22:00 WIB",
      timeZone: "Asia/Jakarta",
      location: "Teater Tertutup Mursal Esten, Fakultas Bahasa dan Seni UNP, Padang",
      latitude: -0.8955,
      longitude: 100.349,
      image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1000&q=80",
      quota: 300,
      registeredCount: 228,
      status: "active",
      isPopular: true,
      organizer: "UKM Kesenian Universitas Negeri Padang",
      organizerType: "Organisasi mahasiswa",
      institution: "Universitas Negeri Padang",
      organizerContact: "ukmkesenian.unp@gmail.com / 0822-8812-3041",
      contactPic: "Gilang Permana (Stage Manager) â€” 0822-8812-3041",
      registrationDeadline: "2027-01-15",
      registrationUrl: "https://s.id/minang-acoustic-night-2027",
      purpose: "Menghadirkan pertunjukan musik kolaborasi akustik modern dan instrumen tradisional Minangkabau sekaligus menggalang donasi pendidikan untuk anak pesisir Padang.",
      targetParticipants: "Mahasiswa umum",
      speakers: "Bintang Tamu: Orkes Talempong Kontemporer FBS UNP, Senja di Air Tawar Band, Salsabila Quartet",
      requirements: [
        "Menunjukkan e-tiket EventHub saat penukaran gelang masuk di loket teater",
        "Dilarang membawa makanan berat, minuman beralkohol, dan benda tajam ke dalam teater",
        "Pintu teater dibuka pukul 18:00 WIB dan ditutup saat pertunjukan dimulai",
      ],
      facilities: [
        "Tempat Duduk Bernomor di Teater Tertutup",
        "Lightstick & Program Book Konser",
        "Booth Foto & Instalasi Seni Visual",
        "Sebagian Hasil Tiket Disalurkan untuk Donasi Buku",
      ],
      description:
        "Malam pertunjukan musik akustik dan kolaborasi etnik Minangkabau persembahan UKM Kesenian UNP untuk menyambut awal semester baru sekaligus berbagi lewat konser amal.",
      descriptionBlocks: [
        {
          id: "blk-04-1",
          type: "heading2",
          content: "Harmoni Musik Tradisi dan Akustik Modern",
        },
        {
          id: "blk-04-2",
          type: "paragraph",
          content:
            "Nikmati perpaduan aransemen saluang, talempong, dan instrumen akustik modern dari musisi mahasiswa terbaik UNP. Sebanyak 40% dari hasil penjualan tiket akan didonasikan dalam bentuk perlengkapan belajar bagi rumah baca di kawasan pesisir Kota Padang.",
        },
      ],
    },
  },

  // â”€â”€ 5. OLAHRAGA (OFFLINE, MULTI-DAY, BERBAYAR) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 10,
    data: {
      id: "evt-unp-2027-05",
      eventType: "event",
      title: "Pekan Olahraga Mahasiswa UNP: Turnamen Futsal Antar Fakultas",
      category: "Olahraga",
      eventMode: "offline",
      date: "2027-01-20",
      durationDays: 3,
      time: "08:00 - 17:30 WIB",
      timeZone: "Asia/Jakarta",
      location: "GOR Fakultas Ilmu Keolahragaan (FIK) UNP, Air Tawar, Padang",
      latitude: -0.8986,
      longitude: 100.3484,
      image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1000&q=80",
      quota: 32,
      registeredCount: 26,
      status: "active",
      isPopular: true,
      organizer: "BEM Fakultas Ilmu Keolahragaan UNP",
      organizerType: "Organisasi mahasiswa",
      institution: "Universitas Negeri Padang",
      organizerContact: "pom.fikunp@gmail.com / 0812-6790-5531",
      contactPic: "Rizky Saputra (Koordinator Pertandingan) â€” 0812-6790-5531",
      registrationDeadline: "2027-01-14",
      registrationUrl: "https://s.id/pom-futsal-unp-2027",
      purpose: "Mempererat solidaritas antar fakultas sekaligus menjaring atlet futsal potensial untuk tim inti Universitas Negeri Padang di ajang POMNAS.",
      targetParticipants: "Mahasiswa fakultas tertentu",
      speakers: "Wasit Resmi Asosiasi Futsal Provinsi Sumatera Barat",
      requirements: [
        "Satu pendaftaran mewakili 1 tim (maksimal 12 pemain dan 2 ofisial)",
        "Seluruh pemain wajib mahasiswa aktif UNP dibuktikan dengan KTM dan KRS semester berjalan",
        "Wajib mengikuti Technical Meeting pada 17 Januari 2027 di Aula FIK UNP",
      ],
      facilities: [
        "Lapangan Standar Nasional & Papan Skor Digital",
        "Piala Bergilir Rektor UNP & Medali Juara 1-3",
        "Uang Pembinaan Total Rp 10.000.000",
        "Tim Medis & Fisioterapis Siaga di Lapangan",
        "Air Mineral Tim Selama Pertandingan",
      ],
      description:
        "Kompetisi futsal bergengsi antar fakultas se-Universitas Negeri Padang dengan sistem gugur dan fase grup yang dipimpin perangkat pertandingan resmi AFP Sumbar.",
      descriptionBlocks: [
        {
          id: "blk-05-1",
          type: "heading2",
          content: "Ajang Sportivitas Terbesar di Awal Tahun",
        },
        {
          id: "blk-05-2",
          type: "paragraph",
          content:
            "Turnamen Futsal Antar Fakultas UNP 2027 mempertemukan 32 tim terbaik dari seluruh fakultas dan departemen. Selain memperebutkan Piala Bergilir Rektor, pemain terbaik dan pencetak gol terbanyak akan mendapatkan penghargaan individu serta rekomendasi seleksi tim POMNAS.",
        },
      ],
    },
  },

  // â”€â”€ 6. TECHNOPRENEURSHIP (OFFLINE, GRATIS) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 12,
    data: {
      id: "evt-unp-2027-06",
      eventType: "event",
      title: "Startup Pitching Day & Business Model Canvas Bootcamp",
      category: "Technopreneurship",
      eventMode: "offline",
      date: "2027-01-12",
      durationDays: 1,
      time: "09:00 - 15:30 WIB",
      timeZone: "Asia/Jakarta",
      location: "Aula Fakultas Ekonomi dan Bisnis (FEB) UNP, Air Tawar, Padang",
      latitude: -0.8962,
      longitude: 100.3517,
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80",
      quota: 150,
      registeredCount: 98,
      status: "active",
      isPopular: false,
      organizer: "UPT Pengembangan Karir dan Kewirausahaan (UPT PKK) UNP",
      organizerType: "Unit kampus",
      institution: "Universitas Negeri Padang",
      organizerContact: "uptpkk@unp.ac.id / 0811-6620-914",
      contactPic: "Ibu Dewi Anggraini, S.E., M.M. â€” 0811-6620-914",
      registrationDeadline: "2027-01-09",
      registrationUrl: "https://pkk.unp.ac.id/startup-bootcamp-2027",
      purpose: "Mempersiapkan tim wirausaha mahasiswa UNP agar siap lolos hibah Program Pembinaan Mahasiswa Wirausaha (P2MW) 2027 dan menarik minat investor awal.",
      targetParticipants: "Mahasiswa umum",
      speakers: "Arif Budiman (Founder Ranah Digital Ventures), Dr. Yunita Sari, M.B.A. (Inkubator Bisnis UNP)",
      requirements: [
        "Terbuka untuk mahasiswa UNP yang sudah memiliki ide bisnis atau rintisan usaha aktif",
        "Peserta yang ingin ikut sesi pitching menyiapkan pitch deck maksimal 8 slide",
      ],
      facilities: [
        "Template Business Model Canvas & Financial Projection",
        "Sesi Feedback 1-on-1 bersama Mentor Bisnis",
        "E-Sertifikat Resmi UPT PKK UNP",
        "Snack & Makan Siang",
      ],
      description:
        "Bootcamp kewirausahaan berbasis teknologi yang memandu mahasiswa menyusun model bisnis tervalidasi, strategi go-to-market, dan latihan pitching di hadapan mentor inkubator bisnis.",
      descriptionBlocks: [
        {
          id: "blk-06-1",
          type: "heading2",
          content: "Dari Ide Kampus Menjadi Usaha Berkelanjutan",
        },
        {
          id: "blk-06-2",
          type: "paragraph",
          content:
            "Banyak ide bisnis mahasiswa berhenti di tahap konsep karena belum teruji di pasar. Bootcamp ini membantu peserta membedah segmen pelanggan, validasi harga, dan menyiapkan proposal pendanaan P2MW 2027 secara terstruktur.",
        },
      ],
    },
  },

  // â”€â”€ 7. BEASISWA (ONLINE, GRATIS, HAMPIR PENUH) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 15,
    data: {
      id: "evt-unp-2027-07",
      eventType: "event",
      title: "Klinik Penulisan Esai & Strategi Lolos Wawancara Beasiswa LPDP 2027",
      category: "Beasiswa",
      eventMode: "online",
      date: "2027-01-07",
      durationDays: 1,
      time: "19:00 - 21:30 WIB",
      timeZone: "Asia/Jakarta",
      location: "Zoom Meeting & YouTube Live",
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=80",
      quota: 500,
      registeredCount: 412,
      status: "active",
      isPopular: true,
      organizer: "Mata Garuda Sumatera Barat x Pusat Karier UNP",
      organizerType: "Komunitas",
      institution: "Mata Garuda Sumatera Barat",
      organizerContact: "matagaruda.sumbar@gmail.com / 0812-7789-1023",
      contactPic: "Rahmat Hidayat (Awardee LPDP University of Melbourne) â€” 0812-7789-1023",
      registrationDeadline: "2027-01-05",
      registrationUrl: "https://s.id/klinik-lpdp-sumbar-2027",
      purpose: "Meningkatkan kesiapan mahasiswa tingkat akhir dan alumni perguruan tinggi Sumatera Barat dalam menembus seleksi administrasi, skolastik, dan wawancara Beasiswa LPDP 2027.",
      targetParticipants: "Mahasiswa umum",
      speakers: "Rahmat Hidayat, M.Ed. (University of Melbourne), dr. Indah Lestari, M.P.H. (UCL London), Fadli Akbar, M.Sc. (TU Delft)",
      requirements: [
        "Mahasiswa semester 6 ke atas atau lulusan baru yang berencana mendaftar studi S2/S3",
        "Menyiapkan draf awal esai kontribusi untuk sesi bedah esai interaktif",
      ],
      facilities: [
        "E-Book Panduan Esai & Daftar Pertanyaan Wawancara LPDP",
        "Rekaman Sesi Webinar",
        "E-Sertifikat Peserta",
        "Kuota Proofreading Esai Gratis bagi 15 Peserta Terpilih",
      ],
      description:
        "Webinar interaktif dan bedah esai langsung bersama para penerima Beasiswa LPDP asal Sumatera Barat yang menempuh studi di kampus terbaik dunia.",
      descriptionBlocks: [
        {
          id: "blk-07-1",
          type: "heading2",
          content: "Bedah Tuntas Tahapan Seleksi LPDP 2027",
        },
        {
          id: "blk-07-2",
          type: "paragraph",
          content:
            "Persaingan Beasiswa LPDP semakin ketat setiap tahunnya. Pada klinik ini, narasumber akan membedah kesalahan umum pada esai kontribusi, cara menyusun rencana studi yang selaras dengan kebutuhan daerah, serta simulasi menjawab pertanyaan kritis panelis wawancara.",
        },
      ],
    },
  },

  // â”€â”€ 8. WORKSHOP (ONLINE, MULTI-DAY, BERBAYAR) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 18,
    data: {
      id: "evt-unp-2027-08",
      eventType: "event",
      title: "Pelatihan UI/UX Design dengan Figma untuk Pemula hingga Portofolio",
      category: "Workshop",
      eventMode: "online",
      date: "2027-01-10",
      durationDays: 2,
      time: "13:00 - 16:30 WIB",
      timeZone: "Asia/Jakarta",
      location: "Google Meet & Figma Community Workspace",
      image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1000&q=80",
      quota: 100,
      registeredCount: 62,
      status: "active",
      isPopular: false,
      organizer: "Google Developer Group on Campus UNP",
      organizerType: "Komunitas",
      institution: "GDGoC Universitas Negeri Padang",
      organizerContact: "gdgoc.unp@gmail.com / 0823-8511-9042",
      contactPic: "Putri Maharani (UI/UX Lead GDGoC UNP) â€” 0823-8511-9042",
      registrationDeadline: "2027-01-08",
      registrationUrl: "https://s.id/gdgoc-unp-figma-2027",
      purpose: "Membantu mahasiswa menguasai prinsip desain antarmuka, user research sederhana, dan pembuatan interactive prototype di Figma untuk kebutuhan lomba dan magang.",
      targetParticipants: "Pelajar dan mahasiswa",
      speakers: "Kevin Wijaya (Product Designer di Traveloka), Putri Maharani (UI/UX Lead GDGoC UNP)",
      requirements: [
        "Memiliki akun Figma gratis dan koneksi internet yang stabil",
        "Tidak diwajibkan memiliki latar belakang desain grafis sebelumnya",
      ],
      facilities: [
        "File Design System & UI Kit Praktik",
        "E-Sertifikat Pelatihan 2 Hari",
        "Sesi Kritik Portofolio di Hari Kedua",
        "Akses Rekaman Kelas",
      ],
      description:
        "Kelas praktik dua hari mempelajari alur kerja Product Designer mulai dari wireframing, auto-layout, komponen desain sistem, hingga prototyping interaktif di Figma.",
      descriptionBlocks: [
        {
          id: "blk-08-1",
          type: "heading2",
          content: "Rancang Studi Kasus Portofolio dalam 2 Hari",
        },
        {
          id: "blk-08-2",
          type: "paragraph",
          content:
            "Hari pertama berfokus pada riset pengguna cepat, penyusunan user flow, dan wireframe low-fidelity. Hari kedua dilanjutkan dengan penerapan warna, tipografi, auto-layout, komponen reusable, serta pengujian prototipe interaktif yang siap dipublikasikan di Behance maupun Dribbble.",
        },
      ],
    },
  },

  // â”€â”€ 9. LOMBA (HYBRID, BERBAYAR) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 22,
    data: {
      id: "evt-unp-2027-09",
      eventType: "event",
      title: "Lomba Karya Tulis Ilmiah Nasional (LKTIN) Inovasi Energi Terbarukan",
      category: "Lomba",
      eventMode: "hybrid",
      date: "2027-01-23",
      durationDays: 1,
      time: "08:30 - 16:00 WIB",
      timeZone: "Asia/Jakarta",
      location: "Aula FMIPA Universitas Negeri Padang & Zoom Meeting",
      latitude: -0.8978,
      longitude: 100.3522,
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1000&q=80",
      quota: 80,
      registeredCount: 48,
      status: "active",
      isPopular: false,
      organizer: "Himpunan Mahasiswa Fisika FMIPA UNP",
      organizerType: "Organisasi mahasiswa",
      institution: "Universitas Negeri Padang",
      organizerContact: "lktin.fisikaunp@gmail.com / 0853-7402-1188",
      contactPic: "Zaki Mubarok (Koordinator Lomba) â€” 0853-7402-1188",
      registrationDeadline: "2027-01-17",
      registrationUrl: "https://s.id/lktin-energi-fmipa-unp",
      purpose: "Mewadahi gagasan ilmiah mahasiswa se-Indonesia terkait transisi energi bersih, mikrohidro, panel surya, dan pemanfaatan biomassa berbasis kearifan lokal.",
      targetParticipants: "Mahasiswa umum",
      speakers: "Dewan Juri Akademisi FMIPA UNP & Peneliti BRIN Bidang Energi",
      requirements: [
        "Tim beranggotakan 2-3 mahasiswa aktif dari perguruan tinggi yang sama",
        "Mengunggah naskah full paper sesuai format buku panduan sebelum deadline",
        "Melampirkan lembar orisinalitas karya bertanda tangan ketua tim",
      ],
      facilities: [
        "Total Hadiah Rp 12.000.000 + Piala + Sertifikat Juara",
        "E-Prosiding Ber-ISBN bagi 15 Naskah Terbaik",
        "E-Sertifikat Nasional untuk Seluruh Pengirim Karya",
      ],
      description:
        "Kompetisi karya tulis ilmiah tingkat nasional bertema transisi energi bersih dan teknologi ramah lingkungan yang diselenggarakan oleh Himpunan Mahasiswa Fisika FMIPA UNP.",
      descriptionBlocks: [
        {
          id: "blk-09-1",
          type: "heading2",
          content: "Subtema Karya Tulis Ilmiah",
        },
        {
          id: "blk-09-2",
          type: "paragraph",
          content:
            "Peserta dapat memilih salah satu subtema: (1) Energi Surya & Mikrohidro Pedesaan, (2) Pengolahan Limbah Pertanian Menjadi Bioenergi, (3) Efisiensi Energi Bangunan Hijau, dan (4) Kebijakan & Edukasi Transisi Energi di Masyarakat.",
        },
      ],
    },
  },

  // â”€â”€ 10. SEMINAR (OFFLINE, GRATIS, PERUSAHAAN) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 26,
    data: {
      id: "evt-unp-2027-10",
      eventType: "event",
      title: "Seminar Karir & Persiapan Kerja di Industri Digital bersama Telkom Indonesia",
      category: "Seminar",
      eventMode: "offline",
      date: "2027-01-15",
      durationDays: 1,
      time: "09:00 - 13:00 WIB",
      timeZone: "Asia/Jakarta",
      location: "UNP Hotel & Convention Center, Jl. Prof. Dr. Hamka, Air Tawar, Padang",
      latitude: -0.897,
      longitude: 100.3508,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80",
      quota: 250,
      registeredCount: 142,
      status: "active",
      isPopular: false,
      organizer: "Telkom Regional I Sumatera x UPT PKK UNP",
      organizerType: "Perusahaan",
      institution: "PT Telkom Indonesia (Persero) Tbk",
      organizerContact: "campus.hiring@telkom.co.id / 0811-6601-772",
      contactPic: "Andrianto Wijaya (Campus Hiring Partner) â€” 0811-6601-772",
      registrationDeadline: "2027-01-12",
      registrationUrl: "https://s.id/telkom-goes-to-unp-2027",
      purpose: "Memperkenalkan jalur rekrutmen BUMN, program magang Digistar, serta sesi review CV ATS-friendly bagi mahasiswa tingkat akhir dan fresh graduate.",
      targetParticipants: "Mahasiswa umum",
      speakers: "M. Iqbal Pratama (VP Human Capital Telkom Regional I), Citra Dewi (Talent Acquisition Lead)",
      requirements: [
        "Mahasiswa semester 5 ke atas atau lulusan baru maksimal 2 tahun",
        "Membawa CV terbaru (format PDF di ponsel atau cetak) untuk sesi CV clinic",
      ],
      facilities: [
        "Sesi CV Review & Simulasi Interview HR",
        "E-Sertifikat Resmi Telkom Indonesia & UNP",
        "Fast-Track Informasi Rekrutmen Magang Digistar",
        "Merchandise & Snack Box",
      ],
      description:
        "Program Campus Hiring & Career Talk langsung bersama tim Human Capital PT Telkom Indonesia yang membahas kompetensi digital yang dicari BUMN serta sesi klinik CV.",
      descriptionBlocks: [
        {
          id: "blk-10-1",
          type: "heading2",
          content: "Jembatan Menuju Karier di Ekosistem Digital BUMN",
        },
        {
          id: "blk-10-2",
          type: "paragraph",
          content:
            "Peserta akan mendapatkan gambaran nyata mengenai kultur kerja, peran non-IT dan IT di TelkomGroup, strategi lolos tes kemampuan dasar dan wawancara kompetensi, serta peluang mengikuti program magang bersertifikat di semester mendatang.",
        },
      ],
    },
  },

  // â”€â”€ 11. OLAHRAGA (OFFLINE, MULTI-DAY, BERBAYAR) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 30,
    data: {
      id: "evt-unp-2027-11",
      eventType: "event",
      title: "UNP Badminton Open Championship 2027",
      category: "Olahraga",
      eventMode: "offline",
      date: "2027-01-24",
      durationDays: 2,
      time: "08:00 - 17:00 WIB",
      timeZone: "Asia/Jakarta",
      location: "Hall Bulutangkis FIK UNP, Jl. Prof. Dr. Hamka, Air Tawar, Padang",
      latitude: -0.8984,
      longitude: 100.3489,
      image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1000&q=80",
      quota: 64,
      registeredCount: 28,
      status: "active",
      isPopular: false,
      organizer: "UKM Bulutangkis Universitas Negeri Padang",
      organizerType: "Organisasi mahasiswa",
      institution: "Universitas Negeri Padang",
      organizerContact: "ukmbulutangkis.unp@gmail.com / 0821-7200-9914",
      contactPic: "Bagas Setiawan (Ketua UKM Bulutangkis) â€” 0821-7200-9914",
      registrationDeadline: "2027-01-19",
      registrationUrl: "https://s.id/unp-badminton-open-2027",
      purpose: "Menyalurkan bakat olahraga bulutangkis mahasiswa se-Sumatera Barat dalam kejuaraan terbuka nomor tunggal putra, tunggal putri, dan ganda campuran.",
      targetParticipants: "Pelajar dan mahasiswa",
      speakers: "Wasit PBSI Kota Padang",
      requirements: [
        "Terbuka untuk mahasiswa aktif perguruan tinggi se-Sumatera Barat",
        "Membawa raket dan sepatu olahraga non-marking",
        "Melampirkan bukti KTM saat verifikasi peserta",
      ],
      facilities: [
        "Shuttlecock Standar Turnamen Disediakan Panitia",
        "Medali, Sertifikat Prestasi & Uang Pembinaan",
        "Tim P3K & Fisioterapi di Lokasi",
      ],
      description:
        "Kejuaraan bulutangkis mahasiswa se-Sumatera Barat memperebutkan piala dan total hadiah pembinaan untuk nomor Tunggal Putra, Tunggal Putri, dan Ganda Campuran.",
      descriptionBlocks: [
        {
          id: "blk-11-1",
          type: "heading2",
          content: "Nomor Pertandingan & Sistem Kejuaraan",
        },
        {
          id: "blk-11-2",
          type: "paragraph",
          content:
            "Pertandingan menggunakan sistem gugur dengan skor reli 21 poin (best of three) sesuai regulasi BWF/PBSI. Pengundian bagan pertandingan dilaksanakan secara transparan saat technical meeting dua hari sebelum hari pertandingan.",
        },
      ],
    },
  },

  // â”€â”€ 12. TECHNOPRENEURSHIP (OFFLINE, BERBAYAR RINGAN) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 34,
    data: {
      id: "evt-unp-2027-12",
      eventType: "event",
      title: "Workshop Digital Marketing & Konten Kreator untuk UMKM Mahasiswa",
      category: "Technopreneurship",
      eventMode: "offline",
      date: "2027-01-21",
      durationDays: 1,
      time: "13:00 - 17:00 WIB",
      timeZone: "Asia/Jakarta",
      location: "Ruang Seminar Perpustakaan Pusat UNP Lt. 3, Air Tawar, Padang",
      latitude: -0.8973,
      longitude: 100.3512,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
      quota: 90,
      registeredCount: 39,
      status: "active",
      isPopular: false,
      organizer: "HIPMI Perguruan Tinggi UNP",
      organizerType: "Organisasi mahasiswa",
      institution: "HIPMI PT Universitas Negeri Padang",
      organizerContact: "hipmipt.unp@gmail.com / 0852-7455-6102",
      contactPic: "Nadia Khairunnisa (Kabid Ekonomi Kreatif) â€” 0852-7455-6102",
      registrationDeadline: "2027-01-18",
      registrationUrl: "https://s.id/hipmi-unp-digimar-2027",
      purpose: "Membantu mahasiswa pelaku usaha meningkatkan penjualan melalui strategi konten video pendek, copywriting persuasif, dan optimasi iklan media sosial berbiaya hemat.",
      targetParticipants: "Mahasiswa umum",
      speakers: "Fajar Nugraha (Digital Strategist & Founder Kedai Lokal Padang), Sherly Amelia (Content Creator 250K+ Followers)",
      requirements: [
        "Membawa smartphone dengan aplikasi editing video (CapCut/Canva) terpasang",
        "Disarankan membawa contoh produk usaha jika sudah memiliki UMKM",
      ],
      facilities: [
        "Template Content Calendar 30 Hari",
        "Praktik Langsung Pengambilan Video Produk",
        "E-Sertifikat & Snack",
        "Jaringan Komunitas Wirausaha Muda Padang",
      ],
      description:
        "Pelatihan praktis strategi pemasaran digital, storytelling konten video pendek, dan pengelolaan toko online bagi mahasiswa yang sedang merintis usaha.",
      descriptionBlocks: [
        {
          id: "blk-12-1",
          type: "heading2",
          content: "Ubah Konten Sederhana Menjadi Penjualan Nyata",
        },
        {
          id: "blk-12-2",
          type: "paragraph",
          content:
            "Peserta akan mempraktikkan langsung formula hook 3 detik untuk TikTok dan Instagram Reels, teknik pencahayaan produk hanya dengan smartphone, serta cara membaca metrik iklan agar anggaran promosi mahasiswa lebih efisien.",
        },
      ],
    },
  },

  // â”€â”€ 13. WORKSHOP (SEDANG BERLANGSUNG HARI INI! 28â€“30 DES 2026) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 40,
    data: {
      id: "evt-unp-2027-13",
      eventType: "event",
      title: "Pameran Akhir Tahun & Workshop Fotografi Dokumenter Kampus",
      category: "Workshop",
      eventMode: "offline",
      date: "2026-12-28",
      durationDays: 3,
      time: "09:00 - 17:00 WIB",
      timeZone: "Asia/Jakarta",
      location: "Galeri Seni Fakultas Bahasa dan Seni (FBS) UNP, Air Tawar, Padang",
      latitude: -0.8957,
      longitude: 100.3493,
      image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1000&q=80",
      quota: 120,
      registeredCount: 108,
      status: "active",
      isPopular: true,
      organizer: "UKM Fotografi & Sinematografi UNP",
      organizerType: "Organisasi mahasiswa",
      institution: "Universitas Negeri Padang",
      organizerContact: "ukmfoto.unp@gmail.com / 0813-6388-7410",
      contactPic: "Ilham Maulana (Kurator Pameran) â€” 0813-6388-7410",
      registrationDeadline: "2026-12-27",
      registrationUrl: "https://s.id/pameran-foto-unp-2026",
      purpose: "Menampilkan 80 karya foto dokumenter kehidupan masyarakat Sumatera Barat sekaligus membuka kelas bedah kurasi foto bersama jurnalis foto profesional.",
      targetParticipants: "Mahasiswa umum",
      speakers: "Dedi Kurniawan (Pewarta Foto Antara Sumbar), Ilham Maulana (Kurator UKM Fotografi UNP)",
      requirements: [
        "Terbuka untuk pengunjung umum dan mahasiswa selama jam buka galeri",
        "Peserta sesi workshop membawa kamera DSLR/Mirrorless atau kamera ponsel",
      ],
      facilities: [
        "Akses Galeri 80 Karya Foto Terkurasi",
        "Katalog Pameran Digital",
        "Sesi Bedah Karya & Diskusi Visual",
        "E-Sertifikat Pengunjung Workshop",
      ],
      description:
        "Pameran fotografi dokumenter selama tiga hari yang menampilkan potret budaya, ruang kota Padang, dan dinamika kampus, dilengkapi sesi workshop kurasi visual.",
      descriptionBlocks: [
        {
          id: "blk-13-1",
          type: "heading2",
          content: "Merangkai Cerita Melalui Lensa Dokumenter",
        },
        {
          id: "blk-13-2",
          type: "paragraph",
          content:
            "Pameran akhir tahun ini mengangkat tema 'Jejak Langkah di Ranah Minang'. Setiap hari pukul 14:00 WIB diadakan sesi artist talk dan bedah komposisi foto bersama fotografer anggota UKM serta tamu pewarta foto nasional.",
        },
      ],
    },
  },

  // â”€â”€ 14. KONSER & MUSIK (SEDANG BERLANGSUNG HARI INI! 29â€“30 DES 2026) â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 44,
    data: {
      id: "evt-unp-2027-14",
      eventType: "event",
      title: "Festival Musik Indie & Bazar Kreatif Akhir Tahun UNP",
      category: "Konser & Musik",
      eventMode: "offline",
      date: "2026-12-29",
      durationDays: 2,
      time: "15:00 - 22:00 WIB",
      timeZone: "Asia/Jakarta",
      location: "Lapangan Utama Halaman Rektorat UNP, Air Tawar, Padang",
      latitude: -0.8976,
      longitude: 100.3501,
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=80",
      quota: 500,
      registeredCount: 380,
      status: "active",
      isPopular: true,
      organizer: "BEM KM Universitas Negeri Padang",
      organizerType: "Organisasi mahasiswa",
      institution: "Universitas Negeri Padang",
      organizerContact: "bemkm@unp.ac.id / 0821-7099-3315",
      contactPic: "Farhan Al-Rasyid (Menteri Ekonomi Kreatif BEM KM) â€” 0821-7099-3315",
      registrationDeadline: "2026-12-28",
      registrationUrl: "https://s.id/fest-indie-unp-2026",
      purpose: "Menjadi ruang ekspresi band indie mahasiswa serta ajang promosi 40 tenant kuliner dan kriya kreatif mahasiswa UNP di penghujung tahun.",
      targetParticipants: "Mahasiswa umum",
      speakers: "Penampil: Ruang Teduh, Kopi Pagi Collective, Band Mahasiswa Lintas Fakultas UNP",
      requirements: [
        "Gratis dan terbuka bagi sivitas akademika UNP serta masyarakat umum",
        "Menjaga kebersihan area bazar dan mematuhi arahan keamanan kampus",
      ],
      facilities: [
        "40+ Tenant Kuliner & Produk Kreatif Mahasiswa",
        "Panggung Musik Outdoor & Area Santai",
        "Photobooth Gratis & Games Interaktif",
      ],
      description:
        "Festival musik indie dua hari yang diramaikan lebih dari 40 tenant bazar kreatif UMKM mahasiswa UNP di halaman utama Rektorat.",
      descriptionBlocks: [
        {
          id: "blk-14-1",
          type: "heading2",
          content: "Musik, Kuliner, dan Karya Mahasiswa dalam Satu Ruang",
        },
        {
          id: "blk-14-2",
          type: "paragraph",
          content:
            "Rayakan penutup tahun bersama komunitas kreatif kampus! Mulai pukul 15:00 WIB pengunjung dapat menjelajahi tenant kuliner lokal, thrifting terkurasi, merchandise ilustrator mahasiswa, lalu menikmati penampilan panggung musik indie hingga malam.",
        },
      ],
    },
  },

  // â”€â”€ 15. SEMINAR (ONLINE, GRATIS, DEADLINE TERDEKAT) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 48,
    data: {
      id: "evt-unp-2027-15",
      eventType: "event",
      title: "Talkshow Kesehatan Mental & Manajemen Stres Menghadapi UAS",
      category: "Seminar",
      eventMode: "online",
      date: "2027-01-04",
      durationDays: 1,
      time: "19:30 - 21:30 WIB",
      timeZone: "Asia/Jakarta",
      location: "Zoom Meeting",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1000&q=80",
      quota: 300,
      registeredCount: 115,
      status: "active",
      isPopular: false,
      organizer: "Himpunan Mahasiswa Psikologi FIP UNP",
      organizerType: "Organisasi mahasiswa",
      institution: "Universitas Negeri Padang",
      organizerContact: "himapsi.fipunp@gmail.com / 0822-8410-5590",
      contactPic: "Tasya Salsabila (Divisi Pengabdian Masyarakat) â€” 0822-8410-5590",
      registrationDeadline: "2027-01-02",
      registrationUrl: "https://s.id/talkshow-mentalhealth-unp",
      purpose: "Memberikan teknik praktis menjaga kesehatan mental, mengatasi burnout akademik, dan mengatur waktu belajar efektif menjelang Ujian Akhir Semester.",
      targetParticipants: "Mahasiswa umum",
      speakers: "Dr. Rahma Fitri, M.Psi., Psikolog (Dosen Psikologi FIP UNP), Annisa Nurul, M.Psi. (Psikolog Klinis)",
      requirements: [
        "Terbuka untuk seluruh mahasiswa dari berbagai jurusan dan angkatan",
        "Mengisi formulir pendaftaran untuk mendapatkan tautan Zoom",
      ],
      facilities: [
        "Lembar Kerja Self-Care & Manajemen Waktu Belajar",
        "Sesi Tanya Jawab Anonim bersama Psikolog",
        "E-Sertifikat Peserta",
      ],
      description:
        "Ruang diskusi hangat dan edukatif bersama psikolog klinis mengenai cara mengenali tanda kelelahan akademik, mengelola kecemasan ujian, dan menjaga keseimbangan hidup mahasiswa.",
      descriptionBlocks: [
        {
          id: "blk-15-1",
          type: "heading2",
          content: "Tetap Tenang dan Produktif di Pekan Ujian",
        },
        {
          id: "blk-15-2",
          type: "paragraph",
          content:
            "Tekanan tugas akhir semester dan jadwal ujian yang padat sering memicu kecemasan serta gangguan tidur. Talkshow ini membahas teknik relaksasi singkat, metode belajar terstruktur, serta layanan konseling mahasiswa yang tersedia di lingkungan kampus UNP.",
        },
      ],
    },
  },

  // â”€â”€ 16. INFORMASI: BEASISWA BANK INDONESIA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 3,
    data: {
      id: "evt-unp-2027-16",
      eventType: "information",
      title: "Informasi Pendaftaran Beasiswa Bank Indonesia Wilayah Sumatera Barat 2027",
      category: "Beasiswa",
      date: "2026-12-28",
      location: "Informasi umum",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1000&q=80",
      quota: 0,
      registeredCount: 0,
      status: "active",
      organizer: "Direktorat Kemahasiswaan dan Alumni UNP",
      organizerType: "Unit kampus",
      institution: "Universitas Negeri Padang",
      organizerContact: "kemahasiswaan@unp.ac.id / (0751) 7058692",
      description:
        "Pemberitahuan resmi pembukaan seleksi Beasiswa Bank Indonesia (GenBI) Tahun 2027 bagi mahasiswa S1/D4 Universitas Negeri Padang berprestasi dengan bantuan biaya pendidikan Rp 1.000.000 per bulan.",
      descriptionBlocks: [
        {
          id: "blk-16-1",
          type: "heading2",
          content: "Ringkasan Program Beasiswa Bank Indonesia",
        },
        {
          id: "blk-16-2",
          type: "paragraph",
          content:
            "Bank Indonesia Kantor Perwakilan Sumatera Barat kembali membuka kesempatan Beasiswa Bank Indonesia bagi mahasiswa aktif Universitas Negeri Padang jenjang S1 dan D4. Penerima beasiswa akan mendapatkan bantuan biaya pendidikan serta bergabung dalam komunitas Generasi Baru Indonesia (GenBI) Sumatera Barat.",
        },
        {
          id: "blk-16-3",
          type: "heading3",
          content: "Persyaratan Umum & Berkas",
        },
        {
          id: "blk-16-4",
          type: "paragraph",
          content:
            "Mahasiswa aktif minimal telah menempuh 40 SKS (semester 3), memiliki IPK minimal 3,00 (skala 4,00), berusia maksimal 23 tahun saat menerima beasiswa, tidak sedang menerima beasiswa lain, serta aktif berorganisasi di lingkungan kampus atau masyarakat. Berkas diserahkan melalui portal kemahasiswaan UNP paling lambat 25 Januari 2027.",
        },
      ],
    },
  },

  // â”€â”€ 17. INFORMASI: PANDUAN PKM 2027 â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 9,
    data: {
      id: "evt-unp-2027-17",
      eventType: "information",
      title: "Panduan & Linimasa Pengajuan Proposal PKM Pendanaan 2027",
      category: "Lomba",
      date: "2026-12-27",
      location: "Informasi umum",
      image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=1000&q=80",
      quota: 0,
      registeredCount: 0,
      status: "active",
      organizer: "PKM Center Universitas Negeri Padang",
      organizerType: "Unit kampus",
      institution: "Universitas Negeri Padang",
      organizerContact: "pkmcenter@unp.ac.id / 0812-6640-8821",
      description:
        "Informasi lengkap jadwal seleksi internal universitas, pembagian skema PKM 8 bidang, dan tata cara pendaftaran akun tim pengusul Program Kreativitas Mahasiswa (PKM) Tahun 2027 menuju PIMNAS.",
      descriptionBlocks: [
        {
          id: "blk-17-1",
          type: "heading2",
          content: "Seleksi Internal PKM UNP 2027 Resmi Dibuka",
        },
        {
          id: "blk-17-2",
          type: "paragraph",
          content:
            "PKM Center UNP mengundang seluruh tim mahasiswa dari berbagai fakultas untuk mengajukan proposal Program Kreativitas Mahasiswa pada skema PKM-RE, PKM-RSH, PKM-K, PKM-PM, PKM-PI, PKM-KC, PKM-KI, dan PKM-VGK. Setiap tim wajib didampingi satu dosen pendamping ber-NIDN.",
        },
        {
          id: "blk-17-3",
          type: "heading3",
          content: "Linimasa Penting",
        },
        {
          id: "blk-17-4",
          type: "paragraph",
          content:
            "Pendaftaran judul dan anggota tim dibuka 2â€“15 Januari 2027, unggah draf proposal seleksi internal paling lambat 28 Januari 2027, dan sesi review oleh tim reviewer nasional UNP dilaksanakan pada awal Februari 2027 sebelum unggah serentak ke Simbelmawa.",
        },
      ],
    },
  },

  // â”€â”€ 18. INFORMASI: MAGANG BERDAMPAK & MSIB â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 14,
    data: {
      id: "evt-unp-2027-18",
      eventType: "information",
      title: "Pengumuman Program Magang Berdampak & MSIB Batch 2027",
      category: "Technopreneurship",
      date: "2026-12-26",
      location: "Informasi umum",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
      quota: 0,
      registeredCount: 0,
      status: "active",
      organizer: "UPT Pengembangan Karir dan Kewirausahaan UNP",
      organizerType: "Unit kampus",
      institution: "Universitas Negeri Padang",
      organizerContact: "mbkm.unp@unp.ac.id / (0751) 7051260",
      description:
        "Informasi prosedur pengajuan Surat Rekomendasi (SR) dan SPTJM untuk mahasiswa UNP yang akan mendaftar program Magang dan Studi Independen Bersertifikat (MSIB) Semester Genap 2027.",
      descriptionBlocks: [
        {
          id: "blk-18-1",
          type: "heading2",
          content: "Prosedur Pengurusan Berkas Rekomendasi Kampus",
        },
        {
          id: "blk-18-2",
          type: "paragraph",
          content:
            "Mahasiswa semester 5 dan 7 yang berencana mengikuti Program Magang Berdampak / MSIB 2027 wajib mengurus persetujuan konversi SKS bersama Ketua Program Studi sebelum mengajukan penerbitan SPTJM melalui portal MBKM UNP.",
        },
        {
          id: "blk-18-3",
          type: "heading3",
          content: "Dokumen yang Perlu Disiapkan",
        },
        {
          id: "blk-18-4",
          type: "paragraph",
          content:
            "Siapkan transkrip nilai sementara terbaru, CV profesional format PDF, surat pernyataan kesanggupan mengikuti program penuh waktu, serta lembar konsultasi konversi mata kuliah hingga 20 SKS yang telah disetujui dosen pembimbing akademik.",
        },
      ],
    },
  },

  // â”€â”€ 19. INFORMASI: BEASISWA UNGGULAN â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 20,
    data: {
      id: "evt-unp-2027-19",
      eventType: "information",
      title: "Informasi Beasiswa Unggulan Kemendikbudristek untuk Mahasiswa Berprestasi",
      category: "Beasiswa",
      date: "2026-12-25",
      location: "Informasi umum",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80",
      quota: 0,
      registeredCount: 0,
      status: "active",
      organizer: "Direktorat Kemahasiswaan dan Alumni UNP",
      organizerType: "Unit kampus",
      institution: "Universitas Negeri Padang",
      organizerContact: "beasiswa@unp.ac.id / (0751) 7058692",
      description:
        "Panduan awal persiapan dokumen sertifikat prestasi, UKBI, dan esai untuk seleksi Beasiswa Unggulan Masyarakat Berprestasi Tahun 2027 bagi mahasiswa baru maupun ongoing semester 3.",
      descriptionBlocks: [
        {
          id: "blk-19-1",
          type: "heading2",
          content: "Cakupan Pembiayaan Beasiswa Unggulan",
        },
        {
          id: "blk-19-2",
          type: "paragraph",
          content:
            "Beasiswa Unggulan mencakup pembiayaan UKT penuh, biaya hidup bulanan, dan tunjangan buku bagi putra-putri terbaik bangsa yang memiliki rekam jejak prestasi akademik maupun non-akademik tingkat provinsi, nasional, atau internasional.",
        },
        {
          id: "blk-19-3",
          type: "heading3",
          content: "Persiapan Sejak Dini",
        },
        {
          id: "blk-19-4",
          type: "paragraph",
          content:
            "Calon pendaftar diimbau mulai menyiapkan sertifikat Uji Kemahiran Berbahasa Indonesia (UKBI) Adaptif dengan predikat minimal Madya, surat rekomendasi dari dosen atau tokoh masyarakat, serta esai kontribusi sepanjang 1.000â€“1.500 kata.",
        },
      ],
    },
  },

  // â”€â”€ 20. INFORMASI: OPEN RECRUITMENT PANITIA CAREER EXPO â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    activatedHoursAgo: 1,
    data: {
      id: "evt-unp-2027-20",
      eventType: "information",
      title: "Open Recruitment Panitia & Relawan UNP Career Expo 2027",
      category: "Seminar",
      date: "2026-12-29",
      location: "Informasi umum",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=80",
      quota: 0,
      registeredCount: 0,
      status: "active",
      organizer: "BEM KM Universitas Negeri Padang",
      organizerType: "Organisasi mahasiswa",
      institution: "Universitas Negeri Padang",
      organizerContact: "careerexpo@bemkm-unp.org / 0821-7330-4418",
      description:
        "Kesempatan bergabung sebagai panitia inti dan relawan penghubung perusahaan pada gelaran tahunan UNP Career Expo 2027 yang menghadirkan lebih dari 45 perusahaan nasional dan BUMN.",
      descriptionBlocks: [
        {
          id: "blk-20-1",
          type: "heading2",
          content: "Divisi yang Dibuka",
        },
        {
          id: "blk-20-2",
          type: "paragraph",
          content:
            "Pendaftaran terbuka untuk mahasiswa aktif UNP angkatan 2024â€“2026 pada divisi: Acara & Protokoler, Liaison Officer (LO) Perusahaan, Publikasi & Desain Kreatif, Sponsorship & Kemitraan, serta Operasional & Logistik.",
        },
        {
          id: "blk-20-3",
          type: "heading3",
          content: "Manfaat Bergabung",
        },
        {
          id: "blk-20-4",
          type: "paragraph",
          content:
            "Relawan terpilih akan mendapatkan sertifikat kepanitiaan tingkat universitas, pelatihan komunikasi korporat, jaringan langsung dengan tim HR perusahaan mitra, serta seragam resmi panitia UNP Career Expo 2027. Batas pengisian formulir hingga 10 Januari 2027.",
        },
      ],
    },
  },
];

async function main() {
  console.log("==============================================");
  console.log("  EventHub UNP â€” Seed 20 Event & Informasi    ");
  console.log("==============================================");

  try {
    ensureEnvLoaded();
    const conn = await testConnection();
    if (!conn.ok) {
      throw new Error(`Koneksi database gagal: ${conn.error}`);
    }
    console.log(`âœ“ Terhubung ke database: ${conn.database}`);

    // Cari akun admin untuk kolom created_by
    const admin = await queryOne<{ id: string; email: string }>(
      `SELECT id, email FROM users WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1`
    );
    const createdBy = admin?.id;
    console.log(
      createdBy
        ? `âœ“ Menggunakan akun pembuat: ${admin.email} (${createdBy})`
        : "â„¹ Tidak ada akun admin ditemukan, created_by akan diisi NULL."
    );

    let insertedCount = 0;
    let skippedCount = 0;

    for (const entry of SEED_ENTRIES) {
      const existing = await queryOne<{ id: string }>(
        `SELECT id FROM events WHERE id = $1 LIMIT 1`,
        [entry.data.id]
      );
      if (existing) {
        skippedCount++;
        console.log(`- Dilewati (sudah ada): ${entry.data.id} â€” ${entry.data.title}`);
        continue;
      }

      const created = await createEvent(entry.data, createdBy);
      await query(
        `UPDATE events
         SET activated_at = CURRENT_TIMESTAMP - ($2 * INTERVAL '1 hour'),
             created_at = CURRENT_TIMESTAMP - ($2 * INTERVAL '1 hour'),
             updated_at = CURRENT_TIMESTAMP - ($2 * INTERVAL '1 hour')
         WHERE id = $1`,
        [created.id, entry.activatedHoursAgo]
      );

      insertedCount++;
      console.log(
        `âœ“ Disimpan [${created.eventType}/${created.category}]: ${created.id} â€” ${created.title}`
      );
    }

    const totalRows = await queryOne<{ total: string; events_count: string; info_count: string }>(
      `SELECT
         COUNT(*)::text AS total,
         COUNT(*) FILTER (WHERE event_type = 'event')::text AS events_count,
         COUNT(*) FILTER (WHERE event_type = 'information')::text AS info_count
       FROM events
       WHERE archived_at IS NULL`
    );

    console.log("----------------------------------------------");
    console.log(`Selesai! Ditambahkan: ${insertedCount}, Dilewati: ${skippedCount}`);
    console.log(
      `Total aktif di database: ${totalRows?.total ?? 0} (${totalRows?.events_count ?? 0} event, ${totalRows?.info_count ?? 0} informasi)`
    );
  } catch (error) {
    console.error("âœ— Gagal menjalankan seed:", error);
    process.exitCode = 1;
  } finally {
    await getPool().end();
  }
}

void main();
