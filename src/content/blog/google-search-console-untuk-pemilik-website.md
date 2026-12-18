---
title: 'Google Search Console untuk Pemilik Website: Mulai dari Mana'
description: 'Cara memakai Google Search Console untuk memastikan website terindeks, mengirim sitemap, melihat kata kunci, dan menemukan error tanpa istilah teknis.'
pubDate: 2026-12-09
cover: '/assets/images/blog/google-search-console-untuk-pemilik-website.png'
author: Rayhan Nurahman
category: Panduan
tags:
  - google search console
  - SEO
  - website perusahaan
---

Google Search Console (GSC) adalah alat gratis dari Google yang menunjukkan bagaimana website Anda muncul di pencarian dan apakah ada masalah teknis. Banyak pemilik bisnis sudah punya website, tetapi belum pernah membuka GSC. Padahal di sanalah terlihat apakah halaman benar-benar terindeks, kata kunci apa yang mendatangkan pengunjung, dan halaman mana yang error.

Panduan ini untuk pemilik website, bukan hanya developer.

## 1. Verifikasi kepemilikan

Buka `search.google.com/search-console`, tambahkan properti, lalu pilih salah satu cara verifikasi:

- **Domain property** lewat catatan DNS. Cara ini mencakup semua subdomain dan protokol, tetapi perlu akses pengaturan DNS.
- **URL prefix** lewat file HTML atau meta tag. Cara ini biasanya lebih mudah jika Anda punya akses ke kode website.

Jika developer yang mengelola website, minta mereka memasang meta verifikasi atau memberikan akses DNS. Jangan berhenti di "sudah didaftarkan" tanpa memastikan propertinya benar-benar aktif.

## 2. Kirim sitemap

Sitemap adalah daftar halaman website. Di menu **Sitemaps**, masukkan alamat sitemap Anda, misalnya:

```text
https://webinovasion.com/sitemap-index.xml
```

Untuk website ini, file tersebut dibuat otomatis saat build. Setelah dikirim, Google akan memprosesnya. Status "Success" berarti file terbaca, bukan berarti semua halaman langsung terindeks.

## 3. Cek apakah halaman sudah terindeks

Gunakan **URL Inspection** di bagian atas. Masukkan satu URL penting, misalnya beranda atau halaman layanan, lalu lihat:

- apakah URL sudah di index,
- kapan terakhir di-crawl,
- apakah canonical yang dipilih sesuai,
- apakah ada masalah seluler.

Tombol **Request indexing** bisa dipakai untuk halaman baru, tetapi kuotanya terbatas. Untuk website kecil, mengirim sitemap dan menunggu biasanya cukup.

## 4. Pahami laporan Performa

Laporan ini menampilkan empat angka:

- **Klik**: jumlah kunjungan dari pencarian.
- **Impresi**: berapa kali halaman muncul di hasil pencarian.
- **CTR**: persentase impresi yang menjadi klik.
- **Posisi**: rata-rata posisi di hasil pencarian.

Jangan hanya melihat posisi rata-rata. Lebih berguna memfilter query yang mengandung nama brand, lalu membandingkannya dengan query non-brand. Query non-brand adalah calon pelanggan yang belum mengenal Anda.

Dari daftar query, cari yang:

- impresinya tinggi tetapi CTR rendah, mungkin judul atau deskripsi halaman perlu diperbaiki,
- posisinya di halaman kedua atau ketiga, mungkin topik itu layak diperdalam,
- sudah relevan dengan layanan, tetapi halamannya kurang jelas.

## 5. Baca laporan Indexing

Di menu **Pages**, perhatikan status seperti:

- **Not found (404)**: halaman dihapus atau tautan salah. Perbaiki tautan atau buat redirect.
- **Server error (5xx)**: masalah hosting atau kode.
- **Duplicate, Google chose different canonical**: ada versi halaman yang mirip.
- **Crawled - currently not indexed**: Google sudah membaca tetapi belum memilih untuk menampilkan. Sering karena konten tipis atau kurang unik.
- **Alternate page with proper canonical tag**: biasanya normal jika memang ada versi duplikat.

Jika website baru dan halaman belum terindeks, periksa dulu apakah halamannya memang layak ditampilkan: konten unik, jelas, dan saling bertaut.

## 6. Core Web Vitals

Laporan ini menilai pengalaman pengguna, terutama di HP. Tiga metrik utamanya:

- **LCP**: seberapa cepat konten utama tampil.
- **INP**: seberapa cepat halaman merespons interaksi.
- **CLS**: apakah tata letak bergeser saat halaman dimuat.

Perbaikan teknis biasanya lebih efektif daripada mengubah teks: kompres gambar, kurangi script yang tidak perlu, dan pastikan ukuran elemen media ditentukan.

## 7. Ritme bulanan yang cukup

Luangkan 15-30 menit setiap bulan:

1. Cek laporan Pages untuk error baru.
2. Lihat 10 query teratas dan 10 halaman teratas.
3. Catat satu halaman yang perlu diperbarui.
4. Pastikan sitemap masih diproses.
5. Cek Core Web Vitals.
6. Bandingkan dengan bulan sebelumnya.

Catatan sederhana sudah cukup. Yang penting keputusannya: memperbaiki halaman, menulis artikel baru, atau memperbarui konten lama.

## 8. Yang sebaiknya tidak dilakukan

- Mengirim URL berulang kali tanpa perubahan.
- Menyimpulkan kegagalan dari fluktuasi satu atau dua hari.
- Berhenti hanya karena posisi rata-rata turun; bisa jadi lebih banyak query baru masuk.
- Menyalin meta description ke semua halaman.
- Membeli backlink atau mengisi komentar spam.

GSC menunjukkan data, bukan strategi. Keputusan tetap datang dari siapa pelanggan Anda dan apa yang mereka cari.

## Mulai dari mana

Untuk website perusahaan yang baru tayang, urutannya:

1. Verifikasi properti.
2. Kirim sitemap.
3. Periksa beranda dan satu halaman layanan lewat URL Inspection.
4. Tunggu 1-2 minggu, lalu lihat laporan Performa.
5. Cek error di laporan Pages.

Jika domain dan hosting belum beres, mulai dari [6 pertanyaan sebelum memesan website](/blog/pertanyaan-sebelum-pesan-website-domain-hosting/). Untuk hal yang perlu dicek sebelum tayang, ada [checklist 12 poin](/blog/checklist-sebelum-website-tayang/). Dan jika Anda ingin struktur SEO dasar dipasang dari awal, lihat [jasa website company profile](/jasa-website-company-profile/) atau diskusikan kebutuhan lewat [halaman kontak](/#contact).
