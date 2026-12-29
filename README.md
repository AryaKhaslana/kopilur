# KOPILUR — Kopi Sedulur

Website kedai kopi lokal UMKM berbasis Frontend untuk lomba **Web Development ITC 9.0 (Kategori Frontend — SMA/SMK)**, subtema **Digitalisasi UMKM & Ekonomi Lokal**.

> Seluruh harga, jam operasional, alamat, nomor WhatsApp tujuan, kode promo, dan profil tempat pada proyek ini adalah **data simulasi (mock)** orisinal tim sesuai ketentuan kategori Frontend tanpa backend wajib. Tidak berafiliasi dengan kedai kopi mana pun yang bernama serupa.

## Fitur Utama
- **Beranda 5 Act (`/`):** `Preloader` sinkron kesiapan 3D, `HeroSection` + `HeroCup3D` (lazy Three.js, sudut 3/4, fallback 2D otomatis), `IntroSection`, `SignatureShowcase` (6 varian 3D Draco dengan unpin bersih), dan `SpaceSection` (`#ruang-kami`, 12 foto editorial).
- **Menu & Racikan (`/menu`, `/menu/:slug`):** 14 item menu (6 varian signature 3D), filter kategori, pencarian, urutan harga, serta kustomisasi ukuran, penyajian, es, dan gula.
- **Keranjang & WhatsApp:** state keranjang disimpan di `localStorage` tanpa harga mentah (selalu dihitung ulang dari `src/data/menu.json`), validasi form checkout, dan pratinjau pesan WhatsApp dengan tombol salin & batas panjang URL aman.
- **Halaman Pendukung:** `/tentang` (cerita singkat, 3 sudut kedai, lokasi/jam buka, model adopsi UMKM) dan `404` (`NotFound`), serta `CustomCursor` adaptif khusus desktop pointer presisi.

## Dokumentasi Proyek (`docs/`)
- [`docs/PRD.md`](./docs/PRD.md) — Product Requirements Document
- [`docs/design.md`](./docs/design.md) — Spesifikasi desain visual v2.0 (token WCAG AA, koreografi 5 Act, resep prompt aset)
- [`docs/FLOWS.md`](./docs/FLOWS.md) — Alur pengguna end-to-end & cabang fallback
- [`docs/SYSTEM-FLOW.md`](./docs/SYSTEM-FLOW.md) — Alur sistem teknis internal
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — Arsitektur data satu arah & struktur folder
- [`docs/TEAMPLAN.md`](./docs/TEAMPLAN.md) — Rencana kerja tim

## Tech Stack
- **React 19 + TypeScript 7 + Vite 8**
- **Tailwind CSS v4**
- **React Router 7**
- **GSAP (`ScrollTrigger`) + Lenis**
- **Three.js** *(lazy-loaded khusus `HeroCup3D` dengan Draco bundled lokal dan fallback 2D WebP)*
- **Lucide React**
- **Vitest + Testing Library**

## Menjalankan Proyek
```bash
npm install
npm run dev
```

Pengujian, cek tipe, verifikasi aset, dan build produksi:
```bash
npm test
npm run typecheck
node scripts/verify-assets.mjs
npm run build
npm run preview
```

*(Tidak membutuhkan `.env` atau server backend.)*
