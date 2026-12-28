# Rencana Kerja & Pembagian Porsi Tim (`TEAMPLAN.md`) — KOPILUR v2.0

> **Status:** `ACTIVE — BALANCED FOR 7-DAY SPRINT` (28 Des 2026)  
> **Acuan:** [`docs/PRD.md`](./PRD.md) · [`docs/FLOWS.md`](./FLOWS.md) · [`docs/ARCHITECTURE.md`](./ARCHITECTURE.md)  
> **Target Freeze Website:** **4 Januari 2027** (sisa 7 hari)  
> **Target Submit Keras:** **6 Januari 2027, 23.59 WIB** *(hal. 6 PDF menulis 10 Jan — tunggu jawaban tertulis CP)*

---

## 1. Ringkasan Keseimbangan Beban (Kenapa Dibagi Begini?)

Karena ada **4 referensi visual + 1 objek 3D `.glb` + Video Remotion**, kalau seluruh visual & layout ditaruh di Fatih, **Fatih akan jebol duluan**. Jadi **`CornerStorySection` (Café Troebel), `Navbar`, dan `Footer`** dipindah ke **Arya** agar semua anggota bisa **push cepat dan paralel sejak hari ini**.

| Anggota | Branch | Porsi Coding | Porsi Non-Coding | Fokus Utama |
| :--- | :--- | :---: | :---: | :--- |
| **Arya** *(Ketua)* | `arya` | **~35%** | **~65%** | **Admin + Proposal + Validasi** + coding shell/story (`CornerStorySection`, `Navbar`, `Footer`, `About`, `NotFound`) + **Optimisasi (bareng Reja)** |
| **Fatih** | `fatih` | **~75%** | **~25%** | **`DESIGN.md` + Aset AI + `.glb` 3D** + 2 section visual berat (`HeroSection` + `HeroCup3D`, `SignatureShowcase`) + **Video Demo (`Remotion`)** |
| **Reja** | `reja` | **~80%** | **~20%** | **Data + E-Commerce Logic** (`menu.json`, `/menu`, `/menu/:slug`, `CartContext`, `CartDrawer`, Preview WA) + **QA + Optimisasi (bareng Arya) + Deploy Vercel** |

---

## 2. Rincian Tugas & Kepemilikan File (Anti Konflik Merge)

### A. Arya — Branch: `arya` *(Lead Admin, Proposal, Story/Shell, & Optimisasi)*
**Non-Coding (Prioritas Hari Ini & Minggu Ini):**
- [ ] Chat CP ITC 9.0 (Hylmi `+62 819 0485 0977` / Dimas `+62 851-4262-9739`): konfirmasi **6 vs 10 Jan**, **1 vs 3 surat rekomendasi**, dan izin bila TU libur.
- [ ] Urus **Surat Rekomendasi Sekolah** (`bit.ly/surat-rekomendasi-itc-9`) lewat guru pembina/wali kelas/TU (minta NISN & kelas 3 orang).
- [ ] Urus pembayaran **Rp 50.012** (SeaBank `901390134410` a.n. Rahmawati).
- [ ] Kumpulkan berkas **Pendaftaran** di folder lokal pribadi (**JANGAN** taruh di repo GitHub): scan kartu pelajar aktif 3 orang + screenshot twibbon IG 3 orang (`bit.ly/twibbon-itc-9`) → submit `events.hmtiudinus.org/events/itc-9`.
- [ ] Lead **validasi minimal 3 calon pengguna** (Reja bantu 1–2 orang), simpan bukti screenshot & temuan.
- [ ] Susun **Proposal PDF baku** (A4, Times New Roman 12pt, spasi 1.5, margin kiri 4 cm / atas-kanan-bawah 3 cm, EYD, poin **a–k**, termasuk validasi & **Deklarasi AI** dari Fatih).
- [ ] Siapkan **Surat Pernyataan Keaslian Karya** (`bit.ly/surat-orisinalitas-karya-itc-9`).
- [ ] Submit akhir ke `bit.ly/pengumpulan-karya-itc-9`.

**Coding (Ringan–Menengah, Tanpa Three.js) & Optimisasi:**
- [ ] `src/context/ScrollContext.tsx` & upgrade `src/hooks/useLenisGsap.ts` (`stopScroll`/`startScroll`).
- [ ] `src/components/layout/Navbar.tsx` (`Beranda`, `Menu`, `Tentang`, badge bump, `Escape` mobile, solid scroll state) & `Footer.tsx`.
- [ ] `src/components/home/CornerStorySection.tsx` (**3 sudut kedai ala Café Troebel**: *Teras Depan, Depan Bar, Ruang Duduk/Nugas* + GSAP reveal ringan).
- [ ] `src/pages/About.tsx` (`/tentang`: cerita, jam/alamat simulasi, model adopsi UMKM 3 langkah, FAQ accordion, disclaimer).
- [ ] `src/pages/NotFound.tsx` (`404` + route `*`).
- [ ] `src/hooks/useDocumentTitle.ts`, `public/favicon.svg`, meta OG di `index.html`.
- [ ] Security headers di `vercel.json` (gabung dengan rewrite milik Reja).
- [ ] **Optimisasi Performa (bareng Reja):** `vite.config.ts` `manualChunks`, cek lazy load `HeroCup3D`, cek ukuran WebP/GLB, uji FPS di **Intel HD 3000**, cek 0 console error.
- [ ] Rapikan `README.md` & hapus file v0.1 setelah migrasi selesai (`docs/ARCHITECTURE.md` Bag. 3).

---

### B. Fatih — Branch: `fatih` *(Frontend Visual Lead, `DESIGN.md`, Aset AI, Hero 3D, & Video Remotion)*
**Desain & Aset (Push `DESIGN.md` duluan hari ini!):**
- [ ] Tulis `docs/DESIGN.md` (aturan prompt AI, skala tipografi, layout *desktop-first*, koreografi GSAP/3D, & referensi 4 situs) lalu PR cepat ke `main`.
- [ ] Perbarui `src/styles/tokens.css` ke palet v2.0 (`#F6F1E9`, `#1B1613`, `#B9382C`, `#2E5A44`, `#B45309`, `#4A2C2A`).
- [ ] Generate & kompres foto suasana kedai AI → `public/images/space/*.webp` (`<= 150 KB/gambar`, minimal 3 sudut kedai + hero poster).
- [ ] Generate & remove-bg cutout 10 menu → `public/images/menu/*.webp` (transparan, `<= 120 KB/gambar`).
- [ ] Siapkan **1 model 3D** `public/models/kopilur-cup.glb` (Draco-compressed, `<= 2,5 MB`) + tekstur label KOPILUR.
- [ ] Catat seluruh nama **tool AI** (image + 3D generator) yang dipakai lalu kirim ke Arya untuk **Deklarasi AI Proposal**.

**Coding Visual Berat (Hanya 2 Section Utama agar Fokus & Cepat):**
- [ ] `src/utils/webgl.ts` (`detectWebGL()`) & `src/components/ui/ErrorBoundary.tsx`.
- [ ] `src/components/home/HeroSection.tsx` (**KVART**), `HeroCup3D.tsx` (`React.lazy` + `pixelRatio <= 1.5` + pause saat hidden/offscreen + `dispose()`), dan `HeroCupFallback.tsx` (`2D WebP + GSAP`).
- [ ] `src/components/home/SignatureShowcase.tsx` (**`@webforge6`**: lingkaran warna dinamis, switcher 4 varian signature, hover geometris `transform-only`).
- [ ] Cek visual desktop-first (`1280px/1440px`) dan bantu poles tampilan mobile (`360px`) untuk 2 section miliknya.

**Video Demo (`Remotion`):**
- [ ] Susun & render Video Demo **3–5 menit** (target `04:15`, ikuti storyboard `docs/FLOWS.md` Bag. 3).
- [ ] **Wajib ada:** klip wajah/suara perkenalan asli 3 anggota + **rekaman layar asli 1 alur utama tuntas** di URL live Vercel (bukan full animasi slide!).
- [ ] Upload ke YouTube / Google Drive **akses publik**.

---

### C. Reja — Branch: `reja` *(Commerce/Logic, QA, Optimisasi, & Deploy)*
**Data & Fondasi (Push `menu.json` duluan hari ini!):**
- [ ] Buat `src/types/menu.ts`, `src/data/menu.json` (10 menu sesuai `PRD.md` Bag. 8.3), dan `src/data/storeConfig.ts` lalu PR cepat ke `main`.
- [ ] Buat `src/components/ui/SafeImage.tsx` (`onError` fallback warna aksen + inisial menu, `EC-09`).

**Coding E-Commerce & Interaktif:**
- [ ] `src/components/menu/MenuCard.tsx` & `src/components/home/MenuTeaserSection.tsx` (preview 4–6 menu terlaris ala FreshMart di Beranda).
- [ ] `src/pages/Menu.tsx` (`/menu`: search `.trim()`, tab kategori, sort harga, counter hasil, empty state `EC-08`).
- [ ] `src/pages/MenuDetail.tsx` (`/menu/:slug`: kustomisasi dinamis, `Panas` reset & sembunyikan `iceLevel` `EC-03`, harga real-time, qty, sticky CTA mobile, *Menu Lainnya*).
- [ ] `src/utils/cart.ts` & `src/context/CartContext.tsx` (`localStorage` `'kopilur_cart_v2'`, sanitize corrupt data `EC-04`, recompute harga dari `menu.json`, `cartKey`, qty `1–20`).
- [ ] `src/utils/whatsapp.ts` (format pesan, cek URL `<= 1.800` char `EC-07`, tanpa PII di `localStorage`).
- [ ] `src/components/layout/CartDrawer.tsx` (`stopScroll`/`startScroll`, `Escape`/backdrop, Pick-up vs Antar) & `WhatsAppPreviewModal.tsx` (`Salin Pesan` + fallback textarea `EC-10` + `<a href="wa.me">`).

**Optimisasi, QA, Deploy, & Validasi:**
- [ ] **Optimisasi Performa (bareng Arya):** `useMemo` filter/sort, cegah re-render global `CartContext`, `loading="lazy"` + `width`/`height` gambar, cek `npm run build` chunk size & `npm audit`.
- [ ] Uji **10 Edge Cases (`EC-01` s.d. `EC-10`)** dan **8 User Stories (`US-001` s.d. `US-008`)** di desktop + HP.
- [ ] Kelola `vercel.json` & **Deploy publik ke Vercel** (tes refresh langsung `/menu`, `/menu/kopi-susu-sedulur`, `/tentang` tidak 404).
- [ ] Bantu cari **1–2 responden validasi** untuk Arya.

---

## 3. Aturan Anti-Bottleneck & Sprint Cepat (28 Des – 6 Jan)

### Aturan "Jangan Saling Tunggu"
- **Reja & Arya tidak perlu menunggu aset AI / `.glb` selesai:** pakai `SafeImage` + placeholder warna aksen dari `menu.json`. Begitu Fatih push `.webp` ke `public/images/`, seluruh halaman langsung otomatis terisi!
- **Jalur `Home.tsx`:** sementara `HeroSection`/`SignatureShowcase` Fatih belum selesai, buat shell tipis agar Arya (`CornerStorySection`) dan Reja (`MenuTeaserSection`) tetap bisa menguji & merge ke `main` tanpa error build.
- **Batas Aman 3D (Decision Gate — 3 Jan Malam):** jika `HeroCup3D` (`.glb`) masih > 2,5 MB, bikin FPS drop parah, atau belum siap pada **3 Jan pukul 20.00 WIB**, otomatis kunci **`HeroCupFallback` (2D WebP + GSAP)** sebagai default agar freeze **4 Jan** tidak meleset.

### Jadwal Push Cepat
| Tanggal | Target Merge ke `main` |
| :--- | :--- |
| **28 Des (Hari 1)** | **Reja:** `menu.ts`, `menu.json`, `storeConfig.ts`, `SafeImage.tsx`<br>**Fatih:** `docs/DESIGN.md`, `tokens.css`, mulai generate aset AI + `.glb`<br>**Arya:** `ScrollContext`, `useDocumentTitle`, `NotFound`, chat CP + surat rekomendasi + tagih berkas |
| **29 – 30 Des** | **Reja:** `MenuCard`, `MenuTeaserSection`, `Menu.tsx`, `MenuDetail.tsx`<br>**Fatih:** `HeroSection` + `HeroCupFallback` + `HeroCup3D`, `SignatureShowcase`, aset WebP masuk<br>**Arya:** `Navbar`, `Footer`, `CornerStorySection`, `About.tsx`, draft awal Proposal PDF |
| **31 Des – 1 Jan** | **Reja:** `CartContext` v2, `CartDrawer`, `WhatsAppPreviewModal`, `whatsapp.ts`, deploy preview Vercel<br>**Arya + Reja:** hapus sisa file v0.1, sambungkan `Home.tsx` penuh, merge security headers `vercel.json`<br>**Fatih:** polish animasi GSAP/Lenis + 3D `.glb` final |
| **2 – 3 Jan** | **Arya + Reja (Optimisasi & QA):** `manualChunks`, audit bundle/WebP/FPS Intel HD 3000, uji `EC-01..10`, `npm audit`<br>**Fatih:** polish visual & responsive `360/768/1280/1440`, kirim daftar tool AI |
| **4 Jan (FREEZE)** | Feature-freeze website. Uji URL live Vercel + jalankan **validasi 3 pengguna nyata** |
| **5 Jan** | **Arya:** finalisasi Proposal PDF (screenshot live + validasi + Deklarasi AI) + surat orisinalitas<br>**Fatih:** rekam & render **Video Demo `Remotion`** (klip 3 anggota + screen record URL live) → upload publik |
| **6 Jan (SUBMIT)** | QC semua tautan & submit di `bit.ly/pengumpulan-karya-itc-9` sebelum malam |

---

## 4. Aturan Git & Kolaborasi (Wajib — Dicek Juri!)
- **Branch kerja:** `arya`, `fatih`, `reja` — merge ke `main` via **PR kecil** (1 fitur = 1 PR).
- **Setiap mulai kerja:** `git checkout <branch> && git fetch origin && git merge origin/main`.
- **Commit bertahap & jelas:** contoh `feat(menu): add Panas temperature iceLevel reset` — **dilarang 1 commit dump di akhir**.
- **Anti-konflik:** hanya ubah file milik sendiri (kecuali sudah koordinasi di grup `TECHOMFEST`).
- **Privasi repo publik:** dilarang commit `.env`, scan kartu pelajar, surat rekomendasi, bukti transfer, atau nomor WA pribadi.
- **Q&A Final:** tiap anggota wajib baca dan paham kode dari branch masing-masing.
