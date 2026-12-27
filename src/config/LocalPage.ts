export interface LocalPage {
  city: string;
  province: string;
  slug: string;
  title: string;
  description: string;
  badge: string;
  regionBadge?: string;
  hero: {
    title: string;
    subtitle: string;
    note?: string;
  };
  cta: {
    primary: {
      text: string;
      href: string;
    };
    secondary: {
      text: string;
      href: string;
    };
  };
  areas: readonly {
    heading: string;
    context: string;
    places: readonly string[];
  }[];
  benefitsHeading?: string;
  benefitsIntro?: string;
  benefits: readonly {
    title: string;
    description: string;
    icon: string;
  }[];
}

export const localPages = {
  bekasi: {
    city: "Bekasi",
    province: "Jawa Barat",
    slug: "jasa-pembuatan-website-bekasi",
    title: "Jasa Pembuatan Website Bekasi | Web Inovasion",
    description:
      "Jasa pembuatan website di Bekasi untuk perusahaan teknik, kontraktor, supplier, dan UMKM. Company profile, katalog, dan landing page. Konsultasi via WhatsApp.",
    badge: "Kota dan Kabupaten Bekasi",
    hero: {
      title: "Jasa Pembuatan Website Bekasi",
      subtitle:
        "Perusahaan teknik, kontraktor, dan supplier di Kota atau Kabupaten Bekasi dapat menampilkan layanan, kapabilitas, dan proyek melalui website. Saya juga melayani UMKM dengan paket Profil Bisnis.",
    },
    cta: {
      primary: {
        text: "Bahas Kebutuhan Website",
        href: "#contact",
      },
      secondary: {
        text: "Lihat Area Layanan",
        href: "#areas",
      },
    },
    areas: [
      {
        heading: "Kota Bekasi",
        context:
          "Untuk kontraktor, distributor, dan perusahaan jasa di Kota Bekasi, website dapat merangkum layanan, area kerja, dan kontak bisnis dalam satu tempat.",
        places: [
          "Pondok Gede",
          "Jatisampurna",
          "Pondok Melati",
          "Jatiasih",
          "Bantargebang",
          "Mustika Jaya",
          "Bekasi Timur",
          "Rawalumbu",
          "Bekasi Selatan",
          "Bekasi Barat",
          "Medan Satria",
          "Bekasi Utara",
        ],
      },
      {
        heading: "Kabupaten Bekasi",
        context:
          "Perusahaan industri, kontraktor, dan supplier di Kabupaten Bekasi dapat memakai company profile untuk menjelaskan kapabilitas serta proyek kepada calon mitra.",
        places: [
          "Babelan",
          "Bojongmangu",
          "Cabangbungin",
          "Cibarusah",
          "Cibitung",
          "Cikarang Barat",
          "Cikarang Pusat",
          "Cikarang Selatan",
          "Cikarang Timur",
          "Cikarang Utara",
          "Karangbahagia",
          "Kedungwaringin",
          "Muaragembong",
          "Pebayuran",
          "Serang Baru",
          "Setu",
          "Sukakarya",
          "Sukatani",
          "Sukawangi",
          "Tambelang",
          "Tambun Selatan",
          "Tambun Utara",
          "Tarumajaya",
        ],
      },
      {
        heading: "Kawasan industri",
        context:
          "Supplier dan penyedia jasa di kawasan industri dapat menampilkan spesialisasi, sertifikasi, produk, dan proyek agar calon mitra lebih mudah menilai kecocokan.",
        places: ["Jababeka", "Delta Silicon", "Kawasan Hyundai", "Lippo Cikarang", "EJIP", "MM2100"],
      },
    ],
    benefits: [
      {
        icon: "rocket",
        title: "SEO teknis dasar",
        description:
          "Halaman memakai judul, deskripsi, heading, canonical, dan sitemap yang bisa dibaca mesin pencari. Ini fondasi teknis, bukan jaminan peringkat.",
      },
      {
        icon: "search",
        title: "Struktur halaman terarah",
        description:
          "Susun informasi layanan, produk, dan kontak agar calon pelanggan tahu langkah berikutnya.",
      },
      {
        icon: "smartphone",
        title: "Nyaman dibuka di ponsel",
        description:
          "Tampilan menyesuaikan layar ponsel dan desktop, termasuk tombol kontak yang mudah ditemukan.",
      },
      {
        icon: "shield",
        title: "Biaya dan fitur dibahas di awal",
        description:
          "Pilih salah satu paket utama atau diskusikan kebutuhan di luar lingkup paket. Fitur ditetapkan sebelum pengerjaan.",
      },
      {
        icon: "code",
        title: "Kontak langsung ke WhatsApp",
        description:
          "Pengunjung dapat menghubungi bisnis melalui tombol WhatsApp atau formulir pada website.",
      },
      {
        icon: "headset",
        title: "Dukungan mengikuti paket",
        description:
          "Revisi, garansi, dan pemeliharaan dijelaskan pada paket atau kesepakatan proyek.",
      },
    ],
  },
  cikarang: {
    city: "Cikarang",
    province: "Jawa Barat",
    slug: "jasa-pembuatan-website-cikarang",
    title: "Jasa Pembuatan Website Cikarang | Web Inovasion",
    description:
      "Jasa pembuatan website Cikarang untuk supplier, kontraktor, manufaktur, dan jasa industri di kawasan Jababeka, EJIP, Delta Silicon, Deltamas, dan Hyundai.",
    badge: "Cikarang & Kawasan Industri",
    regionBadge: "Kabupaten Bekasi",
    hero: {
      title: "Jasa Pembuatan Website Cikarang",
      subtitle:
        "Supplier, kontraktor, perusahaan manufaktur, dan penyedia jasa industri di Cikarang membutuhkan website yang menjelaskan kapabilitas, spesifikasi produk, dan jalur permintaan penawaran kepada calon mitra B2B.",
      note: "Konsultasi awal bisa melalui WhatsApp. Koordinasi proyek dapat dilakukan online untuk perusahaan di kawasan industri Cikarang dan sekitarnya.",
    },
    cta: {
      primary: {
        text: "Bahas Kebutuhan Website",
        href: "#contact",
      },
      secondary: {
        text: "Lihat Area Layanan",
        href: "#areas",
      },
    },
    areas: [
      {
        heading: "Kawasan industri Cikarang",
        context:
          "Supplier, kontraktor, dan penyedia jasa di Jababeka, EJIP, Delta Silicon, Deltamas, hingga kawasan Hyundai perlu menjelaskan kapabilitas dan kesiapan kerja kepada tim procurement serta calon mitra.",
        places: ["Jababeka", "EJIP", "Delta Silicon", "Deltamas", "Kawasan Hyundai"],
      },
      {
        heading: "Cikarang dan sekitarnya",
        context:
          "Perusahaan manufaktur dan jasa industri di Cikarang Pusat, Cikarang Utara, Cikarang Selatan, Cikarang Barat, hingga Cikarang Timur dapat memakai company profile untuk merangkum layanan, produk, dan pengalaman proyek.",
        places: [
          "Cikarang Pusat",
          "Cikarang Utara",
          "Cikarang Selatan",
          "Cikarang Barat",
          "Cikarang Timur",
        ],
      },
      {
        heading: "Pelaku usaha B2B",
        context:
          "Supplier komponen, kontraktor, penyedia jasa perawatan, serta perusahaan manufaktur dapat memakai katalog dan formulir permintaan penawaran agar pertanyaan calon mitra lebih terarah.",
        places: ["Supplier", "Kontraktor", "Manufaktur", "Jasa industri"],
      },
    ],
    benefitsHeading: "Masalah B2B di Cikarang yang dibantu website",
    benefitsIntro:
      "Calon mitra industri jarang mengambil keputusan hanya dari satu pesan WhatsApp. Website membantu merapikan informasi teknis, katalog, dan jalur penawaran yang dibutuhkan tim procurement.",
    benefits: [
      {
        icon: "search",
        title: "Produk dan spesifikasi lebih mudah dinilai",
        description:
          "Katalog disusun berdasarkan kategori dan kolom yang disepakati sehingga calon pembeli bisa memahami produk sebelum mengirim pertanyaan.",
      },
      {
        icon: "shield",
        title: "Kapabilitas dan dokumen perusahaan tersaji rapi",
        description:
          "Company profile memuat profil, layanan, pengalaman proyek, serta legalitas atau sertifikasi yang memang dimiliki dan sudah siap dipublikasikan.",
      },
      {
        icon: "rocket",
        title: "Jalur permintaan penawaran lebih terarah",
        description:
          "Formulir atau tombol WhatsApp pada halaman produk membantu tim procurement mengirim kebutuhan tanpa harus menjelaskan ulang profil perusahaan.",
      },
      {
        icon: "code",
        title: "Menjadi tautan resmi saat mengirim penawaran",
        description:
          "Tim sales dan teknis dapat membagikan satu URL yang menjelaskan layanan, produk, dan kontak, bukan lampiran PDF yang versinya bisa berbeda.",
      },
      {
        icon: "smartphone",
        title: "Bisa dibuka dari lapangan",
        description:
          "Tampilan responsif memudahkan calon mitra membuka profil dan katalog dari ponsel, baik di kantor maupun saat mengunjungi proyek.",
      },
      {
        icon: "headset",
        title: "Katalog dapat dikelola lewat dashboard",
        description:
          "Untuk lini produk yang perlu diperbarui sendiri, paket Katalog dengan Dashboard menyediakan satu jenis katalog dan akun admin sesuai lingkup yang disepakati.",
      },
    ],
  },
  tambun: {
    city: "Tambun",
    province: "Jawa Barat",
    slug: "jasa-pembuatan-website-tambun",
    title: "Jasa Pembuatan Website Tambun | Web Inovasion",
    description:
      "Jasa pembuatan website Tambun untuk UMKM, distributor, dan perusahaan jasa di Tambun Selatan, Tambun Utara, Grand Wisata, hingga MM2100.",
    badge: "Tambun Selatan & Tambun Utara",
    regionBadge: "Kabupaten Bekasi",
    hero: {
      title: "Jasa Pembuatan Website Tambun",
      subtitle:
        "UMKM yang naik kelas, distributor, dan perusahaan jasa di Tambun Selatan, Tambun Utara, sekitar Grand Wisata, hingga penyedia layanan kawasan MM2100 dapat memiliki website yang memperjelas produk, layanan, dan jalur pemesanan.",
      note: "Konsultasi awal bisa melalui WhatsApp. Kebutuhan dan ruang lingkup dibahas sebelum pengerjaan, termasuk untuk bisnis di Tambun dan sekitarnya.",
    },
    cta: {
      primary: {
        text: "Bahas Kebutuhan Website",
        href: "#contact",
      },
      secondary: {
        text: "Lihat Area Layanan",
        href: "#areas",
      },
    },
    areas: [
      {
        heading: "Tambun Selatan",
        context:
          "Kawasan Grand Wisata dan sekitarnya mempertemukan usaha lokal, distributor, dan penyedia jasa yang perlu menjelaskan produk atau layanan secara jelas kepada pelanggan maupun mitra usaha.",
        places: ["Tambun Selatan", "Grand Wisata"],
      },
      {
        heading: "Tambun Utara",
        context:
          "UMKM, toko, distributor, dan perusahaan jasa di Tambun Utara dapat memakai website untuk menampilkan profil, daftar produk atau layanan, serta kontak resmi yang mudah dibagikan.",
        places: ["Tambun Utara"],
      },
      {
        heading: "Layanan untuk MM2100",
        context:
          "Bisnis yang melayani kebutuhan kawasan industri MM2100, seperti supplier, penyedia jasa, dan distributor, membutuhkan halaman yang merangkum lingkup layanan dan kontak untuk calon pelanggan korporat.",
        places: ["MM2100", "Cibitung", "Tambun"],
      },
    ],
    benefitsHeading: "Yang biasanya dibutuhkan bisnis di Tambun",
    benefitsIntro:
      "Saat usaha mulai dikenal lebih luas dari lingkungan sekitar, calon pelanggan mencari informasi yang sama di lebih dari satu tempat. Website membantu menyatukan profil, produk, dan kontak agar tidak tercecer di chat atau media sosial.",
    benefits: [
      {
        icon: "rocket",
        title: "Naik kelas dengan profil yang lebih meyakinkan",
        description:
          "Untuk UMKM yang mulai menerima pesanan dari luar lingkungan sekitar, website menjadi halaman resmi yang menjelaskan siapa usaha Anda dan apa yang ditawarkan.",
      },
      {
        icon: "search",
        title: "Daftar produk dan layanan tidak tercecer",
        description:
          "Distributor dan toko dapat merapikan kategori produk, sementara perusahaan jasa dapat menjelaskan jenis layanan dalam halaman yang mudah dipahami.",
      },
      {
        icon: "smartphone",
        title: "Pelanggan lebih mudah menghubungi",
        description:
          "Tombol WhatsApp dan formulir kontak mengarahkan calon pelanggan ke jalur pemesanan yang jelas, baik dari ponsel maupun desktop.",
      },
      {
        icon: "shield",
        title: "Informasi usaha konsisten dibagikan",
        description:
          "Satu tautan resmi dapat dipakai di bio media sosial, katalog WhatsApp, atau kartu nama, sehingga nama, layanan, dan kontak tidak berbeda-beda.",
      },
      {
        icon: "code",
        title: "Paket ringkas sesuai tahap usaha",
        description:
          "Profil Bisnis cocok untuk usaha yang baru memulai kehadiran online, sedangkan Company Profile memberi ruang lebih untuk layanan, produk, dan proyek.",
      },
      {
        icon: "headset",
        title: "Lingkup dan biaya dibahas di awal",
        description:
          "Pilih paket atau diskusikan kebutuhan di luar paket. Fitur, revisi, dan biaya disepakati sebelum pengerjaan agar hasilnya sesuai kebutuhan.",
      },
    ],
  },
  babelan: {
    city: "Babelan",
    province: "Jawa Barat",
    slug: "jasa-pembuatan-website-babelan",
    title: "Jasa Pembuatan Website Babelan | Web Inovasion",
    description:
      "Jasa pembuatan website Babelan untuk UMKM, toko, bengkel, kontraktor lokal, dan bisnis jasa. Bisa diskusi dan bertemu langsung karena satu area.",
    badge: "Babelan, Kabupaten Bekasi",
    regionBadge: "Kabupaten Bekasi",
    hero: {
      title: "Jasa Pembuatan Website Babelan",
      subtitle:
        "UMKM, toko, bengkel, kontraktor lokal, dan penyedia jasa di Babelan dapat memiliki website yang menjelaskan usaha serta memudahkan pelanggan menghubungi. Karena basis kerja saya juga di Babelan, diskusi dan pertemuan langsung lebih mudah diatur.",
      note: "Diskusi bisa dimulai via WhatsApp, lalu pertemuan langsung di Babelan dan sekitarnya dapat diatur sesuai jadwal.",
    },
    cta: {
      primary: {
        text: "Bahas Kebutuhan Website",
        href: "#contact",
      },
      secondary: {
        text: "Lihat Area Layanan",
        href: "#areas",
      },
    },
    areas: [
      {
        heading: "Babelan",
        context:
          "UMKM, toko, bengkel, dan penyedia jasa di Babelan bisa memakai website untuk menampilkan layanan, produk, lokasi, dan kontak resmi yang mudah dibagikan kepada pelanggan.",
        places: ["Babelan", "Kabupaten Bekasi"],
      },
      {
        heading: "Sekitar Babelan",
        context:
          "Bisnis di wilayah sekitar Babelan yang membutuhkan koordinasi lebih dekat dapat memanfaatkan pertemuan langsung untuk membahas materi, struktur halaman, dan revisi.",
        places: ["Tambun Utara", "Tarumajaya"],
      },
      {
        heading: "Pelaku usaha lokal",
        context:
          "Kontraktor lokal dapat menunjukkan lingkup pekerjaan dan foto proyek, sementara UMKM, toko, bengkel, dan penyedia jasa dapat memulai dari halaman profil yang ringkas.",
        places: ["UMKM", "Toko", "Bengkel", "Kontraktor lokal", "Jasa"],
      },
    ],
    benefitsHeading: "Keunggulan bisnis lokal di Babelan",
    benefitsIntro:
      "Banyak usaha di Babelan tumbuh dari kepercayaan mulut ke mulut. Website membantu calon pelanggan mengecek layanan dan menghubungi Anda tanpa harus bertanya ulang, sementara diskusi proyek bisa dilakukan lebih dekat.",
    benefits: [
      {
        icon: "headset",
        title: "Diskusi dan bertemu langsung satu area",
        description:
          "Karena basis kerja saya di Babelan, kebutuhan website bisa dibahas lebih dekat. Pertemuan langsung dapat diatur sesuai jadwal tanpa harus melewati perantara.",
      },
      {
        icon: "rocket",
        title: "Tautan resmi untuk usaha yang mulai dikenal",
        description:
          "Website menjadi alamat online yang bisa dikirim ke calon pelanggan, ditempel di bio media sosial, atau dibagikan lewat WhatsApp.",
      },
      {
        icon: "search",
        title: "Layanan toko dan bengkel jelas sebelum pelanggan datang",
        description:
          "Jenis layanan, produk, jam buka, dan lokasi usaha dapat dirangkum agar pelanggan tahu apa yang dicari sebelum menghubungi atau berkunjung.",
      },
      {
        icon: "shield",
        title: "Kontraktor lokal menunjukkan pengalaman kerja",
        description:
          "Company Profile dapat memuat layanan, foto proyek, dan informasi kontak. Materi pekerjaan yang ditampilkan berasal dari data yang Anda siapkan dan izinkan.",
      },
      {
        icon: "smartphone",
        title: "Paket ringkas untuk UMKM dan toko",
        description:
          "Paket Profil Bisnis hingga 3 halaman cocok untuk usaha lokal yang membutuhkan halaman profil, layanan atau produk, dan kontak tanpa lingkup yang terlalu besar.",
      },
      {
        icon: "code",
        title: "Bisa dikembangkan saat kebutuhan bertambah",
        description:
          "Saat usaha membutuhkan katalog yang dikelola sendiri atau halaman lain, lingkupnya dapat didiskusikan sebagai tahap berikutnya.",
      },
    ],
  },
  jakarta: {
    city: "Jakarta",
    province: "DKI Jakarta",
    slug: "jasa-pembuatan-website-jakarta",
    title: "Jasa Pembuatan Website Jakarta | Web Inovasion",
    description:
      "Jasa pembuatan website Jakarta untuk perusahaan teknik, kontraktor, supplier, distributor, dan usaha jasa. Company profile, katalog, serta landing page.",
    badge: "DKI Jakarta",
    hero: {
      title: "Jasa Pembuatan Website Jakarta",
      subtitle:
        "Perusahaan teknik, kontraktor, supplier, distributor, dan usaha jasa di Jakarta dapat menampilkan kapabilitas, produk, proyek, dan kontak melalui website yang terarah.",
      note: "Basis kerja saya di Babelan, Kabupaten Bekasi. Konsultasi dan koordinasi proyek dapat dilakukan online; pertemuan langsung dibahas sesuai kebutuhan dan jadwal.",
    },
    cta: {
      primary: { text: "Bahas Kebutuhan Website", href: "#contact" },
      secondary: { text: "Lihat Cakupan Jakarta", href: "#areas" },
    },
    areas: [
      {
        heading: "Jakarta Pusat dan Jakarta Selatan",
        context:
          "Perusahaan jasa, konsultan, dan penyedia layanan profesional dapat memakai website untuk menjelaskan lingkup layanan, profil tim, dan cara mengajukan kebutuhan.",
        places: ["Jakarta Pusat", "Jakarta Selatan"],
      },
      {
        heading: "Jakarta Barat dan Jakarta Utara",
        context:
          "Supplier, distributor, dan bisnis perdagangan dapat merapikan kategori produk, spesifikasi, serta jalur pertanyaan calon pembeli dalam katalog online.",
        places: ["Jakarta Barat", "Jakarta Utara"],
      },
      {
        heading: "Jakarta Timur",
        context:
          "Kontraktor dan perusahaan teknik dapat merangkum kapabilitas, layanan, pengalaman proyek yang dapat dipublikasikan, dan kontak untuk permintaan penawaran.",
        places: ["Jakarta Timur"],
      },
    ],
    benefitsHeading: "Website untuk kebutuhan bisnis di Jakarta",
    benefitsIntro:
      "Calon klien dan mitra perlu memahami penawaran sebelum menghubungi perusahaan. Website membantu menyajikan informasi yang konsisten, dari profil hingga jalur permintaan penawaran.",
    benefits: [
      {
        icon: "search",
        title: "Kapabilitas perusahaan lebih mudah ditinjau",
        description:
          "Company profile dapat merangkum layanan, keahlian, pengalaman proyek, dan informasi perusahaan berdasarkan materi yang Anda sediakan.",
      },
      {
        icon: "code",
        title: "Katalog produk lebih teratur",
        description:
          "Supplier dan distributor dapat menyusun produk beserta spesifikasi dan jalur pertanyaan dalam katalog yang mudah dibagikan.",
      },
      {
        icon: "smartphone",
        title: "Informasi nyaman dibuka dari ponsel",
        description:
          "Tampilan responsif membantu calon klien membaca layanan dan menghubungi bisnis dari ponsel maupun desktop.",
      },
      {
        icon: "shield",
        title: "Satu rujukan resmi untuk tim",
        description:
          "Tim dapat membagikan satu alamat website untuk profil, layanan, produk, proyek, dan kontak perusahaan.",
      },
      {
        icon: "rocket",
        title: "Jalur permintaan penawaran lebih jelas",
        description:
          "Formulir atau tombol WhatsApp dapat membantu calon klien menyampaikan kebutuhan dengan konteks yang lebih lengkap.",
      },
      {
        icon: "headset",
        title: "Koordinasi proyek dapat dilakukan online",
        description:
          "Diskusi kebutuhan dan materi dapat berlangsung online. Pertemuan langsung dapat dibahas sesuai lokasi dan jadwal.",
      },
    ],
  },
} as const;

export type LocalPageKey = keyof typeof localPages;

export const localAreaLinks = [
  {
    slug: "jasa-pembuatan-website-bekasi",
    name: "Bekasi",
    description:
      "Perusahaan teknik, kontraktor, supplier, dan UMKM di Kota dan Kabupaten Bekasi.",
  },
  {
    slug: "jasa-pembuatan-website-cikarang",
    name: "Cikarang",
    description:
      "Supplier, kontraktor, manufaktur, dan jasa industri di kawasan industri Cikarang.",
  },
  {
    slug: "jasa-pembuatan-website-tambun",
    name: "Tambun",
    description:
      "UMKM, distributor, dan perusahaan jasa di Tambun Selatan, Tambun Utara, dan sekitarnya.",
  },
  {
    slug: "jasa-pembuatan-website-babelan",
    name: "Babelan",
    description:
      "UMKM, toko, bengkel, kontraktor lokal, dan bisnis jasa di Babelan dan sekitarnya.",
  },
  {
    slug: "jasa-pembuatan-website-jakarta",
    name: "Jakarta",
    description:
      "Company profile, katalog, dan landing page untuk perusahaan teknik, kontraktor, supplier, distributor, dan usaha jasa di DKI Jakarta.",
  },
] as const;
