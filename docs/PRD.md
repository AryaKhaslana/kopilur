# PRD & Blueprint Eksekusi — **KOPILUR** (*Kopi Sedulur*)
**Lomba:** Web Development ITC 9.0 (ITC 2027) — Kategori **Frontend (SMA/SMK)**  
**Sektor:** Digitalisasi UMKM & Ekonomi Lokal  
**Status:** Terkunci untuk mulai eksekusi (27 Desember 2026)  
**Target Submit Keras:** **6 Januari 2027, 23.59 WIB** *(konfirmasi ke CP soal beda tulis 10 Jan di hal. 6 PDF)*

---

## 1. Identitas & Konsep Brand
- **Nama Brand:** **KOPILUR** (*Kopi Sedulur*)
- **Tagline:** *"Tumbas Kopi Asli, Sedulur Petani Nusantara."*
- **Positioning:** Brand profile + etalase e-commerce interaktif untuk kopi Nusantara. Menampilkan transparansi asal petani, karakter rasa, dan panduan seduh — bukan sekadar katalog toko.
- **Catatan Orisinalitas Proposal:** Tulis jujur sebagai **brand & data simulasi (mock) orisinal tim** (bukan afiliasi dan tidak memakai logo/data kedai *Kopi Lurr / Kopilur* yang sudah ada).

## 2. Masalah, Target Pengguna, & Nilai Unik (Proposal)
- **Masalah Nyata:**
  1. Kopi lokal berkualitas sering kalah bersaing & tenggelam di marketplace besar karena pembeli tidak mengenal asal biji, proses pascapanen, dan karakter rasanya.
  2. Pembeli pemula bingung memilih kopi (takut terlalu asam/pahit) dan tidak tahu takaran seduh yang pas.
  3. UMKM roastery lokal bergantung pada potongan komisi platform besar dan kesulitan membuat etalase digital yang meyakinkan.
- **Target Pengguna:** Penikmat kopi pemula–menengah (pelajar/mahasiswa/pekerja muda) dan penikmat seduh rumahan yang ingin beli kopi lokal tanpa bingung memilih.
- **Solusi & Pembeda Utama (vs Shopee/Tokopedia/web brosur biasa):**
  1. **Transparansi Visual (*Explode Component*):** Scroll untuk membedah 1 kemasan kopi menjadi lapisan kemasan, profil sangrai, jenis biji/proses, dan asal daerah petani.
  2. ***Flavor Finder* & Kalkulator Seduh Otomatis:** Pilih selera rasa + alat seduh (Tubruk / V60 / Kopi Susu / French Press) → langsung dapat rekomendasi varian + rasio gram kopi, air, suhu, dan durasi seduh.
  3. **Pesan Langsung Tanpa Komisi (WhatsApp Checkout):** Keranjang lokal (`localStorage`) otomatis menyusun pesan order rapi ke WhatsApp penjual.
- **Keberlanjutan (Proposal poin j):** Dapat diadopsi langsung oleh UMKM roastery lokal cukup dengan mengganti file `products.json`, foto produk, dan nomor WhatsApp tujuan (tanpa biaya server/database).

## 3. Arah Desain Visual (Hybrid Video 1 + Video 2)
- **Video 2 (`@webforge6` — Gourmet)** → dipakai di **Hero, Showcase Varian, & Detail Produk:**
  - Tipografi display serif tegas + label mikro terstruktur (`01 // ORIGIN`, `02 // ROAST`, `03 // TASTE`).
  - Transisi varian meluncur halus + aksen bentuk geometris warna-warni saat hover (*The Other Products*).
  - **Explode Component (ScrollTrigger):** lapisan PNG/SVG produk terurai vertikal saat scroll, ringan & responsif.
- **Video 1 (`FreshMart`)** → dipakai di **Katalog, Filter, Promo, Keranjang, & Footer:**
  - Grid bersih, mudah dipindai, filter cepat, badge harga & tombol `+ Keranjang` jelas.
  - Layout responsif konsisten di HP, tablet, dan desktop.
- **Design Tokens Awal (Kunci di Hari 1):**
  - Background utama: `#F7F3EC` (krem kertas hangat) & `#FFFFFF` (surface card)
  - Teks utama: `#1C1917` (espresso gelap), teks sekunder: `#57534E`
  - Border tipis: `#E7E0D6`
  - Font: Display Serif (`Fraunces` atau `Playfair Display`) + UI Sans (`Plus Jakarta Sans`) + Micro-label Mono (`JetBrains Mono`)
  - **Color-blocking per Daerah (6 Varian):**
    - Aceh Gayo: `#2D5A3D` (hijau hutan)
    - Sulawesi Toraja: `#9B2C2C` (merah bata)
    - Bali Kintamani: `#D97706` (kuning kunyit/sitrus)
    - Flores Bajawa: `#1E3A5F` (biru tua)
    - Ijen Raung: `#6B3FA0` (ungu tua)
    - Temanggung/Wonosobo: `#B45309` (amber rempah)

## 4. Arsitektur Halaman & 1 Alur Utama Demo Video (3–5 Menit)
- **Halaman / Section:**
  1. `/` **Beranda:** Hero bold KOPILUR → Showcase stack varian (gaya Video 2) → **Explode Component** kopi andalan (scroll) → Teaser *Flavor Finder* → Preview katalog terlaris (gaya Video 1) → Ringkasan Visi/Misi singkat → Footer.
  2. `/katalog` **Katalog & Filter:** Search, filter daerah, jenis (Arabika/Robusta), roast level (Light/Medium/Dark), bentuk (Biji/Bubuk/Drip), badge promo.
  3. `/produk/:slug` **Detail Produk (Editorial):** Tipografi raksasa asal produk, explode layer ringkas (kemasan → roast → proses → ketinggian petani), pilih bentuk giling & gramasi, kalkulator rasio seduh untuk varian itu, tombol `+ Keranjang`, dan section *"Varian Lainnya"* (hover geometris).
  4. `/racik` ***Flavor Finder* & Panduan Seduh:** Wizard 3 langkah (rasa → metode seduh → porsi cangkir) → hasil rekomendasi produk + resep takaran otomatis → langsung tambah ke keranjang.
  5. `/tentang` **Brand Profile:** Visi, misi, tujuan brand KOPILUR, cerita alur *direct trade* simulasi, FAQ pemesanan & penyimpanan.
  6. **Cart Drawer (Global):** Tersimpan di `localStorage`, ubah qty/hapus, input nama/catatan/alamat singkat, tombol **Pesan via WhatsApp** (`wa.me/...` dengan format order otomatis + konfirmasi modal).
- **1 Alur Utama untuk Video Demo (Wajib Tuntas):**
  *Beranda & Explode → klik "Cari Kopimu" (`/racik`) → isi selera & alat seduh → buka hasil rekomendasi (`/produk/:slug`) → pilih gilingan & gramasi → tambah ke keranjang → buka Cart Drawer → generate ringkasan order WhatsApp.*

## 5. Skema Mock Data (`src/data/products.json`)
```ts
export interface Product {
  id: string;
  slug: string;
  name: string;            // contoh: "Gayo Takengon"
  origin: string;          // "Aceh Tengah, Sumatra"
  altitude: string;        // "1.400–1.600 mdpl"
  species: "Arabika" | "Robusta" | "Liberika";
  process: "Giling Basah" | "Natural" | "Honey" | "Full Wash";
  roastLevel: "Light" | "Medium" | "Dark";
  tastingNotes: string[];  // ["Rempah", "Cokelat Hitam", "Herbal"]
  acidity: 1 | 2 | 3 | 4 | 5;
  body: 1 | 2 | 3 | 4 | 5;
  bitterness: 1 | 2 | 3 | 4 | 5;
  accentColor: string;     // hex color-blocking
  basePrice: number;       // harga dasar per 100g (mock)
  weights: { label: string; grams: number; price: number }[];
  image: string;           // WebP/PNG transparan
  explodeLayers: {
    label: string;         // "01 // KEMASAN", "02 // SANGRAI", dll.
    title: string;
    detail: string;
    image?: string;
  }[];
  recommendedBrew: ("Tubruk" | "V60" | "Kopi Susu" | "French Press")[];
  story: string;
  farmerNote: string;      // cerita simulasi mitra petani
}
```

## 6. Tech Stack, Performa, & Aturan Teknis
- **Stack:** React + TypeScript + Vite + Tailwind CSS + React Router + **`gsap` (`ScrollTrigger`) + `lenis`**.
- **Sinkronisasi `lenis` + `gsap` (Wajib):**
  - Sambungkan `lenis.on("scroll", ScrollTrigger.update)` dan jalankan `lenis.raf(time * 1000)` lewat `gsap.ticker` dengan `gsap.ticker.lagSmoothing(0)`.
  - Bungkus animasi dengan `gsap.matchMedia()` agar otomatis revert saat unmount/resize dan skip/nol-kan animasi saat `prefers-reduced-motion: reduce` (termasuk mematikan smooth scroll Lenis bila `reduceMotion`).
  - Panggil `ScrollTrigger.refresh()` hanya saat layout/gambar selesai load (bukan tiap resize/scroll), dan cleanup listener saat navigasi route.
- **Storage Lokasi Project:** Simpan repo & `node_modules` di `/run/media/wisesa/DATA2/kopilur` (hindari menaruh project berat di `/`).
- **Tanpa Backend / DB:** Semua katalog di `src/data/products.json`, cart di `localStorage`, checkout via `wa.me` URI encoded.
- **Aturan Performa (Wajib):**
  - **Tanpa 3D WebGL / Three.js berat** — pakai layer PNG/WebP transparan + SVG + transform aliases GSAP (`x`, `y`, `scale`, `rotation`, `autoAlpha`), **bukan** `top`/`left`/`width`/`height`.
  - Pakai `will-change: transform` hanya pada elemen yang benar-benar dianimasikan; gunakan `scrub: 1` pada `ScrollTrigger` dan uji di device spek rendah.
  - Kompres semua gambar ke WebP (< 150 KB/gambar).
- **Batasan Aplikasi (Proposal poin h):**
  - Tidak memproses pembayaran/transaksi perbankan otomatis (checkout dialihkan ke WhatsApp).
  - Tidak ada autentikasi akun, stok real-time server, atau pelacakan kurir live.
  - Seluruh harga, stok, dan profil mitra petani adalah data simulasi (mock).

## 7. Struktur Folder & Pembagian Tim
```text
kopilur/
├── public/assets/           # WebP/PNG produk & layer explode
├── src/
│   ├── data/products.json   # 6 varian kopi Nusantara
│   ├── types/product.ts
│   ├── utils/
│   │   ├── cart.ts          # localStorage helpers
│   │   ├── whatsapp.ts      # generator pesan wa.me
│   │   └── brew.ts          # kalkulator rasio seduh
│   ├── components/
│   │   ├── layout/          # Navbar, Footer, CartDrawer
│   │   ├── home/            # HeroShowcase, ExplodeStory, VariantCarousel
│   │   ├── catalog/         # FilterBar, ProductCard
│   │   └── ui/              # Button, Badge, MicroLabel
│   ├── pages/               # Home, Catalog, ProductDetail, BrewFinder, About
│   └── styles/tokens.css
├── README.md
└── docs/                    # draft proposal, catatan validasi, script video
```

| Anggota | Branch | Tugas Coding (+ Agent) | Tugas Non-Koding |
| :--- | :--- | :--- | :--- |
| **Arya** *(Ketua)* | `arya` | Setup repo/Vite/Tailwind/tokens, `Navbar`, `Footer`, `HeroShowcase`, `ExplodeStory` (ScrollTrigger), `VariantCarousel`, integrasi akhir & deploy Vercel/Netlify | Chat CP (6 vs 10 Jan), urus **surat rekomendasi sekolah**, bayar **Rp 50.012**, README repo, final QC submission |
| **Reja** | `reja` | `products.json` (6 varian), `Catalog` + filter/search, `ProductDetail`, `BrewFinder` (`/racik`), `CartDrawer` + `localStorage` + `wa.me` generator | Lead **validasi min. 3 calon pengguna** (teman/ortu/penikmat kopi; opsional 1 pemilik kedai lokal) + tulis sub-bab Masalah, Target Pengguna, & Validasi |
| **Fatih** *(slot)* | `fatih` | Halaman `About` (visi/misi/FAQ), audit **responsive HP–tablet–desktop** (15% video), cek blank/error/link mati, optimasi WebP | Kumpulkan scan kartu pelajar & twibbon IG tim, format **Proposal PDF** (TNR 12, spasi 1.5, margin 4-3-3-3, EYD, a–k, deklarasi AI), surat orisinalitas, lead **video demo 3–5 menit** |

**Backup jika Fatih tidak konfirmasi sampai 28 Des 12.00 WIB:** Tim 2 orang (Arya + Reja) tetap **sah** (syarat lomba 2–4 orang). Tugas Fatih dibagi dua: Arya pegang `About` + proposal teknis/format PDF + upload; Reja pegang responsive audit + validasi + skrip/rekam video bareng.

**Aturan Git (Wajib — dicek juri!):**
- Commit bertahap per fitur (mis. `feat(home): add explode scroll layers`) — **jangan 1 commit dump di akhir**.
- Review singkat kode hasil agent sebelum merge ke `main` agar semua anggota paham saat Q&A final.

## 8. Jadwal 11 Hari (27 Des 2026 – 6 Jan 2027)
- **Hari 1 (27 Des malam – 28 Des):** Chat CP soal 6 vs 10 Jan, urus surat rekomendasi & twibbon, siapkan repo di DATA2 + tokens + `products.json` + siapkan aset gambar produk/layer. Kunci status Fatih siang 28 Des.
- **Hari 2–4 (29–31 Des):** Paralel penuh — Arya (Hero, Variant Carousel, Explode Scroll), Reja (Catalog, Filter, ProductDetail, BrewFinder), Fatih/cadangan (About, template proposal). Mulai wawancara 3 calon pengguna.
- **Hari 5–6 (1–2 Jan):** Integrasi `CartDrawer` + `localStorage` + `wa.me`, sambungkan seluruh route, perbaiki state kosong/error.
- **Hari 7 (3 Jan):** Audit responsive (360px, 768px, 1280px+), kompres aset WebP, tes tidak ada link rusak/console error, deploy publik (Vercel/Netlify).
- **Hari 8 (4 Jan):** Finalisasi **Proposal PDF** (poin a–k + screenshot web asli + hasil validasi 3 pengguna + deklarasi AI) + surat orisinalitas + README repo.
- **Hari 9 (5 Jan):** Rekam & edit **video demo 3–5 menit** (perkenalan semua anggota + 1 alur utama tuntas + penjelasan tech singkat), upload YouTube/Drive **akses publik**.
- **Hari 10–11 (6 Jan):** QC final semua link & berkas di `bit.ly/pengumpulan-karya-itc-9`, submit sebelum malam (buffer error internet/upload).

## 9. Checklist Wajib Guidebook ITC 9.0
- [ ] **Pendaftaran (sebelum 6 Jan):** Form `events.hmtiudinus.org/events/itc-9`, bayar **Rp 50.012** (SeaBank `901390134410` a.n. Rahmawati), scan kartu pelajar aktif, surat rekomendasi (`bit.ly/surat-rekomendasi-itc-9`), bukti twibbon IG tiap anggota (`bit.ly/twibbon-itc-9`).
- [ ] **Konfirmasi CP:** Hylmi (`+62 819 0485 0977`) / Dimas (`+62 851-4262-9739`) — beda tanggal 6 vs 10 Jan.
- [ ] **Proposal PDF:** A4, Times New Roman 12pt, spasi 1.5, margin kiri 4 cm / atas-kanan-bawah 3 cm, EYD, berisi poin **a–k** (judul, latar belakang, tujuan/solusi, tech + alasan, analisis masalah & target, **validasi min. 3 pengguna**, keunikan, batasan, mockup/screenshot UI, rencana pengembangan/keberlanjutan, **deklarasi AI**).
- [ ] **Surat Orisinalitas:** `bit.ly/surat-orisinalitas-karya-itc-9`.
- [ ] **Website Live:** URL publik (Vercel/Netlify), responsive, bebas error/link mati/halaman kosong.
- [ ] **GitHub Repo:** Publik/bisa diakses juri, **commit history bertahap**, `README.md` lengkap.
- [ ] **Video Demo:** 3–5 menit, semua anggota kenalan, 1 alur utama tuntas, akses publik.
- [ ] **Form Pengumpulan:** `bit.ly/pengumpulan-karya-itc-9`.
- [ ] **Final Offline:** Kamis, **28 Januari 2027** — Auditorium Gedung H.7, UDINUS Semarang (wajib hadir semua anggota; presentasi 5+2 menit + Q&A 10 menit).
