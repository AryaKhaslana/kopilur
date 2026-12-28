# Alur Pengguna & Sistem (`FLOWS.md`) — KOPILUR v2.0

> **Status:** `FROZEN v2.0` (28 Des 2026)  
> **Acuan Induk:** [`docs/PRD.md`](./PRD.md)  
> **Tujuan:** Memetakan seluruh alur pengguna, cabang kondisi, state error, dan jalur fallback agar Arya, Fatih, Reja, dan AI agent masing-masing memiliki perilaku aplikasi yang 100% konsisten.

---

## 1. Golden Path (Alur Utama End-to-End)

```mermaid
flowchart TD
    A["Buka / (Hero KVART)"] --> B{"Cek WebGL + >=768px + Motion OK?"}
    B -- "Ya" --> C["Render HeroCup3D (.glb, lazy)"]
    B -- "Tidak / Error" --> D["Render Fallback 2D WebP + GSAP Ringan"]
    C --> E["Scroll 3 Sudut Kedai (CornerStorySection)"]
    D --> E
    E --> F["Showcase Signature (@webforge6)"]
    F -- "Klik Varian" --> H["/menu/:slug (MenuDetail)"]
    F -- "Lihat Semua Menu" --> G["/menu (Catalog FreshMart)"]
    G -- "Klik + Tambah" --> I["Tambah default ke CartContext"]
    G -- "Pilih Racikan" --> H
    H --> J["Atur Ukuran / Suhu / Es / Gula / Qty"]
    J --> K["Klik Tambah ke Keranjang"]
    K --> I
    I --> L["Buka CartDrawer (lenis.stop)"]
    L --> M["Review Item + Pilih Pick-up/Antar + Isi Nama & Alamat/Jam"]
    M --> N["Klik Preview Pesan WhatsApp"]
    N --> O["Modal Preview WA"]
    O -- "URL <= 1800 char" --> P["Buka wa.me (tab baru)"]
    O -- "URL > 1800 char / Popup Diblokir" --> Q["Tombol Salin Pesan (+ Fallback Manual)"]
```

---

## 2. Detail Tiap Alur & Cabang Kondisi

### Flow 01 — First Load & Fallback 3D (`HeroSection`)
1. Browser memuat HTML + `tokens.css` + font (`font-display: swap`). **Headline hero langsung tampil `< 0,5s`**, gambar 2D WebP tampil langsung sebagai *poster* visual.
2. Evaluasi kondisi 3D di client:
   - `window.innerWidth >= 768`
   - `!window.matchMedia("(prefers-reduced-motion: reduce)").matches`
   - WebGL context tersedia (`detectWebGL()`)
3. Jika semua **Ya**: load komponen `HeroCup3D` lewat `React.lazy` + `<Suspense>` (chunk terpisah sehingga bundle awal tetap kecil). Setelah `.glb` siap, fade-in menggantikan poster 2D.
4. Jika **Tidak**, atau terjadi `webglcontextlost`, atau gagal fetch `.glb`: `ErrorBoundary` / state fallback menahan **gambar 2D WebP** tanpa layar putih atau console crash.

### Flow 02 — Navigasi & Transisi Route (`App.tsx` + `useLenisGsap`)
1. Pengguna klik link `Navbar` / kartu menu / CTA.
2. Jika menu mobile atau `CartDrawer` terbuka → otomatis ditutup (`startScroll()` dipanggil kembali bila modal tertutup).
3. Route berubah → scroll direset ke `y = 0` (`lenis.scrollTo(0, { immediate: true })` atau `window.scrollTo`).
4. `document.title` diperbarui sesuai route (mis. `Menu — KOPILUR`, `Kopi Susu Sedulur — KOPILUR`).
5. `requestAnimationFrame` memanggil `ScrollTrigger.refresh()` agar posisi animasi akurat.

### Flow 03 — Showcase 7 Varian Signature (Act 3, `docs/design.md`)
1. User melihat 7 varian `isSignature: true` (`Kopi Susu Sedulur`, `Matcha`, `Taro`, `Americano`, `Karamel`, `Black Mont`, `Kopi Tubruk`) menggunakan **1 cup 3D shared** yang mengganti material warna cairan.
2. User scroll atau klik tombol switcher varian:
   - Warna cairan 3D dan indikator switcher aktif berubah ke `item.accentColor` (chrome tombol tetap Terracotta `#B9382C` / netral Dark Warm).
   - Judul latar belakang `Fraunces`, catatan rasa, dan link detail berganti mulus dengan GSAP (`autoAlpha`, `x`, `scale`).
3. **Hard Stop Act 3:** saat keluar ke bawah (`onLeave`), loop `requestAnimationFrame` 3D berhenti, posisi `pin`/`fixed` dilepas, dan `pointer-events: none` diaktifkan agar tidak bocor ke Act 4 (*Ruang Kami*) atau Footer.
4. User klik `Racik & Pesan` → menuju `/menu/:slug`.

### Flow 04 — Pencarian, Filter, & Sort (`/menu`)
1. Awal buka: tampilkan seluruh 12 item `menu.json` dengan counter `"Menampilkan 12 dari 12 menu"`.
2. User mengetik search query:
   - Dinormalisasi `.trim().toLowerCase()`.
   - Jika hanya spasi (`"   "`), anggap query kosong (tampilkan semua).
   - Cocokkan ke `name`, `shortDesc`, `category`, `tastingNotes`, dan `searchKeywords`.
3. User memilih tab kategori (`Semua`, `Kopi Susu`, `Espresso`, `Non-Kopi`, `Camilan`) dan sort (`Populer`, `Termurah`, `Termahal`).
4. Jika hasil `> 0`: render grid `MenuCard`.
5. Jika hasil `=== 0`: render *empty state* ramah + 3 chip saran kata kunci (`"Gula Jawa"`, `"Matcha"`, `"Camilan"`) + tombol `Reset Filter`.

### Flow 05 — Kustomisasi Dinamis (`/menu/:slug`)
1. Cari item di `menu.json` berdasarkan `:slug`. Jika tidak ketemu → render halaman `NotFound` (`404`).
2. Render kontrol sesuai `item.customization`:
   - `Camilan` (`hasIceLevel: false`, `hasSugarLevel: false`, tanpa `temperatures`): **hanya** tampilkan Qty + `Tambah ke Keranjang`.
   - Minuman dengan `temperatures`:
     - Saat `Dingin`: tampilkan `iceLevel` (`Normal Ice`, `Less Ice`, `No Ice`) dan `sugarLevel`.
     - Saat user **ubah ke `Panas`**: **wajib** set `iceLevel = undefined` dan sembunyikan UI `iceLevel` (`EC-03`).
3. Saat user ubah `sizeId` (`regular` / `large`):
   - Hitung ulang `unitPrice = item.basePrice + size.priceDelta` langsung dari `menu.json`.
   - Perbarui harga di layar dan label tombol `Tambah ke Keranjang · RpXX.XXX`.
4. Bangun `cartKey = "${menuId}|${sizeId ?? "std"}|${temperature ?? "std"}|${iceLevel ?? "none"}|${sugarLevel ?? "none"}"`.
5. Klik `Tambah ke Keranjang` → kirim `StoredCartItem` ke `CartContext` (tanpa harga mentah) → buka `CartDrawer`.

### Flow 06 — Persistensi Keranjang & Pemulihan Corrupt (`CartContext`)
1. Saat app mount (`loadCart()`):
   - Baca `localStorage.getItem("kopilur_cart_v2")`.
   - Bungkus `JSON.parse` dalam `try/catch`. Jika rusak/bukan array (`EC-04`), reset aman ke `[]`.
   - Validasi tiap baris: `menuId` harus ada di `menu.json`, `sizeId` valid (atau fallback ke default), `qty` di-clamp ke `1..20`.
2. **Harga tidak pernah diambil dari `localStorage`**. Setiap render keranjang selalu *join* ulang ke `menu.json` (`FR-05`).
3. Setiap perubahan `items` disimpan kembali ke `localStorage` dalam `try/catch` (aman bila quota penuh / mode privat).
4. Data pribadi checkout (`nama`, `alamat/jam ambil`, `catatan`) **TIDAK** disimpan ke `localStorage` (`FR-08`).

### Flow 07 — Checkout WhatsApp & Modal Preview (`CartDrawer`)
1. Saat `CartDrawer` terbuka: panggil `stopScroll()` (Lenis pause) + pasang listener `Escape` + backdrop click untuk tutup.
2. User atur qty (`1..20`; menekan `−` saat `qty === 1` menghapus baris item) atau klik `Kosongkan Keranjang`.
3. User pilih metode (`Ambil di Kedai / Pick-up` atau `Antar Lokal`), isi `Nama` (wajib, `2..60` char), `Jam Ambil` atau `Alamat` (wajib, `5..160` char), `Catatan` (opsional, `<= 120` char).
4. *(Jika fitur opsional promo diaktifkan)*: cek kode `SEDULUR10` (valid = tampil potongan, salah = pesan inline tanpa menghapus keranjang).
5. Klik `Preview Pesan WhatsApp`:
   - Validasi form. Jika kurang, tampilkan error inline (`role="alert"`).
   - Jika valid, buka **Modal Preview WA** menampilkan:
     - Label tegas *"Demo Simulasi ITC 9.0 — bukan pesanan sungguhan"*
     - Teks pesan terformat rapi
     - Total akhir identik dengan subtotal `CartDrawer`
6. User klik `Salin Pesan`:
   - Panggil `navigator.clipboard.writeText(message)`.
   - Jika sukses → tombol berubah `"Tersalin!"` selama 2 detik.
   - Jika ditolak/error (`EC-10`) → tampilkan `textarea` terseleksi otomatis + panduan salin manual.
7. User klik `Buka WhatsApp`:
   - Cek `waUrl.length`:
     - Jika `<= 1800` karakter → `<a href={waUrl} target="_blank" rel="noopener noreferrer">`.
     - Jika `> 1800` karakter (`EC-07`) → tampilkan peringatan kuning agar memakai tombol `Salin Pesan` karena URL berisiko terpotong.

### Flow 08 — Fallback Gambar & Route Salah
- **Gambar menu/suasana gagal load (`EC-09`):** `onError` mengganti `<img>` ke blok warna aksen menu + inisial tipografi rapi.
- **Route atau slug tidak dikenal (`*`, `/menu/tidak-ada`):** tampilkan `NotFound` (`404`) dengan tombol `Kembali ke Beranda` dan `Lihat Menu`.
- **Refresh langsung di `/menu` atau `/tentang` pada Vercel (`EC-06`):** `vercel.json` rewrite `/(.*) -> /index.html` sehingga React Router mengambil alih normal.

---

## 3. Alur Video Demo 3–5 Menit (Acuan Remotion Fatih)

Target durasi: **4 menit 15 detik** (wajib **3–5 menit**, **1 alur utama tuntas**, semua anggota kenalan).

| Segmen | Durasi | Konten Video (Remotion + Screen Record Asli) |
| :--- | :--- | :--- |
| **1. Intro & Perkenalan** | `00:00 – 00:40` | Title card `KOPILUR` + klip wajah/suara perkenalan singkat Arya, Fatih, Reja + 1 kalimat masalah kedai kopi lokal. |
| **2. Hero 3D & Suasana** | `00:40 – 01:20` | Screen record `/` → interaksi `HeroCup3D` → scroll 3 Sudut Kedai (*Café Troebel*) → Showcase Signature (`@webforge6`). |
| **3. Alur Utama Pesan** | `01:20 – 03:05` | Klik `/menu` → search/filter → buka `/menu/kopi-susu-sedulur` → demo `Panas` menyembunyikan opsi es → ganti ke `Dingin`, `Large`, `Less Ice`, `Less Sugar` → tambah keranjang → tambah 1 camilan → buka `CartDrawer` → isi form Pick-up → **Modal Preview WA** → demo tombol `Salin Pesan`. |
| **4. Responsive & Tentang** | `03:05 – 03:45` | Screen record viewport mobile (`360px`) membuktikan fallback 2D hero mulus & katalog rapi + sekilas `/tentang` (model adopsi UMKM & disclaimer simulasi). |
| **5. Tech Stack & Outro** | `03:45 – 04:15` | Ringkasan singkat React + TS + Vite + Tailwind + GSAP + Lenis + Three.js lazy + `localStorage` tanpa BE + link demo & repo. |
