export interface LocalPage {

  city:string;

  province:string;

  slug:string;

  title:string;

  description:string;

  badge:string;

  hero:{
      title:string;
      subtitle:string;
  };

  cta:{
      primary:{
          text:string;
          href:string;
      };
      secondary:{
          text:string;
          href:string;
      };
  };

  areas: readonly {
    heading: string;
    context: string;
    places: readonly string[];
  }[];

  benefits: readonly {
      title:string;
      description:string;
      icon:string;
  }[];

}
export const localPages = {
  bekasi: {

    city: "Bekasi",

    province: "Jawa Barat",

    slug: "jasa-pembuatan-website-bekasi",

    title:
      "Jasa Pembuatan Website Bekasi | Web Inovasion",

    description:
      "Jasa pembuatan website di Bekasi untuk perusahaan teknik, kontraktor, supplier, dan UMKM. Company profile, katalog, dan landing page. Konsultasi via WhatsApp.",

    badge:
      "Kota dan Kabupaten Bekasi",

    hero: {

        title:
            "Jasa Pembuatan Website Bekasi",

        subtitle:
            "Perusahaan teknik, kontraktor, dan supplier di Kota atau Kabupaten Bekasi dapat menampilkan layanan, kapabilitas, dan proyek melalui website. Saya juga melayani UMKM dengan paket Profil Bisnis."

    },

    cta:{

        primary:{

            text:"Bahas Kebutuhan Website",

            href:"#contact"

        },

        secondary:{

            text:"Lihat Area Layanan",

            href:"#areas"

        }

    },

    areas: [
      {
        heading: "Kota Bekasi",
        context: "Untuk kontraktor, distributor, dan perusahaan jasa di Kota Bekasi, website dapat merangkum layanan, area kerja, dan kontak bisnis dalam satu tempat.",
        places: ["Pondok Gede", "Jatisampurna", "Pondok Melati", "Jatiasih", "Bantargebang", "Mustika Jaya", "Bekasi Timur", "Rawalumbu", "Bekasi Selatan", "Bekasi Barat", "Medan Satria", "Bekasi Utara"],
      },
      {
        heading: "Kabupaten Bekasi",
        context: "Perusahaan industri, kontraktor, dan supplier di Kabupaten Bekasi dapat memakai company profile untuk menjelaskan kapabilitas serta proyek kepada calon mitra.",
        places: ["Babelan", "Bojongmangu", "Cabangbungin", "Cibarusah", "Cibitung", "Cikarang Barat", "Cikarang Pusat", "Cikarang Selatan", "Cikarang Timur", "Cikarang Utara", "Karangbahagia", "Kedungwaringin", "Muaragembong", "Pebayuran", "Serang Baru", "Setu", "Sukakarya", "Sukatani", "Sukawangi", "Tambelang", "Tambun Selatan", "Tambun Utara", "Tarumajaya"],
      },
      {
        heading: "Kawasan industri",
        context: "Supplier dan penyedia jasa di kawasan industri dapat menampilkan spesialisasi, sertifikasi, produk, dan proyek agar calon mitra lebih mudah menilai kecocokan.",
        places: ["Jababeka", "Delta Silicon", "Kawasan Hyundai", "Lippo Cikarang", "EJIP", "MM2100"],
      },
    ],

    benefits:[

        {

            icon:"rocket",

            title:"SEO teknis dasar",

            description:"Halaman memakai judul, deskripsi, heading, canonical, dan sitemap yang bisa dibaca mesin pencari. Ini fondasi teknis, bukan jaminan peringkat."

        },

        {

            icon:"search",

            title:"Struktur halaman terarah",

            description:"Susun informasi layanan, produk, dan kontak agar calon pelanggan tahu langkah berikutnya."

        },

        {

            icon:"smartphone",

            title:"Nyaman dibuka di ponsel",

            description:"Tampilan menyesuaikan layar ponsel dan desktop, termasuk tombol kontak yang mudah ditemukan."

        },

        {

            icon:"shield",

            title:"Biaya dan fitur dibahas di awal",

            description:"Pilih salah satu paket utama atau diskusikan kebutuhan di luar lingkup paket. Fitur ditetapkan sebelum pengerjaan."

        },

        {

            icon:"code",

            title:"Kontak langsung ke WhatsApp",

            description:"Pengunjung dapat menghubungi bisnis melalui tombol WhatsApp atau formulir pada website."

        },

        {

            icon:"headset",

            title:"Dukungan mengikuti paket",

            description:"Revisi, garansi, dan pemeliharaan dijelaskan pada paket atau kesepakatan proyek."

        }

    ],

},
} as const;

export type LocalPageKey = keyof typeof localPages;
