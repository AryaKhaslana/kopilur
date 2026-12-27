# Product Requirements Document (PRD) — **KOPILUR** (*Kopi Sedulur*)

> **Status Dokumen:** `DRAFT v1.0 — Siap Review Tim (Reja & Fatih)`  
> **Kategori:** Web Development **ITC 9.0 (ITC 2027)** — Frontend (**SMA/SMK**)  
> **Sektor:** Digitalisasi UMKM & Ekonomi Lokal  
> **Lokasi Project:** `/run/media/wisesa/DATA2/kopilur`  
> **Target Submit Keras:** **6 Januari 2027, 23.59 WIB** *(catatan: hal. 6 PDF menulis 10 Jan — tetap pakai 6 Jan sampai CP mengonfirmasi)*  
> **Cara Review Tim:** Baca tiap bagian lalu beri tanda langsung di samping poin atau di chat grup: **`[OK]`** (setuju), **`[UBAH: alasan/usul]`**, atau **`[TAMBAH: detail]`**.

---

## Daftar Isi
1. [Konsep Inti, Visi Produk, & Positioning](#1-konsep-inti-visi-produk--positioning)
2. [Audit Brutal: 12 Celah & Risiko Ide Ini](#2-audit-brutal-12-celah--risiko-ide-ini)
3. [Scope In vs Scope Out (Tegas Frontend-Only)](#3-scope-in-vs-scope-out-tegas-frontend-only)
4. [Arsitektur Informasi, Routing, & Storyboard Video Demo](#4-arsitektur-informasi-routing--storyboard-video-demo)
5. [Spesifikasi Lengkap Per Komponen & Per Halaman](#5-spesifikasi-lengkap-per-komponen--per-halaman)
6. [Sistem Desain Visual & Strategi Aset](#6-sistem-desain-visual--strategi-aset)
7. [Blueprint Motion & Explode Component (`GSAP` + `Lenis`)](#7-blueprint-motion--explode-component-gsap--lenis)
8. [Kontrak Data, Logika Frontend, & Temuan Bug Scaffold v0.1](#8-kontrak-data-logika-frontend--temuan-bug-scaffold-v01)
9. [14 Study Case Konkret (Skenario User, Edge Case, & Uji Terima)](#9-14-study-case-konkret-skenario-user-edge-case--uji-terima)
10. [Hygiene Frontend, Aksesibilitas, SEO Dasar, & Quality Gate](#10-hygiene-frontend-aksesibilitas-seo-dasar--quality-gate)
11. [Rencana Validasi Minimal 3 Calon Pengguna](#11-rencana-validasi-minimal-3-calon-pengguna)
12. [Checklist Kepatuhan Guidebook ITC 9.0 & Keputusan Terbuka Tim](#12-checklist-kepatuhan-guidebook-itc-90--keputusan-terbuka-tim)

---

## 1. Konsep Inti, Visi Produk, & Positioning

### 1.1 Ringkasan Produk
**KOPILUR (*Kopi Sedulur*)** adalah **brand profile sekaligus etalase e-commerce interaktif** berbasis Frontend untuk kopi lokal Nusantara.

- **Tagline:** *"Tumbas kopi asli, langsung dari sedulur tani."*
- **Konsep Utama:** Hybrid dari dua referensi yang disepakati tim:
  - **Video 2 (`@webforge6` — Gourmet Jam):** dipakai pada **Hero, Showcase Varian, Detail Produk Editorial, Hover Geometris, dan *Explode Component* saat scroll**. Tujuannya menciptakan *first impression* kuat, identitas ikonik, dan membedah isi/asal produk secara visual.
  - **Video 1 (`FreshMart`):** dipakai pada **Katalog, Filter, Promo/Bundling, Keranjang, dan Checkout**. Tujuannya menjaga pengalaman belanja tetap bersih, familiar, cepat dipahami, dan nyaman di layar HP (mengejar bobot **UX 35%**).

### 1.2 Masalah Nyata yang Diselesaikan
1. **Pembeli pemula bingung memilih kopi lokal.** Deskripsi toko daring sering penuh jargon (*wet-hulled, bright acidity, cupping notes*) tanpa menjelaskan kecocokan dengan selera atau alat seduh di rumah.
2. **Produk kopi lokal kalah narasi di marketplace besar.** Di antara ribuan listing serupa dan perang harga, pembeli sulit membedakan kualitas biji, proses pascapanen, serta cerita petani di baliknya.
3. **UMKM roastery kecil kesulitan tampil meyakinkan tanpa potongan komisi besar.** Mereka butuh etalase digital sederhana yang tetap menonjolkan karakter merek dan mengarahkan pesanan langsung ke WhatsApp.

### 1.3 Nilai Unik (*Unique Value Proposition*)
Dibanding katalog toko biasa atau Linktree/PDF menu:
1. **Transparansi Visual (*Explode Component*):** Pengunjung mengurai 1 kemasan kopi menjadi lapisan fisik dan informasi nyata (kemasan → profil sangrai → proses/biji → asal daerah petani).
2. ***Flavor Finder* + Kalkulator Seduh Otomatis (`/racik`):** Memilih selera rasa, metode seduh, dan jumlah cangkir langsung menghasilkan rekomendasi varian, takaran gram/air/suhu, dan opsi tambah ke keranjang sesuai ukuran gilingan yang tepat.
3. **Checkout Langsung via WhatsApp Tanpa Server:** Keranjang tersimpan di `localStorage`, menyusun pesan pesanan terformat rapi, dan siap dibuka/disalin tanpa akun maupun potongan komisi platform.

### 1.4 Pernyataan Jujur Brand & Data
- Nama **KOPILUR** dipilih tim sebagai identitas bernuansa Jawa (*kopi sedulur*). Di Indonesia terdapat beberapa kedai lokal bernama mirip (*Kopi Lurr / Kopilur*). Oleh karena itu, dalam web maupun proposal wajib ditulis tegas bahwa **KOPILUR adalah studi kasus brand dan data simulasi (mock) orisinal tim** — tidak berafiliasi dan tidak mengambil logo, harga, foto, maupun data dari kedai mana pun.
- Seluruh harga, profil mitra petani, testimoni (jika ditambahkan), kode promo, ongkir simulasi, dan nomor WhatsApp tujuan ditandai jelas sebagai **data simulasi** sesuai aturan kategori Frontend ITC 9.0.

---

## 2. Audit Brutal: 12 Celah & Risiko Ide Ini

Bagian ini sengaja disusun tajam supaya **Reja dan Fatih langsung tahu titik rawan** yang bisa menurunkan nilai atau jadi bahan serangan juri saat Q&A.

| # | Celah / Risiko | Dampak jika Dibiarkan | Pertanyaan Jebakan Juri | Solusi Konkret | Status Review |
| :- | :--- | :--- | :--- | :--- | :--- |
| **C-01** | **Terlihat seperti "katalog kopi biasa" yang dikasih animasi.** | Kalah di *Orisinalitas & Inovasi (20%)* dan *Dampak (20%)*. | *"Bedanya web ini sama template toko kopi atau Shopee apa?"* | Tonjolkan 3 pembeda fungsional dalam alur utama: *Explode Component* informatif, *Flavor Finder* + kalkulator seduh + peringatan salah gilingan, serta struktur *template siap pakai* UMKM (`products.json`). | `[PERLU REVIEW]` |
| **C-02** | **Kemasan masih SVG placeholder datar (`CoffeePackGraphic`).** | Kesan visual jauh di bawah referensi Video 2; bobot *UI/UX (35%)* turun drastis. | *"Kenapa visualnya terlihat seperti placeholder?"* | Buat/kurasi aset WebP transparan berkualitas tinggi (< 150 KB/file) untuk 6 kemasan + layer *explode* (biji, label, katup, siluet daun/gunung/peta). Jika pakai gambar bantuan AI, **wajib deklarasikan di proposal**. | `[BOLONG BESAR]` |
| **C-03** | **Efek *explode* saat ini baru animasi kartu teks, belum benar-benar membedah objek.** | Tidak sesuai ekspektasi awal tim ("explode component"). | *"Di mana bagian explode yang kalian janjikan?"* | Upgrade `ExplodeStory.tsx` menjadi komposisi berlapis nyata (5 layer vertikal/radial yang benar-benar terpisah saat scroll) + pemilih varian kopi di sebelah/bawahnya. | `[BOLONG BESAR]` |
| **C-04** | **Nama `KOPILUR` mirip beberapa kedai lokal nyata.** | Risiko ditanya orisinalitas nama oleh juri yang cek Google. | *"Bukankah sudah ada Kopi Lurr / Kopilur di Jakarta/Bogor?"* | Tulis disclaimer jelas sejak footer, halaman `/tentang`, dan proposal bahwa ini studi kasus simulasi orisinal tim tanpa memakai identitas merek lain. Jangan klaim sudah terdaftar/beroperasi. | `[SUDAH DIPUTUSKAN — PERLU PENEGASAN TEKS]` |
| **C-05** | **Tidak punya mitra UMKM asli untuk diwawancara.** | Bagian *Analisis Masalah & Validasi* terasa mengada-ada. | *"Kalian tidak kenal UMKM, lalu masalah ini dapat dari mana?"* | Wawancara **minimal 3 pembeli/penikmat kopi nyata** (teman sekolah, kakak, orang tua) + opsional 1 pemilik warkop/kedai lokal saat beli minum (cukup 5–10 menit). Fokuskan temuan pada **kebingungan memilih & kurangnya transparansi rasa/asal**. | `[BOLONG — TUGAS REJA]` |
| **C-06** | **Alur checkout WhatsApp terasa "putus" di laptop/desktop.** | Saat juri mencoba di laptop tanpa WhatsApp Web atau popup diblokir browser, tombol terlihat tidak bekerja. | *"Saya klik pesan, kok tidak terjadi apa-apa?"* | Buat **modal preview pesan pesanan** sebelum membuka `wa.me`, lengkap dengan tombol **"Salin Pesan"** (clipboard), **"Buka WhatsApp"**, dan pesan sukses/fallback jelas jika popup diblokir. | `[BOLONG — PERLU DIBANGUN]` |
| **C-07** | **Pembeli pemula bisa salah pilih gilingan vs alat seduh.** | Fitur pintar terasa setengah matang; UX kehilangan momen *aha*. | *"Apa bedanya beli di sini kalau saya tetap bisa salah pilih gilingan kasar untuk tubruk?"* | Tambahkan **validasi ramah (non-blocking warning)** di `ProductDetail` dan `BrewFinder`: jika pengguna memilih `Biji Utuh` atau `Giling Kasar` untuk `Tubruk`, tampilkan tips singkat + tombol 1-klik "Ganti ke Giling Halus". | `[USULAN BARU]` |
| **C-08** | **Performa animasi `GSAP` + `Lenis` di HP murah atau laptop non-GPU (mis. Intel HD 3000).** | Scroll terasa patah/delay, justru merusak *Pengalaman Pengguna (35%)*. | *"Kenapa di HP saya scroll-nya agak berat/patah?"* | Batasi animasi hanya pada `x`, `y`, `scale`, `rotation`, `autoAlpha`; hindari `filter: blur()` besar atau partikel canvas; nonaktifkan parallax berat & `pin` rumit di mobile; dukung `prefers-reduced-motion`; uji langsung di HP Android kelas menengah-bawah. | `[WAJIB DIJAGA]` |
| **C-09** | **Skor rekomendasi `/racik` belum diuji kecocokannya untuk semua 12 kombinasi (3 rasa × 4 alat).** | Kombinasi tertentu bisa selalu menampilkan kopi yang sama (mis. `Gayo Takengon` menang terus) sehingga terasa palsu. | *"Kenapa saya ganti pilihan tapi rekomendasinya tetap sama?"* | Uji seluruh 12 kombinasi input `recommendProducts()` secara manual/unit test kecil, sesuaikan bobot/skor agar semua 6 varian bisa muncul relevan, dan tampilkan juga **2 alternatif pembanding**. | `[PERLU DIVERIFIKASI]` |
| **C-10** | **Commit history tim tidak seimbang / numpuk 1 commit dari AI.** | Melanggar syarat kelolosan ITC 9.0 (*commit history menunjukkan proses*). | *"Kok semua commit cuma 1 orang di hari terakhir?"* | Semua anggota wajib kerja di branch masing-masing (`arya`, `reja`, `fatih`), commit kecil per fitur/komponen, dan mengerti isi kode yang di-merge untuk Q&A final. | `[WAJIB DIJAGA]` |
| **C-11** | **Status Fatih belum terkonfirmasi sampai saat PRD ditulis.** | Slot `About`, aset WebP, Proposal PDF, dan Video Demo terancam molor. | — *(risiko internal tim)* | Beri batas konfirmasi **28 Des 2026 pukul 12.00 WIB**. Jika tidak ada kabar, eksekusi tetap jalan dengan formasi **2 orang (Arya + Reja)** yang tetap sah secara aturan lomba (2–4 orang). | `[OPEN — DEADLINE 28 DES]` |
| **C-12** | **Perbedaan tanggal pengumpulan di PDF (6 Jan vs 10 Jan).** | Fatal jika tim mengira deadline 10 Jan padahal form ditutup 6 Jan. | — *(risiko administrasi)* | Arya wajib konfirmasi ke CP (Hylmi / Dimas) pagi 28 Des. Sebelum ada jawaban tertulis, **6 Jan 2027 pukul 23.59 WIB** tetap menjadi deadline keras. | `[OPEN — TUGAS ARYA]` |

---

## 3. Scope In vs Scope Out (Tegas Frontend-Only)

### 3.1 Mengapa Tidak Perlu Keamanan/Arsitektur Backend Berat?
Proyek ini adalah **aplikasi web Frontend statis** (sesuai kategori SMA/SMK ITC 9.0: data statis/mock, tanpa server/database wajib). Oleh karena itu, hal-hal di bawah **sengaja tidak dimasukkan** agar tim tidak membuang waktu pada fitur di luar rubrik:
- **TIDAK perlu:** rate limiter API, JWT/OAuth/session server, hashing password, CSRF token, RBAC/multi-role admin panel, enkripsi database, SQL/Prisma/PostGIS, payment gateway (Midtrans/Xendit), webhooks, server logging, Redis caching, Docker/CI rumit, atau perhitungan ongkir API RajaOngkir.

### 3.2 Scope In (Wajib Masuk v1.0)
- **Brand Profile Lengkap:** Identitas KOPILUR, visi, misi, tujuan, cerita alur *petani → sangrai → cangkir*, peta asal 6 kopi Nusantara, FAQ interaktif.
- **Showcase Editorial & *Explode Component*:** Hero bold ala Video 2 + carousel/switcher varian + scroll *explode* 5 layer yang benar-benar membedah produk.
- **Katalog & Pencarian Bersih:** Grid rapi ala Video 1, search, filter daerah/jenis/roast/metode seduh, sort harga, banner bundling/promo simulasi, state kosong jelas.
- **Detail Produk Lengkap:** Tipografi editorial, indikator profil rasa (asam/body/pahit), pilih berat & gilingan + peringatan kecocokan gilingan, kalkulator seduh per produk, tab cerita/spesifikasi/testimoni simulasi, *Varian Lainnya* dengan hover geometris.
- ***Flavor Finder* & Kalkulator Seduh (`/racik`):** Wizard 3 langkah, rekomendasi utama + 2 alternatif pembanding, resep otomatis, tombol salin resep, tombol tambah langsung ke keranjang.
- **Keranjang (`localStorage`) & Checkout WhatsApp:** Tambah/ubah qty/hapus, kode promo simulasi (mis. `SEDULUR10`), estimasi ongkir simulasi zona Jawa/luar Jawa, modal preview pesan WA + tombol salin pesan + fallback jika popup diblokir.
- **Halaman `404` Khusus:** Navigasi aman saat membuka route/slug yang tidak ada.
- **Kualitas Produksi Frontend:** Responsive 360px–1440px+, `prefers-reduced-motion`, navigasi keyboard dasar, dynamic `document.title` + meta OG, 0 console error, 0 broken link, WebP < 150 KB/aset.

### 3.3 Nice to Have (Hanya Jika Core Selesai Sebelum 3 Jan)
- Mode perbandingan 2 kopi berdampingan (*side-by-side radar/bar chart*).
- Audio ambient/mikro-interaksi? *(Sebaiknya **skip** — sering mengganggu juri saat buka web.)*
- Multi-bahasa ID/EN? *(**Skip** — tidak diminta guidebook, malah menambah beban copywriting & risiko inkonsistensi EYD.)*
- Dark mode toggle? *(**Skip** — mengaburkan arah artistik krem kertas editorial + color-blocking Video 2.)*

### 3.4 Scope Out (Dilarang Masuk)
- Login/register akun palsu yang tidak memberi nilai nyata.
- Backend API/database apa pun.
- Transaksi pembayaran riil / input nomor kartu / upload bukti transfer.
- Tracking kurir real-time.
- Fitur blog/artikel panjang kosong yang tidak sempat diisi.

---

## 4. Arsitektur Informasi, Routing, & Storyboard Video Demo

### 4.1 Peta Route
| Route | Halaman | Peran Utama | Masuk Nav Atas? |
| :--- | :--- | :--- | :-: |
| `/` | `Home` | *First impression* Video 2, *Explode Component*, teaser `/racik`, preview katalog Video 1 | Ya |
| `/katalog` | `Catalog` | Eksplorasi & filter semua varian kopi (gaya Video 1) | Ya |
| `/produk/:slug` | `ProductDetail` | Halaman editorial per varian + pilih berat/gilingan + kalkulator seduh | Tidak (via kartu/carousel) |
| `/racik` | `BrewFinder` | *Flavor Finder* 3 langkah + resep otomatis + pembanding alternatif | Ya (*"Cari Kopimu"*) |
| `/tentang` | `About` | Brand profile, visi misi, peta 6 daerah, alur proses, FAQ | Ya |
| `*` | `NotFound` | Pesan ramah saat URL salah + tombol balik ke Katalog / Beranda | Tidak |
| *(Global)* | `CartDrawer` | Drawer keranjang persisten (`localStorage`) + modal preview WhatsApp | Ikon header |

*(Tambahan untuk deployment Vercel/Netlify: siapkan `vercel.json` / `_redirects` SPA rewrite ke `index.html` supaya saat juri langsung buka `/katalog` atau `/produk/gayo-takengon` dan menekan refresh, tidak muncul error 404 server!)*

### 4.2 Storyboard 1 Alur Utama Video Demo (3–5 Menit — Target 4 Menit 15 Detik)
Guidebook menekankan: ***"Mendemonstrasikan satu alur utama sampai tuntas, bukan sekadar menampilkan semua halaman."***

| Waktu | Adegan | Aksi di Layar | Poin Penilaian yang Dikejar |
| :--- | :--- | :--- | :--- |
| `00:00 – 00:35` | Pembukaan & Perkenalan | Semua anggota tim perkenalan singkat (nama, peran) + 1 kalimat masalah utama | Presentasi (15%) — semua anggota berperan |
| `00:35 – 01:15` | Hero & *Explode Component* | Buka `/` → ganti varian di hero (warna lingkaran berubah) → scroll pelan di *ExplodeStory* → perlihatkan lapisan kemasan sampai asal petani | UX (35%) & Inovasi |
| `01:15 – 02:10` | Alur Utama: *Flavor Finder* | Klik **Cari Kopimu** (`/racik`) → pilih *Seimbang & Manis* → pilih *Tubruk* → geser ke `2 cangkir` → lihat rekomendasi + resep otomatis → salin resep | Demo Fitur (20%) & UX (35%) |
| `02:10 – 02:55` | Detail Produk & Validasi Cerdas | Buka hasil rekomendasi (`/produk/gayo-takengon`) → sengaja pilih *Giling Kasar* untuk demo peringatan kecocokan alat → klik perbaiki ke *Giling Halus* → pilih `200g` → tambah ke keranjang | Demo Fitur (20%) & Fungsionalitas |
| `02:55 – 03:35` | Checkout WhatsApp | Di `CartDrawer`, tambah qty → masukkan promo `SEDULUR10` → isi nama & kota → klik **Preview Pesan WhatsApp** → tunjukkan pesan rapi & tombol salin/buka WA | Alur tuntas tanpa server |
| `03:35 – 03:55` | Uji Responsive & Brand | Kecilkan viewport ke mobile (`360px`) tunjukkan menu & katalog tetap rapi + sekilas `/tentang` (peta asal & kejujuran data simulasi) | Responsive (15%) & Kesesuaian Proposal (15%) |
| `03:55 – 04:15` | Tech Stack & Penutup | Sebut singkat React + TypeScript + Vite + Tailwind + GSAP + Lenis + `localStorage` + alasan tanpa backend, lalu tutup | Penjelasan teknis singkat |

---

## 5. Spesifikasi Lengkap Per Komponen & Per Halaman

Format tiap bagian: **Tujuan → Isi Wajib → Interaksi & Animasi → Responsive → Edge State → Kondisi v0.1 → Target Upgrade**.

### 5.1 Komponen Global: `Navbar` (`src/components/layout/Navbar.tsx`)
- **Tujuan:** Navigasi utama konsisten, indikator jumlah keranjang selalu terlihat, identitas brand tajam.
- **Isi Wajib:** Wordmark `KOPILUR` + sublabel `Kopi Sedulur`, 4 link (`Beranda`, `Katalog`, `Cari Kopimu`, `Tentang`), tombol `Keranjang` dengan badge count, tombol menu hamburger di mobile.
- **Interaksi & Animasi:**
  - Saat scroll turun > 40px, border/background menjadi lebih solid (transisi `opacity`/`background-color` halus).
  - Badge keranjang *bump* kecil (`scale: 1 -> 1.18 -> 1`, 250ms) saat ada item baru masuk.
  - Tutup menu mobile saat route berubah, klik di luar, atau tekan `Escape`.
- **Responsive:** Desktop horizontal (`md:flex`); Mobile (`< 768px`) menu dropdown/panel penuh dengan tinggi tap minimal `44px`.
- **Kondisi v0.1:** Sudah jalan, responsif dasar, namun belum ada *scroll state*, belum ada *bump* badge, belum ada penutup `Escape`/click-outside pada menu mobile, dan belum ada `aria-expanded` pada tombol hamburger.
- **Target Upgrade:** Tambah `aria-expanded`, penutup `Escape`, animasi *bump* badge keranjang, serta subtle solid background saat scroll. *(Owner: Arya)*

### 5.2 Komponen Global: `CartDrawer` & Modal Preview WA (`src/components/layout/CartDrawer.tsx`)
- **Tujuan:** Mengubah minat belanja menjadi ringkasan pesanan terstruktur tanpa backend.
- **Isi Wajib:**
  - Daftar item (thumbnail kemasan kecil + warna aksen, nama, berat, gilingan, tombol `−/+`, hapus item, subtotal item).
  - Field **Kode Promo Simulasi** (contoh: `SEDULUR10` diskon 10% maks Rp 25.000, `NGOPIHEMAT` potongan Rp 10.000 min. belanja Rp 100.000) dengan pesan valid/invalid jelas.
  - Dropdown **Zona Pengiriman Simulasi** (Jawa Timur Rp 12.000, Jawa Lainnya Rp 18.000, Luar Jawa Rp 28.000, Gratis ongkir ≥ Rp 200.000).
  - Ringkasan harga: Subtotal, Diskon, Estimasi Ongkir, **Total Akhir**.
  - Form data pembeli: Nama (min. 2 huruf), Alamat/Kota (min. 5 huruf), Catatan (opsional).
  - **Modal/Step Preview WhatsApp:** tampilkan isi teks pesan persis sebelum dikirim + tombol **"Buka WhatsApp"**, **"Salin Pesan"** (feedback `"Tersalin!"`), dan **"Simpan/Kembali Edit"**.
- **Interaksi & Animasi:**
  - Slide-in dari kanan (`xPercent: 100 -> 0` + fade backdrop) menggunakan CSS/GSAP cepat (`0.28s power2.out`).
  - **Wajib panggil `lenis.stop()` saat drawer terbuka dan `lenis.start()` saat tertutup** supaya halaman di belakang tidak ikut ter-scroll.
  - Tutup lewat tombol `X`, klik backdrop, atau tekan `Escape`.
- **Responsive:** Lebar `max-w-md` di desktop; layar penuh `w-full` di mobile `360px` dengan area list scroll mandiri (`overflow-y-auto`, `data-lenis-prevent`).
- **Edge State:**
  - Keranjang kosong: tampilkan ilustrasi ringan + 2 tombol cepat (`Lihat Katalog`, `Cari Kopimu`).
  - `localStorage` rusak/berisi skema lama: tangkap error dan reset aman ke array kosong.
  - Popup diblokir saat klik `Buka WhatsApp`: tampilkan fallback link `<a>` langsung + tombol salin pesan.
  - Item banyak (10+ baris): area list tetap bisa scroll, tombol checkout tetap *sticky* di bawah.
- **Kondisi v0.1:** Sudah jalan dasar (`localStorage`, tambah/kurang/hapus, validasi kosong, buka `wa.me`), **tapi masih bolong**: tidak ada promo, tidak ada ongkir estimasi, tidak ada preview/salin pesan, tidak ada `Escape`/backdrop close, tidak mengunci scroll Lenis, dan masih memakai `<div>` polos warna untuk thumbnail alih-alih kemasan mini.
- **Target Upgrade:** Bangun semua fitur di atas + `lenis.stop()`/`start()`. *(Owner: Reja)*

### 5.3 Komponen Global: `Footer` (`src/components/layout/Footer.tsx`)
- **Tujuan:** Penutup bersih + akses cepat + pernyataan jujur data simulasi.
- **Isi Wajib:** Brand + tagline, kolom Navigasi, kolom Info Simulasi & Kontak Demo (email/WA dummy jelas berlabel simulasi), link ke repository GitHub (saat sudah publik), catatan ITC 9.0.
- **Kondisi v0.1:** Sudah cukup rapi; tinggal tambahkan link repo GitHub & info sosial media dummy/copyright bersih setelah siap submit. *(Owner: Fatih)*

---

### 5.4 Halaman 1: `Home` (`/`)
Ini etalase utama untuk **menang di 5 detik pertama video demo & penilaian visual juri**.

#### Section A — `HeroShowcase` (Gaya Video 2)
- **Tujuan:** Langsung menjelaskan *apa itu KOPILUR*, memberi visual *wow* tanpa membingungkan pembeli.
- **Isi Wajib:**
  - Micro-label `01 // KOPI LOKAL NUSANTARA`
  - Headline display serif besar: *"Tumbas kopi asli, langsung dari sedulur tani."*
  - Subheadline 2 baris jelas + 2 CTA utama (`Cari Kopimu` primer, `Lihat Katalog` sekunder).
  - **Showcase Interaktif Lingkaran Bold (adaptasi Video 2):** 1 lingkaran warna besar di belakang 3 kemasan kopi yang bisa di-klik/geser (pilihan minimal 4–6 varian). Saat varian aktif diganti, **warna lingkaran, label asal, dan nama varian berubah mulus**, dengan tombol `"Bedah Varian Ini"` menuju `/produk/:slug`.
  - Strip kecil di bawah hero: 3 bukti nilai produk ringkas (mis. `6 Single Origin · 4 Metode Seduh · Checkout WA Langsung`). *Jangan taruh angka omzet/rating/petani palsu seolah nyata!*
- **Animasi (`GSAP`):**
  - Entrance hero ringan (maks 0.8s): headline fade-up (`y: 24 -> 0`, `autoAlpha`), kemasan aktif masuk dengan slight overshoot (`scale: 0.92 -> 1`, `power3.out`). **Jangan sembunyikan hero terlalu lama — teks harus langsung terbaca < 0.4s.**
  - Pergantian varian: transisi GSAP singkat (`rotation`, `x`, `scale`, `backgroundColor` lingkaran).
- **Responsive:** Desktop 2 kolom (7:5); Mobile 1 kolom (teks + CTA di atas, showcase di bawah; kurangi tumpukan kemasan agar tidak kepotong di `360px`).
- **Kondisi v0.1:** Statis hanya menampilkan `Gayo Takengon` di depan dan 2 kemasan di belakang yang agak menumpuk tanpa kontrol ganti varian.
- **Target Upgrade:** Ubah jadi **`HeroShowcase` interaktif** dengan switcher varian, perubahan warna lingkaran dinamis, dan layout mobile rapi. *(Owner: Arya)*

#### Section B — `ExplodeStory` (Bintang Utama ScrollTrigger)
- **Tujuan:** Mengubah efek *explode component* yang diminta tim menjadi **fitur edukasi transparansi produk**, bukan gimmick.
- **Isi Wajib:**
  - Header: `02 // BEDAH LAPISAN KOPI` + judul + **selector kecil (3–4 varian unggulan)** supaya user bisa memilih kopi yang sedang dibedah!
  - **Panggung Visual Berlapis (5 Layer Fisik):**
    1. **Layer 1 — Segel & Pouch Kraft:** katup satu arah, menjaga kesegaran sangrai.
    2. **Layer 2 — Label Transparansi:** menampilkan *roast date* simulasi, jenis biji, dan berat.
    3. **Layer 3 — Biji Sangrai (Profile Visual):** tampilan perbedaan warna/karakter `Light` / `Medium` / `Dark`.
    4. **Layer 4 — Orbit Tasting Notes:** tag rasa melayang (mis. *Rempah*, *Cokelat*, *Sitrus*) sesuai varian.
    5. **Layer 5 — Asal & Ketinggian:** siluet pegunungan/badge ketinggian `mdpl` + catatan petani simulasi.
  - Indikator progress scroll halus (garis tipis `01` → `05`) di samping atau bawah.
  - CTA di akhir section: `"Lihat Detail & Pilih Berat"` menuju `/produk/:slug`.
- **Animasi (`GSAP ScrollTrigger` + `Lenis`):**
  - Desktop (`>= 1024px`): section boleh di-`pin: true` pendek (`end: "+=140%"`, `scrub: 1`) sehingga saat scroll turun, 5 layer kemasan benar-benar terpisah dengan jarak `y` & `scale` terukur, lalu di akhir scroll menyatu atau lanjut mulus.
  - Mobile (`< 1024px`): **tanpa `pin` penuh yang menjebak jari** — gunakan scrub ringan per kartu/layer saat masuk viewport (`start: "top 80%"`, `end: "center 40%"`) agar tidak terjadi lag atau scroll terjebak!
  - `prefers-reduced-motion: reduce`: tampilkan seluruh layer langsung terbuka statis dengan layout rapi & mudah dibaca.
- **Kondisi v0.1:** Baru 1 gambar kemasan datar yang geser sedikit + 4 kartu teks biasa di kanan. **Belum ada layer fisik terpisah dan belum ada pemilih varian.**
- **Target Upgrade:** Refactor jadi **5-layer *exploded diagram* asli** (WebP cutout / SVG detail tinggi) + tab switcher varian + garis penghubung titik (*callout line*) tipis. *(Owner: Arya, aset bersama Fatih)*

#### Section C — `FlavorFinderTeaser` (Jembatan ke Alur Utama)
- **Tujuan:** Menarik pengguna yang masih bingung memilih kopi untuk langsung mencoba `/racik`.
- **Isi Wajib:** Banner kontras espresso gelap (`#1C1917`), 3 tombol pintas langsung ke `/racik?taste=segar|seimbang|pekat` (pra-mengisi pilihan user — *UX kecil yang berasa cerdas!*).
- **Kondisi v0.1:** Sudah ada banner CTA, tapi belum ada tombol pintas query param `?taste=...`.
- **Target Upgrade:** Tambahkan 3 chip pintas pra-seleksi rasa yang terbaca di `BrewFinder.tsx`. *(Owner: Arya + Reja)*

#### Section D — `VariantShowcaseCarousel` (Gaya Video 2 — *"The Other Products"*)
- **Tujuan:** Jembatan visual antara *Explode* editorial dan grid katalog.
- **Isi Wajib:** Baris 6 kartu kemasan ringkas (horizontal scroll di mobile, grid 3×2 atau 6 rapi di desktop) di mana saat **hover**, bentuk geometris berwarna (`circle`/`arch`/`diamond` sesuai warna daerah) muncul lembut di belakang kemasan (persis seperti adegan akhir Video 2!).
- **Kondisi v0.1:** Belum ada — saat ini `Home` langsung loncat ke grid `ProductCard` standar.
- **Target Upgrade:** Buat komponen `VariantShowcase.tsx` dengan aksen bentuk geometris warna per daerah & transisi hover halus (transform-only). *(Owner: Arya)*

#### Section E — `FeaturedCatalogPreview` & `BundlingStrip` (Gaya Video 1)
- **Tujuan:** Memberikan jalur belanja cepat ala *FreshMart* bagi pengguna yang langsung ingin membeli.
- **Isi Wajib:**
  - Filter tab cepat (`Semua` / `Arabika` / `Robusta`) untuk 4 produk unggulan.
  - 1 baris **2–3 Kartu Promo/Bundling Simulasi** ala *FreshMart* (mis. *"Paket Pemula — Gayo + Flores (Hemat 10%)"*, *"Paket Kopi Susu — Temanggung Bold 500g"*) dengan tombol tambah langsung paket ke keranjang.
- **Kondisi v0.1:** Hanya 4 kartu unggulan tanpa tab filter cepat dan tanpa strip bundling.
- **Target Upgrade:** Tambah tab filter cepat + strip 2 kartu bundling simulasi (tetap bersih, jangan ramai norak). *(Owner: Reja)*

---

### 5.5 Halaman 2: `Catalog` (`/katalog` — Gaya Video 1 *FreshMart*)
- **Tujuan:** Pencarian dan penyaringan cepat tanpa beban visual berlebih.
- **Isi Wajib:**
  - Header ringkas + jumlah hasil real-time (`Menampilkan 4 dari 6 varian`).
  - Search bar (cocokkan nama, daerah, spesies, catatan rasa, dan *sinonim sederhana* seperti `"aceh"`, `"bali"`, `"pahit"`, `"asam"`, `"kopi susu"`, `"manis"`!).
  - Filter lengkap: **Jenis Biji** (`Semua`, `Arabika`, `Robusta`, `Liberika` — *catatan celah: saat ini belum ada produk Liberika di `products.json`, jadi filter `Liberika` selalu kosong! Pilih salah satu: tambah 1 produk Liberika simulasi atau hapus opsi `Liberika`*), **Tingkat Sangrai** (`Light`, `Medium`, `Dark`), **Metode Seduh** (`Tubruk`, `V60`, `Kopi Susu`, `French Press`), dan **Sort** (`Paling Relevan`, `Harga Terendah`, `Harga Tertinggi`, `Paling Ringan`, `Paling Pekat`).
  - Tombol `Reset Filter` yang hanya muncul saat ada filter aktif.
  - Banner kecil *Info Paket/Kode Promo Simulasi (`SEDULUR10`)* yang bisa disalin sekali klik.
  - Grid produk responsif: 1 kolom (`360px`), 2 kolom (`640px`), 3 kolom (`1024px`).
- **Animasi:** Stagger lembut saat daftar awal masuk (`y: 16 -> 0`, 0.35s); **jangan** bikin animasi berat tiap ketik huruf di search bar.
- **Edge State:** Jika pencarian 0 hasil → tampilkan alasan ramah, saran kata kunci (`"Gayo"`, `"Sitrus"`, `"Kopi Susu"`), dan tombol `Reset Filter`.
- **Kondisi v0.1:** Search + filter spesies + filter roast sudah jalan. **Celah nyata:** belum ada filter metode seduh, belum ada sort harga, tombol `Liberika` selalu menampilkan hasil kosong, belum ada jumlah hasil real-time, belum ada chip promo/bundling, dan belum ada pencocokan sinonim (`"pahit"`, `"asam"`, `"manis"`).
- **Target Upgrade:** Perbaiki opsi `Liberika` (tambah produk #7 `Liberika Jambi/Wonosobo` **atau** hapus filter kosong itu!), tambah filter metode seduh, sort, sinonim search, counter hasil, dan banner promo. *(Owner: Reja)*

---

### 5.6 Halaman 3: `ProductDetail` (`/produk/:slug` — Editorial Video 2 + Transaksi Bersih)
- **Tujuan:** Meyakinkan pembeli dengan transparansi penuh sebelum masuk keranjang.
- **Isi Wajib:**
  - Breadcrumb (`Beranda / Katalog / Gayo Takengon`).
  - Area visual kiri: kemasan besar + toggle lihat `Kemasan` vs `Diagram Lapisan` (atau micro-tabs foto/ilustrasi).
  - Tipografi judul editorial besar + asal daerah + ketinggian + proses + badge spesies/roast.
  - Meter profil rasa (`Keasaman`, `Body / Tebal`, `Pahit`) dengan label deskriptif (*Rendah / Sedang / Tinggi*), bukan sekadar angka `2/5`.
  - Pemilih **Berat** (`100g`, `200g`, `500g` — tampilkan juga *estimasi berapa cangkir*! Mis. `100g ≈ 7–8 cangkir` — detail yang sangat disukai pemula!).
  - Pemilih **Gilingan** (`Biji Utuh`, `Giling Kasar`, `Giling Sedang`, `Giling Halus`) + **Info kecocokan alat seduh**: jika user klik **Metode Seduh** di kalkulator bawah lalu gilingannya tidak cocok, tampilkan peringatan kuning lembut + tombol 1-klik *"Sesuaikan Gilingan"*.
  - Pemilih **Qty** (`− 1 +`) langsung sebelum tambah ke keranjang.
  - **Kalkulator Seduh Inline** khusus produk itu (pilih metode seduh & jumlah cangkir → takaran otomatis gram/air/suhu/durasi).
  - **Tab Detail:** `Cerita & Asal` | `Spesifikasi Lengkap` | `Lapisan Kemasan` | `Ulasan Simulasi` (jika ingin dipakai, wajib beri badge *"Ulasan Simulasi"* agar jujur!).
  - Section **`Varian Lainnya`** (3 kartu dengan hover geometris ala Video 2).
- **Responsive:** Sticky CTA bar bawah kecil di mobile (`harga + tombol Tambah`) supaya user tidak perlu scroll jauh balik ke atas!
- **Edge State:** Jika `:slug` tidak cocok dengan produk mana pun → arahkan ke tampilan `NotFound` dengan kode visual jelas dan tombol kembali ke `/katalog`.
- **Kondisi v0.1:** Sudah jalan lengkap dasar (pilih berat, gilingan, 1 saran seduh statis, 4 kartu lapisan, varian lainnya). **Celah nyata:** belum ada estimasi jumlah cangkir per gram, belum ada pemilih `Qty`, belum ada peringatan salah gilingan, kalkulator seduh masih statis 1 cangkir (tidak interaktif), belum ada tab cerita petani/spesifikasi, dan belum ada sticky add-to-cart di mobile.
- **Target Upgrade:** Lengkapi fitur di atas. *(Owner: Reja + Arya untuk hover geometris Varian Lainnya)*

---

### 5.7 Halaman 4: `BrewFinder` (`/racik` — Fitur Pembeda Utama!)
- **Tujuan:** Menjawab masalah terbesar pembeli pemula dan menjadi **alur utama video demo**.
- **Isi Wajib:**
  - Baca query param URL opsional (`?taste=segar|seimbang|pekat&method=...`) dari banner beranda!
  - **3 Langkah Jelas (step visual 01 → 02 → 03, bisa tetap di 1 layar desktop atau wizard smooth):**
    1. **Selera Rasa:** `Segar & Fruity`, `Seimbang & Manis`, `Pekat & Bold`.
    2. **Metode Seduh:** `Tubruk`, `V60`, `Kopi Susu`, `French Press` (+ info singkat apakah butuh saringan/alat khusus!).
    3. **Jumlah Cangkir:** Slider `1–6` (+ estimasi **kebutuhan kopi sebulan / berapa lama 200g habis** — fitur kecil tapi *memorable*!).
  - **Panel Hasil Kanan:**
    - **Rekomendasi Utama (#1)** dengan alasan *kenapa cocok* (*dinamis*, mis. *"Cocok karena tingkat asam rendah dan body tebal untuk Tubruk"* — bukan teks generik!).
    - **Resep Otomatis:** gram kopi, ml air, suhu °C, durasi, gilingan ideal, langkah singkat 3 tahap (blooming/tuang/tunggu), + **tombol "Salin Resep"** (feedback `"Tersalin!"`).
    - **2 Alternatif Pembanding (#2 & #3):** tampilkan kartu ringkas dengan perbandingan singkat (mis. *"Lebih manis"*, *"Lebih segar"*, selisih harga) agar user merasa punya kendali! *(Di v0.1, `recommendations[1..2]` sudah dihitung tapi tidak ditampilkan!)*
    - **Tombol `+ Keranjang` langsung memakai gilingan yang sesuai resep!**
- **Animasi:** Transisi angka halus saat slider cangkir diubah & highlight kartu saat rekomendasi utama berganti.
- **Kondisi v0.1:** Interaktif dasar jalan. **Celah nyata:** tidak membaca query param URL, **membuang rekomendasi #2 dan #3**, tidak ada alasan dinamis *"kenapa cocok"*, tidak ada tombol **Salin Resep**, dan masih pakai *unsafe type cast* `recipe.grindGuide as ...`.
- **Target Upgrade:** Perbaiki typing, render #2 & #3, tambah alasan dinamis, estimasi habis 200g, tombol salin resep, dan query param `?taste=`. *(Owner: Reja)*

---

### 5.8 Halaman 5: `About` (`/tentang` — Brand Profile)
- **Tujuan:** Memenuhi kebutuhan *brand profile* yang ditekankan Reja (visi, misi, tujuan, identitas ikonik) + membangun kepercayaan untuk rubrik **Dampak & Keberlanjutan (20%)**.
- **Isi Wajib:**
  - **Identitas & Manifesto:** asal nama *KOPILUR (Kopi Sedulur)*, tagline, alasan dibuat.
  - **Visi, Misi, & Tujuan Brand** (kartu tegas & mudah dibaca).
  - **Alur Perjalanan Kopi (4 tahap):** `01 Petik Merah` → `02 Pasca Panen` → `03 Sangrai Segar` → `04 Seduh di Rumah`.
  - **Peta SVG Sederhana Nusantara:** 6 titik koordinat asal kopi (`Gayo`, `Toraja`, `Kintamani`, `Flores`, `Ijen`, `Temanggung`) yang bisa diklik/hover untuk memunculkan ringkasan rasa & link ke produknya! *(Nilai *wow* tinggi & tetap super ringan tanpa library peta berat!)*
  - **Model Adopsi UMKM:** 3 langkah singkat bagaimana roastery/UMKM lokal sungguhan bisa memakai web ini (ganti `products.json`, foto kemasan, nomor WA) — **langsung menjawab poin Keberlanjutan di proposal!**
  - **FAQ Accordion Interaktif:** minimal 5 pertanyaan (cara pesan, apakah bayar di web, apakah data asli/simulasi, cara simpan kopi, cara memilih gilingan).
  - **Disclaimer Jujur:** penegasan status simulasi proyek lomba ITC 9.0.
- **Kondisi v0.1:** Masih sangat polos (visi/misi teks + 3 kartu FAQ statis tanpa accordion).
- **Target Upgrade:** Tambah peta SVG interaktif 6 titik Nusantara, alur 4 tahap, blok adopsi UMKM, dan FAQ accordion. *(Owner: Fatih; atau dibagi Arya + Reja jika backup 2 orang)*

---

### 5.9 Halaman 6: `NotFound` (`*` dan slug produk kosong)
- **Tujuan:** Mencegah halaman kosong atau redirect diam-diam yang membingungkan user/juri.
- **Isi Wajib:** Judul ramah (*"Halaman atau varian kopi tidak ditemukan"*), kode `404 // NOT FOUND`, 2 tombol jelas (`Kembali ke Beranda`, `Buka Katalog`).
- **Kondisi v0.1:** **Celah nyata:** `<Route path="*" element={<Home />} />` diam-diam kembali ke Beranda.
- **Target Upgrade:** Buat `src/pages/NotFound.tsx` dan sambungkan ke route `*` + slug kosong. *(Owner: Fatih / Reja)*

---

## 6. Sistem Desain Visual & Strategi Aset

### 6.1 Palet & Verifikasi Kontras (Target WCAG AA)
- **Background utama (`--color-cream`):** `#F7F3EC`
- **Surface card (`--color-surface`):** `#FFFFFF`
- **Surface lembut (`--color-surface-warm`):** `#EFE9DE`
- **Teks utama (`--color-ink`):** `#1C1917` (kontras sangat tinggi di atas krem & putih)
- **Teks sekunder (`--color-ink-muted`):** `#57534E` (kontras nyaman untuk deskripsi/label)
- **Garis tipis (`--color-border-soft`):** `#E7E0D6`
- **6 Warna Daerah (Color-Blocking):**
  - Aceh Gayo: `#2D5A3D` (putih di atasnya kontras kuat)
  - Sulawesi Toraja: `#9B2C2C` (putih di atasnya kontras kuat)
  - Bali Kintamani: `#B45309` atau `#D97706` — **Cek kontras:** teks putih di atas `#D97706` cenderung kurang kontras untuk font kecil! Gunakan **`#B45309` / teks gelap `#1C1917`** pada badge kecil Kintamani agar tetap terbaca tajam.
  - Flores Bajawa: `#1E3A5F` (putih di atasnya kontras kuat)
  - Ijen Raung: `#6B3FA0` (putih di atasnya kontras kuat)
  - Temanggung Bold: `#92400E` / `#B45309` (pastikan teks putih kontras cukup pada badge kecil).

### 6.2 Tipografi
- **Display Serif:** `Fraunces` (judul hero, nama produk, headline editorial) — memberi kesan artisan & ikonik seperti Video 2.
- **UI Sans:** `Plus Jakarta Sans` (body, tombol, form, navigasi) — bersih & akrab dibaca seperti Video 1.
- **Micro-label Mono:** `JetBrains Mono` (`01 // ORIGIN`, `MEDIUM ROAST`, `1.400 MDPL`) — aksen struktur teknis tajam yang diambil dari selera visual Arya tanpa membuat situs terasa seperti web gaming.
- **Fallback offline/jaringan lambat:** tetap siapkan fallback `Georgia, serif`, `system-ui, sans-serif`, `ui-monospace, monospace` + `font-display: swap`.

### 6.3 Strategi Aset Visual (Penutup Celah `C-02`!)
Saat ini folder `public/assets/` masih kosong. Pilih **1 strategi konsisten** untuk seluruh 6 varian:
- **Opsi A (Paling Kuat & Bebas Hak Cipta):** Render/desain **mockup kemasan 2D/3D buatan tim sendiri** (mis. Canva/Figma/Blender ringan/image generator) → export WebP transparan `< 150 KB/gambar` + 4–5 cutout layer *explode* (biji sangrai, daun kopi, bunga/jeruk/kayu manis, siluet pegunungan). **Jika memakai image generator AI, wajib dicatat di bagian Deklarasi AI proposal.**
- **Opsi B (Cadangan Tercepat):** Upgrade `CoffeePackGraphic.tsx` menjadi ilustrasi vektor SVG editorial berdetail tinggi (tekstur kertas halus, stiker daerah, bayangan lembut, ikon rasa unik per varian) + layer SVG fisik terpisah untuk `ExplodeStory`.
- **Dilarang:** mengambil foto kemasan merek asli orang lain dari Google/Shopee/Tokopedia tanpa izin.

### 6.4 Aturan Anti-Slop Visual
- Jangan pakai tema kuning neon + hitam ala gaming/anime (kurang nyambung ke kepercayaan pembeli kopi lokal).
- Jangan pakai gradient ungu/biru generik atau efek glassmorphism tebal di setiap kartu.
- Jangan pakai ikon emoji acak sebagai pengganti ikon UI — pakai `lucide-react` secara konsisten.
- Jangan menaruh *stat* palsu (`"12.500+ pelanggan puas"`, `"rating 4.9/5"`, `"500+ petani mitra"`) yang terkesan menipu juri.

---

## 7. Blueprint Motion & Explode Component (`GSAP` + `Lenis`)

### 7.1 Aturan Sinkronisasi Wajib
Sudah terpasang di `src/hooks/useLenisGsap.ts`:
- `lenis.on("scroll", ScrollTrigger.update)`
- `gsap.ticker.add((time) => lenis.raf(time * 1000))`
- `gsap.ticker.lagSmoothing(0)`
- **Yang harus ditambahkan:** ekspor/context kontrol `stopScroll()` / `startScroll()` agar `CartDrawer` dan modal preview WA memanggil `lenis.stop()` saat terbuka dan `lenis.start()` saat tertutup.
- **Panggil `ScrollTrigger.refresh()`** setelah gambar/aset utama selesai dimuat (`img.onload`) atau saat route berubah, bukan di dalam event scroll.

### 7.2 Aturan `gsap.matchMedia()` & Aksesibilitas
- Wajib membungkus setiap animasi scroll/kompleks dengan `gsap.matchMedia()` dan memanggil `mm.revert()` saat komponen unmount.
- Kondisi standar:
  - `isDesktop: "(min-width: 1024px)"` → boleh pakai `pin` pendek di `ExplodeStory` dan jarak gerak lebih ekspresif.
  - `isTabletOrMobile: "(max-width: 1023px)"` → tanpa `pin` jebak, jarak gerak `y` lebih kecil, tidak memotong layar `360px`.
  - `reduceMotion: "(prefers-reduced-motion: reduce)"` → matikan Lenis, skip tween scrub, langsung tampilkan konten terbaca di posisi akhirnya.

### 7.3 Rancangan 5-Layer *Explode Component* (`ExplodeStory`)
Scroll progress `0% → 100%` di desktop (`scrub: 1`, `pin: true` pada panggung gambar):
- **`0% – 15%`:** Kemasan utuh tertutup di tengah panggung, label mikro `SCROLL UNTUK MEMBEDAH` menyala halus.
- **`15% – 40%`:** Segel atas terangkat (`y: -64`, `scale: 0.96`), label transparansi bergeser maju-kanan (`x: +36`, `y: -18`), callout `01 // KEMASAN` dan `02 // SANGRAI` aktif (`autoAlpha: 1`).
- **`40% – 70%`:** Lapisan biji sangrai terurai keluar dari badan pouch (`y: +30`, `rotation: -6`, stagger kecil), orbit *tasting notes* melebar tipis.
- **`70% – 90%`:** Siluet pegunungan & pin ketinggian `mdpl` muncul di belakang-bawah (`y: +56`, `scale: 1.04`), callout `03 // PROSES` & `04 // ASAL PETANI` penuh.
- **`90% – 100%`:** Seluruh lapisan berhenti seimbang (tidak bertumpuk teks), tombol `"Lihat Detail & Pilih Berat"` ter-highlight jelas.

### 7.4 Budget Performa (Ramah Laptop i3-2350M & HP Menengah-Bawah)
- **Properti boleh dianimasikan:** `x`, `y`, `xPercent`, `yPercent`, `scale`, `scaleX`, `scaleY`, `rotation`, `autoAlpha` (`opacity` + `visibility`).
- **Properti dilarang dianimasikan:** `width`, `height`, `top`, `left`, `margin`, `padding`, `box-shadow` berat tiap frame, `filter: blur()` besar.
- **`will-change: transform`** hanya diberikan pada elemen yang benar-benar bergerak di `ExplodeStory` dan `HeroShowcase` (jangan dipasang ke semua card!).
- **Tanpa `Three.js` / WebGL berat** pada v1.0 agar bundle tetap kecil (< 200 KB gzip JS utama) dan stabil tanpa dukungan Vulkan.

---

## 8. Kontrak Data, Logika Frontend, & Temuan Bug Scaffold v0.1

### 8.1 Bug & Celah Nyata yang Sudah Terdeteksi di Kode v0.1
Tim wajib memperbaiki daftar berikut saat upgrade:
1. **`src/components/ui/CoffeePackGraphic.tsx`:** `id="shade-${name}"` pada `<linearGradient>` menyebabkan **duplikasi ID SVG di DOM** ketika produk yang sama (mis. `Gayo Takengon`) tampil bersamaan di Hero, ExplodeStory, dan ProductCard. **Fix:** pakai hook `useId()` React.
2. **`src/pages/BrewFinder.tsx`:** `recommendations = recommendProducts(...).slice(0, 3)` menghitung 3 rekomendasi, tetapi **index `[1]` dan `[2]` tidak pernah ditampilkan** di UI.
3. **`src/pages/BrewFinder.tsx` & `src/utils/brew.ts`:** `recipe.grindGuide` bertipe `string` sehingga memicu type-assertion `as "Giling Halus" | ...`. **Fix:** ubah tipe `BrewConfig.grind` dan `BrewRecipe.grindGuide` menjadi `GrindOption`.
4. **`src/components/layout/CartDrawer.tsx`:** belum ada `onClick` penutup di backdrop, belum ada listener `Escape`, belum memanggil `lenis.stop()`/`start()`, dan belum ada fallback UI jika `window.open` ke `wa.me` diblokir popup blocker.
5. **`src/App.tsx`:** `<Route path="*" element={<Home />} />` menyembunyikan URL rusak alih-alih menampilkan halaman `404` yang jelas.
6. **`src/pages/Catalog.tsx`:** tombol filter `Liberika` ada, tetapi **0 dari 6 produk** di `products.json` berjenis `Liberika` (selalu menghasilkan state kosong!).
7. **`src/data/products.json`:** field `image` dan `explodeLayers[].image` ada di tipe TypeScript tetapi **belum diisi**; belum ada `searchKeywords`, `originCoords` (untuk peta SVG `/tentang`), `cupsEstimate` (per berat), atau `bundle`/`promo`.
8. **`index.html` & halaman:** belum ada dynamic `document.title` per route, favicon SVG KOPILUR, dan meta Open Graph (`og:title`, `og:description`, `og:image`).
9. **Deployment:** belum ada konfigurasi SPA fallback (`vercel.json` / `public/_redirects`) untuk mencegah 404 saat refresh di route dalam.
10. **Kontras Kintamani:** `#D97706` dengan teks putih ukuran kecil perlu diperketat menjadi `#B45309` atau teks gelap `#1C1917`.

### 8.2 Usulan Penambahan Skema Data (Untuk Disepakati Reja & Arya)
```ts
// Tambahan opsional pada Product
originCoords?: { x: number; y: number }; // posisi titik pada peta SVG Indonesia (viewBox 0..800 x 0..320)
searchKeywords?: string[];               // sinonim: ["pahit", "kopi susu", "sitrus", "ramah lambung"]
isLimited?: boolean;
roastDateSimLabel?: string;              // "Sangrai segar · Batch simulasi"

// Promo & Ongkir simulasi (src/data/storeConfig.ts)
export interface PromoRule {
  code: string;
  label: string;
  type: "percent" | "fixed";
  value: number;
  minSubtotal: number;
  maxDiscount?: number;
}

export interface ShippingZone {
  id: string;
  label: string;
  fee: number;
  freeAbove: number;
  eta: string;
}
```

### 8.3 Audit Matriks Skor `brew.ts`
Saat ini ada 6 varian dengan kombinasi:
- `Gayo Takengon`: A2 / B4 / P3 — *Tubruk, French Press, Kopi Susu*
- `Toraja Sapan`: A3 / B4 / P3 — *V60, French Press, Tubruk*
- `Bali Kintamani`: A5 / B2 / P1 — *V60*
- `Flores Bajawa`: A3 / B3 / P2 — *V60, French Press, Tubruk*
- `Ijen Raung`: A4 / B3 / P2 — *V60, French Press*
- `Temanggung Bold`: A1 / B5 / P5 — *Kopi Susu, Tubruk*

**Tindakan wajib untuk Reja:** buat skrip pengecekan cepat / tabel verifikasi 12 kombinasi (`3 rasa × 4 metode`) untuk memastikan hasil #1–#3 terasa masuk akal secara dunia kopi nyata (mis. `segar + Kopi Susu` tetap memberi catatan jujur bahwa kopi susu lebih cocok karakter manis/pekat daripada asam tinggi!).

---

## 9. 14 Study Case Konkret (Skenario User, Edge Case, & Uji Terima)

Gunakan tabel skenario di bawah ini sebagai **bahan pengujian nyata** sebelum deploy dan sebelum merekam video demo.

### SC-01 — Pelajar Pemula Takut Kopi Asam/Pahit
- **Persona:** Dinda (17 th, siswi SMA, baru mau coba kopi hitam tanpa sachet).
- **Situasi:** Buka `/` dari HP, bingung beda Arabika/Robusta dan takut sakit perut/terlalu pahit.
- **Langkah Uji:** Baca hero → klik pintas `"Seimbang & Manis"` di banner beranda → otomatis masuk `/racik?taste=seimbang` → pilih `Tubruk`, `1 cangkir` → lihat rekomendasi #1 (`Flores Bajawa` atau `Gayo Takengon`) + alasan → klik `+ Keranjang` → buka `CartDrawer` → preview WA.
- **Ekspektasi:** Tanpa perlu paham istilah kopi rumit, Dinda langsung tahu **apa yang dibeli, kenapa cocok, dan cara menyeduhnya di gelas**.
- **Kriteria Lolos:** Total langkah dari Beranda ke pesan WA siap kirim ≤ 6 klik.

### SC-02 — Pecinta Kopi Susu Gula Aren Rumahan
- **Persona:** Bima (19 th, anak kos, ingin racik kopi susu sendiri lebih hemat daripada jajan kafe).
- **Situasi:** Cari kopi murah, kuat, tidak tenggelam saat dicampur susu + es.
- **Langkah Uji:** Masuk `/katalog` → ketik `"kopi susu"` di search bar → filter/sort **Harga Terendah** → ketemu `Temanggung Bold` (Rp 36.000/100g) → buka detail → pilih `500g` → lihat estimasi cangkir & resep `Kopi Susu` → tambah ke keranjang.
- **Ekspektasi:** Search `"kopi susu"` menemukan `Temanggung Bold` & `Gayo Takengon` (bukan 0 hasil!).
- **Kriteria Lolos:** Harga otomatis berubah sesuai berat & pesan WA memuat berat `500g`.

### SC-03 — Penggemar V60 Manual Brew Cari Profil Sitrus
- **Persona:** Raka (21 th, mahasiswa, punya V60 & timbangan di rumah).
- **Situasi:** Mencari kopi `Light Roast` beraroma buah.
- **Langkah Uji:** Masuk `/racik` → pilih `Segar & Fruity`, `V60`, `2 cangkir` → cek hasil #1 (`Bali Kintamani`) dan #2 (`Ijen Raung`) → cek kalkulasi `360 ml air / 24 g kopi / 92°C` → klik **"Salin Resep"** → tempel di catatan HP.
- **Ekspektasi:** Teks hasil salin rapi dan mudah dibaca; user bisa membandingkan `Kintamani` (sitrus) vs `Ijen` (nanas matang).
- **Kriteria Lolos:** Clipboard berisi resep lengkap, dua alternatif pembanding muncul dengan jelas.

### SC-04 — Pembeli Desktop Tanpa WhatsApp Web / Popup Diblokir
- **Persona:** Juri ITC 9.0 menilai lewat laptop kampus tanpa login WhatsApp.
- **Situasi:** Mengisi keranjang dan menekan tombol Checkout WhatsApp.
- **Langkah Uji:** Klik `Pesan via WhatsApp` dengan popup blocker aktif.
- **Ekspektasi:** **Tidak ada klik "mati".** Muncul modal preview pesan yang memuat rincian order lengkap, tombol **"Salin Pesan"**, serta link langsung `<a>` menuju `wa.me` + catatan kecil bahwa ini nomor simulasi demo.
- **Kriteria Lolos:** Juri dapat memverifikasi output pesan pesanan sepenuhnya tanpa harus punya akun WhatsApp.

### SC-05 — User Refresh Tab & `localStorage` Rusak
- **Persona:** Pengguna yang menyimpan 2 barang lalu menutup browser dan membukanya kembali besok; atau kasus ekstrem value `kopilur_cart_v1` terisi JSON rusak (`"{broken"`).
- **Langkah Uji:** Tambah item → refresh halaman (`/katalog` lalu `/`) → cek badge keranjang tetap utuh. Lalu ubah manual `localStorage.setItem("kopilur_cart_v1", "{bad")` di DevTools → refresh.
- **Ekspektasi:** Data valid bertahan antar refresh; data rusak **tidak menyebabkan layar putih (crash)** dan aman di-reset ke keranjang kosong.
- **Kriteria Lolos:** 0 uncaught error di console.

### SC-06 — Salah Pilih Gilingan untuk Alat Seduh
- **Persona:** Sinta (pembeli pemula yang hanya punya gelas tubruk di rumah, tidak punya grinder).
- **Situasi:** Di `/produk/gayo-takengon`, ia menekan `Biji Utuh` atau `Giling Kasar`, padahal kalkulator/metode pilihannya `Tubruk`.
- **Langkah Uji:** Pilih `Tubruk` lalu pilih `Giling Kasar` atau `Biji Utuh`.
- **Ekspektasi:** Muncul catatan kuning ramah: *"Tubruk umumnya paling pas dengan Giling Halus agar ampas mengendap rapi."* disertai tombol 1-klik `Ganti ke Giling Halus`. Tidak memblokir kalau user memang sengaja mau beli biji utuh.
- **Kriteria Lolos:** Pesan jelas, sopan, dan tombol perbaikan langsung mengubah state.

### SC-07 — Order Multi-Varian, Campur Berat, & Kode Promo
- **Persona:** Panitia kelas patungan beli kopi bareng.
- **Situasi:** Tambah `Gayo Takengon (200g, Giling Halus)` + `Gayo Takengon (200g, Biji Utuh)` + `Bali Kintamani (100g, Giling Sedang)` + pakai kode `SEDULUR10`.
- **Langkah Uji:** Pastikan dua `Gayo` berbeda gilingan **menjadi 2 baris terpisah** (tidak tertimpa!), tambah qty salah satunya, masukkan promo `SEDULUR10`, ubah zona pengiriman dari `Jawa Timur` ke `Luar Jawa`, lalu coba masukkan kode salah `NGASAL`.
- **Ekspektasi:** Perhitungan subtotal, diskon, gratis ongkir (bila memenuhi), dan total akhir di UI sama persis 100% dengan teks di preview WhatsApp. Kode salah memunculkan pesan inline merah tanpa menghapus keranjang.
- **Kriteria Lolos:** Angka UI = angka di pesan WA hingga rupiah terakhir.

### SC-08 — Pengunjung HP Layar Kecil (`360×640`)
- **Persona:** Juri atau teman yang membuka link Vercel langsung dari grup WhatsApp HP.
- **Langkah Uji:** Tes semua route di lebar `360px` dan `390px`. Periksa horizontal overflow (`scrollWidth <= innerWidth`), ukuran font minimum nyaman (`>= 12px` untuk teks biasa, `>= 14–16px` untuk input agar iOS tidak auto-zoom!), dan ukuran tombol sentuh.
- **Ekspektasi:** Tidak ada teks terpotong, tidak ada kemasan bertumpuk menutupi tombol, tidak ada geser kanan-kiri tak sengaja.
- **Kriteria Lolos:** Horizontal scroll = `0px` di seluruh 6 route.

### SC-09 — Aksesibilitas `prefers-reduced-motion` & Keyboard-Only
- **Persona:** Pengguna sensitif animasi atau navigasi keyboard (`Tab` / `Shift+Tab` / `Enter` / `Escape`).
- **Langkah Uji:** Aktifkan *Reduced Motion* di browser/DevTools → scroll `/`. Coba buka `CartDrawer` pakai keyboard → tekan `Tab` → tekan `Escape`.
- **Ekspektasi:** Seluruh layer `ExplodeStory` langsung tampak terbuka jelas tanpa tertahan `autoAlpha: 0.25`. Semua tombol punya focus ring terlihat, dan `Escape` menutup drawer/modal/menu mobile.
- **Kriteria Lolos:** Tidak ada elemen penting terkunci tak terlihat saat animasi dimatikan.

### SC-10 — Juri Menguji URL Rusak / Broken Slug
- **Persona:** Juri menguji poin guidebook *"bebas error (tidak ada halaman kosong atau tautan rusak)"*.
- **Langkah Uji:** Buka `/produk/kopi-palsu` dan `/halaman-asal`, lalu refresh browser langsung di `/katalog` (saat sudah deploy di Vercel/Netlify).
- **Ekspektasi:** URL tidak dikenal menampilkan halaman `404` KOPILUR yang rapi dengan tombol balik ke Katalog/Beranda; refresh di `/katalog` tetap membuka halaman Katalog (berkat SPA rewrite).
- **Kriteria Lolos:** 0 layar putih, 0 error 404 bawaan Vercel untuk route sah.

### SC-11 — Pencarian Kosong / Typo / Sinonim
- **Persona:** User ketik `"kopi matcha"`, `"aceh"`, `"gula aren"`, atau spasi saja `"   "`.
- **Langkah Uji:** Uji keempat query tersebut di `/katalog`.
- **Ekspektasi:** `"   "` menampilkan semua varian (tidak error/kosong); `"aceh"` memunculkan `Gayo Takengon`; `"gula aren"` memunculkan `Flores Bajawa`; `"kopi matcha"` menampilkan empty state ramah dengan saran kata kunci & tombol `Reset Filter`.
- **Kriteria Lolos:** Tidak ada crash atau halaman kosong.

### SC-12 — Scroll Cepat Bolak-Balik di Laptop Spek Rendah (Intel HD 3000 / RAM 8 GB)
- **Persona:** Arya sendiri saat presentasi/uji lokal atau juri di laptop kantor standar.
- **Langkah Uji:** Scroll cepat dari atas ke bawah lalu ke atas 3× di `/` melewati `ExplodeStory`, lalu klik pindah route ke `/katalog` dan kembali ke `/`.
- **Ekspektasi:** `ScrollTrigger` tidak nyangkut di tengah layar, elemen tidak hilang/opacity tertinggal, halaman baru otomatis mulai dari posisi scroll `y = 0`, tidak ada memory leak listener Lenis dobel.
- **Kriteria Lolos:** Transisi tetap utuh dan tidak muncul warning error console.

### SC-13 — UMKM Roastery Lokal Mengadopsi Web Setelah Lomba
- **Persona:** Pemilik roastery rumahan di Sidoarjo/Surabaya (skenario **Keberlanjutan proposal poin j**).
- **Langkah Uji:** Simulasikan mengganti 1 nama produk, harga, nomor WA di `src/utils/whatsapp.ts` + `src/data/products.json` tanpa menyentuh file komponen lain → jalankan `npm run build`.
- **Ekspektasi:** Seluruh halaman (`Home`, `Catalog`, `ProductDetail`, `BrewFinder`, `About`, `CartDrawer`) otomatis memakai data baru.
- **Kriteria Lolos:** Zero edit di komponen UI saat mengganti isi produk & kontak bisnis (tinggal dokumentasikan langkah 3 baris di `README.md`).

### SC-14 — 8 Pertanyaan Jebakan Juri saat Q&A Final (10 Menit)
Wajib dikuasai **semua anggota** (tidak boleh lempar-lemparan diam!):
1. *"Kenapa tidak pakai backend dan database?"* → Sesuai kategori Frontend & kebutuhan UMKM kecil (tanpa biaya server/maintenance; cukup file JSON + `wa.me`), namun arsitektur data (`Product`, `CartItem`) terpisah bersih sehingga siap disambungkan ke REST API nanti.
2. *"Apa keunggulan dibanding Shopee/Tokopedia?"* → Tidak bersaing sebagai marketplace umum; fokus pada **pengalaman merek tunggal**, edukasi visual rasa (*Explode* + *Flavor Finder*), dan pesanan langsung tanpa komisi.
3. *"Bagian mana yang kalian buat dengan bantuan AI?"* → Jawab jujur sesuai deklarasi di proposal, sebutkan modifikasi, review, dan keputusan desain yang diambil sendiri oleh tim.
4. *"Kenapa memilih `GSAP ScrollTrigger` + `Lenis` daripada `Three.js`?"* → Agar bobot bundle ringan, tajam di teks/label, dan tetap mulus di perangkat HP/laptop juri tanpa GPU khusus.
5. *"Dari mana kalian dapat masalah dan rekomendasi fitur ini?"* → Rujuk langsung hasil **validasi minimal 3 calon pengguna** (siapa, pertanyaan, temuan nyata, perubahan yang dilakukan tim).
6. *"Bagaimana kalau pengunjung mengaktifkan reduced motion atau memakai HP kecil?"* → Tunjukkan implementasi `gsap.matchMedia()` dan layout mobile non-pin di `ExplodeStory.tsx`.
7. *"Apa beda tugas masing-masing anggota di kode?"* → Rujuk commit history per branch (`arya`, `reja`, `fatih`) — tiap anggota menjelaskan 1 file/logika andalannya sendiri.
8. *"Apakah KOPILUR ini merek sungguhan atau hasil plagiat kedai lain?"* → Tegaskan studi kasus simulasi orisinal tim; tidak mengambil logo, foto, harga, maupun data pihak lain.

---

## 10. Hygiene Frontend, Aksesibilitas, SEO Dasar, & Quality Gate

*(Semua relevan untuk Frontend statis — tanpa bloat backend.)*

### 10.1 Keamanan Ringan Frontend
- Gunakan `encodeURIComponent()` pada seluruh isi pesan `wa.me` (`src/utils/whatsapp.ts` sudah benar).
- Selalu gunakan `rel="noopener noreferrer"` pada link eksternal (`target="_blank"` atau `window.open`).
- Jangan gunakan `dangerouslySetInnerHTML` di mana pun.
- Validasi & `.trim()` input form checkout (`name`, `address`, `note`, `promoCode`) dan batasi panjang wajar (`maxLength`) agar URL `wa.me` tidak membengkak ekstrem.
- Bungkus akses `localStorage` dengan `try/catch` dan validasi struktur array/objek item saat `loadCart()`.

### 10.2 Aksesibilitas Dasar
- Kontras teks ≥ `4.5:1` untuk teks normal (perhatikan warna `Kintamani` & label badge kecil).
- Semua tombol ikon punya `aria-label` Bahasa Indonesia jelas; drawer/modal punya `role="dialog"` + `aria-modal="true"` + tombol `Escape`.
- Focus ring tetap terlihat saat navigasi keyboard (`focus-visible:outline`).
- Input form punya `<label>` / `aria-label` jelas dan error tampil terhubung (`role="alert"`).
- Gambar asli nanti wajib punya `alt` bermakna (bukan `alt="image1"`).

### 10.3 SEO & Share Preview (Penting Saat Link Vercel Dibagikan!)
- Update `document.title` dinamis di setiap route (contoh: `Katalog — KOPILUR` / `Gayo Takengon — KOPILUR`).
- Tambahkan favicon SVG KOPILUR di `public/favicon.svg`.
- Tambahkan meta `og:title`, `og:description`, `og:image`, dan `theme-color` (`#F7F3EC`) di `index.html`.
- Tambahkan `vercel.json` rewrite `/(.*) -> /index.html` untuk mencegah 404 refresh SPA.

### 10.4 Pre-Deploy Quality Gate
- [ ] `npm run typecheck` exit `0`
- [ ] `npm run build` exit `0`
- [ ] Bundle JS utama gzip tetap wajar (target `< 200 KB` gzip)
- [ ] Semua gambar WebP `< 150 KB/gambar`
- [ ] 0 error merah di DevTools Console & 0 aset 404 di Network
- [ ] Uji manual viewport: `360px`, `768px`, `1280px`, `1440px`
- [ ] Uji manual semua 14 study case (`SC-01` s.d. `SC-13`) + latihan jawaban `SC-14`
- [ ] Uji refresh langsung pada `/katalog`, `/produk/gayo-takengon`, `/racik`, `/tentang` di URL live Vercel/Netlify

---

## 11. Rencana Validasi Minimal 3 Calon Pengguna

Wajib ada di **proposal poin (f)** dan menjadi **penentu seri (*tie-breaker*) #1** di tahap penyisihan!

### 11.1 Target Responden (Realistis Tanpa Harus Kenal Pemilik UMKM)
1. **Responden 1 (Pemula):** teman sekolah / adik kelas yang suka kopi sachet/kafe manis & jarang beli biji/bubuk lokal.
2. **Responden 2 (Seduh Rumahan):** orang tua / kakak / teman yang rutin ngopi tubruk atau kopi susu di rumah.
3. **Responden 3 (Penggemar Kopi / Pelaku Lokal):** teman komunitas ngopi, atau pemilik warkop/kedai kopi kecil dekat rumah saat mampir membeli minuman (ngobrol 5 menit).

### 11.2 7 Pertanyaan Wawancara + Tugas Uji Singkat
1. *"Biasanya beli kopi di mana, dan apa yang paling bikin ragu saat beli kopi lokal secara online?"*
2. *"Kalau lihat varian seperti Gayo/Kintamani/Toraja, tahu nggak bedanya tanpa dijelaskan dulu?"*
3. *(Suruh buka web KOPILUR di HP mereka selama 2 menit tanpa dibantu)*: *"Coba cari kopi yang cocok buat selera kamu dan sampai ke tombol pesan."*
4. *"Bagian mana yang paling membantu, dan bagian mana yang bikin bingung atau terasa kepanjangan?"*
5. *"Apakah fitur bedah lapisan kopi (scroll) membantu memahami produk, atau malah terasa ribet?"*
6. *"Menurutmu, kalkulator takaran seduh + pilihan gilingan ini perlu nggak? Apa yang kurang?"*
7. *"Lebih nyaman checkout lewat WhatsApp otomatis seperti ini atau langsung di aplikasi marketplace? Kenapa?"*

### 11.3 Template Pencatatan Temuan (Isi Langsung di Proposal!)
| Responden (Inisial & Peran) | Tanggal | Pertanyaan / Tugas Uji | Temuan Kunci | Perubahan pada Web |
| :--- | :--- | :--- | :--- | :--- |
| `[R1 — contoh: D., Pelajar 17 th]` | `[Tgl]` | `[...]` | `[...]` | `[...]` |
| `[R2 — contoh: S., Ibu Rumah Tangga]` | `[Tgl]` | `[...]` | `[...]` | `[...]` |
| `[R3 — contoh: A., Pemilik Warkop / Penikmat V60]` | `[Tgl]` | `[...]` | `[...]` | `[...]` |

---

## 12. Checklist Kepatuhan Guidebook ITC 9.0 & Keputusan Terbuka Tim

### 12.1 Keputusan Terbuka untuk Dikoreksi **Reja & Fatih** Malam/Besok
Harap jawab satu per satu di grup:
1. **[KONSEP]** Setuju dengan arah *Brand Profile + E-Commerce Hybrid* + 3 pembeda (*Explode 5-Layer*, *Flavor Finder + Kalkulator*, *Checkout WA + Preview*)?
2. **[PRODUK #7]** Di filter Katalog, mau **tambah 1 produk `Liberika` simulasi** (mis. `Liberika Meranti` atau `Liberika Wonosobo`) atau **hapus tombol filter `Liberika`**?
3. **[ASET]** Siapkan aset produk dengan **Opsi A (mockup/render WebP + deklarasi AI jika pakai generator)** atau **Opsi B (ilustrasi SVG berlapis custom)**?
4. **[PROMO & ONGKIR]** Setuju dengan angka simulasi `SEDULUR10` (10% maks 25rb), `NGOPIHEMAT` (10rb min 100rb), dan ongkir 12rb / 18rb / 28rb (gratis ≥ 200rb)?
5. **[VALIDASI]** Siapa 3 calon pengguna nyata yang akan diwawancarai Reja (dan kapan target selesai — saran: **maks. 31 Des**)?
6. **[FATIH]** Konfirmasi ikut & ambil slot (Aset WebP, `/tentang` + peta SVG, audit responsive, Proposal PDF, Video Demo) paling lambat **28 Des 2026, 12.00 WIB**.
7. **[REPO]** Apakah scaffold v0.1 saat ini dipakai langsung sebagai titik awal (lalu masing-masing upgrade di branch `arya`/`reja`/`fatih`), atau mau halaman Reja & Fatih dikosongkan dulu jadi stub?

### 12.2 Ringkasan Pembagian Kepemilikan Modul (Jika Tim 3 Orang)
- **`arya` (Lead):** `Navbar` polish, `HeroShowcase` interaktif, `ExplodeStory` 5-layer ScrollTrigger, `VariantShowcase` hover geometris, `lenis.stop()/start()`, `CoffeePackGraphic` `useId()`, `vercel.json`, deploy publik, README, chat CP (6 vs 10 Jan), surat rekomendasi, pembayaran Rp 50.012, final QC.
- **`reja` (Core Commerce & Finder):** `Catalog` (sinonim search, filter seduh, sort, bundling, bereskan `Liberika`), `ProductDetail` (estimasi cangkir, qty, validasi gilingan, kalkulator inline, tab), `BrewFinder` (query param, #2/#3 alternatif, alasan dinamis, salin resep, fix typing `GrindOption`), `CartDrawer` (promo, ongkir, preview modal WA, fallback popup, `Escape`/backdrop), uji `SC-01..SC-07`, validasi 3 pengguna.
- **`fatih` (Aset, Brand Story, QA, Proposal & Video):** Aset WebP `< 150 KB`, `About` (peta SVG 6 titik, alur 4 tahap, model UMKM, FAQ accordion), `NotFound`, audit responsive (`360/768/1280/1440`) & Lighthouse/a11y, dynamic `<title>` + favicon + OG meta, berkas pendaftaran (kartu pelajar & twibbon), **Proposal PDF** baku, surat orisinalitas, & **Video Demo 3–5 menit**.
- *(Cadangan bila tim 2 orang Arya + Reja: tugas Fatih dibagi rata — Arya pegang `NotFound`, SEO/OG, Proposal format PDF, aset, deploy; Reja pegang `About` + audit responsive + validasi + skrip/rekam video bareng.)*

### 12.3 Checklist Keras Guidebook ITC 9.0
- [ ] **Konfirmasi CP** (Hylmi `+62 819 0485 0977` / Dimas `+62 851-4262-9739`) soal beda tanggal **6 vs 10 Jan 2027**.
- [ ] **Pendaftaran** (`events.hmtiudinus.org/events/itc-9`): bayar **Rp 50.012** (SeaBank `901390134410` a.n. Rahmawati), scan kartu pelajar aktif, surat rekomendasi (`bit.ly/surat-rekomendasi-itc-9`), screenshot twibbon IG tiap anggota (`bit.ly/twibbon-itc-9`).
- [ ] **Proposal PDF**: A4, Times New Roman 12pt, spasi 1.5, margin kiri 4 cm / atas-kanan-bawah 3 cm, EYD, memuat poin **a–k** (judul, latar belakang, tujuan/solusi, tech + alasan, analisis masalah & target, **validasi min. 3 pengguna**, keunikan, batasan, mockup/screenshot UI, rencana pengembangan & keberlanjutan, **deklarasi AI**).
- [ ] **Surat Orisinalitas** (`bit.ly/surat-orisinalitas-karya-itc-9`).
- [ ] **GitHub Repo**: publik/bisa diakses juri, **commit history bertahap**, `README.md` lengkap (deskripsi, tech, cara jalanin, cara adopsi UMKM).
- [ ] **Website Live**: publik di Vercel/Netlify, responsive, bebas error/halaman kosong/link mati.
- [ ] **Video Demo**: 3–5 menit, semua anggota kenalan, **1 alur utama tuntas**, penjelasan tech singkat, akses **publik** (YouTube/Drive).
- [ ] **Form Pengumpulan**: `bit.ly/pengumpulan-karya-itc-9` (target sebelum malam **6 Jan 2027**).
- [ ] **Final Offline**: Kamis, **28 Januari 2027** — Auditorium Gedung H.7, UDINUS Semarang (semua anggota hadir; presentasi 5+2 menit + Q&A 10 menit).
