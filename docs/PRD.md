# Product Requirements Document (PRD) — **KOPILUR** (*Kopi Sedulur*) v2.0

> **Status:** `FROZEN v2.0` — Dikunci Ketua (28 Des 2026). Perubahan scope wajib disepakati bersama di grup.  
> **Kategori Lomba:** Web Development **ITC 9.0** — Frontend (SMA/SMK)  
> **Subtema:** Digitalisasi UMKM & Ekonomi Lokal  
> **Target Freeze Website:** **4 Januari 2027**  
> **Target Deliverable & Submit Final:** **4 – 6 Januari 2027** (batas keras **6 Jan 2027, 23.59 WIB**; hal. 6 PDF menulis 10 Jan — tunggu konfirmasi tertulis CP)  
> **Tim (3 Orang):** Arya · Reja · Fatih  
> **Dokumen Pendamping:** [`docs/FLOWS.md`](./FLOWS.md) · [`docs/ARCHITECTURE.md`](./ARCHITECTURE.md) · [`docs/TEAMPLAN.md`](./TEAMPLAN.md)

---

## 1. Ringkasan Eksekutif & Konsep Produk

### 1.1 Apa Itu KOPILUR?
**KOPILUR (*Kopi Sedulur*)** adalah website **kedai kopi lokal UMKM** berbasis Frontend yang menggabungkan pengalaman visual editorial sekelas *Awwwards* dengan alur pemesanan minuman yang cepat dan langsung terhubung ke WhatsApp.

Website ini dibangun untuk menjawab masalah nyata kedai kopi lokal: banyak UMKM hanya memasang menu PDF buram atau daftar teks kaku sehingga pengunjung baru (terutama Gen Z, pelajar, mahasiswa, dan pekerja lokal) tidak merasakan *vibe* kedainya, bingung memilih menu andalan, dan harus bolak-balik chat WhatsApp hanya untuk memesan.

### 1.2 Arsitektur Konsep (Menyatukan 4 Referensi Tanpa "Gado-Gado")
Setiap bagian website memiliki peran jelas yang mengalir secara alami dari **Hook → Emosi → Keinginan → Transaksi**:

| Urutan Pengalaman | Referensi Utama | Bagian di KOPILUR | Peran |
| :--- | :--- | :--- | :--- |
| **1. Hook (3 Detik Pertama)** | **KVART Obrenovac** (`kvartobrenovac.rs`) | **Beranda — Hero + 1 Objek 3D** | Menarik perhatian lewat tipografi editorial bold, atmosfer kedai, dan 1 cup kopi 3D interaktif (GSAP + Three.js). |
| **2. Emosi & Cerita Tempat** | **Café Troebel** (`cafetroebel.estrela.studio`) | **Beranda — Cerita 3 Sudut Kedai** (*"Di Sudut Jalan, Dekat Sedulur"*) & **`/tentang`** | Menampilkan suasana nyata kedai (*Teras Depan*, *Depan Bar*, *Ruang Duduk/Nugas*), jam buka, dan karakter tempat. |
| **3. Keinginan Membeli** | **`@webforge6` (Gourmet Jam)** | **Beranda — Showcase Signature** & **`/menu/:slug`** | Memamerkan minuman andalan lewat lingkaran warna, *switcher* varian, tipografi raksasa, dan *hover* geometris. |
| **4. Transaksi Cepat** | **FreshMart** | **Halaman `/menu`** + **`CartDrawer`** | Daftar harga bersih, tab kategori, pencarian, kustomisasi minuman dasar, keranjang persisten, dan checkout WhatsApp. |

> **Aturan Penyatuan Visual:** Yang diambil dari keempat referensi adalah **pola layout dan koreografi geraknya**, sementara **palet warna, tipografi, dan gaya foto AI dikunci dalam 1 Sistem Desain KOPILUR** (Bagian 7) agar seluruh halaman terasa satu identitas utuh.

### 1.3 Pernyataan Jujur Brand & Data Simulasi
- **KOPILUR (*Kopi Sedulur*)** adalah **studi kasus brand dan data simulasi (mock) orisinal tim** untuk lomba ITC 9.0, tidak berafiliasi dengan kedai lokal mana pun yang memiliki nama serupa.
- Seluruh harga, jam operasional, alamat, nomor WhatsApp tujuan, dan kode promo ditandai jelas sebagai **data simulasi** di UI (Footer & Modal Preview WA).
- Seluruh aset gambar dan model 3D yang dibuat dengan bantuan **AI generator** wajib dicatat jujur pada bagian **Deklarasi AI** di Proposal PDF.

---

## 2. Tujuan & Target Keberhasilan (*Goals & Success Metrics*)

### Tujuan Utama
1. Menghasilkan website kedai kopi UMKM **Desktop-first** dengan kualitas visual dan animasi **GSAP** sekelas *Awwwards*, namun tetap responsif rapi di mobile (`360px+`).
2. Menyediakan alur pemesanan minuman (*pick-up* / antar) yang tuntas tanpa backend melalui keranjang `localStorage` dan pratinjau pesan WhatsApp.
3. Mencapai **website selesai (feature-freeze) pada 4 Januari 2027** sehingga tanggal **4–6 Januari 2027** fokus penuh untuk validasi 3 pengguna, Proposal PDF, Video Demo, dan final QA.

### Metrik Keberhasilan
- **Kecepatan Alur Utama:** Pengunjung dapat memilih menu, mengatur racikan, hingga membuka pratinjau pesan WhatsApp dalam **≤ 5 klik** dari halaman `/menu`.
- **Performa & Kelancaran:** Animasi GSAP berjalan halus di desktop dan mobile; **LCP < 2,5 detik** pada koneksi normal; **0 console error** dan **0 aset 404**.
- **Ketahanan Akses:** Refresh langsung pada seluruh route (`/menu`, `/menu/:slug`, `/tentang`) tetap membuka halaman yang benar (SPA rewrite aktif), dan semua viewport (`360px`, `768px`, `1280px`, `1440px`) memiliki **horizontal overflow = 0px**.
- **Validasi Pengguna:** Minimal **3 calon pengguna nyata** (pelajar/mahasiswa/pekerja lokal) berhasil menyelesaikan alur pesan tanpa dibantu dan terdokumentasi di proposal.

---

## 3. Profil Pengguna Utama (2 Persona)

### Persona 1 — Raka (19 tahun) · Mahasiswa / Gen Z Pemburu Vibe & Signature Drink
- **Konteks:** Sering mencari kedai kopi lokal untuk nongkrong, nugas, atau kumpul teman. Membuka website dari **laptop** saat cari referensi, lalu mengakses lagi lewat **HP** di jalan.
- **Pain Point:** Bosan dengan kedai yang hanya menyediakan menu PDF buram di bio Instagram; ingin langsung merasakan suasana tempatnya dan tahu minuman *signature* apa yang wajib dicoba.
- **Kebutuhan:** Gambaran suasana sudut kedai yang hidup, highlight minuman andalan yang jelas, serta info lokasi dan jam buka yang cepat ditemukan.

### Persona 2 — Nadya (24 tahun) · Pekerja Lokal (*Regular Coffee Buyer*)
- **Konteks:** Bekerja di area sekitar kedai dan rutin membeli kopi sebelum masuk kerja atau di jam istirahat lewat **laptop kantor** maupun **HP**.
- **Pain Point:** Tidak sempat antre lama di kasir atau tanya daftar harga satu per satu via chat WA yang lambat; punya selera tetap (*less sugar*, *less ice*, ukuran *Large*).
- **Kebutuhan:** Daftar harga yang bersih dan bisa difilter cepat, pilihan racikan standar yang otomatis menghitung harga, keranjang transparan, dan format pesan WA siap kirim untuk *pick-up*.

---

## 4. User Stories & Kriteria Penerimaan (*Acceptance Criteria*)

### US-001 — Kesan Pertama & Hero 3D Interaktif
**Story:** Sebagai pengunjung Gen Z yang baru pertama kali membuka website, saya ingin melihat tampilan pembuka berkarakter dengan elemen kopi 3D interaktif dan navigasi yang jelas, supaya saya langsung menangkap identitas kedai KOPILUR dan tertarik menjelajah lebih jauh.
- [ ] Hero menampilkan headline editorial, subjudul singkat, 2 CTA jelas (`Lihat Menu`, `Jelajahi Suasana`), dan 1 objek cup 3D (`.glb`) interaktif terhadap cursor/scroll.
- [ ] Fallback gambar 2D WebP otomatis tampil mulus di mobile (`< 768px`), mode `prefers-reduced-motion`, atau perangkat tanpa dukungan WebGL (tanpa crash).
- [ ] Teks hero sudah terbaca jelas dalam `< 0,5 detik` setelah load.

### US-002 — Suasana 3 Sudut Kedai & Informasi Lokasi
**Story:** Sebagai mahasiswa atau pekerja lokal yang mencari tempat nongkrong/nugas, saya ingin melihat gambaran suasana tiap sudut kedai (teras, depan bar, dan ruang duduk) beserta jam buka serta lokasinya, supaya saya yakin suasananya cocok sebelum berkunjung.
- [ ] Beranda memiliki section editorial ala Café Troebel (*"Di Sudut Jalan, Dekat Sedulur"*) yang menampilkan 3 sudut suasana dengan foto AI konsisten dan animasi scroll GSAP halus.
- [ ] Halaman `/tentang` memuat cerita kedai, jam buka, alamat simulasi, tombol arah Maps (`https://`), dan blok singkat cara adopsi UMKM.

### US-003 — Showcase Minuman Signature Interaktif
**Story:** Sebagai pelanggan baru yang bingung memilih minuman andalan, saya ingin menjelajahi showcase menu *signature* dengan visual menarik, catatan rasa singkat, dan perpindahan varian yang interaktif, supaya saya cepat menemukan menu paling ikonik tanpa kewalahan membaca daftar panjang.
- [ ] Section showcase ala `@webforge6` menampilkan minimal 3–4 minuman signature dengan lingkaran warna, *switcher* varian aktif, tipografi display di belakang produk, dan tombol menuju `/menu/:slug`.
- [ ] Kartu *"Signature Lainnya"* menampilkan efek *hover* bentuk geometris warna tanpa menggeser layout (*transform-only*).

### US-004 — Daftar Harga, Pencarian, & Filter Kategori
**Story:** Sebagai pekerja lokal yang sedang buru-buru di jam istirahat, saya ingin melihat daftar menu dan harga yang rapi lengkap dengan filter kategori (Kopi Susu, Espresso, Non-Kopi, Camilan) serta kolom pencarian, supaya saya bisa menemukan minuman sesuai selera dan bujet dalam hitungan detik.
- [ ] Halaman `/menu` menampilkan jumlah hasil real-time, search bar, tab kategori (*Semua, Kopi Susu, Espresso, Non-Kopi, Camilan*), dan sort harga (*Populer, Termurah, Termahal*).
- [ ] Setiap kartu menampilkan gambar cutout WebP, nama, deskripsi singkat, harga jelas, tombol `Pilih Racikan`, dan tombol `+ Tambah` cepat.
- [ ] Pencarian tanpa hasil menampilkan *empty state* ramah dengan saran kata kunci dan tombol `Reset Filter`.

### US-005 — Detail & Kustomisasi Minuman
**Story:** Sebagai pelanggan dengan selera racikan tertentu, saya ingin memilih ukuran gelas, tingkat es, tingkat gula, dan *(opsional)* tambahan *topping* pada minuman dengan harga yang terhitung otomatis, supaya minuman yang saya pesan sesuai selera tanpa perlu mengetik ulang catatan panjang.
- [ ] Halaman `/menu/:slug` menampilkan detail rasa/komposisi dan opsi kustomisasi sesuai tipe menu (menu `Camilan` tidak menampilkan opsi es/gula; menu yang dipilih `Panas` otomatis menyembunyikan opsi level es).
- [ ] Perubahan ukuran langsung memperbarui harga di layar dan di tombol `Tambah ke Keranjang`.
- [ ] Item sama dengan racikan berbeda masuk sebagai baris terpisah di keranjang (tidak saling menimpa).

### US-006 — Keranjang Persisten & Ringkasan Belanja
**Story:** Sebagai pelanggan yang memesan lebih dari satu gelas (untuk sendiri atau patungan teman), saya ingin mengubah jumlah item, menghapus pesanan, *(opsional)* memakai kode promo, dan melihat total harga di keranjang yang tersimpan otomatis, supaya rincian belanja selalu jelas dan tidak hilang meski halaman dimuat ulang.
- [ ] `CartDrawer` menampilkan thumbnail, nama, detail racikan, tombol `-/+` (batas `1–20`), tombol hapus, tombol kosongkan keranjang, dan subtotal–total yang dihitung ulang dari data master `menu.json`.
- [ ] Keranjang bertahan setelah refresh (`localStorage`) dan tetap aman (reset ke kosong tanpa crash) jika `localStorage` rusak.
- [ ] Saat `CartDrawer` terbuka, scroll halaman belakang (`Lenis`) berhenti, dan drawer bisa ditutup dengan `X`, klik backdrop, atau tombol `Escape`.

### US-007 — Preview & Checkout Pesan WhatsApp
**Story:** Sebagai pelanggan yang ingin pesan *pick-up* tanpa antre di kasir, saya ingin melihat pratinjau pesan pesanan yang sudah terformat rapi lalu menyalin teksnya atau langsung membukanya di WhatsApp, supaya saya bisa mengirim order lengkap ke kedai dengan cepat—termasuk saat membuka website dari laptop tanpa WhatsApp Web.
- [ ] Form checkout memvalidasi Nama, Tipe Order (*Ambil di Kedai / Antar Lokal*), dan Jam Ambil/Alamat sebelum membuka Modal Preview.
- [ ] Modal Preview menampilkan teks pesan persis yang akan dikirim, label jelas *(Nomor Simulasi Demo)*, tombol `Salin Pesan` (dengan feedback `"Tersalin!"`), dan tombol `Buka WhatsApp` (`https://wa.me/...`).

### US-008 — Pengalaman Lancar Desktop-First & Responsive Mobile
**Story:** Sebagai pengunjung yang berpindah dari laptop ke HP saat sudah di jalan, saya ingin tampilan menu, animasi, dan tombol pemesanan tetap ringan serta nyaman digunakan di layar kecil, supaya saya tetap bisa menyelesaikan pesanan atau cek informasi kedai tanpa hambatan.
- [ ] Semua 5 route tampil rapi tanpa horizontal scroll (`0px` overflow) pada lebar `360px`, `768px`, `1280px`, dan `1440px`.
- [ ] Tombol navigasi mobile dan CTA detail menu (`sticky` di mobile) memiliki area tap nyaman (`>= 44px`) dan input form minimal `16px` agar tidak auto-zoom di iOS.

---

## 5. Ruang Lingkup MVP (Wajib · Bagus Kalau Ada · Nanti Dulu)

### 5.1 Wajib (Maks. 5 — Inti MVP & Alur Demo Utama)
1. **Beranda Editorial + 1 Objek 3D Interaktif (Gaya KVART + GSAP):** *Hook* 3 detik pertama untuk kualitas visual Awwwards (wajib dengan fallback 2D otomatis di mobile/non-WebGL).
2. **Section 3 Sudut Kedai & Halaman Tentang/Lokasi (Gaya Café Troebel):** Membangun emosi dan identitas kedai kopi lokal (*Teras, Bar, Ruang Duduk*, jam buka, lokasi).
3. **Showcase Minuman Signature Interaktif (Gaya `@webforge6`):** Menjadikan minuman andalan sebagai bintang visual lewat *switcher* varian, lingkaran warna, tipografi raksasa, dan *hover* geometris.
4. **Katalog Menu, Filter Kategori, & Pilihan Racikan Dasar (Gaya *FreshMart*):** Daftar harga, pencarian, filter kategori, sort harga, dan kustomisasi dasar (`Ukuran`, `Suhu/Es`, `Gula`) untuk mengamankan bobot UX 35%.
5. **Keranjang Persisten (`localStorage`) & Checkout WhatsApp + Modal Preview:** Menuntaskan alur order UMKM tanpa backend lengkap dengan tombol `Salin Pesan` dan `Buka WhatsApp`.

> **Aturan Prioritas Jika Waktu Mepet (Menuju 4 Jan):** Kelima fitur Wajib di atas tetap utuh, namun bila jadwal ketat, bagian **Kustomisasi Minuman** cukup dibatasi pada **opsi dasar (`Ukuran`, `Es`, `Gula`)** tanpa *topping* atau catatan per gelas agar kualitas visual Awwwards + GSAP + alur order WA tetap maksimal.

### 5.2 Bagus Kalau Ada (Dikerjakan Jika 5 Fitur Wajib Aman Sebelum 3 Jan)
1. **Kustomisasi Lanjutan (*Topping*, *Extra Shot*, Catatan per Gelas):** Menambah fleksibilitas order pelanggan *regular*.
2. **Transisi Antar-Halaman (*Curtain Reveal* GSAP):** Memperkuat nuansa sinematik ala `@webforge6` saat pindah route.
3. **Kode Promo Simulasi (`SEDULUR10`) & Strip Paket Bundling (Gaya *FreshMart*):** Menampilkan daya tarik promo UMKM di katalog dan keranjang.
4. **FAQ Accordion & Blok Fasilitas Kedai (Wi-Fi, Colokan, Cara *Pick-up*):** Melengkapi halaman `/tentang` untuk menjawab pertanyaan pengunjung baru.

### 5.3 Nanti Dulu (Di Luar Scope v1.0 / Non-Goals)
1. **Login Akun, Poin Loyalitas, & Database/Backend:** Tidak diwajibkan di kategori Frontend dan menyita waktu di luar rubrik.
2. **Payment Gateway (QRIS/Midtrans) & Tracking Kurir Real-Time:** Membutuhkan server dan integrasi pihak ketiga.
3. **Reservasi Meja & Denah Kursi Real-Time:** Tanpa database ketersediaan nyata, berisiko terasa palsu saat diuji juri.
4. **Kuis *Flavor/Mood Finder*, Kalkulator Seduh, *Explode Component*, & Toko Biji Roastery:** Diparkir agar fokus 100% pada konsep kedai kopi lokal tetap tajam dan bebas bingung.
5. **Dashboard Admin / CMS:** Untuk MVP lomba dan adopsi UMKM awal, pengelolaan menu cukup via 1 file JSON statis (`src/data/menu.json`).

---

## 6. Alur Pengguna (*Golden Path*) & Arsitektur Halaman

### 6.1 Alur Pengguna Langkah demi Langkah
```mermaid
flowchart LR
    A["1. Buka / (Hero KVART + 3D)"] --> B["2. Scroll Suasana Kedai (Troebel)"]
    B --> C["3. Showcase Signature (@webforge6)"]
    C --> D["4. Daftar Menu & Filter (/menu FreshMart)"]
    C --> E["5. Detail & Kustomisasi (/menu/:slug)"]
    D --> E
    D --> F["6. CartDrawer (localStorage)"]
    E --> F
    F --> G["7. Modal Preview WA -> Buka WA / Salin Pesan"]
```

1. **Buka `/`:** Pengunjung disambut animasi singkat, Hero KVART + 1 cup 3D interaktif, dan 2 CTA utama.
2. **Scroll Suasana Kedai:** Melihat 3 sudut kedai (*Teras Depan*, *Depan Bar*, *Ruang Duduk*) + jam buka.
3. **Scroll Showcase Signature:** Mencoba *switcher* minuman andalan dan *hover* geometris, lalu klik minuman atau `Lihat Semua Menu`.
4. **Cari & Filter di `/menu`:** Memfilter kategori (*Kopi Susu, Espresso, Non-Kopi, Camilan*), cari nama/rasa, atau sort harga; klik `+ Tambah` cepat atau buka detail.
5. **Kustomisasi di `/menu/:slug`:** Memilih ukuran, suhu/es, gula, dan jumlah → harga otomatis berubah → `Tambah ke Keranjang`.
6. **Review di `CartDrawer`:** Ubah qty/hapus item, pilih *Ambil di Kedai (Pick-up)* atau *Antar Lokal*, isi Nama & Jam Ambil/Alamat.
7. **Kirim via WhatsApp:** Klik `Preview Pesan WhatsApp` → cek rincian di modal → klik `Buka WhatsApp` atau `Salin Pesan`.

### 6.2 Peta Route & Isi Halaman
| Route | Halaman | Komponen & Konten Utama |
| :--- | :--- | :--- |
| `/` | `Home` | 1) `HeroSection` (KVART + `HeroCup3D` / fallback 2D); 2) `CornerStorySection` (3 sudut kedai ala Troebel); 3) `SignatureShowcase` (`@webforge6` lingkaran warna, *switcher*, *hover* geometris); 4) `MenuTeaserSection` (4–6 menu terlaris ala FreshMart + CTA ke `/menu`). |
| `/menu` | `Menu` | Header + counter hasil, search bar, tab kategori, sort harga, strip promo *(opsional)*, grid `MenuCard` (gambar cutout, harga, `Pilih Racikan`, `+ Tambah`), dan *empty state*. |
| `/menu/:slug` | `MenuDetail` | Breadcrumb, foto editorial besar, deskripsi rasa & komposisi, panel kustomisasi dinamis + qty + harga real-time + tombol `Tambah ke Keranjang` (*sticky* di mobile), dan 3 kartu *"Menu Lainnya"*. |
| `/tentang` | `About` | Cerita & visi misi KOPILUR, highlight 3 sudut kedai & fasilitas simulasi, alamat + jam buka + link Maps, blok **Model Adopsi UMKM (3 Langkah)**, FAQ accordion *(opsional)*, dan disclaimer simulasi. |
| `*` | `NotFound` | Tampilan `404` rapi dengan tombol kembali ke Beranda dan Daftar Menu (untuk URL salah atau `:slug` tidak ditemukan). |
| *(Global)* | `Navbar`, `CartDrawer`, `Footer` | Navigasi (`Beranda`, `Menu`, `Tentang`, tombol `Keranjang` + badge), drawer keranjang + modal preview WA, serta footer informasi simulasi & tautan repo. |

---

## 7. Sistem Desain Visual, Aset AI, & Blueprint Motion

### 7.1 Sistem Desain Terkunci (Kontras WCAG AA ≥ 4.5:1 — Rincian Lengkap di [`docs/design.md`](./design.md))
- **Satu Warm Neutral Ramp + 1 Aksen Chrome (Anti-Slop):**
  - **Dark Warm (Act 0–3 & Footer):** `#12110F` (deepest), `#161513` (page), `#1C1A18` (card), `#262421` (raised), teks `#EFE9DE` / `#AAA398` / `#8A847A` (`#999288` di raised), hairline `rgba(239,233,222,0.08)`.
  - **Light Warm (Act 4, `/menu`, `/menu/:slug`, `/tentang`, `CartDrawer`):** `#F7F4EE` (page), `#FDFBF7` (card), `#EFE9DF` (raised), teks `#1F1B16` / `#5E554A` / `#6B6257`, hairline `rgba(31,27,22,0.08)`.
  - **Aksen Tunggal Chrome:** Terracotta `#B9382C` (hover `#9E2C22`, active `#84241B`; teks aksen di Dark Warm memakai `#E06D60`), serta titik status buka hangat `#D48A45`.
- **7 Varian Signature & Best Seller (Act 3 — Shared 3D Cup, warna hidup pada material cairan & indikator switcher):**
  - `Kopi Susu Sedulur` (`#B9382C`) · `Matcha` (`#2E5A44`) · `Taro` (`#4F3B63`) · `Americano` (`#5C4332`) · `Karamel` (`#9A5218`) · `Black Mont` (`#463228`) · `Kopi Tubruk` (`#3C3028`).
- **Tipografi (Maks. 2 Keluarga — Google Fonts + `font-display: swap`):**
  - **Display Serif:** `Fraunces` (bobot `400–600`, khusus judul besar editorial & wordmark)
  - **UI Sans:** `Plus Jakarta Sans` (bobot `400–600`, UI, menu, harga `tabular-nums`, label *sentence case* — tanpa `JetBrains Mono`)

### 7.2 Strategi Aset Visual (Full AI Generator)
- **Aturan Konsistensi Prompt:** Semua foto suasana kedai memakai pencahayaan *warm daylight / golden hour* bernuansa kafe lokal modern; semua foto menu minuman memakai sudut pandang setinggi mata (*eye-level*) pada latar bersih lalu di-*remove background* menjadi **WebP transparan**.
- **Budget Ukuran Aset:**
  - Foto suasana / editorial: format `.webp`, maks. **150 KB/gambar**, disimpan lokal di `public/images/space/`.
  - Cutout minuman & camilan (8–12 menu): format `.webp` transparan, maks. **120 KB/gambar**, disimpan di `public/images/menu/`.
  - **1 Model 3D Hero:** format `.glb` (Draco-compressed), maks. **2,5 MB**, disimpan di `public/models/kopilur-cup.glb`, dibuat via AI 3D generator (Meshy/Tripo3D) atau aset CC0 dengan tekstur label KOPILUR.
- **Kepatuhan:** Tidak memakai foto produk merek komersial asli; seluruh alat AI yang dipakai dicatat di Proposal PDF.

### 7.3 Blueprint Motion (`GSAP` + `Lenis` + 1 Objek 3D)
1. **Sinkronisasi `Lenis` + `GSAP`:**
   - Hubungkan `lenis.on("scroll", ScrollTrigger.update)` dan `gsap.ticker` satu kali di root app.
   - Ekspor kontrol `stopScroll()` / `startScroll()` via context agar `CartDrawer` dan Modal Preview WA menghentikan scroll latar belakang saat terbuka.
   - Pindah route wajib reset posisi scroll ke `y = 0` dan memanggil `ScrollTrigger.refresh()`.
2. **Aturan `gsap.matchMedia()` & Performa:**
   - Bungkus animasi scroll dalam `gsap.matchMedia()` dan wajib panggil `mm.revert()` saat unmount.
   - **Properti aman GPU saja:** hanya animasikan `x`, `y`, `scale`, `rotation`, dan `autoAlpha`. Dilarang menganimasikan `width`, `height`, `top`, `left`, atau `filter: blur()` besar per frame.
   - **`prefers-reduced-motion: reduce`:** matikan Lenis, nonaktifkan animasi 3D/scrub, dan tampilkan seluruh konten langsung terlihat jelas.
3. **Guardrail 1 Objek 3D (`HeroCup3D`):**
   - Dimuat **lazy (`React.lazy` + `Suspense`)** di belakang placeholder gambar 2D WebP agar *first paint* instan.
   - Aktif di desktop (`>= 768px`) dengan dukungan WebGL; otomatis memakai **gambar 2D WebP + animasi GSAP ringan** pada mobile `< 768px`, `reduced-motion`, atau jika terjadi `webglcontextlost` / error load (dibungkus `ErrorBoundary`).

---

## 8. Kebutuhan Fungsional (`FR`) & Kontrak Data

### 8.1 Daftar Kebutuhan Fungsional
- **FR-01:** Sistem harus menampilkan 1 objek 3D interaktif di Hero pada desktop yang mendukung WebGL dan otomatis beralih ke gambar 2D WebP jika gagal/mobile.
- **FR-02:** Sistem harus menyajikan 8–12 item menu (terbagi dalam `Kopi Susu`, `Espresso`, `Non-Kopi`, `Camilan`) dari satu sumber data statis `src/data/menu.json`.
- **FR-03:** Halaman `/menu` harus mendukung pencarian teks (`.trim().toLowerCase()` pada nama, deskripsi, dan kata kunci rasa), filter kategori, dan sort harga secara real-time tanpa reload halaman.
- **FR-04:** Halaman `/menu/:slug` harus merender opsi kustomisasi sesuai kapabilitas item; apabila suhu diubah menjadi `Panas`, pilihan `iceLevel` wajib di-reset (`undefined`) dan disembunyikan.
- **FR-05:** Harga item pada tombol tambah, `CartDrawer`, dan pesan WhatsApp harus **selalu dihitung ulang dari `src/data/menu.json`** (tidak memercayai angka harga yang tersimpan di `localStorage`).
- **FR-06:** Keranjang harus membedakan item berdasarkan kunci unik `cartKey = "${menuId}|${sizeId}|${temp}|${ice}|${sugar}"` sehingga racikan berbeda menjadi baris terpisah.
- **FR-07:** Keranjang harus membatasi kuantitas tiap baris antara `1` hingga `20` (tombol `-` pada qty `1` menghapus item atau menampilkan konfirmasi ringkas).
- **FR-08:** `CartDrawer` harus menyimpan hanya komposisi keranjang di `localStorage`, sedangkan data pribadi form checkout (`nama`, `alamat/jam ambil`, `catatan`) hanya berada di state sementara memori browser.
- **FR-09:** Sebelum membuka `https://wa.me/...`, sistem wajib menampilkan **Modal Preview Pesan** berisi rincian pesanan terformat rapi, label simulasi, tombol `Salin Pesan`, dan tombol `Buka WhatsApp`.
- **FR-10:** Apabila panjang URL `wa.me` melebihi `1.800` karakter (order sangat banyak), sistem harus menampilkan peringatan ramah untuk memakai tombol `Salin Pesan`.
- **FR-11:** Semua route harus memperbarui `document.title` secara dinamis dan memiliki halaman `404` (`NotFound`) untuk path atau `:slug` tidak dikenal.
- **FR-12:** Konfigurasi `vercel.json` wajib menyertakan SPA rewrite `/(.*) -> /index.html` dan HTTP security headers dasar.

### 8.2 Kontrak Data TypeScript (`src/types/menu.ts`)
```ts
export type MenuCategory = "Kopi Susu" | "Espresso" | "Non-Kopi" | "Camilan";
export type TemperatureOption = "Dingin" | "Panas";
export type IceLevel = "Normal Ice" | "Less Ice" | "No Ice";
export type SugarLevel = "Normal Sugar" | "Less Sugar" | "No Sugar";

export interface SizeOption {
  id: "regular" | "large";
  label: string;         // "Regular (250ml)" | "Large (350ml)"
  priceDelta: number;    // 0 | 5000
}

export interface MenuItem {
  id: string;
  slug: string;
  name: string;
  category: MenuCategory;
  shortDesc: string;
  storyDesc: string;
  tastingNotes: string[];
  basePrice: number;
  isSignature: boolean;
  isBestSeller?: boolean;
  accentColor: string;   // hex kontras AA untuk SignatureShowcase
  image: string;         // "/images/menu/kopi-susu-sedulur.webp"
  searchKeywords: string[];
  customization: {
    sizes?: SizeOption[];
    temperatures?: TemperatureOption[];
    hasIceLevel: boolean;
    hasSugarLevel: boolean;
  };
}

// Disimpan di localStorage (TANPA harga mentah — harga selalu dihitung ulang dari menu.json)
export interface StoredCartItem {
  cartKey: string;
  menuId: string;
  sizeId?: "regular" | "large";
  temperature?: TemperatureOption;
  iceLevel?: IceLevel;
  sugarLevel?: SugarLevel;
  qty: number;
}
```

### 8.3 Daftar Starter 12 Menu (`src/data/menu.json` — Sinkron `docs/design.md`)
Acuan tunggal untuk aset WebP AI (Fatih) dan data JSON (Reja). **7 varian pertama** tampil pada Act 3 (*Shared 3D Cup*):

| ID | Nama Menu | Slug | Kategori | Base Price (Mock) | Signature? | Aksen Varian* |
| :--- | :--- | :--- | :--- | :--- | :-: | :--- |
| `kpl-01` | `Kopi Susu Sedulur` | `kopi-susu-sedulur` | `Kopi Susu` | Rp 20.000 | Ya | `#B9382C` |
| `kpl-02` | `Matcha` | `matcha` | `Non-Kopi` | Rp 24.000 | Ya | `#2E5A44` |
| `kpl-03` | `Taro` | `taro` | `Non-Kopi` | Rp 22.000 | Ya | `#4F3B63` |
| `kpl-04` | `Americano` | `americano` | `Espresso` | Rp 16.000 | Ya | `#5C4332` |
| `kpl-05` | `Karamel` | `karamel` | `Kopi Susu` | Rp 24.000 | Ya | `#9A5218` |
| `kpl-06` | `Black Mont` | `black-mont` | `Espresso` | Rp 25.000 | Ya | `#463228` |
| `kpl-07` | `Kopi Tubruk` | `kopi-tubruk` | `Espresso` | Rp 12.000 | Ya | `#3C3028` |
| `kpl-08` | `Espresso Panas` | `espresso-panas` | `Espresso` | Rp 15.000 | — | `#5C4332` |
| `kpl-09` | `Cokelat Hangat` | `cokelat-hangat` | `Non-Kopi` | Rp 21.000 | — | `#4A2C2A` |
| `kpl-10` | `Roti Bakar Aren` | `roti-bakar-aren` | `Camilan` | Rp 18.000 | — | `#9A5218` |
| `kpl-11` | `Pisang Goreng Gula` | `pisang-goreng-gula` | `Camilan` | Rp 15.000 | — | `#9A5218` |
| `kpl-12` | `Kue Lapis Kopi` | `kue-lapis-kopi` | `Camilan` | Rp 16.000 | — | `#463228` |

*\*Aksen varian hanya hidup di material cairan 3D & indikator switcher; chrome tombol tetap Terracotta `#B9382C` / Light Warm sesuai [`docs/design.md`](./design.md).*  
*(Catatan: item `Camilan` wajib set `hasIceLevel: false`, `hasSugarLevel: false`, tanpa `temperatures`; `Kopi Tubruk` & `Espresso Panas` hanya `Panas` dengan `hasIceLevel: false`.)*

### 8.4 Rencana Migrasi Bersih dari Scaffold v0.1 → v2.0
Karena kode v0.1 di repo masih memakai konsep lama (roastery biji kemasan), saat mulai implementasi v2.0 kita lakukan pembersihan terarah:
- **Ganti / Refactor:** `src/data/products.json` → `src/data/menu.json`; `src/types/product.ts` → `src/types/menu.ts`; `Catalog.tsx` → `Menu.tsx` (`/menu`); `ProductDetail.tsx` → `MenuDetail.tsx` (`/menu/:slug`); update `CartContext.tsx`, `CartDrawer.tsx`, `whatsapp.ts`, `Home.tsx`, `About.tsx`.
- **Hapus Komponen Lama yang Tidak Dipakai:** `ExplodeStory.tsx`, `BrewFinder.tsx`, `CoffeePackGraphic.tsx`, `src/utils/brew.ts` agar struktur repo bersih, kecil, dan tidak membingungkan juri saat review kode.
- **Pertahankan & Tingkatkan:** `useLenisGsap.ts` (tambah `stopScroll`/`startScroll`), `Navbar.tsx`, `Footer.tsx`, `format.ts`, dan `tokens.css` (perbarui ke palet v2.0).

---

## 9. Audit Kritis: Edge Cases, Keamanan, & Privasi

Bagian ini merangkum seluruh potensi celah yang ditemukan saat review kritis beserta perbaikan wajibnya:

### 9.1 Matriks Edge Cases & Penanganannya
| # | Skenario Edge Case | Risiko Jika Diabaikan | Perbaikan Wajib di v2.0 |
| :- | :--- | :--- | :--- |
| **EC-01** | Perangkat tanpa WebGL / `webglcontextlost` / file `.glb` gagal load | Hero kosong atau halaman crash putih | Bungkus `HeroCup3D` dalam `ErrorBoundary` + listener `webglcontextlost` → fallback instan ke gambar 2D WebP. |
| **EC-02** | Juri membuka dari laptop tanpa WhatsApp Web atau popup blocker aktif | Tombol pesan terlihat mati / tidak merespons | Wajib tampilkan **Modal Preview** berisi teks lengkap, tombol `Salin Pesan` (+ fallback clipboard), dan tag `<a href="https://wa.me/...">`. |
| **EC-03** | User mengubah suhu dari `Dingin` (`Less Ice`) ke `Panas` | Pesan WA aneh: *"Panas · Less Ice"* | Event pilih `Panas` otomatis mengosongkan `iceLevel` dan menyembunyikan opsi es di UI. |
| **EC-04** | `localStorage` rusak (`"{bad"`) atau berisi `menuId` lama yang sudah dihapus | Aplikasi crash saat buka halaman | `try/catch` saat `JSON.parse` + filter hanya item yang `menuId`-nya valid di `menu.json` & `qty` di-clamp `1..20`. |
| **EC-05** | `CartDrawer` terbuka tapi scroll mouse menggerakkan halaman belakang | UX berantakan dan sulit menekan tombol Checkout | Panggil `lenis.stop()` saat drawer/modal buka, `lenis.start()` saat tutup, beri `data-lenis-prevent` di list keranjang. |
| **EC-06** | Juri melakukan refresh langsung di `/menu` atau `/menu/kopi-susu-sedulur` | Muncul 404 bawaan server Vercel/Netlify | Tambahkan `vercel.json` rewrite `/(.*) -> /index.html`. |
| **EC-07** | Order sangat banyak sehingga panjang URL `wa.me` > 1.800 karakter | Pesan terpotong saat membuka WhatsApp | Cek panjang URL; jika > 1.800 karakter tampilkan notifikasi ramah untuk memakai tombol `Salin Pesan`. |
| **EC-08** | Search diisi spasi `"   "` atau kata tak cocok (`"matcha matcha"`) | Halaman kosong tanpa arah | `.trim()` query (spasi kosong = tampil semua); 0 hasil menampilkan *empty state*, saran kata kunci, dan `Reset Filter`. |
| **EC-09** | File gambar WebP menu/suasana gagal dimuat (`onError`) | Muncul ikon gambar pecah yang merusak estetika | Tambahkan fallback placeholder berwarna `accentColor`/krem dengan inisial menu yang rapi (zero broken image icon). |
| **EC-10** | `navigator.clipboard.writeText()` ditolak atau tidak tersedia | Tombol `Salin Pesan` gagal diam-diam | Tangkap error dan tampilkan fallback manual (`textarea` terseleksi otomatis + instruksi `Ctrl+C` / tahan-salin). |

### 9.2 Keamanan & Privasi (Frontend Statis)
1. **Anti-XSS & Render Aman:** Dilarang keras memakai `dangerouslySetInnerHTML`, `innerHTML`, atau `eval()`. Semua data teks dirender aman oleh JSX React.
2. **Anti-Manipulasi Harga Client-Side:** `localStorage` tidak menyimpan harga; subtotal dan total akhir selalu dihitung ulang dari master data `src/data/menu.json`.
3. **Privasi Data di Perangkat Bersama:** Data pribadi form checkout (`Nama`, `Alamat/Jam Ambil`, `Catatan`) **tidak disimpan ke `localStorage`** agar tidak tertinggal di komputer lab sekolah atau laptop juri.
4. **Anti-Kebocoran Data Pribadi di Repo Publik:** Nomor WhatsApp tujuan dan alamat kedai di kode wajib memakai **nomor/data simulasi publik** (bukan nomor WA pribadi anggota tim), dan bebas dari API key/secret.
5. **Keamanan Tautan Eksternal:** Semua pesan WA dibungkus `encodeURIComponent()`, batas input form (`nama` ≤ 60, `alamat` ≤ 160, `catatan` ≤ 120 karakter), semua link keluar memakai `https://` + `rel="noopener noreferrer"`.
6. **HTTP Security Headers (`vercel.json`):**
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
7. **Supply Chain Hygiene:** Semua gambar WebP dan `.glb` di-host lokal di `public/` (tanpa hotlink domain asing) dan jalankan `npm audit` sebelum deploy final.

---

## 10. Pembagian Tim, Timeline, & Quality Gate ITC 9.0

### 10.1 Pembagian Kepemilikan Modul (Selaras Pola Techcomfest + Optimisasi)
Rincian lengkap checklist, urutan dependency, dan aturan PR tersedia di [`docs/TEAMPLAN.md`](./TEAMPLAN.md).

- **Arya (`arya`) — Administrasi, Proposal, Docs, Story/Shell Coding, & Optimisasi (bareng Reja):**
  - *Non-coding:* Chat CP (beda tanggal 6 vs 10 Jan + surat rekomendasi), urus surat rekomendasi sekolah, bayar **Rp 50.012**, kumpul scan kartu pelajar & twibbon IG, lead **validasi min. 3 calon pengguna**, **Proposal PDF baku (a–k + Deklarasi AI)**, surat orisinalitas, `README.md`, dan submit akhir.
  - *Coding & Optimisasi:* Kontrak docs (`PRD`, `FLOWS`, `ARCHITECTURE`, `TEAMPLAN`), `ScrollContext`, `Navbar`, `Footer`, **`CornerStorySection` (3 sudut kedai ala Café Troebel)**, halaman `About` (`/tentang`), `NotFound` (`404`), dynamic `<title>`/favicon/OG meta, security headers di `vercel.json`, dan **optimisasi performa bersama Reja** (bundle split, lazy chunk `HeroCup3D`, WebP/GLB check, FPS Intel HD 3000, 0 console error).
- **Fatih (`fatih`) — Frontend Visual Lead, `DESIGN.md`, Aset AI, 3D Hero, & Video Demo (`Remotion`):**
  - *Desain & Aset:* `docs/design.md`, `tokens.css` v2.0, aset **full AI generator** (`public/images/space/` ≤ 150 KB, mulai 6–12 foto *Ruang Kami*; `public/images/menu/` ≤ 120 KB untuk 12 menu) + 1 model `.glb` Draco (≤ 2,5 MB) `public/models/kopilur-cup.glb`, serta daftar tool AI untuk Deklarasi AI Proposal.
  - *Coding Visual Berat (fokus 5-Act 3D Hero → Signature):* `HeroSection` (Act 0 `<= 0.8s` + Act 1–2) + `HeroCup3D` (Three.js lazy + fallback 2D WebP + Hard Stop `rAF` saat keluar Act 3) + `ErrorBoundary` + `detectWebGL()`, serta `SignatureShowcase` (7 varian *shared 3D cup*, switcher, indikator warna), plus audit visual `360/768/1280/1440` untuk section miliknya.
  - *Video Demo 3–5 menit (`Remotion`):* Susun & render video pakai Remotion — **wajib memasukkan klip perkenalan asli 3 anggota + rekaman layar asli 1 alur utama tuntas**, lalu upload akses publik.
- **Reja (`reja`) — Commerce/Logic, QA, Optimisasi (bareng Arya), & Deploy:**
  - *Data & Fungsional:* `src/data/menu.json` (12 menu sinkron `design.md`), `src/types/menu.ts`, `storeConfig.ts`, `SafeImage.tsx`, `MenuCard.tsx`, `MenuTeaserSection` di Beranda, halaman `Menu` (`/menu` gaya FreshMart), halaman `MenuDetail` (`/menu/:slug`: kustomisasi dinamis, `Panas` reset `iceLevel`, sticky CTA mobile), `CartContext` (`localStorage` tanpa PII, recompute harga dari `menu.json`, `cartKey`, qty `1–20`), `CartDrawer` + Modal Preview WA (`whatsapp.ts`, fallback >1.800 chars, clipboard fallback, `lenis.stop()/start()`).
  - *Optimisasi, QA & Deploy:* **Optimisasi performa bersama Arya** (memoisasi filter/sort, lazy image, bundle check, `npm audit`), uji penuh `US-001..008` & `EC-01..10`, kelola `vercel.json` + **Deploy Vercel/Netlify**, dan bantu cari 1–2 responden validasi.

### 10.2 Timeline Eksekusi (28 Desember 2026 – 6 Januari 2027)
| Tanggal | Fokus Utama | Output Harian |
| :--- | :--- | :--- |
| **28 Des** | Kunci PRD v2.0, bersihkan scaffold v0.1, mulai generate aset AI (gambar + 1 `.glb`) | Repo bersih, `menu.json` siap, palet & font aktif, draft aset AI terkumpul. |
| **29 – 30 Des** | Build inti paralel: Arya (Hero 3D + Signature `@webforge6`), Reja (`/menu` + `/menu/:slug`), Fatih (Aset WebP final + 3 Sudut Kedai Troebel) | Seluruh halaman utama & aset lokal jalan di local dev. |
| **31 Des – 1 Jan** | Integrasi `CartDrawer` + Modal Preview WA + `/tentang` + `NotFound` + sinkronisasi GSAP/Lenis | Alur *Golden Path* dari `/` sampai Preview WA tuntas 100%. |
| **2 – 3 Jan** | Polish visual Awwwards, uji fallback 3D/mobile `360px`, *Bagus Kalau Ada* (promo/curtain/FAQ jika aman), bug fixing | Deploy preview Vercel, 0 console error, semua edge case lolos. |
| **4 Jan (FREEZE)** | **Feature-Freeze Website**, uji lintas perangkat, mulai validasi 3 pengguna nyata | URL live stabil + catatan hasil validasi 3 pengguna. |
| **5 Jan** | Penyusunan **Proposal PDF** (termasuk hasil validasi & deklarasi AI) + rekam & edit **Video Demo 3–5 menit** | Draft final Proposal PDF + Video Demo publik siap review. |
| **6 Jan (SUBMIT)** | Final check semua tautan, surat orisinalitas, `README.md`, dan **Submit sebelum 23.59 WIB** | Karya terkumpul resmi ke form ITC 9.0. |

### 10.3 Pre-Deploy & Submission Quality Gate
- [ ] `npm run typecheck` dan `npm run build` keluar dengan exit code `0`.
- [ ] 0 error merah di DevTools Console & 0 aset 404 di tab Network.
- [ ] Uji 3D fallback (matikan WebGL / viewport `360px` / `prefers-reduced-motion`) berjalan mulus tanpa layar putih.
- [ ] Uji refresh langsung pada `/menu`, `/menu/:slug`, dan `/tentang` di URL live Vercel berhasil (tidak 404).
- [ ] Uji seluruh 10 Edge Case (`EC-01` s.d. `EC-10`) dan 8 User Story (`US-001` s.d. `US-008`) di browser nyata.
- [ ] Commit history di GitHub menunjukkan kontribusi bertahap dari semua anggota tim.
- [ ] Deliverable ITC 9.0 lengkap: URL live, Repo GitHub publik + `README.md`, Proposal PDF (format baku + validasi 3 pengguna + deklarasi AI), Surat Orisinalitas, dan Video Demo 3–5 menit (1 alur utama tuntas).
