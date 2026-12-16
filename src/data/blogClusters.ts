export interface BlogCluster {
  label: string;
  href: string;
  description: string;
}

/**
 * Jembatan dari artikel ke halaman layanan yang paling relevan.
 * Kunci mengikuti id artikel (nama file tanpa .md).
 */
export const blogClusters: Record<string, BlogCluster> = {
  'berapa-biaya-website-perusahaan-bekasi': {
    label: 'Paket dan harga website',
    href: '/#harga',
    description:
      'Lihat rincian paket, fitur, dan jumlah revisi sebelum menentukan anggaran.',
  },
  'berapa-lama-pembuatan-website': {
    label: 'Jasa website company profile',
    href: '/jasa-website-company-profile/',
    description:
      'Lingkup hingga 6 halaman dengan galeri proyek dan formulir permintaan penawaran.',
  },
  'cara-memilih-jasa-pembuatan-website': {
    label: 'Jasa pembuatan website Bekasi',
    href: '/jasa-pembuatan-website-bekasi/',
    description:
      'Konteks lokal untuk bisnis di Kota dan Kabupaten Bekasi, termasuk area dan paket.',
  },
  'checklist-persiapan-website-company-profile-untuk-perusahaan-teknik-dan-kontraktor': {
    label: 'Jasa website company profile',
    href: '/jasa-website-company-profile/',
    description:
      'Website untuk perusahaan teknik dan kontraktor: profil, layanan, proyek, dan kontak.',
  },
  'checklist-sebelum-website-tayang': {
    label: 'Paket website company profile',
    href: '/jasa-website-company-profile/',
    description:
      'Lingkup pengerjaan hingga 6 halaman, formulir penawaran, dan hal yang disiapkan sebelum tayang.',
  },
  'company-profile-pdf-atau-website': {
    label: 'Jasa website company profile',
    href: '/jasa-website-company-profile/',
    description:
      'Company profile yang bisa diperbarui dan menampilkan proyek secara lebih interaktif.',
  },
  'deskripsi-produk-teknis-katalog-online': {
    label: 'Layanan katalog dengan dashboard',
    href: '/layanan/katalog-dashboard/',
    description:
      'Katalog produk yang dikelola sendiri, lengkap dengan akun admin dan panduan.',
  },
  'formulir-permintaan-penawaran-website': {
    label: 'Layanan landing page',
    href: '/layanan/landing-page/',
    description:
      'Satu halaman terfokus dengan CTA WhatsApp dan formulir calon pelanggan.',
  },
  'google-search-console-untuk-pemilik-website': {
    label: 'Jasa pembuatan website Bekasi',
    href: '/jasa-pembuatan-website-bekasi/',
    description:
      'Layanan website untuk bisnis di Bekasi dengan pengaturan SEO teknis dasar.',
  },
  'halaman-proyek-website-perusahaan-teknik': {
    label: 'Jasa website company profile',
    href: '/jasa-website-company-profile/',
    description:
      'Halaman proyek sebagai bukti kapabilitas perusahaan teknik dan kontraktor.',
  },
  'katalog-produk-supplier-dashboard': {
    label: 'Layanan katalog dengan dashboard',
    href: '/layanan/katalog-dashboard/',
    description:
      'Pilihan katalog statis atau katalog dengan dashboard sesuai jumlah produk.',
  },
  'pertanyaan-sebelum-pesan-website-domain-hosting': {
    label: 'Paket dan harga website',
    href: '/#harga',
    description:
      'Rincian paket, kepemilikan domain, dan perkiraan biaya perpanjangan.',
  },
  'website-dan-google-business-profile': {
    label: 'Jasa pembuatan website Bekasi',
    href: '/jasa-pembuatan-website-bekasi/',
    description:
      'Halaman layanan untuk bisnis lokal di Kota dan Kabupaten Bekasi.',
  },
  'website-kontraktor-yang-dipercaya-calon-klien': {
    label: 'Website company profile untuk kontraktor',
    href: '/jasa-website-company-profile/',
    description:
      'Website kontraktor dengan layanan, portofolio proyek, dan jalur kontak.',
  },
  'website-umkm-bekasi-tiga-halaman': {
    label: 'Layanan profil bisnis',
    href: '/layanan/profil-bisnis/',
    description:
      'Website ringkas hingga 3 halaman untuk UMKM, termasuk domain dan hosting tahun pertama.',
  },
  'website-workshop-fabrikasi-yang-perlu-ditampilkan': {
    label: 'Jasa website company profile',
    href: '/jasa-website-company-profile/',
    description:
      'Tampilkan kapasitas, mesin, dan pengalaman workshop melalui website perusahaan.',
  },
};
