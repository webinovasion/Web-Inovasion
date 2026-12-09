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

Persyaratan: Node.js `>=22.23.4` dan npm.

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
├── components/       # Komponen halaman, blog, proyek, dan navigasi
├── config/           # Schema dan konfigurasi halaman lokal
├── content/
│   └── blog/         # Artikel blog Markdown
├── content.config.ts # Skema Content Collection
├── data/             # Data situs, layanan, dan proyek
├── layouts/          # BaseLayout
├── pages/            # Rute Astro: layanan, proyek, blog, lokal, dan 404
├── styles/           # CSS global dan konfigurasi Tailwind
└── utils/            # Helper slug, pengambilan artikel, dan relasi blog
public/
└── assets/images/    # Gambar yang disajikan langsung oleh situs
```

Rute utama:

- `/` beranda
- `/layanan/[slug]/` empat halaman layanan
- `/proyek/` dan `/proyek/[slug]/` arsip serta studi kasus proyek
- `/blog/`, `/blog/[id]/`, `/blog/kategori/[category]/`, dan `/blog/tag/[tag]/`
- `/jasa-pembuatan-website-bekasi/` halaman layanan lokal
- `/tentang/` profil dan arah bisnis
- `/rss.xml` feed artikel

Halaman kategori dan tag blog dibuat otomatis dari artikel publik. Tag hanya dibuat jika dipakai minimal dua artikel.

## Mengelola artikel blog

Buat file `.md` di `src/content/blog/`. Nama file menjadi slug URL, misalnya `panduan-website.md` tersedia di `/blog/panduan-website/`.

Contoh frontmatter:

```md
---
title: 'Judul artikel'
description: 'Ringkasan artikel untuk halaman blog dan metadata mesin pencari.'
seoTitle: 'Judul pendek untuk hasil pencarian' # opsional
seoDescription: 'Deskripsi khusus mesin pencari' # opsional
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

`title`, `description`, dan `pubDate` wajib diisi. Metadata lain memiliki nilai bawaan atau opsional. `seoTitle` dan `seoDescription` dipakai untuk `<title>` dan meta description jika judul/deskripsi utama terlalu panjang. Astro memvalidasi frontmatter saat sinkronisasi konten/build; jika nilainya tidak sesuai skema, periksa pesan error dan perbaiki frontmatter artikel tersebut. Artikel dengan `pubDate` di masa depan baru muncul setelah situs dibangun ulang pada atau setelah tanggal tersebut.

Feed RSS tersedia di `/rss.xml` dan otomatis ditautkan dari setiap halaman melalui `<link rel="alternate">`.

## Penanganan error

- `src/pages/404.astro` adalah halaman untuk alamat yang tidak ditemukan. Pada deployment statis, pastikan platform hosting menggunakan output `404.html` dari build.
- Pencarian blog menampilkan pesan ketika tidak ada artikel yang cocok; jika koleksi belum berisi artikel publik, halaman menampilkan keadaan kosong.
- Tombol bagikan artikel mencoba fitur berbagi browser, lalu menyalin URL. Jika kedua cara tidak tersedia, tombol menampilkan pesan kegagalan.
- Artikel dengan `draft: true` tidak dibuat sebagai halaman publik dan tidak muncul di daftar blog.
- Situs saat ini dirender statis (output `static` adalah default Astro). Karena tidak ada server aplikasi yang berjalan saat pengunjung membuka situs, halaman error HTTP 500 saat runtime tidak berlaku. Kegagalan build/deployment perlu diperiksa pada log platform.

## Konfigurasi situs

- Domain, identitas, kontak, navigasi, dan data layanan: `src/data/site.ts`.
- Isi halaman layanan: `src/data/services.ts`.
- Studi kasus proyek: `src/data/projects.ts`.
- Metadata global, canonical, Open Graph, Analytics, dan schema dasar: `src/layouts/BaseLayout.astro`.
- Schema terstruktur: `src/config/Schema.ts`.
- Domain publik untuk sitemap: `site` pada `astro.config.mjs`.

## SEO dan pengukuran

- Meta verifikasi Google Search Console dan Bing dibaca dari `.env` saat build. Salin `.env.example` menjadi `.env` dan isi nilainya jika verifikasi memakai meta tag.
- Checklist setup, pemantauan bulanan, peta klaster konten, dan KPI ada di `docs/seo-operations.md`.

## Build dan deployment

Jalankan `npm run build`; hasil situs statis berada di `dist/`. Konfigurasikan platform hosting dengan perintah build `npm run build` dan direktori output `dist`. Astro membuat halaman 404 khusus dari `src/pages/404.astro`.

## Lisensi

Proyek privat. Kode sumber dan aset tidak boleh didistribusikan ulang atau digunakan secara komersial tanpa izin pemilik proyek.
