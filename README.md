# KOPILUR — Kopi Sedulur

Website kedai kopi lokal UMKM berbasis Frontend untuk lomba **Web Development ITC 9.0 (Kategori Frontend — SMA/SMK)**, subtema **Digitalisasi UMKM & Ekonomi Lokal**.

> Seluruh harga, jam operasional, alamat, nomor WhatsApp tujuan, kode promo, dan profil tempat pada proyek ini adalah **data simulasi (mock)** orisinal tim sesuai ketentuan kategori Frontend tanpa backend wajib. Tidak berafiliasi dengan kedai kopi mana pun yang bernama serupa.

## Dokumentasi Proyek (`FROZEN v2.0`)
- [`docs/PRD.md`](./docs/PRD.md) — Product Requirements Document v2.0 (konsep, user stories, 12 menu, edge cases, keamanan statis)
- [`docs/design.md`](./docs/design.md) — Spesifikasi desain visual v2.0 (5-Act 3D, 7 varian signature, 2 font, token WCAG AA, resep prompt AI)
- [`docs/FLOWS.md`](./docs/FLOWS.md) — Alur pengguna end-to-end, cabang error/fallback, & storyboard video demo
- [`docs/SYSTEM-FLOW.md`](./docs/SYSTEM-FLOW.md) — Alur sistem teknis internal (sequence diagram, state machine, lifecycle WebGL/Lenis/localStorage)
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — Diagram arsitektur data satu arah, strategi optimisasi, struktur folder v2.0, & peta migrasi dari v0.1
- [`docs/TEAMPLAN.md`](./docs/TEAMPLAN.md) — Pembagian tugas & jadwal eksekusi Arya, Fatih, Reja (28 Des 2026 – 6 Jan 2027)

## Tech Stack
- **React + TypeScript + Vite**
- **Tailwind CSS v4**
- **React Router**
- **GSAP (`ScrollTrigger`) + Lenis**
- **Three.js** *(lazy-loaded khusus 1 objek `HeroCup3D` dengan fallback gambar 2D WebP)*
- **Lucide React**

## Menjalankan Proyek
```bash
npm install
npm run dev
```

Build produksi & cek tipe:
```bash
npm run typecheck
npm run build
npm run preview
```

*(Tidak membutuhkan `.env` atau server backend.)*

## Pembagian Tim (Branch Git)
- `arya` — Administrasi, Proposal PDF, Validasi, Docs, Optimisasi (bareng Reja), `Navbar`, `Footer`, `CornerStorySection`, `About`, `NotFound`, SEO/OG, & security headers.
- `fatih` — Frontend Visual Lead, `DESIGN.md`, Aset AI (WebP & `.glb`), `HeroSection` + `HeroCup3D` (lazy + fallback 2D), `SignatureShowcase`, & Video Demo 3–5 menit (`Remotion`).
- `reja` — Commerce/Logic (`menu.json`, `/menu`, `/menu/:slug`, `CartContext`, `CartDrawer`, Preview WA), QA (`EC-01..10`), Optimisasi (bareng Arya), & Deploy Vercel.
