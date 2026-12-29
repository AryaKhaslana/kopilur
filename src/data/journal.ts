export type JournalCategory = "Racikan" | "Ruang" | "Kebiasaan";

export interface JournalEntry {
  slug: string;
  title: string;
  category: JournalCategory;
  dateLabel: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  body: readonly string[];
  relatedMenuSlug?: string;
}

export const JOURNAL_ENTRIES: readonly JournalEntry[] = [
  {
    slug: "catatan-gula-aren-harian",
    title: "Di balik takaran gula aren di Kopi Susu Sedulur",
    category: "Racikan",
    dateLabel: "29 Desember 2026",
    readTime: "3 menit baca",
    coverImage: "/images/menu/kopi-susu-sedulur.webp",
    coverAlt: "Segelas es Kopi Susu Sedulur dengan lapisan susu dan gula aren di dasar gelas",
    excerpt:
      "Kenapa rasa manis yang pelan dan tidak menutup aroma espresso jadi alasan kami memilih gula aren cair buatan harian.",
    body: [
      "Setiap pagi sebelum pintu kayu depan dibuka, hal pertama yang kami siapkan bukan hanya memanaskan mesin espresso, melainkan menakar gula aren cair agar rasa manisnya tetap bersih dan tidak terlalu tajam.",
      "Banyak penikmat kopi susu harian bercerita kalau mereka ingin minuman yang nyaman diminum berulang tanpa terasa berat di akhir. Karena itu kami menjaga porsi gula, susu segar, dan double espresso dalam rasio yang mudah diterima lidah lokal.",
      "Di halaman detail menu, kamu tetap bebas mengatur tingkat manis mulai dari Normal Sugar, Less Sugar, sampai No Sugar sesuai suasana hati dan aktivitas hari itu.",
    ],
    relatedMenuSlug: "kopi-susu-sedulur",
  },
  {
    slug: "sudut-jendela-untuk-nugas",
    title: "Mengenal meja dekat jendela untuk nugas tenang sampai malam",
    category: "Ruang",
    dateLabel: "27 Desember 2026",
    readTime: "2 menit baca",
    coverImage: "/images/space/space-09-duduk-jendela.webp",
    coverAlt: "Meja kayu dekat jendela di KOPILUR dengan buku catatan dan secangkir kopi",
    excerpt:
      "Dari cahaya pagi yang lembut sampai lampu meja hangat selepas senja, ini sudut paling dicari pelajar dan pekerja sekitar.",
    body: [
      "Kami menata ruang duduk bagian dalam sedikit mundur dari depan bar supaya bunyi mesin dan obrolan antrean tidak mengganggu fokus saat kamu membuka laptop atau membaca catatan.",
      "Setiap meja dekat jendela dibekali colokan listrik yang mudah dijangkau serta koneksi Wi-Fi stabil. Jam paling tenang biasanya mulai pukul 09.00 pagi dan kembali teduh setelah pukul 19.00 malam.",
      "Kalau datang berkelompok, bangku kayu di teras depan tetap jadi tempat paling enak untuk ngobrol santai sambil menunggu udara sore turun.",
    ],
    relatedMenuSlug: "caffe-latte",
  },
  {
    slug: "teman-sore-non-kopi-dan-camilan",
    title: "Tidak selalu kopi: pilihan sore buat satu meja tongkrongan",
    category: "Kebiasaan",
    dateLabel: "24 Desember 2026",
    readTime: "3 menit baca",
    coverImage: "/images/menu/matcha.webp",
    coverAlt: "Es Matcha hijau segar berpadu susu dingin di meja krem",
    excerpt:
      "Dalam satu rombongan tidak semua sedang ingin kafein. Matcha, taro, cokelat hangat, dan camilan sore hadir menjaga semua tetap betah.",
    body: [
      "Salah satu masukan paling sering dari calon pengunjung adalah kebutuhan menu non-kopi dan camilan yang benar-benar seimbang, bukan sekadar pelengkap daftar harga.",
      "Karena itu kategori Non-Kopi seperti Matcha, Taro, dan Cokelat Hangat mendapat ruang penuh di KOPILUR bersama camilan hangat seperti Roti Bakar Aren, Pisang Goreng Gula, dan Kue Lapis Kopi.",
      "Saat memesan lewat halaman menu, kamu bisa langsung memadukan minuman dan camilan dalam satu ringkasan WhatsApp supaya semua siap diambil bersamaan.",
    ],
    relatedMenuSlug: "matcha",
  },
  {
    slug: "ritme-teras-sudut-jalan",
    title: "Tiga wajah teras depan dari pukul delapan sampai tutup",
    category: "Ruang",
    dateLabel: "20 Desember 2026",
    readTime: "2 menit baca",
    coverImage: "/images/space/space-01-teras-pagi.webp",
    coverAlt: "Bangku kayu dan dua kursi lipat di teras depan KOPILUR pada pagi hari",
    excerpt:
      "Bagaimana dua bangku kayu sederhana di depan pintu berubah suasana mengikuti cahaya matahari sepanjang hari.",
    body: [
      "Pagi hari di teras depan biasanya singkat dan hangat. Banyak pelanggan mampir sebentar untuk mengambil pesanan pick-up yang sudah dikirim lewat WhatsApp dari rumah atau perjalanan.",
      "Menjelang pukul tiga sore, bayangan pohon mulai menutup dinding plester. Di jam inilah teras berubah menjadi tempat rehat paling ramai untuk bertukar cerita selepas sekolah atau kantor.",
      "Ketika malam tiba dan lampu teras menyala pelan, suasana kembali tenang bagi siapa saja yang hanya ingin duduk menikmati segelas seduhan hangat sebelum pulang.",
    ],
    relatedMenuSlug: "kopi-tubruk",
  },
] as const;

export function getJournalBySlug(slug: string): JournalEntry | undefined {
  return JOURNAL_ENTRIES.find((entry) => entry.slug === slug);
}
