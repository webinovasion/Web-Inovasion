# Operasional SEO Web Inovasion

Dokumen kerja untuk menjaga website tetap terindeks, konten tetap relevan, dan hasilnya bisa diukur. Bukan janji peringkat.

## Setup awal (sekali)

- [ ] Google Search Console: properti domain `webinovasion.com`, kirim `sitemap-index.xml`.
- [ ] Bing Webmaster Tools: daftarkan domain, kirim sitemap yang sama.
- [ ] Google Analytics 4 dan Vercel Speed Insights: pastikan event `whatsapp_click` dan `contact_form_submit` tercatat.
- [ ] Google Business Profile: kategori utama, alamat, nomor WhatsApp, jam kerja, foto, dan tautan website. Langkah lengkap: [checklist Google Business Profile](google-business-profile-checklist.md).
- [ ] Samakan nama, alamat, dan telepon (NAP) di website, GBP, Instagram, LinkedIn, dan direktori yang dipakai.
- [ ] Isi `.env` dari `.env.example` jika verifikasi memakai meta tag:
  - `PUBLIC_GOOGLE_SITE_VERIFICATION`
  - `PUBLIC_BING_SITE_VERIFICATION`
- [ ] Pastikan `www` dan non-`www` mengarah ke satu versi, serta `http` redirect ke `https`.
- [ ] Uji schema di Rich Results Test dan Schema Markup Validator.
- [ ] Ukur baseline: jumlah halaman terindeks, klik non-brand, CWV, dan jumlah lead WhatsApp.

## Ritme bulanan (15-30 menit)

1. **Search Console - Pages**
   - Periksa error 404, 5xx, dan status "Crawled - currently not indexed".
   - Perbaiki tautan rusak atau buat redirect jika halaman dipindahkan.
2. **Search Console - Performance**
   - Catat klik, impresi, CTR, dan posisi.
   - Pisahkan query brand dan non-brand.
   - Pilih satu halaman dengan impresi tinggi tetapi CTR rendah untuk diperbaiki judul/deskripsinya.
3. **Search Console - Core Web Vitals**
   - Catat URL yang gagal.
   - Prioritaskan LCP pada halaman beranda dan halaman layanan.
4. **Konten**
   - Perbarui satu artikel lama dengan data, contoh, atau tautan baru.
   - Pastikan tautan internal menuju halaman layanan yang relevan.
5. **GBP**
   - Cek pesan, ulasan, dan informasi yang berubah.
   - Unggah foto proyek baru jika ada.
6. **Lead**
   - Hitung klik WhatsApp dan formulir.
   - Catat asal halaman jika pelacakan memungkinkan.

Catat hasilnya dalam tabel sederhana: bulan, klik non-brand, query teratas, halaman teratas, lead, catatan.

## Ritme kuartalan (1-2 jam)

- Bandingkan performa per klaster: harga, company profile, katalog, kontraktor, domain/hosting, SEO lokal.
- Perbarui satu pillar/halaman layanan dengan pertanyaan yang berulang dari klien.
- Cek artikel yang kehilangan posisi atau tidak lagi relevan.
- Audit cepat:
  - judul dan meta description unik,
  - tidak ada halaman tipis tanpa tujuan,
  - tautan internal tidak menuju 404,
  - gambar cover/OG ada untuk artikel unggulan,
  - sitemap dan robots.txt benar.
- Tinjau kata kunci baru dari query GSC yang belum punya halaman.

## Peta klaster konten

| Klaster | Halaman layanan | Artikel pendukung |
| --- | --- | --- |
| Harga dan pemilihan jasa | `/#harga` | biaya website Bekasi, cara memilih jasa website, domain dan hosting |
| Company profile | `/jasa-website-company-profile/` | checklist persiapan, PDF atau website, halaman proyek |
| Kontraktor dan teknik | `/jasa-website-company-profile/`, `/layanan/company-profile/` (detail niche) | website kontraktor, workshop fabrikasi |
| Katalog supplier | `/layanan/katalog-dashboard/` | kapan perlu dashboard, deskripsi produk teknis |
| Profil bisnis/UMKM | `/layanan/profil-bisnis/` | website UMKM 3 halaman |
| Landing page dan lead | `/layanan/landing-page/` | formulir permintaan penawaran |
| SEO lokal | `/jasa-pembuatan-website-bekasi/`, `/jasa-pembuatan-website-jakarta/` | Google Business Profile, Google Search Console |
| Proses dan peluncuran | halaman layanan | berapa lama pembuatan website, checklist sebelum tayang |

Ide artikel berikutnya, pilih berdasarkan query GSC, bukan asal menulis:

- foto proyek untuk website kontraktor,
- struktur halaman layanan perusahaan teknik,
- apa yang harus dilakukan setelah website tayang,
- biaya tahun kedua website,
- cara memilih domain dan email bisnis,
- review website lama sebelum perbaikan.

## KPI yang dipantau

- klik dan impresi non-brand,
- jumlah halaman terindeks yang sehat,
- CTR rata-rata halaman layanan,
- Core Web Vitals lulus di HP,
- klik WhatsApp dan submit formulir,
- pertanyaan masuk dari GBP, WhatsApp, dan email.

Jangan memakai posisi rata-rata tunggal sebagai ukuran keberhasilan. Posisi bisa turun ketika impresi meluas ke query baru.

## Batasan yang harus dijaga

- Tidak menjanjikan peringkat atau jumlah lead.
- Tidak membuat halaman kota-kota massal tanpa konten unik (doorway pages).
- Tidak memakai ulasan atau metrik proyek yang belum disetujui klien.
- Tidak membeli backlink, komentar spam, atau mengisi ulasan palsu.
- Tidak menyalin artikel lain dan mengganti beberapa kalimat.
- Konten AI harus diedit, diverifikasi, dan diberi pengalaman nyata sebelum terbit.

## Alat

- Google Search Console, Bing Webmaster Tools
- Google Analytics 4, Vercel Speed Insights
- PageSpeed Insights, Lighthouse
- Rich Results Test, Schema Markup Validator
- Google Business Profile
- Opsional: Screaming Frog (audit crawl), Ahrefs/Serpstat (riset kata kunci)
