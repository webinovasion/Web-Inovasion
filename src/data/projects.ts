import type { ImageMetadata } from 'astro';

import projectOne from '../assets/images/projects/Project1.webp';
import projectTwo from '../assets/images/projects/Project2.webp';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectTestimonial {
  kutipan: string;
  nama: string;
  jabatan: string;
}

export interface Project {
  slug: string;
  nama: string;
  jenis: string;
  url: string;
  gambar: ImageMetadata;
  ringkasan: string;
  lokasiKlien?: string;
  masalah?: string;
  solusi?: string;
  fitur?: string[];
  layanan?: string[];
  hasil?: ProjectMetric[];
  testimoni?: ProjectTestimonial;
}

// TODO: isi lokasiKlien, masalah, hasil terukur, dan testimoni hanya setelah datanya diverifikasi serta disetujui.
const projects: Project[] = [
  {
    slug: "berlian-teknik-nusantara",
    nama: "Berlian Teknik Nusantara",
    jenis: "Company Profile",
    url: "https://berlianteknus.co.id",
    gambar: projectOne,
    ringkasan:
      "Company profile perusahaan teknik dengan katalog produk dan dashboard untuk mengelola produk serta pesan pelanggan.",
    solusi:
      "Profil perusahaan teknik dengan katalog produk dan dashboard untuk mengelola produk serta pesan pelanggan.",
    fitur: [
      "Company profile perusahaan teknik",
      "Katalog produk",
      "Dashboard pengelolaan produk",
      "Pengelolaan pesan pelanggan",
    ],
    layanan: ["company-profile", "katalog-dashboard"],
  },
  {
    slug: "abu-berkah-teknik",
    nama: "Abu Berkah Teknik",
    jenis: "Company Profile",
    url: "https://abuberkahteknik.com",
    gambar: projectTwo,
    ringkasan:
      "Website company profile untuk kontraktor engineering yang menampilkan layanan teknis, portofolio proyek, dan kontak WhatsApp.",
    solusi:
      "Website untuk memperkenalkan layanan dan informasi perusahaan dengan tampilan responsif dan struktur konten yang rapi.",
    fitur: [
      "Beranda dengan ringkasan layanan dan statistik perusahaan",
      "Halaman layanan untuk HVAC, electrical, mechanical, plumbing, dan procurement",
      "Daftar proyek yang sudah dikerjakan",
      "Halaman tentang kami",
      "CTA WhatsApp dan formulir kontak",
    ],
    layanan: ["company-profile"],
  },
];

export default projects;
