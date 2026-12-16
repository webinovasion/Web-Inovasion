export interface BlogTopic {
  intro: string;
  relatedLabel: string;
  relatedHref: string;
  relatedDescription: string;
}

/**
 * Konteks tambahan untuk halaman tag blog.
 * Slug mengikuti hasil slugify dari nama tag di frontmatter.
 */
export const blogTopics: Record<string, BlogTopic> = {
  bekasi: {
    intro:
      'Artikel untuk bisnis di Kota dan Kabupaten Bekasi: kisaran biaya, isi website, dan pertimbangan sebelum memilih penyedia.',
    relatedLabel: 'Jasa pembuatan website Bekasi',
    relatedHref: '/jasa-pembuatan-website-bekasi/',
    relatedDescription:
      'Halaman layanan untuk perusahaan teknik, kontraktor, supplier, dan UMKM di Kota serta Kabupaten Bekasi.',
  },
  'biaya-website': {
    intro:
      'Rincian harga paket, biaya tahun kedua, dan hal yang membuat anggaran website berubah.',
    relatedLabel: 'Paket dan harga website',
    relatedHref: '/#harga',
    relatedDescription:
      'Bandingkan paket Profil Bisnis, Company Profile, Katalog dengan Dashboard, dan Landing Page.',
  },
  'checklist-website': {
    intro:
      'Daftar periksa sebelum proyek dimulai dan sebelum website tayang, dari materi sampai pengujian.',
    relatedLabel: 'Jasa website company profile',
    relatedHref: '/jasa-website-company-profile/',
    relatedDescription:
      'Lingkup website perusahaan hingga 6 halaman: profil, layanan, proyek, dan formulir permintaan penawaran.',
  },
  'company-profile': {
    intro:
      'Panduan menyusun company profile yang menjelaskan kapabilitas, pengalaman, dan proyek perusahaan.',
    relatedLabel: 'Jasa website company profile',
    relatedHref: '/jasa-website-company-profile/',
    relatedDescription:
      'Website hingga 6 halaman untuk perusahaan, kontraktor, dan supplier.',
  },
  distributor: {
    intro:
      'Pertimbangan website untuk distributor dan supplier yang punya banyak produk serta calon mitra.',
    relatedLabel: 'Layanan katalog dengan dashboard',
    relatedHref: '/layanan/katalog-dashboard/',
    relatedDescription:
      'Kelola produk atau proyek sendiri melalui dashboard dengan lingkup yang disepakati.',
  },
  'katalog-produk': {
    intro:
      'Cara menyusun katalog produk teknis, menulis spesifikasi, dan menentukan kapan butuh dashboard.',
    relatedLabel: 'Layanan katalog dengan dashboard',
    relatedHref: '/layanan/katalog-dashboard/',
    relatedDescription:
      'Katalog yang dikelola sendiri, satu jenis akun admin, dan pertanyaan langsung dari halaman produk.',
  },
  kontraktor: {
    intro:
      'Isi website kontraktor yang membuat calon klien lebih yakin: legalitas, proyek, dan foto asli.',
    relatedLabel: 'Jasa website company profile',
    relatedHref: '/jasa-website-company-profile/',
    relatedDescription:
      'Tampilkan layanan, proyek, dan kapabilitas perusahaan dalam satu website.',
  },
  'memilih-jasa-website': {
    intro:
      'Cara membandingkan penawaran, lingkup, kepemilikan domain, dan biaya sebelum membayar.',
    relatedLabel: 'Paket dan harga website',
    relatedHref: '/#harga',
    relatedDescription:
      'Harga, fitur, dan jumlah revisi tiap paket agar penawaran lebih mudah dibandingkan.',
  },
  'perusahaan-teknik': {
    intro:
      'Website untuk perusahaan teknik: cara menjelaskan layanan, proyek, dan bukti kapabilitas.',
    relatedLabel: 'Jasa website company profile',
    relatedHref: '/jasa-website-company-profile/',
    relatedDescription:
      'Struktur yang menampilkan layanan teknis, pengalaman proyek, dan kontak bisnis.',
  },
  supplier: {
    intro:
      'Website supplier dan kawasan industri: produk, spesifikasi, dan jalur permintaan penawaran.',
    relatedLabel: 'Layanan katalog dengan dashboard',
    relatedHref: '/layanan/katalog-dashboard/',
    relatedDescription:
      'Katalog produk yang bisa diperbarui sendiri tanpa mengedit kode website.',
  },
  'website-perusahaan': {
    intro:
      'Panduan umum membangun website perusahaan yang jelas, mudah dipakai, dan tidak sekadar tampil.',
    relatedLabel: 'Semua layanan website',
    relatedHref: '/#services',
    relatedDescription:
      'Empat pilihan layanan: Profil Bisnis, Company Profile, Katalog dengan Dashboard, dan Landing Page.',
  },
};
