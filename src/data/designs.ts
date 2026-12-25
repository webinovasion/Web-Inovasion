import type { ImageMetadata } from 'astro';

import beranda from '../assets/images/pilihan-desain/industrial-navy/beranda.webp';
import berandaPreview from '../assets/images/pilihan-desain/industrial-navy/beranda-preview.webp';
import tentangKami from '../assets/images/pilihan-desain/industrial-navy/tentang-kami.webp';
import tentangKamiPreview from '../assets/images/pilihan-desain/industrial-navy/tentang-kami-preview.webp';
import layananDetail from '../assets/images/pilihan-desain/industrial-navy/layanan-detail.webp';
import layananDetailPreview from '../assets/images/pilihan-desain/industrial-navy/layanan-detail-preview.webp';
import proyekKami from '../assets/images/pilihan-desain/industrial-navy/proyek-kami.webp';
import proyekKamiPreview from '../assets/images/pilihan-desain/industrial-navy/proyek-kami-preview.webp';
import kontak from '../assets/images/pilihan-desain/industrial-navy/kontak.webp';
import kontakPreview from '../assets/images/pilihan-desain/industrial-navy/kontak-preview.webp';

import ktBeranda from '../assets/images/pilihan-desain/konstruksi-tegas/beranda.webp';
import ktBerandaPreview from '../assets/images/pilihan-desain/konstruksi-tegas/beranda-preview.webp';
import ktLayanan from '../assets/images/pilihan-desain/konstruksi-tegas/layanan.webp';
import ktLayananPreview from '../assets/images/pilihan-desain/konstruksi-tegas/layanan-preview.webp';
import ktProyek from '../assets/images/pilihan-desain/konstruksi-tegas/proyek.webp';
import ktProyekPreview from '../assets/images/pilihan-desain/konstruksi-tegas/proyek-preview.webp';
import ktDetailProyek from '../assets/images/pilihan-desain/konstruksi-tegas/detail-proyek.webp';
import ktDetailProyekPreview from '../assets/images/pilihan-desain/konstruksi-tegas/detail-proyek-preview.webp';
import ktTentang from '../assets/images/pilihan-desain/konstruksi-tegas/tentang.webp';
import ktTentangPreview from '../assets/images/pilihan-desain/konstruksi-tegas/tentang-preview.webp';
import ktKontak from '../assets/images/pilihan-desain/konstruksi-tegas/kontak.webp';
import ktKontakPreview from '../assets/images/pilihan-desain/konstruksi-tegas/kontak-preview.webp';

import kbBeranda from '../assets/images/pilihan-desain/katalog-b2b/beranda.webp';
import kbBerandaPreview from '../assets/images/pilihan-desain/katalog-b2b/beranda-preview.webp';
import kbKatalog from '../assets/images/pilihan-desain/katalog-b2b/katalog.webp';
import kbKatalogPreview from '../assets/images/pilihan-desain/katalog-b2b/katalog-preview.webp';
import kbDetailProduk from '../assets/images/pilihan-desain/katalog-b2b/detail-produk.webp';
import kbDetailProdukPreview from '../assets/images/pilihan-desain/katalog-b2b/detail-produk-preview.webp';
import kbDaftarPenawaran from '../assets/images/pilihan-desain/katalog-b2b/daftar-penawaran.webp';
import kbDaftarPenawaranPreview from '../assets/images/pilihan-desain/katalog-b2b/daftar-penawaran-preview.webp';
import kbDaftarPenawaranKosong from '../assets/images/pilihan-desain/katalog-b2b/daftar-penawaran-kosong.webp';
import kbDaftarPenawaranKosongPreview from '../assets/images/pilihan-desain/katalog-b2b/daftar-penawaran-kosong-preview.webp';
import kbTentangKontak from '../assets/images/pilihan-desain/katalog-b2b/tentang-kontak.webp';
import kbTentangKontakPreview from '../assets/images/pilihan-desain/katalog-b2b/tentang-kontak-preview.webp';

export interface DesignPaletteColor {
  name: string;
  hex: string;
}

export interface DesignScreenshot {
  id: string;
  title: string;
  caption: string;
  alt: string;
  src: ImageMetadata;
  preview: ImageMetadata;
}

export interface DesignConcept {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  description: string;
  demoBrand?: string;
  seoTitle: string;
  seoDescription: string;
  palette: readonly DesignPaletteColor[];
  typography: readonly string[];
  highlights: readonly string[];
  bestFor: readonly string[];
  adaptables: readonly string[];
  screenshots: readonly DesignScreenshot[];
  waMessage: string;
}

export const designs: readonly DesignConcept[] = [
  {
    slug: 'industrial-navy',
    name: 'Industrial Navy',
    category: 'Perusahaan teknik & fabrikasi',
    tagline: 'Nuansa industrial yang tegas untuk perusahaan teknik dan fabrikasi.',
    summary:
      'Menggabungkan navy gelap, aksen oranye, sudut tegas, dan tipografi condensed untuk menampilkan kapabilitas teknik, layanan, dan proyek secara meyakinkan.',
    description:
      'Industrial Navy dirancang untuk perusahaan fabrikasi baja, machining, maintenance, dan kontraktor teknik yang ingin tampil serius serta presisi. Sudut tajam, garis tipis, dan judul bergaya condensed memberi kesan terstruktur. Oranye dipakai hemat sebagai penanda aksi dan informasi penting.',
    demoBrand: 'PT Cakra Teknik Nusantara',
    seoTitle: 'Konsep Desain Industrial Navy | Web Inovasion',
    seoDescription:
      'Konsep desain website Industrial Navy bernuansa navy dan oranye untuk perusahaan teknik, fabrikasi, dan maintenance. Lihat galeri lima halaman.',
    palette: [
      { name: 'Navy', hex: '#0B1F3A' },
      { name: 'Safety Orange', hex: '#F97316' },
      { name: 'Navy Deep', hex: '#071C36' },
      { name: 'Putih', hex: '#FFFFFF' },
      { name: 'Abu Muda', hex: '#F0F1F3' },
    ],
    typography: [
      'Headline: Barlow Condensed, tebal dan ringkas',
      'Teks isi: Commissioner, jelas untuk paragraf',
      'Label teknis & angka: Reddit Mono',
    ],
    highlights: [
      'Sudut tegas dengan garis tipis bernuansa teknis',
      'Aksen oranye untuk tombol aksi utama dan data penting',
      'Susunan layanan, proyek, dan alur kerja mudah dipindai',
      'Ruang lebar untuk foto bengkel, fabrikasi, dan proyek',
    ],
    bestFor: [
      'Perusahaan fabrikasi baja dan konstruksi',
      'Kontraktor teknik dan penyedia jasa maintenance',
      'Workshop machining dan manufaktur',
      'Supplier komponen industri',
    ],
    adaptables: [
      'Palet warna dan tipografi disesuaikan dengan identitas bisnis',
      'Urutan serta jumlah halaman mengikuti paket yang dipilih',
      'Foto, layanan, dan data proyek diisi dari materi yang Anda siapkan',
    ],
    screenshots: [
      {
        id: 'beranda',
        title: 'Beranda',
        caption:
          'Hero dengan latar bengkel, ringkasan layanan, dan tombol permintaan penawaran.',
        alt: 'Pratinjau halaman Beranda konsep desain Industrial Navy dengan hero navy gelap dan aksen oranye',
        src: beranda,
        preview: berandaPreview,
      },
      {
        id: 'tentang-kami',
        title: 'Tentang Kami',
        caption:
          'Profil perusahaan, perjalanan sejak awal berdiri, fasilitas, dan angka pengalaman.',
        alt: 'Pratinjau halaman Tentang Kami konsep desain Industrial Navy',
        src: tentangKami,
        preview: tentangKamiPreview,
      },
      {
        id: 'layanan-detail',
        title: 'Layanan Detail',
        caption:
          'Penjelasan satu layanan, spesifikasi teknis, standar pengerjaan, dan alur kerja.',
        alt: 'Pratinjau halaman Layanan Detail konsep desain Industrial Navy',
        src: layananDetail,
        preview: layananDetailPreview,
      },
      {
        id: 'proyek-kami',
        title: 'Proyek Kami',
        caption:
          'Daftar proyek dengan filter kategori, foto, lokasi, dan tahun pengerjaan.',
        alt: 'Pratinjau halaman Proyek Kami konsep desain Industrial Navy',
        src: proyekKami,
        preview: proyekKamiPreview,
      },
      {
        id: 'kontak',
        title: 'Kontak',
        caption:
          'Informasi kontak, formulir permintaan penawaran, dan jam operasional.',
        alt: 'Pratinjau halaman Kontak konsep desain Industrial Navy',
        src: kontak,
        preview: kontakPreview,
      },
    ],
    waMessage:
      'Halo Web Inovasion, saya ingin membahas website dengan arah desain Industrial Navy untuk bisnis saya.',
  },
  {
    slug: 'konstruksi-tegas',
    name: 'Konstruksi Tegas',
    category: 'Kontraktor bangunan & renovasi',
    tagline: 'Gaya brutalisme arsitektural yang tegas untuk kontraktor bangunan dan renovasi.',
    summary:
      'Memadukan latar beton hangat, tinta hitam, garis siku, dan aksen kuning konstruksi untuk menonjolkan kepastian jadwal, RAB transparan, dan kualitas pengerjaan.',
    description:
      'Konstruksi Tegas dirancang untuk kontraktor bangunan, renovasi rumah, ruko, gudang, struktur baja, dan interior yang ingin menekankan ketepatan waktu serta transparansi biaya. Kontras blok hitam, putih, dan kuning konstruksi memberi kesan kokoh, lugas, dan mudah dipindai.',
    seoTitle: 'Konsep Desain Konstruksi Tegas | Web Inovasion',
    seoDescription:
      'Konsep desain website Konstruksi Tegas bergaya brutalisme arsitektural untuk kontraktor bangunan: kontras beton, hitam, dan kuning. Lihat enam halaman.',
    palette: [
      { name: 'Beton Hangat', hex: '#E8E6E1' },
      { name: 'Tinta Hitam', hex: '#141414' },
      { name: 'Kuning Konstruksi', hex: '#FFC400' },
      { name: 'Putih Kapur', hex: '#F5F4F1' },
      { name: 'Abu Muted', hex: '#4A4945' },
    ],
    typography: [
      'Headline: Barlow Condensed, kapital dan tegas',
      'Teks isi: Inter, jelas untuk penjelasan teknis',
      'Label & navigasi: Barlow Condensed uppercase',
    ],
    highlights: [
      'Kontras blok hitam, putih, dan kuning konstruksi',
      'Sudut tajam dengan garis batas hitam satu piksel',
      'Kartu layanan, proyek, dan RAB yang mudah dipindai',
      'Tanpa gradasi dan bayangan agar terasa kokoh serta lugas',
    ],
    bestFor: [
      'Kontraktor bangunan dan renovasi rumah',
      'Pembangun ruko, gudang, dan struktur baja',
      'Penyedia jasa interior dan maintenance gedung',
      'Badan usaha konstruksi yang ingin menonjolkan legalitas',
    ],
    adaptables: [
      'Palet kuning, hitam, atau warna identitas lain dapat disesuaikan',
      'Jumlah dan urutan halaman mengikuti paket yang dipilih',
      'Foto proyek, layanan, dan data perusahaan diisi dari materi Anda',
    ],
    screenshots: [
      {
        id: 'beranda',
        title: 'Beranda',
        caption:
          'Hero proyek konstruksi, ringkasan layanan, keunggulan kerja, portofolio, dan alur konsultasi.',
        alt: 'Pratinjau halaman Beranda konsep desain Konstruksi Tegas untuk kontraktor bangunan dengan aksen kuning dan hitam',
        src: ktBeranda,
        preview: ktBerandaPreview,
      },
      {
        id: 'layanan',
        title: 'Layanan',
        caption:
          'Enam kategori layanan konstruksi lengkap dengan ruang lingkup pekerjaan dan tombol tanya layanan.',
        alt: 'Pratinjau halaman Layanan konsep desain Konstruksi Tegas dengan daftar layanan kontraktor',
        src: ktLayanan,
        preview: ktLayananPreview,
      },
      {
        id: 'proyek',
        title: 'Proyek',
        caption:
          'Portofolio proyek dengan filter kategori, luas bangunan, durasi, serta studi renovasi sebelum–sesudah.',
        alt: 'Pratinjau halaman Proyek konsep desain Konstruksi Tegas dengan kartu portofolio bangunan',
        src: ktProyek,
        preview: ktProyekPreview,
      },
      {
        id: 'detail-proyek',
        title: 'Detail Proyek',
        caption:
          'Studi kasus proyek berisi kebutuhan klien, tantangan lapangan, solusi, dan hasil pekerjaan.',
        alt: 'Pratinjau halaman Detail Proyek konsep desain Konstruksi Tegas',
        src: ktDetailProyek,
        preview: ktDetailProyekPreview,
      },
      {
        id: 'tentang',
        title: 'Tentang',
        caption:
          'Profil badan usaha, cara kerja, struktur tim, legalitas, dan penerapan keselamatan kerja (K3).',
        alt: 'Pratinjau halaman Tentang konsep desain Konstruksi Tegas dengan profil perusahaan kontraktor',
        src: ktTentang,
        preview: ktTentangPreview,
      },
      {
        id: 'kontak',
        title: 'Kontak',
        caption:
          'Formulir konsultasi proyek dengan validasi WhatsApp serta panel informasi kantor dan tim.',
        alt: 'Pratinjau halaman Kontak konsep desain Konstruksi Tegas dengan formulir dan informasi kantor',
        src: ktKontak,
        preview: ktKontakPreview,
      },
    ],
    waMessage:
      'Halo Web Inovasion, saya ingin membahas website dengan arah desain Konstruksi Tegas untuk bisnis kontraktor bangunan saya.',
  },
  {
    slug: 'katalog-b2b',
    name: 'Katalog B2B',
    category: 'Distributor, supplier & rental alat',
    tagline: 'Katalog produk/alat yang padat data dan cepat dipindai untuk supplier, distributor, dan rental alat.',
    summary:
      'Menyatukan kertas hangat, tinta gelap, garis tipis, dan aksen hijau tua dalam grid rapat untuk menampilkan katalog SKU/unit, spesifikasi, ketersediaan, dan daftar permintaan penawaran.',
    description:
      'Katalog B2B dirancang untuk distributor bahan bangunan, supplier perlengkapan industri, toko material, hingga bisnis rental alat yang perlu menampilkan daftar produk atau unit secara rapi. Tata letaknya mengikuti buku daftar harga gudang: tabel rapat, tipografi monospaced untuk SKU/kode unit dan satuan, serta alur tambah item ke daftar penawaran via WhatsApp (tanpa harga wajib tampil). Seluruh angka katalog, merek, dan nama produk pada gambar adalah data contoh.',
    seoTitle: 'Konsep Desain Katalog B2B untuk Supplier & Rental Alat | Web Inovasion',
    seoDescription:
      'Konsep desain website Katalog B2B bergaya utilitarian untuk supplier, distributor, dan rental alat: katalog SKU/unit, filter, detail spesifikasi, dan daftar permintaan penawaran. Lihat enam halaman.',
    palette: [
      { name: 'Hijau Gudang', hex: '#0F5C3F' },
      { name: 'Kertas Hangat', hex: '#F7F7F4' },
      { name: 'Tinta Gelap', hex: '#151515' },
      { name: 'Garis Abu', hex: '#C9C9C2' },
      { name: 'Putih', hex: '#FFFFFF' },
    ],
    typography: [
      'Headline & teks isi: IBM Plex Sans',
      'Kode SKU, satuan & angka: IBM Plex Mono',
      'Ukuran rapat untuk tabel, filter, dan label status',
    ],
    highlights: [
      'Grid rapat dengan garis batas tipis dan sudut 2px tanpa bayangan',
      'Pencarian SKU, filter kategori, merek, satuan, dan ketersediaan stok',
      'Tombol tambah ke daftar penawaran tanpa menampilkan harga grosir',
      'Alur dari katalog, detail produk, daftar penawaran, hingga kirim via WhatsApp',
    ],
    bestFor: [
      'Distributor dan grosir bahan bangunan',
      'Supplier perlengkapan industri dan komponen proyek',
      'Bisnis rental alat proyek (genset, scaffolding, alat berat)',
      'Toko material atau agen yang melayani kontraktor dan tim pengadaan',
    ],
    adaptables: [
      'Palet hijau, tinta, atau warna identitas lain dapat disesuaikan',
      'Jumlah kategori, merek, dan susunan halaman mengikuti paket yang dipilih',
      'Data produk, foto, ketentuan pengiriman, dan kontak diisi dari materi Anda',
    ],
    screenshots: [
      {
        id: 'beranda',
        title: 'Beranda Katalog',
        caption:
          'Ringkasan katalog, pencarian SKU, tabel produk, kategori utama, daftar merek, dan alur permintaan penawaran.',
        alt: 'Pratinjau halaman Beranda konsep desain Katalog B2B dengan tabel produk grosir dan aksen hijau tua',
        src: kbBeranda,
        preview: kbBerandaPreview,
      },
      {
        id: 'katalog',
        title: 'Katalog Produk',
        caption:
          'Daftar produk dengan filter kategori, merek, satuan, ketersediaan stok, pilihan tampilan tabel atau grid, serta pilihan multi-item.',
        alt: 'Pratinjau halaman Katalog Produk konsep desain Katalog B2B dengan filter dan tabel daftar barang',
        src: kbKatalog,
        preview: kbKatalogPreview,
      },
      {
        id: 'detail-produk',
        title: 'Detail Produk',
        caption:
          'Halaman produk berisi foto, kode SKU, varian ukuran, spesifikasi teknis, dokumen, informasi pengiriman, dan barang terkait.',
        alt: 'Pratinjau halaman Detail Produk konsep desain Katalog B2B dengan spesifikasi teknis dan pilihan varian',
        src: kbDetailProduk,
        preview: kbDetailProdukPreview,
      },
      {
        id: 'daftar-penawaran',
        title: 'Daftar Penawaran',
        caption:
          'Daftar permintaan penawaran berisi tiga barang contoh, catatan per item, dan formulir data pemohon untuk dikirim via WhatsApp.',
        alt: 'Pratinjau halaman Daftar Penawaran konsep desain Katalog B2B dengan rincian barang dan formulir pemohon',
        src: kbDaftarPenawaran,
        preview: kbDaftarPenawaranPreview,
      },
      {
        id: 'daftar-penawaran-kosong',
        title: 'Daftar Penawaran Kosong',
        caption:
          'Tampilan saat daftar belum berisi barang, lengkap dengan arahan untuk kembali memilih produk dari katalog.',
        alt: 'Pratinjau halaman Daftar Penawaran kosong konsep desain Katalog B2B dengan pesan belum ada barang',
        src: kbDaftarPenawaranKosong,
        preview: kbDaftarPenawaranKosongPreview,
      },
      {
        id: 'tentang-kontak',
        title: 'Tentang & Kontak',
        caption:
          'Profil perusahaan, legalitas, jadwal dan area pengiriman, ketentuan retur, kontak divisi, serta fasilitas gudang dan armada.',
        alt: 'Pratinjau halaman Tentang dan Kontak konsep desain Katalog B2B dengan profil distributor dan foto gudang',
        src: kbTentangKontak,
        preview: kbTentangKontakPreview,
      },
    ],
    waMessage:
      'Halo Web Inovasion, saya ingin membahas website dengan arah desain Katalog B2B untuk bisnis supplier/distributor atau rental alat saya.',
  },
];

export function getDesignBySlug(slug: string) {
  return designs.find((design) => design.slug === slug);
}
