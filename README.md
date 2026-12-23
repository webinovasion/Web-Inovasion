<div align="center">

<img src="public/assets/images/og-webinovasion.png" alt="Web Inovasion — Website bisnis yang tampil meyakinkan" width="100%" />

# Web Inovasion

**Website resmi Web Inovasion — studio pembuatan website untuk UMKM, perusahaan teknik, kontraktor, supplier, dan bisnis di Bekasi serta sekitarnya.**

[![Live Website](https://img.shields.io/badge/Live-webinovasion.com-0F766E?style=for-the-badge&logo=vercel&logoColor=white)](https://webinovasion.com)
![Astro](https://img.shields.io/badge/Astro-7.4-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.23-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

</div>

---

## Tentang Proyek

Web Inovasion adalah situs statis yang dibangun dengan **Astro** dan **Tailwind CSS**. Proyek ini bukan sekadar company profile: di dalamnya terdapat halaman layanan, studi kasus proyek nyata, blog teknis, halaman SEO lokal untuk area Bekasi–Cikarang–Tambun–Babelan, galeri konsep desain, serta skema terstruktur untuk membantu mesin pencari memahami isi situs.

Seluruh konten utama dikelola dari data dan Markdown di dalam repo, sehingga mudah diperbarui, ringan dibuka, dan siap di-deploy sebagai situs statis.

## Highlight

- **Static-first & cepat** — dirender menjadi HTML statis dengan interaksi ringan tanpa framework UI di sisi klien.
- **Halaman layanan lengkap** — Profil Bisnis, Company Profile, Katalog dengan Dashboard, dan Landing Page beserta landing page khusus `/jasa-website-company-profile/`.
- **SEO lokal terarah** — halaman `jasa-pembuatan-website-bekasi`, `cikarang`, `tambun`, dan `babelan` dengan konten area, FAQ, serta tautan internal yang relevan.
- **Galeri pilihan desain** — konsep desain beserta screenshot WebP responsif, palet warna, tipografi, dan catatan bahwa visual merupakan data contoh.
- **Portofolio proyek nyata** — studi kasus Berlian Teknik Nusantara dan Abu Berkah Teknik dengan halaman detail dan gambar teroptimasi.
- **Blog terstruktur** — artikel Markdown dengan kategori, tag otomatis, RSS, dan cover image.
- **SEO teknis & schema** — metadata, canonical, Open Graph/Twitter, sitemap, JSON-LD, dan halaman 404 kustom.
- **Analytics siap pakai** — Vercel Analytics, Speed Insights, dan Google Analytics 4 dengan pemuatan yang ditunda agar tidak mengganggu render awal.

## Teknologi

| Kategori | Digunakan |
| --- | --- |
| Framework | [Astro 7](https://astro.build/) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) |
| Bahasa | TypeScript (`astro/tsconfigs/strict`) |
| Konten | Astro Content Collections (`glob` loader) + Markdown |
| SEO | `@astrojs/sitemap`, JSON-LD, canonical, Open Graph |
| Feed | RSS (`/rss.xml`) |
| Analytics | Vercel Analytics, Vercel Speed Insights, Google Analytics 4 |
| Runtime | Node.js `>=22.23.4` |

## Menjalankan Secara Lokal

Pastikan Node.js `>=22.23.4` dan npm sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Astro, biasanya `http://localhost:4321`.

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat situs produksi di folder `dist/` |
| `npm run preview` | Melihat hasil build secara lokal |
| `npm run astro -- <argumen>` | Menjalankan perintah CLI Astro |

### Variabel Lingkungan

Salin `.env.example` menjadi `.env` bila verifikasi mesin pencari menggunakan meta tag:

```bash
PUBLIC_GOOGLE_SITE_VERIFICATION=
PUBLIC_BING_SITE_VERIFICATION=
```

Keduanya opsional dan hanya dibaca saat build.

## Struktur Proyek

```text
.
├── docs/                    # Panduan operasional SEO dan GBP
├── public/                  # Aset statis, robots.txt, manifest, ikon, OG image
├── src/
│   ├── assets/images/       # Gambar sumber yang diproses Astro (profil, proyek, desain)
│   ├── components/          # Komponen UI: beranda, layanan, proyek, blog, lokal, desain
│   ├── config/              # Schema JSON-LD dan konten halaman lokal
│   ├── content/blog/        # Artikel blog dalam format Markdown
│   ├── data/                # Identitas situs, layanan, proyek, desain, klaster blog
│   ├── layouts/             # BaseLayout: meta, analytics, schema, perilaku global
│   ├── pages/               # Rute Astro
│   ├── styles/              # CSS global dan utilitas visual
│   ├── utils/               # Helper slug dan pengolahan artikel
│   └── content.config.ts    # Skema Content Collection blog
├── astro.config.mjs         # Konfigurasi situs dan integrasi sitemap
├── tailwind.config.js       # Token warna dan tipografi
└── vercel.json              # Konfigurasi trailing slash
```

## Rute Utama

| Rute | Keterangan |
| --- | --- |
| `/` | Beranda: hero, proyek, layanan, pilihan desain, harga, area lokal, alur kerja, FAQ, kontak |
| `/layanan/[slug]/` | Empat halaman layanan: `profil-bisnis`, `company-profile`, `katalog-dashboard`, `landing-page` |
| `/jasa-website-company-profile/` | Landing page khusus jasa Company Profile |
| `/proyek/` dan `/proyek/[slug]/` | Arsip dan studi kasus proyek nyata |
| `/pilihan-desain/` dan `/pilihan-desain/[slug]/` | Galeri konsep desain dan detail setiap konsep |
| `/jasa-pembuatan-website-bekasi/` | Halaman layanan lokal Bekasi |
| `/jasa-pembuatan-website-cikarang/` | Halaman layanan lokal Cikarang |
| `/jasa-pembuatan-website-tambun/` | Halaman layanan lokal Tambun |
| `/jasa-pembuatan-website-babelan/` | Halaman layanan lokal Babelan |
| `/tentang/` | Profil, latar belakang, prinsip, dan arah Web Inovasion |
| `/blog/`, `/blog/[id]/`, `/blog/kategori/[category]/`, `/blog/tag/[tag]/` | Artikel, arsip, kategori, dan tag |
| `/rss.xml` | Feed RSS artikel |
| `/sitemap-index.xml` | Sitemap yang dibuat otomatis oleh `@astrojs/sitemap` |

Halaman kategori dan tag blog dibuat otomatis dari artikel publik; tag hanya muncul jika dipakai minimal dua artikel.

## Sumber Data & Konten

| Lokasi | Isi |
| --- | --- |
| `src/data/site.ts` | Nama, kontak, sosial, navigasi, daftar layanan, paket, dan harga |
| `src/data/services.ts` | Konten detail empat layanan |
| `src/data/projects.ts` | Studi kasus proyek nyata |
| `src/data/designs.ts` | Konsep desain, palet, tipografi, screenshot, dan pesan WhatsApp |
| `src/config/LocalPage.ts` | Konten halaman lokal Bekasi, Cikarang, Tambun, dan Babelan |
| `src/config/Schema.ts` | Generator JSON-LD terpusat |
| `src/components/local/` | Section khusus halaman lokal |
| `src/components/design/` | Kartu, galeri, promo, dan catatan konsep desain |
| `docs/seo-operations.md` | Checklist setup, ritme pemantauan, klaster konten, dan KPI |
| `docs/google-business-profile-checklist.md` | Panduan audit Google Business Profile |

## Menambah Konten

### Artikel Blog

Buat file Markdown di `src/content/blog/`. Nama file menjadi slug URL, misalnya `panduan-website.md` tersedia di `/blog/panduan-website/`.

```md
---
title: 'Judul artikel'
description: 'Ringkasan artikel untuk halaman blog dan metadata mesin pencari.'
seoTitle: 'Judul pendek untuk hasil pencarian' # opsional
seoDescription: 'Deskripsi khusus mesin pencari' # opsional
pubDate: 2026-11-29
updatedDate: 2026-11-30 # opsional
author: Rayhan Nurahman
category: Panduan
tags:
  - website bisnis
  - persiapan
cover: /assets/images/blog/gambar-artikel.webp # opsional
draft: false
---

Tulis isi artikel menggunakan Markdown.
```

`title`, `description`, dan `pubDate` wajib diisi. Artikel dengan `draft: true` tidak dibuat sebagai halaman publik. Artikel bertanggal di masa depan baru muncul setelah build berikutnya pada atau setelah tanggal tersebut. Astro memvalidasi frontmatter saat build; perbaiki pesan error jika skema tidak sesuai.

### Konsep Desain Baru

1. Simpan screenshot halaman penuh dan pratinjau potongan bagian atasnya (1280×800) dalam format WebP di `src/assets/images/pilihan-desain/<slug>/` dengan nama `<id>.webp` dan `<id>-preview.webp`. Jaga agar tiap pratinjau tetap ringan (sekitar 40–100 KB).
2. Tambahkan entri konsep di `src/data/designs.ts` (slug, kategori, deskripsi, palet, tipografi, screenshot lengkap dengan `src` dan `preview`, serta pesan WhatsApp).
3. Halaman galeri, detail, section “Pilihan lain”, dan tampilan unggulan di beranda akan mengikuti data tersebut secara otomatis. Galeri detail memakai gambar `preview` sebagai kartu ringkas dan memuat `src` ukuran penuh hanya saat diklik, sehingga screenshot yang sangat panjang tidak memanjangkan halaman.
4. Jangan menampilkan data demo sebagai klien atau proyek nyata. Jika screenshot memuat nama perusahaan atau angka contoh, wajib beri label data contoh, samarkan nomor kontak fiktif, dan jangan gunakan kontak fiktif pada tombol CTA.

### Halaman Lokal Baru

1. Tambahkan konfigurasi kota di `src/config/LocalPage.ts`.
2. Buat halaman di `src/pages/` mengikuti pola halaman lokal yang sudah ada, termasuk FAQ spesifik dan tautan internal yang relevan.
3. Jangan menyalin konten antar-kota secara mentah; pastikan konteks area dan kebutuhan lokalnya benar-benar berbeda.

## SEO dan Pengukuran

- Metadata global, canonical, Open Graph/Twitter, analytics, dan schema dasar diatur di `src/layouts/BaseLayout.astro`.
- Schema JSON-LD dibuat di `src/config/Schema.ts` dan komponen terkait: `Organization`, `ProfessionalService`, `WebSite`, `WebPage`, `Service`, `BreadcrumbList`, `BlogPosting`, dan `FAQPage`.
- `public/robots.txt` sudah menautkan sitemap; sitemap dibuat otomatis saat build.
- Google Analytics 4 dimuat saat idle dengan fallback timeout; event `whatsapp_click` dan `contact_form_submit` dipakai untuk mengukur konversi.
- Semua klaim layanan dan harga mengacu pada data di `src/data/`; tidak ada jaminan peringkat SEO.
- Checklist pemantauan Search Console, Bing, GBP, konten, dan KPI ada di [`docs/seo-operations.md`](docs/seo-operations.md).

## Build dan Deployment

```bash
npm run build
```

Hasil build statis berada di `dist/`. Konfigurasikan platform hosting dengan:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node.js:** `>=22.23.4`

Proyek sudah menyertakan `vercel.json` dengan `trailingSlash: true`, serta integrasi Vercel Analytics dan Speed Insights. Situs juga dapat di-deploy ke hosting statis lain yang mendukung output `dist/` dan halaman `404.html`.

## Prinsip Konten

- Hanya gunakan proyek, angka, klien, dan pencapaian yang nyata.
- Harga dan fitur harus konsisten dengan `src/data/site.ts`.
- Jangan menambahkan testimoni, rating, atau statistik karangan.
- Gambar demo desain wajib diberi keterangan data contoh.
- Jangan menjanjikan peringkat SEO; fokus pada kejelasan informasi dan pengalaman pengunjung.

## Tautan

- Website: [webinovasion.com](https://webinovasion.com)
- Instagram: [@webinovasion](https://instagram.com/webinovasion)
- LinkedIn: [Rayhan Nurahman](https://www.linkedin.com/in/rayhan-nurahman-1b29a2300/)
- GitHub: [@Bakhri21](https://github.com/Bakhri21)

## Lisensi

Proyek privat. Kode sumber dan aset tidak boleh didistribusikan ulang atau digunakan secara komersial tanpa izin pemilik proyek.
