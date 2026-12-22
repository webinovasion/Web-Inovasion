import type { ImageMetadata } from 'astro';

import beranda from '../assets/images/pilihan-desain/industrial-navy/beranda.webp';
import tentangKami from '../assets/images/pilihan-desain/industrial-navy/tentang-kami.webp';
import layananDetail from '../assets/images/pilihan-desain/industrial-navy/layanan-detail.webp';
import proyekKami from '../assets/images/pilihan-desain/industrial-navy/proyek-kami.webp';
import kontak from '../assets/images/pilihan-desain/industrial-navy/kontak.webp';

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
}

export interface DesignConcept {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  description: string;
  demoBrand: string;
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
      },
      {
        id: 'tentang-kami',
        title: 'Tentang Kami',
        caption:
          'Profil perusahaan, perjalanan sejak awal berdiri, fasilitas, dan angka pengalaman.',
        alt: 'Pratinjau halaman Tentang Kami konsep desain Industrial Navy',
        src: tentangKami,
      },
      {
        id: 'layanan-detail',
        title: 'Layanan Detail',
        caption:
          'Penjelasan satu layanan, spesifikasi teknis, standar pengerjaan, dan alur kerja.',
        alt: 'Pratinjau halaman Layanan Detail konsep desain Industrial Navy',
        src: layananDetail,
      },
      {
        id: 'proyek-kami',
        title: 'Proyek Kami',
        caption:
          'Daftar proyek dengan filter kategori, foto, lokasi, dan tahun pengerjaan.',
        alt: 'Pratinjau halaman Proyek Kami konsep desain Industrial Navy',
        src: proyekKami,
      },
      {
        id: 'kontak',
        title: 'Kontak',
        caption:
          'Informasi kontak, formulir permintaan penawaran, dan jam operasional.',
        alt: 'Pratinjau halaman Kontak konsep desain Industrial Navy',
        src: kontak,
      },
    ],
    waMessage:
      'Halo Web Inovasion, saya ingin membahas website dengan arah desain Industrial Navy untuk bisnis saya.',
  },
];

export function getDesignBySlug(slug: string) {
  return designs.find((design) => design.slug === slug);
}
