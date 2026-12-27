# KOPILUR — Kopi Sedulur

Etalase interaktif &amp; brand profile kopi Nusantara untuk lomba **Web Development ITC 9.0 (Kategori Frontend — SMA/SMK)**, sektor **Digitalisasi UMKM &amp; Ekonomi Lokal**.

> Seluruh data produk, harga, nomor WhatsApp tujuan, dan cerita mitra petani pada proyek ini adalah **data simulasi (mock)** sesuai ketentuan kategori Frontend tanpa backend wajib.

## Fitur Utama
- **Hero &amp; Showcase Varian:** Identitas visual editorial dengan color-blocking per daerah asal kopi (Aceh Gayo, Toraja, Kintamani, Flores, Ijen Raung, Temanggung).
- **Bedah Lapisan Kopi (`GSAP ScrollTrigger` + `Lenis`):** Scroll untuk mengurai informasi kemasan, sangrai, proses pascapanen, dan asal petani. Menghormati `prefers-reduced-motion`.
- **Katalog &amp; Filter Interaktif (`/katalog`):** Pencarian nama/daerah/catatan rasa serta filter jenis biji dan tingkat sangrai.
- **Detail Produk (`/produk/:slug`):** Profil rasa visual, pilihan berat &amp; tingkat gilingan, saran seduh otomatis, dan lapisan transparansi.
- **Cari Kopimu &amp; Kalkulator Seduh (`/racik`):** Rekomendasi varian + hitung gramasi kopi, air, suhu, dan durasi seduh berdasarkan alat &amp; jumlah cangkir.
- **Keranjang (`localStorage`) &amp; Checkout WhatsApp:** Tambah/ubah jumlah/hapus item lalu buat ringkasan order otomatis ke tautan `wa.me`.

## Tech Stack
- **React + TypeScript + Vite**
- **Tailwind CSS v4**
- **React Router**
- **GSAP (`ScrollTrigger`) + Lenis**
- **Lucide React**

## Menjalankan Proyek
```bash
npm install
npm run dev
```

Build produksi &amp; cek tipe:
```bash
npm run typecheck
npm run build
npm run preview
```

## Struktur Folder
```text
src/
├── components/
│   ├── catalog/    # ProductCard
│   ├── home/       # ExplodeStory (ScrollTrigger)
│   ├── layout/     # Navbar, Footer, CartDrawer
│   └── ui/         # CoffeePackGraphic (SVG placeholder siap ganti WebP)
├── context/        # CartContext (localStorage)
├── data/           # products.json (6 varian Nusantara)
├── hooks/          # useLenisGsap (sync Lenis + ScrollTrigger)
├── pages/          # Home, Catalog, ProductDetail, BrewFinder, About
├── styles/         # tokens.css
├── types/          # product.ts
└── utils/          # brew.ts, cart.ts, format.ts, whatsapp.ts
```

## Pembagian Tim (Branch Git)
- `arya` — Lead, arsitektur, tokens, `ExplodeStory`, integrasi &amp; deploy.
- `reja` — Katalog, filter, `ProductDetail`, `BrewFinder`, `CartDrawer` + validasi pengguna.
- `fatih` — Halaman `About`, audit responsive, optimasi aset, proposal &amp; video demo.
