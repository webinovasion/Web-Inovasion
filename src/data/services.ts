import { siteData } from "./site";

const [profilePackage, companyPackage, catalogPackage] = siteData.packages;

export interface ServiceDetail {
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroDescription: string;
  price: string;
  priceNote: string;
  audience: string[];
  outcomes: { title: string; description: string }[];
  scope: string[];
  faqs: { q: string; a: string }[];
  relatedPostIds: string[];
  relatedProjectSlugs: string[];
}

type ServiceSlug = (typeof siteData.services)[number]["slug"];

export const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  "profil-bisnis": {
    metaTitle: "Jasa Website Profil Bisnis UMKM | Web Inovasion",
    metaDescription:
      "Website profil bisnis untuk UMKM: profil usaha, layanan, kontak WhatsApp, dan SEO dasar. Rp2.500.000 termasuk domain dan hosting tahun pertama.",
    heroTitle: "Website Profil Bisnis untuk UMKM yang Ingin Tampil Profesional",
    heroDescription:
      "Halaman ringkas yang menjelaskan usaha Anda, layanan atau produk, dan cara menghubungi Anda. Cocok untuk UMKM yang baru memulai kehadiran online.",
    price: profilePackage.price,
    priceNote: profilePackage.priceNote,
    audience: [
      "UMKM yang belum punya website dan ingin mulai dari halaman yang ringkas.",
      "Usaha jasa lokal yang perlu menampilkan layanan dan kontak.",
      "Toko atau produsen kecil yang ingin katalog singkat dan tombol WhatsApp.",
      "Bisnis yang butuh domain sendiri, bukan hanya media sosial.",
    ],
    outcomes: [
      {
        title: "Identitas usaha yang jelas",
        description:
          "Nama, layanan, dan informasi penting tersusun dalam halaman yang mudah dibaca.",
      },
      {
        title: "Kontak yang mudah ditemukan",
        description:
          "Tombol WhatsApp dan formulir membantu calon pelanggan menghubungi Anda.",
      },
      {
        title: "Fondasi SEO teknis",
        description:
          "Judul, deskripsi, heading, canonical, dan sitemap disiapkan agar mesin pencari dapat membaca halaman.",
      },
      {
        title: "Tampilan responsif",
        description: "Halaman nyaman dibuka dari HP maupun desktop.",
      },
    ],
    scope: [...profilePackage.features],
    faqs: [
      {
        q: "Apa bedanya Profil Bisnis dengan Company Profile?",
        a: "Profil Bisnis dirancang ringkas, hingga 3 halaman, untuk usaha yang baru memulai. Company Profile lebih luas, hingga 6 halaman, dengan galeri proyek dan formulir permintaan penawaran.",
      },
      {
        q: "Apakah saya perlu menyiapkan konten sendiri?",
        a: "Klien menyiapkan materi bisnis dan foto. Saya membantu menyusunnya ke dalam struktur halaman.",
      },
      {
        q: "Bisakah menambah halaman di kemudian hari?",
        a: "Bisa didiskusikan sebagai lingkup terpisah. Paket awal mencakup hingga 3 halaman.",
      },
      {
        q: "Apakah domain dan hosting termasuk?",
        a: "Ya, domain dan shared hosting untuk tahun pertama termasuk. Perpanjangan tahun berikutnya mengikuti ketentuan pada halaman harga.",
      },
      {
        q: "Apakah ada jaminan peringkat Google?",
        a: "Tidak. SEO teknis dasar disiapkan, tetapi posisi di hasil pencarian bergantung pada banyak faktor dan tidak dijamin.",
      },
    ],
    relatedPostIds: [
      "website-umkm-bekasi-tiga-halaman",
      "checklist-sebelum-website-tayang",
      "berapa-biaya-website-perusahaan-bekasi",
    ],
    relatedProjectSlugs: [],
  },

  "company-profile": {
    metaTitle: "Website Company Profile Teknik & Kontraktor | Web Inovasion",
    metaDescription:
      "Website company profile untuk perusahaan teknik, kontraktor, dan supplier: profil, layanan, proyek, dan formulir penawaran. Mulai Rp4.500.000.",
    heroTitle: "Website Company Profile untuk Perusahaan Teknik dan Kontraktor",
    heroDescription:
      "Tampilkan kapabilitas, layanan, produk, dan proyek dalam satu website yang meyakinkan calon klien dan mitra industri.",
    price: companyPackage.price,
    priceNote: companyPackage.priceNote,
    audience: [
      "Kontraktor dan perusahaan teknik yang perlu menjelaskan kapabilitas.",
      "Supplier dan distributor yang ingin menampilkan produk serta area layanan.",
      "Perusahaan industri yang menerima permintaan penawaran dari calon klien.",
      "Bisnis jasa yang ingin lebih dipercaya dibanding hanya PDF company profile.",
    ],
    outcomes: [
      {
        title: "Kapabilitas yang mudah dipahami",
        description:
          "Layanan, keahlian, dan pengalaman perusahaan dijelaskan dalam struktur yang jelas.",
      },
      {
        title: "Portofolio proyek",
        description:
          "Proyek yang sudah dikerjakan dapat ditampilkan sebagai bukti kemampuan perusahaan.",
      },
      {
        title: "Permintaan penawaran",
        description:
          "Formulir dan tombol WhatsApp memudahkan calon klien menyampaikan kebutuhan.",
      },
      {
        title: "Informasi perusahaan yang rapi",
        description:
          "Profil, kontak, dan halaman pendukung tersusun konsisten di seluruh website.",
      },
    ],
    scope: [...companyPackage.features],
    faqs: [
      {
        q: "Apa perbedaan company profile PDF dan website?",
        a: "PDF cocok untuk dokumen yang dikirim, sedangkan website dapat diperbarui, ditemukan melalui pencarian, dan menampilkan proyek atau produk secara lebih interaktif. Keduanya bisa dipakai bersamaan.",
      },
      {
        q: "Berapa halaman yang didapat?",
        a: "Paket Company Profile mencakup hingga 6 halaman, misalnya profil, layanan, produk atau keahlian, proyek, dan kontak. Struktur akhir disepakati sebelum pengerjaan.",
      },
      {
        q: "Apakah bisa menampilkan sertifikat atau legalitas?",
        a: "Bisa, jika materi dan izin publikasinya Anda sediakan. Halaman dan isi akhirnya dibahas sebelum pengerjaan.",
      },
      {
        q: "Apakah formulir terhubung ke email?",
        a: "Formulir permintaan penawaran tersedia dan cara pengirimannya disepakati, misalnya melalui WhatsApp atau email.",
      },
      {
        q: "Apakah domain dan hosting termasuk?",
        a: "Ya, domain dan shared hosting tahun pertama termasuk dalam paket. Perpanjangan mengikuti tagihan provider saat itu.",
      },
      {
        q: "Apakah ada jaminan peringkat Google?",
        a: "Tidak. Pengaturan SEO on-page dasar dikerjakan, tetapi peringkat di hasil pencarian tidak dijamin.",
      },
    ],
    relatedPostIds: [
      "checklist-persiapan-website-company-profile-untuk-perusahaan-teknik-dan-kontraktor",
      "website-kontraktor-yang-dipercaya-calon-klien",
      "halaman-proyek-website-perusahaan-teknik",
      "company-profile-pdf-atau-website",
    ],
    relatedProjectSlugs: ["abu-berkah-teknik", "berlian-teknik-nusantara"],
  },

  "katalog-dashboard": {
    metaTitle: "Jasa Website Katalog Produk dengan Dashboard | Web Inovasion",
    metaDescription:
      "Website katalog untuk supplier dan distributor dengan dashboard admin untuk mengelola produk dan pesan. Mulai Rp8.500.000 termasuk hosting tahun pertama.",
    heroTitle: "Website Katalog Produk dengan Dashboard untuk Supplier",
    heroDescription:
      "Kelola produk atau proyek sendiri melalui dashboard, sementara pengunjung melihat katalog yang rapi dan mengirim pertanyaan langsung dari halaman produk.",
    price: catalogPackage.price,
    priceNote: catalogPackage.priceNote,
    audience: [
      "Supplier dan distributor dengan banyak produk.",
      "Produsen yang sering memperbarui daftar produk.",
      "Bisnis yang ingin admin mengelola katalog tanpa mengedit kode.",
      "Perusahaan yang menerima pertanyaan produk via WhatsApp atau formulir.",
    ],
    outcomes: [
      {
        title: "Katalog yang dikelola sendiri",
        description:
          "Produk atau proyek dapat diperbarui melalui dashboard sesuai lingkup yang disepakati.",
      },
      {
        title: "Satu akun admin",
        description:
          "Admin mengelola data katalog tanpa perlu menyentuh kode website.",
      },
      {
        title: "Pertanyaan dari halaman produk",
        description:
          "Tombol WhatsApp atau formulir ditempatkan pada item katalog.",
      },
      {
        title: "Panduan penggunaan",
        description:
          "Panduan dashboard diberikan agar tim Anda memahami alur pengelolaan data.",
      },
    ],
    scope: [...catalogPackage.features],
    faqs: [
      {
        q: "Apakah dashboard bisa mengelola banyak jenis katalog?",
        a: "Paket ini mencakup satu jenis katalog. Jenis tambahan dibahas sebagai lingkup terpisah.",
      },
      {
        q: "Kolom produk bisa disesuaikan?",
        a: "Ya, kolom katalog ditentukan sebelum pengerjaan agar sesuai dengan data yang Anda kelola.",
      },
      {
        q: "Apakah saya mendapat akun admin?",
        a: "Ya, paket mencakup satu jenis akun admin.",
      },
      {
        q: "Apakah ada panduan penggunaan dashboard?",
        a: "Ya, panduan diberikan untuk alur pengelolaan katalog yang dibuat.",
      },
      {
        q: "Apakah bisa integrasi pembayaran online?",
        a: "Tidak termasuk dalam paket ini. Pembayaran atau integrasi lain dapat didiskusikan sebagai lingkup terpisah.",
      },
      {
        q: "Apakah domain dan hosting termasuk?",
        a: "Ya, domain dan shared hosting tahun pertama termasuk. Perpanjangan mengikuti tagihan provider saat itu.",
      },
    ],
    relatedPostIds: [
      "katalog-produk-supplier-dashboard",
      "deskripsi-produk-teknis-katalog-online",
      "formulir-permintaan-penawaran-website",
    ],
    relatedProjectSlugs: ["berlian-teknik-nusantara"],
  },

  "landing-page": {
    metaTitle: "Jasa Landing Page Fokus Konversi | Web Inovasion",
    metaDescription:
      "Landing page satu halaman untuk menawarkan layanan, produk, atau kampanye: CTA WhatsApp, formulir calon pelanggan, dan struktur yang fokus. Mulai Rp2.000.000.",
    heroTitle: "Landing Page yang Fokus pada Satu Penawaran",
    heroDescription:
      "Satu halaman yang menyusun penawaran, bukti, dan langkah berikutnya agar pengunjung lebih mudah menghubungi Anda.",
    price: siteData.landingPagePrice,
    priceNote: "Untuk satu halaman penawaran; fitur tambahan dibahas terpisah.",
    audience: [
      "Kampanye iklan yang membutuhkan halaman tujuan.",
      "Peluncuran produk atau layanan baru.",
      "Jasa konsultasi yang ingin menjelaskan satu penawaran.",
      "Promo yang membutuhkan CTA WhatsApp dan formulir singkat.",
    ],
    outcomes: [
      {
        title: "Pesan yang terarah",
        description:
          "Isi halaman disusun untuk menjelaskan satu penawaran utama, bukan seluruh profil bisnis.",
      },
      {
        title: "CTA yang jelas",
        description:
          "Pengunjung diarahkan ke langkah berikutnya melalui tombol WhatsApp atau formulir.",
      },
      {
        title: "Formulir calon pelanggan",
        description:
          "Kolom yang relevan membantu Anda memahami kebutuhan pengunjung sejak awal.",
      },
      {
        title: "Halaman ringan dan responsif",
        description:
          "Struktur halaman dibuat nyaman dibuka di HP maupun desktop.",
      },
    ],
    scope: [
      "Satu halaman terstruktur",
      "Bagian penawaran, manfaat, dan CTA",
      "Tombol WhatsApp",
      "Formulir calon pelanggan",
      "Desain responsif",
      "Pengaturan SEO dasar",
    ],
    faqs: [
      {
        q: "Apa bedanya landing page dan website profil bisnis?",
        a: "Landing page fokus pada satu penawaran dan satu langkah berikutnya. Profil bisnis mencakup beberapa halaman untuk memperkenalkan usaha secara lebih lengkap.",
      },
      {
        q: "Bisa dipakai untuk iklan Google atau Meta?",
        a: "Ya, landing page dapat menjadi halaman tujuan kampanye. Kebutuhan pelacakan konversi dibahas sesuai alat yang Anda gunakan.",
      },
      {
        q: "Apakah formulir terhubung ke WhatsApp?",
        a: "Formulir dapat diarahkan ke WhatsApp atau kanal lain sesuai kesepakatan proyek.",
      },
      {
        q: "Apakah domain dan hosting termasuk?",
        a: "Tidak otomatis termasuk dalam harga landing page. Kebutuhan domain dan hosting dibahas saat konsultasi.",
      },
      {
        q: "Apakah ada jaminan konversi atau peringkat?",
        a: "Tidak. Struktur halaman dan CTA disiapkan untuk mendukung konversi, tetapi hasil kampanye dan peringkat pencarian tidak dijamin.",
      },
    ],
    relatedPostIds: [
      "formulir-permintaan-penawaran-website",
      "checklist-sebelum-website-tayang",
      "website-dan-google-business-profile",
    ],
    relatedProjectSlugs: [],
  },
};
