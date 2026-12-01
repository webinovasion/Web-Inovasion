# Web Inovasion

Website resmi Web Inovasion, studio pengembangan website untuk bisnis, perusahaan teknik, kontraktor, dan supplier. Dibangun dengan Astro dan Tailwind CSS, lalu dirender sebagai situs statis.

## Teknologi

- Astro 6
- TypeScript
- Tailwind CSS 3
- Astro Content Collections untuk artikel Markdown
- `@astrojs/sitemap` untuk sitemap
- Vercel Analytics dan Speed Insights

## Menjalankan proyek

Persyaratan: Node.js `>=22.12` dan npm.

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Astro (biasanya `http://localhost:4321`).

Perintah lain:

```bash
npm run build    # membuat situs produksi di dist/
npm run preview  # melihat hasil build secara lokal
```

## Struktur penting

```text
src/
├── components/       # Komponen halaman dan navigasi
├── config/           # Schema dan konfigurasi halaman lokal
├── content/
│   └── blog/         # Artikel blog Markdown
├── content.config.ts # Skema Content Collection
├── data/             # Data situs, layanan, dan proyek
├── layouts/          # BaseLayout
├── pages/            # Rute Astro, termasuk blog dan 404
└── styles/           # CSS global dan konfigurasi Tailwind
public/
└── assets/images/    # Gambar yang disajikan langsung oleh situs
```

## Mengelola artikel blog

Buat file `.md` di `src/content/blog/`. Nama file menjadi slug URL, misalnya `panduan-website.md` tersedia di `/blog/panduan-website/`.

Contoh frontmatter:

```md
---
title: 'Judul artikel'
description: 'Ringkasan artikel untuk halaman blog dan metadata mesin pencari.'
pubDate: 2026-11-29
updatedDate: 2026-11-30 # opsional
author: Nama Penulis
category: Panduan
tags:
  - website bisnis
  - persiapan
cover: /assets/images/blog/gambar-artikel.webp # opsional
draft: false # true akan menyembunyikan artikel dari situs
---

Tulis isi artikel menggunakan Markdown.
```

`title`, `description`, dan `pubDate` wajib diisi. Metadata lain memiliki nilai bawaan atau opsional. Astro memvalidasi frontmatter saat sinkronisasi konten/build; jika nilainya tidak sesuai skema, periksa pesan error dan perbaiki frontmatter artikel tersebut. Artikel dengan `pubDate` di masa depan baru muncul setelah situs dibangun ulang pada atau setelah tanggal tersebut.

## Penanganan error

- `src/pages/404.astro` adalah halaman untuk alamat yang tidak ditemukan. Pada deployment statis, pastikan platform hosting menggunakan output `404.html` dari build.
- Pencarian blog menampilkan pesan ketika tidak ada artikel yang cocok; jika koleksi belum berisi artikel publik, halaman menampilkan keadaan kosong.
- Tombol bagikan artikel mencoba fitur berbagi browser, lalu menyalin URL. Jika kedua cara tidak tersedia, tombol menampilkan pesan kegagalan.
- Artikel dengan `draft: true` tidak dibuat sebagai halaman publik dan tidak muncul di daftar blog.
- Situs saat ini dirender statis (output `static` adalah default Astro). Karena tidak ada server aplikasi yang berjalan saat pengunjung membuka situs, halaman error HTTP 500 saat runtime tidak berlaku. Kegagalan build/deployment perlu diperiksa pada log platform.

## Konfigurasi situs

- Domain, identitas, kontak, navigasi, dan data layanan: `src/data/site.ts`.
- Metadata global, canonical, Open Graph, Analytics, dan schema dasar: `src/layouts/BaseLayout.astro`.
- Schema terstruktur: `src/config/Schema.ts`.
- Domain publik untuk sitemap: `site` pada `astro.config.mjs`.

## Build dan deployment

Jalankan `npm run build`; hasil situs statis berada di `dist/`. Konfigurasikan platform hosting dengan perintah build `npm run build` dan direktori output `dist`. Astro membuat halaman 404 khusus dari `src/pages/404.astro`.

## Lisensi

Proyek privat. Kode sumber dan aset tidak boleh didistribusikan ulang atau digunakan secara komersial tanpa izin pemilik proyek.
